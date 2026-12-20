import type { CSSProperties } from "react";

import {
  doorPath,
  doorSmallPath,
  markPath,
  markSmallPath,
  type MarkVariant,
} from "../mark.js";

interface MarkProps {
  /**
   * - `mono` (default): one colour from `currentColor`, door empty.
   * - `lit`: ink plates, Iride door. For light backgrounds.
   * - `lit-reversed`: paper plates, Iride door. For dark backgrounds.
   * Never use a lit variant on Iride: use `mono` in white there.
   */
  variant?: MarkVariant;
  /** The small-size cut. Use it whenever the mark renders under 32 px. */
  small?: boolean;
  /** Accessible name. Without one the mark is decorative (aria-hidden). */
  title?: string;
  className?: string;
  style?: CSSProperties;
}

/** The Facciata mark. */
export function Mark({
  variant = "mono",
  small = false,
  title,
  className,
  style,
}: MarkProps) {
  const fill =
    variant === "lit"
      ? "var(--ac-ink, #0A0A0B)"
      : variant === "lit-reversed"
        ? "var(--ac-paper, #F4F4F2)"
        : "currentColor";
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path fill={fill} d={small ? markSmallPath : markPath} />
      {variant !== "mono" && (
        <path
          fill="var(--ac-iride, #5B4CFF)"
          d={small ? doorSmallPath : doorPath}
        />
      )}
    </svg>
  );
}
