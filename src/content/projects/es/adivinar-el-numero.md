---
title: Adivinar el número
summary: >-
  Un juego para Android en el que hay que descubrir un número de cuatro cifras a partir de las pistas que deja cada
  intento.
order: 2
links:
  - label: Google Play
    url: https://play.google.com/store/apps/details?id=derivadadx.juegodelnumero
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/adivinar-el-numero
---

Hice este juego en 2017. Había renunciado a mi trabajo para conseguir el primero como programador y, mientras buscaba,
me puse a aprender Android. Quería ponerle publicidad para tener algún ingreso, pero no entendí cómo hacerlo: en ese
momento no sabía lo que era una API. Igual me sirvió para mostrarlo en entrevistas.

El juego genera un número de cuatro cifras distintas que no empieza con 0. Después de cada intento, me da dos pistas:

- **Aciertos:** cuántas cifras están en el número y en la misma posición.
- **Regulares:** cuántas cifras están en el número, pero en otra posición.

Por ejemplo, si el número es 5904 y pruebo con 4951, tengo 1 acierto (el 9) y 2 regulares (el 4 y el 5).

![Dos momentos de una partida: a la izquierda, la tabla con los aciertos y regulares de cinco intentos; a la derecha, el aviso de que el número era 4085 y se adivinó en seis intentos.](../../../assets/adivinar-el-numero.webp)

En diciembre de 2026 lo retomé para actualizarlo y publicar el código. El proyecto original ya no compilaba, así que
empecé por pasar la compilación a herramientas actuales dentro de Docker. Después agregué tests de la lógica y de las
pantallas. Con eso cubierto, migré el código de Java a Kotlin y separé las reglas del juego de la interfaz.

Funciona sin conexión, no pide permisos y no tiene publicidad.
