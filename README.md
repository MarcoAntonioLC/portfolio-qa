# Portafolio · Marco Antonio Limachi (QA)

Portafolio personal hecho con **React + Vite**. Muestra mi recorrido como QA,
proyectos de automatización, conocimientos y formas de contacto.

## Editar el contenido

Todo el contenido (textos, links, proyectos, conocimientos) está en un solo archivo:

```
src/data/profile.js
```

Cosas para completar ahí:

| Campo        | Qué poner                                                        |
| ------------ | ---------------------------------------------------------------- |
| `whatsapp`   | Tu número, solo dígitos y con código de país (ej. `5491122334455`) |
| `email`      | Email de contacto público                                         |
| `github`     | Link a tu perfil de GitHub                                        |
| `cv`         | `cv-marco-limachi.pdf` después de copiar el PDF a `public/`       |

## Imágenes

Van en `public/images/`. Si una imagen no existe, la web muestra una ilustración
automática, así que no se rompe nada.

| Archivo                        | Dónde se usa                          |
| ------------------------------ | ------------------------------------- |
| `marco.webp`                   | Foto de perfil en la tarjeta de contacto |
| `hero-workspace.webp`          | Imagen grande del inicio              |
| `project-whatsapp.webp`        | Proyecto 01                           |
| `project-sheets.webp`          | Proyecto 02                           |
| `project-links.webp`           | Proyecto 03                           |
| `og-image.jpg` (1200×630)      | Vista previa al compartir el link     |

## Correr en tu computadora

Necesitás [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run dev      # abre http://localhost:5173
npm run build    # genera la versión final en /dist
npm run lint     # revisa errores en el código
```

## Publicar en GitHub Pages

1. Crear un repositorio en GitHub (por ejemplo `portfolio`) y subir este proyecto.
2. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada `push` a `main` publica la web automáticamente (ver `.github/workflows/deploy.yml`).

La web queda en `https://TU-USUARIO.github.io/portfolio/`.
Si el repo se llama `TU-USUARIO.github.io`, queda directamente en `https://TU-USUARIO.github.io/`.
