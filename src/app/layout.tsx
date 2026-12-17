import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppButton";
import { profileData } from "@/data/profile";
import "./globals.css";

// titulo, descripcion y bloqueo de indexacion en buscadores (ni pagina ni imagenes en Google)
export const metadata: Metadata = {
  title: `${profileData.fullName} — ASIR, DAW & Ciberseguridad`,
  description:
    "Portfolio profesional de Rocío Requena González: titulada en ASIR y estudiante de DAW, especializada en administración de sistemas, redes, desarrollo web y ciberseguridad.",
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

// plantilla principal que envuelve toda la web
// aqui cargo las 3 fuentes de google y pongo los elementos comunes (fondo, menu, pie y boton de whatsapp)
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* fuentes: cormorant para titulos elegantes, jakarta para textos y jetbrains para detalles tecnicos */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <AmbientBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
