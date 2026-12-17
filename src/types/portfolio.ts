// aqui defino las interfaces de typescript para tener controlada la estructura de mis datos
// todos los archivos de src/data usan estos tipos y los componentes tambien

// enlaces a redes sociales (si estan vacios la web muestra "proximamente")
export interface SocialLinks {
  github: string;
  linkedin: string;
}

// datos personales sacados de mi cv (se rellenan en src/data/profile.ts)
export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  role: string;
  tagline: string;
  heroSummary: string;
  aboutParagraphs: string[];
  location: string;
  postalCode: string;
  email: string;
  // numero de whatsapp sin el "+", mientras sea XXXXXXXXX no se muestra ningun telefono
  whatsappNumber: string;
  whatsappMessage: string;
  // ruta a mi foto dentro de public/images, si esta en null se pinta el marco vacio
  photoPath: string | null;
  availabilityLabel: string;
  mobilityInfo: string[];
  languages: {
    name: string;
    level: string;
  }[];
  softSkills: string[];
  socials: SocialLinks;
}

// colores de acento permitidos en las tarjetas y pestañas
export type StackAccent = "gold" | "wine" | "emerald" | "navy";

// cada pestaña de habilidades tecnicas en src/data/stack.ts
export interface StackCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: StackAccent;
  items: string[];
  focusNote: string;
}

// bloques de mi forma de trabajar que salen debajo de las habilidades
export interface WorkPrinciple {
  step: string;
  title: string;
  tag: string;
  description: string;
  highlight: string;
}

// tamaño que ocupa cada tarjeta dentro de la rejilla bento de proyectos
export type ProjectSize = "featured" | "wide" | "tall" | "standard";

// estructura de cada proyecto en src/data/projects.ts
export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: string;
  size: ProjectSize;
  accent: StackAccent;
  problem: string;
  solution: string;
  technologies: string[];
  // si estan en null no se pone enlace roto y sale el aviso de proximamente
  repoUrl: string | null;
  demoUrl: string | null;
  highlights: string[];
}

// estructura de cada experiencia laboral en src/data/experience.ts
export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  periods: string[];
  location: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

// estructura de cada titulo, curso o premio en src/data/experience.ts
export interface EducationItem {
  id: string;
  title: string;
  institution?: string;
  period: string;
  kind: "Grado Superior" | "Especialización" | "Curso" | "Bachillerato" | "Reconocimiento";
  description: string;
  highlight?: boolean;
}
