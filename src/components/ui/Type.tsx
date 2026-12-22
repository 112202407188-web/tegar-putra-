import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Serif accent word inside a bold sans display line.
 * Colour follows the section theme (olive on dark, forest on light).
 */
export function Serif({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("font-serif font-normal tracking-[-0.025em] text-word", className)}>
      {children}
    </span>
  );
}

/** Small bold uppercase label with an optional index, e.g. "(02) Karya Terpilih". */
export function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-2 text-muted", className)}>
      {index && <span>({index})</span>}
      <span>{children}</span>
    </p>
  );
}

const FADES = {
  bottom: "linear-gradient(to bottom, #000 55%, transparent)",
  top: "linear-gradient(to top, #000 55%, transparent)",
} as const;

/** Topographic contour layer. Place inside a `relative` section. */
export function Topography({ className, fade }: { className?: string; fade?: keyof typeof FADES }) {
  if (!fade) return <div aria-hidden="true" className={cn("topo absolute inset-0", className)} />;
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ maskImage: FADES[fade], WebkitMaskImage: FADES[fade] }}
    >
      <div className="topo absolute inset-0" />
    </div>
  );
}
