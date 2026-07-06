# Mermaid Fullscreen for VS Code

在 VS Code Markdown 预览的 Mermaid 图工具栏上添加第 5 个按钮——**全屏查看**。

## 效果

VS Code 自带的 Mermaid 预览有 4 个工具按钮（移动、缩小、放大、重置），装了这个扩展后，会在后面多加一个全屏按钮：

```
[✋ 拖动]  [🔍-]  [🔍+]  [⛶ 重置]  [⛶ 全屏]（新增）
```

点击全屏按钮，SVG 会以**全屏遮罩层**展示，支持：
- 点击背景 / Esc 关闭
- 自动适配编辑器 Dark/Light 主题背景色
- 大图可滚动

## 安装

### 方法一：复制到扩展目录（推荐）

```bash
# 把扩展复制到 VS Code 扩展目录
cp -r /path/to/mermaid-fullscreen ~/.vscode/extensions/mermaid-fullscreen

# 重启 VS Code
```

### 方法二：打包安装

```bash
# 用 vsce 打包
npx vsce package

# 在 VS Code 中：Extensions → ... → Install from VSIX
```

## 验证

打开任意 Markdown 文件，写一个 Mermaid 图：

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

鼠标悬停在图上，工具栏右下角多了一个全屏按钮。

## 原理

- VS Code 的 `mermaid-markdown-features` 扩展把 Mermaid 图渲染成 `<div class="mermaid-wrapper">` 结构
- 其中的 `.mermaid-zoom-controls` 包含 4 个操作按钮
- 本扩展通过 `markdown.previewScripts` 注入脚本，在已有工具栏上追加第 5 个按钮
- 全屏用 fixed 定位的 modal overlay 实现（webview 沙箱不允许 `requestFullscreen()`）
