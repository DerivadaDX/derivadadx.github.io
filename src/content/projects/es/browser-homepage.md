---
title: Browser Homepage
summary: >-
  Una página de inicio para mi navegador de escritorio donde organizo los accesos directos en una grilla personalizable.
order: 4
links:
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/browser-homepage
---

Usaba la página de inicio de Brave, pero cuando la cambiaron dejó de gustarme. Así que decidí hacer la mía.

La primera versión era una página estática con los enlaces escritos directamente en el código. Al principio me
alcanzaba, pero con el tiempo se me hizo incómodo tener que editar el código cada vez que quería cambiar un enlace.

Quería poder abrir la página con un doble clic en `index.html`, sin levantar un servidor. Por eso elegí guardar los
accesos directos y la configuración de la grilla en `localStorage`, en lugar de usar una base de datos.

Para organizar el código por componentes, escribí un script de build que reemplaza etiquetas personalizadas por el HTML
de cada componente y las referencias a sus archivos CSS y JavaScript. En un archivo de configuración defino qué archivos
pertenecen a cada componente y qué etiqueta le corresponde. Así pude organizar cada componente en su propia carpeta, sin
depender de un framework.

![Accesos directos agrupados en tres filas y menú para agregar, importar o exportar accesos, configurar la grilla y elegir el tema, con el submenú de temas desplegado.](../../../assets/browser-homepage.webp)

Con un clic derecho en un espacio vacío puedo agregar un acceso directo o ajustar la cantidad de filas y columnas.
Cuando agrego un acceso, la página busca automáticamente el ícono del sitio en Icon Horse. Si prefiero usar otro, puedo
elegir una imagen de mi computadora.

Mientras arrastro un acceso, la grilla me muestra dónde va a quedar si lo suelto. También puedo dejar espacios vacíos
para separar grupos.

Para llevarme los accesos a otro navegador, los exporto a un archivo JSON y lo importo desde la misma página en el otro
navegador.
