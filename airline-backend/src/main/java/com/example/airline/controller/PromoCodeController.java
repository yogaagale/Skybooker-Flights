package com.example.airline.controller;

import com.example.airline.model.PromoCode;
import com.example.airline.repository.PromoCodeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/promos")
@CrossOrigin(origins = "http://localhost:5173")
public class PromoCodeController {

    @Autowired
    private PromoCodeRepository promoRepository;

    // 1. Get all codes (For Admin Table)
    @GetMapping("/all")
    public List<PromoCode> getAllPromos() {
        return promoRepository.findAll();
    }

    // 2. Create a new code (From Admin Panel)
    @PostMapping("/add")
    public PromoCode addPromo(@RequestBody PromoCode promoCode) {
        // Ensure the code is saved in uppercase
        promoCode.setCode(promoCode.getCode().toUpperCase());
        return promoRepository.save(promoCode);
    }

    // 3. Delete a code
    @DeleteMapping("/{id}")
    public String deletePromo(@PathVariable Long id) {
        promoRepository.deleteById(id);
        return "Promo code deleted!";
    }

    // 4. Validate a code (For the User Checkout Page)
    @GetMapping("/validate/{code}")
    public PromoCode validatePromo(@PathVariable String code) {
        return promoRepository.findByCode(code.toUpperCase());
    }
}