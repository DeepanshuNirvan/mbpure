# MB Pure — Premium FMCG E-Commerce Platform

Ultra-premium e-commerce platform for MB Pure — selling Spices, Whole Spices, Dry Fruits, and FMCG Packaged Goods.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express (functional, MVC) |
| Database | PostgreSQL + Sequelize ORM |
| Payments | Razorpay |
| Email | Nodemailer (SMTP) |
| SMS | Fast2SMS |
| State | Zustand (persisted) |
| Data fetching | TanStack React Query |
| Animations | Framer Motion, GSAP |

---

## Project Structure

```
mbpure/
├── backend/           Node.js Express API
│   ├── src/
│   │   ├── modules/   auth / product / category / order / blog / media / admin / setting / wishlist
│   │   ├── models/    Sequelize models (10 models)
│   │   ├── middleware/ auth, errorHandler, upload, validate
│   │   ├── utils/     response, email, sms, slugify, generateOrderNumber
│   │   ├── migrations/ 10 migration files
│   │   ├── seeders/   admin user, settings, categories, products
│   │   ├── app.js
│   │   └── server.js
│   └── uploads/       uploaded files (products/, banners/, blogs/)
│
└── frontend/          React SPA
    ├── src/
    │   ├── pages/     13 public pages + 11 admin pages
    │   ├── components/ layout, common, home, product, cart, animations
    │   ├── store/     Zustand stores (cart, theme, wishlist)
    │   ├── api/       Axios API clients
    │   ├── hooks/     Custom React hooks
    │   └── App.jsx    Routes + theme setup
    └── public/        manifest.json, favicon
```

---

## Setup & Run Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL 14+ (running locally or cloud)
- npm or yarn

---

### Step 1 — Clone & Setup

```bash
# If not already in the directory
cd mbpure
```

---

### Step 2 — Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy env file and fill in your values
cp .env.example .env
```

Open `backend/.env` and configure:

```env
# Required — PostgreSQL database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mbpure_db
DB_USER=postgres
DB_PASS=yourpassword

# Required — JWT secret (generate a strong random string)
JWT_SECRET=your_super_secret_key_minimum_32_characters

# Required — Admin account
ADMIN_EMAIL=admin@mbpure.com
ADMIN_PASSWORD=Admin@123456

# Email (Gmail App Password recommended)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_FROM=MB Pure <noreply@mbpure.com>

# SMS (Fast2SMS — get free API key at fast2sms.com)
SMS_API_KEY=your_fast2sms_api_key

# Razorpay (get keys at razorpay.com/dashboard)
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_SECRET=your_razorpay_secret

# Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
```

---

### Step 3 — Create PostgreSQL Database

```bash
# Connect to PostgreSQL and create the database
psql -U postgres -c "CREATE DATABASE mbpure_db;"
```

Or use pgAdmin to create a database named `mbpure_db`.

---

### Step 4 — Run Migrations & Seed Data

```bash
# From the backend/ directory
npm run migrate      # Creates all tables
npm run seed         # Seeds admin user, settings, categories, sample products
```

---

### Step 5 — Start Backend

```bash
npm run dev          # Development (nodemon, auto-restart)
# OR
npm start            # Production
```

Backend runs at: **http://localhost:5000**

Health check: http://localhost:5000/api/v1/health

---

### Step 6 — Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Copy env file
cp .env.example .env
```

Open `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxx    # Same as backend
```

---

### Step 7 — Start Frontend

```bash
npm run dev
```

Frontend runs at: **http://localhost:5173**

---

## Access Points

| URL | Description |
|-----|-------------|
| http://localhost:5173 | Customer-facing storefront |
| http://localhost:5173/admin/login | Admin panel login |
| http://localhost:5000/api/v1/health | Backend health check |
| http://localhost:5000/uploads/ | Uploaded files |

**Default admin credentials:**
- Email: `admin@mbpure.com` (or what you set in `.env`)
- Password: `Admin@123456` (or what you set in `.env`)

---

## Features

### Customer Side
- Browse products by category, price, tags, search
- Product detail with image gallery + zoom
- Add to cart (persistent, no login required)
- Wishlist
- Guest checkout — name + phone (required) + address
- Razorpay online payment OR Cash on Delivery
- Order confirmation via email + SMS
- Track order by order number
- My Orders via OTP-based phone login
- 4 visual themes: Light, Dark, Premium Gold, Earthy Organic
- PWA installable

### Admin Panel
- Dashboard with revenue stats and recent orders
- Products — add/edit/delete, image upload, stock management, featured/bestseller toggles
- Categories — full CRUD, auto-reflects in storefront
- Orders — view all, update status, filter by status/date
- Blogs — rich text, publish/unpublish
- Media library — upload/manage images
- Settings — site name, logo, colors, contact info, social links, payment toggles, SEO, team management

---

## API Endpoints Reference

### Public
```
GET  /api/v1/health
GET  /api/v1/products          ?category&search&minPrice&maxPrice&tags&sort&page&limit
GET  /api/v1/products/:slug
GET  /api/v1/products/featured
GET  /api/v1/products/bestsellers
GET  /api/v1/categories
GET  /api/v1/categories/:slug
GET  /api/v1/blogs             ?page&limit&tag
GET  /api/v1/blogs/:slug
GET  /api/v1/settings/public
GET  /api/v1/orders/track/:orderNumber
POST /api/v1/orders            (place order)
POST /api/v1/orders/razorpay/create
POST /api/v1/orders/razorpay/verify
POST /api/v1/auth/send-otp     (customer OTP)
POST /api/v1/auth/verify-otp
```

### Admin (JWT required)
```
POST /api/v1/auth/login
GET  /api/v1/admin/dashboard
GET  /api/v1/admin/orders
GET  /api/v1/products          (with admin=true shows all including inactive)
POST /api/v1/products
PUT  /api/v1/products/:id
DELETE /api/v1/products/:id
POST /api/v1/categories
PUT  /api/v1/categories/:id
DELETE /api/v1/categories/:id
PATCH /api/v1/orders/:id/status
POST /api/v1/blogs
PUT  /api/v1/blogs/:id
DELETE /api/v1/blogs/:id
POST /api/v1/media/upload
PUT  /api/v1/settings/bulk
```

---

## Email Setup (Gmail)

1. Enable 2-Step Verification on your Gmail account
2. Go to Google Account → Security → App Passwords
3. Generate an app password for "Mail"
4. Use that 16-character password as `EMAIL_PASS` in `.env`

---

## Razorpay Setup

1. Sign up at [razorpay.com](https://razorpay.com)
2. Go to Dashboard → Settings → API Keys
3. Generate Test API keys
4. Set `RAZORPAY_KEY_ID` and `RAZORPAY_SECRET` in both `backend/.env` and `frontend/.env`
5. For production: activate your account and use Live keys

---

## Fast2SMS Setup (Free SMS)

1. Sign up at [fast2sms.com](https://www.fast2sms.com)
2. Get your API key from the dashboard
3. Set `SMS_API_KEY` in `backend/.env`
4. Free tier allows ~100 SMS/day for testing

---

## Deployment

### Frontend → Vercel

```bash
cd frontend
npm run build

# Push to GitHub, then connect repo at vercel.com
# Add environment variable: VITE_API_URL=https://your-backend-domain.com
# Add VITE_RAZORPAY_KEY_ID
```

### Backend → Railway / Render / VPS

```bash
# Set all .env variables in your hosting dashboard
# Start command: npm start
# Make sure PostgreSQL connection string is set
```

### Database → Supabase / Railway PostgreSQL / Neon

1. Create a PostgreSQL database on your chosen provider
2. Get the connection string
3. Update `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` in backend env
4. Run `npm run migrate` against the cloud DB

---

## Development Tips

- Backend uses `sequelize.sync({ alter: true })` in development — it auto-updates table structure
- In production, always use migrations: `npm run migrate`
- OTP is returned in the API response in `NODE_ENV=development` for easy testing
- Uploads are stored locally in `backend/uploads/` — use cloud storage (S3/Cloudinary) for production
- The admin seeder creates the admin from `ADMIN_EMAIL` + `ADMIN_PASSWORD` env vars

---

## Security

- JWT for admin authentication (never exposed to public endpoints)
- Rate limiting on all routes (10 req/15min on auth, 200 req/15min general)
- Helmet.js for security headers
- Input validation with Joi on all write endpoints
- SQL injection protected via Sequelize ORM parameterized queries
- XSS protection via helmet CSP
- CORS restricted to frontend URL only
- No sensitive fields returned in API responses (passwordHash, etc.)
- Razorpay payment verification via HMAC-SHA256 signature
- File upload: images only, max 5MB, organized directory structure
