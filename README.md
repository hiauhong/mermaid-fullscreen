# Mermaid Fullscreen for VS Code

[![Vibe coded](https://img.shields.io/badge/vibe-coded-%23ff69b4?style=flat-square)](https://en.wikipedia.org/wiki/Vibe_coding)

> 🇨🇳 中文版 · [English](./README.en.md)

给 VS Code Markdown 预览里的 Mermaid 图加上**全屏查看**功能。

> 🤖 **Vibe coding 项目**：功能、测试与文档由 AI agent 协作产出（vibe coding），**未经人工逐行审查，请谨慎用于生产环境**。

## 功能

- **工具栏按钮** ⛶ — Mermaid 图右上角 hover 出现
- **双击全屏** — 直接双击 Markdown 预览里的 Mermaid 图
- **关闭** — 点背景 / 按 Esc / 双击全屏内任意位置 / 点 ✕

### 全屏后支持

| 操作 | 效果 |
|---|---|
| 两指滑动 / 滚轮 | 平移 |
| 捏合 | 缩放 |
| 拖拽 | 平移 |
| ↺ 按钮 | 重置缩放 |
| 双击 / Esc / ✕ | 关闭全屏 |

## 安装

```bash
# 复制到 VS Code 扩展目录
cp -r /path/to/mermaid-fullscreen ~/.vscode/extensions/mermaid-fullscreen

# 重启 VS Code
```

或者打包成 VSIX：

```bash
npx vsce package
# Extensions → ... → Install from VSIX
```

## 验证

写一个 Mermaid 图，鼠标悬停可以看到 ⛶ 按钮，或者直接双击图全屏。

`````markdown
```mermaid
graph TD
    A[需求调研] --> B[PRD 撰写]
    B --> C[开发评审]
    C --> D[开发实现]
    D --> E[测试验收]
    E --> F[上线]
```
`````

## 原理

VS Code 的 `mermaid-markdown-features` 扩展把 Mermaid 渲染成 `<div class="mermaid-wrapper">` 结构。本扩展通过 `markdown.previewScripts` 注入脚本，在工具栏追加全屏按钮 + 双击监听，全屏时用 zoom layer 实现平滑缩放。

## License

MIT
