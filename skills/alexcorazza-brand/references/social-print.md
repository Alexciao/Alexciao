# Social and print

For posts, stories, banners, avatars, thumbnails, stickers, business cards, merch.

## Ready-made files

Start from `assets/social/` when the format exists: avatars (ink, paper, Iride), X banner 1500×500, LinkedIn banner 1584×396, Open Graph 1200×630. Open the SVG and change only the text. Full-bleed field backgrounds for common sizes are in `assets/pattern/field/`; render any other size with `node dither/render.mjs field --width W --height H --out file.png`.

## Posts and stories

| Format | Size | Field file |
| --- | --- | --- |
| Square post | 1080×1080 | `field-1080x1080.png` |
| Portrait post | 1080×1350 | `field-1080x1350.png` |
| Story, reel cover | 1080×1920 (keep text 250 px clear of the top and bottom) | `field-1080x1920.png`; top ramp `../ramp-story-1080x1920.png` |

- Background graphite or ink; paper or white for screenshots and light content.
- The full-bleed field only for a contact, launch or announcement post, with white text and the white mark.
- Margins 80 px. Headline in Funnel Display 500, 88–120 px, tracking −0.04em, leading 0.95, bottom-left, no full stop.
- The mark small in a corner (64–96 px) with its clear space, or large and bleeding off one edge as the only image.
- An edge ramp, when used, sits on one edge and covers at most a third of the canvas, its cells a whole number of pixels that divides the height (e.g. 12 px at 1080, 20 px at 1920).
- A mono label (date, project, “New”) at 24–28 px.
- Screenshots in a 22 px-radius frame with a mono caption bar.
- Carousels: the same layout on every slide, the slide count in mono.
- Captions follow the voice: no emoji, no hashtag walls, exclamation marks sparingly.

## Print

- Iride is outside CMYK: use about C78 M70 Y0 K0, or Pantone 2726 C / 2736 C, and proof before printing. The four-tone field prints as a CMYK image; proof it too.
- One-colour pieces (stamps, embroidery, engraving): `assets/logo/variants/*-black.svg`, door empty.
- Minimum mark 8 mm, horizontal lockup 30 mm.
- Dither at the artwork’s native resolution (ramps with 8 px cells), never resampled or blurred.
- **Business card (85×55 mm):** front ink with the lit-reversed mark; back white with name in Funnel Display, role in Funnel Sans, email and website in mono. 5 mm margins, 3 mm bleed.
- **Stickers:** the app icon (`assets/icons/symbol-app-icon.svg`) or the lit mark on a white die-cut with a 2 mm border.

## Checks

- [ ] Text clear of platform overlays (profile picture on banners: the left third; story UI: top and bottom).
- [ ] Any dither is one edge ramp (at most a third) or one full-bleed field, at the exact size.
- [ ] No emoji, no full stops on headlines.
- [ ] Print files have bleed, a CMYK or spot plan for Iride, and are above minimum sizes.
