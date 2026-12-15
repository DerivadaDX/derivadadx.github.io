---
title: Neovim Configuration
summary: >-
  How I organize my Neovim setup with LazyVim and load each language server’s settings from its own Lua file.
order: 3
links:
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/nvim-config
---

What I like most about my setup is how it's organized. I split everything under `lua/` into three folders:

- `commands/` holds commands I wrote, like `:CompilarPdf` and `:VerPdf`.
- `config/` holds editor options, key mappings, and autocommands.
- `plugins/` holds each plugin's configuration. When a plugin outgrows a single file, I give it its own folder.

![Neovim with the Lua folder tree on the left, servers_utils.lua open on the right, and Git status in Lualine below](../../../assets/nvim-config.webp)

My favorite example is `plugins/nvim_lspconfig/`. Inside `servers/`, I keep one Lua file for each language server I
customize. To change which inlay hints I see in Go, I open `gopls.lua`. To change the style of quotes TypeScript
suggests, I open `ts_ls.lua`.

To load those settings, I wrote `get_servers()` in `servers_utils.lua`. It scans `servers/` and uses each Lua filename
without its extension as the server ID. For example, the table returned by `ts_ls.lua` ends up in `servers.ts_ls`. That
way I can add settings for another server without touching the `init.lua` file for `nvim-lspconfig`.

Another plugin with its own folder is `lualine.nvim`. I gave each of the two indicators I added to the status line its
own file:

- `macro_recording.lua` shows which register I'm recording a macro into. If I start recording with `qa`, `REC @a`
  appears next to the editor mode. It disappears when I stop recording.
- `git_utils.lua` compares my current branch with Git's local record of the same branch on `origin`. If I see `⤓2 ⤒1`
  next to the branch name, I have two commits to pull and one to push. If Git has no local record of that branch on
  `origin` yet, I see `⤒⤒` instead.

I run the Git commands in the background and cache the result for ten seconds. That way the status line can keep showing
the last result while it refreshes without blocking the editor.

I use the same configuration on Linux and Windows, but I don't need the same tools on both systems. When Neovim starts,
my configuration checks whether I'm on Windows and adjusts the setup accordingly.

On Linux, I enable the development tools for Go and C#. On Windows, I've set the integrated terminal to use PowerShell.

On Linux, I also configured Neotest to pick a test runner based on the directory I launch Neovim from. If it finds a
`go.mod` file, it uses `gotestsum`. If it finds a .NET solution or a C# project, it uses `easy-dotnet.nvim`. That way I
can use the same keyboard shortcuts for both.

I adapted my LaTeX commands to work on both systems. I use `:CompilarPdf` to compile the file I'm editing and `:VerPdf`
to open the resulting PDF.
