# ❄️ Elite Coders Winter of Code 2027 — Starter Issues Playbook

> **Maintainer:** Tanishq Agrawal (`@tanishqagrawal-dev`)  
> **Program Label:** `woc-2027`

Use these curated Frontend + Backend issues to populate the **GitHub Issues** tab for contributors.

---

## 🟢 Easy (`good first issue`)

### 1. Add Keyboard Shortcut (`Escape`) & Outside-Click Close for Mobile Nav
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Clicking `.hamburger` toggles `.nav-links.active`, but pressing `Escape` or clicking outside the header does not close the mobile menu.
- **Acceptance Criteria:**
  - Close `#nav-menu` on `Escape` key press and outside click.
  - Add `aria-expanded` toggle on `#hamburger`.

### 2. Add Custom Confirmation Modal for "Reset Account" in `settings.html`
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  `settings.html` still uses native `confirm()` when resetting account data. Replace it with a styled, Dark-Mode-compatible modal and trigger `showToast()` on completion.

### 3. Render `index.html` Popular Courses Dynamically from `js/courses-data.js`
- **Labels:** `woc-2027`, `good first issue`, `refactor`, `easy`
- **Description:**
  `courses.html` and `dashboard.html` already read from `js/courses-data.js` via `EduLearnAPI`, while `index.html` still has hardcoded `.course-card` HTML. Refactor `index.html` to render from `EduLearnAPI.courses.getAll()`.

### 4. Add Bookmark Toggle for Individual Lessons in `course-detail.html`
- **Labels:** `woc-2027`, `good first issue`, `enhancement`, `easy`
- **Description:**
  Allow learners to bookmark specific lessons in the playlist and persist bookmarks in `localStorage`.

---

## 🟡 Medium

### 5. Add End-of-Course Quiz Before Unlocking the Certificate
- **Labels:** `woc-2027`, `enhancement`, `medium`
- **Description:**
  Currently completing all lessons immediately unlocks the PDF certificate. Add a 3–5 question quiz per course in `js/courses-data.js` and require >= 60% to unlock certificate download.

### 6. Add Certificate Verification Page (`verify.html`) with Unique Certificate ID
- **Labels:** `woc-2027`, `enhancement`, `medium`
- **Description:**
  Generate a unique ID (e.g., `EDU-2027-XXXX`) on each issued certificate and add a verification lookup UI.

### 7. Backend: Implement MongoDB / PostgreSQL User & Course Models
- **Labels:** `woc-2027`, `backend`, `enhancement`, `medium`
- **Description:**
  In `backend/`, replace the stub routes in `backend/server.js` with persistent database models for `User`, `Course`, and `Progress`.

### 8. Backend: Implement Real `bcryptjs` Password Hashing & JWT Auth Middleware
- **Labels:** `woc-2027`, `backend`, `security`, `medium`
- **Description:**
  Secure `/api/auth/register`, `/api/auth/login`, `/api/profile`, and `/api/progress/:courseId` in `backend/server.js` with real JWT verification.

---

## 🔴 Hard

### 9. Full-Stack Integration: Connect Frontend `EduLearnAPI` (`USE_BACKEND: true`) to Express Backend
- **Labels:** `woc-2027`, `fullstack`, `enhancement`, `hard`
- **Description:**
  Test and wire every method in `js/api-service.js` against the live Express endpoints, including token expiry handling and error toasts.

### 10. Accessibility (a11y) & Lighthouse Performance Audit (>= 95 Score)
- **Labels:** `woc-2027`, `accessibility`, `hard`
- **Description:**
  Convert clickable `<div>` elements (`.hamburger`, `.lesson`) to semantic `<button>` elements, add `:focus-visible` styles, and optimize image loading (`loading="lazy"`).
