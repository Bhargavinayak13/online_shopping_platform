package com.shopease.service;

import com.shopease.dto.request.WishlistRequest;
import com.shopease.dto.response.ProductResponse;
import com.shopease.entity.Product;
import com.shopease.entity.User;
import com.shopease.entity.Wishlist;
import com.shopease.exception.BadRequestException;
import com.shopease.exception.ResourceNotFoundException;
import com.shopease.repository.ProductRepository;
import com.shopease.repository.UserRepository;
import com.shopease.repository.WishlistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final CartService cartService;

    public List<ProductResponse> getWishlist(Long userId) {
        return wishlistRepository.findByUserId(userId).stream()
                .map(w -> mapToProductResponse(w.getProduct()))
                .collect(Collectors.toList());
    }

    public long getWishlistCount(Long userId) {
        return wishlistRepository.countByUserId(userId);
    }

    @Transactional
    public void addToWishlist(Long userId, WishlistRequest request) {
        if (wishlistRepository.existsByUserIdAndProductId(userId, request.getProductId())) {
            throw new BadRequestException("Product already in wishlist");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Product product = productRepository.findById(request.getProductId())
                .filter(Product::getIsActive)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        wishlistRepository.save(Wishlist.builder().user(user).product(product).build());
    }

    @Transactional
    public void removeFromWishlist(Long userId, Long productId) {
        wishlistRepository.deleteByUserIdAndProductId(userId, productId);
    }

    @Transactional
    public void moveToCart(Long userId, Long productId) {
        if (!wishlistRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new BadRequestException("Product not in wishlist");
        }
        cartService.addToCart(userId, com.shopease.dto.request.CartItemRequest.builder()
                .productId(productId).quantity(1).build());
        wishlistRepository.deleteByUserIdAndProductId(userId, productId);
    }

    private ProductResponse mapToProductResponse(Product product) {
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
                .inWishlist(true)
                .build();
    }
}
