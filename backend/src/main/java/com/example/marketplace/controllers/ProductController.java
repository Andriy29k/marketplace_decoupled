package com.example.marketplace.controllers;

import com.example.marketplace.models.Product;
import com.example.marketplace.services.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> products(@RequestParam(name = "title", required = false) String title,
                                                        Principal principal) {
        Map<String, Object> response = new HashMap<>();
        response.put("products", productService.listProducts(title));
        response.put("user", productService.getUserByPrincipal(principal));
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> productInfo(@PathVariable Long id) {
        Product product = productService.getProductById(id);
        if (product == null) return ResponseEntity.notFound().build();

        Map<String, Object> response = new HashMap<>();
        response.put("product", product);
        response.put("images", product.getImages());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/create")
    public ResponseEntity<?> createProduct(@RequestParam(value = "file1", required = false) MultipartFile file1,
                                           @RequestParam(value = "file2", required = false) MultipartFile file2,
                                           @RequestParam(value = "file3", required = false) MultipartFile file3,
                                           @ModelAttribute Product product,
                                           Principal principal) throws IOException {
        productService.saveProduct(principal, product, file1, file2, file3);
        return ResponseEntity.status(HttpStatus.CREATED).body("Product created successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok("Product deleted");
    }
}
