# PizzaHub Client

I built PizzaHub as a pizza marketplace for Dhaka. Customers can find neighborhood pizzerias, explore their menus, and schedule delivery. Vendors manage their restaurants and incoming orders, while admins moderate menus and monitor platform activity.

## Project links

- [Client repository](https://github.com/hsanjida/pizza-hub-client)
- [Server repository](https://github.com/hsanjida/pizza-hub-server)

The public site URL will be added after deployment.

## Features

- Featured menu, six food categories, text and location filters, and price sorting
- Email and password registration, Google sign-in through Better Auth, and role-specific dashboards
- Scheduled delivery requests, order history and status timelines
- Restaurant and menu item reviews, favorites, and light and dark themes
- Vendor menus with ImgBB image uploads, admin approval, and availability controls
- Stripe Checkout for Premium vendor plans and a read-only admin payment history

## Stack

I used Next.js App Router, React, Tailwind CSS, Radix Dialog, class-variance-authority, clsx, tailwind-merge, Motion, Lucide, and Sonner. The interface draws inspiration from [Pizzaro by Flowgen Studio](https://www.framer.com/marketplace/templates/pizzaro/).

## Local development

The client uses Node.js 22 and requires a running PizzaHub API. I use npm to install and run it.

```sh
npm ci
npm run dev
```

The development site runs at `http://localhost:3000`. The client environment uses `API_ORIGIN=http://localhost:4000` in `.env.local` or `.env`. On Vercel, `API_ORIGIN` points to the deployed Express origin. The Next.js rewrite forwards browser requests from `/api/*` to the API on the same browser origin, so Better Auth session cookies belong to the website domain.

```sh
npm run build
npm start
```

## Implementation notes

I store the menu filters in the URL as `q`, `category`, `location`, and `sort`. That keeps search results shareable and restores the selected filters after a reload. Supported price sort values are `price-asc` and `price-desc`.

Protected pages wait for the cookie-backed session check before rendering. The browser keeps its short-lived API token in memory and refreshes it after a 401. The server verifies the token, current session, required role, and ownership.

I used a warm palette, locally hosted Instrument Serif and DM Sans, and an original responsive layout for the storefront and dashboards. The homepage respects reduced-motion preferences.

## Photo and font credits

Food photography comes from [Unsplash](https://unsplash.com/license), except the [garlic toast photo by ayustety](https://commons.wikimedia.org/wiki/File:GarlicBread.jpg), which is licensed under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/). The font licenses are in `public/fonts`.

