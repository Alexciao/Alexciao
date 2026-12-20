# Alex Corazza brand guidelines

The rules, with every number. `index.html` shows the same things visually. Values in code live in `tokens/`.

Contents: [Identity](#identity) · [Mark](#mark) · [Colour](#colour) · [Themes](#themes) · [Typography](#typography) · [Pattern: the Iride dither](#pattern-the-iride-dither) · [Shape, space, elevation](#shape-space-elevation) · [Components](#components) · [Motion](#motion) · [Voice](#voice) · [Icons and social](#icons-and-social) · [Print](#print)

## Identity

| | |
| --- | --- |
| Name | Alex Corazza |
| Role | Independent web developer in Italy · Sviluppatore web indipendente in Italia |
| Tagline | One developer, first sketch to launch · Un solo sviluppatore, dalla prima bozza al lancio |
| Promise | You always talk to the person writing the code |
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
- All three plates share one colour. The one exception shows a single step: that plate Iride, the other two a neutral tint (white 15% on dark, ink 12% on light).
- On Iride, use the white mark: the lit door disappears there.
- The mark is flat: no shadows, gradients or glows.
- Over photos, give it a solid backing.
- The wordmark is always Funnel Display.

## Colour

Monochrome with one accent. Most surfaces are ink, graphite, paper or white.

**Iride is rationed: one highlight per view.** On any surface that isn’t the dither, Iride appears only as the one primary button, links, the lit door, and at most one emphasised element (a key figure, the active step, a status dot). A surface that is mostly Iride is the dither plate and nothing else.

| Name | HEX | RGB | Role |
| --- | --- | --- | --- |
| Void | `#000000` | 0 0 0 | The page behind plates (dark theme) |
| Ink | `#0A0A0B` | 10 10 11 | Dark background; text on light |
| Graphite | `#18181B` | 24 24 27 | Dark plates, raised surfaces |
| Graphite 2 | `#212126` | 33 33 38 | Overlays and a step above graphite |
| Steel | `#A1A1AA` | 161 161 170 | Secondary text, on dark only |
| Dim | `#84848D` | 132 132 141 | Tertiary text on dark |
| Paper | `#F4F4F2` | 244 244 242 | Light background, the light theme’s page |
| White | `#FFFFFF` | 255 255 255 | The light theme’s plates; text on Iride |
| **Iride** | `#5B4CFF` | 91 76 255 | The accent |
| Iride hover | `#4F41F5` | 79 65 245 | Iride buttons on hover |
| Iride light | `#A59CFF` | 165 156 255 | Iride for text and small details on dark |

**Dither tones**, darkest first: Iride deep `#3A2DD6`, Iride `#5B4CFF`, Iride mid `#7C6FFF`, Iride light `#A59CFF`.

**Transparency conventions**

- Text on light surfaces is ink at 75% (body), 70% (ledes) or 60% (notes, captions). Steel is for dark surfaces only.
- Hairlines: white 8% on dark (16% when stronger), ink 10% on light (20% when stronger), white 20% on Iride.
- Hover fill: white 6% on dark, ink 6% on light; Iride 15% behind Iride-light text.

**Contrast (WCAG)**

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink on white | 19.79 | Any text |
| Paper on ink | 17.97 | Any text |
| White on Iride deep | 8.31 | Any text |
| Iride light on ink | 8.29 | Any text (7.42 on graphite) |
| Steel on ink | 7.72 | Any text (6.91 on graphite, 6.25 on graphite 2) |
| White on Iride | 5.35 | Any text |
| Iride on white | 5.35 | Links, labels, large text |
| Dim on ink | 5.34 | Any text |
| Ink 60% on white / paper | 5.25 / 5.07 | Notes and captions |
| Iride on paper | 4.86 | Links, labels, large text |
| Iride on ink | 3.70 | Fills and large shapes only; use Iride light for text |
| Steel on paper or white | 2.33 | Never |

## Themes

Two themes share every token. In code, the light theme is `.ac-theme-light` on the page; each surface sets its own text, line and accent colours, so components work on any surface.

| | Dark (default) | Light |
| --- | --- | --- |
| Page | Void `#000000` | Paper `#F4F4F2` |
| Plates | Graphite | White |
| Accent plates | Paper, Iride | Graphite, Iride |
| Text | Paper; steel for secondary | Ink; ink 70% and 60% for secondary |
| Iride text | Iride light | Iride |
| Floating bar | Ink 75% over a blur | White 75% over a blur |
| Overlays | Graphite 2 | White |

- Websites and decks are dark by default. Documents are light.
- Products may offer either theme, or follow the system setting.
- The dither plate is Iride in both themes.

## Typography

All three families are free and open source (SIL Open Font License, see `assets/fonts/`), so they can go in documents, slides and print without a licence fee. They’re also on Google Fonts.

- **Funnel Display:** headlines, the wordmark, navigation labels. Weight 500 (600 at most), tight tracking (−3% to −4%).
- **Funnel Sans:** everything else. 400 for text, 500 for buttons and labels.
- **Martian Mono:** annotations and figures only: labels on drawings, project details, invoice and quote figures, the time. Narrowed to width 87.5, set small, in sentence case. Under about a tenth of any surface and never for sentences. Its square build echoes the plates and the dither cells against Funnel’s soft curves, which only works while it stays small and narrow. Where a tool can’t narrow it (Google Docs and Slides), use the regular width one size smaller.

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

- **Headlines never end with a full stop**, sentences or not. Body text punctuates normally.
- **Sentence case** everywhere, never Title Case. Navigation labels are lowercase.
- **Emphasis** is one weight step (400 → 500). No italics.
- **No emoji**, in any medium.
- **Exclamation marks** sparingly, for genuine warmth in body copy (“Thanks!”), never in headlines or UI labels.
- Typographic apostrophes and quotes (’ “ ”) and a real ellipsis (…). Straight quotes only in code. Underlines only on links.
- Headlines balance their lines; paragraphs avoid orphans.

## Pattern: the Iride dither

Ordered (Bayer) dithering in Iride, made of square cells: the brand’s texture. Two patterns:

| | Field | Ramp |
| --- | --- | --- |
| Look | Flowing waves in four Iride tones, 8×8 Bayer | One colour on ink or paper, 4×4 Bayer, fading from one edge |
| Live (screens) | `web/dither.js`, with pointer and clicks | |
| Stills | Full-bleed frozen frames: closing slides, posters, backgrounds | Edge ramps: slides, banners, print |

Everything to reproduce them on any platform is in `dither/`: the shader (`field.glsl`), its specification (`SPEC.md`), a Shadertoy version, and a renderer for PNG, SVG and video frames with no GPU (`node dither/render.mjs --help`). Pre-rendered field stills for common sizes are in `assets/pattern/field/`; ready edge ramps for a slide (`ramp-slide-1920x1080.png`) and a story (`ramp-story-1080x1920.png`) are in `assets/pattern/`.

### Field

- **Live:** at most one dither plate per page or screen, usually the closing contact plate. A flat Iride background under it is the fallback.
- **Stills:** full-bleed on one surface per piece (the closing slide, a poster, a launch post). Render at the exact size; never stretch or blur.
- With text on the left, only the two darkest tones sit under it (white clears 5:1 on both) and the light tones stay right. Without text, all four tones appear everywhere.
- Cells: 4 CSS px live; on stills, the short side ÷ 256 (4 px at 1080), dividing the size exactly. Shapes keep their size: a bigger surface shows more field, never a zoomed one.
- Text on it is white; buttons on it are paper pills.
- Live, it fades up over 1.2 s, pauses off screen and in background tabs, and shows one still frame with reduced motion.

### Ramp

- Always fading in from one edge, covering at most a third of the surface. The dense end stops at 12 of 16 cells, so it never becomes a flat fill.
- Iride on ink, or Iride on paper.
- Body text stays off the dense end; large headlines can cross it.
- Cells are whole pixels and divide the surface’s height exactly, so no row is cut: 8 px for print and slides, 12, 18 and 20 px on the LinkedIn banner, Open Graph image and X banner. No blur, no rotation.

## Shape, space, elevation

Content sits on **plates**: rounded surfaces on the page, one gutter apart, like the plates of the mark.

### Radii

Four steps and the pill, nothing in between. Bigger containers get bigger radii.

| Token | Radius | Use |
| --- | --- | --- |
| sm | 8 px | Small controls; items inside a 14 px container |
| md | 14 px | Nav items, inputs, menu items, small cards |
| lg | 22 px | Cards, images, floating bars, menus, dialogs |
| xl | 32 px | Plates |
| pill | full | Buttons, tags, chips |

**Nested corners are concentric:** inner radius = outer radius − the padding between them. Choose the padding so both land on the scale: a 22 px bar with 8 px padding holds 14 px items; a 32 px plate with 10 px padding holds a 22 px card; a 14 px container with 6 px padding holds 8 px items.

**Every corner is a squircle:** plates, cards, controls, pills, images and the app icon. A squircle eases into the edge instead of meeting it at a kink. The radii above are the size a corner *looks*, so the scale and the concentric rule stay as they are:

- **CSS:** `corner-shape: squircle` with the radius at 1.5× the step (a squircle hugs its corner tighter than a circle of the same radius). `tokens/tokens.css` and `web/components.css` do both whenever the browser supports it; other browsers keep round corners at the step.
- **Figma:** the step, with corner smoothing at 60%.
- **SVG and images:** draw the corner as a superellipse (exponent 4) spanning 1.5× the step, as in `assets/icons/favicon.svg`.
- **Slides, Docs, PowerPoint, Keynote, Word:** no squircles there, so round corners at the step.
- **True circles stay circles:** avatar crops, dots and round icons use `corner-shape: round`.

### Space

- **Gutter:** 8 px, 12 px from 768 px wide. Between plates and around the page.
- **Plate padding:** 24 px across and 56 px down; 48 px and 80 px from 640 px wide.
- **Section rhythm inside a plate:** heading to content 40–56 px; between items 48–64 px.
- **Touch targets:** at least 44 px.

### Elevation

- Plates, cards and bars are flat. Depth comes from colour steps (void → ink → graphite → graphite 2 on dark; paper → white on light) and the blur behind floating bars.
- **Overlays** (menus, dialogs, popovers, toasts) get one soft shadow and a hairline ring: `0 16px 40px −12px` black 60% on dark, ink 18% on light.

## Components

All in `web/components.css` as `.ac-*` classes.

- **Primary button:** Iride pill, 48 px tall, 24 px padding, Funnel Sans 500, white text; hover `#4F41F5`. One per view. On Iride: a paper pill with ink text (white on hover).
- **Navigation:** a floating bar, radius 22 with 8 px padding (translucent ink or white over a 24 px blur, hairline border). Items are Funnel Display 500 labels in 14 px tabs, 40 px tall: muted at rest, a 6% fill on hover, an inverted tab when current. The call to action is the one accent item, an Iride tab when current.
- **Overlay:** radius 22, 8 px padding, 14 px items, the overlay shadow. Opens in 220 ms from 4 px above and 98% scale.
- **Links:** an underline drawn from the left on hover, leaving to the right; an arrow after the label nudges forward. Wrapping titles use a background underline that follows every line.
- **Cards:** a whole card is one link. Image in a 22 px frame with a hairline ring and a mono caption bar; hovering anywhere eases the image to 1.03 and underlines the title.
- **Status tags:** a 6 px dot and a mono note. Iride dot for live, a faint dot for coming soon.
- **Pill on dither:** ink 20% behind white text, so it reads on any tone.
- **Focus ring:** 2 px, 3 px off. Iride light on dark, Iride on light, white on Iride.

## Motion

Short, decelerating, once. Things arrive fast and settle softly, then the page is still. One orchestrated entrance per page; the only loop is the ambient dither.

### Curves

- **Ease out** `cubic-bezier(0.23, 1, 0.32, 1)`: everything that enters or responds.
- **Ease in-out** `cubic-bezier(0.77, 0, 0.175, 1)`: things already on screen moving somewhere else (carousels, sheets, reordering).
- Plain `ease` for colour and opacity changes.

### Timings

| Moment | Duration | Detail |
| --- | --- | --- |
| Press | 140 ms | Scale 0.97 |
| Colour change | 160 ms | Plain ease |
| Nudge, icon swap, overlay | 220 ms | Arrow +0.15em; icons swap with scale 0.6 and 2 px blur; overlays from −4 px and 98% |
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

Plain, concrete, exact.

### Who speaks

- **Personal and client material** (the website, proposals, quotes, social): first person singular, to “you”. One developer from start to finish is the point.
- **Products:** impersonal by default, with the product as the subject (“Tavo logs a meal in one tap”), which reads more professional. A product may use “I” or “we” when its project calls for it; pick one per product and keep it.

### Addressing the reader

- **English:** “you”.
- **Italian:** “tu” online (website, social, product UI, messages); “Lei” in formal documents to businesses (quotes, contracts, invoices, formal proposals).

### How it sounds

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
| Let’s talk about your project | Let’s Talk About Your Project! |

## Icons and social

- **App icons and favicons** (`assets/icons/`): paper mark with the lit door on an ink tile; `favicon-mono.svg` is a transparent ink version for light-only contexts. `head-snippet.html` has the tags; theme colour `#0A0A0B`.
- **Avatars** (`assets/social/`): ink or paper with the lit door; Iride with the white mark.
- **Banners and Open Graph:** X 1500×500, LinkedIn 1584×396, OG 1200×630. Each carries the dither ramp on its left third, where profile pictures overlap.

## Print

- Iride sits outside the CMYK gamut. The closest is roughly C78 M70 Y0 K0; Pantone 2726 C or 2736 C are the nearest spot colours. Proof before printing. The four-tone field prints as a CMYK image; proof it too.
- One-colour work uses pure black (`#000000`) files from `assets/logo/variants/`, door empty.
- Minimum mark 8 mm; horizontal lockup 30 mm. Dither cells at the artwork’s native pixel size, never resampled.
