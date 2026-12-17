# Portfolio personal — Rocío Requena González

Este es el repositorio de mi portfolio personal. Soy titulada en ASIR y actualmente estoy cursando DAW en Huércal-Overa, y aquí recojo mi experiencia, formación, habilidades, proyectos y contacto.

## Cómo está organizado el proyecto

- `public/images/` -> carpeta local donde guardo mi foto de perfil (ignorada en `.gitignore` para no subirla a GitHub).
- `src/app/` -> base de la aplicación en Next.js:
  - `layout.tsx` carga las fuentes de Google y envuelve toda la web con el fondo, la barra de navegación, el pie de página y el botón flotante de WhatsApp.
  - `page.tsx` junta las 5 secciones principales de la web en orden.
  - `globals.css` importa Tailwind y mis 4 hojas de estilos de `src/styles/`.
- `src/styles/` -> el CSS separado en 4 archivos para mantenerlo ordenado:
  - `tokens.css` guarda las variables de colores (marfil piedra, blanco, negro carbón, rojo burdeos y verde bosque), sombras y fuentes.
  - `base.css` estilos generales, desplazamiento suave y barra lateral.
  - `components.css` clases reutilizables (tarjetas, botones, marco de foto, etiquetas y campos del formulario).
  - `animations.css` animaciones pequeñas en CSS (pulso de disponibilidad y movimiento suave del fondo).
- `src/types/portfolio.ts` -> interfaces de TypeScript para tipar todos mis datos.
- `src/data/` -> aquí están todos mis textos y datos separados del diseño (`profile.ts`, `stack.ts`, `projects.ts` y `experience.ts`).
- `src/components/` -> dividido en `layout/` (fondo, menú y pie), `sections/` (los 5 bloques de la página) y `ui/` (componentes pequeños reutilizables como el formulario, el marco de la foto, el botón de copiar email y WhatsApp).

## Cosas importantes de cómo está hecho

- **Datos separados de los componentes:** ningún dato de mi CV está metido a pelo en los componentes; todo se lee desde `src/data/` usando los tipos de `src/types/portfolio.ts`.
- **Servidor y cliente en Next.js:** los componentes que solo muestran texto e información (como proyectos, trayectoria o el pie) son componentes de servidor. Solo llevan `"use client"` los que tienen interacción o estado en el navegador (menú móvil, pestañas de habilidades, formulario, botón de copiar correo, animaciones y WhatsApp).
- **Formulario directo al correo:** envía los mensajes en segundo plano con `fetch` a través de FormSubmit sin abrir el gestor de correo del visitante.
- **Exportación estática lista:** en `next.config.ts` está configurado `output: "export"`, así que `npm run build` genera directamente la carpeta estática `out/` lista para servir desde un servidor web como Nginx.

## Qué tocar cuando quiera actualizar mis datos

- **Cambiar mi foto:** sustituir `public/images/rocio-perfil.jpg` (o actualizar `photoPath` en `src/data/profile.ts`).
- **Activar mi número de WhatsApp:** cambiar `"XXXXXXXXX"` por mi número con prefijo `34` en `src/data/profile.ts`. Mientras siga en `"XXXXXXXXX"` abre WhatsApp solo con el mensaje y sin enseñar ningún teléfono.
- **LinkedIn y enlaces de repositorios:** rellenar `socials.linkedin` en `src/data/profile.ts` y `repoUrl` / `demoUrl` en `src/data/projects.ts`.
- **Colores de la web:** se cambian todos desde `src/styles/tokens.css`.

## Configuración local y datos privados

El correo de contacto y la foto no se suben al repositorio. Para probar en local copia `.env.example` como `.env.local` y rellena:

```env
NEXT_PUBLIC_CONTACT_EMAIL=tu-correo@ejemplo.com
NEXT_PUBLIC_PHOTO_PATH=/images/rocio-perfil.jpg
```

## Comandos para arrancarlo en local

```bash
npm install
npm run dev
```

Con eso se abre en `http://localhost:3000`. Para comprobar tipos o generar la carpeta estática `out/`:

```bash
npm run typecheck
npm run build
```
