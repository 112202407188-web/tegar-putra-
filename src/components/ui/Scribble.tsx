"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.65, 0.05, 0, 1] as const;

/* Original hand-drawn strokes. Each is drawn on when it scrolls into view. */
const PATHS = {
  loop: "M6 52c48-30 118-44 196-36 52 5 92 22 86 38-7 18-82 24-148 14-52-8-74-26-44-38 44-17 140-14 232-2",
  underline: "M4 30c62-14 140-20 214-14 38 3 70 9 96 6",
  swash: "M8 60C40 20 70 6 96 14c30 10 4 46 32 48 26 2 46-46 78-46 22 0 18 28 44 26 22-2 44-22 72-34",
} as const;

const VIEWBOX: Record<keyof typeof PATHS, string> = {
  loop: "0 0 330 80",
  underline: "0 0 320 44",
  swash: "0 0 330 72",
};

interface ScribbleProps {
  variant?: keyof typeof PATHS;
  className?: string;
  delay?: number;
  strokeWidth?: number;
}

export function Scribble({ variant = "loop", className, delay = 0.2, strokeWidth = 7 }: ScribbleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={VIEWBOX[variant]}
      fill="none"
      className={cn("pointer-events-none overflow-visible text-lime", className)}
    >
      <motion.path
        d={PATHS[variant]}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      />
    </svg>
  );
}
