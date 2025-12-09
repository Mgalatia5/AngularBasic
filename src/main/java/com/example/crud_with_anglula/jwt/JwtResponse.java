package com.example.crud_with_anglula.jwt;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
public class JwtResponse {

    private String token;
    private String refreshToken;
    private String type;
    private Long id;
    private String email;
    private List<String> roles;
    private List<String> permissions;

    public JwtResponse(String token, String refreshToken, String type,
                       Long id, String email,
                       List<String> roles, List<String> permissions) {
        this.token = token;
        this.refreshToken = refreshToken;
        this.type = type;
        this.id = id;
        this.email = email;
        this.roles = roles;
        this.permissions = permissions;
    }
}


