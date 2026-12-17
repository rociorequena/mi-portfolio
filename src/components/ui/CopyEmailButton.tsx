"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// pongo use client porque usa useState y accede al portapapeles del navegador al hacer clic
// este boton se usa en ContactSection para copiar mi correo con un solo clic
interface CopyEmailButtonProps {
  email: string;
  compact?: boolean;
}

export function CopyEmailButton({ email, compact = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  // esta funcion copia mi correo al portapapeles y cambia el texto del boton durante 2.4 segundos
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Alternativa de respaldo por si el navegador bloquea la API moderna del portapapeles
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copiar correo electrónico ${email}`}
      className={`inline-flex items-center gap-2 rounded-full border transition-all duration-300 cursor-pointer ${
        copied
          ? "border-[rgba(22,101,74,0.4)] bg-[rgba(22,101,74,0.1)] text-[var(--emerald-bright)]"
          : "border-[var(--accent-border-strong)] bg-[var(--surface-muted)] text-[var(--accent-light)] hover:border-[var(--accent-main)] hover:bg-[var(--wine-rich)] hover:text-white"
      } ${compact ? "px-3.5 py-1.5 text-xs" : "px-5 py-2.5 text-sm"}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" />
          <span>¡Email copiado!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          <span>{compact ? "Copiar email" : "Copiar dirección"}</span>
        </>
      )}
    </button>
  );
}
