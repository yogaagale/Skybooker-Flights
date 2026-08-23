package com.example.airline.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    // Hardcoded for security in this simple MVP
    private final String ADMIN_EMAIL = "admin@SkyBooker.com";
    private final String ADMIN_PASS = "admin123";

    @PostMapping("/login")
    public Map<String, String> adminLogin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        if (ADMIN_EMAIL.equals(email) && ADMIN_PASS.equals(password)) {
            return Map.of("status", "success", "message", "Admin Login Successful");
        } else {
            return Map.of("status", "error", "message", "Invalid Admin Credentials");
        }
    }
}