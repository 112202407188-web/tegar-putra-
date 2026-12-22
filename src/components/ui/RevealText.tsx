"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealTextProps {
  /** One entry per visual line. Each line is revealed from behind its own mask. */
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** "mount" for above-the-fold text, "inView" (default) for scroll reveals. */
  trigger?: "mount" | "inView";
}

/**
 * Masked line-by-line reveal. Lines slide up from behind an overflow-hidden
 * mask; with reduced motion, MotionConfig makes the transition instant.
 *
 * The in-view trigger lives on the (always visible) mask, not on the
 * translated line: an element pushed fully outside its clipping parent never
 * intersects the viewport, so observing it directly would never fire.
 */
export function RevealText({
  lines,
  as: Tag = "h2",
  id,
  className,
  lineClassName,
  delay = 0,
  trigger = "inView",
}: RevealTextProps) {
  const play =
    trigger === "mount"
      ? { animate: "shown" }
      : { whileInView: "shown", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => {
        const variants: Variants = {
          hidden: { y: "105%" },
          shown: { y: "0%", transition: { duration: 0.95, ease: EASE, delay: delay + i * 0.09 } },
        };
        return (
          <motion.span
            key={i}
            initial="hidden"
            {...play}
            className={cn("-mb-[0.1em] block overflow-hidden pb-[0.1em]", lineClassName)}
          >
            <motion.span className="block" variants={variants}>
              {line}
            </motion.span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
