import { ArrowUpRight, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { KineticLabel } from "@/components/ui/KineticLink";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { Serif, Topography } from "@/components/ui/Type";
import { profile } from "@/data/profile";

const pad = (n: number) => String(n).padStart(2, "0");

function Group({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow flex justify-between border-b border-cream/60 pb-3 text-cream">
        <span>{title}</span>
        <span className="text-olive">{pad(count)}</span>
      </h3>
      <ul>{children}</ul>
    </div>
  );
}

export function AboutSkillsSection() {
  const { skills } = profile;

  return (
    <section id="profil" aria-labelledby="profil-title" data-theme="light" className="relative bg-cream pb-32 pt-8 text-forest lg:pb-44">
      <div className="shell grid grid-cols-12 gap-x-4 gap-y-16 sm:gap-x-6">
        <div className="col-span-12 lg:col-span-6">
          <p className="eyebrow flex items-center gap-2">
            <UserRound aria-hidden="true" size={14} strokeWidth={2} />
            (04) Profil &amp; Kapabilitas
          </p>

          <RevealText
            as="h2"
            id="profil-title"
            lines={["Kreatif di", "depan kamera,", <Serif key="a">terstruktur</Serif>, <Serif key="b">di balik layar.</Serif>]}
            className="display mt-6 text-[clamp(2.75rem,6.2vw,6rem)]"
          />

          <p className="mt-10 max-w-xl text-lg leading-relaxed">{profile.summary}</p>

          <div className="mt-12 max-w-xl border-t-2 border-forest pt-6">
            <h3 className="eyebrow text-muted">Tujuan Karir</h3>
            <p className="mt-4 font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.15] tracking-[-0.015em]">
              {profile.careerObjective}
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Disiplin", "Jujur", "Bertanggung jawab"].map((value) => (
                <li key={value} className="eyebrow rounded-full border border-forest px-3 py-1.5">
                  {value}
                </li>
              ))}
            </ul>
          </div>

          <MagneticButton href="#kontak" className="mt-12">
            <KineticLabel>Ajukan Kolaborasi</KineticLabel>
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={2} />
          </MagneticButton>
        </div>

        <div
          data-theme="dark"
          className="relative col-span-12 self-start overflow-hidden rounded-panel bg-forest p-6 text-cream sm:p-10 lg:col-span-6 lg:col-start-7 lg:mt-24"
        >
          <Topography />
          <div className="relative space-y-12">
            <Group title="Tools" count={skills.tools.length}>
              {skills.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="group flex items-baseline justify-between gap-4 border-b border-line py-4"
                >
                  <span className="display text-[clamp(2rem,4vw,3.25rem)] transition-colors duration-200 group-hover:text-lime">
                    {tool.name}
                  </span>
                  <span className="eyebrow text-right text-muted">{tool.use}</span>
                </li>
              ))}
            </Group>

            <Group title="Hard Skills" count={skills.hard.length}>
              {skills.hard.map((skill, i) => (
                <li key={skill} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3.5">
                  <span className="font-bold text-olive">{pad(i + 1)}</span>
                  <span className="font-semibold">{skill}</span>
                </li>
              ))}
            </Group>

            <Group title="Soft Skills" count={skills.soft.length}>
              {skills.soft.map((skill, i) => (
                <li key={skill} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-3.5">
                  <span className="font-bold text-olive">{pad(i + 1)}</span>
                  <span className="font-semibold">{skill}</span>
                </li>
              ))}
            </Group>
          </div>
        </div>
      </div>
    </section>
  );
}
