import Link from "next/link";
import { datosPerfil } from "@/datos/perfil";

// Pie de pagina comun que aparece al final de cada una de las 5 paginas
export function Pie() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-[var(--linea-suave)] bg-[var(--fondo-suave)]/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 items-center justify-center rounded-md bg-[var(--fondo-oscuro)] px-2.5 fuente-titulo text-sm italic tracking-[0.14em] text-[#faf6f2]">
            {datosPerfil.iniciales}
          </span>
          <div>
            <p className="fuente-titulo text-base font-semibold text-[var(--texto-principal)]">
              {datosPerfil.nombreCompleto}
            </p>
            <p className="fuente-mono text-[11px] text-[var(--texto-suave)]">
              © {anioActual} {datosPerfil.nombreCompleto}. Todos los derechos reservados.
            </p>
          </div>
        </div>

        <nav aria-label="Enlaces del pie" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--texto-secundario)]">
          <Link href="/" className="hover:text-[var(--burdeos)]">
            Inicio
          </Link>
          <Link href="/sobre-mi" className="hover:text-[var(--burdeos)]">
            Sobre mí
          </Link>
          <Link href="/proyectos" className="hover:text-[var(--burdeos)]">
            Proyectos
          </Link>
          <Link href="/trayectoria" className="hover:text-[var(--burdeos)]">
            Trayectoria
          </Link>
          <Link href="/contacto" className="hover:text-[var(--burdeos)]">
            Contacto
          </Link>
        </nav>

        <p className="fuente-mono text-[11px] text-[var(--texto-suave)]">
          ASIR &amp; DAW · <span className="text-[var(--verde-bosque)]">Sistemas y Ciberseguridad</span>
        </p>
      </div>
    </footer>
  );
}
