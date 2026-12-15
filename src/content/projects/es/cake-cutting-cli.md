---
title: Cake Cutting CLI
summary: >-
  Herramienta de línea de comandos para generar y resolver instancias del problema de división justa de tortas discretas
  mediante algoritmos genéticos.
order: 1
links:
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/CakeCuttingCLI
  - label: Paper (JAIIO 2025)
    url: https://revistas.unlp.edu.ar/JAIIO/article/view/19486
  - label: Póster (A2B2C 2026)
    url: https://doi.org/10.5281/zenodo.25014552
---

Una "torta discreta" es un recurso formado por partes indivisibles que varias personas valoran de forma distinta. El
objetivo es repartirla con la menor cantidad de cortes posible y de manera que nadie prefiera la porción de otro (una
asignación _libre de envidia_). No se conoce un algoritmo eficiente que lo resuelva en general, así que la herramienta
busca soluciones con algoritmos genéticos.

La desarrollé como software de investigación para el proyecto en el que participo: permite generar instancias
reproducibles y comparar variantes del algoritmo.

![Cake Cutting CLI genera una instancia de 18 átomos y 3 agentes y encuentra una solución en dos generaciones.](../../../assets/cake-cutting-cli.webp)

Una de las decisiones de diseño más importantes fue cambiar la representación de los individuos a un cromosoma binario,
lo que redujo la cantidad de individuos generados que no podían ser solución.
