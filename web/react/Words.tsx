import type { CSSProperties } from "react";

/**
 * Splits a headline into words that slide up out of a mask, one after
 * another (.ac-word in components.css). Use it once per page, on the main
 * headline. `offset` delays the first word by that many word-steps.
 */
export function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={i}>
      <span className="ac-word">
        <span style={{ "--w": i + offset } as CSSProperties}>{word}</span>
      </span>
      {i < words.length - 1 && " "}
    </span>
  ));
}

/** Style for one item of a staggered .ac-rise sequence. */
export const rise = (i: number) => ({ "--i": i }) as CSSProperties;
