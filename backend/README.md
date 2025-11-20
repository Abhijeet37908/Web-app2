# Backend (Express + MongoDB)

Prereqs: Node.js, npm, MongoDB (local or Atlas)

Install & run:

1. cd backend
2. npm install
3. create a `.env` file from `.env.example` and set `MONGODB_URI` and `JWT_SECRET`
4. npm run dev

APIs:
- POST `/api/auth/register` { name, email, password }
- POST `/api/auth/login` { email, password }
- GET/PUT `/api/profile` (auth)
- CRUD `/api/tasks` (auth)

Auth: JWT in `Authorization: Bearer <token>` header
