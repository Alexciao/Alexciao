# Web

For pages, app UI, HTML artifacts and email templates. Use the kit’s code rather than re-creating it.

## Building blocks

- **Plain HTML:** link `tokens/fonts.css`, `tokens/tokens.css` and `web/components.css` (copy or inline them when the page must stand alone). Use the `.ac-*` classes; `README.md` has a starter page.
- **Tailwind v4:** import `tokens/tailwind.css` for `bg-graphite`, `text-iride-light`, `font-display`, `text-section`, `rounded-plate`, `ease-out`, and `web/components.css` for the classes and animations.
- **React:** `web/react/` has `Mark`, `AssemblingMark`, `StepMark`, `DitherField` and `Words`; they need `components.css` and nothing else.
- **Next.js fonts:** `next/font/google` with `Funnel_Display`, `Funnel_Sans` and `Martian_Mono` (`axes: ["wdth"]`), pointed at the `--font-*` theme variables.
- `components.css` sits in cascade layers, so unlayered page CSS overrides it. Scope element rules so they leave `.ac-*` elements alone.

## Layout

- The page is void black with one gutter (8 px, 12 px from 768 px) around and between plates.
- Plates: radius 32, padding 24/56 px (48/80 from 640 px). Graphite for the hero and dark sections, paper for content-heavy sections (work, articles, tables), Iride with the live dither for the closing contact plate.
- Section pattern: a Funnel Display title (`.ac-section`) beside or above a lede (`.ac-lede`, 42ch), then content 40–56 px below.
- One primary button per view (`.ac-button`). Navigation as a floating bar (`.ac-floating` with `.ac-nav-item`); the contact link is the one accent item.
- The mark in the header: `Mark` with `small` under 32 px.
- Text measure: ledes 42ch, body 46ch.

## Motion

- One entrance per page: the headline’s words slide up (`.ac-word`, or `Words` in React), then lede and actions rise in (`.ac-rise` with `--i` 0, 1, 2…). On a hero with the mark, the mark assembles (`AssemblingMark`, or the `.ac-plate-*` and `.ac-door-on` classes).
- Hovers: link underline (`.ac-link-row` + `.ac-link-line`), card image and title (`.ac-card`), press (`.ac-pressable`). Only with a fine pointer; keyboard focus shows the same cue.
- Everything has a reduced-motion fallback in `components.css`; keep it when adding motion.

## Dither

- `createDitherField(canvas, options)` from `web/dither.js`, or `<DitherField />` inside an `.ac-dither-host`.
- `textSide: true` (default) when text sits on the left; `false` for a field with no text over it. `fadeBottom` quiets a band for a footer (0 to turn off).
- The host keeps a flat Iride background as the fallback.

## Email templates

No web fonts or WebGL in most clients: Funnel Sans with a `system-ui, sans-serif` fallback, images for the mark (PNG from `assets/logo/variants/`), a still dither ramp as an image, table layout, the same colours and radii.

## Checks

- [ ] Fonts load (no fallback visible), no horizontal scroll at 390 px wide.
- [ ] One dither plate at most; one primary button per view.
- [ ] Focus rings visible: Iride light on dark, Iride on paper, white on Iride.
- [ ] Reduced motion leaves the page fully usable.
