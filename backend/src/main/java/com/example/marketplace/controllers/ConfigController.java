package com.example.marketplace.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    @Value("${app.background-color:#f8fafc}")
    private String bgColor;

    @Value("${app.stage.name:local}")
    private String stageName;

    @GetMapping("/theme")
    public Map<String, String> getTheme() {
        return Map.of(
                "backgroundColor", bgColor,
                "stageName", stageName
        );
    }
}
