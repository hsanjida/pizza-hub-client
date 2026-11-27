# PizzaHub — Client

Frontend for **PizzaHub**, a modern, responsive pizza ordering and delivery platform built with **Next.js (App Router)** and **Tailwind CSS**.

- **Client Repository**: [https://github.com/hsanjida/pizza-hub-client](https://github.com/hsanjida/pizza-hub-client)
- **Server Repository**: [https://github.com/hsanjida/pizza-hub-server](https://github.com/hsanjida/pizza-hub-server)

---

## 🌟 Key Features

### Role-Based Portals & Dashboards
- **Customer**:
  - Browse, live search, category filter, and sort menu items by price.
  - Interactive item details with multi-image gallery.
  - Submit orders with delivery address, date, and custom message/instructions.
  - Real-time visual **order status timeline** (`Pending` → `Accepted` → `Delivered`).
  - Cancel pending orders with instant UI feedback.
  - Add to **favorites / wishlist**.
  - Write reviews and star ratings for delivered food items.
- **Vendor (Restaurant Owner)**:
  - Overview dashboard with real-time statistics and visual performance charts.
  - Add menu items with validation and **ImgBB** image uploads.
  - Manage menu items (toggle availability, update, delete).
  - Review incoming customer orders with **Accept** or **Reject** actions.
  - Upgrade to **Premium Subscription** via Stripe Checkout for unlimited active items and featured placement.
- **Admin**:
  - Comprehensive platform analytics with graphical charts.
  - User management: search, filter by role, block and unblock users.
  - Menu moderation: review pending items, approve or reject them.
  - Read-only financial transactions monitoring.

### All 5 Optional Features Included
1. ⭐ **Reviews & Ratings**: Customer reviews with 1–5 star ratings.
2. 🌓 **Dark / Light Mode Toggle**: Built-in seamless theme switching with `next-themes`.
3. ⏱️ **Order Status Timeline**: Visual progress tracker on order detail pages.
4. ❤️ **Favorites / Wishlist**: Dedicated customer wishlist dashboard.
5. 📧 **Email Notifications**: Automatic email alerts for order acceptance and rejection.

---

## 🛠️ Tech Stack & Packages

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: React 19, [Tailwind CSS](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Authentication**: Firebase Authentication (Google Auth & Email/Password) + JWT session
- **HTTP Client**: Axios

---

## 🔑 Environment Variables (`.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=pizza-hub-7442d.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=pizza-hub-7442d
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=pizza-hub-7442d.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=323810210997
NEXT_PUBLIC_FIREBASE_APP_ID=1:323810210997:web:...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-C3YGBP0Y3K
```

---

## 🚀 Getting Started Locally

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
