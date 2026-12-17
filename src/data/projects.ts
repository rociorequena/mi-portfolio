import type { ProjectItem } from "@/types/portfolio";

// lista de proyectos y casos practicos que pinta el componente ProjectsBentoSection.tsx
// dejo repoUrl y demoUrl en null hasta que suba mis repos a github, cuando pegue los enlaces se activan solos

export const projectsData: ProjectItem[] = [
  {
    id: "infraestructura-soporte-municipal",
    title: "Infraestructura de Servidores, Redes y Web en Entorno Municipal",
    category: "Experiencia Práctica · ASIR",
    status: "Ayuntamiento de Vera",
    size: "featured",
    accent: "wine",
    problem:
      "Mantener operativos los equipos, servidores y conectividad de distintos departamentos municipales mientras se da soporte cercano a trabajadores y ciudadanía.",
    solution:
      "Resolución de incidencias presenciales y remotas, mantenimiento y escalabilidad de servidores, cableado y comprobación de redes, desarrollo web, documentación interna y asistencia en Guadalinfo para certificados digitales.",
    technologies: [
      "Servidores",
      "Cableado y Redes",
      "Desarrollo Web",
      "Certificados Digitales",
      "Soporte TI",
      "Documentación"
    ],
    repoUrl: null,
    demoUrl: null,
    highlights: [
      "Colaboración directa con múltiples departamentos",
      "Soporte técnico combinado: infraestructura física, software y atención al usuario",
      "Gestión y tramitación de solicitudes oficiales"
    ]
  },
  {
    id: "bash-automatizacion-procesos",
    title: "Automatización de Procesos y Tareas de Sistemas en Bash",
    category: "Sistemas · Scripting",
    status: "Formación en Bash Scripting",
    size: "tall",
    accent: "emerald",
    problem:
      "Las tareas repetitivas de mantenimiento, comprobación de estado y organización de archivos en sistemas consumen tiempo y pueden generar errores humanos.",
    solution:
      "Diseño de scripts modulares en Bash orientados a automatizar rutinas administrativas, comprobar servicios y registrar resultados de forma ordenada y repetible.",
    technologies: ["Bash Scripting", "Linux", "Automatización", "Administración de Sistemas"],
    repoUrl: null,
    demoUrl: null,
    highlights: [
      "Basado en mi formación en Bash Scripting y Automatización de Procesos",
      "Enfoque en ahorro de tiempo y reducción de errores manuales"
    ]
  },
  {
    id: "spring-boot-mvc-app",
    title: "Aplicación Web Estructurada con Spring Boot y Spring MVC 5",
    category: "Backend · Desarrollo Web",
    status: "Formación en Spring Boot",
    size: "standard",
    accent: "gold",
    problem:
      "Construir una aplicación web clara y fácil de mantener separando correctamente las responsabilidades entre datos, lógica y vistas.",
    solution:
      "Desarrollo bajo arquitectura Modelo-Vista-Controlador con Spring Boot y Spring MVC 5, rutas bien organizadas y estructura pensada para crecer de forma ordenada.",
    technologies: ["Java", "Spring Boot", "Spring MVC 5", "Diseño Web"],
    repoUrl: null,
    demoUrl: null,
    highlights: [
      "Aplicación práctica del curso de Spring Boot y Spring MVC 5"
    ]
  },
  {
    id: "ciberinteligencia-seguridad-sistemas",
    title: "Enfoque Práctico en Ciberinteligencia y Seguridad Informática",
    category: "Ciberseguridad · Especialización",
    status: "Área de especialización",
    size: "wide",
    accent: "navy",
    problem:
      "Comprender los riesgos habituales en sistemas, redes y manejo de información para actuar con criterio preventivo y proteger datos sensibles.",
    solution:
      "Aplicación de fundamentos de ciberinteligencia, buenas prácticas de seguridad, confidencialidad en el manejo de documentación oficial y orientación segura en certificados digitales.",
    technologies: [
      "Ciberinteligencia",
      "Seguridad Informática",
      "Confidencialidad",
      "Redes",
      "ASIR"
    ],
    repoUrl: null,
    demoUrl: null,
    highlights: [
      "Respaldado por el Curso de Formación Específica en Ciberinteligencia y Seguridad",
      "Línea principal de especialización en mi carrera técnica"
    ]
  }
];
