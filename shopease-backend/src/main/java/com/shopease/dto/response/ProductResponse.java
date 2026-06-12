package com.shopease.dto.response;

import lombok.*;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private BigDecimal effectivePrice;
    private Long categoryId;
    private String categoryName;
    private String brand;
    private BigDecimal rating;
    private Integer stock;
    private String imageUrl;
    private Boolean inWishlist;
}
