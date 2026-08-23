package com.example.airline.repository;

import com.example.airline.model.PopularRoute;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PopularRouteRepository extends JpaRepository<PopularRoute, Long> {
}