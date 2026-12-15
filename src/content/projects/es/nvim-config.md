---
title: Configuración de Neovim
summary: >-
  Mi configuración de Neovim basada en LazyVim, con ajustes en Lua para trabajar con Go, C# y LaTeX.
order: 3
links:
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/nvim-config
---

Si escribo `:Wa` o `:WA` en vez de `:wa`, Neovim guarda todos los archivos igual. Para eso me alcanzaron dos líneas de
Lua.

Uso LazyVim como punto de partida. Algunos cambios son tan chicos como esos dos comandos. Otros tienen que ver con la
forma en que trabajo según el proyecto que tenga abierto.

En Linux, por ejemplo, configuré Neotest para que elija cómo correr los tests según el directorio desde el que abro
Neovim. Si encuentra un `go.mod`, usa `gotestsum`. Si encuentra una solución de .NET o un proyecto de C#, usa
`easy-dotnet.nvim`. Así puedo usar los mismos atajos en ambos casos.

También escribo en LaTeX. Con `:CompilarPdf` compilo el archivo que estoy editando y con `:VerPdf` abro el resultado.
Los dos comandos funcionan tanto en Linux como en Windows.
