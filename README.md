# Mermaid Fullscreen for VS Code

[![Vibe coded](https://img.shields.io/badge/vibe-coded-%23ff69b4?style=flat-square)](https://en.wikipedia.org/wiki/Vibe_coding)

> 🇨🇳 中文 · [English](./README.en.md)

给在 VS Code 的 Markdown 预览里看 Mermaid 图的人：图一大就只能看个角落，双击图（或点 ⛶）就能铺满整个窗口，平移缩放看清细节，按 Esc 回到文档。

> 🤖 **Vibe coding 项目**：功能与文档由 AI agent 协作产出，**未经逐行人工审查，生产环境请谨慎使用**。

## 怎么用

1. 打开含 Mermaid 代码块的 `.md` 文件，用 **Markdown 预览**打开（`Cmd/Ctrl+Shift+V`）。
2. 鼠标移到图上，点右上角的 **⛶**；或直接**双击图**。
3. 按 `Esc`、点 ✕ 或双击画面，退出全屏。

全屏后：滚轮 / 两指滑动平移，捏合或 `Ctrl`+滚轮缩放（20%–1000%），拖拽平移，**↺** 恢复 100%。键盘只有 `Esc` 可用。改图保存后，全屏里的图会自动刷新。

## 已知限制

- **只加全屏，不渲染图**：本扩展接手的是上游预览扩展已经渲染好的图（`.mermaid-wrapper` 结构）。用 VS Code 内置预览、`.mmd` 查看器或别的 Mermaid 扩展时，⛶ 可能不出现；装了没反应，多半就是渲染器不匹配。
- **只在 Markdown 预览里生效**：`.mmd` 文件、独立的 Mermaid 编辑器、导出的 HTML 都不支持。
- **没有命令、右键菜单和快捷键**：v1.1.1 只能用图上的 ⛶ 或双击；一次也只能全屏一张图。
- **只读**：全屏是预览的副本，只能看不能改，改图要回到源文件。
- **VS Code 1.80 及以上**（`engines: ^1.80.0`）。
- **图表类型不设限**：上游能渲染什么就能全屏什么（流程图、时序图、类图、甘特图、饼图等）；图本身有语法错误时，全屏里看到的就是上游的错误提示。
- **尚未上架 VS Code Marketplace**：只能手动安装或自己打包 VSIX。

## 安装

前置：VS Code 1.80+，以及一个能把 Mermaid 渲染进 Markdown 预览的扩展。

**方式 A：放进扩展目录**

```bash
# macOS / Linux：克隆到扩展目录，然后重启 VS Code
git clone https://github.com/hiauhong/vscode-mermaid-fullscreen.git \
  ~/.vscode/extensions/mermaid-fullscreen
```

Windows 放进 `%USERPROFILE%\.vscode\extensions\mermaid-fullscreen`，再重启 VS Code。

**方式 B：自己打包 VSIX**

```bash
npx vsce package   # 在仓库目录执行，得到 mermaid-fullscreen-1.1.1.vsix
```

再打开 `Extensions → … → Install from VSIX…`，选中刚生成的 `.vsix`。

## 验证

新建一个 `.md`，粘上下面的图，打开 Markdown 预览，鼠标移到图上应能看到 ⛶：

```mermaid
graph TD
    A[需求调研] --> B[PRD 撰写]
    B --> C[开发评审]
    C --> D[开发实现]
    D --> E[测试验收]
    E --> F[上线]
```

## 给开发者

- 实现：通过 `markdown.previewScripts` 注入 `fullscreen.js`，扫描 `.mermaid-wrapper` 里的 `.mermaid-zoom-controls` 追加 ⛶ 按钮，并给 wrapper 绑双击；全屏时克隆节点，在 `<svg>` 外包一层 zoom layer 做平移缩放。
- 依赖上游 DOM 约定（`.mermaid-wrapper` / `.mermaid-zoom-controls` / `.mermaid-resize-handle`），上游结构一变就会失效。
- 关闭方式：`Esc` / 点背景 / 点 ✕ / 双击画面。

## License

MIT
