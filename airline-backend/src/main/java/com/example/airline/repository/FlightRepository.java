package com.example.airline.repository;

import com.example.airline.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface FlightRepository extends JpaRepository<Flight, Long> {

    // Custom query to search flights
    @Query("SELECT f FROM Flight f WHERE f.source = :source AND f.destination = :destination")
    List<Flight> findFlights(String source, String destination);
    List<Flight> findByFlightNumber(String flightNumber);

    List<Flight> findByDepartureTimeBefore(java.time.LocalDateTime time);

    List<Flight> findBySourceAndDestination(String source, String destination);
    List<Flight> findBySourceAndDestinationAndDepartureTimeAfter(String source, String destination, LocalDateTime currentTime);
}
