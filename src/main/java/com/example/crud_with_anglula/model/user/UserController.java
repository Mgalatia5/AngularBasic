package com.example.crud_with_anglula.model.user;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("api/v1/user")
//@CrossOrigin(origins = "http://localhost:4200")

public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<String> create(@RequestBody User user) {
        return ResponseEntity.ok(userService.createUser(user));
    }

    @PreAuthorize("hasAuthority('CAN_VIEW_USERS')")
    @GetMapping
    public ResponseEntity<List<User>> findAll() {
        return ResponseEntity.ok(userService.findAll());
    }

    @GetMapping("/{userId}")
    public ResponseEntity<User> findByUserId(@PathVariable long userId) {
        return ResponseEntity.ok(userService.findById(userId));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteByUserId(@PathVariable Integer userId) {
        return  ResponseEntity.ok(userService.deleteById(userId));
    }


    @PreAuthorize("hasAuthority('ASSIGN_LOAD')")
    @PostMapping("/assign-load")
    public String assignLoad(@RequestBody String  req) {
        return "Load assigned : "+req;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin/users")
    public String listUsers() {
        return "Admin users page";
    }


    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard")
    public ResponseEntity<?> adminDashboard() {
        return ResponseEntity.ok(Map.of("message","Admin dashboard - sensitive info"));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/getusers")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userService.findAll());
    }




}
