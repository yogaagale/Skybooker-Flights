package com.example.airline.controller;

import com.example.airline.model.User;
import com.example.airline.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JavaMailSender mailSender;

    // Temporary storage for OTPs
    private Map<String, String> otpStorage = new HashMap<>();

    // --- 1. STANDARD FAST SIGNUP ---
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()) != null) {
            return "Email already exists!";
        }
        userRepository.save(user);
        return "User registered successfully!";
    }

    // --- 2. FORGOT PASSWORD: SEND OTP ---
    @PostMapping("/forgot-password/send-otp")
    public String forgotPasswordSendOtp(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        // Make sure the email actually exists in the database
        if (userRepository.findByEmail(email) == null) {
            return "Email not found!";
        }

        // Generate 6-digit OTP
        String otp = String.format("%06d", new Random().nextInt(999999));
        otpStorage.put(email, otp);

        // Send Email
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("SkyBooker Clone - Password Reset");
        message.setText("Your OTP to reset your password is: " + otp + "\nPlease do not share this with anyone.");

        try {
            mailSender.send(message);
            return "OTP Sent Successfully!";
        } catch (Exception e) {
            return "Error sending email. Check SMTP settings.";
        }
    }

    // --- 3. FORGOT PASSWORD: VERIFY AND RESET ---
    @PostMapping("/forgot-password/reset")
    public String resetPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String otp = request.get("otp");
        String newPassword = request.get("newPassword");

        if (otpStorage.containsKey(email) && otpStorage.get(email).equals(otp)) {
            // Find user and update password
            User user = userRepository.findByEmail(email);
            user.setPassword(newPassword);
            userRepository.save(user); // Overwrites the old password

            // Clear OTP from memory
            otpStorage.remove(email);
            return "Password reset successfully!";
        } else {
            return "Invalid OTP!";
        }
    }

    // --- 4. EXISTING LOGIN ---
    @PostMapping("/login")
    public String login(@RequestBody User loginDetails) {
        User user = userRepository.findByEmail(loginDetails.getEmail());
        if (user != null && user.getPassword().equals(loginDetails.getPassword())) {
            return "Login Successful!";
        }
        return "Invalid Credentials";
    }
}