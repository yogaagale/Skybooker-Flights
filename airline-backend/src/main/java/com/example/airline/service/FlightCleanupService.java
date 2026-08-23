package com.example.airline.service;

import com.example.airline.model.Flight;
import com.example.airline.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FlightCleanupService {

    @Autowired
    private FlightRepository flightRepository;

    // 🛑 This Cron expression means: "Run automatically every day at 12:00 AM Midnight"
    // For testing, you can change it to "0 */1 * * * ?" to run EVERY 1 MINUTE!
    @Scheduled(cron = "0 0 0 * * ?")
    @Transactional
    public void handleExpiredFlights() {
        LocalDateTime now = LocalDateTime.now();

        // 1. Find all flights that have already departed
        List<Flight> pastFlights = flightRepository.findByDepartureTimeBefore(now);

        if (!pastFlights.isEmpty()) {
            System.out.println("⏰ Found " + pastFlights.size() + " expired flights.");

            // === OPTION A: BEST PRACTICE (Mark as Completed) ===
            // If you have a 'status' column in Flight.java, update it so it leaves analytics intact:
            /*
            for (Flight f : pastFlights) {
                f.setStatus("COMPLETED");
            }
            flightRepository.saveAll(pastFlights);
            System.out.println("✅ Marked expired flights as COMPLETED.");
            */

            // === OPTION B: HARD DELETE (If you truly want to wipe them) ===
            // WARNING: This will fail if a Booking in MySQL is referencing these flights!
            flightRepository.deleteAll(pastFlights);
            System.out.println("🗑️ Successfully deleted " + pastFlights.size() + " old flights from MySQL.");
        }
    }
}