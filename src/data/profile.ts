import type { ProfileData } from "@/types/portfolio";

// aqui guardo todos mis datos personales del cv para tenerlos en un solo sitio
// lo usan Navbar, HeroSection, AboutSkillsSection, ContactSection, ContactForm, WhatsAppButton y Footer
export const profileData: ProfileData = {
  fullName: "Rocío Requena González",
  shortName: "Rocío Requena",
  monogram: "R.R.G",
  role: "Administración de Sistemas, Ciberseguridad & Desarrollo Web",
  tagline: "Infraestructura sólida, mirada de ciberseguridad y criterio técnico.",
  heroSummary:
    "Titulada en Administración de Sistemas Informáticos en Red (ASIR) y actualmente cursando Desarrollo de Aplicaciones Web (DAW) en Huércal-Overa. Combino experiencia real en mantenimiento de servidores, redes, soporte técnico y desarrollo web con un especial interés en la ciberseguridad y el aprendizaje continuo.",
  aboutParagraphs: [
    "Soy titulada en Administración de Sistemas Informáticos en Red (ASIR) y actualmente estudio el Grado Superior en Desarrollo de Aplicaciones Web (DAW) en Huércal-Overa, uniendo así la administración de sistemas y redes con el desarrollo web moderno.",
    "Me caracterizo por mi constancia, adaptabilidad, responsabilidad, discreción y buen trabajo en equipo. En mis periodos de trabajo en el Ayuntamiento de Vera he participado en resolución de incidencias presenciales y remotas, desarrollo y diseño web, mantenimiento y escalabilidad de servidores, cableado de redes y asesoramiento ciudadano para certificados digitales.",
    "Tengo especial interés en el área de la ciberseguridad y una clara visión de futuro: seguir fortaleciendo mi perfil técnico combinando sistemas, desarrollo web y especialización continua."
  ],
  location: "Vera, Almería",
  postalCode: "04620",
  // Se lee desde .env.local (NEXT_PUBLIC_CONTACT_EMAIL) para no publicar mi correo personal en el repo de GitHub
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contacto@ejemplo.com",
  // cuando quiera activar mi whatsapp cambio XXXXXXXXX por mi numero con prefijo 34 (sin espacios ni +)
  whatsappNumber: "XXXXXXXXX",
  whatsappMessage:
    "Hola Rocío, he visto tu portfolio y me gustaría contactar contigo.",
  // La foto se guarda solo en local y en la VPS (esta en .gitignore); si no hay ruta muestra el marco con R.R.G
  photoPath: process.env.NEXT_PUBLIC_PHOTO_PATH || null,
  availabilityLabel: "Disponible para prácticas y oportunidades profesionales",
  mobilityInfo: ["Disponibilidad de movilidad", "Carnet de conducir"],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Básico – Intermedio" }
  ],
  softSkills: [
    "Ganas de aprender",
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
  socials: {
    // enlace directo a mi perfil de github (linkedin queda vacio hasta que lo añada)
    github: "https://github.com/rociorequena",
    linkedin: ""
  }
};

// esta funcion monta el enlace de whatsapp usando los datos de arriba
// la dejo en este archivo para poder llamarla tanto desde componentes de servidor como de cliente
// si el numero sigue siendo XXXXXXXXX abre whatsapp solo con el mensaje y sin mostrar ningun telefono
export function buildWhatsAppUrl(customMessage?: string) {
  const message = encodeURIComponent(
    customMessage ?? profileData.whatsappMessage
  );
  const cleanNumber = profileData.whatsappNumber.replace(/\s+/g, "");
  const hasRealNumber = /^\d{9,15}$/.test(cleanNumber);

  if (!hasRealNumber) {
    return `https://api.whatsapp.com/send?text=${message}`;
  }

  return `https://wa.me/${cleanNumber}?text=${message}`;
}
