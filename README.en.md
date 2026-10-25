# Mermaid Fullscreen for VS Code

[![Vibe coded](https://img.shields.io/badge/vibe-coded-%23ff69b4?style=flat-square)](https://en.wikipedia.org/wiki/Vibe_coding)

> 🇬🇧 English · [中文](./README.md)

For anyone reading Mermaid diagrams in VS Code's Markdown preview: a big diagram only shows a corner, so double-click it (or hit ⛶) to fill the window, pan and zoom to read the details, then press Esc to get back to the document.

> 🤖 **Vibe coded project**: features and docs are produced with AI agents and **have not been reviewed line by line — use with caution in production**.

## How to use

1. Open a `.md` file containing a Mermaid code block and open the **Markdown preview** (`Cmd/Ctrl+Shift+V`).
2. Hover the diagram and click **⛶** in its top-right corner — or just **double-click the diagram**.
3. Press `Esc`, click ✕ or double-click the canvas to exit.

In fullscreen: scroll / two-finger swipe to pan, pinch or `Ctrl`+scroll to zoom (20%–1000%), drag to pan, **↺** to reset to 100%. `Esc` is the only keyboard shortcut. Edits to the source refresh the fullscreen view automatically.

## Known limitations

- **Fullscreen only — it does not render diagrams**: it takes over diagrams already rendered by an upstream preview extension (`.mermaid-wrapper` structure). VS Code's built-in preview, `.mmd` viewers and other Mermaid extensions may not show the ⛶ button; if nothing happens after install, the renderer is probably not a match.
- **Markdown preview only**: no `.mmd` files, standalone Mermaid editors or exported HTML.
- **No command, context-menu entry or keyboard shortcut**: in v1.1.1 only the ⛶ button or a double-click works — and only one diagram at a time.
- **Read-only**: fullscreen is a copy of the preview; edit the source file to change the diagram.
- **VS Code 1.80 or newer** (`engines: ^1.80.0`).
- **Any diagram type**: whatever the upstream renderer renders can go fullscreen (flowchart, sequence, class, Gantt, pie, …); with a syntax error you get the renderer's error message, fullscreen.
- **Not on the VS Code Marketplace yet**: install manually or package your own VSIX.

## Install

Prerequisite: VS Code 1.80+ and a preview extension that renders Mermaid in Markdown.

**Option A: drop it into the extensions folder**

```bash
# macOS / Linux: clone into the extensions folder, then restart VS Code
git clone https://github.com/hiauhong/vscode-mermaid-fullscreen.git \
  ~/.vscode/extensions/mermaid-fullscreen
```

On Windows, put it in `%USERPROFILE%\.vscode\extensions\mermaid-fullscreen` and restart VS Code.

**Option B: package a VSIX yourself**

```bash
npx vsce package   # run in the repo; produces mermaid-fullscreen-1.1.1.vsix
```

Then open `Extensions → … → Install from VSIX…` and pick the `.vsix`.

## Verify

Create a `.md` file, paste the diagram below, open the Markdown preview and hover the diagram — the ⛶ button should appear:

```mermaid
graph TD
    A[Requirements] --> B[Write PRD]
    B --> C[Dev review]
    C --> D[Implementation]
    D --> E[QA]
    E --> F[Launch]
```

## For developers

- How: injects `fullscreen.js` via `markdown.previewScripts`, finds `.mermaid-zoom-controls` inside `.mermaid-wrapper` to append the ⛶ button, and binds a double-click on the wrapper; on open it clones the node and wraps the `<svg>` in a zoom layer for pan/zoom.
- Depends on the upstream DOM contract (`.mermaid-wrapper` / `.mermaid-zoom-controls` / `.mermaid-resize-handle`); if upstream changes it, this breaks.
- Close: `Esc` / click the backdrop / click ✕ / double-click the canvas.

## License

MIT
