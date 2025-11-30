package com.example.crud_with_anglula.model.role;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
@RestController
@RequestMapping("/api/user")
public class UserRoleController {
    @GetMapping("/dashboard")
    public ResponseEntity<?> profile() {
        return ResponseEntity.ok(Map.of("message", "User profile - non-sensitive info"));
    }

}