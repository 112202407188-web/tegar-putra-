import { Scribble } from "@/components/ui/Scribble";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Serif, Topography } from "@/components/ui/Type";
import { profile } from "@/data/profile";

export function WorkflowSection() {
  return (
    <section
      id="proses"
      aria-labelledby="proses-title"
      data-theme="light"
      className="relative z-30 -mt-10 overflow-hidden rounded-t-panel bg-cream py-24 text-forest lg:py-32"
    >
      <Topography fade="bottom" />
      <div className="shell relative">
        <SectionHeader
          index="03"
          label="Alur Kerja"
          headingId="proses-title"
          align="center"
          title={[
            <>
              Dari <Serif>Brief</Serif>
            </>,
            <>
              Hingga <Serif>Publikasi</Serif>
            </>,
          ]}
          intro="Setiap konten melewati empat tahap yang sama — agar hasilnya sesuai kebutuhan klien, tepat untuk audiensnya, dan tayang sesuai rencana."
          decoration={
            <Scribble
              variant="loop"
              delay={0.6}
              strokeWidth={4.5}
              className="absolute -right-6 bottom-[-0.35em] w-[58%] text-[#c6ee00] sm:-right-10"
            />
          }
        />

        <ol className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {profile.workflow.map((step) => (
            <li
              key={step.index}
              className="group flex flex-col rounded-[1.75rem] border border-line bg-cream p-6 transition-colors duration-300 ease-editorial hover:border-forest hover:bg-forest hover:text-cream lg:min-h-[25rem] lg:p-7"
            >
              <span className="display grid size-12 place-items-center rounded-chip bg-lime text-lg text-forest">
                {step.index}
              </span>
              <h3 className="display mt-12 text-[2.1rem] leading-[0.9] lg:mt-auto">{step.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted transition-colors duration-300 group-hover:text-sage">
                {step.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.tools.map((tool) => (
                  <li
                    key={tool}
                    className="eyebrow rounded-full border border-current/30 px-2.5 py-1 transition-colors duration-300"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
