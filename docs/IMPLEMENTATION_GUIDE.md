# ShopEase - Implementation Guide

## Phase-by-Phase Implementation

### Phase 1: Database Design ✅

**Files:** `database/shopease_schema.sql`, `docs/DATABASE_DESIGN.md`

1. Install MySQL 8.0
2. Run the schema script to create all 11 tables
3. Sample data includes 5 categories, 10 products, and admin user
4. Review ER diagram in `DATABASE_DESIGN.md`

**Tables Created:**
- roles, users, categories, products
- addresses, cart, cart_items, wishlist
- orders, order_items, payments

---

### Phase 2: Spring Boot Backend ✅

**Architecture Layers:**

```
Controller → Service → Repository → Entity
     ↓
   DTO (Request/Response)
```

**Setup:**
```bash
cd shopease-backend
mvn clean install
mvn spring-boot:run
```

**Key Configurations:**
- `application.properties` - DB, JWT, Razorpay, CORS settings
- `DataInitializer.java` - Seeds roles and admin user on startup
- Hibernate `ddl-auto=update` auto-creates tables from entities

---

### Phase 3: JWT Authentication ✅

**Components:**
- `JwtTokenProvider` - Token generation & validation
- `JwtAuthenticationFilter` - Intercepts requests, validates JWT
- `SecurityConfig` - Route permissions, CORS, BCrypt encoder
- `CustomUserDetailsService` - Loads user for Spring Security

**Flow:**
```
Register/Login → Generate JWT → Client stores token
→ Subsequent requests include "Authorization: Bearer <token>"
→ Filter validates → Sets SecurityContext
```

**Token Expiry:**
- Normal: 24 hours
- Remember Me: 7 days

---

### Phase 4: Product APIs ✅

**Endpoints:**
- `GET /api/products` - Pagination, search, category filter, price range, sorting
- `GET /api/products/{id}` - Single product with wishlist status
- `GET /api/products/new-arrivals` - Latest 8 products
- `GET /api/products/top-deals` - Highest discount products
- Admin CRUD operations

**Query Parameters:**
```
?page=0&size=12&sortBy=price&sortDir=asc
&categoryId=1&minPrice=100&maxPrice=5000&search=phone
```

---

### Phase 5: Cart APIs ✅

**Features:**
- Auto-create cart on first add
- Quantity management with stock validation
- Price calculations:
  - Subtotal (effective prices)
  - Discount savings
  - Tax (18% GST)
  - Delivery (₹49, free above ₹999)
  - Grand Total

---

### Phase 6: Wishlist APIs ✅

**Features:**
- Add/remove products
- Duplicate prevention (unique constraint)
- Move to cart (add + remove from wishlist)
- Wishlist count badge

---

### Phase 7: Order APIs ✅

**Order Flow:**
```
Cart → Create Order (PENDING) → Payment → Verify → CONFIRMED
```

**Status Lifecycle:**
```
PENDING → CONFIRMED → SHIPPED → DELIVERED
              ↓
          CANCELLED
```

**On Payment Success:**
- Stock deducted
- Cart cleared
- Order status → CONFIRMED

---

### Phase 8: Payment Integration ✅

**Razorpay Flow:**

```
1. User completes checkout form
2. Backend creates Order (PENDING)
3. Backend creates Razorpay order via API
4. Frontend opens Razorpay checkout modal
5. User pays → Razorpay returns payment_id + signature
6. Backend verifies HMAC-SHA256 signature
7. On success: Order confirmed, stock updated
```

**Test Cards (Razorpay Test Mode):**
- Card: 4111 1111 1111 1111
- UPI: success@razorpay

---

### Phase 9: React Frontend ✅

**Pages:**
| Page | Route | Auth Required |
|------|-------|---------------|
| Home | `/` | No |
| Login | `/login` | No |
| Register | `/register` | No |
| Products | `/products` | No |
| Product Details | `/products/:id` | No |
| Cart | `/cart` | Yes |
| Wishlist | `/wishlist` | Yes |
| Checkout | `/checkout` | Yes |
| Orders | `/orders` | Yes |
| Profile | `/profile` | Yes |
| Admin Dashboard | `/admin` | Admin only |

**State Management:**
- `AuthContext` - User authentication state
- `CartContext` - Cart & wishlist counts

**Advanced Features:**
- Product search with debounce
- Pagination
- Lazy loading images
- Toast notifications (react-hot-toast)
- Loading spinners
- JWT expiration auto-redirect
- Role-based protected routes
- Fully responsive Tailwind UI

---

## Deployment Notes

### Backend (Production)
```bash
mvn clean package -DskipTests
java -jar target/shopease-backend-1.0.0.jar
```

### Frontend (Production)
```bash
npm run build
# Serve dist/ folder with Nginx or any static host
```

### Environment Variables
- Set `spring.datasource.*` for production DB
- Use Razorpay Live keys for production
- Set `cors.allowed-origins` to your frontend domain
- Use strong `jwt.secret` (256+ bits)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Check `cors.allowed-origins` in application.properties |
| 401 on API calls | Ensure JWT token is sent in Authorization header |
| Razorpay fails | Verify test keys, check amount is in paise |
| DB connection fails | Verify MySQL is running, credentials correct |
| Admin login fails | Run DataInitializer or SQL script for admin user |
