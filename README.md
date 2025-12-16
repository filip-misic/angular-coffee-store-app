# ☕ Beans & Brews - Full-Stack Coffee Ordering System

A modern, full-stack web application for ordering coffee online. Built with Angular and Node.js/Express, featuring user authentication, shopping cart functionality, order management, and store locator with Google Maps integration.

## 🚀 Features

### Customer Features
- **User Authentication**: Secure sign up and sign in with bcrypt password hashing
- **Menu Browsing**: Browse coffee menu organized by categories (Espressos, Milk-Based, Single Origin, Quick Options)
- **Shopping Cart**: Add items to cart, adjust quantities, and view totals with persistent localStorage
- **Secure Checkout**: Protected checkout flow requiring authentication
- **Store Locator**: Search and filter store locations with Google Maps directions integration
- **Order History**: View order confirmations with pickup times
- **404 Page**: User-friendly error page for invalid routes
- **Skeleton Loaders**: Smooth loading animations for better perceived performance
- **Error Handling**: Automatic retry logic and user-friendly error messages

### Admin Features
- **Order Management**: View all pending orders in real-time
- **Order Completion**: Mark orders as completed when picked up
- **Order Filtering**: Automatically hide completed orders from active view

## 🛠️ Tech Stack

### Frontend
- **Angular 20** - Modern TypeScript framework
- **RxJS** - Reactive programming for state management
- **Angular Router** - Client-side routing with route guards and wildcard routes
- **Angular Forms** - Form handling and validation
- **HTTP Interceptors** - Global error handling and automatic retry logic
- **CSS3** - Custom styling with responsive design and skeleton loaders
- **Environment Configuration** - Separate configs for development and production

### Backend
- **Node.js** - Runtime environment
- **Express.js 5** - Web application framework
- **bcryptjs** - Password hashing and security
- **CORS** - Cross-origin resource sharing
- **File-based Storage** - JSON files for users and orders (easily upgradeable to database)

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)
- Angular CLI (v20.3.9 or higher)

## 🏗️ Project Structure

```
my-coffee-store/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   ├── menuData.js        # Menu and locations data
│   ├── users.json         # User storage (created on first signup)
│   ├── orders.json        # Order storage (created on first order)
│   └── package.json       # Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin-orders/    # Admin order management
│   │   │   ├── cart/             # Shopping cart component
│   │   │   ├── checkout/         # Checkout flow
│   │   │   ├── components/      # Reusable components (skeleton loader)
│   │   │   ├── guards/           # Route guards (auth)
│   │   │   ├── home/             # Landing page
│   │   │   ├── locations/        # Store locator
│   │   │   ├── login/            # Sign in page
│   │   │   ├── menu/             # Menu browsing
│   │   │   ├── nav/              # Navigation component
│   │   │   ├── not-found/        # 404 error page
│   │   │   ├── services/         # API services (auth, cart, menu, error handling)
│   │   │   ├── signup/           # Sign up page
│   │   │   └── environments/     # Environment configuration files
│   │   └── index.html
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd my-coffee-store
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Initialize Data Files (First Time Only)

The backend uses JSON files for data storage. These files are created automatically on first use, but you can initialize them manually:

```bash
cd backend
# Copy example files (optional - files are auto-created if missing)
# cp users.json.example users.json
# cp orders.json.example orders.json
```

**Note**: `users.json` and `orders.json` are in `.gitignore` for security (they contain sensitive data). They will be created automatically when you:
- Sign up your first user (creates `users.json`)
- Place your first order (creates `orders.json`)

### 5. Start the Backend Server

```bash
cd backend
npm start
```

The server will run on `http://localhost:3000`

### 6. Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
ng serve
```

The application will be available at `http://localhost:4200`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create a new user account
  - Body: `{ name, email, password }`
  - Returns: `{ token, user: { id, name, email } }`

- `POST /api/auth/login` - Sign in existing user
  - Body: `{ email, password }`
  - Returns: `{ token, user: { id, name, email } }`

### Menu & Locations
- `GET /api/menu` - Get all menu items by category
- `GET /api/locations` - Get all store locations

### Orders (Protected - Requires Authentication)
- `POST /api/orders` - Create a new order
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ items: [{ id, name, price, quantity }], total, customer: { name, email, pickupTime, notes } }`
  - Returns: `{ id }`

- `GET /api/orders` - Get all pending orders (admin)
- `PATCH /api/orders/:id/complete` - Mark order as completed

## 🔐 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs (10 salt rounds)
- **Token-Based Authentication**: Simple token system for session management
- **Protected Routes**: Checkout requires authentication via route guards
- **Input Validation**: Email format validation, password length requirements
- **CORS Configuration**: Secure cross-origin requests
- **Data File Protection**: `users.json` and `orders.json` are excluded from version control (see `.gitignore`)

## 🎯 UX & Performance Features

- **Skeleton Loaders**: Smooth shimmer animations replace spinners for better perceived performance
- **Global Error Handling**: Automatic retry logic (up to 2 retries with exponential backoff) for failed requests
- **User-Friendly Error Messages**: Technical errors are converted to clear, actionable messages
- **Network Detection**: Automatically detects offline status and shows appropriate messages
- **404 Page**: Custom error page with navigation options for invalid routes
- **SEO Optimization**: Open Graph and Twitter Card meta tags for social sharing
- **Responsive Design**: Fully responsive layout that works on all device sizes

## 🎨 Key Features Implementation

### Authentication Flow
1. User signs up → Password hashed with bcrypt → User saved to `users.json`
2. User logs in → Password verified → Token generated and stored
3. Protected routes check token → Redirect to login if invalid

### Shopping Cart
- Persistent cart using localStorage
- Real-time quantity updates
- Automatic total calculation
- Cart badge in navigation

### Order Management
- Orders saved to `orders.json` with timestamps
- Status tracking (pending/completed)
- Admin view filters completed orders

### Error Handling & Retry Logic
- HTTP interceptor automatically retries failed requests (network/server errors)
- Exponential backoff: 1s delay, then 2s delay before giving up
- User-friendly error messages replace technical error codes
- Global error handler logs all errors for debugging

### Loading States
- Skeleton loaders show content structure while loading
- Smooth shimmer animations improve perceived performance
- Replaces traditional spinners with more engaging UX

## 📸 Screenshots

_Add screenshots of your application here:_
- Home page
- Menu page with cart
- Checkout flow
- Admin orders dashboard
- Store locator

## 🔮 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL) - Currently using JSON files
- [ ] JWT tokens for more secure authentication - Currently using simple tokens
- [ ] Email notifications for order confirmations
- [ ] Payment integration (Stripe/PayPal)
- [ ] Order history page for users to view past orders
- [ ] Product images for menu items
- [ ] Reviews and ratings system
- [ ] Real-time order updates using WebSockets
- [ ] Mobile app (React Native/Ionic)
- [ ] Unit and E2E tests

## 📝 Environment Configuration

The project uses Angular environment files for configuration:

**Frontend Environment Files**:
- `src/environments/environment.ts` - Development (uses `http://localhost:3000/api`)
- `src/environments/environment.prod.ts` - Production (update with your production API URL)

**How it works**:
- Development: Uses `environment.ts` automatically
- Production: When building with `ng build --configuration production`, Angular automatically replaces `environment.ts` with `environment.prod.ts`

**To deploy**:
1. Update `environment.prod.ts` with your production backend URL
2. Build: `ng build --configuration production`
3. Deploy the `dist/` folder to your hosting service

**Backend** (optional `.env` file):
```
PORT=3000
NODE_ENV=production
```

## 👤 Author

Filip Mišić
- Portfolio: [Your Portfolio URL]
- LinkedIn: [Your LinkedIn]
- Email: fmisicc@gmail.com

---
