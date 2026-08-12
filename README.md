# Forge Fitness

A bold, high-energy gym/fitness studio website built as a **static site** — plain
HTML, CSS, and vanilla JavaScript. No backend, no build tools, no external UI
libraries.

## Run it

- **Locally:** just open `index.html` in any browser.
- **Deploy:** push to any static host (Vercel, Netlify, GitHub Pages) — no build
  step or configuration required. Serve the folder as-is.

## Pages

The site is a single-page app that uses JavaScript section-toggling to feel like
real multi-page navigation, with a shared sticky navbar and footer throughout.

1. **Home** — full-width hero, animated stats strip, popular programs preview,
   and a "Why Forge" value-props section.
2. **Programs** — grid of 6 programs with working difficulty filters
   (Beginner / Intermediate / Advanced).
3. **Trainers** — trainer profile cards with a hover effect that reveals a
   fuller bio.
4. **Membership & Contact** — 3 pricing tiers, a validated front-end inquiry
   form (shows a success message, no backend), plus hours and location.

## Structure

| File         | Purpose                                                        |
|--------------|----------------------------------------------------------------|
| `index.html` | Markup for all pages, shared navbar and footer.                |
| `style.css`  | Dark theme, electric-orange accent, mobile-first responsive.   |
| `script.js`  | Router, page logic, and program/trainer/plan data as arrays.   |

## Editing content

Program, trainer, and pricing data live as arrays of objects at the top of
`script.js` (`PROGRAMS`, `TRAINERS`, `PLANS`). Edit those to update the site —
no other changes needed.
