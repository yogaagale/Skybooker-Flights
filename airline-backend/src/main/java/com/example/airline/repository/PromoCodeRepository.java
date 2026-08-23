package com.example.airline.repository;

import com.example.airline.model.PromoCode;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PromoCodeRepository extends JpaRepository<PromoCode, Long> {
    PromoCode findByCode(String code); // Custom method to look up codes!
}