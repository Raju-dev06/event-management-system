package com.college.eventmanagement.service;

import com.college.eventmanagement.config.JwtUtil;
import com.college.eventmanagement.dto.AuthResponse;
import com.college.eventmanagement.dto.LoginRequest;
import com.college.eventmanagement.dto.SignupRequest;
import com.college.eventmanagement.dto.UserResponse;
import com.college.eventmanagement.exception.DuplicateResourceException;
import com.college.eventmanagement.model.User;
import com.college.eventmanagement.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtil jwtUtil, AuthenticationManager authenticationManager, CustomUserDetailsService userDetailsService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
    }

    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("User already exists with this email");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        String role = "STUDENT";
        if ("a23126510063@gmail.com".equals(request.getEmail())) {
            role = "ADMIN";
        } else if (request.getEmail().endsWith("@organizer.edu.in")) {
            role = "ORGANIZER";
        }
        user.setRole(role);

        User saved = userRepository.save(user);
        
        UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getEmail());
        String token = jwtUtil.generateToken(userDetails, role);

        return new AuthResponse(token, toUserResponse(saved));
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        // Auto-upgrade existing test users
        if ("a23126510063@gmail.com".equals(request.getEmail()) && !"ADMIN".equals(user.getRole())) {
            user.setRole("ADMIN");
            user = userRepository.save(user);
        } else if (request.getEmail().endsWith("@organizer.edu.in") && !"ORGANIZER".equals(user.getRole())) {
            user.setRole("ORGANIZER");
            user = userRepository.save(user);
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails, user.getRole() != null ? user.getRole() : "STUDENT");

        return new AuthResponse(token, toUserResponse(user));
    }

    private UserResponse toUserResponse(User user) {
        String role = user.getRole() != null ? user.getRole() : "STUDENT";
        return new UserResponse(user.getId(), user.getName(), user.getEmail(), role);
    }
}
