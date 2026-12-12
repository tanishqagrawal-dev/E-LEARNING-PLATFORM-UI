# ❄️ EduLearn — Open-Source Starter Issues (`woc-2027`)

> **Maintainer:** Tanishq Agrawal (`@tanishqagrawal-dev`)  
> **Program Label:** `woc-2027`

Use these curated Frontend, Admin, Security, and Backend issues to populate the **GitHub Issues** tab for contributors.

---

## 🟢 Easy (`good first issue`)

### 1. Add CSV Export for Users & Issued Certificates in `admin.html`
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Add an "Export CSV" button in the User Management and Certificate Audit sections of `admin.html` so admins can download tabular reports.

### 2. Add Keyboard Shortcut (`Escape`) & Outside-Click Close for Mobile Nav
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Close `#nav-menu` on `Escape` key press and outside click, and toggle `aria-expanded` on `#hamburger`.

### 3. Add Custom Confirmation Modal for "Reset Account" in `settings.html`
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Replace the native browser `confirm()` dialog in `settings.html` with a styled, Dark-Mode-compatible confirmation modal + `showToast()`.

### 4. Add Lesson Bookmarking in `course-detail.html`
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Allow learners to bookmark specific lessons in the playlist and persist bookmarks in `localStorage`.

---

## 🟡 Medium

### 5. Add Interactive Analytics Charts in `admin.html` (Chart.js)
- **Labels:** `woc-2027`, `enhancement`, `medium`
- **Description:**
  Visualize course enrollments by category and certificate completion rates in `admin.html` using Chart.js, respecting Light & Dark Mode tokens.

### 6. Integrate Cloudflare Turnstile Widget on `login.html` + Backend Verification
- **Labels:** `woc-2027`, `security`, `enhancement`, `medium`
- **Description:**
  Add an optional Cloudflare Turnstile widget to `login.html` and verify the token in `POST /api/auth/login` and `/api/auth/register` when `TURNSTILE_SECRET_KEY` is set in `backend/.env`.

### 7. Add End-of-Course Quiz Before Unlocking Certificate
- **Labels:** `woc-2027`, `enhancement`, `medium`
- **Description:**
  Add a 3–5 question quiz per course in `js/courses-data.js` and require >= 60% score to unlock certificate download.

### 8. Backend: Implement `bcryptjs` Password Hashing & Real JWT Login/Register
- **Labels:** `woc-2027`, `backend`, `security`, `medium`
- **Description:**
  Replace the stub auth routes in `backend/server.js` with real `bcryptjs` hashing, `jsonwebtoken` signing, and `backend/middleware/auth.js` verification.

---

## 🔴 Hard

### 9. Backend + DB: Connect MongoDB (Mongoose) or PostgreSQL (Prisma) Models
- **Labels:** `woc-2027`, `backend`, `hard`
- **Description:**
  Create persistent models for `User`, `Course`, `Progress`, and `Certificate` using `DATABASE_URL` in `backend/`, and wire `/api/courses`, `/api/admin/*`, and `/api/certificates/verify/:certId`.

### 10. Build Instructor Panel (`instructor.html`) & Automated API Tests (`backend/`)
- **Labels:** `woc-2027`, `fullstack`, `testing`, `hard`
- **Description:**
  Create a dedicated `instructor.html` for instructors to manage lessons/quizzes, and add Jest + Supertest unit tests for `backend/routes/`.
