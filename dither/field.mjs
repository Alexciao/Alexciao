// The Iride dither on the CPU: a line-for-line port of dither/field.glsl, for
// rendering stills and video frames without a GPU (dither/render.mjs), and for
// porting to languages that have no shaders. Keep it in step with field.glsl.

/** The four dither tones, darkest first. */
export const TONES = ["#3A2DD6", "#5B4CFF", "#7C6FFF", "#A59CFF"];

/** The 4×4 Bayer matrix of the still ramps, row by row from the top-left (values 0..15). */
export const BAYER4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const fract = (x) => x - Math.floor(x);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function bayer2(x, y) {
  x = Math.floor(x);
  y = Math.floor(y);
  return fract(x * 0.5 + y * y * 0.75);
}
export const bayer4 = (x, y) => bayer2(0.5 * x, 0.5 * y) * 0.25 + bayer2(x, y);
export const bayer8 = (x, y) => bayer4(0.5 * x, 0.5 * y) * 0.25 + bayer2(x, y);

/**
 * The tone (0..3, darkest first) of the field at one cell. Same parameters as
 * irideTone() in field.glsl.
 *
 * @param {number} fx cell centre x, in cells from the left
 * @param {number} fy cell centre y, in cells from the bottom
 * @param {{ resX: number, resY: number, unit: number, t: number, textSide?: number,
 *   wide?: number, fade?: number, ptr?: [number, number, number],
 *   ripples?: [number, number, number, number][], intro?: number }} o
 */
export function irideTone(fx, fy, o) {
  const { resX, resY, unit, t } = o;
  const textSide = o.textSide ?? 1;
  const wide = o.wide ?? 1;
  const fade = o.fade ?? 0;
  const ptr = o.ptr ?? [0.5, 0.5, 0];
  const ripples = o.ripples ?? [];
  const intro = o.intro ?? 1;

  const ux = fx / resX;
  const qx = fx / unit;
  const qy = fy / unit;
  const px = qx * 2.4;
  const py = qy * 2.4;

  const wx = Math.sin(py * 1.7 + t * 0.35);
  const wy = Math.cos(px * 1.3 - t * 0.28);
  let v =
    Math.sin(px * 1.4 - py * 0.9 + wx * 1.6 + t * 0.5) * 0.55 +
    Math.sin(py * 2.1 + wy * 1.3 - t * 0.4) * 0.45;
  v = v * 0.5 + 0.5;

  const m = mix(1, wide * smoothstep(0.42, 0.95, ux), textSide);
  const calm = mix(1, mix(0.5, mix(0.42, 1, smoothstep(0.32, 0.62, ux)), wide), textSide);
  let level = v * (0.98 + m * 2.2) * calm;
  if (fade > 0) level *= smoothstep(fade * 0.36, fade, qy);

  const d = Math.hypot(qx - (ptr[0] * resX) / unit, qy - (ptr[1] * resY) / unit);
  level -= ptr[2] * Math.exp(-d * d * 18) * 2.2;

  let ring = 0;
  for (const [rx, ry, start, active] of ripples.slice(0, 4)) {
    if (active > 0) {
      const life = clamp(Math.max(0, t - start) / 1.4, 0, 1);
      const radius = 0.7 * (1 - (1 - life) ** 3);
      const k = (Math.hypot(qx - (rx * resX) / unit, qy - (ry * resY) / unit) - radius) * 16;
      ring = Math.max(ring, Math.exp(-k * k) * (1 - life) * 3.6);
    }
  }
  level = Math.max(level, Math.min(ring, mix(2.6, 3.6, m)));

  level *= intro;
  return clamp(Math.floor(level + bayer8(fx, fy)), 0, 3);
}

/**
 * Whether a cell of a still ramp is filled. Cells count from the top-left; the
 * ramp runs from its sparse end (t = 0) to the dense edge (t = 1), where it
 * reaches 12 of 16 cells.
 *
 * @param {number} x cell column from the left
 * @param {number} y cell row from the top
 * @param {number} t position along the ramp, 0 (sparse end) to 1 (dense edge)
 * @param {number} [max] density at the dense edge, in sixteenths (default 12)
 */
export function rampFilled(x, y, t, max = 12) {
  return BAYER4[y % 4][x % 4] < Math.round(max * clamp(t, 0, 1));
}
