# FashionFlow AI — Run Instructions

This is a complete, working front-end demo of the FashionFlow AI platform,
built with React + Vite. It includes all modules wired together with
client-side navigation (no backend required to view/click through it).

## Modules included
- Landing page (hero, features, templates, testimonials, pricing, FAQ)
- Auth (sign in / sign up / onboarding wizard)
- Dashboard (stats, quick actions, recent designs, activity feed)
- 2D Design Editor (Konva-style canvas: shapes, text, layers, undo/redo, export menu)
- AI Studio (prompt → mock generation, color palettes, inspiration board)
- 3D Visualizer (drag-to-rotate mannequin, model/view/color controls)
- Measurements (multiple profiles, body diagram, editable fields)
- Tech Pack (printable spec sheet: front/back view, measurements, materials)
- Orders (order tracker with status timeline)
- Settings (profile, subscription, billing, notifications)

## How to run locally

You need Node.js 18+ installed.

```bash
# 1. Unzip / open this folder in a terminal
cd fashionflow-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL it prints (usually **http://localhost:5173**) in your browser.

## To build for production / deploy

```bash
npm run build
```

This outputs a static site into the `dist/` folder. You can deploy `dist/`
directly to **Vercel**, **Netlify**, **GitHub Pages**, or any static host.

### Deploying to Vercel (recommended, matches the PRD)
```bash
npm install -g vercel
vercel
```
Follow the prompts — it auto-detects Vite and deploys in under a minute.

## Notes
- This is a **front-end demo / clickable prototype**: all data (designs,
  orders, AI results) is mocked in-memory inside the single source file
  `src/FashionFlowAI-Complete.jsx`. Refreshing the page resets state.
- To wire this up to a real backend, see the full PRD (`FashionFlow-AI-PRD.md`)
  for the Prisma schema, API routes, and Next.js folder structure — that
  document describes how to convert this prototype into the production
  Next.js 15 + Supabase + Razorpay SaaS.
- All visuals (garments, mannequins, embroidery) are hand-drawn SVG/CSS —
  no external image assets or API keys required to run this demo.
