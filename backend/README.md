# EduLearn Backend Starter (Node.js + Express)

This folder provides a backend scaffold designed to pair with `js/api-service.js` on the frontend.

## 🚀 Quick Start

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Once the backend is running on `http://localhost:5000`, set `USE_BACKEND: true` in `js/api-service.js`.

---

## 📡 API Contract (Expected by Frontend)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Register a new student (`{ name, email, password }`) |
| `POST` | `/api/auth/login` | Public | Login & return `{ token, user }` |
| `GET` | `/api/courses` | Public | List all courses |
| `GET` | `/api/courses/:id` | Public | Get single course & lessons |
| `GET` | `/api/profile` | Bearer JWT | Get logged-in student profile & enrolled courses |
| `PUT` | `/api/profile` | Bearer JWT | Update student name, email, bio |
| `PUT` | `/api/progress/:courseId` | Bearer JWT | Save `completedLessons` & `lastLesson` |

---

## 🧩 Planned WoC 2027 Backend Enhancements
- Connect MongoDB (Mongoose) or PostgreSQL (Prisma) using `DATABASE_URL`
- Hash passwords with `bcryptjs` and sign tokens with `jsonwebtoken`
- Add server-side certificate verification endpoint (`GET /api/certificates/verify/:certId`)
