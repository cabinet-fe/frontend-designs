# frontend-designs

多套风格化设计的展示与交付仓库。每套风格包含四样东西：

- `DESIGN.md`：front matter 是结构化 design tokens，正文是中文使用规则。每套风格必须声明 `theme: light`（浅色系）或 `theme: dark`（深色系）。它是这套风格唯一的事实来源。
- 风格样板：一张由 token 自动生成的紧凑看板（色卡与色阶、三个字族、形状、几个基础组件）。
- 成品示例：用基础组件（`src/ui`）搭出来的完整落地页，是一个 React 组件。
- 字体：自托管，不依赖字体 CDN。

技术栈：Bun + Vite + React + TypeScript。样式是原生 CSS，只靠 CSS 变量（token）取值，不用 Tailwind 或组件库。

## 运行

```sh
bun install
bun run dev      # 展示站，地址见终端输出
bun run new <slug> [--name 中文名] [--en English Name] [--summary 一句话定位] [--theme light|dark]   # 新建一套风格
bun run design   # 按展示顺序列出 slug、中文名、明暗和定位
bun run check [slug ...]  # 只查指定风格，省略参数时校验全部
bun test         # 交付格式回归测试
bun run build    # 构建展示站和 dist/designs/ 下的静态交付文件
```

## 部署

推到 `main` 后由 GitHub Actions 自动发布到 GitHub Pages：<https://cabinet-fe.github.io/frontend-designs/>，流程写在 `.github/workflows/pages.yml`。站点在子路径下，所以 `vite.config.ts` 里把 `base` 设成了 `/frontend-designs/`，本地 `bun run dev` 的地址也带这一段。

## 目录

```
.github/workflows/pages.yml   部署到 GitHub Pages
styles/<slug>/   一套风格
  DESIGN.md      token + 规则；order 决定风格选择器里的顺序
  example.tsx    成品示例，默认导出页面组件，根元素带 data-surface 与 data-style="<slug>"
  example.css    成品示例专属的版式与插画，规则全部嵌套在 [data-style="<slug>"] 下
  fonts.ts       字体包 import（可选文件，写了由展示站自动载入，示例不用自己 import）
src/
  App.tsx        展示站外壳：整页按当前风格渲染的单栏「风格描述 / 风格样板 / 成品示例」+ 底部悬浮的风格选择器
  chrome.css     外壳样式。类名一律带 shell- 前缀，不漏进成品示例
  registry.ts    扫描 styles/*/，汇总每套风格；新增风格零注册
  tokens.ts      front matter → token 对象 / CSS 变量
  delivery.ts    展示站和 CLI 共用的交付格式
  ultra.ts       从设计语义生成 Ultra UI 主题覆盖
  specimen/      风格样板看板
  ui/            基础组件，只消费 token，样板与成品示例共用
scripts/
  check.ts       校验脚本
  design.ts      风格目录、单套导出与构建时批量导出
  new.ts         新建风格的脚手架
```

## 把一套风格交给 Agent

运行 `bun run design` 选定 slug，再运行 `bun run design <slug> [格式]`。标准输出可直接重定向到文件。展示站的复制按钮和 CLI 共用导出逻辑。构建会生成 `dist/designs/index.json` 和 `dist/designs/<slug>/`，发布后可相对站点根路径读取 `designs/index.json`，无需启动浏览器。只编辑源文件。

| 格式 | 文件 | 用途 |
| --- | --- | --- |
| `agent`（默认） | `agent.md` | 粘贴到聊天。含定位、版式、插画、反模式、字体依赖和可直接使用的 CSS |
| `brief` | `brief.md` | 接手方能读文件时，仅传规则和依赖，让 Agent 直接引用同目录 CSS |
| `ultra` | `ultra.json` | 开发 Ultra UI 主题，含明暗基座、局部覆盖、字体清单与复核项 |
| `css` | `tokens.css` | 带 `:root` 和 color-scheme 的变量表，局部主题按需改选择器 |
| `json` | `tokens.json` | 项目原生 front matter 结构，保留元数据、单位、扩展字段和字族引用，不遵循 DTCG 格式 |
| `full` | `DESIGN.md` | 需要全部九节规则或修改设计时使用 |

### 交付给 Ultra UI

运行 `bun run design nacre-night ultra > ultra.json`，或在展示站点击「复制 Ultra UI」。把 JSON 放在使用方的主题模块旁，按 `series` 选择基座，只把 `overrides` 传入派生方法。

```ts
import { darkTheme, lightTheme, loadTheme } from '@veltra/styles/theme'
import spec from './ultra.json'

const base = spec.series === 'dark' ? darkTheme : lightTheme
const theme = base.new(spec.overrides)
loadTheme(theme)
```

- 交付稿映射背景层级、文本、实底色、边框、字族和字重、圆角、阴影、动效。组件保留基座的字号、控件高、间距、断点、侧栏和玻璃策略。首屏插画、标题字阶和 44px 触控要求留给页面实现。
- `fontImports` 是依赖清单，不含字体文件。应用可按清单安装并引入字体。制作库内预设时，核对本地字库、字重和斜体，使用库内的字体加载方式。仅调用 `.new()` 不会新增字体加载器。
- `inheritedColors` 列出沿用基座的状态色。导出时为基座的警告、信息实底按钮配深色前景。检查 `review` 中的未决项，接入后实测常态、悬停、焦点、禁用、表格选中行、侧栏和浮层。组件库自行生成 `--u-*` 和 RGB 派生值，不要把通用变量整表写入组件主题。

## 新增一套风格

1. `bun run new <slug> --name 中文名 --en "English Name"` 生成能直接校验的骨架。`DESIGN.md` 带全套 token 和规则提纲，示例仅保留作用域、导航、退出全屏和标题。
2. 改 `DESIGN.md` 的 token 与规则。
3. 搭 `example.tsx` / `example.css`：页面用基础组件搭，专属样式只使用 CSS 变量取值。
4. 要字体时 `bun add @fontsource-variable/xxx`，再新建 `styles/<slug>/fonts.ts` import 它。
5. `bun run check`。

展示顺序写 `DESIGN.md` 的 `order`，不写则排在末尾。新增风格不用改 `src/` 下的任何代码。

## 展示站

- 整页就是一块当前风格的表面：底色、文字、字体、圆角、阴影都取这套风格的 token，外壳不保持中性。
- 风格选择器是固定在底部中央的浮层，按浅色系与深色系分组展示，不占布局空间，样式跟着当前风格走，所有页面（含全屏预览）都是同一个。点开是全部风格（底色 / 主色 / 文字色三个圆点 + 名称），选完自动收起；点外面或按 Esc 也收起。
- 页面自上而下三块：风格描述、风格样板、成品示例。
- 成品示例默认是缩略预览：按 1280 宽排版后整体缩放，可以滚动、可以点；点「全屏预览」按原尺寸铺满，顶部不再占额外横条，退出全屏已作为 `<FullscreenExit />` 融入每个成品示例的导航栏，也可按 Esc 退出。面板很窄时预览退到 768 宽。全屏里可以直接换风格，不用先退出。
- 预览与全屏里的页内锚点就地滚动，不改地址栏，路由（`#/<风格>`）不会被冲掉。
- 风格描述里的 `DESIGN.md` 默认收起，展开与复制互不影响。切换时按需加载当前成品示例和字体样式。
- 换风格时内容区整棵重挂，上一套风格演示里点过的状态不会残留。

## 基础组件

`src/ui` 里的组件（`Button` `Field` `Check` `Switch` `Card` `Chip` `Alert` `Toast` `Avatar` `Table` `Progress` `Skeleton` `Nav` `Tabs` `Empty` `Menu` `FullscreenExit`）样式全在 `ui.css`，同一份代码挂上不同风格的变量就是另一副样子。字阶用 `t-*` 辅助类（`t-caption`、`t-label`、`t-h2`…）。

带 `data-surface` 的根元素就是一块按某套风格渲染的表面：`base.css` 给它底色、文字、纸纹、元素复位和标题的默认字阶，复位包在 `:where()` 里，零优先级，页面自己的规则总能覆盖。`data-style="<slug>"` 只用来限定某套成品示例自己的 CSS，样板页不带它，否则示例的规则会漏进样板页。

## Token 约定

front matter 按「组.键」拍平成 CSS 变量：`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`。必需的键列在 `src/tokens.ts` 的 `REQUIRED` 里；在已有的组里新增键不需要改展示站代码。`name` `en` `summary` `theme` `order` 是描述风格本身的键，不参与拍平。

## 校验

`bun run check` 检查文件、作用域、退出全屏、九节标题顺序、明暗和画布亮度、三项刻度、必需 token、字族引用、整数顺序与关键前景和背景配对的对比度（至少 4.5）。`agent` 和 `brief` 直接提取第 5、8、9 节，请保持编号和职责稳定。
