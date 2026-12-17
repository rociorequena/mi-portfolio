// cabecera reutilizable para que todas las secciones (habilidades, proyectos, trayectoria, contacto) tengan el mismo estilo de titulo y linea dorada
interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  accentWord,
  description
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono-tech text-xs tracking-[0.22em] text-[var(--accent-main)]">
          {index}
        </span>
        <span className="h-px w-8 bg-[var(--accent-border-strong)]" />
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--emerald-bright)]">
          {eyebrow}
        </span>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-4xl font-medium leading-[1.08] text-[var(--text-primary)] sm:text-5xl">
          {title}{" "}
          {accentWord ? (
            <span className="italic text-accent-gradient">{accentWord}</span>
          ) : null}
        </h2>

        {description ? (
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </div>

      <div className="accent-hairline mt-7 w-full" />
    </div>
  );
}
