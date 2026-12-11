# Contributing to EduLearn (`E-LEARNING-PLATFORM-UI`)

Thank you for your interest in contributing to **EduLearn** — an open-source Learning Management System created and maintained by **Tanishq Agrawal**!  
Community contributors (including **Elite Coders Winter of Code 2027** participants) are welcome to pick up issues and submit Pull Requests.

---

## 🚀 Local Setup

1. **Fork** this repository to your GitHub account.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/E-LEARNING-PLATFORM-UI.git
   cd E-LEARNING-PLATFORM-UI
   ```
3. **Run the project locally** using any static server (no build step required):
   - **Python**:
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000`
   - **Node.js**:
     ```bash
     npx serve .
     ```
   - **VS Code**: Right-click `index.html` → **Open with Live Server**.

---

## ❄️ Elite Coders WoC 2027 Workflow

1. **Pick an Issue**:
   - Browse the **Issues** tab and look for issues tagged with `woc-2027` (and `good first issue` if you are getting started).
   - Comment on the issue to request assignment before writing code. Wait for the Project Admin or a Mentor to assign it to you.
2. **Create a Branch**:
   ```bash
   git checkout -b fix/issue-number-short-description
   # or
   git checkout -b feat/issue-number-short-description
   ```
3. **Make Clean, Scoped Changes**:
   - Keep changes focused on the assigned issue.
   - Follow existing HTML/CSS/JS formatting and avoid introducing unnecessary external dependencies.
   - Test across **desktop and mobile** screen sizes (and Dark Mode if your change touches UI).
4. **Commit & Push**:
   ```bash
   git add .
   git commit -m "feat: concise description (#issue-number)"
   git push origin <your-branch-name>
   ```
5. **Open a Pull Request**:
   - Fill out the Pull Request template completely.
   - Link the issue (`Closes #<issue-number>`).
   - Attach **before/after screenshots** for any UI changes.

---

## 📂 Project Structure

```text
E-LEARNING-PLATFORM-UI/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── css/
│   └── style.css           # Global styles & responsive rules
├── js/
│   └── script.js           # Navigation, theme loader & search filtering
├── docs/
│   └── WOC_2027_STARTER_ISSUES.md
├── index.html              # Landing page & featured courses
├── courses.html            # Full course catalog
├── course-detail.html      # Video player, lesson playlist & certificate trigger
├── dashboard.html          # Student progress overview
├── certificates.html       # Earned certificates list
├── view-certificate.html   # Certificate preview & PDF export
├── profile.html            # Student profile & enrolled courses
├── settings.html           # Theme toggle & account reset
├── login.html              # Login page
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── README.md
```

---

## ✅ Review & Merge Guidelines

- PRs are reviewed by the Project Admin and WoC 2027 Mentors.
- Please respond promptly to review feedback and avoid force-pushing unrelated changes.
- Remember to follow our [Code of Conduct](CODE_OF_CONDUCT.md).
