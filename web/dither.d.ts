export interface DitherOptions {
  /** Element whose size sets the field and which receives the pointer. Default: the canvas's parent. */
  host?: HTMLElement;
  /** CSS pixels per dither cell. Default 4. */
  cell?: number;
  /** CSS pixels per shader unit: the scale of the waves, the pointer patch and the ripples. Default 800. */
  unit?: number;
  /** Four colours, darkest first. Default: the Iride tones. */
  tones?: [string, string, string, string];
  /** Pointer patch and click ripples. Default true. Always off with reduced motion. */
  interactive?: boolean;
  /** Text sits on the left: keep the light tones to the right and the field calm under the text. Default true. */
  textSide?: boolean;
  /** Height in CSS px of a quiet band along the bottom edge (under a footer). 0 turns it off. Default 88. */
  fadeBottom?: number;
  /** Host width in CSS px from which the layout counts as wide. Default 768. */
  wideAt?: number;
}

export interface DitherField {
  /** Stop drawing and remove every listener. */
  destroy(): void;
}

export declare const TONES: [string, string, string, string];
export declare const BAYER_GLSL: string;

export declare function fullscreenProgram(
  gl: WebGLRenderingContext,
  frag: string
): {
  uniform(name: string): WebGLUniformLocation | null;
  draw(): void;
  dispose(): void;
} | null;

export declare function createDitherField(
  canvas: HTMLCanvasElement,
  options?: DitherOptions
): DitherField | null;
