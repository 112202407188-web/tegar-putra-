"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Scribble } from "@/components/ui/Scribble";
import { Eyebrow, Topography } from "@/components/ui/Type";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/**
 * Statement built only from CV facts: promotional content, client/audience fit,
 * brief → publication, and the career objective's "disiplin, jujur, bertanggung jawab".
 * Words wrapped in *asterisks* render as serif accents.
 */
const STATEMENT =
  "Membuat *konten* promosi yang sesuai target *audiens* — dari brief hingga *publikasi* — dengan kerja yang *disiplin,* jujur, dan bertanggung jawab.";

const WORDS = STATEMENT.split(" ").map((raw) => ({
  text: raw.replace(/\*/g, ""),
  serif: raw.startsWith("*"),
}));

function Word({
  children,
  serif,
  progress,
  range,
}: {
  children: string;
  serif: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={cn("scroll-word inline-block", serif && "font-serif font-normal tracking-[-0.02em] text-olive")}
    >
      {children}
    </motion.span>
  );
}

export function ManifestoSection() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.65"] });

  return (
    <section
      aria-label="Pernyataan"
      data-theme="dark"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-panel bg-forest py-28 text-cream lg:py-40"
    >
      <Topography />
      <div className="shell relative flex flex-col items-center text-center">
        <Eyebrow>
          {profile.role} · {profile.location.city}
        </Eyebrow>

        <p
          ref={ref}
          className="display mt-10 max-w-[19ch] text-[clamp(2.4rem,6.4vw,6.25rem)] leading-[0.92] sm:max-w-[22ch]"
        >
          {WORDS.map((word, i) => (
            <span key={i}>
              <Word serif={word.serif} progress={scrollYProgress} range={[i / WORDS.length, (i + 1) / WORDS.length]}>
                {word.text}
              </Word>{" "}
            </span>
          ))}
        </p>

        <Scribble variant="swash" className="mt-10 w-48 sm:w-64" delay={0.4} />
      </div>
    </section>
  );
}
