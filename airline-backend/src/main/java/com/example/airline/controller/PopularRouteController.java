package com.example.airline.controller;

import com.example.airline.model.PopularRoute;
import com.example.airline.repository.PopularRouteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/popular-routes")
@CrossOrigin(origins = "http://localhost:5173")
public class PopularRouteController {

    @Autowired
    private PopularRouteRepository repository;

    @GetMapping
    public List<PopularRoute> getAllRoutes() {
        return repository.findAll();
    }

    @PostMapping("/add")
    public PopularRoute addRoute(@RequestBody PopularRoute route) {
        return repository.save(route);
    }

    @DeleteMapping("/{id}")
    public String deleteRoute(@PathVariable Long id) {
        repository.deleteById(id);
        return "Route deleted successfully";
    }
}