# E-Commerce Store

A full stack e-commerce web app I built as part of my internship project. It has product listings, a shopping cart, user login/signup, and order tracking.

Built using Node.js + Express on the backend and plain HTML/CSS/JavaScript on the frontend. No frontend framework used intentionally to keep things simple and focus on the backend logic.

## Tech Used

- **Frontend** - HTML, CSS, Vanilla JS
- **Backend** - Node.js, Express.js
- **Auth** - JWT tokens + bcrypt for password hashing
- **Database** - JSON file based storage (no external DB needed)

## How to Run Locally

Clone the repo first, then:

```bash
cd backend
npm install
node server.js
```

Open browser and go to `http://localhost:5000`

## Folder Structure

```
ecommerce-store/
├── backend/
│   ├── server.js
│   ├── database.js
│   ├── middleware/
│   │   └── auth.js
│   └── routes/
│       ├── auth.js
│       ├── products.js
│       └── orders.js
└── frontend/
    ├── index.html
    ├── product.html
    ├── cart.html
    ├── login.html
    ├── register.html
    ├── orders.html
    ├── css/
    │   └── style.css
    └── js/
        ├── api.js
        ├── auth.js
        ├── main.js
        ├── product.js
        ├── cart.js
        └── orders.js
```

## API Routes

| Method | Endpoint | What it does |
|--------|----------|--------------|
| POST | /api/auth/register | create new account |
| POST | /api/auth/login | login and get token |
| GET | /api/products | list all products |
| GET | /api/products/:id | single product details |
| GET | /api/products?search=xyz | search products |
| GET | /api/products?category=xyz | filter by category |
| POST | /api/orders | place order (needs login) |
| GET | /api/orders/my | get my past orders |

## Features

- product listing with search and category filter
- product detail page
- cart (stored in localStorage so no login needed to browse)
- user register and login with JWT auth
- place orders and view order history
- responsive dark UI

## Notes

- The database is a simple JSON file (db.json) which gets auto-created on first run
- Passwords are hashed using bcrypt before storing
- JWT tokens expire after 7 days
- Cart data is saved in browser localStorage
