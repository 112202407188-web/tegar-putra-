"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { KineticLabel, KineticLink } from "@/components/ui/KineticLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Topography } from "@/components/ui/Type";
import { activeSocials, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const EASE = [0.65, 0.05, 0, 1] as const;

export const NAV_ITEMS = [
  { label: "Karya", href: "#karya" },
  { label: "Proses", href: "#proses" },
  { label: "Profil", href: "#profil" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Kontak", href: "#kontak" },
] as const;

type Theme = "light" | "dark" | "night" | "lime";

/** Reads the data-theme of whatever section sits under the header line. */
function themeUnderHeader(probeY: number): Theme {
  const stack = document.elementsFromPoint(window.innerWidth / 2, probeY);
  for (const el of stack) {
    if (el.closest("[data-site-header]")) continue;
    const themed = el.closest<HTMLElement>("[data-theme]");
    if (themed) return (themed.dataset.theme as Theme) ?? "light";
  }
  return "light";
}

export function Navbar() {
  const [theme, setTheme] = useState<Theme>("light");
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { navigate, lockScroll } = useSmoothScroll();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Header colour follows the section underneath; active link follows the viewport centre.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setTheme(themeUnderHeader(40));
      const mid = window.innerHeight * 0.5;
      let current: string | null = null;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) current = item.href;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const button = menuButtonRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lockScroll(false);
      button?.focus({ preventScroll: true });
    };
  }, [menuOpen, lockScroll, closeMenu]);

  const goFromMenu = (href: string) => {
    lockScroll(false);
    setMenuOpen(false);
    navigate(href);
  };

  const shown: Theme = menuOpen ? "dark" : theme;
  const onDark = shown === "dark" || shown === "night";

  return (
    <>
      <header
        data-site-header
        data-theme={shown}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          onDark ? "text-cream" : "text-forest",
        )}
      >
        <a
          href="#konten"
          className="eyebrow absolute left-4 top-3 -translate-y-24 rounded-chip bg-lime px-3 py-2 text-forest focus:translate-y-0"
        >
          Lewati ke konten
        </a>

        <nav aria-label="Navigasi utama" className="shell flex h-20 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              if (menuOpen) goFromMenu("#top");
              else navigate("#top");
            }}
            aria-label="Tegar Putra Setiawan — kembali ke atas"
            className="flex flex-col leading-none"
          >
            <span className="font-serif text-[1.05rem] uppercase tracking-[-0.01em] sm:text-[1.2rem]">Tegar Putra</span>
            <span className="display text-[1.35rem] sm:text-[1.55rem]">Setiawan</span>
          </a>

          <div className="flex items-center gap-2.5">
            <MagneticButton
              href="#kontak"
              variant={shown === "lime" ? "forest" : "lime"}
              className="px-4 py-3 sm:px-5"
              onClick={() => menuOpen && goFromMenu("#kontak")}
            >
              <KineticLabel>Kolaborasi</KineticLabel>
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
            </MagneticButton>

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMenuOpen((open) => !open)}
              className="relative grid size-12 place-items-center rounded-chip border border-current transition-colors duration-200 hover:bg-current/10"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute right-0 top-0 h-0.5 bg-current transition-all duration-500 ease-swift",
                    menuOpen ? "top-[5px] w-5 rotate-45" : "w-3",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-0.5 bg-current transition-all duration-500 ease-swift",
                    menuOpen ? "bottom-[5px] w-5 -rotate-45" : "w-4",
                  )}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={drawerRef}
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu situs"
            data-theme="dark"
            className="fixed inset-0 z-40 overflow-y-auto bg-forest text-cream"
            initial={{ clipPath: "inset(0 0 100% 0 round 0 0 2.5rem 2.5rem)" }}
            animate={{ clipPath: "inset(0 0 0% 0 round 0 0 0rem 0rem)" }}
            exit={{ clipPath: "inset(0 0 100% 0 round 0 0 2.5rem 2.5rem)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Topography />
            <div className="shell relative grid min-h-full grid-cols-12 gap-x-6 gap-y-14 pb-10 pt-28 lg:pt-36">
              <ul className="col-span-12 lg:col-span-8">
                {NAV_ITEMS.map((item, i) => (
                  <li key={item.href} className="border-b border-line first:border-t">
                    <a
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        goFromMenu(item.href);
                      }}
                      aria-current={active === item.href ? "location" : undefined}
                      className="group/kinetic flex items-baseline justify-between gap-4 py-4 sm:py-5"
                    >
                      <span
                        className={cn(
                          "display text-[clamp(2.75rem,8vw,6.5rem)] transition-colors duration-200",
                          active === item.href ? "text-lime" : "group-hover/kinetic:text-lime",
                        )}
                      >
                        <KineticLabel className="leading-[0.95]">{item.label}</KineticLabel>
                      </span>
                      <span className="eyebrow text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="col-span-12 flex flex-col justify-end gap-10 lg:col-span-3 lg:col-start-10">
                <p className="eyebrow flex items-center gap-2 text-lime">
                  <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
                  {profile.availability}
                </p>
                <div>
                  <p className="eyebrow text-muted">Email</p>
                  <a href={`mailto:${profile.email}`} className="mt-2 block break-all text-lg font-semibold hover:text-lime">
                    {profile.email}
                  </a>
                </div>
                <div>
                  <p className="eyebrow text-muted">WhatsApp</p>
                  <a
                    href={profile.phone.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-lg font-semibold hover:text-lime"
                  >
                    {profile.phone.display}
                  </a>
                </div>
                {activeSocials.length > 0 && (
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {activeSocials.map((social) => (
                      <li key={social.label}>
                        <KineticLink href={social.url} external className="display text-2xl">
                          {social.label}
                        </KineticLink>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="eyebrow text-muted">
                  {profile.location.city}, {profile.location.region}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
