# QuickBite 🍔 — Food Delivery Website (React)

A beginner-friendly, frontend-only food delivery website built with React,
Vite, and React Router. No backend, database, or payment gateway — everything
runs entirely in the browser.

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

## Pages

- **Home** — hero section, featured dishes, why-choose-us section
- **Menu** — 12 food items with category filters and an Add to Cart button
- **Cart** — view items, change quantities, remove items, see the total
- **About** — information about QuickBite
- **Contact** — a UI-only contact form and company details

## Project Structure

```
src/
  components/   Reusable UI pieces (Navbar, Footer, FoodCard, CartItem)
  pages/        One component per route (Home, Menu, Cart, About, Contact)
  data/         Static food item data
  context/      CartContext — global cart state using useState + Context API
  styles/       Plain CSS files, one per component/page
```
