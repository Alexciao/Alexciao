#!/usr/bin/env node
// Renders the Iride dither to PNG or SVG with no GPU and no dependencies
// (Node 18+). Two kinds of output:
//
//   field  a frozen frame of the live field: four Iride tones, 8×8 Bayer.
//          For full-bleed stills (closing slides, posters, video).
//   ramp   the one-tone still ramp: 4×4 Bayer, fading in from one edge.
//
// Examples
//   node dither/render.mjs field --width 1920 --height 1080 --out field.png
//   node dither/render.mjs field --width 1080 --height 1350 --no-text --out post.svg
//   node dither/render.mjs field --width 1920 --height 1080 --frames 300 --fps 30 --out frames/field.png
//   node dither/render.mjs ramp --width 1600 --height 384 --edge right --bg ink --out ramp.png
//   node dither/render.mjs ramp --width 1500 --height 500 --edge left --extent 0.33 --cell 20 --out banner.svg
//
// Run with --help for every option.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { deflateSync } from "node:zlib";

import { TONES, irideTone, rampFilled } from "./field.mjs";

const HELP = `Usage: node dither/render.mjs <field|ramp> [options]

Common
  --width <px>        output width (default 1920)
  --height <px>       output height (default 1080)
  --cell <px>         size of one dither cell. Default: field = about short side / 256,
                      chosen to divide the sides exactly (4 at 1080), ramp = 8.
  --out <file>        .png or .svg (default dither.png)

field
  --time <s>          moment of the animation to freeze (default 8)
  --unit <px>         size of one shader unit (default 200 cells, 800 px at cell 4)
  --no-text           no text over it: all four tones everywhere. Default keeps the
                      left side calm for text, like the website's contact plate.
  --fade <px>         quiet band along the bottom, e.g. under a footer (default 0)
  --tones <a,b,c,d>   four colours, darkest first (default the Iride tones)
  --frames <n>        render n frames instead of one (numbered after the name)
  --fps <n>           frames per second for --frames (default 30)
  --intro             include the 1.2 s fade-up at the start of a sequence

ramp
  --edge <side>       dense edge: left, right, top or bottom (default right)
  --extent <0..1>     share of the surface the ramp covers from that edge (default 1)
  --bg <colour>       ink, paper or a hex (default ink)
  --fg <colour>       hex (default Iride #5B4CFF)
`;

// ---------- arguments ----------

const [kind, ...rest] = process.argv.slice(2);
if (!kind || kind === "--help" || !["field", "ramp"].includes(kind)) {
  console.log(HELP);
  process.exit(kind && kind !== "--help" ? 1 : 0);
}
const args = {};
for (let i = 0; i < rest.length; i++) {
  const key = rest[i].replace(/^--/, "");
  const next = rest[i + 1];
  if (next === undefined || next.startsWith("--")) args[key] = true;
  else args[key] = rest[++i];
}
if (args.help) {
  console.log(HELP);
  process.exit(0);
}

const width = Number(args.width ?? 1920);
const height = Number(args.height ?? 1080);
const out = String(args.out ?? "dither.png");
const short = Math.min(width, height);
// Field default: the cell size nearest short side / 256 that divides both sides
// (else the height), so no row or column is cut.
function defaultCell() {
  const target = short / 256;
  const fits = (c, both) => height % c === 0 && (!both || width % c === 0);
  for (const both of [true, false]) {
    const options = Array.from({ length: 24 }, (_, i) => i + 1).filter((c) => fits(c, both));
    const near = options.filter((c) => Math.abs(c - target) <= Math.max(1, target * 0.35));
    if (near.length) return near.sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
  }
  return Math.max(1, Math.round(target));
}
const cell = Number(args.cell ?? (kind === "field" ? defaultCell() : 8));
const cols = Math.ceil(width / cell);
const rows = Math.ceil(height / cell);
if (height % cell || width % cell) {
  console.warn(`note: ${cell} px cells don't divide ${width}×${height} exactly; the last row or column is cut.`);
}

const NAMED = { ink: "#0A0A0B", paper: "#F4F4F2", iride: "#5B4CFF", graphite: "#18181B" };
const hex = (c) => NAMED[c] ?? c;
const rgb = (h) => {
  const n = parseInt(hex(h).replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// ---------- the grid: a palette index per cell, rows from the top ----------

function fieldGrid(t, intro) {
  // Cells per shader unit: 200 by default, so the look is the same at any size.
  const unit = args.unit ? Number(args.unit) / cell : 200;
  const opts = {
    resX: cols,
    resY: rows,
    unit,
    t,
    textSide: args["no-text"] ? 0 : 1,
    wide: width >= 768 ? 1 : 0,
    fade: args.fade ? Number(args.fade) / (unit * cell) : 0,
    intro,
  };
  const grid = new Uint8Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    const fy = rows - 1 - row + 0.5; // the shader counts from the bottom
    for (let col = 0; col < cols; col++) {
      grid[row * cols + col] = irideTone(col + 0.5, fy, opts);
    }
  }
  return grid;
}

function rampGrid() {
  const edge = String(args.edge ?? "right");
  const extent = Number(args.extent ?? 1);
  const horizontal = edge === "left" || edge === "right";
  const n = horizontal ? cols : rows;
  const span = Math.max(2, Math.round(n * extent));
  const grid = new Uint8Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = horizontal ? col : row;
      const fromEdge = edge === "right" || edge === "bottom" ? n - 1 - i : i;
      const t = fromEdge >= span ? 0 : 1 - fromEdge / (span - 1);
      grid[row * cols + col] = rampFilled(col, row, t) ? 1 : 0;
    }
  }
  return grid;
}

// ---------- encoders ----------

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(grid, palette) {
  const colours = palette.map(rgb);
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    const base = y * (width * 3 + 1);
    raw[base] = 0; // no filter
    const row = Math.floor(y / cell) * cols;
    for (let x = 0; x < width; x++) {
      const [r, g, b] = colours[grid[row + Math.floor(x / cell)]];
      const o = base + 1 + x * 3;
      raw[o] = r;
      raw[o + 1] = g;
      raw[o + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function svg(grid, palette, title) {
  // Background in palette[0]; runs of the other colours merged per row.
  const groups = palette.map(() => []);
  for (let row = 0; row < rows; row++) {
    let col = 0;
    while (col < cols) {
      const v = grid[row * cols + col];
      let end = col + 1;
      while (end < cols && grid[row * cols + end] === v) end++;
      if (v !== 0) {
        groups[v].push(
          `<rect x="${col * cell}" y="${row * cell}" width="${(end - col) * cell}" height="${cell}"/>`
        );
      }
      col = end;
    }
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">` +
    `<title>${title}</title><rect width="${width}" height="${height}" fill="${hex(palette[0])}"/>` +
    groups
      .map((rects, i) => (i && rects.length ? `<g fill="${hex(palette[i])}">${rects.join("")}</g>` : ""))
      .join("") +
    `</svg>`
  );
}

function write(file, grid, palette, title) {
  mkdirSync(dirname(file) || ".", { recursive: true });
  writeFileSync(file, file.endsWith(".svg") ? svg(grid, palette, title) : png(grid, palette));
}

// ---------- run ----------

if (kind === "ramp") {
  const palette = [args.bg ?? "ink", args.fg ?? "#5B4CFF"];
  write(out, rampGrid(), palette, "Iride dither ramp");
  console.log(`${out}: ramp ${width}×${height}, ${cell} px cells`);
} else {
  const palette = args.tones ? String(args.tones).split(",") : TONES;
  const frames = Number(args.frames ?? 1);
  const start = Number(args.time ?? 8);
  if (frames <= 1) {
    write(out, fieldGrid(start, 1), palette, "Iride dither");
    console.log(`${out}: field ${width}×${height}, ${cell} px cells, t = ${start} s`);
  } else {
    const fps = Number(args.fps ?? 30);
    const dot = out.lastIndexOf(".");
    const stem = out.slice(0, dot);
    const ext = out.slice(dot);
    const t0 = args.intro ? 0 : start;
    for (let f = 0; f < frames; f++) {
      const t = t0 + f / fps;
      const intro = args.intro ? Math.min(1, t / 1.2) ** 0.5 : 1;
      write(`${stem}-${String(f + 1).padStart(4, "0")}${ext}`, fieldGrid(t, intro), palette, "Iride dither");
    }
    console.log(
      `${frames} frames at ${fps} fps → ${stem}-0001${ext}…\n` +
        `video: ffmpeg -framerate ${fps} -i "${stem}-%04d${ext}" -c:v libx264 -pix_fmt yuv420p -crf 12 dither.mp4\n` +
        `(nearest-neighbour scaling only, e.g. -vf scale=iw*2:ih*2:flags=neighbor, so cells stay square)`
    );
  }
}
