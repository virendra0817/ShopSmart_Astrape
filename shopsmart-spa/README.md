# ShopSmart – Single Page E‑commerce (React + Node + JWT)

Features:
- JWT auth (signup/login)
- CRUD items with filters (price/category/search)
- Add/remove to cart APIs
- React SPA with Tailwind (Login/Signup, Listing with filters, Cart)
- Cart persists even after logging out (localStorage), and merges to server cart on login

## Quick start (local)

### 1) Server
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Server at http://localhost:4000

### 2) Web
Open a new terminal:
```bash
cd web
npm install
npm run dev
```
App at http://localhost:5173 (VITE_API_BASE defaults to http://localhost:4000)

## Production build
```bash
# build frontend
cd web && npm run build
# serve from Express
cd ../server && npm install && npm run start
```
The server will serve `web/dist` as static SPA.

## Deploy
- **Backend (Render/Railway/Heroku)**: create a Node service, set `JWT_SECRET` and `PORT` env vars, deploy `server/`.
- **Frontend (Vercel/Netlify)**: deploy `web/` with `VITE_API_BASE` env var pointing to your backend URL.

## API quick reference
- `POST /api/auth/signup {name,email,password}`
- `POST /api/auth/login {email,password}`
- `GET /api/items?q=&category=&minPrice=&maxPrice=`
- `POST /api/items` (auth)
- `PUT /api/items/:id` (auth)
- `DELETE /api/items/:id` (auth)
- `GET /api/cart` (auth)
- `POST /api/cart/add {itemId,qty}` (auth)
- `POST /api/cart/remove {itemId}` (auth)
- `POST /api/cart/merge {items:[{itemId,qty}]}` (auth)
