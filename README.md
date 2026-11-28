# VANGUARD 1.0

Official website for **VANGUARD 1.0**, a collegiate hackathon on **12 December 2026** at **ABES Engineering College, Ghaziabad**, organised by **Eco Club × AI Developer Society**.

- **Stack:** Vite + React (JSX) + Tailwind CSS v4 + GSAP + Lucide React
- **Architecture:** Fully front-end single-page application; primary CTA defaults to `WWW.ECOCLUBABES.IN` (`primaryCta`) and switches globally to `REGISTER ON UNSTOP` once `VITE_UNSTOP_URL` is configured.
- **Content Management:** All copy, schedules, missions, sponsors, arena blocks, and configuration live in `src/content/*.js`.

---

## 1. Local Development

### Prerequisites
- Node.js 20+ and npm 10+

### Run locally
```bash
npm install
npm run dev
```

### Production build & preview
```bash
npm run build
npm run preview
```

### Re-run image optimisation pipeline
If you update artwork in `assets-source/`, run:
```bash
npm run optimize-assets
```
This crops source watermarks/edges via `sharp` and regenerates responsive `.webp` and `.avif` pairs in `src/assets/optimized/`, favicons, and `public/og-image.jpg`.

---

## 2. Environment Variables

Copy `.env.example` to `.env` (for local testing) or configure these in your hosting dashboard:

```env
# Unstop registration URL. When set, overrides primaryCta and unlocks all Register buttons ("REGISTER ON UNSTOP").
VITE_UNSTOP_URL=

# Form endpoint (Formspree, Web3Forms, etc.). Leave empty to fall back to mailto dispatch.
VITE_FORM_ENDPOINT=
```

---

## 3. Editing Content (`src/content/*.js`)

Non-developers can update every section without touching React components:

| File | Controls |
|---|---|
| `src/content/site.js` | Event title, taglines, `primaryCta`, `eventDateLabel` / `eventDateISO`, `eventStartISO` (unlocks Hero countdown when set), `prizePool` + `prizePoolConfirmed` flag, `contact.email`, social handles, and `Squad` copy. |
| `src/content/missions.js` | Problem statements (`MISSIONS = []`). While empty, 3 redacted `CLASSIFIED` cards render. Add objects matching the documented schema to reveal live missions and Battle Zone filters. |
| `src/content/timeline.js` | The 4 hackathon stages (`TIMELINE_STAGES`: Register, Get Shortlisted, Enter the Arena, Make an Impact). Update `date` and `status` (`'upcoming' \| 'live' \| 'done'`). |
| `src/content/rules.js` | Rules of Engagement (`ROE-01` to `ROE-07`). Flip `confirmed: true` and update `summary` / `points` as policies lock. |
| `src/content/arena.js` | Venue details, `venueBlocks` (Kalpana Chawla Block, ABES Engineering College Auditorium), `googleMapsUrl`, decorative map labels, and HUD pin/plate percentage coordinates. |
| `src/content/prizes.js` | Podium tiers (`RANK 01`–`03`) and reward split (`'TBA'`). Note: the total pool amount in `site.js` stays hidden until `prizePoolConfirmed: true`. |
| `src/content/sponsors.js` | Tiered rectangular logo slots (`Title`, `Associate`, `Community`). Set `name`, `logo`, and `url` on any slot to replace `"YOUR LOGO HERE"` automatically. |

---

## 4. Deployment

The app builds static files to `dist/`. No server or database is required.

### Vercel
1. Push this repository to GitHub.
2. Import the project in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add `VITE_UNSTOP_URL` and `VITE_FORM_ENDPOINT` under **Project Settings → Environment Variables**.
4. Under **Domains**, add your custom domain (e.g. `vanguard1.co`) and update your DNS `A` / `CNAME` records as prompted.

### Netlify
1. Connect the GitHub repository in **Netlify**.
2. Set `Build command` to `npm run build` and `Publish directory` to `dist`.
3. Add `VITE_UNSTOP_URL` and `VITE_FORM_ENDPOINT` under **Site configuration → Environment variables**.
4. Add your custom domain under **Domain management**.

### Cloudflare Pages
1. Connect the GitHub repository in **Workers & Pages → Create → Pages**.
2. Choose `Vite` preset (`Build command: npm run build`, `Build output directory: dist`).
3. Add `VITE_UNSTOP_URL` and `VITE_FORM_ENDPOINT` in **Settings → Environment variables**.
4. Attach your custom domain under **Custom domains**.

> Before deploying with a final domain, verify `public/robots.txt` and `public/sitemap.xml` match the production URL, and add `Event` JSON-LD structured data in `index.html` once start times are confirmed.
