import type { NextConfig } from "next";

// configuracion de next.js
// pongo output: "export" para que al compilar (npm run build) genere la carpeta estatica out/ lista para servir con nginx
// poweredByHeader en false evita enseñar la cabecera x-powered-by
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true
  },
  poweredByHeader: false
};

export default nextConfig;
