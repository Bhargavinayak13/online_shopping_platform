package com.shopease.service;

import com.shopease.dto.request.ProductRequest;
import com.shopease.dto.response.PageResponse;
import com.shopease.dto.response.ProductResponse;
import com.shopease.entity.Category;
import com.shopease.entity.Product;
import com.shopease.exception.ResourceNotFoundException;
import com.shopease.repository.CategoryRepository;
import com.shopease.repository.ProductRepository;
import com.shopease.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final WishlistRepository wishlistRepository;

    public PageResponse<ProductResponse> getAllProducts(int page, int size, String sortBy, String sortDir,
                                                        Long categoryId, BigDecimal minPrice, BigDecimal maxPrice,
                                                        String search, Long userId) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Product> productPage;
        if (search != null && !search.isBlank()) {
            productPage = productRepository.searchProducts(search, pageable);
        } else if (categoryId != null && minPrice != null && maxPrice != null) {
            productPage = productRepository.findByCategoryAndPriceRange(categoryId, minPrice, maxPrice, pageable);
        } else if (categoryId != null) {
            productPage = productRepository.findByCategoryIdAndIsActiveTrue(categoryId, pageable);
        } else if (minPrice != null && maxPrice != null) {
            productPage = productRepository.findByPriceRange(minPrice, maxPrice, pageable);
        } else {
            productPage = productRepository.findByIsActiveTrue(pageable);
        }

        Page<ProductResponse> responsePage = productPage.map(p -> mapToResponse(p, userId));
        return PageResponse.from(responsePage);
    }

    public ProductResponse getProductById(Long id, Long userId) {
        Product product = productRepository.findById(id)
                .filter(Product::getIsActive)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapToResponse(product, userId);
    }

    public List<ProductResponse> getNewArrivals(Long userId) {
        return productRepository.findTop8ByIsActiveTrueOrderByCreatedAtDesc()
                .stream().map(p -> mapToResponse(p, userId)).collect(Collectors.toList());
    }

    public List<ProductResponse> getTopDeals(Long userId) {
        return productRepository.findTopDeals(PageRequest.of(0, 8))
                .stream().map(p -> mapToResponse(p, userId)).collect(Collectors.toList());
    }

    @Transactional
    public ProductResponse createProduct(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .discountPrice(request.getDiscountPrice())
                .category(category)
                .brand(request.getBrand())
                .rating(request.getRating() != null ? request.getRating() : BigDecimal.ZERO)
                .stock(request.getStock())
                .imageUrl(request.getImageUrl())
                .isActive(true)
                .build();

        return mapToResponse(productRepository.save(product), null);
    }

    @Transactional
    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setDiscountPrice(request.getDiscountPrice());
        product.setCategory(category);
        product.setBrand(request.getBrand());
        if (request.getRating() != null) product.setRating(request.getRating());
        product.setStock(request.getStock());
        if (request.getImageUrl() != null) product.setImageUrl(request.getImageUrl());

        return mapToResponse(productRepository.save(product), null);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        product.setIsActive(false);
        productRepository.save(product);
    }

    private ProductResponse mapToResponse(Product product, Long userId) {
        boolean inWishlist = userId != null &&
                wishlistRepository.existsByUserIdAndProductId(userId, product.getId());

        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .discountPrice(product.getDiscountPrice())
                .effectivePrice(product.getEffectivePrice())
                .categoryId(product.getCategory().getId())
                .categoryName(product.getCategory().getName())
                .brand(product.getBrand())
                .rating(product.getRating())
                .stock(product.getStock())
                .imageUrl(product.getImageUrl())
                .inWishlist(inWishlist)
                .build();
    }
}
