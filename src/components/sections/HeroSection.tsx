import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { KineticLabel, KineticLink } from "@/components/ui/KineticLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { Scribble } from "@/components/ui/Scribble";
import { Eyebrow, Serif, Topography } from "@/components/ui/Type";
import { profile } from "@/data/profile";

const education = profile.education[0];

/** Background-removed portrait (transparent PNG), 613 × 956. */
const PORTRAIT = { src: "/images/portrait.png", width: 613, height: 956 };

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      data-theme="light"
      className="relative overflow-hidden bg-cream pt-28 text-forest lg:min-h-[100svh] lg:pb-28 lg:pt-32"
    >
      <Topography />

      <div className="shell relative z-10 grid grid-cols-12 gap-x-4 sm:gap-x-6">
        <div className="col-span-12 flex flex-col lg:col-span-7">
          <Eyebrow index="00">Content Creator &amp; S1 Sistem Informasi — {profile.location.city}</Eyebrow>

          <div className="relative mt-8">
            <RevealText
              as="h1"
              id="hero-title"
              trigger="mount"
              delay={0.15}
              lines={["Tegar Putra", <Serif key="s">Setiawan</Serif>]}
              className="display text-[clamp(3rem,12.5vw,7rem)] lg:text-[min(7.4vw,8rem)]"
            />
            <Scribble
              variant="underline"
              delay={1}
              strokeWidth={9}
              className="absolute -bottom-3 left-0 w-[min(62%,30rem)] text-[#c6ee00]"
            />
          </div>

          <p className="mt-12 max-w-[34rem] text-lg leading-relaxed text-muted">
            Content creator freelance di {profile.location.city} yang membuat konten promosi short-form dan fotografi untuk
            brand — dari brief dan konsep, produksi, hingga publikasi di TikTok dan Instagram.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <MagneticButton href="#kontak">
              <KineticLabel>Ajukan Kolaborasi</KineticLabel>
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} />
            </MagneticButton>
            <KineticLink
              href="#karya"
              className="border-b-2 border-forest pb-1 text-sm font-bold uppercase"
              trailing={<ArrowDownRight aria-hidden="true" size={16} strokeWidth={2} />}
            >
              Lihat Karya
            </KineticLink>
          </div>

          {/* Status card — a small framed "legend" in the spirit of a race programme. */}
          <dl className="relative mt-14 grid max-w-md grid-cols-[1.35fr_1fr_1fr] rounded-2xl border border-forest/80 bg-cream/70 px-4 pb-4 pt-6 sm:px-5">
            <p className="eyebrow absolute -top-2.5 left-4 flex items-center gap-2 bg-cream px-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-forest" />
              {profile.availability}
            </p>
            {[
              { label: "Studi", value: education.shortName },
              { label: "Semester", value: String(education.semester).padStart(2, "0") },
              { label: "IPK", value: education.gpa.display },
            ].map((fact, i) => (
              <div key={fact.label} className={i > 0 ? "border-l border-line pl-3 sm:pl-4" : "pr-3"}>
                <dt className="eyebrow text-muted">{fact.label}</dt>
                <dd className="display mt-2 text-[1.6rem] sm:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/*
        Cut-out portrait. Mobile: in flow under the text. Desktop: anchored to the
        bottom-right edge so the next section's rounded panel slices across the waist.
      */}
      <figure className="relative mx-auto mt-14 w-[min(86%,26rem)] lg:absolute lg:bottom-0 lg:right-[3%] lg:mx-0 lg:mt-0 lg:w-[min(36vw,600px)]">
        <Image
          src={PORTRAIT.src}
          alt="Potret Tegar Putra Setiawan"
          width={PORTRAIT.width}
          height={PORTRAIT.height}
          preload
          sizes="(min-width: 1024px) 36vw, 86vw"
          className="block h-auto w-full select-none"
        />
        <figcaption className="absolute left-0 top-[34%] flex -translate-x-1/4 flex-col gap-2 sm:-translate-x-1/2">
          <span className="eyebrow rounded-chip border border-forest bg-cream px-3 py-2">LOC: {profile.location.code}</span>
          <span className="eyebrow self-start rounded-chip bg-lime px-3 py-2 text-forest">
            GPA: {education.gpa.value}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
