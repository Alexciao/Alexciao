// Regenerates every copy of the dither shader from its source, dither/field.glsl:
//   1. the GLSL block in web/dither.js
//   2. dither/shadertoy.glsl
//   3. the copy of web/dither.js inlined in index.html (so the brand book
//      runs from file://, where browsers block module imports)
// Run after editing dither/field.glsl or web/dither.js:  node tools/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(root + p, "utf8").replace(/\r\n/g, "\n");
const write = (p, s) => writeFileSync(root + p, s);

/** Replace what sits between a start marker's line and an end marker. */
function splice(text, start, end, body, file) {
  const a = text.indexOf(start);
  const b = text.indexOf(end);
  if (a < 0 || b < 0) throw new Error(`${file}: markers ${start} / ${end} not found`);
  const lineEnd = text.indexOf("\n", a) + 1;
  return text.slice(0, lineEnd) + body + text.slice(b);
}

// ---------- the shader source ----------

const glsl = read("dither/field.glsl");
const bayer = glsl.slice(glsl.indexOf("// ---- bayer ----"), glsl.indexOf("// ---- field ----")).trim();
const field = glsl.slice(glsl.indexOf("// ---- field ----")).trim();

// ---------- 1. web/dither.js ----------

const js = splice(
  read("web/dither.js"),
  "// glsl:start",
  "// glsl:end",
  `/** GLSL: ordered-dither thresholds (bayer2, bayer4, bayer8), 0..1. */\n` +
    `export const BAYER_GLSL = \`\n${bayer}\n\`;\n\n` +
    `/** GLSL: irideTone(), the field itself (needs BAYER_GLSL). See dither/SPEC.md. */\n` +
    `export const FIELD_GLSL = BAYER_GLSL + \`\n${field}\n\`;\n`,
  "web/dither.js"
);
write("web/dither.js", js);

// ---------- 2. dither/shadertoy.glsl ----------

write(
  "dither/shadertoy.glsl",
  `// Iride dither field for Shadertoy (shadertoy.com/new): paste over the default
// shader. Generated from dither/field.glsl by tools/build.mjs; edit that file.
// Hold the mouse button to see the pointer patch.

const float CELL = 4.0;  // screen pixels per dither cell
const float UNIT = 200.0; // cells per shader unit (800 px at 4 px cells)
const float TEXT_SIDE = 1.0; // 1 keeps the left calm for text, 0 shows all tones everywhere

${bayer}

${field}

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
`
);

// ---------- 3. index.html ----------

const inline = js.replace(/^export /gm, "").trim();
write(
  "index.html",
  splice(read("index.html"), "/* dither:start", "/* dither:end */", inline + "\n", "index.html")
);

console.log("built: web/dither.js, dither/shadertoy.glsl, index.html");
