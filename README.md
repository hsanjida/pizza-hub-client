# PizzaHub Client

PizzaHub is a Dhaka pizza marketplace where customers discover local restaurants and schedule delivery requests, vendors publish menus and manage orders, and admins moderate the platform.

| Submission link | Value |
| --- | --- |
| Live site | Add the production Vercel client URL |
| Client GitHub repository | [pizza-hub-client](https://github.com/hsanjida/pizza-hub-client) |
| Server GitHub repository | [pizza-hub-server](https://github.com/hsanjida/pizza-hub-server) |

## Features

- Featured menu, six categories, location and text search, price sorting, protected item galleries and restaurant profiles.
- Email/password and Google sign-in. Role-based dashboards for customers, vendors and admins.
- Scheduled delivery requests, order timeline, menu and restaurant reviews, customer favorites and light/dark themes.
- Vendor ImgBB uploads, menu approval, availability controls, order decisions with email notifications and Stripe-hosted Premium billing.
- Admin user search and blocking, menu moderation and read-only payment history.

## Tech stack

Next.js App Router, React, Tailwind CSS and its PostCSS plugin, ShadCN-style primitives using Radix Dialog and class-variance-authority, clsx, tailwind-merge, Motion, Lucide and Sonner.

## Installation

1. Install Node.js 22 and run `npm ci`.
2. Copy `.env.example` to `.env.local`. Set `API_ORIGIN=http://localhost:4000`.
3. Start the PizzaHub server with its own environment and run its seed command. The server README has step-by-step MongoDB, Better Auth, JWT, Google, ImgBB, Stripe and Resend setup.
4. Run `npm run dev`, then open `http://localhost:3000`.
5. Run `npm run build` for a production build or `npm start` to serve that build.

## Deploy to Vercel

Import this repository as **Next.js**, use Node.js 22 and set `API_ORIGIN` to the production Express server's origin without `/api`. Next.js proxies browser `/api/*` calls to this origin so auth cookies can use the public client domain. Set `CLIENT_URL` and `BETTER_AUTH_URL` on the server to the production client origin, and register the Google callback on that same domain. All provider secrets belong in the server environment. Update the submission links in this README once your repositories and domains are live.

## Assignment challenges

- Browse filters become `q`, `category`, `location` and `sort` URL parameters. Deep links keep the same filters after reload. Sort values are `price-asc` and `price-desc`.
- The client waits for the cookie-backed session check before showing protected pages. It holds the server-issued JWT in memory and refreshes it once on a 401. The Express middleware verifies the JWT and current session, role, blocked state and resource ownership.
- The storefront uses cream and brick red, locally hosted Instrument Serif and DM Sans, food photography, equal-size card imagery, keyboard-focus indicators and reduced-motion handling. Dashboard routes use the same theme and add activity charts and role-specific navigation.

## Design and photo credits

Design inspiration came from [Pizzaro by Flowgen Studio](https://www.framer.com/marketplace/templates/pizzaro/). The PizzaHub layout and styling were built for this project. Photos come from [Unsplash](https://unsplash.com/license), except `garlic.jpg`, an unmodified [garlic toast photograph by ayustety](https://commons.wikimedia.org/wiki/File:GarlicBread.jpg) under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). Font licenses are bundled in `public/fonts`.

