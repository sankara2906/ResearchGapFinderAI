package com.researchgap.finder.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.researchgap.finder.domain.model.User;
import com.researchgap.finder.service.DatabaseService;
import com.researchgap.finder.security.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Optional;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    @Autowired
    private JwtService jwtService;

    @Autowired
    private DatabaseService databaseService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        String requestUri = request.getRequestURI();
        String authHeader = request.getHeader("Authorization");
        logger.debug("JwtAuthenticationFilter - URI: {} | Authorization header present: {}", requestUri, authHeader != null);
        // Skip JWT processing for public endpoints
        if (requestUri.equals("/api/auth/login") || requestUri.equals("/api/auth/register")
                || requestUri.startsWith("/swagger-ui") || requestUri.startsWith("/v3/api-docs")) {
            logger.debug("JwtAuthenticationFilter - Skipping JWT validation for public endpoint {}", requestUri);
            filterChain.doFilter(request, response);
            return;
        }
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            boolean valid = jwtService.validateToken(token);
            logger.debug("JwtAuthenticationFilter - Token validation result: {}", valid);
            if (valid) {
                String userId = jwtService.getUserIdFromToken(token);
                Optional<User> userOpt = databaseService.findUserById(userId);
                if (userOpt.isPresent()) {
                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(userOpt.get(), null, null);
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                    logger.debug("JwtAuthenticationFilter - Authentication set for user id {}", userId);
                }
            }
        }
        filterChain.doFilter(request, response);
    }
}
