"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

/**
 * Two stacked copies of a label inside an overflow-hidden mask.
 * On hover/focus of the nearest `group/kinetic` ancestor, the first copy
 * slides up and out while the second slides in from below.
 */
export function KineticLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden align-top leading-[1.25]", className)}>
      <span className="block transition-transform duration-500 ease-editorial group-hover/kinetic:-translate-y-full group-focus-visible/kinetic:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 block translate-y-full transition-transform duration-500 ease-editorial group-hover/kinetic:translate-y-0 group-focus-visible/kinetic:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

interface KineticLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> {
  href: string;
  children: ReactNode;
  /** Optional element rendered after the label (e.g. an icon). */
  trailing?: ReactNode;
  external?: boolean;
}

export function KineticLink({ href, children, trailing, external, className, onClick, ...rest }: KineticLinkProps) {
  const { navigate } = useSmoothScroll();
  const isHash = href.startsWith("#");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!isHash || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("group/kinetic inline-flex items-center gap-1.5", className)}
      {...rest}
    >
      <KineticLabel>{children}</KineticLabel>
      {trailing}
    </a>
  );
}
