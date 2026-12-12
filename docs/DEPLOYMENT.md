# ☁️ EduLearn Deployment & Cloudflare Security Guide

This guide explains how to deploy **EduLearn** safely in production with **Vercel** (Frontend), **Render/Railway** (Backend), **MongoDB Atlas** (Database), and **Cloudflare** (DNS, SSL, WAF, Rate Limiting).

---

## 1️⃣ Frontend Deployment (Vercel — Recommended)

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `tanishqagrawal-dev/E-LEARNING-PLATFORM-UI`.
2. Configure Build Settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** `.`
3. Click **Deploy**.
   - Every push/merge to `main` updates Production.
   - Every contributor Pull Request gets an isolated **Preview URL** automatically.

*(Alternative: **GitHub Pages** works out-of-the-box from `Settings → Pages → main / (root)`.)*

---

## 2️⃣ Backend Deployment (`backend/` on Render or Railway)

1. Create a free **Web Service** on [render.com](https://render.com) (or [railway.app](https://railway.app)) connected to your GitHub repo.
2. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add **Environment Variables** in the host dashboard (never commit these to Git!):
   - `PORT=5000`
   - `JWT_SECRET=<generate-a-long-random-string>`
   - `DATABASE_URL=<your-mongodb-atlas-or-postgres-connection-string>`
   - `CLIENT_ORIGIN=https://your-frontend-domain.com`
   - `TURNSTILE_SECRET_KEY=<optional-cloudflare-turnstile-secret>`
   - `LLM_API_KEY=<optional-ai-tutor-key>`
4. Once live, update `API_BASE_URL` and set `USE_BACKEND: true` in `js/api-service.js` when you are ready to switch from `localStorage` to live API mode.

---

## 3️⃣ Database Setup (MongoDB Atlas Free Tier)

1. Create a free **M0 Cluster** on [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user and copy the connection string into `DATABASE_URL` in your backend host's Environment Variables.
3. Restrict Network Access to your backend host's outbound IPs (or `0.0.0.0/0` during early development with strong password + TLS).

---

## 4️⃣ Cloudflare Setup (DNS, SSL & WAF Security)

1. Add your custom domain (e.g., `edulearn.yourdomain.com`) to [dash.cloudflare.com](https://dash.cloudflare.com).
2. **DNS Records** (with **Proxy / Orange Cloud ON**):
   - `CNAME` `@` (or `www`) → `cname.vercel-dns.com`
   - `CNAME` `api` → `<your-render-service>.onrender.com`
3. **SSL/TLS**:
   - Set Encryption Mode to **Full (Strict)**.
   - Enable **Always Use HTTPS** and **Automatic HTTPS Rewrites**.
4. **WAF & Rate Limiting**:
   - Enable **Bot Fight Mode** under *Security → Bots*.
   - Add a **Rate Limiting Rule** for `api.yourdomain.com/api/auth/*` (e.g., block/challenge > 20 requests/min per IP).
5. **Cloudflare Turnstile (Optional Bot Protection)**:
   - Create a free Turnstile widget in Cloudflare and add the site key to `login.html` + `TURNSTILE_SECRET_KEY` to backend Environment Variables.
