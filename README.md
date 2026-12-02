# Help Compass – Who Do I Ask?

**Course:** INT335 – Design Thinking  
**Institution:** Lovely Professional University (LPU)  
**Theme:** Helping first-year students during their first 15 days in college.

> **Prototype Notice:** Help Compass is an independent, student-created guidance prototype. It is **not** an official university service and does not connect to or synchronize with any university portal (such as RMS or UMS). Contact placeholders marked **Information needs verification** should be verified with the relevant university office before publishing verified details.

---

## What Help Compass Includes

1. **Home – Start Here (`/`)**
   - Friendly first-15-days introduction, quick search, 3-step overview, and clickable problem category cards.
2. **Your First Contact – Who Can Help? (`/#/who-can-help`)**
   - Searchable, categorized directory covering Academic Issues, Hostel and Accommodation, Campus and Facilities, College Systems and Portals, Administrative Issues, and Other Problems.
   - Detailed guidance cards showing the suggested first contact, what to explain, what information to keep ready, and suggested next steps.
3. **What Happens Next – Understand the Process (`/#/what-happens-next`)**
   - 6-step process walkthrough, *How to Raise a Request* checklist, *While You Wait* tips, and clear disclaimers.
4. **My Request – Personal Request Tracker (`/#/my-request`)**
   - Browser-local (`localStorage`) request log with add, edit, status updates, delete confirmation, search/category/status filters, and overdue/approaching follow-up highlights.
5. **Plain Words – Simple Student Glossary (`/#/plain-words`)**
   - Searchable student-friendly explanations and practical examples for terms such as RMS, UMS, LPU Touch, Attendance, Academic Advisor, Department, Request Reference Number, Follow-up, Hostel Maintenance, Faculty, Timetable, and Semester.
6. **Global Search & Fallback Support**
   - Unified search modal (`/` shortcut or header Search button) across categories, directory topics, glossary terms, and screens, plus a consistent *"Can't find your problem?"* fallback card.

---

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router** (`HashRouter` for zero-config GitHub Pages routing)
- **Lucide React** icons
- **Browser LocalStorage** (no backend, database, or login required)

---

## Updating Department & Contact Information

All categories, problem topics, contact placeholders, verification flags, process steps, and glossary entries are stored in a single centralized file:

- [`src/data/compassData.js`](./src/data/compassData.js)

After verifying exact office locations, timings, or contact channels with the relevant university offices, update the entries in `src/data/compassData.js` and change `needsVerification` to `false` for verified items.

---

## Local Setup & Development

### Prerequisites

- Node.js 20+ and npm 10+

### Install and Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Deploying to GitHub Pages

The project is pre-configured for GitHub Pages:
- `vite.config.js` uses `base: './'`
- `src/App.jsx` uses `HashRouter` so deep links and mobile QR scans work on any GitHub Pages repository URL without 404 errors.

### Option A: Automatic Deployment via GitHub Actions (Recommended)

1. Initialize Git (if not already initialized) and push this project to a GitHub repository on the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Help Compass prototype"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open **Repository → Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build and publish the site automatically. Your live URL will appear in the Actions run and in **Settings → Pages** as:
   `https://<your-username>.github.io/<your-repo-name>/`

### Option B: Manual Deploy with `gh-pages`

If you prefer publishing the `dist/` folder directly to a `gh-pages` branch:

```bash
npm run deploy
```

Then in **Repository → Settings → Pages**, set **Source** to **Deploy from a branch** and select the `gh-pages` branch (`/ (root)`).

---

## QR Code Pocket Card Usage

Once deployed, generate a QR code pointing to your live GitHub Pages URL (`https://<your-username>.github.io/<your-repo-name>/`) and print it on the physical Help Compass two-sided pocket card. The homepage is lightweight and mobile-optimized for quick scanning.
