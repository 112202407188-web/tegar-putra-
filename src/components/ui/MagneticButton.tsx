"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { MouseEvent, PointerEvent, ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/** Maximum travel toward the cursor, in px. */
const MAX_SHIFT = 6;
/** Critically damped (2·√(k·m) ≈ 20.4) so the spring never overshoots MAX_SHIFT. */
const SPRING = { stiffness: 260, damping: 22, mass: 0.4 };

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

const baseClass =
  "group/kinetic relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-chip text-sm font-bold uppercase tracking-[0.01em] transition-colors duration-200 ease-editorial disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  /** Lime CTA — the signature button. */
  lime: "bg-lime px-5 py-3.5 text-forest hover:bg-[#c3ee00]",
  /** For lime backgrounds, where a lime button would disappear. */
  forest: "bg-forest px-5 py-3.5 text-lime hover:bg-forest-2",
  /** Outline that follows the current text colour. */
  outline: "border border-current px-5 py-3.5 hover:bg-lime hover:border-lime hover:text-forest",
} as const;

export type MagneticVariant = keyof typeof variants;

interface CommonProps {
  children: ReactNode;
  className?: string;
  variant?: MagneticVariant;
  "aria-label"?: string;
}

interface AnchorProps extends CommonProps {
  href: string;
  external?: boolean;
  type?: never;
  disabled?: never;
  onClick?: () => void;
}

interface ButtonProps extends CommonProps {
  href?: undefined;
  external?: never;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

export function MagneticButton(props: AnchorProps | ButtonProps) {
  const { children, className, variant = "lime" } = props;
  const reduceMotion = useReducedMotion();
  const { navigate } = useSmoothScroll();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(clamp(dx) * MAX_SHIFT);
    y.set(clamp(dy) * MAX_SHIFT);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const shared = {
    className: cn(baseClass, variants[variant], className),
    style: { x: springX, y: springY },
    onPointerMove: handlePointerMove,
    onPointerLeave: reset,
    "aria-label": props["aria-label"],
  };

  if (props.href !== undefined) {
    const { href, external, onClick } = props;
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.();
      if (!href.startsWith("#") || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      navigate(href);
    };
    return (
      <motion.a
        href={href}
        onClick={handleClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...shared}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={props.type ?? "button"} disabled={props.disabled} onClick={props.onClick} {...shared}>
      {children}
    </motion.button>
  );
}
