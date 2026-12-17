"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { datosPerfil } from "@/datos/perfil";

// Rutas reales del portfolio multipagina (cada opcion lleva a su propia carpeta dentro de src/app/)
const enlacesMenu = [
  { etiqueta: "Inicio", ruta: "/" },
  { etiqueta: "Sobre mí", ruta: "/sobre-mi" },
  { etiqueta: "Proyectos", ruta: "/proyectos" },
  { etiqueta: "Trayectoria", ruta: "/trayectoria" },
  { etiqueta: "Contacto", ruta: "/contacto" }
];

// Comprueba si un enlace coincide con la ruta actual teniendo en cuenta la barra final de exportacion estatica
function estaActiva(rutaActual: string, rutaEnlace: string) {
  const limpiaActual = rutaActual === "/" ? "/" : rutaActual.replace(/\/$/, "");
  return limpiaActual === rutaEnlace;
}

// Barra superior comun de todas las paginas con indicador de ruta activa y menu desplegable para movil
export function Cabecera() {
  const rutaActual = usePathname() || "/";
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--linea-suave)] bg-[rgba(245,241,234,0.92)] backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Marca personal con iniciales R.R.G y enlace a la portada */}
        <Link
          href="/"
          onClick={() => setMenuAbierto(false)}
          className="group flex items-center gap-3"
          aria-label={`Ir al inicio — ${datosPerfil.nombreCompleto}`}
        >
          <span className="flex h-9 items-center justify-center rounded-md bg-[var(--fondo-oscuro)] px-2.5 fuente-titulo text-base italic tracking-[0.14em] text-[#faf6f2] transition-colors group-hover:bg-[var(--burdeos)]">
            {datosPerfil.iniciales}
          </span>
          <div className="leading-tight">
            <span className="block fuente-titulo text-lg font-semibold text-[var(--texto-principal)]">
              {datosPerfil.nombreCorto}
            </span>
            <span className="block fuente-mono text-[10px] uppercase tracking-[0.16em] text-[var(--texto-suave)]">
              ASIR · DAW
            </span>
          </div>
        </Link>

        {/* Navegacion horizontal en escritorio con subrayado burdeos en la pagina activa */}
        <nav aria-label="Menú principal" className="hidden items-center gap-1 md:flex">
          {enlacesMenu.map((item) => {
            const activa = estaActiva(rutaActual, item.ruta);
            return (
              <Link
                key={item.ruta}
                href={item.ruta}
                className={`rounded-md px-3.5 py-2 text-sm transition-colors ${
                  activa
                    ? "bg-[var(--burdeos-suave)] font-medium text-[var(--burdeos)]"
                    : "text-[var(--texto-secundario)] hover:bg-white/70 hover:text-[var(--texto-principal)]"
                }`}
              >
                {item.etiqueta}
              </Link>
            );
          })}
        </nav>

        {/* Boton de menu en pantallas pequeñas */}
        <button
          type="button"
          onClick={() => setMenuAbierto((prev) => !prev)}
          aria-expanded={menuAbierto}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--linea-fuerte)] bg-white text-[var(--texto-principal)] md:hidden cursor-pointer"
        >
          {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu desplegable exclusivo para movil */}
      {menuAbierto ? (
        <nav
          aria-label="Menú móvil"
          className="border-t border-[var(--linea-suave)] bg-[var(--fondo-pagina)] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {enlacesMenu.map((item) => {
              const activa = estaActiva(rutaActual, item.ruta);
              return (
                <Link
                  key={item.ruta}
                  href={item.ruta}
                  onClick={() => setMenuAbierto(false)}
                  className={`rounded-md px-3.5 py-2.5 text-sm ${
                    activa
                      ? "bg-[var(--burdeos)] font-medium text-white"
                      : "text-[var(--texto-secundario)] hover:bg-white"
                  }`}
                >
                  {item.etiqueta}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
