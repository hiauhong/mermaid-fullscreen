# Mermaid Fullscreen for VS Code

[![Vibe coded](https://img.shields.io/badge/vibe-coded-%23ff69b4?style=flat-square)](https://en.wikipedia.org/wiki/Vibe_coding)

Add **fullscreen viewing** for Mermaid diagrams in VS Code Markdown preview.

> 🎨 **Vibe coded project**: features, tests, and docs are produced in collaboration with an AI agent (vibe coding) and **have not been line-by-line reviewed — use with caution in production**.

## Features

- **Toolbar button** ⛶ — appears on hover at top-right of any Mermaid diagram
- **Double‑click to fullscreen** — just double‑click the diagram
- **Close** — click background / press <kbd>Esc</kbd> / double‑click anywhere inside / click ✕

### Fullscreen controls

| Action | Effect |
|---|---|
| Two‑finger swipe / Scroll | Pan |
| Pinch | Zoom |
| Drag | Pan |
| ↺ button | Reset zoom |
| Double‑click / <kbd>Esc</kbd> / ✕ | Exit fullscreen |

## Installation

```bash
# Copy to VS Code extensions directory
cp -r /path/to/mermaid-fullscreen ~/.vscode/extensions/mermaid-fullscreen

# Restart VS Code
```

Or package as VSIX:

```bash
npx vsce package
# Extensions → … → Install from VSIX
```

## Verification

Write a Mermaid code block, hover over it to see the ⛶ button, or double‑click the diagram to fullscreen it.

`````markdown
```mermaid
graph TD
    A[Requirement Analysis] --> B[PRD Writing]
    B --> C[Dev Review]
    C --> D[Implementation]
    D --> E[Testing & QA]
    E --> F[Launch]
```
`````

## How it works

VS Code's `mermaid-markdown-features` extension renders Mermaid into a `<div class="mermaid-wrapper">` structure. This extension injects a script via `markdown.previewScripts`, adds a fullscreen button to the toolbar + a double‑click listener, and uses a zoom layer for smooth pan/zoom when fullscreen.

## License

MIT
