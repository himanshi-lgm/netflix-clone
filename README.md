# watchxone-ui (React)

A small React watchxone-ui-style clone bootstrapped with Create React App.

**Tech stack:** React, react-router, react-scripts

**Project layout**
- `src/` — source files
- `public/` — static public files
- `build/` — production build output (created by `npm run build`)

**Prerequisites**
- Node.js 18+ and npm

**Install**
```bash
npm install
```

**Run locally (development)**
```bash
npm start
```

Open http://localhost:3000

**Build (production)**
```bash
npm run build
```

This produces a `build/` folder ready to be deployed.

**Deploy to Vercel (recommended)**

Option A — Vercel CLI (quick):
```bash
npm i -g vercel
vercel login
cd path/to/project
vercel --prod
```
During the interactive prompts set the build command to `npm run build` and the output directory to `build` if asked.

Option B — GitHub + Vercel Dashboard:
- Push your repo to GitHub.
- Import the repository in the Vercel dashboard.
- Set the **Build Command** to `npm run build` and **Output Directory** to `build` (Vercel usually detects this automatically for Create React App).

I added a `vercel.json` rewrite so SPA routing serves `index.html`:
- See [vercel.json](vercel.json#L1) in project root.

**Scripts**
- `npm start` — run dev server
- `npm run build` — create production build
- `npm test` — run tests

**Notes & troubleshooting**
- If using client-side routing, ensure Vercel rewrite is present (already added).
- If static assets are missing after deploy, double-check `homepage` in `package.json` (not required for SPA on Vercel).

If you want, I can:
- Push these changes to your GitHub repo, or
- Run an interactive deploy with your Vercel account now.
