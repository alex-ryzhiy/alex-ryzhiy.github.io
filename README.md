# Alexey Ryzhiy — Digital Transformation Leader Portfolio

Executive portfolio built with static HTML, CSS, and vanilla JavaScript for **GitHub Pages** (`https://alex-ryzhiy.github.io/`). The site is currently available in **English only**.

## Structure

- `index.html` — Entry point
- `css/` — Obsidian Studio (`#000000` unified dark theme, `Onest` + `IBM Plex Mono`), page layouts (`base.css`, `concept1.css`, `obsidian-variants.css`, `pages.css`, `dark-themes.css`)
- `js/data.js` — Source content for all 4 sections (`About`, `Case Studies` 13 full + 13 short cards, `Applied AI`, `Recognition`), including retained Russian text
- `js/abstractions.js` — Interactive 3D *Systems Lattice* Hero canvas
- `js/diagrams.js` — 13 bilingual SVG architecture diagrams
- `js/dark-visuals.js` — Dark architectural SVG cover artwork for catalog cases 7–13
- `js/app.js` — Page rendering and hash routing (`#about`, `#cases`, `#ai`, `#recognition`, `#case/<id>`)
- `assets/images/` — Approved portrait and dark-studio project visuals
- `VISUAL-STYLE-GUIDE.md` — Color tokens, typography specs, and reusable AI image-generation prompts

## Local Preview (from any computer)

```bash
git clone https://github.com/alex-ryzhiy/alex-ryzhiy.github.io.git
cd alex-ryzhiy.github.io
python3 -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/` in Chrome or Safari.
