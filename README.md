# Evolink — evolink.es

Static trilingual site (ES `/`, EN `/en/`, RU `/ru/`) served by GitHub Pages from `main`.

- `index.html`, `en/`, `ru/` — pages; each language has its own service pages (e.g. `cargador-coche-electrico/`).
- `style.css` — all styles; `calc.js` — service panels and EV price calculator; `theme.js` — light/dark switch; `consent.js` — cookie banner; `lang.js` — language handling.
- Edit the HTML directly, then bump the `?v=` number on changed CSS/JS so browsers fetch the new file.
