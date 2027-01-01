# Vistas previas de repositorios

GitHub usa estas imágenes al compartir el enlace de un repositorio. Cada PNG mide 1280 × 640 píxeles.

| Repositorio                                                                                                          | Imagen                                                     |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [CakeCuttingCLI](https://github.com/DerivadaDX/CakeCuttingCLI)                                                       | [cake-cutting-cli.png](cake-cutting-cli.png)               |
| [cake-cutting-genomic-fragments-a2b2c-2026](https://github.com/DerivadaDX/cake-cutting-genomic-fragments-a2b2c-2026) | [genomic-fragments.png](genomic-fragments.png)             |
| [browser-homepage](https://github.com/DerivadaDX/browser-homepage)                                                   | [browser-homepage.png](browser-homepage.png)               |
| [corne-keyboard-firmware](https://github.com/DerivadaDX/corne-keyboard-firmware)                                     | [corne-keyboard-firmware.png](corne-keyboard-firmware.png) |
| [nvim-config](https://github.com/DerivadaDX/nvim-config)                                                             | [nvim-config.png](nvim-config.png)                         |
| [derivadadx.github.io](https://github.com/DerivadaDX/derivadadx.github.io)                                           | [personal-website.png](personal-website.png)               |
| [adivinar-el-numero](https://github.com/DerivadaDX/adivinar-el-numero)                                               | [adivinar-el-numero.png](adivinar-el-numero.png)           |

## Regenerar las imágenes

Desde la raíz del sitio, instalar las dependencias con `npm ci` y ejecutar `npm run social-previews`. El generador usa
Puppeteer y el navegador que se instala con él.

Para agregar un repositorio, guardar su SVG en [illustrations](../illustrations/) y registrar el título, la descripción
y el nombre del SVG en [repositories.json](../repositories.json). El PNG se guarda en esta carpeta con el mismo nombre
que el SVG. Actualizar la tabla y guardar los cambios junto con las imágenes generadas.

La [plantilla](../template.html) comparte [estilos](../../preview.css), tipografía y logo con las vistas previas del
sitio. Al modificar la identidad visual, regenerar las imágenes y revisar cada una antes de publicarla.

## Publicar en GitHub

**La publicación es manual.** Actualizar el PNG en este repositorio no cambia la vista previa en GitHub.

1. Abrir el repositorio de destino y entrar en **Settings → General → Social preview**.
2. Seleccionar **Edit → Upload an image** y elegir el PNG correspondiente de la tabla.
3. Comprobar la vista previa y repetir el proceso en cada repositorio cuya imagen haya cambiado.
