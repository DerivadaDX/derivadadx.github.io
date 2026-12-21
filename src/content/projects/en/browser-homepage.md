---
title: Browser Homepage
summary: >-
  A start page for my desktop browser where I organize shortcuts on a customizable grid.
order: 4
links:
  - label: Code on GitHub
    url: https://github.com/DerivadaDX/browser-homepage
---

I liked Brave’s start page until they changed it. That’s when I decided to build my own.

The first version was a static page with hardcoded links. That worked for a while, but I got tired of editing the code
every time I wanted to change a link.

I wanted to open the page by double-clicking `index.html` without having to start a server. So I chose to store my
shortcuts and grid settings in `localStorage` rather than use a database.

To organize the code by component, I wrote a build script that replaces custom tags with each component’s HTML and
references to its CSS and JavaScript files. In a configuration file, I specify which files belong to each component and
which tag represents it. That let me keep each component in its own folder without relying on a framework.

![Shortcuts grouped into three rows beside a menu for adding, importing or exporting shortcuts, adjusting the grid and choosing a theme, with the theme submenu open.](../../../assets/browser-homepage.webp)

I can right-click an empty spot to add a shortcut or change the number of rows and columns. When I add a shortcut, the
page automatically looks up the site’s icon using Icon Horse. If I’d rather use a different icon, I can choose an image
from my computer.

As I drag a shortcut, the grid highlights where it will land when I let go. I can also leave gaps between groups of
shortcuts.

To take my shortcuts to another browser, I export them as a JSON file, open the start page in the other browser and
import the file.
