"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Code2, ExternalLink } from "lucide-react";
import { listaProyectos } from "@/datos/proyectos";
import type { CategoriaProyecto } from "@/tipos/tipos";

type FiltroCategoria = "Todos" | CategoriaProyecto;

const categoriasFiltro: FiltroCategoria[] = [
  "Todos",
  "Sistemas y Redes",
  "Desarrollo",
  "Ciberseguridad"
];

// Muestra el catalogo de proyectos con botones de filtro por categoria en la pagina /proyectos
export function ListaProyectos() {
  const [filtroActivo, setFiltroActivo] = useState<FiltroCategoria>("Todos");

  // Filtra los proyectos segun la categoria pulsada por el visitante
  const proyectosVisibles =
    filtroActivo === "Todos"
      ? listaProyectos
      : listaProyectos.filter((proyecto) => proyecto.categoria === filtroActivo);

  return (
    <div>
      {/* Barra de filtros por categoria */}
      <div
        role="group"
        aria-label="Filtrar proyectos por área"
        className="mb-8 flex flex-wrap items-center gap-2 border-b border-[var(--linea-suave)] pb-5"
      >
        {categoriasFiltro.map((categoria) => {
          const activo = categoria === filtroActivo;
          return (
            <button
              key={categoria}
              type="button"
              onClick={() => setFiltroActivo(categoria)}
              className={`rounded-md px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                activo
                  ? "bg-[var(--fondo-oscuro)] text-[#faf6f2]"
                  : "border border-[var(--linea-suave)] bg-white text-[var(--texto-secundario)] hover:border-[var(--burdeos-borde)] hover:text-[var(--texto-principal)]"
              }`}
            >
              {categoria}
            </button>
          );
        })}
      </div>

      {/* Fichas tecnicas horizontales para cada proyecto */}
      <div className="space-y-6">
        {proyectosVisibles.map((proyecto) => (
          <article
            key={proyecto.id}
            className="panel panel-interactivo overflow-hidden p-6 sm:p-8"
          >
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Columna izquierda: codigo, categoria, titulo y enlaces */}
              <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-[var(--linea-suave)] lg:pr-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="fuente-mono text-xs font-medium text-[var(--burdeos)]">
                      {proyecto.codigo}
                    </span>
                    <span className="text-[var(--linea-fuerte)]">/</span>
                    <span className="fuente-mono text-[11px] uppercase tracking-[0.12em] text-[var(--verde-bosque)]">
                      {proyecto.categoria}
                    </span>
                  </div>

                  <h2 className="fuente-titulo mt-3 text-2xl font-semibold leading-snug text-[var(--texto-principal)] sm:text-3xl">
                    {proyecto.titulo}
                  </h2>

                  <p className="mt-2 inline-block rounded-md bg-[var(--fondo-pagina)] px-2.5 py-1 fuente-mono text-[11px] text-[var(--texto-suave)]">
                    {proyecto.estado}
                  </p>
                </div>

                {/* Enlaces a repositorio y demo o indicador limpio si aun estan pendientes */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {proyecto.urlRepo ? (
                    <a
                      href={proyecto.urlRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="boton-principal text-xs"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Ver repositorio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--linea-suave)] bg-[var(--fondo-pagina)] px-3 py-1.5 fuente-mono text-[11px] text-[var(--texto-suave)]">
                      <Clock className="h-3.5 w-3.5" />
                      Repositorio próximamente
                    </span>
                  )}

                  {proyecto.urlDemo ? (
                    <a
                      href={proyecto.urlDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="boton-secundario text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Ver demo</span>
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Columna derecha: problema resuelto, solucion aplicada y herramientas */}
              <div className="space-y-4 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg bg-[var(--fondo-pagina)] p-4">
                    <p className="fuente-mono text-[10px] uppercase tracking-[0.16em] text-[var(--burdeos)]">
                      Necesidad / problema
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--texto-secundario)]">
                      {proyecto.problema}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[var(--fondo-pagina)] p-4">
                    <p className="fuente-mono text-[10px] uppercase tracking-[0.16em] text-[var(--verde-bosque)]">
                      Solución aplicada
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--texto-secundario)]">
                      {proyecto.solucion}
                    </p>
                  </div>
                </div>

                {proyecto.puntosClave.length > 0 ? (
                  <ul className="space-y-1.5 text-xs text-[var(--texto-secundario)]">
                    {proyecto.puntosClave.map((punto) => (
                      <li key={punto} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--burdeos)]" />
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="flex flex-wrap gap-2 pt-1">
                  {proyecto.herramientas.map((herramienta) => (
                    <span key={herramienta} className="etiqueta">
                      {herramienta}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
