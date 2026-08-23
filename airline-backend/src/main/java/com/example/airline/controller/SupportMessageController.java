package com.example.airline.controller; // Use your actual package name!

import com.example.airline.model.SupportMessage;
import com.example.airline.repository.SupportMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/support")
@CrossOrigin(origins = "http://localhost:5173")
public class SupportMessageController {

    @Autowired
    private SupportMessageRepository supportMessageRepository;

    // 1. Endpoint to SAVE a new message from React
    @PostMapping("/send")
    public SupportMessage sendMessage(@RequestBody SupportMessage message) {
        return supportMessageRepository.save(message);
    }

    // 2. Endpoint for the Admin Dashboard to READ the messages later!
    @GetMapping("/all")
    public List<SupportMessage> getAllMessages() {
        return supportMessageRepository.findAll();
    }
    // 3. Endpoint for Admin to DELETE a message after reading it
    @DeleteMapping("/{id}")
    public void deleteMessage(@PathVariable Long id) {
        supportMessageRepository.deleteById(id);
    }
}