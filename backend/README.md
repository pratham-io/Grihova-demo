# Unified Service Marketplace Backend

Modular Express + Firebase Firestore REST API for the service marketplace.

## Setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
node server.js
```

The server runs on `http://localhost:5000` by default.

## Firebase Auth Flow

The frontend signs users in with Firebase Auth and sends the Firebase ID token to this backend:

```http
POST /auth/register
Content-Type: application/json

{
  "firebaseIdToken": "<firebase-id-token>",
  "name": "Aarav Sharma",
  "role": "customer"
}
```

The API verifies the Firebase token, stores the user profile in Firestore, and returns a marketplace JWT:

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "firebase-uid",
      "name": "Aarav Sharma",
      "email": "aarav@example.com",
      "role": "customer",
      "verified": true
    },
    "token": "<jwt>"
  }
}
```

Use the returned token on protected routes:

```http
Authorization: Bearer <jwt>
```

## Core Endpoints

### Auth

- `POST /auth/register`
- `POST /auth/login`

### Users

- `GET /users` admin
- `GET /users/:id` self or admin
- `PUT /users/:id` self or admin
- `PUT /users/verify` admin

### Services

- `GET /services`
- `GET /services/:id`
- `POST /services` service provider or admin
- `PUT /services/:id` owner provider or admin
- `DELETE /services/:id` owner provider or admin

Example service create:

```json
{
  "category": "plumbing",
  "title": "Emergency Plumbing Specialist",
  "price": 499,
  "description": "Leak detection, tap repair, drain clearing, and fitting installation.",
  "availability": "today"
}
```

### Bookings

- `POST /bookings` customer or admin
- `GET /bookings/user` customer or admin
- `GET /bookings/provider` service provider or admin
- `PUT /bookings/:id/status` assigned provider or admin

Example booking create:

```json
{
  "serviceId": "service-document-id",
  "date": "2026-04-24T09:00:00.000Z",
  "address": "Indiranagar, Bengaluru",
  "notes": "Need inspection and estimate."
}
```

Allowed booking statuses:

- `pending`
- `accepted`
- `completed`
- `cancelled`

### Reviews

- `POST /reviews` customer or admin
- `GET /reviews/:providerId`

Example:

```json
{
  "providerId": "provider-user-id",
  "bookingId": "booking-document-id",
  "rating": 5,
  "comment": "Professional, punctual, and transparent pricing."
}
```

### Disputes

- `POST /disputes` customer or admin
- `GET /disputes` admin
- `PUT /disputes/:id/resolve` admin

### Admin

- `GET /admin/users`
- `PUT /admin/verify-provider`
- `GET /admin/bookings`
- `GET /admin/analytics`

## Firestore Collections

### users

- `id`
- `firebaseUid`
- `name`
- `email`
- `role`
- `verified`
- `createdAt`
- `updatedAt`

### services

- `id`
- `providerId`
- `category`
- `title`
- `price`
- `description`
- `availability`
- `rating`
- `reviewCount`

### bookings

- `id`
- `userId`
- `providerId`
- `serviceId`
- `date`
- `address`
- `notes`
- `price`
- `status`

### reviews

- `id`
- `userId`
- `providerId`
- `bookingId`
- `rating`
- `comment`

### disputes

- `id`
- `userId`
- `bookingId`
- `issue`
- `status`
- `resolution`

## Notes

- Admin users should be created or promoted manually in Firestore by setting `role` to `admin`.
- Provider verification uses the `verified` field on user documents.
- Some compound Firestore queries may ask for indexes in the Firebase console as data grows.
