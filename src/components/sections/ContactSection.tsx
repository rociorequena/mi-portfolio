import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck
} from "lucide-react";
import { profileData, buildWhatsAppUrl } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ContactForm } from "@/components/ui/ContactForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

// quinta y ultima seccion: a la izquierda mis datos directos (correo copiable, whatsapp, ubicacion y redes) y a la derecha el formulario (ContactForm.tsx)
// lee los datos de src/data/profile.ts; si github o linkedin estan vacios los enseña como "pronto"
export function ContactSection() {
  const hasGithub = Boolean(profileData.socials.github);
  const hasLinkedin = Boolean(profileData.socials.linkedin);

  return (
    <section
      id="contacto"
      className="relative mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 md:pb-32 md:pt-24"
    >
      <MotionReveal>
        <SectionHeader
          index="04"
          eyebrow="Contacto"
          title="Construyamos algo"
          accentWord="sólido"
          description="Si buscas un perfil comprometido en sistemas, ciberseguridad o desarrollo web, puedes escribirme por el formulario, por correo o directamente por WhatsApp."
        />
      </MotionReveal>

      <MotionReveal delay={0.08}>
        <div className="card card-wine overflow-hidden p-7 sm:p-10 md:p-11">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* izquierda: correo, whatsapp, ubicacion y redes */}
            <div className="space-y-5 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(22,101,74,0.25)] bg-[rgba(22,101,74,0.08)] px-3.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--emerald-bright)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {profileData.availabilityLabel}
                </div>

                <h3 className="font-display mt-4 text-3xl font-medium leading-tight text-[var(--text-primary)]">
                  Hablemos sobre tu equipo o proyecto
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Respondo rápido por correo y WhatsApp. Total disponibilidad
                  para ampliar detalles de mi formación o experiencia.
                </p>
              </div>

              {/* tarjeta con mi email y el boton para copiarlo */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white/90 p-4 shadow-2xs">
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[rgba(158,30,54,0.08)] text-[var(--accent-main)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      Email directo
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="block truncate text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-light)]"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <div className="mt-3.5">
                  <CopyEmailButton email={profileData.email} compact />
                </div>
              </div>

              {/* boton directo a whatsapp */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[rgba(22,101,74,0.28)] bg-[rgba(22,101,74,0.08)] px-5 py-4 transition-all duration-300 hover:border-[var(--emerald-bright)] hover:bg-[rgba(22,101,74,0.14)]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(22,101,74,0.25)] bg-white text-[var(--emerald-bright)] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-[var(--text-primary)]">
                      WhatsApp directo
                    </span>
                    <span className="block font-mono-tech text-[11px] text-[var(--emerald-bright)]">
                      Mensaje rápido en un clic
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--emerald-bright)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              {/* de donde soy y disponibilidad para moverme */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-white/90 p-4 shadow-2xs">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-main)]">
                  <MapPin className="h-3.5 w-3.5" />
                  Ubicación &amp; Movilidad
                </div>
                <p className="mt-1.5 font-display text-xl text-[var(--text-primary)]">
                  {profileData.postalCode} {profileData.location}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {profileData.mobilityInfo.join(" · ")}
                </p>
              </div>

              {/* tarjetas de github y linkedin */}
              <div className="grid grid-cols-2 gap-3">
                {hasGithub ? (
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[var(--accent-border)] bg-white px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-all hover:border-[var(--accent-main)]"
                  >
                    <span className="flex items-center gap-2">
                      <Github className="h-4 w-4 text-[var(--accent-main)]" />
                      GitHub
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-light)]" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/80 px-4 py-3">
                    <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <Github className="h-4 w-4 text-[var(--accent-muted)]" />
                      GitHub
                    </span>
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Pronto
                    </span>
                  </div>
                )}

                {hasLinkedin ? (
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[var(--accent-border)] bg-white px-4 py-3 text-xs font-medium text-[var(--text-primary)] transition-all hover:border-[var(--accent-main)]"
                  >
                    <span className="flex items-center gap-2">
                      <Linkedin className="h-4 w-4 text-[var(--accent-main)]" />
                      LinkedIn
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-light)]" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/80 px-4 py-3">
                    <span className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <Linkedin className="h-4 w-4 text-[var(--accent-muted)]" />
                      LinkedIn
                    </span>
                    <span className="font-mono-tech text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Pronto
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* derecha: el formulario para enviarme un mensaje */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
