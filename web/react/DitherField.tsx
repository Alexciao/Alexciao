"use client";

import { useEffect, useRef } from "react";

import { createDitherField, type DitherOptions } from "../dither.js";

interface DitherFieldProps extends Omit<DitherOptions, "host"> {
  className?: string;
}

/**
 * The Iride dither field (web/dither.js) as a React component. Put it as the
 * first child of an element with the .ac-dither-host class: the canvas covers
 * the host, sits behind its content and takes the pointer from it.
 *
 *   <section className="ac-plate ac-dither-host">
 *     <DitherField />
 *     …content…
 *   </section>
 */
export function DitherField({
  className,
  cell,
  unit,
  tones,
  interactive,
  textSide,
  fadeBottom,
  wideAt,
}: DitherFieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  // Rebuild only when an option's value changes, not on every render.
  const key = JSON.stringify([cell, unit, tones, interactive, textSide, fadeBottom, wideAt]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const [c, u, t, i, s, f, w] = JSON.parse(key);
    const field = createDitherField(canvas, {
      cell: c ?? undefined,
      unit: u ?? undefined,
      tones: t ?? undefined,
      interactive: i ?? undefined,
      textSide: s ?? undefined,
      fadeBottom: f ?? undefined,
      wideAt: w ?? undefined,
    });
    return () => field?.destroy();
  }, [key]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={className ? `ac-dither ${className}` : "ac-dither"}
    />
  );
}
