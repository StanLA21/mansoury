# 🛒 Mansoury E-Commerce Store

A responsive, interactive e-commerce web application built with React and Vite. Designed with modular SCSS styling, JSON-driven catalog sections, `localStorage` persistence, and clean overlay/scroll management.

## ✨ Features

* **Data-Driven Product Sections:** Dynamic catalogs (`HotDeals`, `Like`, `Cookware`, `SpecialOffers`) rendered from JSON data (`products.json`) with shared `addToCart` logic and favorites toggling.
* **Persistent Favorites & Cart:** `localStorage` synchronization for saved favorites (with rotating SVG heart states) and shopping cart items managed via `useCart.jsx` (add/remove, quantity controls, reset, total price calculation).
* **Checkout Modal & Grid Modifiers:** Payment workflow inside the cart experience using modifier-based SCSS grid layouts (`.payment__item--full`) and order confirmation feedback.
* **Global Scroll Lock:** `useEffect`-driven `body.lock` toggling tied to active UI overlays (`isMenuOpen || isCheckoutOpen`) with proper cleanup.
* **Demo Auth State:** `Register / Login` is intentionally disabled with `:disabled` styling, `cursor: not-allowed`, and a `title` hint since backend authentication is out of scope.

## 🛠️ Tech Stack

* **Framework:** React (`useState`, `useEffect`)
* **Build Tool:** Vite
* **Styling:** SCSS / CSS3 (modular `_settings.scss`, `style.scss` & BEM-style modifiers)
* **State & Persistence:** JavaScript (ES6+), JSON fetching, `localStorage`
* **Deployment:** GitHub Pages

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/StanLA21/mansoury.git](https://github.com/StanLA21/mansoury.git)
   cd mansoury
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
mansoury/
├── public/
│   ├── bg/
│   ├── hero-slide/
│   ├── products/
│   ├── social-icons/
│   ├── ui-icons/
│   └── products.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Benefits.jsx
│   │   ├── Change.jsx
│   │   ├── Cookware.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── HotDeals.jsx
│   │   ├── Like.jsx
│   │   ├── SpecialOffers.jsx
│   │   └── useCart.jsx
│   ├── fonts/
│   │   └── dana-regular.woff2
│   ├── _settings.scss
│   ├── App.jsx
│   ├── main.jsx
│   └── style.scss
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## 👨‍💻 Author

**Stanislav Aloshyn**  
*GitHub:* [@StanLA21](https://github.com/StanLA21)

*Project coded as a modern React portfolio showcase.*

> **Disclaimer:** This project is a non-commercial educational/portfolio e-commerce template with simulated checkout and demo-mode authentication.
