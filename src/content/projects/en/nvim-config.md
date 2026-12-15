---
title: Neovim Configuration
summary: >-
  My Neovim setup, built on LazyVim with custom Lua settings for Go, C#, and LaTeX.
order: 3
links:
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/nvim-config
---

If I type `:Wa` or `:WA` instead of `:wa`, Neovim still saves all my files. It took two lines of Lua to make that work.

I use LazyVim as a starting point. Some of my changes are as small as those two commands. Others adapt the editor to the
project I have open.

On Linux, for example, I configured Neotest to pick a test runner based on the directory I launch Neovim from. If it
finds a `go.mod` file, it uses `gotestsum`. If it finds a .NET solution or a C# project, it uses `easy-dotnet.nvim`.
That way I can use the same keyboard shortcuts for both.

I also write in LaTeX. I use `:CompilarPdf` to compile the file I'm editing and `:VerPdf` to open the resulting PDF.
Both commands work on Linux and Windows.
