
package com.shopease.controller;

import com.shopease.dto.request.ProductRequest;
import com.shopease.dto.response.ApiResponse;
import com.shopease.dto.response.PageResponse;
import com.shopease.dto.response.ProductResponse;
import com.shopease.service.ProductService;
import com.shopease.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final SecurityUtil securityUtil;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<ProductResponse>>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) String search) {

        Long userId = null;
        try {
            userId = securityUtil.getCurrentUserId();
        } catch (Exception ignored) {}

        return ResponseEntity.ok(ApiResponse.success(
                productService.getAllProducts(page, size, sortBy, sortDir, categoryId, minPrice, maxPrice, search, userId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductResponse>> getProduct(@PathVariable Long id) {
        Long userId = null;
        try {
            userId = securityUtil.getCurrentUserId();
        } catch (Exception ignored) {}

        return ResponseEntity.ok(ApiResponse.success(productService.getProductById(id, userId)));
    }

    @GetMapping("/new-arrivals")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getNewArrivals() {
        Long userId = null;
        try {
            userId = securityUtil.getCurrentUserId();
        } catch (Exception ignored) {}

        return ResponseEntity.ok(ApiResponse.success(productService.getNewArrivals(userId)));
    }

    @GetMapping("/top-deals")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getTopDeals() {
        Long userId = null;
        try {
            userId = securityUtil.getCurrentUserId();
        } catch (Exception ignored) {}

        return ResponseEntity.ok(ApiResponse.success(productService.getTopDeals(userId)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ProductResponse>> createProduct(@Valid @RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Product created", productService.createProduct(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<ProductResponse>> updateProduct(
            @PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Product updated", productService.updateProduct(id, request)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponse.success("Product deleted", null));
    }
}


