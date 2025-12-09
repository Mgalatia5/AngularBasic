package com.example.crud_with_anglula.config;


import com.example.crud_with_anglula.jwt.JwtUtils;
import com.example.crud_with_anglula.model.user.UserDetailsServiceImpl;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.util.StringUtils;
import java.io.IOException;

public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtils jwtUtils;
    private final UserDetailsServiceImpl userDetailsService;

    public JwtAuthenticationFilter(JwtUtils jwtUtils, UserDetailsServiceImpl uds) {
        this.jwtUtils = jwtUtils;
        this.userDetailsService = uds;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException, JwtException {

        try {
//            String path = request.getServletPath();

            //  Skip JWT validation for refresh-token and login endpoints
//            if (path.equals("/api/auth/refresh-token") || path.equals("/api/auth/login")) {
//                filterChain.doFilter(request, response);
//                return;
//            }


            String token = parseJwt(request);

            if (token != null) {

                // Validate token (throws ExpiredJwtException if expired)
                jwtUtils.validateJwtToken(token);

                // Extract username
                String username = jwtUtils.extractUsername(token);

                // Set authentication
                if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    UserDetails userDetails = userDetailsService.loadUserByUsername(username);

                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    SecurityContextHolder.getContext().setAuthentication(authentication);
                }
            }

            filterChain.doFilter(request, response);

        } catch (ExpiredJwtException ex) {
            throw ex; // Let ControllerAdvice handle it

        } catch (JwtException ex) {
            throw ex; // Invalid signature / malformed token

        } catch (Exception ex) {
            throw new ServletException(ex);
        }
    }

    private String parseJwt(HttpServletRequest request) {
        String headerAuth = request.getHeader("Authorization");
        if (StringUtils.hasText(headerAuth) && headerAuth.startsWith("Bearer ")) {
            return headerAuth.substring(7);
        }
        return null;
    }
}






