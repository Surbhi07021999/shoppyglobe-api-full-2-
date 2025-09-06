# ShoppyGlobe API (Node.js + Express + MongoDB + JWT)

A clean starter backend to meet your project rubric. Includes Products CRUD, Cart endpoints, JWT auth, validation & error handling, Thunder Client tests, and seeding.

## Features
- Node.js + Express setup
- MongoDB via Mongoose
- JWT authentication (Register/Login)
- Protected Cart routes (GET/POST/PUT/DELETE)
- Products CRUD (admin only)
- Centralized error handling
- Thunder Client collection
- Seed script to preload sample products & admin user

## Quick Start

1. **Install dependencies**
```bash
npm install
```

2. **Configure Environment**
Create a `.env` from `.env.example` and update values:
```
MONGODB_URI=mongodb://localhost:27017/shoppyglobe
PORT=5000
JWT_SECRET=supersecretchangeit
```

3. **Seed the DB (optional)**
```bash
npm run seed
```
This creates 3 products and an admin user:
- **Email:** admin@shoppyglobe.com
- **Password:** Admin@123

4. **Run the API**
```bash
npm run dev
# or
npm start
```

5. **Endpoints**

### Auth
- `POST /api/auth/register` — `{ name, email, password }`
- `POST /api/auth/login` — returns `{ token }` and user info

### Products
- `GET /api/products` — list all products
- `GET /api/products/:id` — product details
- `POST /api/products` — create (admin) — requires `Authorization: Bearer <token>`
- `PUT /api/products/:id` — update (admin)
- `DELETE /api/products/:id` — delete (admin)

### Cart (Protected)
- `GET /api/cart` — current user's cart
- `POST /api/cart` — `{ productId, quantity }` add to cart
- `PUT /api/cart/:productId` — `{ quantity }` update quantity
- `DELETE /api/cart/:productId` — remove from cart

## Thunder Client
Import `thunder-collection_ShoppyGlobe.json` into Thunder Client (VS Code).  
Use the "local" environment and paste the token from the **Login** response.

## Screenshots for Submission
- After running, add screenshots of your MongoDB collections (**products**, **carts**, **users**) and Thunder Client responses.

## Project Structure
```
shoppyglobe-api/
  server.js
  src/
    config/db.js
    middleware/
      auth.middleware.js
      error.middleware.js
    models/
      user.model.js
      product.model.js
      cart.model.js
    routes/
      auth.routes.js
      product.routes.js
      cart.routes.js
    seed/
      seed.js
      products.sample.json
  .env.example
  package.json
  README.md
  thunder-collection_ShoppyGlobe.json
```

## Notes
- For production, set a strong `JWT_SECRET`.
- Ensure your MongoDB service is running.
- If you change port, update URLs in Thunder Client.

Good luck! 🚀
