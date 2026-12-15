---
title: Cake Cutting CLI
summary: >-
  A command-line tool for generating and solving discrete cake-cutting instances with genetic algorithms.
order: 1
links:
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/CakeCuttingCLI
  - label: Paper (JAIIO 2025, in Spanish)
    url: https://revistas.unlp.edu.ar/JAIIO/article/view/19486
  - label: Poster (A2B2C 2026)
    url: https://doi.org/10.5281/zenodo.25014552
---

A "discrete cake" is a resource made of indivisible parts that several people value differently. The goal is to divide
it with as few cuts as possible so that no one prefers someone else's share (an _envy-free_ allocation). No efficient
algorithm is known for the general problem, so the tool searches for solutions with genetic algorithms.

I built it as research software for the project I'm part of: it generates reproducible instances and compares variants
of the algorithm.

![Cake Cutting CLI generates an instance with 18 atoms and 3 agents and finds a solution in two generations.](../../../assets/cake-cutting-cli.webp)

One of the most important design decisions was switching the representation of individuals to a binary chromosome, which
reduced the number of generated individuals that could not be a solution.
