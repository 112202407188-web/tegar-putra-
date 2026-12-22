"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Serif } from "@/components/ui/Type";
import { WorkModal } from "@/components/ui/WorkModal";
import { categoryLabels, works, type PortfolioWork, type WorkCategory } from "@/data/works";
import { cn, isSvg, toAspectRatio } from "@/lib/utils";

const EASE = [0.65, 0.05, 0, 1] as const;

type Filter = "all" | WorkCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "promotion", label: categoryLabels.promotion },
  { id: "short-video", label: categoryLabels["short-video"] },
  { id: "editorial-photo", label: categoryLabels["editorial-photo"] },
];

type CursorLabel = "LIHAT" | "PUTAR";

/** Card silhouette: a stepped notch along the bottom edge holds the index tab. */
const NOTCH = "polygon(0 0, 100% 0, 100% 100%, calc(40% + 28px) 100%, 40% calc(100% - 48px), 0 calc(100% - 48px))";

export function WorksSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cursorLabel, setCursorLabel] = useState<CursorLabel | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pillX = useSpring(pointerX, { stiffness: 500, damping: 40, mass: 0.3 });
  const pillY = useSpring(pointerY, { stiffness: 500, damping: 40, mass: 0.3 });

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? works : works.filter((work) => work.category === filter)),
    [filter],
  );
  const counts = useMemo(() => {
    const map: Record<Filter, number> = { all: works.length, promotion: 0, "short-video": 0, "editorial-photo": 0 };
    works.forEach((work) => (map[work.category] += 1));
    return map;
  }, []);

  const selected = works.find((work) => work.id === selectedId) ?? null;
  const closeModal = useCallback(() => setSelectedId(null), []);

  const openWork = (id: string) => {
    setCursorLabel(null);
    setSelectedId(id);
  };

  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
  };

  return (
    <section
      id="karya"
      aria-labelledby="karya-title"
      data-theme="night"
      className="relative z-20 -mt-10 rounded-t-panel bg-night py-24 text-cream lg:py-32"
    >
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="02"
            label="Karya Terpilih"
            headingId="karya-title"
            title={["Karya", <Serif key="s">Terpilih</Serif>]}
          />
          <p className="max-w-md text-base leading-relaxed text-muted lg:pb-3 lg:text-right">
            Konten promosi produk dan jasa, video short-form, serta fotografi editorial. Pilih karya untuk melihat brief,
            konsep, tools, dan proses publikasinya.
          </p>
        </div>

        <div role="group" aria-label="Filter kategori karya" className="mt-14 flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setCursorLabel(null);
                  setFilter(item.id);
                }}
                className={cn(
                  "relative isolate rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300",
                  isActive ? "border-lime text-forest" : "border-line text-mist hover:border-mist",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="works-filter-pill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-lime"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                )}
                {item.label}
                <sup className="ml-1 text-[0.625rem] font-bold">{String(counts[item.id]).padStart(2, "0")}</sup>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={filter}
            onPointerMove={finePointer ? trackPointer : undefined}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            {visible.map((work) => (
              <li key={work.id} className="mb-5 break-inside-avoid">
                <WorkCard work={work} finePointer={finePointer} onOpen={openWork} onHoverChange={setCursorLabel} />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {finePointer && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[60]"
          style={{ x: pillX, y: pillY }}
        >
          <motion.span
            className="eyebrow block -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime px-4 py-2.5 text-forest"
            initial={false}
            animate={{ opacity: cursorLabel ? 1 : 0, scale: cursorLabel ? 1 : 0.5 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {cursorLabel ?? "LIHAT"}
          </motion.span>
        </motion.div>
      )}

      <WorkModal work={selected} onClose={closeModal} />
    </section>
  );
}

interface WorkCardProps {
  work: PortfolioWork;
  finePointer: boolean;
  onOpen: (id: string) => void;
  onHoverChange: (label: CursorLabel | null) => void;
}

function WorkCard({ work, finePointer, onOpen, onHoverChange }: WorkCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleEnter = () => {
    onHoverChange(work.previewVideo ? "PUTAR" : "LIHAT");
    videoRef.current?.play().catch(() => {
      /* Autoplay can be refused; the cover image stays visible. */
    });
  };

  const handleLeave = () => {
    onHoverChange(null);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <article
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      className={cn(
        "group/card relative rounded-2xl outline-offset-4 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime has-[:focus-visible]:outline-solid",
        finePointer && "cursor-none",
      )}
    >
      <div
        className="rounded-2xl bg-night-2 p-2.5 transition-colors duration-300 group-hover/card:bg-[#232325]"
        style={{ clipPath: NOTCH }}
      >
        <div
          className="relative w-full overflow-hidden rounded-xl bg-forest"
          style={{ aspectRatio: toAspectRatio(work.aspectRatio) }}
        >
          <Image
            src={work.coverImage}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover/card:scale-[1.04]"
            unoptimized={isSvg(work.coverImage)}
          />
          {work.previewVideo && (
            <video
              ref={videoRef}
              src={work.previewVideo}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-700 ease-editorial group-hover/card:scale-[1.04] group-hover/card:opacity-100"
            />
          )}
          {work.isSample && (
            <span className="eyebrow pointer-events-none absolute right-3 top-3 rounded-full bg-night/85 px-2.5 py-1.5 text-mist">
              Contoh
            </span>
          )}
        </div>
        <div className="flex h-[48px] items-center justify-end gap-3 pl-[calc(40%+36px)] pr-2 text-sm">
          <span className="font-semibold text-mist">No. {work.index}</span>
          <span className="font-bold text-lime">{work.year}</span>
        </div>
      </div>

      <h3 className="mt-3 px-1 text-lg font-bold uppercase leading-tight tracking-[-0.01em]">
        <button
          type="button"
          onClick={() => onOpen(work.id)}
          className="text-left after:absolute after:inset-0 focus-visible:outline-none"
          aria-haspopup="dialog"
        >
          {work.title}
        </button>
      </h3>
      <p className="mt-1 px-1 text-sm text-muted">
        {categoryLabels[work.category]} — {work.platform.join(" / ")}
      </p>
    </article>
  );
}
