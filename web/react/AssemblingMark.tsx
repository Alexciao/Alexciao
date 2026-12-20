"use client";

import { useEffect, useRef, type CSSProperties } from "react";

import { doorPath, plates } from "../mark.js";

/**
 * The signature moment: the mark assembles on load (pediment drops, bar slides
 * in, base rises, door lights), using the .ac-plate-* and .ac-door-on classes
 * from components.css.
 *
 * With `parallax` and a fine pointer, the plates then drift apart in depth as
 * the cursor moves over the surrounding area, like an exploded drawing: a
 * critically damped spring toward the pointer, each plate offset by its depth.
 * Off for touch screens and reduced motion.
 */

const order = [
  { key: "pediment", d: plates.pediment, enter: "ac-plate-drop", depth: 1 },
  { key: "bar", d: plates.bar, enter: "ac-plate-slide", depth: 0.6 },
  { key: "base", d: plates.base, enter: "ac-plate-lift", depth: 0.25 },
] as const;

/** Furthest drift at depth 1, in mark units (the mark is 256 wide). */
const RANGE_X = 12;
const RANGE_Y = 9;

interface AssemblingMarkProps {
  /** Accessible name, e.g. "Alex Corazza’s mark: three plates forming an A". */
  label: string;
  /** `lit-reversed` (default) for dark plates, `lit` for paper. */
  variant?: "lit" | "lit-reversed";
  /** Plates drift apart with the pointer. Default true. */
  parallax?: boolean;
  /** Where the pointer is tracked: the closest ancestor matching this selector, else the parent. */
  area?: string;
  className?: string;
  style?: CSSProperties;
}

export function AssemblingMark({
  label,
  variant = "lit-reversed",
  parallax = true,
  area = "section",
  className,
  style,
}: AssemblingMarkProps) {
  const root = useRef<SVGSVGElement>(null);
  const layers = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const svg = root.current;
    const zone = svg?.closest<HTMLElement>(area) ?? svg?.parentElement;
    if (!parallax || !svg || !zone) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Spring toward the pointer, -1..1 on each axis: stiffness 0.09, damping 0.7 per frame.
    let x = 0,
      y = 0,
      vx = 0,
      vy = 0,
      tx = 0,
      ty = 0,
      frame = 0;

    // Sizes change only on resize and scroll: measure then, not every frame.
    let rect = zone.getBoundingClientRect();
    const measure = () => {
      rect = zone.getBoundingClientRect();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(zone);
    addEventListener("scroll", measure, { passive: true });

    const step = () => {
      vx = (vx + (tx - x) * 0.09) * 0.7;
      vy = (vy + (ty - y) * 0.09) * 0.7;
      x += vx;
      y += vy;
      layers.current.forEach((g, i) => {
        // The door belongs to the base it's cut into.
        const d = order[Math.min(i, order.length - 1)].depth;
        g?.setAttribute(
          "transform",
          `translate(${(x * d * RANGE_X).toFixed(2)} ${(y * d * RANGE_Y).toFixed(2)})`
        );
      });
      const moving =
        Math.abs(vx) + Math.abs(vy) > 0.0005 ||
        Math.abs(tx - x) + Math.abs(ty - y) > 0.001;
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onMove = (e: PointerEvent) => {
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      wake();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      wake();
    };

    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      removeEventListener("scroll", measure);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
    };
  }, [parallax, area]);

  const plateFill =
    variant === "lit" ? "var(--ac-ink, #0A0A0B)" : "var(--ac-paper, #F4F4F2)";

  return (
    <svg
      ref={root}
      viewBox="0 0 256 256"
      className={className}
      style={{ overflow: "visible", ...style }}
      role="img"
      aria-label={label}
    >
      {order.map(({ key, d, enter }, i) => (
        <g
          key={key}
          ref={(el) => {
            layers.current[i] = el;
          }}
        >
          <path d={d} className={enter} fill={plateFill} />
        </g>
      ))}
      <g
        ref={(el) => {
          layers.current[order.length] = el;
        }}
      >
        <path d={doorPath} className="ac-door-on" fill="var(--ac-iride, #5B4CFF)" />
      </g>
    </svg>
  );
}
