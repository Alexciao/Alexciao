# Web

For pages, app UI, HTML artifacts and email templates. Use the kit’s code rather than re-creating it.

## Building blocks

- **Plain HTML:** link `tokens/fonts.css`, `tokens/tokens.css` and `web/components.css` (copy or inline them when the page must stand alone). Use the `.ac-*` classes; `BRAND.md` has a starter page.
- **Tailwind v4:** import `tokens/tailwind.css` for `bg-graphite`, `text-iride-light`, `font-display`, `text-section`, `rounded-plate`, `shadow-overlay`, `ease-out`, and `web/components.css` for the classes and animations.
- **React:** `web/react/` has `Mark`, `AssemblingMark`, `StepMark`, `DitherField` and `Words`; they need `components.css` and nothing else.
- **Next.js fonts:** `next/font/google` with `Funnel_Display`, `Funnel_Sans` and `Martian_Mono` (`axes: ["wdth"]`), pointed at the `--font-*` theme variables.
- `components.css` sits in cascade layers, so unlayered page CSS overrides it. Scope element rules so they leave `.ac-*` elements alone.

## Themes and surfaces

- Dark by default: void page, graphite plates. Light theme: `.ac-theme-light` on `<html>`: paper page, white plates.
- Surfaces: `.ac-plate` plus `.ac-on-graphite`, `.ac-on-paper`, `.ac-on-white` or `.ac-on-iride`. Each sets its own text, muted, hairline, accent and focus colours (`--ac-fg`, `--ac-fg-muted`, `--ac-hairline`, `--ac-accent-text`, `--ac-focus`); read those in custom CSS instead of hard-coding colours.

## Layout

- The page has one gutter (8 px, 12 px from 768 px) around and between plates.
- Plates: radius 32, padding 24/56 px (48/80 from 640 px). The hero and dark sections on graphite; content-heavy sections (work, articles, tables) on paper or white; the closing contact plate on Iride with the live dither.
- Section pattern: a Funnel Display title (`.ac-section`) beside or above a lede (`.ac-lede`, 42ch), then content 40–56 px below. No full stops on headlines.
- One primary button per view (`.ac-button`). Navigation as a floating bar (`.ac-floating`, radius 22, 8 px padding) with `.ac-nav-item` tabs (radius 14); the contact link is the one accent item.
- Menus, dialogs and toasts: `.ac-overlay` with `.ac-overlay-item`, opening with `.ac-overlay-enter`. The only shadowed surfaces.
- Radii only 8, 14, 22, 32 and pill; nested corners concentric (inner = outer − padding). Corners are squircles: use the `--ac-radius-*` tokens or Tailwind `rounded-sm/md/lg/plate`, which already grow 1.5× where `corner-shape: squircle` is supported; a hardcoded radius must do the same. Circles opt out with `corner-shape: round`.
- The mark in the header: `Mark` with `small` under 32 px.

## Motion

- One entrance per page: the headline’s words slide up (`.ac-word`, or `Words` in React), then lede and actions rise in (`.ac-rise` with `--i` 0, 1, 2…). On a hero with the mark, the mark assembles (`AssemblingMark`, or the `.ac-plate-*` and `.ac-door-on` classes).
- Hovers: link underline (`.ac-link-row` + `.ac-link-line`), card image and title (`.ac-card`), press (`.ac-pressable`). Only with a fine pointer; keyboard focus shows the same cue.
- Elements moving across the screen (carousels, sheets, reordering): `.ac-move` (the in-out curve).
- Everything has a reduced-motion fallback in `components.css`; keep it when adding motion.

## Dither

- `createDitherField(canvas, options)` from `web/dither.js`, or `<DitherField />` inside an `.ac-dither-host`. One per page.
- `textSide: true` (default) when text sits on the left; `false` for a field with no text over it. `fadeBottom` quiets a band for a footer (0 to turn off).
- The host keeps a flat Iride background as the fallback. Text on it is white; a button on it is a paper pill.

## Email templates

No web fonts or WebGL in most clients: Funnel Sans with a `system-ui, sans-serif` fallback, images for the mark (PNG from `assets/logo/variants/`), the dither as an image (`assets/pattern/`), table layout, the same colours and radii.

## Checks

- [ ] Fonts load (no fallback visible), no horizontal scroll at 390 px wide.
- [ ] One dither plate at most; one primary button per view; Iride otherwise one highlight per view.
- [ ] Radii from the scale (tokens, so corners are squircles), concentric when nested; shadows only on overlays.
- [ ] Focus rings visible on every surface.
- [ ] Reduced motion leaves the page fully usable.
