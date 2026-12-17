// Interfaces TypeScript que definen la estructura de los datos del portfolio
// Todos los archivos de src/datos/ usan estos tipos para evitar errores al modificar textos

export interface EnlacesSociales {
  github: string;
  linkedin: string;
}

export interface DatosPerfil {
  nombreCompleto: string;
  nombreCorto: string;
  iniciales: string;
  rol: string;
  lema: string;
  resumenPortada: string;
  parrafosSobreMi: string[];
  ubicacion: string;
  codigoPostal: string;
  correo: string;
  // Numero de WhatsApp sin "+", si contiene XXXXXXXXX no expone ningun telefono
  numeroWhatsapp: string;
  mensajeWhatsapp: string;
  // Ruta de la foto local (/images/rocio-perfil.jpg) o null si no esta configurada
  rutaFoto: string | null;
  disponibilidad: string;
  movilidad: string[];
  idiomas: {
    idioma: string;
    nivel: string;
  }[];
  aptitudes: string[];
  redes: EnlacesSociales;
}

export type CategoriaProyecto = "Sistemas y Redes" | "Desarrollo" | "Ciberseguridad";

export interface AreaHabilidad {
  id: string;
  titulo: string;
  subtitulo: string;
  resumen: string;
  tecnologias: string[];
}

export interface PilarTrabajo {
  numero: string;
  titulo: string;
  etiqueta: string;
  descripcion: string;
}

export interface Proyecto {
  id: string;
  codigo: string;
  titulo: string;
  categoria: CategoriaProyecto;
  estado: string;
  problema: string;
  solucion: string;
  herramientas: string[];
  puntosClave: string[];
  urlRepo: string | null;
  urlDemo: string | null;
}

export interface ExperienciaLaboral {
  id: string;
  entidad: string;
  puesto: string;
  periodos: string[];
  ubicacion: string;
  resumen: string;
  funciones: string[];
  etiquetas: string[];
}

export interface ElementoFormacion {
  id: string;
  titulo: string;
  centro?: string;
  fecha: string;
  tipo: "Grado Superior" | "Especialización" | "Curso" | "Bachillerato" | "Reconocimiento";
  descripcion: string;
  destacado?: boolean;
}
