# VANGUARD 1.0

Official website for **VANGUARD 1.0**, a collegiate hackathon on **12 December 2026** at **ABES Engineering College, Ghaziabad**, organised by **Eco Club × AI Developer Society**.

🌐 **Live website:** [https://vanguard-1-0.onrender.com/](https://vanguard-1-0.onrender.com/)

This guide shows where the website’s content, components, styles, and images live so you can quickly find and update them.

## Quick guide: what do you want to change?

| To change... | Start here |
|---|---|
| Event name, date, contact details, main call-to-action | `src/content/site.js` |
| About and vision copy | `src/content/site.js` and `src/components/sections/AboutSection.jsx` / `VisionSection.jsx` |
| Missions or challenge descriptions | `src/content/missions.js` |
| Event schedule and stages | `src/content/timeline.js` |
| Rules | `src/content/rules.js` |
| Venue details and map | `src/content/arena.js` |
| Prize details | `src/content/prizes.js` |
| Sponsor names, links, and logos | `src/content/sponsors.js` |
| Page section layout or markup | `src/components/sections/` |
| Navigation, footer, or page layout | `src/components/layout/` |
| Shared buttons, cards, and animation helpers | `src/components/ui/` |
| Colors, fonts, and visual styling | `src/styles/` |
| Images and artwork | `assets-source/` and `src/assets/` (see [Images](#images-and-artwork)) |
| Browser title, metadata, or social preview | `index.html` and `public/` |

## Project map

```text
Vanguard-1.0/
├── assets-source/                 # Original artwork; use these as image-editing sources
│   └── brand/                     # Original brand logos and artwork
├── public/                        # Files served directly: favicons, social preview, SEO files
├── scripts/
│   └── optimize-assets.mjs        # Generates optimised image versions
├── src/
│   ├── assets/                    # Logos, textures, and website image assets
│   │   └── optimized/             # Responsive WebP/AVIF images used by the app
│   ├── components/
│   │   ├── intro/                 # Intro/animation sequence
│   │   ├── layout/                # Navigation, footer, and persistent layout elements
│   │   ├── sections/              # Main page sections
│   │   └── ui/                    # Reusable buttons, panels, and visual helpers
│   ├── content/                   # Event content and editable configuration
│   ├── styles/                    # Global styles and design tokens
│   ├── utils/                     # Shared helper functions
│   ├── App.jsx                    # Composes the page and its sections
│   └── main.jsx                   # React application entry point
├── index.html                     # HTML shell and page metadata
├── package.json                  # Project dependencies and commands
└── vite.config.js                 # Vite configuration
```

## Editing content

Most event information is separated from the visual code and can be changed in `src/content/`:

| File | What it contains |
|---|---|
| `src/content/site.js` | Event identity, headline copy, dates, contact details, registration CTA, and shared site configuration |
| `src/content/missions.js` | Mission/problem statement content |
| `src/content/timeline.js` | Event stages, dates, and stage status |
| `src/content/rules.js` | Rules of engagement |
| `src/content/arena.js` | Venue information, map URL, and venue display content |
| `src/content/prizes.js` | Prize tiers and reward information |
| `src/content/sponsors.js` | Sponsor tiers, names, logos, and destination links |

For content-only updates, edit the matching content file first. The corresponding page components are in `src/components/sections/` if you also need to change how that information is displayed.

## Where page code lives

Each major page section has its own React component in `src/components/sections/`:

- `HeroSection.jsx` — opening/hero section
- `AboutSection.jsx` — event introduction
- `VisionSection.jsx` — event vision
- `MissionsSection.jsx` — hackathon missions
- `TimelineSection.jsx` — event timeline
- `RulesSection.jsx` — rules
- `ArenaSection.jsx` — venue and arena
- `PrizesSection.jsx` — prizes
- `SponsorsSection.jsx` — sponsors
- `SquadSection.jsx` — team/squad content
- `ContactSection.jsx` — contact form and contact information

Other useful code locations:

- `src/components/layout/Navbar.jsx` — top navigation
- `src/components/layout/Footer.jsx` — page footer
- `src/components/layout/MobileRegisterBar.jsx` — mobile registration bar
- `src/components/intro/IntroSequence.jsx` — intro animation
- `src/components/ui/` — reusable UI elements such as `Button.jsx` and `RegisterButton.jsx`
- `src/App.jsx` — overall page composition
- `src/styles/tokens.css` — shared design tokens, such as colors and other visual values
- `src/styles/index.css` — global styles

## Images and artwork

- **Original artwork to replace or edit:** `assets-source/` (brand artwork is in `assets-source/brand/`).
- **Website-ready images:** `src/assets/optimized/`. These are generated, responsive WebP and AVIF versions; avoid manually editing generated variants.
- **Logos and textures:** `src/assets/`, including `vanguard-logo.svg`, `vanguard-shield.svg`, and `grain.webp`.
- **Favicon and social preview image:** `public/` (`favicon.svg`, PNG icons, and `og-image.jpg`).

When replacing source artwork, put the new source file in the appropriate `assets-source/` folder and run the image optimisation command so generated image versions are refreshed:

```bash
npm run optimize-assets
```

The command is defined in `package.json` and runs `scripts/optimize-assets.mjs`.

## Registration and form settings

The project reads these optional Vite environment variables:

- `VITE_UNSTOP_URL` — sets the Unstop registration link and registration button label.
- `VITE_FORM_ENDPOINT` — endpoint for the contact form. If left unset, the form uses its mailto fallback.

The variable names are listed in `.env.example`. Set their values in the Render service’s environment settings when required; do not put secret credentials in source files or commit them to GitHub.

## Tech stack

- React 19 and JSX
- Vite
- Tailwind CSS v4
- GSAP and `@gsap/react`
- Lucide React
- Sharp for image optimisation

## Helpful notes for contributors

1. Find the topic in the [quick guide](#quick-guide-what-do-you-want-to-change) before editing.
2. Prefer changing `src/content/` for event copy and data; use `src/components/` for layout or behavior changes.
3. For image changes, update the source in `assets-source/` and regenerate the optimized assets.
4. Check the live page after updates: [vanguard-1-0.onrender.com](https://vanguard-1-0.onrender.com/).
5. Keep changes focused and avoid editing generated image files by hand.

## License

No license file is currently present in this repository. Add a license before allowing reuse or redistribution of the project.
