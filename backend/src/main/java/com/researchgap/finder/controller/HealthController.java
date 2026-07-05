package com.researchgap.finder.controller;

import org.springframework.beans.factory.annotation.Autowired;
import com.researchgap.finder.service.DatabaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    @Autowired
    private DatabaseService databaseService;

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> checkHealth() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", System.currentTimeMillis());
        
        boolean dbConnected = false;
        try {
            if (databaseService != null && databaseService.isMongoActive()) {
                // DB connection is active via JPA
                dbConnected = true;
            }
        } catch (Exception e) {
            // Connection failed
        }
        
        health.put("database", dbConnected ? "CONNECTED" : "FALLBACK_IN_MEMORY");
        return ResponseEntity.ok(health);
    }
}
