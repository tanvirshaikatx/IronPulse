# IronPulse

IronPulse is a role-based fitness-class platform. Members can discover classes, save favourites and manage bookings; trainers create classes; administrators manage users and class approval.

## Demo access

Run the server seed once, then use the quick-login buttons or these credentials:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@gmail.com` | `Demo123!` |
| Trainer | `trainer@gmail.com` | `Demo123!` |
| Member | `user@gmail.com` | `Demo123!` |

## Setup

Create `client/.env` with `VITE_API` and the Firebase `VITE_FIREBASE_*` values. Create `server/.env` with `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `PORT`, and Firebase Admin credentials. Then run `npm run seed` from `server`, followed by `npm run dev` from both `server` and `client`.

## Key features

- Firebase credential and Google authentication backed by an HTTP-only API token.
- Automatic member registration, with role-aware dashboard routing.
- Public class search/filter/pagination and featured classes.
- Trainer-owned pending classes and admin approval/moderation.
- Duplicate-safe favourites and bookings, with blocked-user mutation protection.

## Main packages

React, Vite, React Router, Firebase, Axios, TanStack Query, Express, MongoDB, JSON Web Token, DaisyUI, and React Hot Toast.
