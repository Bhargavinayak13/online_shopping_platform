# ShopEase - Database Design (Phase 1)

## ER Diagram

```mermaid
erDiagram
    ROLES ||--o{ USERS : has
    USERS ||--o{ ADDRESSES : owns
    USERS ||--o| CART : has
    USERS ||--o{ WISHLIST : saves
    USERS ||--o{ ORDERS : places
    CATEGORIES ||--o{ PRODUCTS : contains
    CART ||--o{ CART_ITEMS : contains
    PRODUCTS ||--o{ CART_ITEMS : added_to
    PRODUCTS ||--o{ WISHLIST : saved_in
    PRODUCTS ||--o{ ORDER_ITEMS : ordered_as
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o| PAYMENTS : has
    ADDRESSES ||--o{ ORDERS : ships_to

    ROLES {
        bigint id PK
        varchar name UK
        timestamp created_at
    }

    USERS {
        bigint id PK
        varchar first_name
        varchar last_name
        varchar email UK
        varchar phone
        varchar password
        bigint role_id FK
        boolean is_active
        varchar reset_token
        datetime reset_token_expiry
    }

    CATEGORIES {
        bigint id PK
        varchar name UK
        text description
        varchar image_url
        boolean is_active
    }

    PRODUCTS {
        bigint id PK
        varchar name
        text description
        decimal price
        decimal discount_price
        bigint category_id FK
        varchar brand
        decimal rating
        int stock
        varchar image_url
    }

    ADDRESSES {
        bigint id PK
        bigint user_id FK
        varchar full_name
        varchar phone
        text address_line
        varchar city
        varchar state
        varchar pincode
        boolean is_default
    }

    CART {
        bigint id PK
        bigint user_id FK UK
    }

    CART_ITEMS {
        bigint id PK
        bigint cart_id FK
        bigint product_id FK
        int quantity
    }

    WISHLIST {
        bigint id PK
        bigint user_id FK
        bigint product_id FK
    }

    ORDERS {
        bigint id PK
        varchar order_number UK
        bigint user_id FK
        bigint address_id FK
        enum status
        decimal subtotal
        decimal discount
        decimal tax
        decimal delivery_charges
        decimal grand_total
    }

    ORDER_ITEMS {
        bigint id PK
        bigint order_id FK
        bigint product_id FK
        varchar product_name
        int quantity
        decimal unit_price
        decimal total_price
    }

    PAYMENTS {
        bigint id PK
        bigint order_id FK
        varchar razorpay_order_id
        varchar razorpay_payment_id
        varchar razorpay_signature
        decimal amount
        enum status
    }
```

## Table Relationships

| Parent Table | Child Table | Relationship | FK Column |
|-------------|-------------|--------------|-----------|
| roles | users | One-to-Many | users.role_id |
| users | addresses | One-to-Many | addresses.user_id |
| users | cart | One-to-One | cart.user_id |
| users | wishlist | One-to-Many | wishlist.user_id |
| users | orders | One-to-Many | orders.user_id |
| categories | products | One-to-Many | products.category_id |
| cart | cart_items | One-to-Many | cart_items.cart_id |
| products | cart_items | One-to-Many | cart_items.product_id |
| products | wishlist | One-to-Many | wishlist.product_id |
| orders | order_items | One-to-Many | order_items.order_id |
| orders | payments | One-to-One | payments.order_id |
| addresses | orders | One-to-Many | orders.address_id |

## Primary Keys

All tables use `BIGINT AUTO_INCREMENT` as primary key (`id`).

## Indexes & Constraints

- `users.email` - UNIQUE
- `categories.name` - UNIQUE
- `orders.order_number` - UNIQUE
- `cart.user_id` - UNIQUE (one cart per user)
- `cart_items(cart_id, product_id)` - UNIQUE composite
- `wishlist(user_id, product_id)` - UNIQUE composite

## Order Status Flow

```
PENDING → CONFIRMED → SHIPPED → DELIVERED
    ↓
CANCELLED (only from PENDING or CONFIRMED)
```

## Payment Status Flow

```
PENDING → SUCCESS
    ↓
FAILED
```
