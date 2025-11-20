# Frontend Developer Assignment - Completed Scaffold

This repository contains a simple scalable starter for the assignment:

- `backend/` - Node.js + Express + MongoDB (Mongoose) API with JWT auth and Task CRUD
- `frontend/` - React app (MUI) pages for register/login/dashboard with task CRUD

Quick start

1. Backend
   - cd `backend`
   - npm install
   - copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`
   - `npm run dev`

2. Frontend
   - create app with `npx create-react-app frontend` or use your existing starter
   - replace the `src/` folder with the provided `frontend/src/` files
   - `npm install axios react-router-dom @mui/material @emotion/react @emotion/styled`
   - `npm start`

Notes on scaling for production

- Use MongoDB Atlas (replica sets) and connection pooling for production.
- Add refresh tokens + rotate tokens to improve security.
- Move secret management to a secure vault (Azure Key Vault / AWS Secrets Manager).
- Serve frontend via CDN (Vercel/Netlify) and backend via managed services (Heroku, AWS ECS, Azure App Service).
- Add rate limiting, input sanitization, structured logging, and monitoring (Sentry / LogRocket).

Postman collection is in `backend/postman_collection.json`.
