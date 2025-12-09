package com.example.crud_with_anglula.config;


import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.security.SignatureException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.sql.SQLIntegrityConstraintViolationException;
import java.util.HashMap;
import java.util.Map;
import java.util.NoSuchElementException;

//@ControllerAdvice
@RestControllerAdvice
public class GlobalExceptionHandler {
    // -------------------Validation errors -------------------
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, Object> body = new HashMap<>();
        Map<String, String> errors = new HashMap<>();

        ex.getBindingResult().getFieldErrors().forEach(error ->
                errors.put(error.getField(), error.getDefaultMessage())
        );

        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("errors", errors);

        return new ResponseEntity<>(body, HttpStatus.BAD_REQUEST);
    }

    // -------------------Unique constraint or integrity errors -------------------
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, Object>> handleDataIntegrityViolation(DataIntegrityViolationException ex) {
        Map<String, Object> body = new HashMap<>();
        String message = "Data integrity violation";

        if (ex.getMessage() != null) {
            String msg = ex.getMessage().toLowerCase();

            if (msg.contains("duplicate entry") && msg.contains("email")) {
                message = "Email already exists";
            } else if (msg.contains("duplicate entry")) {
                message = "Duplicate record exists";
            } else if (msg.contains("foreign key constraint fails")) {
                message = "Referenced data not found (foreign key violation)";
            }
        }

        body.put("status", HttpStatus.CONFLICT.value());
        body.put("message", message);

        return new ResponseEntity<>(body, HttpStatus.CONFLICT);
    }

    // -------------------SQL Constraint Violation -------------------
    @ExceptionHandler(SQLIntegrityConstraintViolationException.class)
    public ResponseEntity<Map<String, Object>> handleSQLConstraintViolation(SQLIntegrityConstraintViolationException ex) {
        Map<String, Object> body = new HashMap<>();
        String message = ex.getMessage();

        if (message.toLowerCase().contains("duplicate entry")) {
            message = "Record already exists in the database";
        }

        body.put("status", HttpStatus.CONFLICT.value());
        body.put("message", message);

        return new ResponseEntity<>(body, HttpStatus.CONFLICT);
    }

    // -------------------Record not found -------------------
    @ExceptionHandler({NoSuchElementException.class, EmptyResultDataAccessException.class})
    public ResponseEntity<Map<String, Object>> handleNotFound(Exception ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.NOT_FOUND.value());
        body.put("message", "Record not found");
        return new ResponseEntity<>(body, HttpStatus.NOT_FOUND);
    }

    // -------------------Type mismatch / Invalid param -------------------
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<Map<String, Object>> handleTypeMismatch(MethodArgumentTypeMismatchException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("message", "Invalid type for parameter '" + ex.getName() + "'. Expected type: " + ex.getRequiredType().getSimpleName());
        return new ResponseEntity<>(body, HttpStatus.BAD_REQUEST);
    }

    // -------------------Missing request parameters -------------------
    @ExceptionHandler(MissingServletRequestParameterException.class)
    public ResponseEntity<Map<String, Object>> handleMissingParams(MissingServletRequestParameterException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("message", "Missing required parameter: " + ex.getParameterName());
        return new ResponseEntity<>(body, HttpStatus.BAD_REQUEST);
    }

    // ------------------- HTTP method not allowed -------------------
    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<Map<String, Object>> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.METHOD_NOT_ALLOWED.value());
        body.put("message", "HTTP method not supported: " + ex.getMethod());
        return new ResponseEntity<>(body, HttpStatus.METHOD_NOT_ALLOWED);
    }

    // -------------------Unsupported media type -------------------
    @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<Map<String, Object>> handleMediaTypeNotSupported(HttpMediaTypeNotSupportedException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.UNSUPPORTED_MEDIA_TYPE.value());
        body.put("message", "Unsupported media type: " + ex.getContentType());
        return new ResponseEntity<>(body, HttpStatus.UNSUPPORTED_MEDIA_TYPE);
    }


//    ---------------------------JWT EXCEPTIONS-------------------------------
@ExceptionHandler(ExpiredJwtException.class)
public ResponseEntity<?> handleTokenExpired(ExpiredJwtException ex) {

    Map<String, Object> body = new HashMap<>();
    body.put("error", "TOKEN_EXPIRED");
    body.put("message", "Your session has expired. Please login again.");
    body.put("expiredAt", ex.getClaims().getExpiration());

    return ResponseEntity.status(401).body(body);
}

    @ExceptionHandler(JwtException.class)
    public ResponseEntity<?> handleJwtError(JwtException ex) {

        Map<String, Object> body = new HashMap<>();
        body.put("error", "INVALID_TOKEN");
        body.put("message", ex.getMessage());

        return ResponseEntity.status(401).body(body);
    }

    @ExceptionHandler(SignatureException.class)
    public ResponseEntity<?> handleInvalidSignature(SignatureException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of(
                        "error", "INVALID_SIGNATURE",
                        "message", "Invalid token signature."
                ));
    }

    @ExceptionHandler(MalformedJwtException.class)
    public ResponseEntity<?> handleMalformed(MalformedJwtException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                        "error", "MALFORMED_TOKEN",
                        "message", "Invalid or corrupted token."
                ));
    }

    //    ---------------------------END JWT EXCEPTIONS-------------------------------


    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleRuntime(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of(
                        "error", "BAD_REQUEST",
                        "message", ex.getMessage()
                ));
    }

    // -------------------Generic handler for all uncaught exceptions -------------------
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleAll(Exception ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        body.put("message", ex.getMessage());
        return new ResponseEntity<>(body, HttpStatus.INTERNAL_SERVER_ERROR);
    }

}
