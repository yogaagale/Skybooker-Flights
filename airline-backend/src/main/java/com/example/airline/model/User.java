package com.example.airline.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users") // Maps to your users table in the database
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;
    private String password;
//    private String role; // e.g., "USER" or "ADMIN"

    // ---> 1. ADD THESE TWO NEW FIELDS <---
    private String name;
    private String phone;

    // Default Constructor
    public User() {
    }

    // ---> 2. ADD THE GETTERS AND SETTERS FOR EVERYTHING <---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

//    public String getRole() {
//        return role;
//    }
//
//    public void setRole(String role) {
//        this.role = role;
//    }

    // New getters and setters for Name and Phone
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }
}