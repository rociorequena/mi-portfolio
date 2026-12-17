"use client";

import { motion } from "motion/react";
import { ArrowDownRight, Mail, MapPin, Shield, GraduationCap, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";
import { ProfilePhotoFrame } from "@/components/ui/ProfilePhotoFrame";

// primera pantalla de la web (portada) con mi nombre, presentacion, botones y el marco de mi foto
// lleva use client por las animaciones de entrada de motion y lee los datos desde src/data/profile.ts
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 md:pb-28 md:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* parte izquierda con mi presentacion y los botones */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* etiqueta de disponibilidad con punto verde animado */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-white/90 px-4 py-1.5 shadow-xs backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[var(--emerald-bright)] animate-status-pulse" />
              <span className="font-mono-tech text-[11px] tracking-[0.04em] text-[var(--text-primary)] sm:text-xs">
                {profileData.availabilityLabel}
              </span>
              <span className="hidden items-center gap-1 border-l border-[var(--border-medium)] pl-2.5 font-mono-tech text-[10px] text-[var(--accent-light)] sm:inline-flex">
                <Sparkles className="h-3 w-3 text-[var(--accent-main)]" />
                {profileData.location}
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent-main)]"
          >
            {profileData.role}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-3 text-5xl font-medium leading-[1.02] text-[var(--text-primary)] sm:text-6xl lg:text-[4.35rem]"
          >
            Rocío Requena{" "}
            <span className="block italic text-accent-gradient sm:inline">
              González
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-display mt-5 text-xl italic leading-snug text-[var(--accent-light)] sm:text-2xl"
          >
            &ldquo;{profileData.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base"
          >
            {profileData.heroSummary}
          </motion.p>

          {/* botones para bajar a contacto o a proyectos */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contacto" className="btn-primary">
              <Mail className="h-4 w-4 text-white/90" />
              <span>Contactar conmigo</span>
            </a>

            <a href="#proyectos" className="btn-secondary">
              <span>Ver proyectos y casos</span>
              <ArrowDownRight className="h-4 w-4 text-[var(--accent-main)]" />
            </a>
          </motion.div>

          {/* resumen rapido de donde soy y lo que estudio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-main)]" />
              {profileData.postalCode} {profileData.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-light)]" />
              Titulada en ASIR · Cursando DAW
            </span>
            <span className="inline-flex items-center gap-2">
              <Shield className="h-3.5 w-3.5 text-[var(--emerald-bright)]" />
              Interés en Ciberseguridad
            </span>
          </motion.div>
        </div>

        {/* parte derecha con el marco vacio para mi foto */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <ProfilePhotoFrame
            photoPath={profileData.photoPath}
            fullName={profileData.fullName}
            monogram={profileData.monogram}
            location={profileData.location}
          />
        </motion.div>
      </div>
    </section>
  );
}
