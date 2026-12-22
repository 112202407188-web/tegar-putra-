import type { ReactNode } from "react";
import { RevealText } from "@/components/ui/RevealText";
import { Eyebrow } from "@/components/ui/Type";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  /** One entry per line. Mix bold sans text with <Serif> accent words. */
  title: ReactNode[];
  headingId: string;
  intro?: ReactNode;
  align?: "left" | "center";
  /** Rendered next to / around the heading, e.g. a <Scribble>. */
  decoration?: ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  headingId,
  intro,
  align = "left",
  decoration,
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <header className={cn("flex flex-col", centered ? "items-center text-center" : "items-start", className)}>
      <Eyebrow index={index}>{label}</Eyebrow>
      <div className="relative mt-6">
        <RevealText
          as="h2"
          id={headingId}
          lines={title}
          className="display text-[clamp(3rem,8.4vw,8rem)]"
        />
        {decoration}
      </div>
      {intro && (
        <p className={cn("mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg", centered && "mx-auto")}>
          {intro}
        </p>
      )}
    </header>
  );
}
