---
name: 单色视窗
en: Monochrome OS
summary: 冷灰窗口底、纯黑硬描边与点阵硬阴影，单色极客怀旧的早期桌面系统。
theme: light
order: 24
dial:
  density: 6
  variance: 4
  motion: 2
color:
  bg: '#C6C6C6'
  surface: '#FFFFFF'
  surface-muted: '#DCDCDC'
  surface-strong: '#A8A8A8'
  border: '#000000'
  text: '#000000'
  text-muted: '#3F3F3F'
  text-faint: '#5A5A5A'
  primary: '#000000'
  on-primary: '#FFFFFF'
  primary-hover: '#333333'
  primary-soft: '#E4E4E4'
  on-primary-soft: '#000000'
  accent-soft: '#FFFFFF'
  on-accent-soft: '#000000'
  success: '#005A00'
  danger: '#A0001C'
  danger-soft: '#F4D6DA'
  on-danger-soft: '#6B0013'
  inverse: '#FFFFFF'
  on-inverse: '#000000'
  stripe: '#000000'
  dither: '#8E8E8E'
font:
  display: "'Pixelify Sans Variable', 'Fusion Pixel 12px Proportional SC', sans-serif"
  body: "'Fusion Pixel 12px Proportional SC', sans-serif"
  label: "'Fusion Pixel 12px Monospaced SC', monospace"
type:
  display: { font: display, size: 48px, weight: 700, line: 56px }
  h1: { font: display, size: 36px, weight: 700, line: 44px }
  h2: { font: display, size: 24px, weight: 600, line: 32px }
  h3: { font: display, size: 18px, weight: 600, line: 24px }
  lede: { font: body, size: 16px, weight: 400, line: 28px }
  body: { font: body, size: 14px, weight: 400, line: 24px }
  caption: { font: body, size: 12px, weight: 400, line: 20px }
  label: { font: label, size: 14px, weight: 400, line: 20px }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
radius:
  sm: 0px
  md: 0px
  lg: 0px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 2px
control:
  height: 44px
  height-sm: 44px
  padding-x: 16px
  press: translate(2px, 2px)
  focus-width: 2px
  focus-offset: 2px
motion:
  fast: 0ms
  base: 80ms
  slow: 120ms
  ease: steps(2, end)
shadow:
  control: '2px 2px 0 0 #000000'
  control-hover: '3px 3px 0 0 #000000'
  control-active: '0 0 0 0 #000000'
  card: '2px 2px 0 0 #000000'
  float: '4px 4px 0 0 #000000'
effect:
  grain: 0
---

# 单色视窗 · Monochrome OS

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一台九十年代初的桌面电脑：冷灰的桌面、白色窗口、纯黑 2px 硬描边、像素点阵的硬阴影、标题栏上黑白相间的横纹。它是**单色的极客怀旧**——只有黑、白、灰三种值，交互反馈干脆到近乎生硬，却极具趣味性。它不是高饱和糖果撞色，也不追求精致；它追求的是"像一台真的旧电脑"。

关键词：像素、硬边、点阵、窗口、干脆。

- 密度 6：窗口里内容排得紧，但窗口之间留出桌面的灰。
- 变化 4：靠窗口的大小与叠放制造节奏，不靠颜色。
- 动效 2：没有缓动，状态瞬时切换。

## 2. 色彩

- `bg` 冷灰桌面：整页底色，是桌面而不是纸。
- `surface` 纯白：窗口内部；`surface-muted` 浅灰：窗口的次要区；`surface-strong` 中灰：滚动槽、禁用态。
- `text` 纯黑：所有文字与线；`text-muted` 深灰写说明；`text-faint` 只给占位。
- `border` 纯黑：一切硬描边。
- `primary` 纯黑：主操作是一块黑，反白字；选中态、焦点环都是黑；`primary-hover` 深灰给主按钮悬停底色，`primary-soft` 浅灰给选中等柔和底。
- `accent-soft` 白配 `on-accent-soft` 黑：点缀就是"反白"——高亮标签是白底黑字，点缀进度是黑条。
- `stripe` 黑：窗口标题栏横纹；`dither` 中灰：点阵抖动与桌面底纹。
- `danger` 深红只用于错误弹窗与「删除」；`success` 深绿只用于「已完成」。

规矩：整页不出现黑、白、灰之外的第四种色相（`danger` / `success` 只在状态语义里出现，面积不超过一枚图标）；不出现半透明与模糊。

## 3. 字体排印

- 标题用 `Pixelify Sans Variable` 配 `Fusion Pixel 12px Proportional SC`（缝合像素 12px 简体比例体）：西文与汉字同为清晰锐利的像素字形，避免平滑现代黑体混入点阵桌面。
- 正文用 `Fusion Pixel 12px Proportional SC`：覆盖完整简体中文与拉丁字符，14px/24px 行高宽松易读，不再出现全大写西文像素体配平滑黑体的割裂感。
- 标签与菜单用 `Fusion Pixel 12px Monospaced SC`（缝合像素 12px 等宽体）：14px 即可清晰锐利，负责菜单栏、状态栏、按钮、表头与版本号，中英文比例自然统一。
- 字阶：display 48 / h1 36 / h2 24 / h3 18；导语 16/28，正文 14/24，说明 12/20，标签 14/20。
- 禁用：衬线、圆体、任何带抗锯齿柔化感的现代黑体。

## 4. 组件规范

- 硬阴影是核心：`shadow.control` 偏移 2px、无模糊；悬停抬到 3px；浮层菜单用 `shadow.float` 的 4px；按下时 `shadow.control-active` 归零，配合 `control.press: translate(2px, 2px)`，按钮"按进去"。
- 按钮：直角，2px 黑描边，白底黑字；primary 黑底白字。按下位移 2px 并失去阴影。
- 输入框：直角，2px 黑描边，白底。
- 卡片：就是"窗口"——2px 黑描边、2px 硬阴影、直角；顶部标题栏带横纹。
- 标签：直角小方块，白底黑框；选中态浅灰底（primary-soft）黑字。
- 表格：只有横线，线是 1px 黑；表头浅灰底，用标签字族。
- 进度条：带边框的凹槽；主进度与中性进度是斜纹填充，点缀进度是实心黑条。
- 开关与复选：方形，选中态实心黑；复选框的勾是像素勾。
- 焦点：2px 黑色外环，偏移 2px，不能去掉。

## 5. Hero 与版式

- 版心 1040px，桌面感：顶部一条菜单栏，下面是桌面，窗口可以在桌面上错落摆放。
- Hero 是一个主窗口：横纹标题栏（左边是标题，右边是关闭框）、窗口内是标题、导语、两个按钮。
- 标题一到两行，导语一句，行动号召最多两个。
- 其他窗口（关于、工具、更新日志）像真的窗口一样排布，可以左右错开、上下叠放。
- 纵向节奏：窗口间距 24px；副窗口内边距 24px，主窗口内边距 32px。

## 6. 响应式

- 1440：菜单栏通栏，版心 1040 居中；主窗口内文案与自画像左右两栏（7 : 5）；副窗口两两并排，右侧一扇下错一格。
- 768：副窗口改为上下排布，错位取消；主窗口内部仍是左右两栏。
- 375：全部单栏，主窗口里自画像移到文案下方；菜单栏只留标题、退出全屏与菜单按钮；按钮撑满宽度；图标不缩小。
- 触控目标最小 44 × 44（`height-sm` 只用于非触控的装饰件）；任何宽度不出现横向滚动。

## 7. 动效

- 手感干脆：`motion.fast: 0ms`，`ease: steps(2, end)`，状态切换是瞬时的，没有缓动。
- 没有常驻微循环（最多一个像素光标闪烁）。
- 悬停：阴影从 2px 抬到 3px；菜单栏链接反色为黑底白字。
- 按下：位移 2px、阴影归零。
- `prefers-reduced-motion` 下没有任何变化（本来就没有动效）。

## 8. 插画与图像

- 题材：像素图标（文件夹、磁盘、时钟、指针、窗口）、点阵桌面底纹、横纹标题栏、抖动灰块。
- 画法：用 `<rect>` 拼像素，`shape-rendering="crispEdges"`，描边 2px；抖动用 2px 棋盘格渐变。
- 装框：图标画在 16 格宽的点阵网格里，四周至少留一格空边，按 32px 显示。
- 图标下的文字居中。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：任何彩色、半透明、渐变、模糊阴影。
- 字体：衬线、圆体、平滑的无衬线。
- 形状：圆角、模糊阴影、细于 2px 的描边（1px 表格横线除外）。
- 版式：卡片式网格、没有菜单栏、窗口没有标题栏。
- 文案：现代网文语气、emoji。
- 动效：缓动、淡入淡出、超过 120ms 的过渡。
