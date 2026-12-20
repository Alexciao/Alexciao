# Slides

For decks in PowerPoint, Keynote, Google Slides or HTML. Sizes are for a 1920×1080 canvas; scale proportionally for others. Decks are dark by default.

## Tool setup

- **PowerPoint:** install the three fonts from `assets/fonts/`, then File → Options → Save → “Embed fonts in the file” (all characters). Martian Mono’s width axis isn’t available: use the regular width one size smaller.
- **Keynote:** install the fonts. Keynote can’t embed them, so share as PDF, or tell the recipient the fonts are needed.
- **Google Slides:** Font → More fonts → add Funnel Display, Funnel Sans and Martian Mono. Martian Mono at regular width, one size smaller.
- **HTML:** the kit’s `tokens/fonts.css`, `tokens/tokens.css` and `web/components.css`; the closing slide may run the live field (`web/dither.js`).

If a tool can’t use the fonts, say so in your reply rather than substituting a different typeface.

## Grid

- Margins 96 px on every side. Content left-aligned to the left margin; nothing centred except a mark standing alone.
- Footer line at 48 px from the bottom: “Alex Corazza” and the slide number in Martian Mono 20 px, steel on dark, ink 60% on light.
- One idea per slide. A headline plus at most about 30 words, or one image, or one chart.

## Type

| Role | Style |
| --- | --- |
| Cover headline | Funnel Display 500, 120 px, leading 0.95, tracking −0.04em, about 14 characters per line |
| Slide title | Funnel Display 500, 72–88 px, leading 1, tracking −0.035em |
| Big statement | Funnel Display 500, 96–112 px, leading 0.95, tracking −0.04em |
| Body | Funnel Sans 400, 32–36 px, leading 1.45, about 46 characters per line |
| Label, caption, figure | Martian Mono width 87.5, 20–24 px |

No full stop at the end of any title or statement.

## Slide types

- **Cover:** graphite. The lit-reversed mark large on the right, bleeding off the edge (about 70% of the slide height). Headline bottom-left, a one-line Funnel Sans lede in steel under it.
- **Section divider:** ink, with the edge ramp on the left third (`assets/pattern/ramp-slide-1920x1080.png`). Section title in Funnel Display on the right two thirds, its number in mono above.
- **Content:** graphite for most slides; paper or white for dense content (tables, long lists, screenshots). Title top-left, content below with 56 px between.
- **Image:** the image in a 22 px-radius frame, or full-bleed with the title on a solid plate beside it.
- **Step / process:** the step mark (three plates, the current one Iride, the others white at 15% on dark) beside the step name, for design, build, launch.
- **Closing:** the full-bleed field (`assets/pattern/field/field-1920x1080.png`, text side on the left) with white text: “Let’s talk” or the deck’s call to action as a big statement, then email and website in Funnel Sans, and the white mark. A button here is a paper pill with ink text. The only Iride slide in the deck.

## Charts and tables

- Data in steel (dark) or ink 60% (light); the one series or bar that matters in Iride (Iride light on dark). No other colours.
- Axis labels and figures in Martian Mono; titles in Funnel Display.
- Tables: hairlines only (white 8% on dark, ink 10% on light), numbers right-aligned in mono, no fills.

## Checks

- [ ] One Iride slide (the closing field); elsewhere Iride is one highlight per slide.
- [ ] Every slide has the mono footer except the cover and closing.
- [ ] Body text never sits on the dense end of a ramp.
- [ ] No title ends with a full stop.
- [ ] Fonts embedded or installed, or the gap reported.
