package com.example.marketplace.controllers;

import com.example.marketplace.models.User;
import com.example.marketplace.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class UserRestController {
    private final UserService userService;

    @PostMapping("/registration")
    public ResponseEntity<?> createUser(@RequestBody User user) {
        if (!userService.createUser(user)) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("errorMessage", "Користувач з email: " + user.getEmail() + " вже існує"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("message", "Реєстрація успішна"));
    }

    @GetMapping("/user/{user}")
    public ResponseEntity<?> userInfo(@PathVariable("user") User user) {
        if (user == null) return ResponseEntity.notFound().build();

        Map<String, Object> response = new HashMap<>();
        response.put("user", user);
        response.put("products", user.getProducts());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/user/me")
    public ResponseEntity<?> getCurrentUser(Principal principal) {
        if (principal == null) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        return ResponseEntity.ok(userService.getUserByPrincipal(principal));
    }
}
