<h1 align="center">derivadadx.com</h1>

<p align="center">
  <a href="https://github.com/DerivadaDX/derivadadx.github.io/actions/workflows/ci.yml">
    <img src="https://github.com/DerivadaDX/derivadadx.github.io/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI">
  </a>
  <a href="https://github.com/DerivadaDX/derivadadx.github.io/actions/workflows/deploy-site.yml">
    <img src="https://github.com/DerivadaDX/derivadadx.github.io/actions/workflows/deploy-site.yml/badge.svg" alt="Despliegue en GitHub Pages">
  </a>
  <a href="https://github.com/DerivadaDX/derivadadx.github.io/releases/latest">
    <img src="https://img.shields.io/github/v/release/DerivadaDX/derivadadx.github.io" alt="Último release">
  </a>
  <a href="#licencia">
    <img src="https://img.shields.io/badge/code-GPL--3.0--only-blue" alt="Licencia del código: GPL-3.0-only">
  </a>
</p>

Código fuente de mi sitio web personal, publicado en [derivadadx.com](https://derivadadx.com).

El sitio está en español en `/` y en inglés en `/en/`. Se genera con [Astro](https://astro.build) como HTML y CSS
estáticos, con JavaScript para la selección del tema, y se publica en GitHub Pages.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.webp">
    <img src="docs/home-light.webp" alt="Página de inicio de DerivadaDX en español, con una presentación personal, un ejemplo de división justa, enlaces a Proyectos y Sobre mí e íconos de contacto">
  </picture>
</p>

## Requisitos

- Node.js 22.23.4 o superior (la _major version_ está fijada en `.nvmrc`).

## Desarrollo local

```bash
npm ci
npm run dev
```

El servidor de desarrollo queda disponible en `http://localhost:4321`.

| Comando           | Qué hace                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `npm run dev`     | Levanta el servidor de desarrollo.                                                         |
| `npm run build`   | Genera el sitio en `dist/`.                                                                |
| `npm run preview` | Sirve localmente el sitio generado.                                                        |
| `npm run format`  | Formatea el código con Prettier.                                                           |
| `npm run verify`  | Corre todos los checks de CI: formato, tipos, build, HTML, links internos y accesibilidad. |

## Estructura

```text
src/
  assets/            Recursos que se importan desde el código y se procesan al generar el sitio.
  content/           Textos en Markdown: "Sobre mí", proyectos y políticas de privacidad, un archivo por idioma.
  components/        Páginas y componentes reutilizables.
  layouts/           Layout base: idioma, metadatos, navegación y pie.
  pages/             Rutas en español, las de inglés están en pages/en/.
  styles/            Estilos globales.
  i18n.ts            Idiomas, rutas y textos de la interfaz.
  content.config.ts  Esquema de las colecciones de contenido.
public/              Archivos que se copian tal cual: fuentes, favicon, imágenes de vista previa y robots.txt.
tools/               Scripts para automatizar tareas de desarrollo y mantenimiento del sitio.
.github/workflows/   CI, releases y deploy.
```

## Imágenes generadas

Los favicons (`public/favicon.svg` y `public/favicon.ico`) y el ícono para iOS (`public/apple-touch-icon.png`) se
generan a partir de `src/assets/logo.svg` con `node tools/render-images.mjs --icons-only`. Para generar los íconos se
necesita ImageMagick 7 (`magick`).

Sin `--icons-only`, el comando también regenera las vistas previas de links (`public/og/<idioma>.png`) y requiere
Puppeteer (instalado con `npm ci`) además de ImageMagick. Hay que volver a correrlo sin esa opción si cambian el logo,
los colores o la descripción del inicio. Si cambia la descripción, actualizar primero el texto correspondiente en
`descriptions` dentro de `tools/render-images.mjs`.

## Agregar un proyecto

Crear `src/content/projects/es/<slug>.md` y, si hay versión en inglés, `src/content/projects/en/<slug>.md`, con `title`,
`summary`, `order` y `links` en el frontmatter. La página del proyecto y su entrada en el listado se generan solas. Si
falta una de las versiones, el selector de idioma lleva al listado de proyectos del otro idioma.

## Calidad

Cada pull request y cada push a `main` corren el workflow `CI`, que verifica el formato, los tipos, el build, la validez
del HTML generado, que no haya links internos rotos y la accesibilidad (WCAG 2 AA) de cada página. El check es
obligatorio para mergear en `main`.

## Releases y deploy

El sitio publicado corresponde siempre al último release:

1. Se ejecuta manualmente el workflow **Create release PR** sobre `main`. Calcula la versión a partir de los commits
   ([Conventional Commits](https://www.conventionalcommits.org/)), actualiza `CHANGELOG.md` y abre el PR de release.
2. Al mergear ese PR, **Publish release** crea el release en GitHub con las notas del changelog.
3. **Publish release** dispara **Deploy site**, que genera el sitio desde el tag del release y lo publica en GitHub
   Pages. También se puede ejecutar a mano para volver a publicar un release.

## Licencia

Copyright (c) 2018-2026 Iván Fernández (DerivadaDX)

El **código fuente** del sitio se distribuye bajo la [Licencia Pública General de GNU](LICENSE), exclusivamente en su
versión 3 (`GPL-3.0-only`). Esto incluye los componentes, las plantillas y las páginas de Astro, el código TypeScript y
JavaScript, los estilos CSS y los scripts de compilación y automatización.

**Se reservan todos los derechos sobre los siguientes contenidos originales**, que no se distribuyen bajo la GPL:

- La biografía, las descripciones de los proyectos y los demás textos personales, incluso cuando están incluidos en
  archivos de código.
- Las fotografías, las capturas de pantalla y las ilustraciones, incluida la de la página 404.
- El logo de DerivadaDX, los favicons y los demás elementos gráficos de la marca.

Los recursos de terceros conservan sus respectivas licencias. En particular, las variantes de
[New Computer Modern](public/fonts/README.md) se distribuyen bajo la
[GUST Font License](public/fonts/LICENSE-NewComputerModern.txt).
