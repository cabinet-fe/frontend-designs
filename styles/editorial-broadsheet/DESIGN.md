---
name: 大报社论
en: Editorial Broadsheet
summary: 微黄新闻纸、纯黑油墨与极细通栏线，高对比衬线标题加多栏紧凑正文。
theme: light
order: 23
dial:
  density: 9
  variance: 5
  motion: 1
color:
  bg: '#F2EDE1'
  surface: '#F8F4EA'
  surface-muted: '#E9E3D4'
  surface-strong: '#DCD4C1'
  border: '#111110'
  text: '#111110'
  text-muted: '#4B4740'
  text-faint: '#7A7468'
  primary: '#111110'
  on-primary: '#F6F2E8'
  primary-hover: '#2B2926'
  primary-soft: '#E2DBCB'
  on-primary-soft: '#1D1B18'
  accent-soft: '#F0DCD4'
  on-accent-soft: '#7A1A12'
  accent: '#8A1C13'
  success: '#2F6B3C'
  danger: '#A3241B'
  danger-soft: '#F1D9D4'
  on-danger-soft: '#6E140E'
  inverse: '#111110'
  on-inverse: '#F6F2E8'
  rule: '#111110'
  rule-soft: '#C9C1AF'
font:
  display: "'Playfair Display Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Crimson Pro Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Archivo Narrow Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
type:
  display: { font: display, size: 56px, weight: 700, line: 60px, tracking: -0.015em }
  h1: { font: display, size: 38px, weight: 700, line: 44px, tracking: -0.01em }
  h2: { font: display, size: 26px, weight: 700, line: 32px }
  h3: { font: display, size: 19px, weight: 700, line: 26px }
  lede: { font: body, size: 20px, weight: 400, line: 30px }
  body: { font: body, size: 17px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 21px }
  label: { font: label, size: 12px, weight: 700, line: 16px, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 22px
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
  width: 1px
control:
  height: 44px
  height-sm: 34px
  padding-x: 18px
  press: none
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 110ms
  base: 180ms
  slow: 280ms
  ease: cubic-bezier(0.2, 0, 0, 1)
effect:
  grain: 0.06
---

# 大报社论 · Editorial Broadsheet

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一份摊开的周末报纸：微黄的新闻纸、纯黑的油墨、极细的通栏线，高对比的衬线大标题压住版面，正文排成紧凑的多栏。它不是怀旧胶片影迷收藏，也不是无衬线现代主义——这是**纯正的纸媒社论排版**：报头、栏线、署名行、导语、多栏正文、图注、尾注，一样都不缺，一样都不多。

关键词：新闻纸、油墨、栏线、衬线、多栏。

- 密度 9：报纸的密度，正文紧、行距窄、每寸纸都有内容。
- 变化 5：层级只靠字阶、字重与线的粗细，不靠颜色与卡片。
- 动效 1：几乎没有动效，翻页就是翻页。

## 2. 色彩

- `bg` 微黄新闻纸：整页底色，是纸的白，不是屏幕的白；底座按 `effect.grain`（0.06）铺一层纸纹。
- `surface` 略亮的纸 / `surface-muted` 纸的背面 / `surface-strong` 半调网点灰：三档只用来区分"正文纸、图版底、表头"。
- `text` 纯黑油墨：正文与标题；`text-muted` 淡墨写图注与说明；`text-faint` 只给占位与页码。
- `primary` 纯黑油墨：主操作是一块墨，反纸色字；它没有色相，所以标题永远比按钮重要。
- `accent-soft` 淡赭配 `on-accent-soft` 赭红：第二点缀；淡赭小面积衬底写字，或在墨底上作小字色。
- `accent` 赭红：**全页唯一允许的彩色**，只给栏目小标、图注编号、更正标记这类小字标，面积不超过一行的十分之一。
- `rule` 纯黑通栏线 / `rule-soft` 灰栏线：报纸的结构全靠这两种线。
- `danger` 油墨红只用于错误；`danger-soft` 淡红底衬 `on-danger-soft`，只用于错误提示；`success` 墨绿只用于「已核实」。

规矩：赭红不得铺成色块；不出现第三种彩色；网点只用 `surface-strong` 的灰。

## 3. 字体排印

- 标题用 Playfair Display Variable：高对比度衬线，字重 700~900，字距收紧到 -0.02em，像铸造的报头字。
- 正文用 Crimson Pro Variable：紧凑的老式衬线，专为长文与小字号设计，400 写正文，斜体写书名与外文。
- 栏目小标用 Archivo Narrow Variable：窄体无衬线，全大写、宽字距，负责栏目名、署名、图注编号。
- 字阶：display 56 / h1 38 / h2 26 / h3 19；大标题行高 1.0~1.05，正文 17/26，导语 20/30。
- 首字下沉占三行，用墨色不用赭红；段间不留空距，靠首行缩进两字分段，每组正文的第一段顶头排；数字用老式数字。
- 禁用：圆体、几何无衬线标题、等宽字体、任何带装饰线的字体。

## 4. 组件规范

- 按钮：直角；primary 墨底纸色字，secondary 纸底墨线，tonal 淡墨底，inverse 同 primary。悬停墨色略淡，按下不位移；墨底区域里的主按钮反转为纸底墨字。
- 输入框：直角，1px 墨线，纸底；聚焦时 2px 墨色焦点环向外让 2px；墨底区域里改用纸色线框与纸色字。
- 卡片：直角、1px 墨线、**无阴影无圆角**；它就是报纸上的"框"，内部留白 14px。
- 标签：直角小方块，窄体大写；赭红底只给「更正」「快讯」。
- 表格：只有横线，行间用灰栏线；表头不另画线，整表可装进 1px 墨线的框。
- 进度条：细到 3px 的墨线，点缀用赭红。
- 开关与复选：直角方形，选中态墨色实心。
- 分割线：通栏 1px 墨线是大分隔，栏间 1px 灰线是小分隔；双线用在报头下方与署名行下方。
- 焦点：2px 墨色外环，不能去掉。

## 5. Hero 与版式

- 版心 1160px，按 12 栏网格分栏；正文区 8 栏 + 侧栏 4 栏。
- 页面从上到下：报头（刊名 + 日期行 + 期号）、栏目导航、大标题、导语、署名行、双线、多栏正文。
- 大标题居中，最多三行；导语居中一到两句；署名行左右分列作者与日期。
- 正文两到三栏，栏距 28px，栏间 1px 灰线；引语跨栏，上下各一条 2px 墨线。
- 每张图都有编号图注，图注上方 1px 墨线。
- 纵向节奏：区块间距 48px，区块内 22px，正文段落间 0（靠首行缩进分段）。

## 6. 响应式

- 1440：正文三栏 + 侧栏。
- 768：正文两栏，侧栏移到正文下方并排两栏。
- 375：全部单栏；正文改左对齐，窄栏不两端对齐；大标题缩到 36px 但仍居中；刊名进导航，栏目链接收进菜单；按钮撑满。
- 触控目标最小 44 × 44；任何宽度不出现横向滚动；多栏退栏时不留孤行。

## 7. 动效

- 几乎没有动效：fast 110ms / base 180ms / slow 280ms，缓动 cubic-bezier(0.2, 0, 0, 1)。
- 没有常驻微循环；没有入场动画。
- 悬停：链接出现 1px 墨色下划线；按钮墨色略淡。
- 按下：不位移、不缩放。
- `prefers-reduced-motion` 下过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 题材：黑白图版、半调网点、地图线稿、栏线装饰、报头饰线。
- 画法：纯黑线稿或网点灰，不上色；网点用 `<pattern>` 或 `radial-gradient` 做 6px 间距的点阵。
- 装框：图版上下各一条 1px 墨线，图注在下方，左侧写编号。
- 图标：窄体线性图标，1px 描边，方头端点。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：第三种彩色、大面积赭红、彩色背景块、渐变。
- 字体：圆体、几何无衬线标题、等宽字体、装饰性衬线。
- 形状：圆角、阴影、卡片嵌套卡片。
- 版式：单栏长文、标题左对齐、没有栏线的多栏。
- 文案：网文体、口语、表情符号、感叹号。
- 动效：淡入、位移、任何超过 300ms 的过渡。
