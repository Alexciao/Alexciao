/**
 * The Facciata mark as data: an A built from three rounded plates (pediment,
 * bar, base with an arched doorway), drawn on a 256-unit grid.
 *
 * These paths match the SVG files in /assets/logo exactly. Use them to draw
 * the mark in code (React, canvas, SVG strings) instead of redrawing it.
 */

/** The three plates, top to bottom. They are also the three steps: design, build, launch. */
export const plates = {
  pediment:
    "M135.155 27.311L156.211 69.422A8 8 0 0 1 149.056 81L106.944 81A8 8 0 0 1 99.789 69.422L120.845 27.311A8 8 0 0 1 135.155 27.311Z",
  bar: "M89.944 99L166.056 99A8 8 0 0 1 173.211 103.422L182.211 121.422A8 8 0 0 1 175.056 133L80.944 133A8 8 0 0 1 73.789 121.422L82.789 103.422A8 8 0 0 1 89.944 99Z",
  base: "M65.18 151L190.82 151A10 10 0 0 1 199.764 156.528L228.764 214.528A10 10 0 0 1 219.82 229L156 229L156 201A28 28 0 0 0 100 201L100 229L36.18 229A10 10 0 0 1 27.236 214.528L56.236 156.528A10 10 0 0 1 65.18 151Z",
};

/** The whole mark as one path (doorway cut out). */
export const markPath = plates.pediment + plates.bar + plates.base;

/** The lit door: an Iride insert concentric with the arch, leaving a 6-unit reveal all round. */
export const doorPath = "M106 229L106 201A22 22 0 0 1 150 201L150 229Z";

/** Small-size cut on a 16-unit grid (whole pixels at 16, 32 and 48 px). Use below 32 px. */
export const markSmallPath =
  "M135.23 36.576L150.386 68.576A8 8 0 0 1 143.156 80L112.844 80A8 8 0 0 1 105.614 68.576L120.77 36.576A8 8 0 0 1 135.23 36.576ZM97.688 96L158.312 96A8 8 0 0 1 165.542 100.576L173.121 116.576A8 8 0 0 1 165.89 128L90.11 128A8 8 0 0 1 82.879 116.576L90.458 100.576A8 8 0 0 1 97.688 96ZM74.953 144L181.047 144A8 8 0 0 1 188.277 148.576L218.589 212.576A8 8 0 0 1 211.359 224L144 224L144 192A16 16 0 0 0 112 192L112 224L44.641 224A8 8 0 0 1 37.411 212.576L67.723 148.576A8 8 0 0 1 74.953 144Z";

/** The small cut's door fills the doorway flush: a reveal would close up at this size. */
export const doorSmallPath = "M112 224L112 192A16 16 0 0 1 144 192L144 224Z";

const INK = "#0A0A0B";
const PAPER = "#F4F4F2";
const IRIDE = "#5B4CFF";

/**
 * The mark as an SVG string.
 *
 * - `lit`: ink plates and an Iride door, for light backgrounds (the default in colour).
 * - `lit-reversed`: paper plates and an Iride door, for dark backgrounds.
 * - `mono`: one colour, door left empty (`color`, default ink). Use white on Iride.
 *
 * @param {{ variant?: "lit" | "lit-reversed" | "mono", color?: string, small?: boolean, title?: string, size?: number }} [options]
 */
export function markSVG({
  variant = "lit",
  color,
  small = false,
  title = "Alex Corazza",
  size = 256,
} = {}) {
  const plateFill =
    color ?? (variant === "lit-reversed" ? PAPER : INK);
  const door =
    variant === "mono"
      ? ""
      : `<path fill="${IRIDE}" d="${small ? doorSmallPath : doorPath}"/>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256">` +
    (title ? `<title>${title}</title>` : "") +
    `<path fill="${plateFill}" d="${small ? markSmallPath : markPath}"/>` +
    door +
    `</svg>`
  );
}
