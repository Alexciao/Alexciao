---
name: alexcorazza-brand
description: Alex Corazza’s brand (the Facciata mark, Iride, Funnel type, the dither). Use when making anything for Alex Corazza or in that brand: slides, documents, invoices or quotes, web pages, social posts, print.
---

# Making things in the Alex Corazza brand

## Find the kit

The kit root is the folder holding `GUIDELINES.md`: two levels above this file. If the skill was copied or linked elsewhere, it is `E:\Coding\alexcorazza-brand`. If neither exists, ask for the path before going on. Every path below is relative to the kit root.

## Steps

1. **Pick the medium** and read its recipe, all of it:
   - deck, slides, presentation → `skills/alexcorazza-brand/references/slides.md`
   - document, report, proposal, letter, invoice, quote, CV → `skills/alexcorazza-brand/references/documents.md`
   - web page, app UI, HTML artifact, email template → `skills/alexcorazza-brand/references/web.md`
   - social post, banner, avatar, sticker, print piece → `skills/alexcorazza-brand/references/social-print.md`
2. **Gather the real assets**: logo files from `assets/logo/`, fonts from `assets/fonts/`, ramps from `assets/pattern/`, values from `tokens/tokens.json`. Embed or copy them; draw the mark from a file or from `web/mark.js`, exactly as drawn.
3. **Write the copy** in the brand voice (below), in the language asked for.
4. **Build it** with the recipe and the core rules.
5. **Check** every item of the checklist at the end against the finished piece, render it if you can, and fix what fails. Done means every item passes.

For anything the recipe and core rules don’t settle, `GUIDELINES.md` has every rule and number.

## Core rules

**Colour.** Monochrome with one accent. Surfaces are ink `#0A0A0B`, graphite `#18181B` or paper `#F4F4F2` (void `#000000` behind plates on screens). Iride `#5B4CFF` marks action and emphasis: the one button, links, the lit door, one highlight per view. On dark, Iride text is Iride light `#A59CFF`. Secondary text: steel `#A1A1AA` on dark; ink at 70–75% on paper (60% for captions). White text on Iride. Dither tones, darkest first: `#3A2DD6`, `#5B4CFF`, `#7C6FFF`, `#A59CFF`.

**Type.** Three families, nothing else:
- Funnel Display 500 for headlines and labels, tracking −3% to −4%, leading 0.92–1.05.
- Funnel Sans 400 for text (500 for buttons and labels), leading 1.5–1.6.
- Martian Mono at width 87.5, small, for annotations and figures only: captions, dates, prices, file names, the time. Under a tenth of the surface, never a sentence.

Sentence case, typographic quotes (’ “ ”), a real ellipsis (…).

**Mark.** Facciata: three plates forming an A, the doorway lit Iride in colour.
- On light: `symbol-lit.svg`. On dark: `symbol-lit-reversed.svg`. On Iride: `variants/symbol-white.svg`. One colour: `symbol.svg` or `variants/symbol-black.svg`, door empty. Under 32 px: the `symbol-small*` cut.
- Clear space: a sixth of the mark’s height on every side.
- Minimum 16 px (small cut), 32 px (full mark), 8 mm in print.
- Lockups (`lockup-horizontal*`, `lockup-stacked*`) when the name must appear with the mark.
- All three plates share one colour, except to show one step of design / build / launch: that plate Iride, the others a neutral tint.

**Shape.** Rounded plates on a dark page. Radii: 8 small controls, 14 nav items and small cards, 22 cards and images, 32 plates, full pill for buttons and tags. Flat surfaces: no shadows, gradients or glows.

**Dither.** The Iride texture, in square cells. Still: a ramp fading in from one edge, at most a third of the surface, cells whole pixels, body text off the dense end (files in `assets/pattern/`). Live (screens only): `web/dither.js`, one plate per page at most.

**Motion** (only where things move). Ease out `cubic-bezier(0.23, 1, 0.32, 1)`, short (140–560 ms), once. The signature is the mark assembling: pediment drops, bar slides in, base rises, the door lights. Full timings in `web/components.css`.

**Voice.** One person, talking plainly. First person singular to “you”: always “I”. Concrete: what gets done, for whom. Exact promises (“I reply within one working day”). Short sentences. Italian and English each written natively.
- Name: Alex Corazza.
- Role: independent web developer in Italy / sviluppatore web indipendente in Italia.
- Tagline: “One developer, first sketch to launch.” / “Un solo sviluppatore, dalla prima bozza al lancio.”
- Contact: alexcorazza.com · alex@alexcorazza.com.

## Checklist

- [ ] Every colour is a brand colour; Iride is a small share, one highlight per view (the dither surface excepted).
- [ ] Every text/background pair is legible: no steel on paper, no full-Iride body text on dark.
- [ ] Only Funnel Display, Funnel Sans and Martian Mono; the fonts are embedded or installed, and no fallback font shows.
- [ ] Mono appears only in annotations and figures.
- [ ] The mark is an original file or `mark.js` path, the right variant for its background, with clear space, above minimum size.
- [ ] Corners follow the radii scale; surfaces are flat.
- [ ] Any dither follows the ramp rules (still) or is the live field on one plate (screens).
- [ ] Copy is first person singular, concrete, sentence case, typographic quotes, no hype words.
- [ ] The medium’s recipe checks pass.
