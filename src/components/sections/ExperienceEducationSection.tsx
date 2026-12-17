import { Award, Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { educationList, experienceList } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";

// cuarta seccion: mi experiencia en el ayuntamiento de vera a la izquierda y mi linea de tiempo de formacion (daw, asir, cursos y scratch) a la derecha
// lee todos los datos desde src/data/experience.ts y es componente de servidor
export function ExperienceEducationSection() {
  return (
    <section
      id="trayectoria"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <MotionReveal>
        <SectionHeader
          index="03"
          eyebrow="Trayectoria"
          title="Experiencia &"
          accentWord="formación"
          description="Recorrido práctico en administración pública, formación superior en sistemas y especialización continua en seguridad y desarrollo."
        />
      </MotionReveal>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* izquierda: mi experiencia laboral */}
        <MotionReveal className="lg:col-span-6" delay={0.05}>
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-border-strong)] bg-[rgba(158,30,54,0.08)] text-[var(--accent-main)]">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Experiencia Laboral
            </h3>
          </div>

          <div className="space-y-6">
            {experienceList.map((exp) => (
              <article
                key={exp.id}
                className="card card-wine p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="font-display text-3xl font-medium text-[var(--text-primary)]">
                      {exp.organization}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-light)]">
                      {exp.role}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 text-xs text-[var(--text-secondary)]">
                    <MapPin className="h-3 w-3 text-[var(--accent-main)]" />
                    {exp.location}
                  </span>
                </div>

                {/* fechas en las que estuve */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.periods.map((period) => (
                    <span
                      key={period}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(22,101,74,0.25)] bg-[rgba(22,101,74,0.08)] px-3 py-1 font-mono-tech text-[11px] font-medium text-[var(--emerald-bright)]"
                    >
                      <Calendar className="h-3 w-3" />
                      {period}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {exp.summary}
                </p>

                {/* tareas que hice alli */}
                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-secondary)]">
                  {exp.responsibilities.map((task) => (
                    <li key={task} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-main)]" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </MotionReveal>

        {/* derecha: formacion, cursos y premio */}
        <MotionReveal className="lg:col-span-6" delay={0.12}>
          <div className="mb-5 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(22,101,74,0.3)] bg-[rgba(22,101,74,0.08)] text-[var(--emerald-bright)]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
              Formación, Cursos y Logros
            </h3>
          </div>

          {/* linea vertical que une todos los bloques de formacion */}
          <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-px before:bg-gradient-to-b before:from-[var(--accent-main)] before:via-[var(--wine-rich)] before:to-[var(--emerald-main)]">
            {educationList.map((item) => {
              const isAward = item.kind === "Reconocimiento";
              return (
                <article
                  key={item.id}
                  className={`card relative p-5 sm:p-6 ${
                    item.highlight ? "border-[var(--accent-border-strong)]" : ""
                  }`}
                >
                  {/* circulito de cada punto en la linea de tiempo */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg-page)] ${
                      isAward
                        ? "bg-[var(--accent-main)]"
                        : item.highlight
                          ? "bg-[var(--emerald-bright)]"
                          : "bg-[var(--wine-rich)]"
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] ${
                        isAward
                          ? "border border-[var(--accent-border-strong)] bg-[rgba(158,30,54,0.08)] text-[var(--accent-main)]"
                          : "border border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--emerald-bright)]"
                      }`}
                    >
                      {isAward ? <Award className="h-3 w-3" /> : null}
                      {item.kind}
                    </span>

                    <span className="font-mono-tech text-[11px] text-[var(--accent-muted)]">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="font-display mt-2.5 text-xl font-medium leading-snug text-[var(--text-primary)]">
                    {item.title}
                  </h4>

                  {item.institution ? (
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--accent-light)]">
                      {item.institution}
                    </p>
                  ) : null}

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
