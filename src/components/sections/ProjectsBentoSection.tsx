import { ArrowUpRight, Clock, Code2, ExternalLink, Layers } from "lucide-react";
import { projectsData } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { ProjectItem } from "@/types/portfolio";

// tercera seccion: proyectos y casos practicos en una rejilla bento de 12 columnas
// no lleva use client porque solo pinta los datos de src/data/projects.ts (es componente de servidor)

// elige cuantas columnas ocupa cada tarjeta en escritorio segun su tamaño
function getCardSpan(size: ProjectItem["size"]) {
  switch (size) {
    case "featured":
      return "lg:col-span-7";
    case "tall":
      return "lg:col-span-5";
    case "standard":
      return "lg:col-span-5";
    case "wide":
      return "lg:col-span-7";
  }
}

// aplica el color de fondo (rojo vino, verde esmeralda o azul noche) a cada tarjeta
function getCardVariant(accent: ProjectItem["accent"]) {
  switch (accent) {
    case "wine":
      return "card card-wine";
    case "emerald":
      return "card card-emerald";
    default:
      return "card";
  }
}

export function ProjectsBentoSection() {
  return (
    <section
      id="proyectos"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <MotionReveal>
        <SectionHeader
          index="02"
          eyebrow="Proyectos & Experiencia Aplicada"
          title="Casos prácticos &"
          accentWord="proyectos"
          description="Áreas y proyectos en los que aplico mis conocimientos de sistemas, redes, ciberseguridad, automatización y desarrollo web."
        />
      </MotionReveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {projectsData.map((project, index) => (
          <MotionReveal
            key={project.id}
            delay={index * 0.08}
            className={getCardSpan(project.size)}
          >
            <article
              className={`${getCardVariant(
                project.accent
              )} group flex h-full flex-col justify-between p-7 sm:p-8`}
            >
              <div>
                {/* arriba de la tarjeta: categoria y estado */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent-main)]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-white px-3 py-1 font-mono-tech text-[10px] text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald-bright)]" />
                    {project.status}
                  </span>
                </div>

                {/* nombre del proyecto */}
                <h3 className="font-display mt-4 text-2xl font-medium leading-tight text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-light)] sm:text-3xl">
                  {project.title}
                </h3>

                {/* explicacion del problema y como se resuelve */}
                <div className="mt-5 space-y-4 text-sm leading-relaxed">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-muted)]">
                      Problema resuelto
                    </p>
                    <p className="mt-1.5 text-[var(--text-secondary)]">
                      {project.problem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-4">
                    <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--emerald-bright)]">
                      <Layers className="h-3 w-3" />
                      Enfoque &amp; solución
                    </p>
                    <p className="mt-1.5 text-[var(--text-secondary)]">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* lista de puntos destacados si el proyecto tiene */}
                {project.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-muted)]">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-main)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {/* parte baja con las tecnologias y los botones de repo/demo */}
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border-strong)] bg-[var(--wine-rich)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--wine-deep)]"
                    >
                      <Code2 className="h-3.5 w-3.5 text-white/90" />
                      <span>Ver repositorio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3.5 py-1.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent-muted)]" />
                      Repositorio próximamente
                    </span>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(22,101,74,0.3)] bg-[rgba(22,101,74,0.08)] px-4 py-2 text-xs font-medium text-[var(--emerald-bright)] transition-colors hover:border-[var(--emerald-bright)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Demo en vivo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
