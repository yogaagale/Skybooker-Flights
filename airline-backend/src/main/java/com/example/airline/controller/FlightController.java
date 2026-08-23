package com.example.airline.controller;

import com.example.airline.model.Flight;
import com.example.airline.repository.BookingRepository;
import com.example.airline.repository.FlightRepository;
import com.example.airline.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:5173") // Allow React to access this
public class FlightController {

    @Autowired
    private com.example.airline.service.AIPredictionService aiPredictionService;

    @Autowired
    private FlightService flightService;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @GetMapping("/all")
    public List<Flight> getAllFlights() {
        return flightRepository.findAll();
    }

    @GetMapping("/search")
    public List<Map<String, Object>> searchFlightsWithAI(@RequestParam String source, @RequestParam String destination) {

        LocalDateTime rightNow = LocalDateTime.now();
        List<Flight> flights = flightRepository.findBySourceAndDestination(source, destination);

        // We use a List of Maps to send both the Flight AND the AI Prediction together!
        List<Map<String, Object>> resultsWithAI = new ArrayList<>();

        for (Flight f : flights) {
            applyDynamicPricing(f); // Your existing dynamic pricing!

            Map<String, Object> flightData = new HashMap<>();
            flightData.put("flight", f);
            flightData.put("aiInsight", aiPredictionService.getPricePrediction(f)); // 🧠 Attach AI

            resultsWithAI.add(flightData);
        }

        return resultsWithAI;
    }

//    @GetMapping
//    public List<Flight> getAllFlights() {
//        return flightRepository.findAll();
//    }



    @PostMapping("/add")
    public Flight addFlight(@RequestBody Flight flight) {
        return flightRepository.save(flight);
    }

    // NEW: Delete a Flight by ID
    @DeleteMapping("/{id}")
    public String deleteFlight(@PathVariable Long id) {
        flightRepository.deleteById(id);
        return "Flight deleted successfully";
    }

    // Add this new endpoint to your FlightController
    @GetMapping("/number/{flightNumber}")
    public Flight getFlightByNumber(@PathVariable String flightNumber) {
        List<Flight> flights = flightRepository.findByFlightNumber(flightNumber);
        if (!flights.isEmpty()) {
            return flights.get(0); // Returns the first matching flight
        }
        return null;
    }

    // --- 🧬 DYNAMIC PRICING ENGINE (1% Per Seat Logic) ---
    private void applyDynamicPricing(Flight flight) {
        double basePrice = flight.getPrice();
        double finalPrice = basePrice;
        String trend = "Standard Fare";

        // 1. Get exact number of booked seats
        int bookedSeats = bookingRepository.findByFlightId(flight.getId()).size();

        // 2. Increase price by 1% for EVERY booked seat
        if (bookedSeats > 0) {
            double increaseMultiplier = bookedSeats * 0.01; // e.g., 5 seats = 0.05 (5%)
            finalPrice += (basePrice * increaseMultiplier);
            trend = "High Demand 🔥 (+" + bookedSeats + "% Surge)";
        } else {
            trend = "First to book! 🌟";
        }

        // 3. Keep the Weekend Surge feature! (Optional but cool)
        java.time.DayOfWeek day = flight.getDepartureTime().getDayOfWeek();
        if (day == java.time.DayOfWeek.SATURDAY || day == java.time.DayOfWeek.SUNDAY) {
            finalPrice += basePrice * 0.10; // +10% weekend surge
            trend = trend.equals("First to book! 🌟") ? "Weekend Surge 📈" : trend + " & Weekend Surge";
        }

        // 4. Round to 2 decimal places and attach to the flight
        flight.setDynamicPrice(Math.round(finalPrice * 100.0) / 100.0);
        flight.setPriceTrend(trend);
    }

}