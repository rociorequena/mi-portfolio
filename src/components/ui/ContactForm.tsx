"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, RotateCcw, Send } from "lucide-react";
import { profileData, buildWhatsAppUrl } from "@/data/profile";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

// pongo use client porque este formulario guarda los campos, valida y envia la peticion fetch desde el navegador
// se muestra en ContactSection.tsx y usa la clase .form-input de src/styles/components.css
// envia el mensaje en segundo plano a mi correo con FormSubmit sin abrir ninguna aplicacion de correo al visitante
interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // guarda el nuevo valor cuando el usuario escribe en cualquiera de los campos
  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  }

  // valida los campos obligatorios y envia el formulario por fetch directo al correo configurado en profileData.email
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
      setError("Por favor, completa tu nombre, correo electrónico y mensaje.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      setError("Introduce una dirección de correo electrónico válida.");
      return;
    }

    setSending(true);
    setError(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${profileData.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            Nombre: values.name.trim(),
            Email: values.email.trim(),
            Asunto:
              values.subject.trim() ||
              `Nuevo mensaje desde el portfolio — ${values.name.trim()}`,
            Mensaje: values.message.trim(),
            _replyto: values.email.trim(),
            _subject:
              values.subject.trim() ||
              `Portfolio: mensaje de ${values.name.trim()}`,
            _template: "table",
            _captcha: "false",
            _honey: ""
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === "false")) {
        throw new Error("No se pudo enviar el mensaje en este momento.");
      }

      setSubmitted(true);
    } catch {
      setError(
        `No se pudo enviar automáticamente ahora mismo. Inténtalo de nuevo en unos segundos o escríbeme a ${profileData.email}.`
      );
    } finally {
      setSending(false);
    }
  }

  function handleReset() {
    setValues(initialValues);
    setSubmitted(false);
    setError(null);
  }

  if (submitted) {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-[rgba(22,101,74,0.28)] bg-white p-6 shadow-xs sm:p-7">
        <div>
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(22,101,74,0.3)] bg-[rgba(22,101,74,0.08)] text-[var(--emerald-bright)]">
            <CheckCircle2 className="h-5 w-5" />
          </span>

          <h4 className="font-display mt-5 text-3xl font-medium text-[var(--text-primary)]">
            ¡Mensaje enviado!
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            Gracias por escribirme,{" "}
            <span className="font-medium text-[var(--text-primary)]">
              {values.name.trim()}
            </span>
            . Tu mensaje me ha llegado directamente a mi correo y me pondré en
            contacto contigo lo antes posible.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[var(--surface-muted)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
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
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[var(--border-subtle)] bg-white/95 p-6 shadow-xs sm:p-7"
    >
      <div className="mb-5">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-main)]">
          Envíame un mensaje
        </p>
        <h4 className="font-display mt-1 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
          Formulario de contacto
        </h4>
      </div>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Nombre *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              disabled={sending}
              autoComplete="name"
              placeholder="Tu nombre"
              value={values.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className="form-input disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
            >
              Correo electrónico *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              disabled={sending}
              autoComplete="email"
              placeholder="tu@email.com"
              value={values.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="form-input disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
          >
            Asunto
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            disabled={sending}
            placeholder="Oportunidad laboral, prácticas, proyecto..."
            value={values.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            className="form-input disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
          >
            Mensaje *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            disabled={sending}
            placeholder="Cuéntame brevemente en qué te puedo ayudar o sobre la oportunidad..."
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            className="form-input resize-none disabled:opacity-60"
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-xl border border-[var(--accent-border-strong)] bg-[rgba(158,30,54,0.08)] px-4 py-2.5 text-xs font-medium text-[var(--accent-light)]"
          >
            {error}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            disabled={sending}
            className="btn-primary cursor-pointer disabled:opacity-70"
          >
            {sending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white/90" />
                <span>Enviando...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4 text-white/90" />
                <span>Enviar mensaje</span>
              </>
            )}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[var(--emerald-bright)] transition-colors hover:text-[var(--accent-main)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>O abrir WhatsApp directo</span>
          </a>
        </div>
      </div>
    </form>
  );
}
