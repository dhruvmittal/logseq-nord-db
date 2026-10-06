# Logseq Tabs Integration

The [Logseq Tabs plugin](https://github.com/pengx17/logseq-plugin-tabs) runs inside an isolated iframe, which prevents host theme styles from applying automatically.

This directory provides `nord-tabs.css`, which brings Nord light and dark styling to the Tabs plugin.

## Manual Setup

1. Locate your installed `logseq-plugin-tabs` directory inside `~/.logseq/plugins/` (or your graph plugins directory).
2. Copy `nord-tabs.css` into the Tabs plugin directory.
3. Add a `<link rel="stylesheet" href="nord-tabs.css">` inside the Tabs plugin's `index.html` after its bundled stylesheet.
