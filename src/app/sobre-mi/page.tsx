import Link from "next/link";
import { ArrowRight, Car, Globe } from "lucide-react";
import { datosPerfil } from "@/datos/perfil";
import { pilaresTrabajo } from "@/datos/habilidades";
import { PanelHabilidades } from "@/componentes/PanelHabilidades";

// Pagina /sobre-mi con mi presentacion, ficha personal, habilidades interactivas y forma de trabajar
export default function PaginaSobreMi() {
  return (
    <div className="entrada-pagina mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 md:pt-14">
      {/* Cabecera de pagina */}
      <header className="border-b border-[var(--linea-suave)] pb-8">
        <p className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--burdeos)]">
          Sobre mí
        </p>
        <h1 className="fuente-titulo mt-2 text-4xl font-semibold text-[var(--texto-principal)] sm:text-5xl">
          Perfil técnico, método y{" "}
          <span className="italic text-[var(--burdeos)]">aprendizaje continuo</span>
        </h1>
      </header>

      {/* Historia personal + ficha lateral de datos practicos */}
      <section className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 text-sm leading-relaxed text-[var(--texto-secundario)] sm:text-base lg:col-span-7">
          {datosPerfil.parrafosSobreMi.map((parrafo, indice) => (
            <p key={indice}>{parrafo}</p>
          ))}
        </div>

        <aside className="panel space-y-5 p-6 lg:col-span-5">
          <h2 className="fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--burdeos)]">
            Datos rápidos
          </h2>

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-[var(--linea-suave)] pb-2.5">
              <dt className="text-[var(--texto-suave)]">Titulación</dt>
              <dd className="text-right font-medium text-[var(--texto-principal)]">
                ASIR (Titulada)
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--linea-suave)] pb-2.5">
              <dt className="text-[var(--texto-suave)]">Estudios actuales</dt>
              <dd className="text-right font-medium text-[var(--texto-principal)]">
                DAW en Huércal-Overa
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--linea-suave)] pb-2.5">
              <dt className="text-[var(--texto-suave)]">Ubicación</dt>
              <dd className="text-right font-medium text-[var(--texto-principal)]">
                {datosPerfil.codigoPostal} {datosPerfil.ubicacion}
              </dd>
            </div>
          </dl>

          {/* Idiomas */}
          <div>
            <p className="mb-2 flex items-center gap-1.5 fuente-mono text-[11px] uppercase tracking-[0.14em] text-[var(--texto-suave)]">
              <Globe className="h-3.5 w-3.5 text-[var(--burdeos)]" />
              Idiomas
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {datosPerfil.idiomas.map((item) => (
                <div
                  key={item.idioma}
                  className="rounded-lg bg-[var(--fondo-pagina)] px-3 py-2"
                >
                  <p className="text-xs font-medium text-[var(--texto-principal)]">
                    {item.idioma}
                  </p>
                  <p className="fuente-mono text-[11px] text-[var(--texto-suave)]">
                    {item.nivel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Movilidad y carnet */}
          <div className="flex flex-wrap gap-2 pt-1">
            {datosPerfil.movilidad.map((dato) => (
              <span
                key={dato}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--verde-borde)] bg-[var(--verde-suave)] px-3 py-1 text-xs font-medium text-[var(--verde-bosque)]"
              >
                <Car className="h-3.5 w-3.5" />
                {dato}
              </span>
            ))}
          </div>
        </aside>
      </section>

      {/* Competencias tecnicas interactivas */}
      <section className="mt-14 border-t border-[var(--linea-suave)] pt-12">
        <div className="mb-7">
          <p className="fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--verde-bosque)]">
            Mapa de competencias
          </p>
          <h2 className="fuente-titulo mt-1 text-3xl font-semibold text-[var(--texto-principal)] sm:text-4xl">
            Habilidades técnicas
          </h2>
        </div>

        <PanelHabilidades />
      </section>

      {/* Aptitudes personales y forma de trabajar */}
      <section className="mt-14 border-t border-[var(--linea-suave)] pt-12">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--burdeos)]">
              Enfoque profesional
            </p>
            <h2 className="fuente-titulo mt-1 text-3xl font-semibold text-[var(--texto-principal)] sm:text-4xl">
              Cómo trabajo
            </h2>
          </div>
          <Link
            href="/trayectoria"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--burdeos)] hover:underline"
          >
            <span>Ver experiencia y formación</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pilaresTrabajo.map((pilar) => (
            <div key={pilar.numero} className="panel flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="fuente-mono text-xs font-medium text-[var(--burdeos)]">
                    {pilar.numero}
                  </span>
                  <span className="fuente-mono text-[10px] uppercase tracking-[0.12em] text-[var(--verde-bosque)]">
                    {pilar.etiqueta}
                  </span>
                </div>
                <h3 className="fuente-titulo mt-3 text-xl font-semibold text-[var(--texto-principal)]">
                  {pilar.titulo}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--texto-secundario)]">
                  {pilar.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="panel mt-6 p-6">
          <p className="mb-3 fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--texto-suave)]">
            Aptitudes personales
          </p>
          <div className="flex flex-wrap gap-2">
            {datosPerfil.aptitudes.map((aptitud) => (
              <span key={aptitud} className="etiqueta">
                {aptitud}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
