import { plates } from "../mark.js";

export type Step = "design" | "build" | "launch";

const order: { step: Step; d: string }[] = [
  { step: "design", d: plates.pediment },
  { step: "build", d: plates.bar },
  { step: "launch", d: plates.base },
];

/**
 * The mark explaining the process: the active step's plate is Iride, the
 * others a neutral tint (.ac-step-plate in components.css). The only time the
 * plates may differ in colour. Cropped to the plates (no clear space).
 */
export function StepMark({
  active,
  className,
}: {
  active: Step | null;
  className?: string;
}) {
  return (
    <svg viewBox="22 20 212 212" className={className} aria-hidden>
      {order.map(({ step, d }) => (
        <path
          key={step}
          d={d}
          className="ac-step-plate"
          data-active={step === active ? "" : undefined}
        />
      ))}
    </svg>
  );
}
