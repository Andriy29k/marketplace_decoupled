package com.example.marketplace.controllers;

import com.example.marketplace.models.User;
import com.example.marketplace.models.enums.Role;
import com.example.marketplace.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {
    private final UserService userService;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.list();
    }

    @PostMapping("/user/ban/{id}")
    public ResponseEntity<String> userBan(@PathVariable("id") Long id) {
        userService.banUser(id);
        return ResponseEntity.ok("User status updated");
    }

    @GetMapping("/user/{user}")
    public Map<String, Object> getUserForEdit(@PathVariable("user") User user) {
        return Map.of(
                "user", user,
                "roles", Role.values()
        );
    }

    @PostMapping("/user/edit")
    public ResponseEntity<String> userEdit(@RequestParam("userId") User user, @RequestBody Map<String, String> form) {
        userService.changeUserRoles(user, form);
        return ResponseEntity.ok("Roles updated successfully");
    }
}