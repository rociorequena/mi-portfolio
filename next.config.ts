import type { NextConfig } from "next";

// Configuracion de Next.js preparada para exportar la web multipagina en estatico dentro de out/
// trailingSlash: true genera una carpeta por cada ruta (/sobre-mi/index.html, /proyectos/index.html...) para que Nginx las sirva directo
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  poweredByHeader: false
};

export default nextConfig;
