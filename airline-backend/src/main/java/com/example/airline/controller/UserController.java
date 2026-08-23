package com.example.airline.controller;

import com.example.airline.model.User;
import com.example.airline.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // 1. Get user details by email
    @GetMapping("/{email}")
    public User getUserProfile(@PathVariable String email) {
        return userRepository.findByEmail(email);
    }

    // Add this to UserController.java to fetch all users for the Admin!
    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 2. Update user details
    @PutMapping("/update")
    public String updateUserProfile(@RequestBody User updatedUser) {
        User existingUser = userRepository.findByEmail(updatedUser.getEmail());

        if (existingUser != null) {
            // Update the allowed fields (Do not let them change the email!)
            existingUser.setName(updatedUser.getName());
            existingUser.setPhone(updatedUser.getPhone());

            // Only update password if they typed a new one
            if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
                existingUser.setPassword(updatedUser.getPassword());
            }

            userRepository.save(existingUser);
            return "Profile updated successfully!";
        }
        return "User not found";
    }
}