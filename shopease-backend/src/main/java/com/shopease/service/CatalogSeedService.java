package com.shopease.service;

import com.shopease.entity.Category;
import com.shopease.entity.Product;
import com.shopease.repository.CategoryRepository;
import com.shopease.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CatalogSeedService {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    private record CategorySeed(String name, String description, String imageUrl) {}
    private record ProductSeed(String name, String description, BigDecimal price, BigDecimal discountPrice,
                               String categoryName, String brand, BigDecimal rating, int stock, String imageUrl) {}

    private static final List<CategorySeed> CATEGORIES = List.of(
            new CategorySeed("Electronics", "Latest gadgets and devices",
                    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop"),
            new CategorySeed("Fashion", "Trendy clothing and accessories",
                    "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop"),
            new CategorySeed("Home & Kitchen", "Home essentials and appliances",
                    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop"),
            new CategorySeed("Books", "Books and educational materials",
                    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop"),
            new CategorySeed("Sports", "Sports equipment and gear",
                    "https://images.unsplash.com/photo-1461896836934-ff606ba7601c?w=300&h=300&fit=crop")
    );

    private static final List<ProductSeed> PRODUCTS = List.of(
            new ProductSeed("iPhone 15 Pro", "Latest Apple smartphone with A17 Pro chip and titanium design",
                    bd("134900"), bd("129900"), "Electronics", "Apple", bd("4.8"), 50,
                    "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop"),
            new ProductSeed("Samsung Galaxy S24", "Flagship Android phone with AI features and 200MP camera",
                    bd("79999"), bd("74999"), "Electronics", "Samsung", bd("4.6"), 75,
                    "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop"),
            new ProductSeed("MacBook Air M3", "Ultra-thin laptop with Apple M3 chip, 18hr battery",
                    bd("114900"), bd("109900"), "Electronics", "Apple", bd("4.9"), 30,
                    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop"),
            new ProductSeed("Sony WH-1000XM5", "Industry-leading noise cancelling wireless headphones",
                    bd("29990"), bd("26990"), "Electronics", "Sony", bd("4.7"), 100,
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"),
            new ProductSeed("Samsung 55\" 4K TV", "Crystal UHD Smart TV with HDR10+",
                    bd("42999"), bd("37999"), "Electronics", "Samsung", bd("4.5"), 40,
                    "https://images.unsplash.com/photo-1593359671379-a8ee722e2661?w=500&h=500&fit=crop"),
            new ProductSeed("Boat Airdopes 141", "True wireless earbuds with ENx technology",
                    bd("1299"), bd("999"), "Electronics", "boAt", bd("4.2"), 500,
                    "https://images.unsplash.com/photo-1598331668826-457c3160e1a0?w=500&h=500&fit=crop"),
            new ProductSeed("Nike Air Max 90", "Classic running shoes with visible Air cushioning",
                    bd("10995"), bd("8995"), "Fashion", "Nike", bd("4.5"), 200,
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"),
            new ProductSeed("Levi's 501 Jeans", "Original straight fit denim jeans",
                    bd("3999"), bd("2999"), "Fashion", "Levi's", bd("4.3"), 150,
                    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop"),
            new ProductSeed("Allen Solly Formal Shirt", "Premium cotton formal shirt for men",
                    bd("1999"), bd("1499"), "Fashion", "Allen Solly", bd("4.4"), 180,
                    "https://images.unsplash.com/photo-1596755094514-f87e34085b23?w=500&h=500&fit=crop"),
            new ProductSeed("Fossil Gen 6 Smartwatch", "Stylish smartwatch with heart rate monitor",
                    bd("14995"), bd("11999"), "Fashion", "Fossil", bd("4.6"), 90,
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"),
            new ProductSeed("Instant Pot Duo", "7-in-1 electric pressure cooker, 6 quart",
                    bd("8999"), bd("7499"), "Home & Kitchen", "Instant Pot", bd("4.6"), 80,
                    "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500&h=500&fit=crop"),
            new ProductSeed("Philips Air Fryer", "Digital air fryer with rapid air technology",
                    bd("6999"), bd("5499"), "Home & Kitchen", "Philips", bd("4.5"), 120,
                    "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=500&fit=crop"),
            new ProductSeed("Milton Thermosteel Flask", "1 litre stainless steel vacuum flask",
                    bd("899"), bd("699"), "Home & Kitchen", "Milton", bd("4.3"), 300,
                    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop"),
            new ProductSeed("Atomic Habits", "Bestselling book on building good habits by James Clear",
                    bd("599"), bd("449"), "Books", "Penguin", bd("4.9"), 500,
                    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop"),
            new ProductSeed("Rich Dad Poor Dad", "Personal finance classic by Robert Kiyosaki",
                    bd("399"), bd("299"), "Books", "Plata Publishing", bd("4.7"), 400,
                    "https://images.unsplash.com/photo-1512820790801-4153d5558a35?w=500&h=500&fit=crop"),
            new ProductSeed("Yoga Mat Premium", "6mm non-slip TPE exercise yoga mat",
                    bd("1999"), bd("1499"), "Sports", "FitLife", bd("4.4"), 300,
                    "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop"),
            new ProductSeed("Dumbbell Set 20kg", "Adjustable vinyl dumbbell set for home gym",
                    bd("4999"), bd("3999"), "Sports", "ProFit", bd("4.5"), 60,
                    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&h=500&fit=crop"),
            new ProductSeed("Nivia Football", "FIFA approved size 5 football",
                    bd("899"), bd("749"), "Sports", "Nivia", bd("4.3"), 250,
                    "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&h=500&fit=crop"),
            new ProductSeed("Cricket Bat English Willow", "Professional grade cricket bat",
                    bd("3499"), bd("2799"), "Sports", "SG", bd("4.6"), 45,
                    "https://images.unsplash.com/photo-1531415071318-83bb6be408bb?w=500&h=500&fit=crop"),
            new ProductSeed("OnePlus Nord CE 4", "Fast charging 5G smartphone with AMOLED display",
                    bd("24999"), bd("22999"), "Electronics", "OnePlus", bd("4.4"), 65,
                    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop")
    );

    private static BigDecimal bd(String value) {
        return new BigDecimal(value);
    }

    @Transactional
    public Map<String, Object> seedCatalog() {
        int categoriesUpdated = 0;
        int productsCreated = 0;
        int productsUpdated = 0;

        for (CategorySeed seed : CATEGORIES) {
            if (upsertCategory(seed) != null) {
                categoriesUpdated++;
            }
        }

        for (ProductSeed seed : PRODUCTS) {
            if (upsertProduct(seed)) {
                productsCreated++;
            } else {
                productsUpdated++;
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("categories", categoryRepository.count());
        result.put("products", productRepository.count());
        result.put("productsCreated", productsCreated);
        result.put("productsUpdated", productsUpdated);
        result.put("message", "Catalog seeded successfully with images");
        log.info("Catalog seed: {}", result);
        return result;
    }

    private Category upsertCategory(CategorySeed seed) {
        Optional<Category> existing = categoryRepository.findByName(seed.name());
        if (existing.isPresent()) {
            Category cat = existing.get();
            if (needsImageFix(cat.getImageUrl())) {
                cat.setImageUrl(seed.imageUrl());
                cat.setDescription(seed.description());
                cat.setIsActive(true);
                return categoryRepository.save(cat);
            }
            return null;
        }
        return categoryRepository.save(Category.builder()
                .name(seed.name())
                .description(seed.description())
                .imageUrl(seed.imageUrl())
                .isActive(true)
                .build());
    }

    private boolean upsertProduct(ProductSeed seed) {
        Category category = categoryRepository.findByName(seed.categoryName())
                .orElseGet(() -> categoryRepository.save(Category.builder()
                        .name(seed.categoryName())
                        .description(seed.categoryName())
                        .imageUrl("https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop")
                        .isActive(true)
                        .build()));

        Optional<Product> existing = productRepository.findByNameIgnoreCase(seed.name());
        if (existing.isPresent()) {
            Product p = existing.get();
            boolean changed = false;
            if (needsImageFix(p.getImageUrl())) {
                p.setImageUrl(seed.imageUrl());
                changed = true;
            }
            if (p.getDiscountPrice() == null && seed.discountPrice() != null) {
                p.setDiscountPrice(seed.discountPrice());
                changed = true;
            }
            if (!Boolean.TRUE.equals(p.getIsActive())) {
                p.setIsActive(true);
                changed = true;
            }
            if (changed) {
                productRepository.save(p);
            }
            return false;
        }

        productRepository.save(Product.builder()
                .name(seed.name())
                .description(seed.description())
                .price(seed.price())
                .discountPrice(seed.discountPrice())
                .category(category)
                .brand(seed.brand())
                .rating(seed.rating())
                .stock(seed.stock())
                .imageUrl(seed.imageUrl())
                .isActive(true)
                .build());
        return true;
    }

    private boolean needsImageFix(String imageUrl) {
        return imageUrl == null || imageUrl.isBlank()
                || imageUrl.startsWith("/images/")
                || imageUrl.contains("placeholder");
    }
}
