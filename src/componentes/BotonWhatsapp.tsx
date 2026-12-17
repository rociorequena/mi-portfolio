import { construirEnlaceWhatsapp } from "@/datos/perfil";

// Icono vectorial SVG de WhatsApp reutilizado en el boton flotante, el formulario y la pagina de contacto
export function IconoWhatsapp({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.66a11.85 11.85 0 0 0 5.74 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.45 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.89 6.98c0 5.45-4.43 9.89-9.85 9.89Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

// Boton flotante discreto en la esquina inferior derecha con etiqueta desplegable solo con CSS
export function BotonFlotanteWhatsapp() {
  return (
    <div className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
      <span className="pointer-events-none hidden translate-x-1 rounded-md border border-[var(--linea-suave)] bg-white px-3 py-1.5 fuente-mono text-xs text-[var(--texto-principal)] opacity-0 shadow-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        WhatsApp
      </span>

      <a
        href={construirEnlaceWhatsapp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="pulso-disponible flex h-13 w-13 items-center justify-center rounded-full bg-[var(--verde-bosque)] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#144d39]"
      >
        <IconoWhatsapp className="h-6 w-6" />
      </a>
    </div>
  );
}
