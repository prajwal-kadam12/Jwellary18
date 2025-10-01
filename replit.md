# Mrugaya Jewelry E-commerce Platform

## Project Overview
A full-stack jewelry e-commerce platform built for traditional Maharashtrian jewelry. The application features a React frontend with Express.js backend, PostgreSQL database (Neon), and payment integration.

## Architecture
- **Frontend**: React 18 with TypeScript, Wouter for routing, TailwindCSS + Shadcn UI
- **Backend**: Express.js with TypeScript, Drizzle ORM, PostgreSQL (Neon)
- **Database**: PostgreSQL with comprehensive schema for products, categories, orders, users, favorites, and cart
- **Payment**: Razorpay integration (API keys needed)
- **State Management**: React Context for cart and favorites (client-side), with server persistence

## Recent Changes

### Fresh GitHub Import - Replit Environment Setup (October 1, 2025 - Latest)
Successfully completed fresh GitHub import setup for Replit environment:

**Initial Configuration:**
- ✅ **Dependencies Verified**: All npm packages installed (Node.js 20, cross-env, tsx, all dependencies)
- ✅ **PostgreSQL Database**: Created fresh Replit PostgreSQL database (DATABASE_URL auto-configured)
- ✅ **Database Schema**: Pushed complete schema using `npm run db:push` - all 9 tables created successfully
- ✅ **Database Connector**: Fixed server/db.ts from MySQL to PostgreSQL (@neondatabase/serverless with Neon HTTP)

**Port & Server Configuration:**
- ✅ **Port Fix**: Updated from port 5008 to 5000 (Replit requirement) in server/index.ts and vite.config.ts
- ✅ **Server Binding**: Express server binding to 0.0.0.0:5000 for external access
- ✅ **Vite HMR**: Configured HMR with clientPort 443 and port 5000 for Replit proxy compatibility
- ✅ **Proxy Support**: Verified `host: true` in vite.config.ts and `allowedHosts: true` in server/vite.ts

**Workflow & Deployment:**
- ✅ **Workflow**: "Start application" configured with `npm run dev`, webview output on port 5000
- ✅ **Server Status**: Running successfully at http://0.0.0.0:5000
- ✅ **Frontend**: Homepage verified - displays Mrugaya Jewellery heritage collection correctly
- ✅ **Code Quality**: All TypeScript LSP diagnostics resolved (no errors)
- ✅ **Deployment**: Autoscale deployment configured with `npm run build` and `npm run start`

**Critical Fixes Applied:**
1. Fixed server/db.ts: Changed from MySQL (drizzle-orm/mysql2) to PostgreSQL (drizzle-orm/neon-http)
2. Updated port configuration from 5008 to 5000 in server/index.ts
3. Updated Vite config port from 5008 to 5000 with HMR clientPort 443
4. Created PostgreSQL database and pushed schema with Drizzle
5. Configured workflow with proper webview output type

**Database Tables (PostgreSQL):**
- users, login, user_details, customer_details, order_details
- categories, products, orders, order_items
- cart_items, user_favorites, sessions
- Using Drizzle ORM with Neon serverless PostgreSQL connector

**Tech Stack Verified:**
- Backend: Express.js + TypeScript on port 5000, Vite dev middleware
- Frontend: React 18 + TypeScript, Wouter routing, Shadcn UI + TailwindCSS
- Database: PostgreSQL (Neon) with Drizzle ORM type-safe operations
- Auth: JWT + Passport.js (Google, Facebook OAuth support)
- State: React Context for cart/favorites with database persistence

### Categories Page Banner Enhancement (September 30, 2025)
- ✅ **Full Screen Banner**: Increased banner height from h-96 to h-screen to match home hero section
- ✅ **Navbar Clearance**: Added pt-20 padding to prevent text from being cut by navbar
- ✅ **Theme Matching**: Updated font colors to amber/gold theme (text-amber-100, text-amber-200, text-amber-300)
- ✅ **Backdrop Blur**: Implemented backdrop-blur-lg effect on text containers for enhanced readability
- ✅ **Visual Enhancements**: Added dark gradient overlay and elegant badge design with blur effects
- ✅ **Text Shadows**: Enhanced drop shadows for crystal-clear text visibility on any background

### Auth0 Integration + WhatsApp Chat (August 19, 2025)
- ✅ **Auth0 Integration**: Successfully integrated Auth0 authentication with Google, Facebook, and contact-based login
- ✅ **Product Card Redesign**: Implemented modern rectangular product cards with dual buttons (Buy Now/Add to Cart)
- ✅ **Authentication Flow**: Added authentication-required flow for cart and purchase actions
- ✅ **Categories Page**: Created comprehensive categories page with circular product images for jewelry collections
- ✅ **WhatsApp Integration**: Replaced generic chat with WhatsApp functionality and welcome message
- ✅ **Navigation Enhancement**: "View All Collections" button now navigates to categories page with clickable category items
- ✅ **Environment Setup**: Auth0 secrets properly configured (VITE_AUTH0_DOMAIN, VITE_AUTH0_CLIENT_ID, VITE_AUTH0_AUDIENCE)

## Database Schema
- **users**: Customer information and authentication
- **categories**: Product categories with hierarchical structure
- **products**: Complete product catalog with specs, images, pricing
- **orders**: Order management with status tracking
- **order_items**: Individual items within orders
- **user_favorites**: User favorite products (supports guest sessions)
- **cart_items**: Persistent shopping cart (supports guest sessions)
- **product_images**: Multiple images per product

## API Endpoints
- `/api/products` - Product catalog
- `/api/categories` - Category management
- `/api/cart` - Shopping cart operations
- `/api/favorites` - User favorites
- `/api/orders` - Order management
- `/api/create-order` - Payment order creation
- `/api/verify-payment` - Payment verification
- `/api/search` - Product search

## Environment Variables
**Currently Configured:**
- `DATABASE_URL` - ✅ Configured (Replit PostgreSQL - auto-generated)
- `SESSION_SECRET` - ✅ Configured (Replit Secret - also used for JWT authentication)
- `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE` - ✅ Configured (Replit PostgreSQL credentials)
- `RAZORPAY_KEY_ID` - ✅ Configured (Razorpay payment gateway key)
- `RAZORPAY_SECRET_KEY` - ✅ Configured (Razorpay secret for signature verification)
- `VITE_RAZORPAY_KEY_ID` - ✅ Configured (Frontend Razorpay key)

**Optional (for additional features):**
- `GOOGLE_CLIENT_ID` - Google OAuth (optional)
- `GOOGLE_CLIENT_SECRET` - Google OAuth (optional)
- `FACEBOOK_APP_ID` - Facebook OAuth (optional)
- `FACEBOOK_APP_SECRET` - Facebook OAuth (optional)

## Technology Stack
- Node.js 20
- React 18 + TypeScript
- Express.js
- Drizzle ORM
- PostgreSQL (Neon)
- TailwindCSS + Shadcn UI
- Wouter (routing)
- Razorpay (payments)

## User Preferences
- Professional, direct communication
- Focus on security and data integrity
- Database-first approach over client-side state
- Comprehensive error handling

## Next Steps for Production
1. Configure payment API keys
2. Implement user authentication
3. Add order tracking and management
4. Set up email notifications
5. Implement inventory management
6. Add product reviews system