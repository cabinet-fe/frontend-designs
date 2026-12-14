# AGENTS.md

## 这是什么

多套风格化设计的展示与交付仓库。每套风格 = `DESIGN.md`（front matter 是 design tokens，正文是中文使用规则，唯一事实来源）+ 成品示例（`example.tsx` / `example.css`，一个 React 落地页）+ 自托管字体（`fonts.ts`，可选）。

技术栈：Bun + Vite + React + TypeScript。样式是原生 CSS，只靠 CSS 变量取 token，不用 Tailwind / 组件库。

## 新增风格时不要参考现存的风格

- 气质、配色、字体、版式、动效只能从这套风格自己的概念推出来。
- 不要打开 `styles/` 下别的风格抄 token、抄规则、抄示例结构；`styles/*` 只用来确认「文件长什么样」这类机械事实。
- 机制问题读 `README.md`、`scripts/`、`src/`，不要靠别的风格反推。
- 用 `bun run design` 查看选择器中的名称和定位，确保新风格与已有风格拉开距离。

## 交付风格

- 有文件访问权限的 Agent 先读 `bun run design <slug> brief`，通过 `bun run design <slug> css` 直接导出变量。纯聊天交付用默认的 `bun run design <slug>`。第 5、8、9 节会自动进入交付稿。
- 对接 Ultra UI 用 `bun run design <slug> ultra`，按 `series` 选基座并只传 `overrides`，核对字体与状态色。详细用法见 README。不要手改 `dist/`。

## 风格样板是固定模板，不要自己写

`src/specimen/Board.tsx` + `board.css` 全由 token 自动渲染，样板页不带 `data-style`，新增风格零改动。它固定展示：

- 色卡：`color.primary` / `accent-soft` / `text` / `surface-strong`，各带九格色阶
- 字族：`type.display` / `body` / `label` 各一张
- 形状：圆角、描边、阴影
- 组件：四种按钮、输入框、三条进度、图标胶囊、图标按钮、彩色圆点

所以 token 必须让这四块自己成立：`accent-soft` 能当底色放字，`text` 在 `surface-strong` 上读得清，圆角 / 描边 / 阴影单独看就能认出性格。

## 快速新增一套风格

1. `bun run new <slug> --name 中文名 --en English Name --summary 一句话定位 --theme light|dark`（slug 用小写字母、数字、连字符）→ 生成能过 check 的骨架。
2. 改 `styles/<slug>/DESIGN.md`：front matter 的 token（声明 `theme: light|dark`，必需键见 `src/tokens.ts` 的 `REQUIRED`，展示顺序写 `order`）+ 九节规则正文（不要留占位提纲）。
3. 搭 `styles/<slug>/example.tsx` / `example.css`：页面用 `src/ui` 的基础组件（Button Field Check Switch Card Chip Alert Toast Avatar Table Progress Skeleton Nav Tabs Empty Menu FullscreenExit）；专属样式全部嵌套在 `[data-style='<slug>']` 下，只取 CSS 变量；根元素必须同时带 `data-surface` 与 `data-style="<slug>"`，并在顶部导航融入 `<FullscreenExit />`。
4. 要字体：`bun add @fontsource-variable/xxx`，再写 `styles/<slug>/fonts.ts` import 它（不依赖字体 CDN）。
5. 迭代时用 `bun run check <slug>`，交付前 `bun run check` 与 `bun run build` 都要过。

## 交付前自检

- 375 / 768 / 1440 三个宽度都成立，任何宽度不出现横向滚动；触控目标 ≥ 44px。
- 成品示例按 1280 宽排版（预览整体缩放，窄栏退到 768）。
- 不用 emoji、外链图片、占位名（张三 / Acme / Nexus）；不编造数据。
- 只改这套风格自己的目录；新增风格不动 `src/` 下任何代码。
