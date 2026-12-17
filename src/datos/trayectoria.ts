import type { ElementoFormacion, ExperienciaLaboral } from "@/tipos/tipos";

// Datos de experiencia laboral y formacion ordenados de lo mas reciente a lo mas antiguo
// Se muestran en la pagina dedicada /trayectoria

export const listaExperiencia: ExperienciaLaboral[] = [
  {
    id: "ayuntamiento-vera",
    entidad: "Ayuntamiento de Vera",
    puesto: "Técnica de Sistemas, Redes y Soporte Web",
    periodos: ["04/2025 – 06/2025", "09/03/2026 – 21/05/2026"],
    ubicacion: "Vera, Almería",
    resumen:
      "Participación directa en el área de informática combinando mantenimiento de infraestructura, desarrollo web, soporte interno y atención ciudadana.",
    funciones: [
      "Resolución de incidentes informáticos presenciales y asistencia remota.",
      "Desarrollo y diseño web adaptado a las necesidades municipales.",
      "Mantenimiento y procesos de escalabilidad de servidores.",
      "Cableado y comprobación de instalación de redes.",
      "Elaboración de documentación técnica y colaboración con diferentes departamentos.",
      "Asesoramiento y soporte ciudadano en Guadalinfo para la obtención de certificados digitales.",
      "Gestión y tramitación de solicitudes oficiales."
    ],
    etiquetas: [
      "Servidores",
      "Redes y Cableado",
      "Desarrollo Web",
      "Certificados Digitales",
      "Soporte TI"
    ]
  }
];

export const listaFormacion: ElementoFormacion[] = [
  {
    id: "daw",
    titulo: "Grado Superior en Desarrollo de Aplicaciones Web (DAW)",
    centro: "Huércal-Overa (Almería)",
    fecha: "En curso",
    tipo: "Grado Superior",
    descripcion:
      "Formación superior actual centrada en desarrollo web frontend y backend, Java, JavaScript, bases de datos y despliegue de aplicaciones.",
    destacado: true
  },
  {
    id: "asir",
    titulo: "Grado Superior en Administración de Sistemas Informáticos en Red (ASIR)",
    centro: "Titulada",
    fecha: "2024 – 2026",
    tipo: "Grado Superior",
    descripcion:
      "Titulación técnica superior en administración de sistemas operativos, servicios de red, servidores, bases de datos y seguridad informática.",
    destacado: true
  },
  {
    id: "ciberinteligencia",
    titulo: "Curso de Formación Específica: Ciberinteligencia y Seguridad",
    centro: "Universidad de Salamanca",
    fecha: "11/2023 – 04/2024",
    tipo: "Especialización",
    descripcion:
      "Formación especializada impartida con la Universidad de Salamanca en fundamentos de ciberseguridad, análisis preventivo de riesgos y protección de la información.",
    destacado: true
  },
  {
    id: "spring-boot",
    titulo: "Curso de Spring Boot y Spring MVC 5",
    fecha: "Formación técnica",
    tipo: "Curso",
    descripcion:
      "Creación de aplicaciones web estructuradas con Spring Boot y Spring MVC 5 siguiendo una arquitectura backend organizada."
  },
  {
    id: "bash-scripting",
    titulo: "Curso de Bash Scripting y Automatización de Procesos",
    fecha: "Formación técnica",
    tipo: "Curso",
    descripcion:
      "Automatización de tareas administrativas en entornos Linux mediante scripts en Bash."
  },
  {
    id: "scratch",
    titulo: "Tercer Puesto en el Concurso de Scratch",
    centro: "I.E.S. Cura Valera",
    fecha: "2024",
    tipo: "Reconocimiento",
    descripcion:
      "Reconocimiento a la lógica de programación y creatividad en competición estudiantil.",
    destacado: true
  },
  {
    id: "bachillerato",
    titulo: "Bachillerato de Ciencias Sociales",
    fecha: "2022 – 2024",
    tipo: "Bachillerato",
    descripcion:
      "Formación previa orientada al análisis, la organización y la comunicación."
  }
];
