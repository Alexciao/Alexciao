# Alex Corazza brand guidelines

The rules, with every number. `index.html` shows the same things visually. Values in code live in `tokens/`.

Contents: [Identity](#identity) · [Mark](#mark) · [Colour](#colour) · [Typography](#typography) · [Pattern: the Iride dither](#pattern-the-iride-dither) · [Shape and space](#shape-and-space) · [Components](#components) · [Motion](#motion) · [Voice](#voice) · [Icons and social](#icons-and-social) · [Print](#print) · [Concepts](#concepts)

## Identity

| | |
| --- | --- |
| Name | Alex Corazza |
| Role | Independent web developer in Italy · Sviluppatore web indipendente in Italia |
| Tagline | One developer, first sketch to launch. · Un solo sviluppatore, dalla prima bozza al lancio. |
| Promise | You always talk to the person writing the code. |
| Website | alexcorazza.com |
| Email | alex@alexcorazza.com |
| Handles | @alexciaooo on Telegram, Instagram and X · Alexciao on GitHub |
| Languages | Italian and English |

## Mark

### Facciata

An A built from three rounded plates: a pediment, a bar and a base with a doorway cut into it, like a small façade. The three plates are also the three steps of every project: **design**, **build**, **launch**. The A nods to the name, but the mark reads as a building first.

**The lit door.** In colour, an Iride insert sits inside the doorway with an even reveal all round: the shop is open. It is the one ownable detail to protect. In one-colour use (stamps, embroidery, single-colour print) the door is left empty. Below 32 px the reveal would close up, so the small cut fills the doorway flush.

### Which file

| File | Use |
| --- | --- |
| `assets/logo/symbol-lit.svg` | The mark with the lit door, on light backgrounds. **Default in colour.** |
| `assets/logo/symbol-lit-reversed.svg` | Paper plates and lit door, on dark backgrounds. |
| `assets/logo/variants/symbol-white.svg` | White, door empty. **The only mark for Iride backgrounds.** |
| `assets/logo/symbol.svg`, `variants/symbol-black.svg` | One colour, door empty: stamps, single-colour print. |
| `assets/logo/symbol-small*.svg` | The small cut, for anything under 32 px. |
| `assets/logo/wordmark.svg` | “Alex Corazza” in Funnel Display. |
| `assets/logo/lockup-horizontal*.svg` | Mark and name side by side: headers, letterheads, slides. |
| `assets/logo/lockup-stacked*.svg` | Mark above the name: square and tall spaces. |
| `assets/logo/variants/` | Symbol, wordmark and lockups in black (`#000000`), white and Iride, SVG and 1024 px PNG. |

In code, draw the mark from `web/mark.js` (the same paths) or the React `Mark` component. Never redraw it.

### Construction

- **Grid:** 256 units. Every plate side has the same slope (1 across for 2 down), and every horizontal edge sits on a whole unit: 81, 99, 133, 151 and 229.
- **Corners:** radius 8 on the pediment and bar, 10 on the base. The doorway is 56 wide, its arch centred on y 201, with square feet.
- **Lit door:** concentric with the arch, leaving a 6-unit reveal all round.
- **Optical centring:** 2 units above centre in its square; 2% of the tile above centre on icons and avatars, because its weight is at the bottom.
- **Horizontal lockup:** the wordmark’s A is 0.35 of the mark’s height and its flat apex sits on the bar’s top edge. The gap is 0.32 of the mark’s width.
- **Stacked lockup:** the space from the base line to the tallest letter equals the doorway’s width.
- **Small cut:** a 16-unit grid, so its edges fall on whole pixels at 16, 32 and 48 px.

### Clear space and size

- Clear space on every side: the **height of the bar plate** (about a sixth of the mark’s height). Every lockup file already includes it, so files can sit edge to edge with other content.
- Minimum: 16 px with the small cut, 32 px with the full mark, 8 mm in print. Horizontal lockup: 120 px wide on screen, 30 mm in print.

### Misuse

- Keep the mark exactly as drawn: no stretching, rotating, outlining, re-spacing or redrawing.
- All three plates share one colour. The one exception shows a single step: that plate Iride, the other two a neutral tint (white 15% on dark, ink 12% on paper).
- On Iride, use the white mark: the lit door disappears there.
- The mark is flat: no shadows, gradients or glows.
- Over photos, give it a solid backing.
- The wordmark is always Funnel Display.

## Colour

Monochrome with one accent. Most surfaces are ink, graphite or paper. **Iride** is for action and emphasis: buttons, links, the lit door, one highlight. A surface that is mostly Iride is the dither plate and nothing else.

| Name | HEX | RGB | Role |
| --- | --- | --- | --- |
| Void | `#000000` | 0 0 0 | The page behind plates |
| Ink | `#0A0A0B` | 10 10 11 | Dark background; text on paper |
| Graphite | `#18181B` | 24 24 27 | Dark plates, raised surfaces |
| Graphite 2 | `#212126` | 33 33 38 | A step above graphite |
| Steel | `#A1A1AA` | 161 161 170 | Secondary text, on dark only |
| Dim | `#84848D` | 132 132 141 | Tertiary text on dark |
| Paper | `#F4F4F2` | 244 244 242 | Light background; text on ink |
| **Iride** | `#5B4CFF` | 91 76 255 | The accent |
| Iride hover | `#4F41F5` | 79 65 245 | Iride buttons on hover |
| Iride light | `#A59CFF` | 165 156 255 | Iride for text and small details on dark |

**Dither tones**, darkest first: Iride deep `#3A2DD6`, Iride `#5B4CFF`, Iride mid `#7C6FFF`, Iride light `#A59CFF`.

**Transparency conventions**

- Text on paper is ink at 75% (body), 70% (ledes) or 60% (notes, captions). Steel is for dark surfaces only.
- Hairlines: white 8% on dark (16% when stronger), ink 10% on paper (20% when stronger), white 20% on Iride, white 10% around floating bars.
- Hover fill: white 6% on dark; Iride 15% behind Iride-light text.

**Contrast (WCAG)**

| Pair | Ratio | Use |
| --- | --- | --- |
| Paper on ink | 17.97 | Any text |
| White on Iride deep | 8.31 | Any text |
| Iride light on ink | 8.29 | Any text (7.42 on graphite) |
| Steel on ink | 7.72 | Any text (6.91 on graphite) |
| White on Iride | 5.35 | Any text |
| Dim on ink | 5.34 | Any text |
| Iride on paper | 4.86 | Links, labels, large text |
| Iride on ink | 3.70 | Fills and large shapes only; use Iride light for text |
| Steel on paper | 2.33 | Never |

## Typography

All three families are free and open source (SIL Open Font License, see `assets/fonts/`), so they can go in documents, slides and print without a licence fee. They’re also on Google Fonts.

- **Funnel Display:** headlines, the wordmark, navigation labels. Weight 500 (600 at most), tight tracking (−3% to −4%).
- **Funnel Sans:** everything else. 400 for text, 500 for buttons and labels.
- **Martian Mono:** annotations and figures only: labels on drawings, project details, invoice and quote figures, the time. Narrowed to width 87.5, set small, in sentence case. Under about a tenth of any surface and never for sentences. Its square build echoes the plates and the dither cells against Funnel’s soft curves, which only works while it stays small and narrow.

### Scale (screens)

| Style | Family | Size | Leading | Tracking | Weight |
| --- | --- | --- | --- | --- | --- |
| Hero | Display | `clamp(2.6rem, min(6vw, 11svh), 5.5rem)` | 0.95 | −0.04em | 500 |
| Plate heading | Display | `clamp(2.75rem, 8vw, 6.75rem)` | 0.92 | −0.04em | 500 |
| Section | Display | `clamp(2.25rem, 5vw, 4rem)` | 1 | −0.035em | 500 |
| Title | Display | `clamp(2rem, 3.6vw, 3.25rem)` | 1.02 | −0.035em | 500 |
| Subtitle | Display | `clamp(1.75rem, 2.8vw, 2.5rem)` | 1.05 | −0.03em | 500 |
| Lede | Sans | 1.125rem | 1.625 | 0 | 400 |
| Body | Sans | 1.0625rem | 1.6 | 0 | 400 |
| Small | Sans | 0.95rem | 1.5 | 0 | 400 |
| Label, nav | Display | 0.95rem | 1 | 0 | 500 |
| Button | Sans | 1.0625rem | 1 | 0 | 500 |
| Note | Mono, width 87.5 | 0.8125rem | 1.5 | −0.01em | 400 |

Line lengths: ledes 42ch, body 46ch, wide text 52ch, headlines about 14ch.

### Setting

- Headlines balance their lines; paragraphs avoid orphans.
- Sentence case everywhere. Navigation labels are lowercase.
- Typographic apostrophes and quotes in copy (’ “ ”) and a real ellipsis (…). Straight quotes only in code.
- One weight step for emphasis (400 → 500). No italics, no underlines except links.

## Pattern: the Iride dither

Ordered (Bayer) dithering in Iride, made of square cells: the brand’s texture.

### Live field (screens)

`web/dither.js` (or the React `DitherField`): flowing waves quantised to the four dither tones with an 8×8 Bayer matrix. The pointer clears a dark patch; a click sends out a ring.

- At most one dither plate per page, usually the closing contact plate. A flat Iride background under it is the fallback.
- With text on the left, only the two darkest tones sit under it (white clears 5:1 on both) and the light tones stay right. Narrow screens stay calm all over.
- Cells are 4 CSS px. Shapes are measured in a fixed 800 px unit, so a bigger plate shows more field, never a zoomed one.
- It fades up over 1.2 s, pauses off screen and in background tabs, and shows one still frame with reduced motion.

### Still ramps (print, slides, social)

`assets/pattern/`: Bayer 4×4 ramps on ink and on paper, plus the matrix as JSON.

- Always a ramp fading in from one edge. The dense end stops at 12 of 16 cells, so it never becomes a flat fill.
- Iride on ink, or Iride on paper. Never more than a third of a surface.
- Body text stays off the dense end; large headlines can cross it.
- Cells are whole pixels and divide the surface’s height exactly, so no row is cut: 8 px for print and slides, 12, 18 and 20 px on the LinkedIn banner, Open Graph image and X banner. No blur, no rotation.

## Shape and space

Content sits on **plates**: rounded surfaces of graphite, paper or Iride, like the plates of the mark, on a void-black page, one gutter apart.

### Radii

Corners are always rounded; bigger containers get bigger radii.

| Token | Radius | Use |
| --- | --- | --- |
| sm | 8 px | Small controls |
| md | 14 px | Nav items, inputs, small cards (12 px inside a vertical bar) |
| lg | 22 px | Cards, screenshots, browser frames |
| floating | 24 px | Floating bars (20 px when vertical) |
| xl | 32 px | Plates |
| pill | full | Buttons, tags, chips |

### Space

- **Gutter:** 8 px, 12 px from 768 px wide. Between plates and around the page.
- **Plate padding:** 24 px across and 56 px down; 48 px and 80 px from 640 px wide.
- **Section rhythm inside a plate:** heading to content 40–56 px; between items 48–64 px.
- **Touch targets:** at least 44 px.

## Components

All in `web/components.css` as `.ac-*` classes.

- **Primary button:** Iride pill, 48 px tall, 24 px padding, Funnel Sans 500, white text; hover `#4F41F5`. One per view. On an Iride plate it flips to paper with ink text.
- **Navigation:** a floating bar (ink 75% over a 24 px blur, 1 px white-10% border, radius 24). Items are Funnel Display 500 labels in 14 px-radius tabs: steel at rest, paper with a white-6% fill on hover, paper tab with ink text when current. The call to action is the one Iride-light item, an Iride tab when current.
- **Links:** an underline drawn from the left on hover, leaving to the right; an arrow after the label nudges forward. Wrapping titles use a background underline that follows every line.
- **Cards:** a whole card is one link. Image in a 22 px frame with a hairline ring and a mono caption bar; hovering anywhere eases the image to 1.03 and underlines the title.
- **Status tags:** a 6 px dot and a mono note. Iride dot for live, a faint dot for coming soon.
- **Pill on dither:** ink 20% behind white text, so it reads on any tone.
- **Focus ring:** 2 px, 3 px off. Iride light on dark, Iride on paper, white on Iride.

## Motion

Short, decelerating, once. Things arrive fast and settle softly, then the page is still. One orchestrated entrance per page; the only loop is the ambient dither.

### Curves

- **Ease out** `cubic-bezier(0.23, 1, 0.32, 1)`: everything that enters or responds.
- **Ease in-out** `cubic-bezier(0.77, 0, 0.175, 1)`: things already on screen moving somewhere else.
- Plain `ease` for colour and opacity changes.

### Timings

| Moment | Duration | Detail |
| --- | --- | --- |
| Press | 140 ms | Scale 0.97 |
| Colour change | 160 ms | Plain ease |
| Nudge, icon swap | 220 ms | Arrow +0.15em; icons swap with scale 0.6 and 2 px blur |
| Slide marker | 240 ms | Tabs, language switch |
| Link underline | 280 ms | scaleX from the left, out to the right |
| Card title underline | 380 ms | Background size, follows wrapped lines |
| Rise | 420 ms | 10 px up and fade in; 45 ms between items |
| Headline words | 560 ms | Slide up from a mask (108% → 0); 80 ms, then 28 ms per word |
| Mark plates | 560 ms | Pediment drops 28 px at 120 ms, bar slides 32 px at 200 ms, base rises 28 px at 280 ms |
| Door lights | 380 ms | scaleY 0.6 → 1 from the sill, at 560 ms |
| Card image | 700 ms | Scale 1.03 |
| Plate recedes | scroll 0 → 90svh | Scale 0.94, opacity 0.3, scroll-driven |
| Step highlight | 200–300 ms | Plate fill, heading colour |

### Pointer

- **Parallax (the mark):** a spring toward the pointer (stiffness 0.09, damping 0.7 per frame). Plates move by depth: pediment 1, bar 0.6, base and door 0.25, up to 12 × 9 mark units at depth 1. Fine pointers only.
- **Easing toward the pointer:** exponential with a 120 ms time constant, measured in time, not frames.
- **Dither:** fades up over 1.2 s on a square-root curve; click rings last 1.4 s, up to four at once.

### Reduced motion

Entrances become a 240 ms fade. Hover movements and underlines become instant. No parallax; the dither shows one still frame. Hover effects run only with a mouse or trackpad (`hover: hover` and `pointer: fine`); keyboard focus shows the same cue as hover.

## Voice

One person, talking plainly.

- **First person singular, to “you”.** One developer from start to finish is the point: always “I”, never “we”.
- **Concrete over clever.** Say what gets done and for whom: “websites and web apps for shops, studios and startups”, not “digital experiences”.
- **Exact promises.** “I reply within one working day.” No hype words, no “ASAP”.
- **Short sentences.** One idea each. Plain words.
- **Calm errors.** Say what happened and what to do: “That didn’t work, try again.”
- **Italian and English are each written natively**, with the same meaning, rather than translated word for word.

| Write | Instead of |
| --- | --- |
| I design, build and launch websites and web apps. | We craft cutting-edge digital solutions. |
| Send me a couple of lines about what you need, even if it’s just an idea. | Fill out our form to get started on your journey! |
| Booking, a shop or a CMS only when you actually need one. | Fully featured, scalable, enterprise-grade platform. |

## Icons and social

- **App icons and favicons** (`assets/icons/`): paper mark with the lit door on an ink tile; `favicon-mono.svg` is a transparent ink version for light-only contexts. `head-snippet.html` has the tags; theme colour `#0A0A0B`.
- **Avatars** (`assets/social/`): ink or paper with the lit door; Iride with the white mark.
- **Banners and Open Graph:** X 1500×500, LinkedIn 1584×396, OG 1200×630. Each carries the dither ramp on its left third, where profile pictures overlap.

## Print

- Iride sits outside the CMYK gamut. The closest is roughly C78 M70 Y0 K0; Pantone 2726 C or 2736 C are the nearest spot colours. Proof before printing.
- One-colour work uses pure black (`#000000`) files from `assets/logo/variants/`, door empty.
- Minimum mark 8 mm; horizontal lockup 30 mm. Still dither cells 8 px at the artwork’s pixel size, never resampled.

## Concepts

`assets/concepts/concepts.png` shows Facciata beside the alternatives explored with it: **Insegna** (a projecting shop sign), **Soglia** (a shopfront with a lit doorway) and **Retino** (the 2×2 seed of the Bayer matrix). They share the palette and radii. They are not part of the system.
