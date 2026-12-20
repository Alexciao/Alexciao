export declare const plates: {
  readonly pediment: string;
  readonly bar: string;
  readonly base: string;
};
export declare const markPath: string;
export declare const doorPath: string;
export declare const markSmallPath: string;
export declare const doorSmallPath: string;

export type MarkVariant = "lit" | "lit-reversed" | "mono";

export declare function markSVG(options?: {
  variant?: MarkVariant;
  /** Plate colour. Defaults to ink (paper for `lit-reversed`). */
  color?: string;
  /** The small-size cut, for anything under 32 px. */
  small?: boolean;
  /** Accessible name; pass "" for a decorative mark. */
  title?: string;
  size?: number;
}): string;
