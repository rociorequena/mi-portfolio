"use client";

import { useState } from "react";
import { Check, Cpu, Lock, Network, Server } from "lucide-react";
import { areasHabilidades } from "@/datos/habilidades";

// Relaciona el id de cada area tecnica con su icono correspondiente
const iconosPorArea: Record<string, typeof Server> = {
  sistemas: Server,
  ciberseguridad: Lock,
  desarrollo: Cpu,
  redes: Network
};

// Panel interactivo en dos columnas para explorar mis competencias tecnicas en la pagina /sobre-mi
export function PanelHabilidades() {
  const [areaSeleccionada, setAreaSeleccionada] = useState<string>(areasHabilidades[0].id);
  const areaActiva =
    areasHabilidades.find((area) => area.id === areaSeleccionada) ?? areasHabilidades[0];
  const IconoActivo = iconosPorArea[areaActiva.id] ?? Server;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Lista vertical de especialidades en la columna izquierda */}
      <div
        role="tablist"
        aria-label="Especialidades técnicas"
        className="flex flex-col gap-2 lg:col-span-5"
      >
        {areasHabilidades.map((area, indice) => {
          const Icono = iconosPorArea[area.id] ?? Server;
          const activa = area.id === areaActiva.id;
          return (
            <button
              key={area.id}
              type="button"
              role="tab"
              aria-selected={activa}
              onClick={() => setAreaSeleccionada(area.id)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                activa
                  ? "border-[var(--burdeos)] bg-[var(--fondo-oscuro)] text-[#faf6f2]"
                  : "border-[var(--linea-suave)] bg-white text-[var(--texto-principal)] hover:border-[var(--burdeos-borde)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    activa
                      ? "bg-[var(--burdeos)] text-white"
                      : "bg-[var(--fondo-pagina)] text-[var(--burdeos)]"
                  }`}
                >
                  <Icono className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{area.titulo}</p>
                  <p
                    className={`truncate text-xs ${
                      activa ? "text-[#d5cbc7]" : "text-[var(--texto-suave)]"
                    }`}
                  >
                    {area.subtitulo}
                  </p>
                </div>
              </div>
              <span
                className={`fuente-mono text-[11px] ${
                  activa ? "text-[#f0c7ce]" : "text-[var(--texto-suave)]"
                }`}
              >
                0{indice + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Detalle y listado de herramientas del bloque seleccionado */}
      <div className="panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--burdeos)] fuente-mono">
            <IconoActivo className="h-4 w-4" />
            <span>{areaActiva.subtitulo}</span>
          </div>

          <h3 className="fuente-titulo mt-3 text-3xl font-semibold text-[var(--texto-principal)]">
            {areaActiva.titulo}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[var(--texto-secundario)] sm:text-[15px]">
            {areaActiva.resumen}
          </p>
        </div>

        <div className="mt-6 border-t border-[var(--linea-suave)] pt-6">
          <p className="mb-3 fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--texto-suave)]">
            Conocimientos y herramientas
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {areaActiva.tecnologias.map((tecnologia) => (
              <li
                key={tecnologia}
                className="flex items-center gap-2.5 rounded-lg border border-[var(--linea-suave)] bg-[var(--fondo-pagina)] px-3 py-2 text-xs font-medium text-[var(--texto-principal)]"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--verde-bosque)]" />
                <span>{tecnologia}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
