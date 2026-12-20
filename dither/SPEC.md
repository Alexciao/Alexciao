# The Iride dither: specification

Everything needed to reproduce the dither on any platform. Two patterns share one idea, ordered (Bayer) dithering in square cells of Iride:

| | Field | Ramp |
| --- | --- | --- |
| Use | The live plate on screens; full-bleed stills and video | Stills along one edge (slides, print, banners) |
| Matrix | 8×8 Bayer | 4×4 Bayer |
| Colours | Four Iride tones | Iride on ink or paper |
| Source | `field.glsl` (shader), `field.mjs` (CPU) | `field.mjs` → `rampFilled()` |

## Files

| File | What it is |
| --- | --- |
| `field.glsl` | The field’s portable core in GLSL ES 1.00: `irideTone()`. Source of truth. |
| `field.mjs` | The same maths in JavaScript, plus the ramp. Matches the shader to within a few cells in 100,000 (rounding at tone thresholds). |
| `render.mjs` | Command-line renderer: PNG, SVG and frame sequences, no GPU, no dependencies. `node dither/render.mjs --help`. |
| `shadertoy.glsl` | Paste into shadertoy.com/new to preview or tweak. Generated. |
| `../web/dither.js` | The field running live in a web page, with pointer and clicks. |

## Tones

Darkest first. Index 0 is the background of the field.

| Index | Name | HEX | RGB 0..1 (as in the shaders) |
| --- | --- | --- | --- |
| 0 | Iride deep | `#3A2DD6` | 0.227, 0.176, 0.839 |
| 1 | Iride | `#5B4CFF` | 0.357, 0.298, 1.0 |
| 2 | Iride mid | `#7C6FFF` | 0.486, 0.435, 1.0 |
| 3 | Iride light | `#A59CFF` | 0.647, 0.612, 1.0 |

The RGB values are the sRGB hex divided by 255, not linearised. Write them straight to an sRGB output; don’t colour-manage the cells.

## The field

### Grid

- The surface is divided into square **cells** of `cell` pixels. One cell is one evaluation and one colour.
  - Screens: 4 CSS px.
  - Stills: the short side ÷ 256, rounded (4 px at 1080).
- `res` = the surface size in cells. A cell’s centre `frag` = (column + 0.5, row + 0.5), **counted from the bottom-left** (as `gl_FragCoord`).
- `unit` = cells per shader unit. It sets the scale of every shape.
  - Screens: 800 px ÷ cell, fixed in pixels, so a bigger surface shows more of the field instead of zooming in.
  - Stills: 200 cells, so a still looks the same at any resolution.
- Draw the cells with nearest-neighbour scaling only, so they stay sharp squares.

### Per cell

With `uv = frag / res` and `q = frag / unit`, `p = q × 2.4`:

1. **Waves.** Two domain-warped sine bands drifting on a diagonal:
   ```
   w = (sin(p.y·1.7 + t·0.35), cos(p.x·1.3 − t·0.28))
   v = sin(p.x·1.4 − p.y·0.9 + w.x·1.6 + t·0.5)·0.55 + sin(p.y·2.1 + w.y·1.3 − t·0.4)·0.45
   v = v·0.5 + 0.5                                   // 0..1
   ```
2. **Layout masks.** `textSide` is 1 when text sits on the left; `wide` is 1 when the surface is at least 768 px wide.
   ```
   m     = mix(1, wide·smoothstep(0.42, 0.95, uv.x), textSide)       // light tones allowed (0..1)
   calm  = mix(1, mix(0.5, mix(0.42, 1, smoothstep(0.32, 0.62, uv.x)), wide), textSide)
   level = v·(0.98 + m·2.2)·calm
   ```
   With text, the left side sees only tones 0–1 (white text clears 5:1 on both); without, all four tones appear everywhere.
3. **Bottom fade** (optional, under a footer): `level ×= smoothstep(fade·0.36, fade, q.y)`, `fade` in units (88 px ÷ 800 px = 0.11 on the website).
4. **Pointer** (live only): a dark patch, `level −= ptr.z · exp(−d²·18) · 2.2`, with `d` the distance in units from `q` to the pointer, and `ptr.z` its presence eased toward 0 or 1 with a 120 ms time constant.
5. **Ripples** (live only, up to four): for each click at time `t0`,
   ```
   life   = clamp((t − t0) / 1.4, 0, 1)
   radius = 0.7·(1 − (1 − life)³)                     // units
   k      = (distance − radius)·16
   ring   = max(ring, exp(−k²)·(1 − life)·3.6)
   level  = max(level, min(ring, mix(2.6, 3.6, m)))    // a tone short of the lightest under text
   ```
6. **Intro:** `level ×= intro`, with `intro = sqrt(min(1, t / 1.2))` for the first 1.2 s, else 1.
7. **Quantise:** `tone = clamp(floor(level + bayer8(frag)), 0, 3)`.

### Bayer thresholds

Recursive, from integer cell coordinates (`floor(frag)`), giving 0..1:

```
bayer2(a) = fract(a.x·0.5 + a.y²·0.75)
bayer4(a) = bayer2(a/2)·0.25 + bayer2(a)
bayer8(a) = bayer4(a/2)·0.25 + bayer2(a)
```

### Time

`t` is seconds since the field appeared, advancing at real time. A still freezes one moment (the renderer defaults to `t = 8`). The field never loops; for a seamless video loop, cross-fade the ends or pick a long enough clip.

### Precision

Use 32-bit floats (`highp` on mobile GPUs). `bayer2` squares the cell row, which needs more than 16 bits of float precision past a few hundred rows.

## The ramp

A one-colour still: Iride cells on ink or paper, fading in from one edge.

- The 4×4 matrix, rows from the top-left, values 0..15:
  ```
   0  8  2 10
  12  4 14  6
   3 11  1  9
  15  7 13  5
  ```
- `t` runs from 0 at the ramp’s sparse end to 1 at the dense edge, linearly by cell: `t = 1 − k / (span − 1)`, where `k` is the cell’s distance in cells from the dense edge and `span` is the ramp’s length in cells (the whole surface, or a share of it). Beyond the span, `t = 0`.
- A cell at column `x`, row `y` (from the top-left) is filled when `matrix[y mod 4][x mod 4] < round(12·t)`. So the dense edge reaches 12 of 16 cells and never becomes a flat fill.
- Cells are whole pixels and divide the surface’s height exactly: 8 px for slides and print, 12–20 px on banners.

## Porting

Translate `field.glsl` line for line. GLSL → other languages:

| GLSL | Metal / HLSL | Notes |
| --- | --- | --- |
| `vec2`, `vec3`, `vec4` | `float2`… | |
| `mix` | `mix` (Metal) / `lerp` (HLSL) | |
| `fract` | `fract` / `frac` | |
| `gl_FragCoord.xy` | position in pixels ÷ cell, + 0.5 | Flip y so rows count from the bottom |

AGSL (Android) and WGSL follow the Metal column. Check the port by rendering the same size and time with `render.mjs` and comparing cell by cell: only a handful of cells per 100,000 should differ.
