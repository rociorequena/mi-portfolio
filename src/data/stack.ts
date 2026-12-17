import type { StackCategory, WorkPrinciple } from "@/types/portfolio";

// aqui guardo mis habilidades tecnicas divididas en 4 pestañas y mi forma de trabajar
// estos datos se muestran en AboutSkillsSection.tsx

export const stackCategories: StackCategory[] = [
  {
    id: "sistemas-servidores",
    title: "Sistemas, Servidores & Despliegue",
    subtitle: "ASIR, contenedores y administración",
    accent: "emerald",
    items: [
      "Administración de Sistemas (ASIR)",
      "Mantenimiento y escalabilidad de servidores",
      "Despliegue de aplicaciones",
      "Docker (contenedores)",
      "Kubernetes (orquestación)",
      "Resolución de incidencias presenciales y remotas",
      "Elaboración de documentación técnica"
    ],
    focusNote:
      "Experiencia directa manteniendo servidores y resolviendo incidencias, junto con conocimientos en despliegue de aplicaciones con Docker y Kubernetes."
  },
  {
    id: "ciberseguridad",
    title: "Ciberseguridad & Ciberinteligencia",
    subtitle: "Área de especialización",
    accent: "wine",
    items: [
      "Ciberinteligencia y Seguridad",
      "Discreción y confidencialidad",
      "Certificados digitales",
      "Buenas prácticas de seguridad",
      "Prevención y análisis básico de riesgos",
      "Gestión segura de accesos"
    ],
    focusNote:
      "Mi mayor área de interés profesional: comprender cómo proteger sistemas, datos y usuarios aplicando buenas prácticas desde la base."
  },
  {
    id: "redes-soporte",
    title: "Redes & Soporte Técnico",
    subtitle: "Conectividad y atención a usuarios",
    accent: "navy",
    items: [
      "Cableado de redes",
      "Comprobación de instalaciones de red",
      "Soporte técnico multidepartamento",
      "Asesoramiento ciudadano (Guadalinfo)",
      "Gestión de solicitudes oficiales",
      "Manejo de herramientas digitales"
    ],
    focusNote:
      "Trato cercano y resolutivo tanto en la parte física de red y cableado como en el acompañamiento técnico a usuarios y departamentos."
  },
  {
    id: "desarrollo-automatizacion",
    title: "Desarrollo & Automatización",
    subtitle: "DAW, programación y scripting",
    accent: "gold",
    items: [
      "Java",
      "JavaScript",
      "HTML & CSS",
      "Desarrollo y diseño web (DAW)",
      "Spring Boot & Spring MVC 5",
      "Bash Scripting",
      "Automatización de procesos"
    ],
    focusNote:
      "Combino programación en Java y JavaScript con desarrollo web moderno y automatización de procesos en Bash para crear soluciones claras y eficientes."
  }
];

// cuatro tarjetas pequeñas que resumen como trabajo en el dia a dia
export const workPrinciples: WorkPrinciple[] = [
  {
    step: "01",
    title: "Diagnóstico con método",
    tag: "Resolución de incidencias",
    description:
      "Analizar el origen real de cada problema informático antes de actuar, tanto en soporte presencial como remoto.",
    highlight: "Orden y claridad"
  },
  {
    step: "02",
    title: "Infraestructura fiable",
    tag: "Servidores & Redes",
    description:
      "Cuidar el mantenimiento de servidores, la escalabilidad y la comprobación de redes para evitar caídas y fallos recurrentes.",
    highlight: "Estabilidad diaria"
  },
  {
    step: "03",
    title: "Mentalidad de seguridad",
    tag: "Ciberseguridad",
    description:
      "Trabajar siempre con discreción, confidencialidad y buenas prácticas en la gestión de accesos, datos y certificados digitales.",
    highlight: "Confianza y rigor"
  },
  {
    step: "04",
    title: "Colaboración y mejora continua",
    tag: "Trabajo en equipo",
    description:
      "Documentar lo aprendido, colaborar entre departamentos y mantener una formación constante en nuevas tecnologías.",
    highlight: "Visión a futuro"
  }
];
