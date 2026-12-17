import type { DatosPerfil } from "@/tipos/tipos";

// Centraliza mis datos personales y del CV para que todas las paginas lean desde el mismo archivo
// El correo y la ruta de la foto vienen de .env.local para no exponer datos privados en GitHub
export const datosPerfil: DatosPerfil = {
  nombreCompleto: "Rocío Requena González",
  nombreCorto: "Rocío Requena",
  iniciales: "R.R.G",
  rol: "Administración de Sistemas, Ciberseguridad & Desarrollo Web",
  lema: "Infraestructura sólida, mentalidad de seguridad y desarrollo con criterio.",
  resumenPortada:
    "Titulada en Administración de Sistemas Informáticos en Red (ASIR) y estudiante de Desarrollo de Aplicaciones Web (DAW) en Huércal-Overa. Combino experiencia real en servidores, redes y soporte técnico con desarrollo web y especialización en ciberseguridad.",
  parrafosSobreMi: [
    "Soy titulada en Administración de Sistemas Informáticos en Red (ASIR) y actualmente curso el Grado Superior en Desarrollo de Aplicaciones Web (DAW) en Huércal-Overa, uniendo la base de infraestructura y redes con la programación web.",
    "Me caracterizo por la constancia, la adaptabilidad, la responsabilidad y el trabajo en equipo. Durante mis periodos en el Ayuntamiento de Vera he resuelto incidencias presenciales y remotas, mantenido servidores, trabajado en cableado y redes, colaborado en desarrollo web y dado soporte ciudadano en certificados digitales.",
    "Mi objetivo es seguir creciendo profesionalmente en el área de la ciberseguridad, el despliegue seguro de aplicaciones y el desarrollo, aplicando buenas prácticas desde la primera línea de código hasta el sistema."
  ],
  ubicacion: "Vera, Almería",
  codigoPostal: "04620",
  correo: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contacto@ejemplo.com",
  // Mientras siga en XXXXXXXXX no muestra ningun numero de telefono en el enlace de WhatsApp
  numeroWhatsapp: "XXXXXXXXX",
  mensajeWhatsapp:
    "Hola Rocío, he visto tu portfolio y me gustaría contactar contigo.",
  rutaFoto: process.env.NEXT_PUBLIC_PHOTO_PATH || null,
  disponibilidad: "Disponible para prácticas y oportunidades",
  movilidad: ["Disponibilidad de movilidad", "Carnet de conducir"],
  idiomas: [
    { idioma: "Español", nivel: "Nativo" },
    { idioma: "Inglés", nivel: "Básico – Intermedio" }
  ],
  aptitudes: [
    "Resolución de problemas",
    "Trabajo en equipo",
    "Capacidad de adaptación",
    "Aprendizaje continuo",
    "Organización y método",
    "Puntualidad y responsabilidad",
    "Flexibilidad y polivalencia",
    "Dedicación al trabajo",
    "Discreción y confidencialidad"
  ],
  redes: {
    github: "https://github.com/rociorequena",
    linkedin: ""
  }
};

// Construye la URL de WhatsApp a partir de los datos anteriores
// Si numeroWhatsapp no contiene solo digitos (como XXXXXXXXX), abre WhatsApp solo con el texto sin numero
export function construirEnlaceWhatsapp(mensajePersonalizado?: string) {
  const texto = encodeURIComponent(
    mensajePersonalizado ?? datosPerfil.mensajeWhatsapp
  );
  const numeroLimpio = datosPerfil.numeroWhatsapp.replace(/\s+/g, "");
  const esNumeroValido = /^\d{9,15}$/.test(numeroLimpio);

  if (!esNumeroValido) {
    return `https://api.whatsapp.com/send?text=${texto}`;
  }

  return `https://wa.me/${numeroLimpio}?text=${texto}`;
}
