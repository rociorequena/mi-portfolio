"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";

// pongo use client porque uso useState para abrir y cerrar el menu en movil
// los enlaces saltan a los id de cada seccion de src/app/page.tsx
const navLinks = [
  { label: "Sobre mí & Habilidades", href: "#habilidades" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Contacto", href: "#contacto" }
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[rgba(246,243,238,0.86)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* mis iniciales y mi nombre arriba a la izquierda */}
        <a
          href="#inicio"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`Volver al inicio — ${profileData.fullName}`}
        >
          <span className="flex h-10 items-center justify-center rounded-full border border-[rgba(115,20,38,0.25)] bg-[linear-gradient(135deg,#1d171a_0%,#731426_100%)] px-3.5 font-display text-base italic tracking-[0.14em] text-[#faf6f2] shadow-sm transition-transform duration-300 group-hover:scale-105">
            {profileData.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-tight tracking-wide text-[var(--text-primary)]">
              {profileData.shortName}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-muted)]">
              ASIR · DAW · Seguridad
            </span>
          </div>
        </a>

        {/* enlaces del menu en ordenador */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--accent-main)] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[var(--accent-main)] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* boton de contacto en ordenador */}
        <div className="hidden md:block">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border-strong)] bg-white px-4 py-2 text-xs font-medium tracking-wide text-[var(--text-primary)] shadow-xs transition-all duration-300 hover:border-[var(--accent-main)] hover:bg-[var(--wine-rich)] hover:text-white"
          >
            <span>Hablemos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* boton para abrir o cerrar el menu en movil */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-medium)] bg-white text-[var(--text-primary)] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* menu desplegable que solo se ve en movil cuando menuOpen es true */}
      {menuOpen ? (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-[var(--border-subtle)] bg-[rgba(250,248,245,0.98)] px-6 py-5 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[var(--border-subtle)] pb-3 text-base font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-main)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
