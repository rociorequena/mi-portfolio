import type { Proyecto } from "@/tipos/tipos";

// Catalogo de proyectos y casos practicos mostrados en la pagina /proyectos con filtro por categoria
// Si urlRepo o urlDemo son null, el componente muestra "Repositorio próximamente" sin enlaces rotos
export const listaProyectos: Proyecto[] = [
  {
    id: "entorno-municipal",
    codigo: "PRJ-01",
    titulo: "Infraestructura de Servidores, Redes y Web en Entorno Municipal",
    categoria: "Sistemas y Redes",
    estado: "Experiencia en Ayuntamiento de Vera",
    problema:
      "Asegurar el funcionamiento diario de equipos, servidores y conectividad entre distintos departamentos mientras se atiende también soporte digital a la ciudadanía.",
    solucion:
      "Resolución de incidencias presenciales y remotas, mantenimiento y escalabilidad de servidores, cableado y testeo de red, desarrollo web, documentación interna y asistencia en Guadalinfo para certificados digitales.",
    herramientas: [
      "Servidores",
      "Cableado y Redes",
      "Desarrollo Web",
      "Certificados Digitales",
      "Soporte TI",
      "Documentación"
    ],
    puntosClave: [
      "Colaboración transversal con varios departamentos municipales",
      "Gestión y tramitación de solicitudes oficiales y soporte en Guadalinfo"
    ],
    urlRepo: null,
    urlDemo: null
  },
  {
    id: "automatizacion-bash",
    codigo: "PRJ-02",
    titulo: "Automatización de Procesos y Rutinas de Sistemas en Bash",
    categoria: "Sistemas y Redes",
    estado: "Formación en Bash Scripting",
    problema:
      "Las tareas administrativas repetitivas de comprobación de servicios y mantenimiento manual consumen tiempo y aumentan el margen de error.",
    solucion:
      "Diseño de scripts modulares en Bash orientados a automatizar revisiones del sistema, organización de tareas y generación de registros ordenados.",
    herramientas: ["Bash Scripting", "Linux", "Automatización", "Administración de Sistemas"],
    puntosClave: [
      "Aplicación práctica del curso de Bash Scripting y Automatización de Procesos",
      "Pensado para diagnóstico rápido y repetible en entornos Linux"
    ],
    urlRepo: null,
    urlDemo: null
  },
  {
    id: "app-spring-boot",
    codigo: "PRJ-03",
    titulo: "Aplicación Web Estructurada con Spring Boot y Spring MVC 5",
    categoria: "Desarrollo",
    estado: "Formación en Java y Spring",
    problema:
      "Organizar una aplicación web separando correctamente lógica de negocio, controladores y vistas para facilitar su mantenimiento.",
    solucion:
      "Desarrollo en Java siguiendo el patrón Modelo-Vista-Controlador con Spring Boot y Spring MVC 5, rutas estructuradas y separación limpia por capas.",
    herramientas: ["Java", "Spring Boot", "Spring MVC 5", "HTML y CSS"],
    puntosClave: [
      "Proyecto práctico del curso de Spring Boot y Spring MVC 5",
      "Base sólida para combinar con el ciclo actual de DAW"
    ],
    urlRepo: null,
    urlDemo: null
  },
  {
    id: "ciberinteligencia-seguridad",
    codigo: "PRJ-04",
    titulo: "Prácticas de Ciberinteligencia y Seguridad en Sistemas",
    categoria: "Ciberseguridad",
    estado: "Área de especialización",
    problema:
      "Detectar riesgos habituales en sistemas, redes y gestión de documentación sensible antes de que deriven en incidentes.",
    solucion:
      "Aplicación de fundamentos de ciberinteligencia, prácticas de análisis de tráfico con Wireshark y escaneo de puertos con Nmap, principio de mínimo privilegio y soporte seguro en certificados digitales.",
    herramientas: ["Ciberinteligencia", "Wireshark", "Nmap", "Docker", "Kubernetes", "Redes"],
    puntosClave: [
      "Respaldado por el curso de Ciberinteligencia y Seguridad de la Universidad de Salamanca",
      "Prácticas de captura de paquetes y auditoría de red en entornos controlados"
    ],
    urlRepo: null,
    urlDemo: null
  }
];
