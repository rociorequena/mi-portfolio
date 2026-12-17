import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cabecera } from "@/componentes/Cabecera";
import { Pie } from "@/componentes/Pie";
import { BotonFlotanteWhatsapp } from "@/componentes/BotonWhatsapp";
import { datosPerfil } from "@/datos/perfil";
import "./globals.css";

// Metadatos generales de la web con bloqueo de indexacion en buscadores (ni pagina ni fotos en Google)
export const metadata: Metadata = {
  title: `${datosPerfil.nombreCompleto} — Portfolio`,
  description:
    "Portfolio profesional de Rocío Requena González: titulada en ASIR y estudiante de DAW en Huércal-Overa, enfocada en sistemas, ciberseguridad y desarrollo web.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-snippet": 0
    }
  }
};

// Plantilla raiz compartida por las 5 paginas del portfolio (cabecera fija, contenido, pie y WhatsApp)
export default function PlantillaRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Carga las 3 familias tipograficas desde Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <Cabecera />
        <main className="flex-1">{children}</main>
        <Pie />
        <BotonFlotanteWhatsapp />
      </body>
    </html>
  );
}
