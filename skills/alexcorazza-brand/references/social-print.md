# Social and print

For posts, stories, banners, avatars, thumbnails, stickers, business cards, merch.

## Ready-made files

Start from `assets/social/` when the format exists: avatars (ink, paper, Iride), X banner 1500×500, LinkedIn banner 1584×396, Open Graph 1200×630. Open the SVG and change only the text.

## Posts and stories

| Format | Size |
| --- | --- |
| Square post | 1080×1080 |
| Portrait post | 1080×1350 |
| Story, reel cover | 1080×1920 (keep text 250 px clear of the top and bottom) |

- Background graphite or ink; paper for screenshots and light content; Iride only for a contact or launch post, with the white mark.
- Margins 80 px. Headline in Funnel Display 500, 88–120 px, tracking −0.04em, leading 0.95, bottom-left.
- The mark small in a corner (64–96 px) with its clear space, or large and bleeding off one edge as the only image.
- Dither: a still ramp from one edge, at most a third of the canvas, cells a whole number of pixels that divides the height (e.g. 12 px at 1080, 20 px at 1920).
- A mono label (date, project, “New”) at 24–28 px.
- Screenshots in a 22 px-radius browser frame with a mono caption bar.
- Carousels: the same layout on every slide, the slide count in mono.

## Print

- Iride is outside CMYK: use about C78 M70 Y0 K0, or Pantone 2726 C / 2736 C, and proof before printing.
- One-colour pieces (stamps, embroidery, engraving): `assets/logo/variants/*-black.svg`, door empty.
- Minimum mark 8 mm, horizontal lockup 30 mm.
- Still dither: 8 px cells at the artwork’s native resolution, never resampled or blurred.
- **Business card (85×55 mm):** front ink with the lit-reversed mark; back paper with name in Funnel Display, role in Funnel Sans, email and website in mono. 5 mm margins, 3 mm bleed.
- **Stickers:** the app icon (`assets/icons/symbol-app-icon.svg`) or the lit mark on a paper die-cut with a 2 mm border.

## Checks

- [ ] Text clear of platform overlays (profile picture on banners: the left third; story UI: top and bottom).
- [ ] The dither ramp is on one edge and at most a third of the canvas.
- [ ] Print files have bleed, a CMYK or spot plan for Iride, and are above minimum sizes.
