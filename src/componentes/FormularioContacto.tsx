"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import { datosPerfil, construirEnlaceWhatsapp } from "@/datos/perfil";
import { IconoWhatsapp } from "@/componentes/BotonWhatsapp";

interface CamposFormulario {
  nombre: string;
  correo: string;
  asunto: string;
  mensaje: string;
}

const camposIniciales: CamposFormulario = {
  nombre: "",
  correo: "",
  asunto: "",
  mensaje: ""
};

// Formulario de contacto de la pagina /contacto
// Envia los datos en segundo plano mediante fetch a FormSubmit para que lleguen directo a mi correo sin abrir ningun programa al visitante
export function FormularioContacto() {
  const [campos, setCampos] = useState<CamposFormulario>(camposIniciales);
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  // Actualiza el campo editado y limpia mensajes de error previos
  function actualizarCampo(nombreCampo: keyof CamposFormulario, valor: string) {
    setCampos((prev) => ({ ...prev, [nombreCampo]: valor }));
    if (error) setError(null);
  }

  // Valida nombre, correo y mensaje y lanza la peticion POST a FormSubmit
  async function enviarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!campos.nombre.trim() || !campos.correo.trim() || !campos.mensaje.trim()) {
      setError("Por favor, completa tu nombre, correo electrónico y mensaje.");
      return;
    }

    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronCorreo.test(campos.correo.trim())) {
      setError("Introduce una dirección de correo electrónico válida.");
      return;
    }

    setEnviando(true);
    setError(null);

    try {
      const respuesta = await fetch(
        `https://formsubmit.co/ajax/${datosPerfil.correo}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            Nombre: campos.nombre.trim(),
            Email: campos.correo.trim(),
            Asunto:
              campos.asunto.trim() ||
              `Nuevo mensaje desde el portfolio — ${campos.nombre.trim()}`,
            Mensaje: campos.mensaje.trim(),
            _replyto: campos.correo.trim(),
            _subject:
              campos.asunto.trim() ||
              `Portfolio: mensaje de ${campos.nombre.trim()}`,
            _template: "table",
            _captcha: "false",
            _honey: ""
          })
        }
      );

      const resultado = await respuesta.json().catch(() => null);

      if (!respuesta.ok || (resultado && resultado.success === "false")) {
        throw new Error("No se pudo completar el envío.");
      }

      setEnviado(true);
    } catch {
      setError(
        `No se pudo enviar automáticamente ahora mismo. Inténtalo de nuevo en unos segundos o escríbeme a ${datosPerfil.correo}.`
      );
    } finally {
      setEnviando(false);
    }
  }

  function reiniciarFormulario() {
    setCampos(camposIniciales);
    setEnviado(false);
    setError(null);
  }

  if (enviado) {
    return (
      <div className="panel flex h-full flex-col justify-between border-[var(--verde-borde)] p-7 sm:p-8">
        <div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--verde-suave)] text-[var(--verde-bosque)]">
            <CheckCircle2 className="h-5 w-5" />
          </span>

          <h2 className="fuente-titulo mt-5 text-3xl font-semibold text-[var(--texto-principal)]">
            Mensaje enviado
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--texto-secundario)]">
            Gracias por escribirme,{" "}
            <span className="font-medium text-[var(--texto-principal)]">
              {campos.nombre.trim()}
            </span>
            . He recibido tu mensaje directamente en mi correo y me pondré en
            contacto contigo lo antes posible.
          </p>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={reiniciarFormulario}
            className="boton-secundario cursor-pointer text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Enviar otro mensaje</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviarFormulario}
      noValidate
      className="panel p-6 sm:p-8"
    >
      <div className="mb-6 border-b border-[var(--linea-suave)] pb-4">
        <p className="fuente-mono text-[11px] uppercase tracking-[0.16em] text-[var(--burdeos)]">
          Mensaje directo
        </p>
        <h2 className="fuente-titulo mt-1 text-2xl font-semibold text-[var(--texto-principal)] sm:text-3xl">
          Formulario de contacto
        </h2>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="campo-nombre"
              className="mb-1.5 block fuente-mono text-[11px] uppercase tracking-[0.12em] text-[var(--texto-suave)]"
            >
              Nombre *
            </label>
            <input
              id="campo-nombre"
              name="nombre"
              type="text"
              required
              disabled={enviando}
              autoComplete="name"
              placeholder="Tu nombre"
              value={campos.nombre}
              onChange={(e) => actualizarCampo("nombre", e.target.value)}
              className="campo-formulario disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="campo-correo"
              className="mb-1.5 block fuente-mono text-[11px] uppercase tracking-[0.12em] text-[var(--texto-suave)]"
            >
              Correo electrónico *
            </label>
            <input
              id="campo-correo"
              name="correo"
              type="email"
              required
              disabled={enviando}
              autoComplete="email"
              placeholder="tu@email.com"
              value={campos.correo}
              onChange={(e) => actualizarCampo("correo", e.target.value)}
              className="campo-formulario disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="campo-asunto"
            className="mb-1.5 block fuente-mono text-[11px] uppercase tracking-[0.12em] text-[var(--texto-suave)]"
          >
            Asunto
          </label>
          <input
            id="campo-asunto"
            name="asunto"
            type="text"
            disabled={enviando}
            placeholder="Oportunidad laboral, prácticas, colaboración..."
            value={campos.asunto}
            onChange={(e) => actualizarCampo("asunto", e.target.value)}
            className="campo-formulario disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="campo-mensaje"
            className="mb-1.5 block fuente-mono text-[11px] uppercase tracking-[0.12em] text-[var(--texto-suave)]"
          >
            Mensaje *
          </label>
          <textarea
            id="campo-mensaje"
            name="mensaje"
            rows={5}
            required
            disabled={enviando}
            placeholder="Cuéntame en qué puedo ayudarte o los detalles de la propuesta..."
            value={campos.mensaje}
            onChange={(e) => actualizarCampo("mensaje", e.target.value)}
            className="campo-formulario resize-none disabled:opacity-60"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-[var(--burdeos-borde)] bg-[var(--burdeos-suave)] px-4 py-2.5 text-xs font-medium text-[var(--burdeos-oscuro)]"
          >
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            disabled={enviando}
            className="boton-principal cursor-pointer disabled:opacity-70"
          >
            {enviando ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Enviando...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Enviar mensaje</span>
              </>
            )}
          </button>

          <a
            href={construirEnlaceWhatsapp()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--verde-bosque)] transition-colors hover:text-[var(--burdeos)]"
          >
            <IconoWhatsapp className="h-4 w-4" />
            <span>O abrir WhatsApp</span>
          </a>
        </div>
      </div>
    </form>
  );
}
