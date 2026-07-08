# 🛍️ NexShop — Full Stack E-Commerce Store

A complete e-commerce web application built with **Express.js** and **Vanilla JavaScript**.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express.js |
| Database | JSON File (no setup needed!) |
| Auth | JWT + bcryptjs |

## 📁 Project Structure

```
ecommerce-store/
├── backend/
│   ├── server.js          # Main Express server
│   ├── database.js        # JSON file database
│   ├── middleware/auth.js # JWT verification
│   ├── routes/
│   │   ├── auth.js        # Register & Login
│   │   ├── products.js    # Product APIs
│   │   └── orders.js      # Order APIs
│   ├── .env               # Environment variables
│   └── package.json
└── frontend/
    ├── index.html         # Home (Product Listing)
    ├── product.html       # Product Detail
    ├── cart.html          # Shopping Cart
    ├── login.html         # Login
    ├── register.html      # Register
    ├── orders.html        # My Orders
    ├── css/style.css      # Dark UI Styles
    └── js/
        ├── api.js         # API helpers + Cart
        ├── auth.js        # Login/Register logic
        ├── main.js        # Product listing
        ├── product.js     # Product detail
        ├── cart.js        # Cart & Checkout
        └── orders.js      # Order history
```

## ⚡ How to Run

### Step 1 — Install Dependencies
```bash
cd backend
npm install
```

### Step 2 — Start Server
```bash
node server.js
```

### Step 3 — Open in Browser
Visit: **http://localhost:5000**

That's it! 🎉

## 🔐 API Endpoints

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT token |
| GET | `/api/products` | Get all products |
| GET | `/api/products?search=X` | Search products |
| GET | `/api/products?category=X` | Filter by category |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/orders` | Place order (login required) |
| GET | `/api/orders/my` | Get my orders (login required) |

## ✨ Features

- 🛍️ **Product Listing** with search & category filter
- 📄 **Product Detail** page with quantity selector
- 🛒 **Shopping Cart** (localStorage-based, no login needed)
- 🔐 **User Auth** — Register & Login with JWT
- 📦 **Order Processing** — place orders & view history
- 🎨 **Dark Mode UI** with modern animations

## 🏗️ Built For Internship

This project demonstrates:
- RESTful API design
- JWT authentication
- Frontend-Backend integration
- CRUD operations
- Responsive UI design
