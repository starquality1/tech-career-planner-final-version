# Tech Career Move Planner

A strategic career repositioning system built by Esther Speaks — for tech professionals ready to make a deliberate move into a better role, at a better company, for better pay.

Fully client-side. No external APIs. No database. No authentication.

---

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Requires Node.js 18+.

---

## Deploying to Vercel

### Option 1 — Via GitHub (recommended)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project**
4. Import your GitHub repository
5. Leave all settings as default — Vercel auto-detects Next.js
6. Click **Deploy**

Done. Your app will be live at a `.vercel.app` URL within ~60 seconds.

### Option 2 — Via Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. No environment variables required.

---

## Project Structure

```
/app
  layout.jsx        Root layout with font imports and metadata
  page.jsx          Main SPA router — manages section state
  globals.css       All styles

/components
  NavBar.jsx        Desktop sidebar navigation
  MobNav.jsx        Mobile top bar + slide-out menu
  NavButtons.jsx    Back / Continue buttons
  Field.jsx         Form field wrapper
  ResultBox.jsx     Tool output display
  Sec.jsx           Form section wrapper (Tool 06)

  /sections
    Welcome.jsx     Overview and intro
    S1.jsx          Section 01 — Position Audit
    S2.jsx          Section 02 — Market Value & Positioning
    S3.jsx          Section 03 — Target Role & Company Mapping
    S4.jsx          Section 04 — Strategic Movement Plan
    S5.jsx          Section 05 — 90-Day Execution System
    S6.jsx          Section 06 — Strategy Report
    Terms.jsx       Terms & Usage

  /tools
    Tool1.jsx       Market Value Estimator (UK / US / UAE / Other)
    Tool2.jsx       Job Description Analyser
    Tool3.jsx       Role Direction Selector
    Tool4.jsx       CV / Resume Repositioning Tool
    Tool5.jsx       90-Day Move Plan Generator
    StrategyReport.jsx  Strategy Report Generator (Tool 06)

/lib
  constants.js      NAV array
  genMV.js          Market Value generator (UK, US, UAE)
  genJD.js          JD Analyser
  genRD.js          Role Direction Selector
  genCV.js          CV Repositioning
  genPlan.js        90-Day Plan Generator
  genStrategy.js    Strategy Report Generator
```

---

## Key Technical Notes

- **Next.js 14** with App Router
- **All `'use client'`** — this is a fully client-side SPA. No server-side data fetching.
- **No external dependencies** beyond Next.js and React. All tool logic is deterministic and self-contained in `/lib`.
- **No API keys required.** The app runs entirely in the browser.
- **Fonts** loaded via Google Fonts CDN in `layout.jsx`.

---

## Customisation

- All salary data lives in `lib/genMV.js` — role bands, city multipliers, and industry multipliers are clearly labelled.
- Navigation sections are defined in `lib/constants.js`.
- All styling is in `app/globals.css`.

---

Built by Esther Speaks · [estherspeaksofficial.com](https://estherspeaksofficial.com)
