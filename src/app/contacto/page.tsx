import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { datosPerfil, construirEnlaceWhatsapp } from "@/datos/perfil";
import { BotonCopiarCorreo } from "@/componentes/BotonCopiarCorreo";
import { FormularioContacto } from "@/componentes/FormularioContacto";
import { IconoWhatsapp } from "@/componentes/BotonWhatsapp";

// Pagina /contacto con canales directos a la izquierda y formulario FormSubmit a la derecha
export default function PaginaContacto() {
  const tieneGithub = Boolean(datosPerfil.redes.github);
  const tieneLinkedin = Boolean(datosPerfil.redes.linkedin);

  return (
    <div className="entrada-pagina mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 md:pt-14">
      <header className="mb-10 border-b border-[var(--linea-suave)] pb-8">
        <p className="fuente-mono text-xs uppercase tracking-[0.18em] text-[var(--burdeos)]">
          Contacto
        </p>
        <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h1 className="fuente-titulo text-4xl font-semibold text-[var(--texto-principal)] sm:text-5xl">
            Hablemos sobre tu{" "}
            <span className="italic text-[var(--burdeos)]">equipo o proyecto</span>
          </h1>
          <p className="max-w-md text-sm text-[var(--texto-secundario)]">
            Puedes escribirme directamente desde el formulario (me llega a mi
            correo al momento), copiar mi email o abrir WhatsApp.
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Columna izquierda: canales de contacto directo */}
        <div className="space-y-4 lg:col-span-5">
          {/* Bloque de correo con boton de copiado rapido */}
          <div className="panel p-5">
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--burdeos-suave)] text-[var(--burdeos)]">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="fuente-mono text-[10px] uppercase tracking-[0.16em] text-[var(--texto-suave)]">
                  Correo electrónico
                </p>
                <a
                  href={`mailto:${datosPerfil.correo}`}
                  className="block truncate text-sm font-medium text-[var(--texto-principal)] hover:text-[var(--burdeos)]"
                >
                  {datosPerfil.correo}
                </a>
              </div>
            </div>
            <div className="mt-4">
              <BotonCopiarCorreo correo={datosPerfil.correo} />
            </div>
          </div>

          {/* Enlace directo a WhatsApp */}
          <a
            href={construirEnlaceWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="panel panel-interactivo flex items-center justify-between border-[var(--verde-borde)] bg-[var(--verde-suave)] p-5"
          >
            <span className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--verde-bosque)] text-white">
                <IconoWhatsapp className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-medium text-[var(--texto-principal)]">
                  WhatsApp directo
                </span>
                <span className="block fuente-mono text-[11px] text-[var(--verde-bosque)]">
                  Abrir conversación rápida
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-[var(--verde-bosque)]" />
          </a>

          {/* Ubicacion y movilidad */}
          <div className="panel p-5">
            <p className="flex items-center gap-2 fuente-mono text-[10px] uppercase tracking-[0.16em] text-[var(--burdeos)]">
              <MapPin className="h-3.5 w-3.5" />
              Ubicación y movilidad
            </p>
            <p className="fuente-titulo mt-1.5 text-2xl font-semibold text-[var(--texto-principal)]">
              {datosPerfil.codigoPostal} {datosPerfil.ubicacion}
            </p>
            <p className="mt-1 text-xs text-[var(--texto-secundario)]">
              {datosPerfil.movilidad.join(" · ")}
            </p>
          </div>

          {/* Perfiles profesionales */}
          <div className="grid grid-cols-2 gap-3">
            {tieneGithub ? (
              <a
                href={datosPerfil.redes.github}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-interactivo flex items-center justify-between px-4 py-3.5 text-xs font-medium text-[var(--texto-principal)]"
              >
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4 text-[var(--burdeos)]" />
                  GitHub
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--texto-suave)]" />
              </a>
            ) : (
              <div className="panel flex items-center justify-between px-4 py-3.5 text-xs text-[var(--texto-suave)]">
                <span className="flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <span className="fuente-mono text-[10px]">Pronto</span>
              </div>
            )}

            {tieneLinkedin ? (
              <a
                href={datosPerfil.redes.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-interactivo flex items-center justify-between px-4 py-3.5 text-xs font-medium text-[var(--texto-principal)]"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-[var(--burdeos)]" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--texto-suave)]" />
              </a>
            ) : (
              <div className="panel flex items-center justify-between px-4 py-3.5 text-xs text-[var(--texto-suave)]">
                <span className="flex items-center gap-2">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </span>
                <span className="fuente-mono text-[10px]">Pronto</span>
              </div>
            )}
          </div>
        </div>

        {/* Columna derecha: formulario */}
        <div className="lg:col-span-7">
          <FormularioContacto />
        </div>
      </div>
    </div>
  );
}
