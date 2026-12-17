import { Award, Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { listaExperiencia, listaFormacion } from "@/datos/trayectoria";

// Pagina /trayectoria con bloque destacado de contraste para experiencia y cronologia limpia para formacion
export default function PaginaTrayectoria() {
  return (
    <div className="entrada-pagina mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 md:pt-14">
      <header className="mb-10 border-b border-[var(--linea-suave)] pb-8">
        <p className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--burdeos)]">
          Trayectoria
        </p>
        <h1 className="fuente-titulo mt-2 text-4xl font-semibold text-[var(--texto-principal)] sm:text-5xl">
          Experiencia y{" "}
          <span className="italic text-[var(--burdeos)]">formación</span>
        </h1>
      </header>

      {/* Bloque 1: Experiencia laboral en tarjeta oscura de contraste */}
      <section aria-labelledby="titulo-experiencia">
        <div className="mb-5 flex items-center gap-2.5">
          <Briefcase className="h-4 w-4 text-[var(--burdeos)]" />
          <h2
            id="titulo-experiencia"
            className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--texto-principal)]"
          >
            Experiencia laboral
          </h2>
        </div>

        <div className="space-y-6">
          {listaExperiencia.map((exp) => (
            <article key={exp.id} className="panel-oscuro p-7 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-xs text-[#e7deda]">
                    <MapPin className="h-3.5 w-3.5 text-[#f09ca8]" />
                    {exp.ubicacion}
                  </span>

                  <h3 className="fuente-titulo mt-4 text-3xl font-semibold text-white sm:text-4xl">
                    {exp.entidad}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#f2bcc4]">
                    {exp.puesto}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.periodos.map((periodo) => (
                      <span
                        key={periodo}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1 fuente-mono text-xs text-[#e8f5ef]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#6cd4a5]" />
                        {periodo}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#d6ccc8]">
                    {exp.resumen}
                  </p>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-8">
                  <p className="mb-4 fuente-mono text-[11px] uppercase tracking-[0.16em] text-[#cbbeb8]">
                    Funciones principales
                  </p>
                  <ul className="space-y-2.5 text-sm text-[#f0e9e5]">
                    {exp.funciones.map((tarea) => (
                      <li key={tarea} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e05669]" />
                        <span>{tarea}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.etiquetas.map((etiqueta) => (
                      <span
                        key={etiqueta}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 fuente-mono text-[11px] text-[#e7deda]"
                      >
                        {etiqueta}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bloque 2: Formacion academica, cursos y premios en formato tabla/cronologia limpia */}
      <section aria-labelledby="titulo-formacion" className="mt-14">
        <div className="mb-5 flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-[var(--verde-bosque)]" />
          <h2
            id="titulo-formacion"
            className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--texto-principal)]"
          >
            Formación, cursos y reconocimientos
          </h2>
        </div>

        <div className="panel overflow-hidden divide-y divide-[var(--linea-suave)]">
          {listaFormacion.map((item) => {
            const esPremio = item.tipo === "Reconocimiento";
            return (
              <article
                key={item.id}
                className="grid gap-3 p-6 transition-colors hover:bg-[var(--fondo-pagina)]/60 sm:grid-cols-12 sm:gap-6 sm:p-7"
              >
                <div className="sm:col-span-4">
                  <p className="fuente-mono text-xs font-medium text-[var(--texto-principal)]">
                    {item.fecha}
                  </p>
                  <span
                    className={`mt-2 inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 fuente-mono text-[10px] uppercase tracking-[0.12em] ${
                      esPremio
                        ? "bg-[var(--burdeos-suave)] text-[var(--burdeos)]"
                        : item.destacado
                          ? "bg-[var(--verde-suave)] text-[var(--verde-bosque)]"
                          : "bg-[var(--fondo-pagina)] text-[var(--texto-suave)]"
                    }`}
                  >
                    {esPremio ? <Award className="h-3 w-3" /> : null}
                    {item.tipo}
                  </span>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="fuente-titulo text-2xl font-semibold leading-snug text-[var(--texto-principal)]">
                    {item.titulo}
                  </h3>
                  {item.centro ? (
                    <p className="mt-0.5 fuente-mono text-xs text-[var(--burdeos)]">
                      {item.centro}
                    </p>
                  ) : null}
                  <p className="mt-2 text-sm leading-relaxed text-[var(--texto-secundario)]">
                    {item.descripcion}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
