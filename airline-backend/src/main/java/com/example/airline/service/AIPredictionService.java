package com.example.airline.service; // Use your actual package name!

import com.example.airline.model.Flight;
import com.example.airline.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;

@Service
public class AIPredictionService {

    @Autowired
    private BookingRepository bookingRepository;

    // --- 🧠 PREDICTIVE PRICING MODEL ---
    public Map<String, Object> getPricePrediction(Flight flight) {
        Map<String, Object> prediction = new HashMap<>();

        // Feature 1: Days until departure (Temporal Data)
        long daysUntilFlight = ChronoUnit.DAYS.between(LocalDateTime.now(), flight.getDepartureTime());

        // Feature 2: Current Capacity (Demand Data)
        int bookedSeats = bookingRepository.findByFlightId(flight.getId()).size();
        double capacityPercentage = (double) bookedSeats / 60.0; // Assuming 60 seat plane

        String recommendation;
        int confidenceLevel;
        double predictedIncrease = 0.0;

        // 🧬 The Prediction Algorithm
        if (daysUntilFlight <= 3 && capacityPercentage > 0.6) {
            recommendation = "BUY NOW";
            confidenceLevel = 92;
            predictedIncrease = flight.getPrice() * 0.15; // Expect 15% jump
        } else if (daysUntilFlight <= 7 && capacityPercentage > 0.4) {
            recommendation = "PRICES LIKELY TO RISE";
            confidenceLevel = 78;
            predictedIncrease = flight.getPrice() * 0.08; // Expect 8% jump
        } else if (daysUntilFlight > 14 && capacityPercentage < 0.2) {
            recommendation = "PRICES MAY DROP";
            confidenceLevel = 65;
            predictedIncrease = -(flight.getPrice() * 0.05); // Expect 5% drop
        } else {
            recommendation = "PRICES STABLE";
            confidenceLevel = 85;
        }

        prediction.put("recommendation", recommendation);
        prediction.put("confidence", confidenceLevel);
        prediction.put("expectedChange", Math.round(predictedIncrease));

        return prediction;
    }
}