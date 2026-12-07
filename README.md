# derivadadx.com

Código fuente de mi sitio web personal, publicado en [derivadadx.com](https://derivadadx.com).

El sitio está en español en `/` y en inglés en `/en/`. Se genera con [Astro](https://astro.build) como HTML y CSS
estáticos, sin JavaScript en el navegador, y se publica en GitHub Pages.

## Requisitos

- Node.js 22.23.4 o superior (la versión mayor está fijada en `.nvmrc`).

## Desarrollo local

```bash
npm ci
npm run dev
```

El servidor de desarrollo queda disponible en `http://localhost:4321`.

| Comando           | Qué hace                                                                    |
| ----------------- | --------------------------------------------------------------------------- |
| `npm run dev`     | Levanta el servidor de desarrollo.                                          |
| `npm run build`   | Genera el sitio en `dist/`.                                                 |
| `npm run preview` | Sirve localmente el sitio generado.                                         |
| `npm run format`  | Formatea el código con Prettier.                                            |
| `npm run verify`  | Corre todos los checks de CI: formato, tipos, build, HTML y links internos. |

## Estructura

```text
src/
  i18n.ts          Idiomas disponibles y rutas equivalentes entre ellos.
  layouts/         Layout base: idioma, metadatos y selector de idioma.
  pages/           Páginas en español; las de inglés están en pages/en/.
.github/workflows/ CI, releases y deploy.
```

## Calidad

Cada pull request y cada push a `main` corren el workflow `CI`, que verifica el formato, los tipos, el build, la validez
del HTML generado y que no haya links internos rotos. El check es obligatorio para mergear en `main`.

## Releases y deploy

El sitio publicado corresponde siempre al último release:

1. Se ejecuta manualmente el workflow **Create release PR** sobre `main`. Calcula la versión a partir de los commits
   ([Conventional Commits](https://www.conventionalcommits.org/)), actualiza `CHANGELOG.md` y abre el PR de release.
2. Al mergear ese PR, **Publish release** crea el release en GitHub con las notas del changelog.
3. **Publish release** dispara **Deploy site**, que genera el sitio desde el tag del release y lo publica en GitHub
   Pages. También se puede ejecutar a mano para volver a publicar un release.

Los cambios que llegan a `main` no se publican hasta el siguiente release.
