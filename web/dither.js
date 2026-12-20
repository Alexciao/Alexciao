/**
 * The Iride dither field: flowing waves quantised to four Iride tones with an
 * 8×8 Bayer matrix, drawn in square cells. The pointer clears a calm, dark
 * patch where it goes; a click sends out a bright ring that starts under the
 * pointer on the very next frame.
 *
 * Framework-free and dependency-free (WebGL 1). The shader itself is
 * dither/field.glsl (see dither/SPEC.md); this file runs it in a canvas.
 *
 * Cost: one fragment per `cell`×`cell` CSS-pixel cell at the display's frame
 * rate, only while the host is on screen and the tab is visible. Reduced
 * motion gets one still frame and no pointer effects. Without WebGL,
 * `createDitherField` returns null: give the host a flat Iride background so
 * there's always a fallback.
 */

/** The four dither tones, darkest first: Iride deep, Iride, Iride mid, Iride light. */
export const TONES = ["#3A2DD6", "#5B4CFF", "#7C6FFF", "#A59CFF"];

// glsl:start (generated from dither/field.glsl by tools/build.mjs; edit that file, not this block)
/** GLSL: ordered-dither thresholds (bayer2, bayer4, bayer8), 0..1. */
export const BAYER_GLSL = `
// ---- bayer ----
// Ordered-dither thresholds in 0..1 from integer cell coordinates.
float bayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }
`;

/** GLSL: irideTone(), the field itself (needs BAYER_GLSL). See dither/SPEC.md. */
export const FIELD_GLSL = BAYER_GLSL + `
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
`;
// glsl:end

/**
 * The smallest WebGL setup a dither effect needs: one full-screen triangle and
 * one fragment shader. Returns null if the shader doesn't compile or link, so
 * callers can keep their CSS fallback.
 *
 * @param {WebGLRenderingContext} gl
 * @param {string} frag
 */
export function fullscreenProgram(gl, frag) {
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const vs = compile(
    gl.VERTEX_SHADER,
    "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }"
  );
  const fs = compile(gl.FRAGMENT_SHADER, frag);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  return {
    uniform: (name) => gl.getUniformLocation(prog, name),
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    /** Free GPU objects but keep the context, so the canvas can be reused. */
    dispose: () => {
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uPtr;
uniform vec4 uRip[4];
uniform float uIntro;
uniform float uWide;
uniform float uUnit;
uniform float uText;
uniform float uFade;
uniform vec3 uTone[4];

${FIELD_GLSL}

void main() {
  float idx = irideTone(gl_FragCoord.xy, uRes, uUnit, uTime, uText, uWide, uFade, uPtr, uRip, uIntro);
  vec3 col = idx < 0.5 ? uTone[0] : idx < 1.5 ? uTone[1] : idx < 2.5 ? uTone[2] : uTone[3];
  gl_FragColor = vec4(col, 1.0);
}
`;

/** "#5B4CFF" → [0.357, 0.298, 1] */
function rgb(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => c / 255);
}

/**
 * Run the dither field in a canvas. The canvas should cover its host (see the
 * `.ac-dither` and `.ac-dither-host` classes in components.css); the host's
 * size sets the field's size and receives the pointer.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {import("./dither").DitherOptions} [options]
 * @returns {import("./dither").DitherField | null}
 */
export function createDitherField(canvas, options = {}) {
  const {
    host = canvas.parentElement,
    cell = 4,
    unit = 800,
    tones = TONES,
    interactive = true,
    textSide = true,
    fadeBottom = 88,
    wideAt = 768,
  } = options;
  if (!host) return null;

  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl || gl.isContextLost()) return null;
  const quad = fullscreenProgram(gl, FRAG);
  if (!quad) return null;

  const u = quad.uniform;
  const uRes = u("uRes"),
    uTime = u("uTime"),
    uPtr = u("uPtr"),
    uRip = u("uRip"),
    uIntro = u("uIntro"),
    uWide = u("uWide");
  gl.uniform1f(u("uUnit"), unit / cell);
  gl.uniform1f(u("uText"), textSide ? 1 : 0);
  gl.uniform1f(u("uFade"), fadeBottom > 0 ? fadeBottom / unit : 0);
  gl.uniform3fv(u("uTone"), new Float32Array(tones.flatMap(rgb)));

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ripples = new Float32Array(16);
  let ripple = 0;
  let ptrX = 0.5,
    ptrY = 0.5,
    ptrAmp = 0,
    ptrTarget = 0;

  const start = performance.now();
  let frame = 0,
    prev = start,
    running = false,
    visible = false;

  const draw = (now) => {
    const t = reduce ? 12 : (now - start) / 1000;
    // Time-based easing (120 ms time constant), so the feel doesn't change with the frame rate.
    ptrAmp += (ptrTarget - ptrAmp) * (1 - Math.exp(-(now - prev) / 120));
    prev = now;
    gl.uniform1f(uTime, t);
    // Fades up over 1.2 s on a square-root curve: quick to appear, slow to settle.
    gl.uniform1f(uIntro, reduce ? 1 : Math.min(1, t / 1.2) ** 0.5);
    gl.uniform3f(uPtr, ptrX, ptrY, ptrAmp);
    gl.uniform4fv(uRip, ripples);
    quad.draw();
  };

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(width / cell));
    canvas.height = Math.max(1, Math.round(height / cell));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uWide, width >= wideAt ? 1 : 0);
    if (reduce || !running) draw(performance.now());
  };

  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    draw(now);
  };
  const play = () => {
    if (running || reduce || !visible || document.hidden) return;
    running = true;
    prev = performance.now();
    frame = requestAnimationFrame(loop);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const toUv = (e) => {
    const r = host.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
  };
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    [ptrX, ptrY] = toUv(e);
    ptrTarget = 1;
  };
  const onLeave = () => {
    ptrTarget = 0;
  };
  const onDown = (e) => {
    const [x, y] = toUv(e);
    ripples.set(
      [x, y, (performance.now() - start) / 1000, 1],
      (ripple++ % 4) * 4
    );
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
    else pause();
  });
  const ro = new ResizeObserver(resize);
  const onVisibility = () => (document.hidden ? pause() : play());
  // If the GPU drops the context, fall back to the host's flat background.
  const onLost = (e) => {
    e.preventDefault();
    pause();
    canvas.style.opacity = "0";
  };

  canvas.style.imageRendering = "pixelated";
  canvas.addEventListener("webglcontextlost", onLost);
  resize();
  canvas.style.opacity = "1";
  io.observe(host);
  ro.observe(host);
  document.addEventListener("visibilitychange", onVisibility);
  const pointer = interactive && !reduce;
  if (pointer) {
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
  }

  return {
    destroy() {
      pause();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("webglcontextlost", onLost);
      quad.dispose();
    },
  };
}
