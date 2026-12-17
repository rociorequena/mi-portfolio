"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

// pongo use client porque la animacion de entrada al bajar por la pagina corre en el navegador
// lo uso para envolver secciones y que aparezcan suavemente solo la primera vez que se ven
interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  yOffset = 22,
  className = ""
}: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
