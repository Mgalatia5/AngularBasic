package com.example.crud_with_anglula.jwt;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
public class JwtResponse {

    private String token;
    private String type = "Bearer";
    private Long id;
    private String email;

    private List<String> roles;
    private List<String> permissions;

    public JwtResponse(String token, String type, Long id, String email,
                       List<String> roles, List<String> permissions) {
        this.token = token;
        this.type = type;
        this.id = id;
        this.email = email;
        this.roles = roles;
        this.permissions = permissions;
    }
}

