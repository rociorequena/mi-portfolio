import { Camera, ShieldCheck } from "lucide-react";

// marco donde va mi foto de perfil en HeroSection.tsx
// si photoPath en src/data/profile.ts es null pinta el marco vacio con mis iniciales R.R.G
// cuando meta mi foto en public/images y ponga la ruta en profile.ts la enseña sola aqui
interface ProfilePhotoFrameProps {
  photoPath: string | null;
  fullName: string;
  monogram: string;
  location: string;
}

export function ProfilePhotoFrame({
  photoPath,
  fullName,
  monogram,
  location
}: ProfilePhotoFrameProps) {
  return (
    <div className="relative mx-auto w-full max-w-[370px]">
      {/* sombra suave piedra y burdeos detras del retrato */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_28%_22%,rgba(158,30,54,0.16),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(26,22,24,0.12),transparent_55%)] blur-2xl"
      />

      {/* marco principal del retrato, la clase .portrait-frame esta en src/styles/components.css */}
      <div className="portrait-frame relative aspect-[4/5] w-full overflow-hidden p-3.5">
        {/* esquinas decorativas del marco */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-[var(--accent-main)] opacity-70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-[var(--accent-main)] opacity-70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[var(--accent-main)] opacity-70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[var(--accent-main)] opacity-70"
        />

        {photoPath ? (
          /* si ya he puesto ruta de foto en profile.ts la muestra aqui, con un ligero zoom para quitar las franjas laterales de la foto cuadrada */
          <div className="relative h-full w-full overflow-hidden rounded-[1.2rem] border border-[var(--border-subtle)] bg-[#141012]">
            <img
              src={photoPath}
              alt={`Retrato profesional de ${fullName}`}
              className="h-full w-full scale-[1.12] object-cover object-[50%_46%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[rgba(13,10,12,0.45)] to-transparent" />
          </div>
        ) : (
          /* mientras photoPath siga en null enseña este marco vacio con mis iniciales */
          <div className="relative flex h-full w-full flex-col items-center justify-between rounded-[1.2rem] border border-dashed border-[var(--accent-border-strong)] bg-[var(--surface-muted)] px-6 py-7 text-center">
            <div className="flex w-full items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              <span>RETRATO // 01</span>
              <span className="text-[var(--emerald-bright)]">ASIR · DAW</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative mb-5 flex h-32 w-32 items-center justify-center rounded-full border border-[var(--accent-border-strong)] bg-[linear-gradient(145deg,#1d171a_0%,#731426_100%)] shadow-md">
                <span className="font-display text-3xl italic tracking-[0.14em] text-[#faf6f2]">
                  {monogram}
                </span>
                <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--accent-main)] shadow-xs">
                  <Camera className="h-3.5 w-3.5" />
                </span>
              </div>

              <p className="font-display text-2xl font-medium text-[var(--text-primary)]">
                {fullName}
              </p>
              <p className="mt-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-[var(--accent-light)] uppercase">
                Fotografía próximamente
              </p>
              <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-[var(--text-muted)]">
                Espacio reservado para mi retrato profesional.
              </p>
            </div>

            <div className="flex w-full items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 font-mono-tech text-[10px] text-[var(--text-muted)]">
              <span>{location}</span>
              <span className="inline-flex items-center gap-1 text-[var(--emerald-bright)]">
                <ShieldCheck className="h-3 w-3" />
                Ciberseguridad
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
