# Sweety

Sweety is a blood glucose tracker with a React/Vite client and an Express/PostgreSQL API.

## Local setup

1. Create the PostgreSQL database and run [`../database/schema.sql`](../database/schema.sql).
2. Copy `../server/.env.example` to `../server/.env` and set the database URL and a private JWT secret.
3. Install and start the API from `../server` with `npm install` and `npm run dev`.
4. Copy `.env.example` to `.env` if the API is not running at `http://localhost:5000`.
5. Install and start the client from `client` with `npm install` and `npm run dev`.

## Client commands

- `npm run dev` starts the development server.
- `npm run lint` checks the client code.
- `npm run build` creates the production bundle.

`VITE_API_URL` is the API origin, without the `/api` path. Configure the API's `CLIENT_URL` to match the client origin.
