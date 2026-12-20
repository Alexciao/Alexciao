# Brand kit: agent notes

This repo is Alex Corazza’s brand kit: assets, tokens, code and rules. To *make content* in the brand (decks, documents, pages, posts), follow `skills/alexcorazza-brand/SKILL.md`. This file is for *changing the kit itself*.

## Sources of truth

Each fact lives in one place; the others mirror it. When you change one, update its mirrors in the same change.

| Fact | Source | Mirrors |
| --- | --- | --- |
| Rules and numbers | `GUIDELINES.md` | `index.html` (visual), `skills/alexcorazza-brand/` (condensed for agents) |
| Token values | `tokens/tokens.css` | `tokens/tokens.json`, `tokens/tailwind.css` (names only) |
| Mark geometry | `assets/logo/*.svg` | `web/mark.js` paths, the inline SVGs in `index.html` |
| Dither shader | `dither/field.glsl` | generated: the GLSL block in `web/dither.js`, `dither/shadertoy.glsl`, the inline copy in `index.html` (`node tools/build.mjs`); by hand: `dither/field.mjs` (CPU port), `dither/SPEC.md` |
| Dither runtime (canvas, pointer, clicks) | `web/dither.js` | `web/dither.d.ts`, `web/react/DitherField.tsx`; inline copy in `index.html` (`node tools/build.mjs`) |
| Pre-rendered dither stills | `dither/render.mjs` | `assets/pattern/field/*.png`: re-render after changing the field |
| Animations | `web/components.css` | the motion tables in `GUIDELINES.md`, `index.html`, `tokens.json` |

The website (`../alexcorazza`) keeps its own copies of the assets and code; it doesn’t read from this repo yet.

## Gotchas

- `web/components.css` puts its classes in cascade layers (`base`, `components`), so any unlayered CSS on a page beats them whatever its specificity. Scope page-level element rules (e.g. `a:not([class])`) so they leave `.ac-*` elements alone.
- `index.html` must keep working from `file://`: no module imports, no fetches. Assets load by relative path; the dither code is inlined.
- Logo SVGs are precise to the 256-unit grid (see Construction in `GUIDELINES.md`). Edit geometry numerically, then re-export the PNG variants at 1024 px.
- Corners are squircles through the tokens: a radius written as a raw number (e.g. `border-radius: 14px`) stays round-sized wrong under `corner-shape: squircle`. Use `var(--ac-radius-*)`, or multiply by `var(--ac-corner-scale)`. The icon PNGs and `favicon.ico` are rendered from `assets/icons/favicon.svg` (16, 32, 48) and `symbol-app-icon.svg` (192, 512); re-render them when the tile changes.
- Typographic quotes (’ “ ”) in all prose, including this repo’s docs.
- The repo is also the GitHub profile `Alexciao/Alexciao`: `README.md` is the profile bio (banner and a short intro), so kit docs go in `BRAND.md` and the other files, never in the README. The banner is `assets/social/github-readme-1600x480.png`; its source and steps are in `tools/github-banner.html`.

## Checking a change

- After any dither change: `node tools/build.mjs`, then confirm `dither/field.mjs` still matches the shader: render the same size and time on the GPU and with `render.mjs` and compare cell by cell; only a handful of cells per 100,000 may differ.
- Ramps: `node dither/render.mjs ramp --width 1600 --height 384 --edge right` must reproduce `assets/pattern/ramp-horizontal-ink.svg` cell for cell.
- JS: `node --check` on `web/dither.js`, `web/mark.js` and `dither/render.mjs`.
- React/TS: type-check `web/react/*.tsx` with `strict` and `jsx: react-jsx` against `@types/react`.
- Visual: render `index.html` at 1440 and 390 px wide; the dither canvas should reach opacity 1, every font should load, no image should be broken, and the page should not scroll sideways.
