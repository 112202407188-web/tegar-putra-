"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

/** Anchor scroll offset. The header is a transparent overlay and sections carry their own top padding. */
export const HEADER_OFFSET = 0;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type ScrollTarget = number | string | HTMLElement;

interface SmoothScrollContextValue {
  /** Scroll to a y-offset, a CSS selector / hash, or an element. */
  scrollTo: (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => void;
  /** Handle an in-page hash link (`#karya`, `#top`) and keep the URL in sync. */
  navigate: (hash: string) => void;
  /** Freeze page scroll while a modal or drawer is open. */
  lockScroll: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>.");
  }
  return ctx;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    let rafId = 0;

    const loop = (time: number) => {
      lenisRef.current?.raf(time);
      rafId = requestAnimationFrame(loop);
    };

    const create = () => {
      if (lenisRef.current) return;
      lenisRef.current = new Lenis({
        lerp: 0.09,
        duration: 1.15,
        smoothWheel: true,
      });
      rafId = requestAnimationFrame(loop);
    };

    const destroy = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

    // Reduced-motion users get native scrolling: Lenis is never instantiated.
    if (!media.matches) create();

    const onPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) destroy();
      else create();
    };

    media.addEventListener("change", onPreferenceChange);
    return () => {
      media.removeEventListener("change", onPreferenceChange);
      destroy();
    };
  }, []);

  const scrollTo = useCallback<SmoothScrollContextValue["scrollTo"]>(
    (target, { offset = -HEADER_OFFSET, immediate = false } = {}) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { offset: typeof target === "number" ? 0 : offset, immediate });
        return;
      }

      const reduce = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      const behavior: ScrollBehavior = reduce || immediate ? "auto" : "smooth";

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior });
        return;
      }

      const element = typeof target === "string" ? document.querySelector(target) : target;
      if (element instanceof HTMLElement) {
        const top = element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior });
      }
    },
    [],
  );

  const navigate = useCallback<SmoothScrollContextValue["navigate"]>(
    (hash) => {
      if (hash === "#top" || hash === "#") {
        scrollTo(0);
        window.history.replaceState(null, "", window.location.pathname);
        return;
      }
      scrollTo(hash);
      window.history.replaceState(null, "", hash);
    },
    [scrollTo],
  );

  const lockScroll = useCallback<SmoothScrollContextValue["lockScroll"]>((locked) => {
    const lenis = lenisRef.current;
    if (locked) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, []);

  const value = useMemo(() => ({ scrollTo, navigate, lockScroll }), [scrollTo, navigate, lockScroll]);

  return (
    <SmoothScrollContext.Provider value={value}>
      {/* "user" makes every Motion transform/layout animation instant under reduced motion. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
