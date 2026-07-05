package com.researchgap.finder.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.HashMap;
import java.util.Optional;
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService authService;

    public record RegisterRequest(String fullName, String email, String password) {}
    public record LoginRequest(String email, String password) {}

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        Optional<User> userOpt = authService.register(request.fullName(), request.email(), request.password());
        if (userOpt.isPresent()) {
            return ResponseEntity.ok(Map.of("message", "User registered successfully", "user", userOpt.get()));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", "Email is already registered."));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        logger.debug("AuthController - login invoked for email: {}", request.email());
        Optional<String> tokenOpt = authService.login(request.email(), request.password());
        if (tokenOpt.isPresent()) {
            String token = tokenOpt.get();
            Optional<User> userOpt = authService.getUserByToken(token);
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            userOpt.ifPresent(u -> response.put("user", u));
            return ResponseEntity.ok(response);
        }
        logger.debug("AuthController - login failed for email: {}", request.email());
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("message", "Invalid email or password."));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            authService.logout(token);
        }
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }
}
