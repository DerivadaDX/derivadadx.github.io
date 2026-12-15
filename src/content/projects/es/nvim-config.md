---
title: Configuración de Neovim
summary: >-
  Cómo organizo mi configuración de Neovim con LazyVim y cargo los ajustes de cada servidor LSP desde su propio archivo.
order: 3
links:
  - label: Código en GitHub
    url: https://github.com/DerivadaDX/nvim-config
---

Lo que más me gusta de mi configuración es cómo está organizada. Dentro de `lua/` separé todo en tres carpetas:

- `commands/` para los comandos que escribí, como `:CompilarPdf` y `:VerPdf`.
- `config/` para las opciones del editor, los atajos de teclado y los autocomandos.
- `plugins/` para la configuración de cada plugin. Si un archivo se queda chico, le doy al plugin su propia carpeta.

![Neovim con el árbol de carpetas de Lua a la izquierda, servers_utils.lua abierto a la derecha y el estado de Git en Lualine abajo](../../../assets/nvim-config.webp)

Mi ejemplo favorito es `plugins/nvim_lspconfig/`. En la carpeta `servers/` tengo un archivo Lua por cada servidor de
lenguaje que personalizo. Si quiero cambiar qué pistas me muestra Go, abro `gopls.lua`. Si quiero ajustar el tipo de
comillas que me sugiere TypeScript, abro `ts_ls.lua`.

Para cargar esos ajustes, escribí la función `get_servers()` en `servers_utils.lua`. Recorre `servers/` y usa el nombre
de cada archivo Lua, sin la extensión, como identificador del servidor. Por ejemplo, la tabla que devuelve `ts_ls.lua`
queda en `servers.ts_ls`. Así puedo agregar la configuración de otro servidor sin tocar el `init.lua` de
`nvim-lspconfig`.

Otro plugin que tiene su propia carpeta es `lualine.nvim`. Ahí separé en dos archivos los indicadores que agregué a la
barra de estado:

- En `macro_recording.lua` muestro en qué registro estoy grabando una macro. Si empiezo a grabar con `qa`, aparece
  `REC @a` junto al modo del editor. Cuando termino de grabar, desaparece.
- En `git_utils.lua` comparo la rama actual con la última referencia local de la misma rama en `origin`. Si veo `⤓2 ⤒1`
  junto al nombre de la rama, sé que me faltan dos commits por traer y tengo uno por subir. Si todavía no tengo una
  referencia para esa rama en `origin`, veo `⤒⤒`.

Los comandos de Git se ejecutan en segundo plano y guardo el resultado en caché durante diez segundos. Así la barra
puede mostrar el último valor mientras se actualiza, sin frenar el editor.

Uso la misma configuración en Linux y Windows, pero no necesito las mismas herramientas en ambos sistemas. Al iniciar
Neovim, detecto si estoy en Windows y adapto la configuración.

En Linux tengo habilitadas las herramientas de desarrollo para Go y C#, mientras que en Windows configuré la terminal
integrada para usar PowerShell.

En Linux también configuré Neotest para que elija cómo correr los tests según el directorio desde el que abro Neovim. Si
encuentra un `go.mod`, usa `gotestsum`. Si encuentra una solución de .NET o un proyecto de C#, usa `easy-dotnet.nvim`.
Así puedo usar los mismos atajos en ambos casos.

En cambio, adapté mis comandos de LaTeX para que funcionen en ambos sistemas. Con `:CompilarPdf` compilo el archivo que
estoy editando y con `:VerPdf` abro el resultado.
