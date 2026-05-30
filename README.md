# ShopLux — React E-Commerce Platform

A modern, full-featured e-commerce platform built with **React JS + Vite**, state management via **Redux Toolkit**, and styled with **Tailwind CSS**.

## 🚀 Live Demo

Deploy to Vercel(see deployment section below).
shoplux-ecommerce-beige.vercel.app

---

## 🛠 Tech Stack

- **React JS 18** — UI library
- **Vite** — Lightning-fast build tool
- **Redux Toolkit** — State management (createSlice, createAsyncThunk, configureStore)
- **React Router DOM v6** — Client-side routing
- **Tailwind CSS** — Utility-first styling
- **Axios** — HTTP requests
- **React Hot Toast** — Toast notifications
- **Lucide React** — Icon library

## 📦 Setup Instructions

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/VishalKale9302/shoplux_ecommerce.git 
cd shoplux_ecommerce
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview  # preview production build locally
```

---

## 📄 Pages

| Page | Route | Auth Required |
|------|-------|---------------|
| Home | `/` | No |
| Login | `/login` | No |
| Signup | `/signup` | No |
| Product Listing | `/products` | No |
| Product Details | `/products/:id` | No |
| Cart | `/cart` | ✅ Yes |
| Wishlist | `/wishlist` | ✅ Yes |
| Checkout | `/checkout` | ✅ Yes |

---

## 🏗 Redux Store Architecture

```
store/
├── store.js           # configureStore
└── slices/
    ├── authSlice.js      # login, signup, logout
    ├── productSlice.js   # fetchProducts, fetchCategories, filters
    ├── cartSlice.js      # addToCart, removeFromCart, updateQuantity
    └── wishlistSlice.js  # toggleWishlist, removeFromWishlist
```

---

## ✅ Implemented Features

### Core Features
- [x] Authentication UI (Login & Signup with validation)
- [x] Home Page with hero banner, featured products, categories
- [x] Product Listing with filters, sorting, and debounced search
- [x] Product Details Page
- [x] Cart Functionality using Redux Toolkit
- [x] Wishlist Feature
- [x] Checkout Page (multi-step UI)
- [x] Responsive Design (mobile-first)

### Bonus Features
- [x] Debounced search
- [x] Protected routes
- [x] Lazy loading + Code splitting (React.lazy + Suspense)
- [x] Theme switcher (Light/Dark mode)
- [x] Toast notifications
- [x] Smooth animations & transitions
- [x] Persist cart/wishlist to localStorage

---

## 🌐 API Used

- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/categories`
- `GET https://fakestoreapi.com/products/category/:category`
- `GET https://fakestoreapi.com/products/:id`

---

## 🚢 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```\

---

## 📁 Project Structure

```
src/
├── components/
│   ├── common/        # Spinner, StarRating, ProtectedRoute
│   ├── layout/        # Navbar, Footer
│   ├── product/       # ProductCard, ProductFilters
│   └── cart/          # CartItem
├── hooks/             # useDebounce
├── pages/             # All page components
├── store/
│   ├── store.js
│   └── slices/        # authSlice, productSlice, cartSlice, wishlistSlice
├── App.jsx
├── main.jsx
└── index.css
```

---

## 👨‍💻 Author

Built as part of the React JS Intern Assessment Task.

Name- Vishal Kale
Github- https://github.com/VishalKale9302
