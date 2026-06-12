# ShopEase - Online Shopping Platform

A full-stack E-Commerce platform built with **React**, **Spring Boot**, **MySQL**, and **Razorpay**.

## Project Structure

```
ShopEase/
├── database/                  # Phase 1: MySQL schema & sample data
│   └── shopease_schema.sql
├── docs/                      # Architecture documentation
│   ├── DATABASE_DESIGN.md     # ER diagram & table relationships
│   └── IMPLEMENTATION_GUIDE.md
├── shopease-backend/          # Phase 2-8: Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/shopease/
│       ├── entity/            # JPA entities
│       ├── repository/        # Spring Data JPA
│       ├── service/           # Business logic
│       ├── controller/        # REST endpoints
│       ├── dto/               # Request/Response DTOs
│       ├── security/          # JWT + Spring Security
│       └── exception/         # Global exception handler
└── shopease-frontend/         # Phase 9: React SPA
    ├── src/
    │   ├── api/               # Axios API layer
    │   ├── context/           # Auth & Cart state
    │   ├── components/        # Reusable UI components
    │   └── pages/             # All application pages
    └── package.json
```

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, React Router, Axios, Context API, Tailwind CSS |
| Backend  | Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA |
| Database | MySQL 8.0 |
| Auth     | JWT (JSON Web Tokens) + BCrypt |
| Payment  | Razorpay Payment Gateway |
| Build    | Maven (Backend), Vite (Frontend) |

## Features

- User Registration & Login with JWT
- Remember Me, Forgot/Reset Password
- Product listing with search, filter, sort, pagination
- Shopping Cart with tax & delivery calculations
- Wishlist management
- Razorpay payment integration
- Order management with status tracking
- User profile & saved addresses
- Admin dashboard (users, products, categories, orders)

## Quick Start

### Prerequisites

- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.8+

### 1. Database Setup (Phase 1)

```bash
mysql -u root -p < database/shopease_schema.sql
```

### 2. Backend Setup (Phase 2-8)

```bash
cd shopease-backend

# Update application.properties with your MySQL credentials
# Update Razorpay keys in application.properties

mvn clean install
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### 3. Frontend Setup (Phase 9)

```bash
cd shopease-frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at: `http://localhost:3000`

## Default Credentials

| Role  | Email              | Password  |
|-------|-------------------|-----------|
| Admin | admin@shopease.com | Admin@123 |

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password

### Products
- `GET /api/products` - List products (search, filter, paginate)
- `GET /api/products/{id}` - Product details
- `POST /api/products` - Create (Admin)
- `PUT /api/products/{id}` - Update (Admin)
- `DELETE /api/products/{id}` - Delete (Admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update/{productId}` - Update quantity
- `DELETE /api/cart/remove/{productId}` - Remove item

### Wishlist
- `POST /api/wishlist/add` - Add to wishlist
- `DELETE /api/wishlist/remove/{productId}` - Remove
- `POST /api/wishlist/move-to-cart/{productId}` - Move to cart

### Orders
- `POST /api/orders` - Place order
- `GET /api/orders` - Order history
- `PUT /api/orders/{id}/cancel` - Cancel order

### Payment
- `POST /api/payment/create` - Create Razorpay order
- `POST /api/payment/verify` - Verify payment

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - List users
- `PUT /api/admin/users/{id}/block` - Block user
- `PUT /api/admin/orders/{id}/status` - Update order status

## Razorpay Configuration

1. Create account at [razorpay.com](https://razorpay.com)
2. Get Test API keys from Dashboard → Settings → API Keys
3. Update `application.properties`:
   ```properties
   razorpay.key.id=rzp_test_YOUR_KEY
   razorpay.key.secret=YOUR_SECRET
   ```

## License

MIT License - Free for educational and commercial use.
