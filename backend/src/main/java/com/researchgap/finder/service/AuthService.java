package com.researchgap.finder.service;

import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.security.JwtService;
import com.researchgap.finder.domain.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);
    @Autowired private DatabaseService databaseService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    public Optional<User> register(String fullName, String email, String password) {
        if (databaseService.findUserByEmail(email).isPresent()) {
            return Optional.empty();
        }

        String passwordHash = passwordEncoder.encode(password);
        User user = new User();
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPasswordHash(passwordHash);
        user.setCreatedAt(LocalDateTime.now());

        return Optional.of(databaseService.saveUser(user));
    }

    public Optional<String> login(String email, String password) {
        Optional<User> userOpt = databaseService.findUserByEmail(email);
        if (userOpt.isEmpty()) {
            return Optional.empty();
        }
        User user = userOpt.get();
        logger.debug("AuthService - login: raw password='{}', stored hash='{}'", password, user.getPasswordHash());
        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            return Optional.empty();
        }
        String token = jwtService.generateToken(user.getId());
        return Optional.of(token);
    }

    public Optional<User> getUserByToken(String token) {
        if (!jwtService.validateToken(token)) {
            return Optional.empty();
        }
        String userId = jwtService.getUserIdFromToken(token);
        return databaseService.findUserById(userId);
    }

    public void logout(String token) {
        // No server-side state for JWT; client can discard token
    }
}
