# Unified Service Marketplace

A dependency-free, component-based marketplace frontend with hash routing and a premium dark glassmorphism design system.

## Run locally

```powershell
python -m http.server 5173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173/
```

## Main routes

- `#/home`
- `#/categories`
- `#/categories/plumbing/services`
- `#/services/aqua-pro-care`
- `#/book/aqua-pro-care`
- `#/payment/aqua-pro-care`
- `#/tracking/aqua-pro-care`
- `#/reviews/aqua-pro-care`
- `#/onboarding`
- `#/admin`

## Structure

- `src/components` shared layout and card components
- `src/pages` route-level pages and interaction wiring
- `src/data.js` marketplace sample data
- `src/utils.js` routing, icons, money formatting, toasts
- `src/styles.css` responsive design system and animations

## Backend

The production-style REST API lives in `backend/`.

```powershell
cd backend
npm install
Copy-Item .env.example .env
node server.js
```

Backend stack: Node.js, Express, Firebase Admin SDK, Firestore, JWT, dotenv, CORS, Helmet, Morgan.
