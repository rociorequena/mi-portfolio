import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin, Shield } from "lucide-react";
import { datosPerfil } from "@/datos/perfil";

// Accesos directos del indice inferior para explorar las 4 paginas secundarias del portfolio
const accesosPaginas = [
  {
    numero: "01",
    titulo: "Sobre mí y habilidades",
    descripcion: "Mi perfil técnico en ASIR y DAW, competencias, aptitudes e idiomas.",
    ruta: "/sobre-mi"
  },
  {
    numero: "02",
    titulo: "Proyectos y casos",
    descripcion: "Catálogo filtrable por sistemas, desarrollo y ciberseguridad.",
    ruta: "/proyectos"
  },
  {
    numero: "03",
    titulo: "Trayectoria",
    descripcion: "Experiencia en el Ayuntamiento de Vera, titulaciones y cursos.",
    ruta: "/trayectoria"
  },
  {
    numero: "04",
    titulo: "Contacto",
    descripcion: "Formulario directo al correo, email copiable, GitHub y WhatsApp.",
    ruta: "/contacto"
  }
];

// Pagina principal (/) con portada asimetrica, retrato enmarcado e indice hacia las demas paginas
export default function PaginaInicio() {
  return (
    <div className="entrada-pagina mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 md:pt-14">
      {/* Bloque superior: presentacion a la izquierda y retrato a la derecha */}
      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          {/* Indicador de disponibilidad diseñado en linea flexible para que nunca se descuadre en movil */}
          <div className="mb-6 flex items-center gap-2.5 text-xs font-medium text-[var(--verde-bosque)] sm:text-sm">
            <span className="pulso-disponible h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--verde-bosque)]" />
            <span className="leading-snug">{datosPerfil.disponibilidad}</span>
          </div>

          <p className="fuente-mono text-[11px] uppercase tracking-[0.18em] text-[var(--burdeos)] sm:text-xs">
            {datosPerfil.rol}
          </p>

          <h1 className="fuente-titulo mt-3 text-5xl font-semibold leading-[1.03] text-[var(--texto-principal)] sm:text-6xl lg:text-[4.4rem]">
            Rocío Requena{" "}
            <span className="italic text-[var(--burdeos)]">González</span>
          </h1>

          <p className="fuente-titulo mt-4 text-xl italic text-[var(--texto-secundario)] sm:text-2xl">
            &ldquo;{datosPerfil.lema}&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--texto-secundario)] sm:text-base">
            {datosPerfil.resumenPortada}
          </p>

          {/* Acciones principales hacia las paginas de contacto y proyectos */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link href="/contacto" className="boton-principal">
              <span>Contactar conmigo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link href="/proyectos" className="boton-secundario">
              <span>Ver proyectos</span>
            </Link>
          </div>

          {/* Ficha corta de situacion actual */}
          <div className="mt-9 grid gap-3 border-t border-[var(--linea-suave)] pt-6 text-xs text-[var(--texto-secundario)] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--burdeos)]" />
              <span>{datosPerfil.ubicacion}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 shrink-0 text-[var(--burdeos)]" />
              <span>ASIR · DAW Huércal-Overa</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 shrink-0 text-[var(--verde-bosque)]" />
              <span>Enfoque en Ciberseguridad</span>
            </div>
          </div>
        </div>

        {/* Columna derecha: tarjeta limpia con retrato fotografico y pie de ficha */}
        <div className="lg:col-span-5">
          <div className="panel mx-auto max-w-[380px] overflow-hidden p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#161214]">
              {datosPerfil.rutaFoto ? (
                <img
                  src={datosPerfil.rutaFoto}
                  alt={`Retrato de ${datosPerfil.nombreCompleto}`}
                  className="h-full w-full scale-[1.12] object-cover object-[50%_46%]"
                />
              ) : (
                /* Si no hay foto configurada en .env.local muestra el bloque sobrio con mis iniciales */
                <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--fondo-oscuro)] px-6 text-center text-[#faf6f2]">
                  <span className="fuente-titulo text-5xl italic tracking-[0.16em]">
                    {datosPerfil.iniciales}
                  </span>
                  <p className="mt-3 fuente-mono text-[11px] uppercase tracking-[0.18em] text-[#cbbeb8]">
                    {datosPerfil.nombreCompleto}
                  </p>
                </div>
              )}
            </div>

            {/* Pie de foto con iniciales y especialidad */}
            <div className="mt-3 flex items-center justify-between px-1.5 pb-0.5 fuente-mono text-[11px] text-[var(--texto-suave)]">
              <span className="font-medium text-[var(--texto-principal)]">
                {datosPerfil.iniciales}
              </span>
              <span>Sistemas · Seguridad · Web</span>
            </div>
          </div>
        </div>
      </section>

      {/* Indice navegable inferior para entrar a cada seccion dedicada */}
      <section aria-label="Explorar secciones" className="mt-16 border-t border-[var(--linea-suave)] pt-10">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="fuente-titulo text-2xl font-semibold text-[var(--texto-principal)] sm:text-3xl">
            Explorar el portfolio
          </h2>
          <span className="fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--texto-suave)]">
            4 secciones
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {accesosPaginas.map((seccion) => (
            <Link
              key={seccion.ruta}
              href={seccion.ruta}
              className="panel panel-interactivo group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="fuente-mono text-xs font-medium text-[var(--burdeos)]">
                    {seccion.numero}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--texto-suave)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--burdeos)]" />
                </div>
                <h3 className="fuente-titulo mt-4 text-xl font-semibold text-[var(--texto-principal)]">
                  {seccion.titulo}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--texto-secundario)]">
                  {seccion.descripcion}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
