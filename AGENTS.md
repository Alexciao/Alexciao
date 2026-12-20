# Brand kit: agent notes

This repo is Alex Corazza’s brand kit: assets, tokens, code and rules. To *make content* in the brand (decks, documents, pages, posts), follow `skills/alexcorazza-brand/SKILL.md`. This file is for *changing the kit itself*.

## Sources of truth

Each fact lives in one place; the others mirror it. When you change one, update its mirrors in the same change.

| Fact | Source | Mirrors |
| --- | --- | --- |
| Rules and numbers | `GUIDELINES.md` | `index.html` (visual), `skills/alexcorazza-brand/` (condensed for agents) |
| Token values | `tokens/tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` (names only) |
| Mark geometry | `assets/logo/*.svg` | `web/mark.js` paths, the inline SVGs in `index.html` |
| Dither shader and logic | `web/dither.js` | `web/dither.d.ts`; the block in `index.html`, regenerated with `node tools/build-book.mjs` |
| Animations | `web/components.css` | the motion tables in `GUIDELINES.md`, `index.html`, `tokens.json` |

The website (`../alexcorazza`) keeps its own copies of the assets and code; it doesn’t read from this repo yet.

## Gotchas

- `web/components.css` puts its classes in cascade layers (`base`, `components`), so any unlayered CSS on a page beats them whatever its specificity. Scope page-level element rules (e.g. `a:not([class])`) so they leave `.ac-*` elements alone.
- `index.html` must keep working from `file://`: no module imports, no fetches. Assets load by relative path; the dither code is inlined.
- Logo SVGs are precise to the 256-unit grid (see Construction in `GUIDELINES.md`). Edit geometry numerically, then re-export the PNG variants at 1024 px.
- Typographic quotes (’ “ ”) in all prose, including this repo’s docs.

## Checking a change

- JS: `node --check web/dither.js` and `node --check web/mark.js`.
- React/TS: type-check `web/react/*.tsx` with `strict` and `jsx: react-jsx` against `@types/react`.
- Visual: render `index.html` at 1440 and 390 px wide; the dither canvas should reach opacity 1, every font should load, no image should be broken, and the page should not scroll sideways.
