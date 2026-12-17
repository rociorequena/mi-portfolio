"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { buildWhatsAppUrl } from "@/data/profile";

// pongo use client porque usa useState para enseñar el cartelito al pasar el raton y animaciones de motion
// aqui exporto el icono svg de whatsapp (que tambien uso en ContactSection y ContactForm) y el boton flotante de layout.tsx
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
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

export function WhatsAppFloatingButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* texto que sale al lado del boton cuando paso el raton por encima */}
      <AnimatePresence>
        {hovered ? (
          <motion.span
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="hidden rounded-full border border-[var(--border-medium)] bg-white/95 px-4 py-2 font-mono-tech text-xs text-[var(--text-primary)] shadow-md backdrop-blur-md sm:inline-flex"
          >
            Escríbeme por WhatsApp
          </motion.span>
        ) : null}
      </AnimatePresence>

      <motion.a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar con Rocío por WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(255,255,255,0.45)] bg-[linear-gradient(145deg,#1d7355_0%,#13523c_100%)] text-white shadow-[0_14px_30px_-10px_rgba(22,101,74,0.6)] transition-colors duration-300 hover:brightness-105"
      >
        {/* efecto de pulso suave alrededor del boton */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full animate-status-pulse"
        />
        <WhatsAppIcon className="relative h-6 w-6 text-white transition-transform duration-300 group-hover:rotate-6" />
      </motion.a>
    </div>
  );
}
