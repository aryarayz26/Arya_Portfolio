# Arya S — AI / ML Product Manager Portfolio

Static, zero-dependency portfolio & case study site combining a neo-brutalist editorial PRD reader with an architectural graph-paper layout.

## Structure

- `index.html` — Main portfolio (Hero + Profile Dossier, Marquee, Selected Works, Interactive "How I Think" selector, 2×2 Bento Background, 3-column Footer) & Case Study Reader view
- `styles.css` — Graph-paper grid canvas, `Space Mono` + `IBM Plex Sans` typography, neo-brutalist card frames, light/dark toggle, and print/PDF styles
- `app.js` — Hash routing (`#case-study/<slug>`), sanitized SVG architecture diagrams, PRD roadmap matrix, and interactive AI unit-economics simulator
- `data/portfolio-data.js` — Profile, mind bubbles, experience/skills bento data, and 4 confidentiality-sanitized case studies

## Preview Locally

```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173`.
