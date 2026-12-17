import type { AreaHabilidad, PilarTrabajo } from "@/tipos/tipos";

// Agrupa mis competencias tecnicas en 4 bloques para el selector interactivo de /sobre-mi
export const areasHabilidades: AreaHabilidad[] = [
  {
    id: "sistemas",
    titulo: "Sistemas, Servidores y Despliegue",
    subtitulo: "ASIR y contenedores",
    resumen:
      "Experiencia manteniendo servidores y resolviendo incidencias, combinada con conocimientos en despliegue de aplicaciones mediante Docker y Kubernetes.",
    tecnologias: [
      "Administración de Sistemas (ASIR)",
      "Mantenimiento y escalabilidad de servidores",
      "Despliegue de aplicaciones",
      "Docker (contenedores)",
      "Kubernetes (orquestación)",
      "Resolución de incidencias presenciales y remotas",
      "Documentación técnica"
    ]
  },
  {
    id: "ciberseguridad",
    titulo: "Ciberseguridad y Ciberinteligencia",
    subtitulo: "Área de especialización",
    resumen:
      "Mi principal foco a futuro: proteger sistemas, redes y aplicaciones con mentalidad preventiva, discreción y confidencialidad.",
    tecnologias: [
      "Ciberinteligencia y Seguridad",
      "Buenas prácticas de endurecimiento",
      "Certificados digitales",
      "Gestión segura de accesos",
      "Confidencialidad de la información",
      "Prevención básica de riesgos"
    ]
  },
  {
    id: "desarrollo",
    titulo: "Desarrollo Web y Automatización",
    subtitulo: "DAW, programación y scripting",
    resumen:
      "Programación en Java y JavaScript junto con desarrollo web moderno y automatización de procesos en Bash.",
    tecnologias: [
      "Java",
      "JavaScript",
      "TypeScript",
      "HTML y CSS",
      "Desarrollo y diseño web (DAW)",
      "Spring Boot y Spring MVC 5",
      "Bash Scripting",
      "Automatización de procesos"
    ]
  },
  {
    id: "redes",
    titulo: "Redes y Soporte Técnico",
    subtitulo: "Infraestructura física, análisis y usuarios",
    resumen:
      "Trabajo tanto en cableado, comprobación y análisis de tráfico de red con Wireshark y Nmap como en el soporte técnico a departamentos y ciudadanía.",
    tecnologias: [
      "Análisis de tráfico de red con Wireshark",
      "Escaneo y descubrimiento de red con Nmap",
      "Cableado de redes",
      "Comprobación de instalaciones de red",
      "Soporte técnico multidepartamento",
      "Asesoramiento ciudadano (Guadalinfo)",
      "Tramitación de solicitudes oficiales"
    ]
  }
];

// Cuatro principios que resumen mi forma de abordar el trabajo diario
export const pilaresTrabajo: PilarTrabajo[] = [
  {
    numero: "01",
    titulo: "Diagnóstico antes de tocar",
    etiqueta: "Método",
    descripcion:
      "Identificar la causa real de cada incidencia antes de aplicar cambios, tanto en soporte presencial como remoto."
  },
  {
    numero: "02",
    titulo: "Estabilidad en infraestructura",
    etiqueta: "Sistemas y redes",
    descripcion:
      "Cuidar el estado de servidores, cableado y despliegue para reducir errores repetitivos y mantener el servicio estable."
  },
  {
    numero: "03",
    titulo: "Seguridad y confidencialidad",
    etiqueta: "Ciberseguridad",
    descripcion:
      "Tratar accesos, certificados y documentación oficial con rigor, discreción y mentalidad preventiva."
  },
  {
    numero: "04",
    titulo: "Documentación y equipo",
    etiqueta: "Colaboración",
    descripcion:
      "Dejar cada proceso explicado con claridad para colaborar bien entre departamentos y seguir aprendiendo."
  }
];
