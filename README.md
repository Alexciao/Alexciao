# Alex Corazza brand kit

Everything that makes the brand, in one place: the Facciata mark, colour, type, the Iride dither, shape, motion and voice, with the files and code to use them anywhere.

- **See it:** open `index.html` in a browser (it works straight from disk).
- **Read the rules:** [`GUIDELINES.md`](GUIDELINES.md).
- **Let an agent use it:** the skill in [`skills/alexcorazza-brand/`](skills/alexcorazza-brand/SKILL.md).

## What’s inside

| Path | Contents |
| --- | --- |
| `assets/logo/` | Symbol, small cut, wordmark and lockups, lit and one-colour; `variants/` in black, white and Iride, SVG and 1024 px PNG |
| `assets/icons/` | Favicons, app and maskable icons, web manifest, `<head>` snippet |
| `assets/social/` | Avatars, X and LinkedIn banners, Open Graph image |
| `assets/pattern/` | Still dither ramps, a placeholder fill, the Bayer matrix |
| `assets/fonts/` | Funnel Display, Funnel Sans, Martian Mono (variable TTF, SIL OFL) |
| `assets/concepts/` | Alternative marks, not part of the system |
| `tokens/` | `tokens.css`, `tokens.json`, `tailwind.css` (Tailwind v4 theme), `fonts.css` |
| `web/components.css` | Surfaces, type, controls, links and every animation, as `.ac-*` classes |
| `web/dither.js` | The live Iride dither field, framework-free WebGL |
| `web/mark.js` | The mark’s geometry and an SVG helper |
| `web/react/` | `Mark`, `AssemblingMark`, `StepMark`, `DitherField`, `Words` |
| `skills/` | An agent skill for making decks, documents, pages and posts in the brand |
| `tools/build-book.mjs` | Copies `web/dither.js` into `index.html` |

## Quick start

**Any web page**

```html
<link rel="stylesheet" href="tokens/fonts.css">
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="web/components.css">

<main class="ac-page">
  <section class="ac-plate">
    <h1 class="ac-hero"><span class="ac-word"><span style="--w:0">Hello.</span></span></h1>
    <p class="ac-lede ac-rise" style="--i:1">One developer, first sketch to launch.</p>
    <a class="ac-button ac-pressable ac-rise" style="--i:2" href="#contact">Get in touch</a>
  </section>
  <section class="ac-plate ac-on-iride ac-dither-host" id="contact">
    <canvas class="ac-dither"></canvas>
    <h2 class="ac-plate-heading">Let’s talk.</h2>
  </section>
</main>

<script type="module">
  import { createDitherField } from "./web/dither.js";
  createDitherField(document.querySelector(".ac-dither"));
</script>
```

Module imports need the page served over http (`npx serve .`); `index.html` inlines the dither so it also works from disk.

**Tailwind v4**

```css
@import "tailwindcss";
@import "./brand/tokens/fonts.css";
@import "./brand/tokens/tailwind.css";
@import "./brand/web/components.css";
```

Then `bg-graphite`, `text-iride-light`, `font-display`, `text-section`, `rounded-plate`, `ease-out` and the `.ac-*` classes are available.

**React**

```tsx
import { Mark } from "./brand/web/react/Mark";
import { DitherField } from "./brand/web/react/DitherField";

<Mark variant="lit-reversed" title="Alex Corazza" className="size-9" />

<section className="ac-plate ac-on-iride ac-dither-host">
  <DitherField />
  …
</section>
```

The React components need `components.css` loaded and have no other dependencies.
