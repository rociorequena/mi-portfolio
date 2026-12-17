"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface PropiedadesBotonCopiar {
  correo: string;
}

// Copia la direccion de correo al portapapeles y cambia el texto durante 2.4 segundos como confirmacion
export function BotonCopiarCorreo({ correo }: PropiedadesBotonCopiar) {
  const [copiado, setCopiado] = useState(false);

  async function copiarAlPortapapeles() {
    try {
      await navigator.clipboard.writeText(correo);
      setCopiado(true);
    } catch {
      // Alternativa de respaldo por si el navegador bloquea la API moderna del portapapeles
      const campo = document.createElement("textarea");
      campo.value = correo;
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      document.body.removeChild(campo);
      setCopiado(true);
    }

    window.setTimeout(() => setCopiado(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={copiarAlPortapapeles}
      aria-label={`Copiar dirección ${correo}`}
      className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
        copiado
          ? "border-[var(--verde-borde)] bg-[var(--verde-suave)] text-[var(--verde-bosque)]"
          : "border-[var(--linea-fuerte)] bg-[var(--fondo-pagina)] text-[var(--texto-principal)] hover:border-[var(--burdeos)] hover:text-[var(--burdeos)]"
      }`}
    >
      {copiado ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>¡Correo copiado!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>Copiar correo</span>
        </>
      )}
    </button>
  );
}
