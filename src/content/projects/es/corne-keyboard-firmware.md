---
title: Corne Keyboard Firmware
summary: >-
  Mi configuración de QMK y Vial para el Corne, un teclado mecánico dividido de 42 teclas.
order: 2
links:
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/corne-keyboard-firmware
  - label: Versiones del firmware
    url: https://github.com/DerivadaDX/corne-keyboard-firmware/releases
---

Los teclados divididos me gustaron desde que los vi. Me atraía la idea de poder decidir qué hacía cada tecla y aprender
a usarlos me parecía un lindo desafío. Además, en esa época me dolía constantemente la mano izquierda cuando usaba un
teclado convencional.

Un compañero de trabajo me pasó el contacto de [@cornekeyboard.ar](https://www.instagram.com/cornekeyboard.ar/) y
terminamos comprando uno cada uno.

![Mi Corne con teclas sin inscripciones, detalles en rosa y celeste y mi logo en la pantalla derecha](../../../assets/corne.webp)

El teclado venía con las teclas en blanco. Me gustaba el diseño minimalista y quería aprender a escribir sin mirar. Lo
usé todos los días desde el principio, incluso para trabajar. Me llevó unas semanas acostumbrarme. Hoy es mi teclado
principal y ya no me duele la mano todo el tiempo.

Soy programador. Si algo es programable y está a mi alcance, difícilmente me resista a investigar cómo hacerlo. En este
caso, empecé por algo que no podía hacer desde Vial: reemplazar la imagen de la pantalla OLED derecha por mi logo. Para
eso tuve que modificar el firmware. La pantalla izquierda sigue mostrando la capa activa y la tecla que estoy
presionando.

Para tener a mano todas las funciones que necesito con solo 42 teclas, uso cuatro capas:

- **Capa 0:** letras y teclas de uso cotidiano.
- **Capa 1:** fila de números y sus símbolos, navegación y teclas como Impr Pant y Bloq Mayús.
- **Capa 2:** teclas de función y símbolos especiales.
- **Capa 3:** teclado numérico.

También quería probar _Tap Dance_, una función que no estaba disponible en el firmware original. Mientras me
acostumbraba al teclado, probé varias combinaciones en Vial. Hoy solo uso una: si toco Tab y la suelto, funciona como
Tab. Si la mantengo presionada, funciona como Alt derecho, que uso para escribir `@`.

Si algún día necesito otro Corne, quiero poder configurarlo sin tener que empezar de cero. Por eso guardo la
distribución de las cuatro capas en el repositorio y uso Docker para compilar el firmware. Todavía me queda un ajuste
manual: configurar _Tap Dance_ en Vial.
