# Portfolio personal — Rocío Requena González

Aplicación web multipágina creada como portfolio profesional para presentar mi perfil técnico, formación, proyectos, experiencia y vías de contacto.

## Tecnologías utilizadas

- **Next.js 15 (App Router):** arquitectura multipágina con generación estática (`output: "export"`).
- **React 19:** construcción de interfaces mediante componentes reutilizables y separación entre componentes de servidor y cliente.
- **TypeScript:** tipado estricto de datos y propiedades para evitar errores en tiempo de desarrollo.
- **Tailwind CSS v4 + CSS modular:** combinación de utilidades de maquetación adaptable (*responsive*) con hojas de estilo propias organizadas por variables, base e interfaz.
- **Lucide React:** iconografía vectorial ligera.

## Páginas de la aplicación

- `/` — **Inicio:** portada principal con presentación, retrato e índice rápido hacia el resto de secciones.
- `/sobre-mi` — **Sobre mí:** biografía, ficha de formación actual, idiomas, panel interactivo de habilidades y forma de trabajar.
- `/proyectos` — **Proyectos:** catálogo de casos prácticos con filtro interactivo por especialidad.
- `/trayectoria` — **Trayectoria:** experiencia laboral y cronología de titulaciones, cursos y reconocimientos.
- `/contacto` — **Contacto:** formulario de contacto y accesos directos.

## Organización de carpetas

- `src/app/` — rutas de las 5 páginas, plantilla raíz (`layout.tsx`) y punto de entrada de estilos (`globals.css`).
- `src/componentes/` — piezas reutilizables (`Cabecera.tsx`, `Pie.tsx`, `PanelHabilidades.tsx`, `ListaProyectos.tsx`, `FormularioContacto.tsx`, `BotonCopiarCorreo.tsx` y `BotonWhatsapp.tsx`).
- `src/datos/` — textos y listados separados de la interfaz (`perfil.ts`, `habilidades.ts`, `proyectos.ts` y `trayectoria.ts`).
- `src/estilos/` — estilos propios divididos en `variables.css`, `global.css` e `interfaz.css`.
- `src/tipos/` — interfaces TypeScript (`tipos.ts`).

## Ejecución en local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar `.env.example` como `.env.local` y completar las variables de configuración local.
3. Iniciar el entorno de desarrollo:
   ```bash
   npm run dev
   ```

La aplicación estará disponible en `http://localhost:3000`. Para comprobar tipos o generar la exportación estática:

```bash
npm run typecheck
npm run build
```
