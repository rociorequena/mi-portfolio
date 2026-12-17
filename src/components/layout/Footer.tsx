import { profileData } from "@/data/profile";

// pie de pagina comun que se muestra abajo en layout.tsx con mis iniciales, nombre y enlaces rapidos
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[rgba(239,233,225,0.72)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 items-center justify-center rounded-full border border-[rgba(115,20,38,0.2)] bg-[linear-gradient(135deg,#1d171a_0%,#731426_100%)] px-3.5 font-display text-sm italic tracking-[0.14em] text-[#faf6f2]">
            {profileData.monogram}
          </span>
          <div>
            <p className="font-display text-base font-semibold text-[var(--text-primary)]">
              {profileData.fullName}
            </p>
            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {profileData.location} · © {currentYear}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
          <a href="#inicio" className="transition-colors hover:text-[var(--accent-main)]">
            Inicio
          </a>
          <a href="#habilidades" className="transition-colors hover:text-[var(--accent-main)]">
            Habilidades
          </a>
          <a href="#proyectos" className="transition-colors hover:text-[var(--accent-main)]">
            Proyectos
          </a>
          <a href="#trayectoria" className="transition-colors hover:text-[var(--accent-main)]">
            Trayectoria
          </a>
          <a href="#contacto" className="transition-colors hover:text-[var(--accent-main)]">
            Contacto
          </a>
        </div>

        <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
          ASIR &amp; DAW · <span className="text-[var(--emerald-bright)]">Sistemas y Ciberseguridad</span>
        </p>
      </div>
    </footer>
  );
}
