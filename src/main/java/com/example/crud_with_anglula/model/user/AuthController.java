package com.example.crud_with_anglula.model.user;

import com.example.crud_with_anglula.jwt.JwtResponse;
import com.example.crud_with_anglula.jwt.JwtUtils;
import com.example.crud_with_anglula.model.permission.Permission;
import com.example.crud_with_anglula.model.refresh_token.RefreshToken;
import com.example.crud_with_anglula.model.refresh_token.RefreshTokenService;
import com.example.crud_with_anglula.model.refresh_token.TokenRefreshRequest;
import com.example.crud_with_anglula.model.refresh_token.TokenRefreshResponse;
import com.example.crud_with_anglula.model.role.Role;
import com.example.crud_with_anglula.model.role.RoleRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import jakarta.validation.Valid;

import java.security.Principal;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final BCryptPasswordEncoder encoder;
    private final JwtUtils jwtUtils;
    private final RefreshTokenService refreshTokenService;
    private final UserService userService;

    public AuthController(AuthenticationManager authenticationManager,
                          UserRepository userRepository,
                          RoleRepository roleRepository,
                          BCryptPasswordEncoder encoder,
                          JwtUtils jwtUtils,
                          RefreshTokenService refreshTokenService,
                          UserService userService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.encoder = encoder;
        this.jwtUtils = jwtUtils;
        this.refreshTokenService = refreshTokenService;
        this.userService = userService;
    }


    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(
            @Valid @RequestBody LoginRequest loginRequest) {
        // Authenticate using email + password
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword()
                )
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);
        // Generate JWT (roles + permissions embedded)
        String jwt = jwtUtils.generateToken((UserDetails) Objects.requireNonNull(authentication.getPrincipal()));
        // Extract user details from principal
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        // Load full user from DB
        User user = userRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

              RefreshToken refreshToken = refreshTokenService.createRefreshToken(user, 1L);

        // Extract roles
        List<String> roles = user.getRoles()
                .stream()
                .map(Role::getName)
                .toList();
        // Extract permissions (from nested role_permissions)
        List<String> permissions = user.getRoles()
                .stream()
                .flatMap(role -> role.getPermissions().stream())
                .map(Permission::getName)
                .distinct()
                .toList();
        // Create response DTO
        return ResponseEntity.ok(
                new JwtResponse(
                        jwt,
                        refreshToken.getToken(),
//                        "refresh_token on development",
                        "Bearer",
                        user.getId(),
                        user.getEmail(),
                        roles,
                        permissions
                )
        );
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody User signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Error: Username is already taken!"));
        }
        User user = new User();
        user.setUsername(signUpRequest.getUsername());
        user.setPassword(encoder.encode(signUpRequest.getPassword()));
        // assign ROLE_USER by default
        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> roleRepository.save(new Role("ROLE_USER")));
        user.getRoles().add(userRole);
        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message","User registered successfully!"));
    }

    @PostMapping("/refresh-token")
    public ResponseEntity<?> refreshToken(@RequestBody TokenRefreshRequest request) {
        String requestRefreshToken = request.getRefreshToken();
        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(existingToken -> {
                    User user = existingToken.getUser();
                    // Create new one
                    RefreshToken newRefreshToken = refreshTokenService.createRefreshToken(user, existingToken.getId());
                    // Generate new access token
                    String accessToken = jwtUtils.generateToken(new CustomUserDetails(user));
                    return ResponseEntity.ok(
                            new TokenRefreshResponse(accessToken, newRefreshToken.getToken())
                    );
                })
                .orElseThrow(() -> new RuntimeException("Refresh token not found"));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(@RequestBody TokenRefreshRequest refreshTokenRequest) {
//        refreshTokenService.deleteByToken(refreshTokenRequest.getRefreshToken());
        // 5. Clear authentication
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok("User logged out successfully");
    }
}

