package com.example.airline.controller;

import com.example.airline.model.Booking;
import com.example.airline.repository.BookingRepository;
import com.example.airline.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.stream.Collectors;
import com.example.airline.model.Flight;
import com.example.airline.repository.FlightRepository;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private EmailService emailService;


    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private org.springframework.messaging.simp.SimpMessagingTemplate messagingTemplate;

    // 1. Create a new booking & Broadcast it safely!
    // 🛑 NEW: Endpoint to save multiple passengers at once!
    @PostMapping("/create-batch")
    public ResponseEntity<List<Booking>> createMultipleBookings(@RequestBody List<Booking> bookings) {
        try {
            List<Booking> savedBookings = new java.util.ArrayList<>();

            for (Booking booking : bookings) {
                // Fetch the full flight details for the PDF
                Flight fullFlight = flightRepository.findById(booking.getFlight().getId())
                        .orElseThrow(() -> new RuntimeException("Flight not found"));

                booking.setFlight(fullFlight);
                Booking saved = bookingRepository.save(booking);
                savedBookings.add(saved);

                // Send an E-Ticket to each passenger!
                emailService.sendETicket(saved);
            }
            return ResponseEntity.ok(savedBookings);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    // 2. Get ALL bookings (For Admin Dashboard)
    @GetMapping("/all")
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // 3. Get bookings for ONE specific user (For User Dashboard)
    @GetMapping("/user/{email}")
    public List<Booking> getUserBookings(@PathVariable String email) {
        return bookingRepository.findByPassengerEmail(email);
    }

    // 4. Cancel a booking
    @DeleteMapping("/{id}")
    public void deleteBooking(@PathVariable Long id) {
        Booking booking = bookingRepository.findById(id).orElseThrow();
        booking.setStatus("CANCELLED"); // Soft delete!
        bookingRepository.save(booking);
    }

    @GetMapping("/flight/{flightId}/seats")
    public List<String> getBookedSeats(@PathVariable Long flightId) {
        List<Booking> bookings = bookingRepository.findByFlightId(flightId);

        // This extracts just the seat numbers (e.g., ["1A", "2B", "12F"]) and ignores nulls
        return bookings.stream()
                .map(Booking::getSeatNumber)
                .filter(seat -> seat != null)
                .collect(Collectors.toList());
    }


}