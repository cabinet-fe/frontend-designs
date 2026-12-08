---
name: 暗室极简
en: Noir Atelier
summary: 近黑暖炭底、极低饱和灰阶与 1px 银灰细线，只靠版式与留白撑起的高级克制。
theme: dark
order: 21
dial:
  density: 2
  variance: 3
  motion: 2
color:
  bg: '#0C0B0A'
  surface: '#141312'
  surface-muted: '#1B1A18'
  surface-strong: '#242220'
  border: '#3D3B37'
  text: '#EDEAE5'
  text-muted: '#A29E98'
  text-faint: '#807C76'
  primary: '#D9D5CE'
  on-primary: '#0C0B0A'
  primary-hover: '#F0EDE8'
  primary-soft: '#1F1D1B'
  on-primary-soft: '#E4E0D9'
  accent-soft: '#1E1F20'
  on-accent-soft: '#C9CED3'
  success: '#9DB8A0'
  danger: '#D97C70'
  danger-soft: '#2E1815'
  on-danger-soft: '#EFC0B8'
  inverse: '#EDEAE5'
  on-inverse: '#0C0B0A'
  silver: '#8E8A84'
font:
  display: "'Source Serif 4 Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Inter Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Familjen Grotesk Variable', 'Noto Sans SC Variable', sans-serif"
type:
  display: { font: display, size: 56px, weight: 300, line: 64px, tracking: -0.02em }
  h1: { font: display, size: 38px, weight: 300, line: 48px, tracking: -0.01em }
  h2: { font: display, size: 26px, weight: 400, line: 36px }
  h3: { font: display, size: 19px, weight: 400, line: 28px }
  lede: { font: body, size: 18px, weight: 300, line: 32px }
  body: { font: body, size: 15px, weight: 400, line: 26px }
  caption: { font: body, size: 13px, weight: 400, line: 21px }
  label: { font: label, size: 12px, weight: 500, line: 16px, tracking: 0.14em }
space:
  xs: 6px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  2xl: 96px
radius:
  sm: 0px
  md: 0px
  lg: 0px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 1px
control:
  height: 48px
  height-sm: 40px
  padding-x: 24px
  press: none
  focus-width: 1px
  focus-offset: 4px
  label-transform: uppercase
motion:
  fast: 240ms
  base: 420ms
  slow: 720ms
  ease: cubic-bezier(0.16, 1, 0.3, 1)
effect:
  grain: 0.05
---

# 暗室极简 · Noir Atelier

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

暗房里只开一盏很暗的灯。近黑的暖炭底、极低饱和的灰阶、1px 的银灰细线，和**大面积什么都没有的暗部**。它不靠霓虹、不靠熔金、不靠任何主题符号，层级只由字阶、字重、线与空白决定。这是深色里少有的"什么都不加"的高级克制。

关键词：暗部、银灰、留白、衬线、静。

- 密度 2：一屏只说一件事，其余全部留白。
- 变化 3：只有字阶与灰阶两种变化，没有颜色变化。
- 动效 2：慢到几乎察觉不到，像眼睛适应黑暗。

## 2. 色彩

- `bg` 近黑暖炭：整页底色，是"暗房的黑"而不是屏幕的黑，带一点暖。
- `surface` / `surface-muted` / `surface-strong`：三档炭灰，只用来区分卡面、表头与键槽；三档之间的差异必须很小。
- `text` 暖白：标题与正文；`text-muted` 中灰写说明；`text-faint` 只给占位与辅助编号。
- `primary` 暖银灰：主操作是一块哑光的银灰实色，反黑字。它没有色相，所以不会抢走内容的注意力。
- `accent-soft` 冷一度的炭底配 `on-accent-soft` 银白：第二层点缀，只用于状态标签与点缀进度。
- `border` 是暗银灰，全页静态的 1px 分割线、描边与表格横线都用它；`silver` 比 `border` 亮一档，只给构成图的银线与悬停时变亮的线；`primary-hover` 是 primary 悬停时亮一档的银灰。
- `primary-soft` / `on-primary-soft`：炭灰底配银白字，给 tonal 按钮与构成图的暗填充；`danger-soft` / `on-danger-soft` 只供错误提示条；`inverse` / `on-inverse` 供 Toast 一类反色浮层。
- `danger` 灰陶红只用于错误与「已关闭」；`success` 灰绿只用于「进行中」。

规矩：整页不出现任何饱和色；三种灰阶之间不得再插入第四种底色；不允许发光与彩色阴影。

## 3. 字体排印

- 标题用 Source Serif 4 Variable：理性的衬线；display 与 h1 用字重 300，大字号下笔画细而稳，h2、h3 回到 400；它是页面里唯一的"装饰"。
- 正文用 Inter Variable：中性、清晰、不抢戏，300 写导语，400 写正文。
- 标签用 Familjen Grotesk Variable：小号、宽字距、全大写，负责编号、年份与状态。
- 字阶：display 56/64、h1 38/48、h2 26/36、h3 19/28（字号/行高）；正文 15/26，导语 18/32。
- 编号写成 `01` `02` 两位数；年份单独成列，等宽对齐。
- 禁用：几何无衬线标题、高对比 didone、等宽字体、任何带装饰线的字体。

## 4. 组件规范

- 按钮：直角，48px 高；primary 银灰实色反黑字，secondary 炭灰底银线，tonal 暗一档的炭灰底，ghost 只剩文字。悬停银灰变亮一档，按下不位移。
- 输入框：直角，只留底边一条 1px 暗银线，底色透明；聚焦时线变亮，另有 1px 银色焦点环向外让 4px。
- 卡片：直角、1px 银线、**无阴影**；卡片内只放一件事，留白多于内容。
- 标签：直角细线小方块，等宽感的宽字距，用于「进行中 / 已完成 / 本季关闭」。
- 表格：只有横线，没有竖线与底色；表头小号大写银灰。
- 进度条：细到 2px 的银线。
- 开关与复选：直角方形，选中态银灰实心。
- 分割线：1px，是页面唯一的结构元素；线的长度就是内容的长度。
- 焦点：1px 银色外环，偏移 4px，不能去掉。

## 5. Hero 与版式

- 版心 1200px，左右留白极大；内容永远只占版心的一半以下。
- Hero 是一行大字：左上角一行编号，中间一句衬线大标题，下面一句导语，再下面一个 ghost 行动号召。右侧留白或放一张极简的灰阶构成图。
- 标题一到两行，导语一句，行动号召最多一个（ghost 按钮）。
- 纵向节奏：区块间距 96px，区块内 40~64px；任何两个元素之间不得小于 24px。
- 用 1px 线分区，不用卡片包住一切；列表用线分行。

## 6. 响应式

- 1440：Hero 标题与构成图左右两栏（8 : 4），作品索引一行四栏（编号 / 标题 / 类别 / 年份）。
- 1024 以下（含 768）：Hero、档案与联络收成单列，构成图移到标题下方并缩小；作品索引隐去类别，留编号、标题、年份；档案侧栏落到表格下方，提示与空状态通栏。
- 767 以下（手机，375 属于这一档）：导航链接与「联络」按钮收进菜单；标题缩到 40px 但行高不变；作品索引只剩编号与标题；档案表只留编号、项目、年份三列；表单发送按钮占满整行；区块留白缩到 64px，左右留白收到 20px。
- 触控目标最小 44 × 44；表格靠收列适配窄屏，任何宽度都不出现横向滚动；留白可以缩，但不能消失。

## 7. 动效

- 手感极慢而静：fast 240ms / base 420ms / slow 720ms，缓动 cubic-bezier(0.16, 1, 0.3, 1)。
- 没有常驻微循环；没有位移大于 4px 的入场。
- 悬停：文字由灰变白、线由暗银变亮银，仅此而已。
- 按下：不位移、不缩放。
- `prefers-reduced-motion` 下过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 题材：极简的灰阶构成——一个圆、一组十字线、一片点阵、一个方形。
- 画法：1px 银线，无填充或只用 `primary-soft` 这类近黑炭灰填充；没有渐变；纹理只保留底座 `effect.grain` 那层 5% 的胶片颗粒，不再另加。
- 装框：不装框，直接放在暗部里，靠留白承托。
- 图标：细线几何图标，1px 描边，端点方头。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：任何饱和色、霓虹、发光、彩色阴影、渐变背景。
- 字体：粗黑体标题、圆体、等宽字体、装饰性衬线。
- 形状：圆角、阴影、毛玻璃、粗描边。
- 版式：把页面填满、用卡片包住一切、元素之间贴得太近。
- 文案：营销腔、形容词堆叠、感叹号。
- 动效：弹跳、闪烁、快速过渡、常驻循环。
