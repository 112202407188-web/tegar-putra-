"use client";

import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { KineticLabel } from "@/components/ui/KineticLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Topography } from "@/components/ui/Type";
import { categoryLabels, type PortfolioWork } from "@/data/works";
import { cn, isSvg, toAspectRatio } from "@/lib/utils";

const EASE = [0.65, 0.05, 0, 1] as const;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

interface WorkModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  return <AnimatePresence>{work && <WorkDrawer key={work.id} work={work} onClose={onClose} />}</AnimatePresence>;
}

function WorkDrawer({ work, onClose }: { work: PortfolioWork; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { lockScroll } = useSmoothScroll();
  const titleId = `work-modal-title-${work.id}`;
  const isWide = work.aspectRatio === "16/10";

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lockScroll(false);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [lockScroll, onClose]);

  return (
    <div className="fixed inset-0 z-[70]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-night/70"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-theme="dark"
        className="absolute inset-y-0 right-0 flex w-full flex-col overflow-hidden bg-forest text-cream md:w-[min(820px,94vw)] md:rounded-l-panel"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <Topography className="opacity-70" />

        <div className="relative flex h-20 shrink-0 items-center justify-between border-b border-line px-5 sm:px-10">
          <p className="eyebrow flex gap-3 text-muted">
            <span className="text-lime">No. {work.index}</span>
            <span>{categoryLabels[work.category]}</span>
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="group/kinetic eyebrow inline-flex items-center gap-2 rounded-chip border border-current px-3.5 py-2.5 transition-colors hover:bg-lime hover:text-forest hover:border-lime"
          >
            <KineticLabel>Tutup</KineticLabel>
            <X aria-hidden="true" size={14} strokeWidth={2} />
          </button>
        </div>

        <div data-lenis-prevent className="relative flex-1 overflow-y-auto overscroll-contain">
          <div
            className={cn(
              "grid gap-10 px-5 py-10 sm:px-10",
              !isWide && "md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-12",
            )}
          >
            <figure className="md:sticky md:top-0 md:self-start">
              <div
                className="relative w-full overflow-hidden rounded-2xl bg-forest-2"
                style={{ aspectRatio: toAspectRatio(work.aspectRatio) }}
              >
                {work.previewVideo ? (
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={work.previewVideo}
                    poster={work.coverImage}
                    controls
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image
                    src={work.coverImage}
                    alt={`Visual karya: ${work.title}`}
                    fill
                    sizes="(min-width: 768px) 340px, 100vw"
                    className="object-cover"
                    unoptimized={isSvg(work.coverImage)}
                  />
                )}
              </div>
              <figcaption className="eyebrow mt-3 flex justify-between text-muted">
                <span>{work.platform.join(" / ")}</span>
                <span>{work.aspectRatio.replace("/", ":")}</span>
              </figcaption>
            </figure>

            <div>
              {work.isSample && (
                <p className="eyebrow mb-6 inline-block rounded-full border border-line px-3 py-1.5 text-muted">
                  Entri contoh — struktur studi kasus
                </p>
              )}
              <h2 id={titleId} className="display text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[0.9]">
                {work.title}
              </h2>

              <dl className="mt-8 grid grid-cols-2 border-y border-line">
                <div className="py-4 pr-4">
                  <dt className="eyebrow text-muted">Klien</dt>
                  <dd className="mt-1.5 font-semibold">{work.client}</dd>
                </div>
                <div className="border-l border-line py-4 pl-4">
                  <dt className="eyebrow text-muted">Tahun</dt>
                  <dd className="mt-1.5 font-serif text-2xl text-olive">{work.year}</dd>
                </div>
              </dl>

              <DetailBlock label="Client Brief">{work.brief}</DetailBlock>
              <DetailBlock label="Konsep & Eksekusi">{work.execution}</DetailBlock>
              <DetailBlock label="Proses Publikasi">{work.publishing}</DetailBlock>

              <div className="mt-9">
                <h3 className="eyebrow text-muted">Deliverables</h3>
                <ul className="mt-3 border-t border-line">
                  {work.deliverables.map((item, i) => (
                    <li key={item} className="flex gap-4 border-b border-line py-3 text-[0.95rem]">
                      <span className="font-bold text-olive">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <h3 className="eyebrow text-muted">Tools</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {work.tools.map((tool) => (
                    <li key={tool} className="eyebrow rounded-full bg-lime px-3 py-1.5 text-forest">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {work.externalUrl && (
                <MagneticButton href={work.externalUrl} external className="mt-10">
                  <KineticLabel>Lihat konten asli</KineticLabel>
                  <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
                </MagneticButton>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DetailBlock({ label, children }: { label: string; children: string }) {
  return (
    <div className="mt-9">
      <h3 className="eyebrow text-muted">{label}</h3>
      <p className="mt-3 text-[1rem] leading-relaxed text-mist">{children}</p>
    </div>
  );
}
