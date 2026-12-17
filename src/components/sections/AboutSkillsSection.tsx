"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu,
  Globe,
  Layers,
  Lock,
  Network,
  Server,
  Car,
  CheckCircle2
} from "lucide-react";
import { profileData } from "@/data/profile";
import { stackCategories, workPrinciples } from "@/data/stack";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { StackAccent } from "@/types/portfolio";

// segunda seccion: sobre mi, pestañas interactivas de habilidades y mi forma de trabajar
// lleva use client porque guarda en selectedId (useState) que pestaña esta seleccionada
// los textos salen de src/data/profile.ts y src/data/stack.ts

// relaciona cada id de categoria con su icono correspondiente
const iconByCategory: Record<string, typeof Server> = {
  "sistemas-servidores": Server,
  ciberseguridad: Lock,
  "redes-soporte": Network,
  "desarrollo-automatizacion": Cpu
};

// devuelve las clases de color segun si la pestaña esta activa o no
function getAccentClasses(accent: StackAccent, active: boolean) {
  if (!active) {
    return "border-[var(--border-subtle)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:bg-white";
  }
  switch (accent) {
    case "emerald":
      return "border-[rgba(22,101,74,0.45)] bg-[rgba(22,101,74,0.09)] text-[var(--text-primary)] shadow-xs";
    case "wine":
      return "border-[rgba(158,30,54,0.45)] bg-[rgba(158,30,54,0.08)] text-[var(--text-primary)] shadow-xs";
    case "gold":
      return "border-[rgba(26,22,24,0.3)] bg-[rgba(26,22,24,0.06)] text-[var(--text-primary)] shadow-xs";
    case "navy":
      return "border-[rgba(26,22,24,0.3)] bg-white text-[var(--text-primary)] shadow-xs";
  }
}

export function AboutSkillsSection() {
  const [selectedId, setSelectedId] = useState<string>(stackCategories[0].id);
  const activeCategory =
    stackCategories.find((item) => item.id === selectedId) ?? stackCategories[0];

  return (
    <section
      id="habilidades"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <MotionReveal>
        <SectionHeader
          index="01"
          eyebrow="Sobre mí & Habilidades"
          title="Criterio técnico con"
          accentWord="identidad propia"
          description="Sistemas, redes, ciberseguridad y desarrollo unidos a constancia, organización y ganas reales de seguir aprendiendo."
        />
      </MotionReveal>

      {/* arriba van sobre mi a la izquierda y mis habilidades con pestañas a la derecha */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* tarjeta de acerca de mi, idiomas y movilidad */}
        <MotionReveal className="lg:col-span-5" delay={0.06}>
          <div className="card flex h-full flex-col justify-between p-7 sm:p-8">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-main)]">
                Acerca de mí
              </p>
              <h3 className="font-display mt-2 text-3xl font-medium text-[var(--text-primary)]">
                Constancia, método y{" "}
                <span className="italic text-accent-gradient">visión a futuro</span>
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {profileData.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* idiomas y carnet/movilidad sacados de mi cv */}
            <div className="mt-7 space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <div className="grid grid-cols-2 gap-3">
                {profileData.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                      <Globe className="h-3.5 w-3.5 text-[var(--accent-main)]" />
                      {lang.name}
                    </div>
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {lang.level}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {profileData.mobilityInfo.map((info) => (
                  <span
                    key={info}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(22,101,74,0.24)] bg-[rgba(22,101,74,0.08)] px-3 py-1 text-[11px] font-medium text-[var(--emerald-bright)]"
                  >
                    <Car className="h-3 w-3" />
                    {info}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* tarjeta con el selector de habilidades y las aptitudes */}
        <MotionReveal className="lg:col-span-7" delay={0.12}>
          <div className="card flex h-full flex-col justify-between p-7 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--emerald-bright)]">
                    Mapa de competencias
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-medium text-[var(--text-primary)]">
                    Habilidades técnicas
                  </h3>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  Selecciona un área
                </span>
              </div>

              {/* botones de las 4 categorias */}
              <div
                role="tablist"
                aria-label="Áreas de conocimiento técnico"
                className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {stackCategories.map((category) => {
                  const Icon = iconByCategory[category.id] ?? Layers;
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(category.id)}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300 cursor-pointer ${getAccentClasses(
                        category.accent,
                        isActive
                      )}`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white text-[var(--accent-main)] shadow-2xs">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {category.title}
                        </p>
                        <p className="truncate text-[11px] text-[var(--text-muted)]">
                          {category.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* contenido que cambia con animacion segun la pestaña elegida */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-muted)] p-5"
                >
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeCategory.focusNote}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeCategory.items.map((skill) => (
                      <span key={skill} className="tech-pill">
                        <CheckCircle2 className="h-3 w-3 text-[var(--emerald-bright)]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* etiquetas con mis aptitudes personales del cv */}
            <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
              <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-muted)]">
                Aptitudes personales
              </p>
              <div className="flex flex-wrap gap-2">
                {profileData.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--accent-border)] bg-[rgba(158,30,54,0.06)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      {/* bloque de abajo con las 4 tarjetas de como trabajo */}
      <MotionReveal delay={0.18} className="mt-8">
        <div className="card card-emerald p-7 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--emerald-bright)]">
                Enfoque profesional
              </p>
              <h3 className="font-display mt-1 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                Cómo abordo cada{" "}
                <span className="italic text-accent-gradient">reto técnico</span>
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              Método · Seguridad · Equipo
            </span>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {workPrinciples.map((principle) => (
              <div
                key={principle.step}
                className="relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white/90 p-5 shadow-2xs transition-colors duration-300 hover:border-[var(--accent-border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-medium text-[var(--accent-main)]">
                      {principle.step}
                    </span>
                    <span className="rounded-full border border-[rgba(22,101,74,0.22)] bg-[rgba(22,101,74,0.08)] px-2.5 py-0.5 font-mono-tech text-[10px] text-[var(--emerald-bright)]">
                      {principle.highlight}
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-xl font-medium text-[var(--text-primary)]">
                    {principle.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {principle.description}
                  </p>
                </div>

                <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono-tech text-[10px] text-[var(--accent-light)]">
                  {principle.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
