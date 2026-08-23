package com.example.airline.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class PopularRoute {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String cityName; // e.g., "Mumbai Flights"

    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl; // URL of the city image
    private String destinations; // e.g., "Goa, Delhi, Bangalore, Ahmedabad"
}