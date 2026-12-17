import type { EducationItem, ExperienceItem } from "@/types/portfolio";

// datos de mi experiencia laboral y mi formacion sacados de mi cv
// los lee el componente ExperienceEducationSection.tsx y estan ordenados de lo mas nuevo a lo mas antiguo

export const experienceList: ExperienceItem[] = [
  {
    id: "ayuntamiento-de-vera",
    organization: "Ayuntamiento de Vera",
    role: "Técnica de Sistemas, Redes y Soporte Web",
    periods: ["04/2025 – 06/2025", "09/03/2026 – 21/05/2026"],
    location: "Vera, Almería",
    summary:
      "Participación activa en el departamento de informática combinando administración de infraestructura, desarrollo web y atención técnica tanto interna como ciudadana.",
    responsibilities: [
      "Resolución de incidentes informáticos presenciales y asistencia remota.",
      "Desarrollo y diseño web adaptado a las necesidades municipales.",
      "Mantenimiento y procesos de escalabilidad de servidores.",
      "Cableado y comprobación de instalación de redes.",
      "Elaboración de documentación técnica y colaboración con diferentes departamentos.",
      "Asesoramiento y soporte ciudadano en Guadalinfo para la obtención de certificados digitales.",
      "Gestión y tramitación de solicitudes oficiales."
    ],
    tags: [
      "Servidores",
      "Redes y Cableado",
      "Desarrollo Web",
      "Certificados Digitales",
      "Soporte TI"
    ]
  }
];

export const educationList: EducationItem[] = [
  {
    id: "daw",
    title: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
    institution: "Huércal-Overa (Almería)",
    period: "En curso",
    kind: "Grado Superior",
    description:
      "Formación superior actual en Huércal-Overa centrada en desarrollo web frontend y backend, arquitectura de aplicaciones, bases de datos y despliegue de proyectos web.",
    highlight: true
  },
  {
    id: "asir",
    title: "Grado Superior en Administración de Sistemas Informáticos en Red (ASIR)",
    institution: "Titulada",
    period: "2024 – 2026",
    kind: "Grado Superior",
    description:
      "Titulación técnica superior en administración de sistemas operativos, servicios de red, bases de datos, seguridad informática y mantenimiento de servidores.",
    highlight: true
  },
  {
    id: "ciberinteligencia",
    title: "Curso de Formación Específica: Ciberinteligencia y Seguridad",
    period: "11/2023 – 04/2024",
    kind: "Especialización",
    description:
      "Especialización orientada a fundamentos de ciberseguridad, análisis de amenazas, buenas prácticas de protección y mentalidad preventiva.",
    highlight: true
  },
  {
    id: "spring-boot",
    title: "Curso de Spring Boot y Spring MVC 5",
    period: "Formación técnica",
    kind: "Curso",
    description:
      "Creación de aplicaciones web estructuradas con Spring Boot y Spring MVC 5 siguiendo una arquitectura backend limpia."
  },
  {
    id: "bash-scripting",
    title: "Curso de Bash Scripting y Automatización de Procesos",
    period: "Formación técnica",
    kind: "Curso",
    description:
      "Automatización de tareas administrativas en entornos Linux mediante scripts en Bash para mejorar eficiencia y fiabilidad."
  },
  {
    id: "scratch-award",
    title: "Tercer Puesto en el Concurso de Scratch",
    institution: "I.E.S. Cura Valera",
    period: "2024",
    kind: "Reconocimiento",
    description:
      "Reconocimiento a la creatividad y lógica de programación en competición estudiantil.",
    highlight: true
  },
  {
    id: "bachillerato",
    title: "Bachillerato de Ciencias Sociales",
    period: "2022 – 2024",
    kind: "Bachillerato",
    description:
      "Base académica previa orientada a organización, análisis y comunicación."
  }
];
