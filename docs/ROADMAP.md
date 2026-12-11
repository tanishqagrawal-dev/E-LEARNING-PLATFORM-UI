# 🗺️ EduLearn LMS — Product Roadmap (2027)

EduLearn is an independent, modern, scalable LMS combining **self-paced courses (Udemy/Coursera style)**, **college-focused structured learning**, and an **AI-powered Study Tutor** — with both **Clean Light** and **Premium Navy/Gold Dark** themes, backed by **Node.js + Database**.

---

## ✅ Phase 1: Foundation (Completed)
- Responsive UI with CSS design tokens, Light & Dark theme toggle in header
- Centralized course catalog (`js/courses-data.js`) & async API abstraction (`js/api-service.js`)
- Category filters, live search, Dashboard analytics, Learning Player with Personal Notes
- Gamification Engine (`js/gamification.js` — XP & daily learning streaks)
- AI Tutor floating assistant widget & Certificate Verification (`verify.html`)
- Express.js backend starter (`backend/server.js`)

---

## 🚧 Phase 2: Upcoming Contributor Milestones
| Area | Planned Features |
|---|---|
| **Learning Player** | Playback speed controls, lesson bookmarks, transcript/resources tab |
| **Assessments** | End-of-course quizzes, coding assignments, mock tests |
| **AI Tutor** | Connect `/api/ai/ask` to an LLM with course-specific context |
| **Backend & DB** | MongoDB/PostgreSQL models, `bcryptjs` + JWT auth, progress sync |
| **Gamification** | Unlockable badges UI, weekly XP leaderboard |

---

## 🔮 Phase 3: Full LMS Expansion
- **Instructor Panel**: Course builder, lesson uploader, student analytics
- **Admin Panel**: User/role management, course approvals, platform metrics
- **Personalization**: Skill-based course recommendations & college semester tracks
