# PizzaHub Client

I built PizzaHub as a pizza marketplace for Dhaka. Customers can find neighborhood pizzerias, explore their menus, and schedule delivery. Vendors manage their restaurants and incoming orders, while admins moderate menus and monitor platform activity.

## Live project

- [PizzaHub website](https://pizza-hub-client-mu.vercel.app/)
- [Browse the live menu](https://pizza-hub-client-mu.vercel.app/menu)
- [Live API health check](https://pizza-hub-server-ten.vercel.app/api/health)

## GitHub repositories

- [PizzaHub client](https://github.com/hsanjida/pizza-hub-client)
- [PizzaHub server](https://github.com/hsanjida/pizza-hub-server)

## What you can do

| Role | Available features |
| --- | --- |
| Customer | Browse six menu categories, filter by location, sort by price, save favorites, schedule delivery, track orders, and review items and restaurants. |
| Vendor | Manage a restaurant profile, upload menu photos, submit items for approval, accept or reject orders, and upgrade to Premium through Stripe Checkout. |
| Admin | Review menu submissions, manage account access, and view subscription transactions. |

PizzaHub supports email and password accounts, Google sign-in, and light and dark themes.

## Stack

I used Next.js App Router, React, Tailwind CSS, Radix Dialog, class-variance-authority, clsx, tailwind-merge, Motion, Lucide, and Sonner. The interface draws inspiration from [Pizzaro by Flowgen Studio](https://www.framer.com/marketplace/templates/pizzaro/).

## Local development

The client uses Node.js 22 and requires a running PizzaHub API. I use npm to install and run it.

```sh
npm ci
npm run dev
```

The development site runs at `http://localhost:3000`. The only client environment variable is `API_ORIGIN`. I set it to `http://localhost:4000` in `.env.local` for development and `https://pizza-hub-server-ten.vercel.app` on Vercel. The Next.js rewrite forwards browser requests from `/api/*` to Express while keeping Better Auth session cookies on the website domain.

The production build can also run locally.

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

