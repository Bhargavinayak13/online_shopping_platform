package com.shopease.controller;

import com.shopease.dto.response.ApiResponse;
import com.shopease.service.CatalogSeedService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dev")
@RequiredArgsConstructor
public class DevSeedController {

    private final CatalogSeedService catalogSeedService;

    /** One-click seed: POST or visit via tool — inserts categories, products, and fixes broken images */
    @GetMapping("/seed")
    @PostMapping("/seed")
    public ResponseEntity<ApiResponse<Map<String, Object>>> seedCatalog() {
        return ResponseEntity.ok(ApiResponse.success(catalogSeedService.seedCatalog()));
    }
}
