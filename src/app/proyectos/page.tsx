import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ListaProyectos } from "@/componentes/ListaProyectos";

// Pagina /proyectos con el catalogo filtrable por categoria
export default function PaginaProyectos() {
  return (
    <div className="entrada-pagina mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 md:pt-14">
      <header className="mb-10 border-b border-[var(--linea-suave)] pb-8">
        <p className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--burdeos)]">
          Proyectos y experiencia aplicada
        </p>
        <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h1 className="fuente-titulo text-4xl font-semibold text-[var(--texto-principal)] sm:text-5xl">
            Casos prácticos y{" "}
            <span className="italic text-[var(--burdeos)]">soluciones</span>
          </h1>
          <p className="max-w-lg text-sm text-[var(--texto-secundario)]">
            Trabajos y áreas donde aplico administración de sistemas, redes,
            automatización en Bash, desarrollo web y ciberseguridad.
          </p>
        </div>
      </header>

      <ListaProyectos />

      {/* Enlace de continuidad hacia contacto */}
      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--linea-suave)] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="fuente-titulo text-2xl font-semibold text-[var(--texto-principal)]">
            ¿Quieres comentar alguno de estos proyectos?
          </p>
          <p className="text-sm text-[var(--texto-secundario)]">
            Escríbeme desde el formulario o consulta mi perfil de GitHub.
          </p>
        </div>
        <Link href="/contacto" className="boton-principal shrink-0">
          <span>Ir a contacto</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
