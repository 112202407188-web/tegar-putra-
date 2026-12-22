import { SectionHeader } from "@/components/ui/SectionHeader";
import { Serif, Topography } from "@/components/ui/Type";
import { profile } from "@/data/profile";

interface LedgerEntry {
  period: string;
  role: string;
  organization: string;
  meta?: string;
  details: string[];
}

const experienceRows: LedgerEntry[] = profile.experience.map((item) => ({
  period: item.period,
  role: item.role,
  organization: item.type,
  details: item.responsibilities,
}));

const educationRows: LedgerEntry[] = profile.education.map((item) => ({
  period: `${item.period.start} — ${item.period.end}`,
  role: item.program,
  organization: `${item.institution} (${item.shortName}), ${item.location}`,
  meta: `Semester ${item.semester} · IPK ${item.gpa.display}`,
  details: item.highlights,
}));

const columns = "md:grid-cols-[11rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.4fr)]";

function LedgerGroup({ title, rows }: { title: string; rows: LedgerEntry[] }) {
  return (
    <div>
      <h3 className="eyebrow mb-4 flex items-baseline gap-2 text-cream">
        {title}
        <span className="text-olive">/ {String(rows.length).padStart(2, "0")}</span>
      </h3>
      <ul className="border-t border-cream/50">
        {rows.map((row) => (
          <li
            key={row.role}
            className={`group grid grid-cols-1 gap-x-6 gap-y-2 border-b border-line py-7 transition-colors duration-200 ease-editorial md:px-5 md:hover:rounded-2xl md:hover:border-transparent md:hover:bg-lime md:hover:text-forest ${columns}`}
          >
            <span className="font-serif text-2xl text-olive transition-colors duration-200 md:group-hover:text-forest">
              {row.period}
            </span>
            <span className="display text-[clamp(1.9rem,3vw,2.6rem)] leading-[0.92]">{row.role}</span>
            <span className="text-sm text-muted transition-colors duration-200 md:group-hover:text-forest">
              {row.organization}
              {row.meta && <span className="mt-1.5 block font-bold text-cream md:group-hover:text-forest">{row.meta}</span>}
            </span>
            <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-relaxed text-mist transition-colors duration-200 md:mt-0 md:group-hover:text-forest">
              {row.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.7em] h-0.5 w-3 shrink-0 bg-current opacity-70" />
                  {detail}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceEducationSection() {
  return (
    <section
      id="pengalaman"
      aria-labelledby="pengalaman-title"
      data-theme="dark"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-panel bg-forest pb-36 pt-24 text-cream lg:pb-44 lg:pt-32"
    >
      <Topography />
      <div className="shell relative">
        <SectionHeader
          index="05"
          label="Pengalaman & Pendidikan"
          headingId="pengalaman-title"
          align="center"
          title={[
            <>
              Rekam <Serif>Jejak</Serif>
            </>,
          ]}
        />

        <div className={`eyebrow mt-16 hidden gap-x-6 px-5 pb-3 text-muted md:grid ${columns}`} aria-hidden="true">
          <span>Tahun</span>
          <span>Peran</span>
          <span>Institusi</span>
          <span>Detail</span>
        </div>

        <div className="mt-10 space-y-16 md:mt-2">
          <LedgerGroup title="Pengalaman" rows={experienceRows} />
          <LedgerGroup title="Pendidikan" rows={educationRows} />
        </div>
      </div>
    </section>
  );
}
