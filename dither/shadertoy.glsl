// Iride dither field for Shadertoy (shadertoy.com/new): paste over the default
// shader. Generated from dither/field.glsl by tools/build.mjs; edit that file.
// Hold the mouse button to see the pointer patch.

const float CELL = 4.0;  // screen pixels per dither cell
const float UNIT = 200.0; // cells per shader unit (800 px at 4 px cells)
const float TEXT_SIDE = 1.0; // 1 keeps the left calm for text, 0 shows all tones everywhere

// ---- bayer ----
// Ordered-dither thresholds in 0..1 from integer cell coordinates.
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

// ---- field ----
// The tone (0..3, darkest first) of the field at one cell.
//   frag      the cell's centre, in cells from the bottom-left corner
//   res       the field's size in cells
//   unit      cells per shader unit (800 px divided by the cell size)
//   t         time in seconds
//   textSide  1 when text sits on the left (keep it calm there), else 0
//   wide      1 when the field is at least 768 px wide, else 0
//   fade      height of the quiet band along the bottom, in shader units (0 = none)
//   ptr       pointer position (0..1, y up) and presence (0..1)
//   rip       up to four click ripples: position (0..1, y up), start time, active (0 or 1)
//   intro     overall strength 0..1, for the fade-up
float irideTone(vec2 frag, vec2 res, float unit, float t, float textSide, float wide,
                float fade, vec3 ptr, vec4 rip[4], float intro) {
  vec2 uv = frag / res;   // 0..1, for layout only
  vec2 q = frag / unit;   // shader units: shapes keep their size on any field
  vec2 p = q * 2.4;

  // Domain-warped bands drifting on a diagonal.
  vec2 w = vec2(sin(p.y * 1.7 + t * 0.35), cos(p.x * 1.3 - t * 0.28));
  float v = sin(p.x * 1.4 - p.y * 0.9 + w.x * 1.6 + t * 0.5) * 0.55
          + sin(p.y * 2.1 + w.y * 1.3 - t * 0.4) * 0.45;
  v = v * 0.5 + 0.5;

  // With text on the left: the light tones only away from it, and the field
  // calmer under it (everywhere on narrow fields). Without: all four tones.
  float m = mix(1.0, wide * smoothstep(0.42, 0.95, uv.x), textSide);
  float calm = mix(1.0, mix(0.5, mix(0.42, 1.0, smoothstep(0.32, 0.62, uv.x)), wide), textSide);
  float level = v * (0.98 + m * 2.2) * calm;
  if (fade > 0.0) level *= smoothstep(fade * 0.36, fade, q.y);

  // Pointer: a soft dark patch.
  float d = distance(q, ptr.xy * res / unit);
  level -= ptr.z * exp(-d * d * 18.0) * 2.2;

  // Click ripples: a bright ring that starts as a dot, shoots out, slows and fades.
  float ring = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 r = rip[i];
    if (r.w > 0.0) {
      float life = clamp(max(0.0, t - r.z) / 1.4, 0.0, 1.0);
      float radius = 0.7 * (1.0 - (1.0 - life) * (1.0 - life) * (1.0 - life));
      float k = (distance(q, r.xy * res / unit) - radius) * 16.0;
      ring = max(ring, exp(-k * k) * (1.0 - life) * 3.6);
    }
  }
  // Under text a ring stops a tone short of the lightest.
  level = max(level, min(ring, mix(2.6, 3.6, m)));

  level *= intro;
  return clamp(floor(level + bayer8(frag)), 0.0, 3.0);
}

void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 res = floor(iResolution.xy / CELL);
  vec2 cell = floor(fragCoord / CELL) + 0.5;
  vec3 ptr = vec3(iMouse.xy / CELL / res, iMouse.z > 0.0 ? 1.0 : 0.0);
  vec4 rip[4];
  rip[0] = vec4(0.0); rip[1] = vec4(0.0); rip[2] = vec4(0.0); rip[3] = vec4(0.0);
  float wide = iResolution.x >= 768.0 ? 1.0 : 0.0;
  float intro = sqrt(min(1.0, iTime / 1.2));
  float idx = irideTone(cell, res, UNIT, iTime, TEXT_SIDE, wide, 0.0, ptr, rip, intro);
  vec3 c0 = vec3(0.227, 0.176, 0.839);  // #3A2DD6
  vec3 c1 = vec3(0.357, 0.298, 1.0);    // #5B4CFF
  vec3 c2 = vec3(0.486, 0.435, 1.0);    // #7C6FFF
  vec3 c3 = vec3(0.647, 0.612, 1.0);    // #A59CFF
  fragColor = vec4(idx < 0.5 ? c0 : idx < 1.5 ? c1 : idx < 2.5 ? c2 : c3, 1.0);
}
