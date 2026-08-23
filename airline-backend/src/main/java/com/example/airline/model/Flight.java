package com.example.airline.model;

import jakarta.persistence.*;
import lombok.Data; // Ensure you have Lombok dependency, or write getters/setters manually
import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Data
public class Flight {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String airlineName;
    private String flightNumber;
    private String source;
    private String destination;
    private LocalDateTime departureTime;
    private LocalDateTime arrivalTime;
    private Double price;

    @OneToMany(mappedBy = "flight", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore // Prevents an infinite loop when sending data to React
    private List<Booking> bookings;

    // ... your existing fields (id, airlineName, price, etc.)

    // 🛑 NEW: Dynamic Pricing Fields (Not saved to DB, calculated on the fly!)
    @Transient
    private Double dynamicPrice;

    @Transient
    private String priceTrend;

    private boolean isArchived = false;

    // Add Getters and Setters for the new fields
    public Double getDynamicPrice() { return dynamicPrice; }
    public void setDynamicPrice(Double dynamicPrice) { this.dynamicPrice = dynamicPrice; }

    public String getPriceTrend() { return priceTrend; }
    public void setPriceTrend(String priceTrend) { this.priceTrend = priceTrend; }

    public boolean isArchived() { return isArchived; }
    public void setArchived(boolean archived) { isArchived = archived; }

}