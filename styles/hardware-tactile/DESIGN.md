---
name: 硬件面板
en: Hardware Tactile
summary: 浅暖灰磨砂塑壳、微凹陷按键与实体开关手感，信号橙点亮的工业操控面板。
theme: light
order: 22
dial:
  density: 7
  variance: 4
  motion: 3
color:
  bg: '#DEDBD3'
  surface: '#E9E6DF'
  surface-muted: '#D5D1C8'
  surface-strong: '#C4BFB5'
  border: '#B0ABA0'
  text: '#1F1D1A'
  text-muted: '#57534B'
  text-faint: '#7A756A'
  primary: '#B82500'
  on-primary: '#FFFFFF'
  primary-hover: '#9A2000'
  primary-soft: '#F7DCCD'
  on-primary-soft: '#8A2C03'
  accent-soft: '#EED98A'
  on-accent-soft: '#4A3A00'
  signal: '#E8500F'
  signal-ink: '#141210'
  success: '#2E6A2B'
  danger: '#A8281C'
  danger-soft: '#F6DAD5'
  on-danger-soft: '#7A1E14'
  inverse: '#1F1D1A'
  on-inverse: '#EDE9E1'
  mustard: '#E3B93A'
  shell: '#E9E6DF'
  well: '#CFCBC2'
font:
  display: "'Anybody Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  body: "'Urbanist Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Azeret Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 50px, weight: 700, line: 54px, tracking: -0.01em }
  h1: { font: display, size: 34px, weight: 700, line: 40px }
  h2: { font: display, size: 24px, weight: 700, line: 30px }
  h3: { font: display, size: 18px, weight: 600, line: 24px }
  lede: { font: body, size: 18px, weight: 500, line: 29px }
  body: { font: body, size: 16px, weight: 500, line: 25px }
  caption: { font: label, size: 12px, weight: 500, line: 18px }
  label: { font: label, size: 11px, weight: 700, line: 14px, tracking: 0.1em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 56px
radius:
  sm: 3px
  md: 5px
  lg: 8px
  field: 4px
  control: 6px
  card: 8px
border:
  width: 1px
control:
  height: 44px
  height-sm: 34px
  padding-x: 18px
  press: translateY(2px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 70ms
  base: 120ms
  slow: 200ms
  ease: cubic-bezier(0.3, 0, 0, 1)
shadow:
  control: 'inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -1px 0 rgba(31, 29, 26, 0.1), 0 2px 0 var(--color-border), 0 4px 8px -2px rgba(31, 29, 26, 0.25)'
  control-hover: 'inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(31, 29, 26, 0.1), 0 3px 0 var(--color-border), 0 6px 12px -2px rgba(31, 29, 26, 0.28)'
  control-active: 'inset 0 2px 3px rgba(31, 29, 26, 0.28), 0 0 0 var(--color-border)'
  card: 'inset 0 1px 0 rgba(255, 255, 255, 0.75), 0 1px 2px rgba(31, 29, 26, 0.14)'
  float: 'inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 3px 0 var(--color-border), 0 12px 24px -6px rgba(31, 29, 26, 0.35)'
effect:
  grain: 0.05
---

# 硬件面板 · Hardware Tactile

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一台摆在桌上的合成器或一台七十年代的收音机：浅暖灰的磨砂塑壳、有厚度的按键、能拨动的开关、丝印在壳体上的小号等宽字。它不是二维平面网格，而是**三维实体的工业操控面板**——重点在"按下去"的物理反馈：键帽有厚度，按压有行程，指示灯是实心的小圆点。气质来自 Dieter Rams 的克制与小型电子乐器的玩具感。

关键词：塑壳、键帽、丝印、信号橙、手感。

- 密度 7：面板上的功能区排得紧凑，但每个功能区都围出自己的边界。
- 变化 4：靠键帽的凸起与凹槽制造节奏，而不是靠颜色数量。
- 动效 3：短促、干脆，像真的按下去一样。

## 2. 色彩

- `bg` 浅暖灰塑壳：整页底色，是磨砂塑料，不是纯白，也不是冷灰。
- `surface` 壳体亮面 / `surface-muted` 键槽 / `surface-strong` 深键槽：三档只用来区分"壳、槽、孔"。
- `text` 近黑丝印：正文与标签；`text-muted` 印灰写说明；`text-faint` 只给刻度与占位。
- `primary` 深橙：**交互主色**，用于需要承载文字的按钮、链接与强调丝印（在塑壳底上满足 4.5:1）。
- `signal` 高纯度信号橙：**只用于物理键帽、指示灯、旋钮指针、色块**这类不承载正文的表面；它上面的文字一律用 `signal-ink`。这条边界不能破。
- `accent-soft` 芥末黄配 `on-accent-soft` 深芥末：第二点缀，用于功能区的强调标签与点缀进度。
- `mustard` 是纯芥末黄，只做小圆点与色块；`shell` 与 `surface` 同值，做壳体顶栏与面板底；`well` 比键槽再深一档，做模块凹槽、输入屏与电平槽的底。
- `danger` 砖红只用于错误与「过载」；`success` 橄榄绿只用于「已连接」。

规矩：信号橙与芥末黄都不得当作文字色；塑壳上不出现冷色；不出现渐变高光以外的光泽。

## 3. 字体排印

- 标题用 Anybody Variable：带宽度轴的工业无衬线，大标题略加宽到 112.5%，像刻在面板上的型号字。
- 正文用 Urbanist Variable：干净的几何无衬线，500 字重读起来像说明书。
- 标签用 Azeret Mono Variable：**小号等宽丝印**，11px、全大写、字距 0.1em，负责功能区名、参数范围、接口名。
- 字阶：display 50/54 · h1 34/40 · h2 24/30 · h3 18/24；正文 16/25，导语 18/29。
- 参数写成 `CUTOFF 12.4 kHz` 这种"名 + 值"的丝印格式；数值右对齐。
- 禁用：衬线、手写体、圆体、过细的字重。

## 4. 组件规范

- 键帽三态是核心：`shadow.control` 凸起 2px 并带顶部高光，`shadow.control-hover` 抬到 3px，`shadow.control-active` 台阶消失并改为内凹；配合 `control.press: translateY(2px)`，按下时键帽真的"沉下去"。
- 按钮：圆角 6px；primary 深橙键帽白字，secondary 壳色键帽，tonal 浅橙键帽，inverse 黑键帽。悬停抬起，按下下沉。
- 输入框：圆角 4px，是凹进去的"显示屏"，底色比壳深一档。
- 卡片：圆角 8px，带顶部高光与极轻阴影的"面板模块"；模块内用丝印字标出功能区名。
- 标签：丝印式小方块，等宽大写；状态色只用 `success` / `danger`。
- 表格：规格表用细线，表头丝印，数值列右对齐等宽。
- 进度条：是"电平表"，细条 + 刻度；主色橙、点缀芥末、中性印灰。
- 开关：拨杆式，选中态信号橙，旋钮是方的。
- 焦点：2px 深橙外环，偏移 2px，不能去掉。

## 5. Hero 与版式

- 版心 1200px，模块化网格：所有面板、按钮、旋钮都对齐到 8px 网格。
- Hero 是产品本身：左侧一块完整的面板插画（旋钮、推子、键区、指示灯、丝印刻度），右侧是型号、名称、一句说明与两个行动号召。
- 标题一到两行，导语一句，行动号召最多两个（预订 / 看规格）。
- 每个面板模块都要有丝印的功能区名与边界，像真的能摸到。
- 纵向节奏：区块间距 56px，区块内 24px，模块内 16px。

## 6. 响应式

- 1440：面板与文案左右两栏（7 : 5）；规格说明与规格表左右两栏（4 : 8），表留项目、参数、说明三列。
- 768：面板占满宽度，文案移到面板下方；规格、固件、预订各退为单栏；旋钮与推子按槽位均布。
- 375：全部单列；旋钮缩到 48px、推子缩到 64px；导航链接收进菜单；按钮撑满。
- 触控目标最小 44 × 44（键帽高度 44px，`height-sm` 只用于非触控的装饰件）；任何宽度不出现横向滚动。

## 7. 动效

- 手感短促干脆：fast 70ms / base 120ms / slow 200ms，缓动 cubic-bezier(0.3, 0, 0, 1)。
- 常驻微循环只有一个：电源指示灯以 2s 周期轻微呼吸。
- 悬停：键帽抬起 1px，阴影变长。
- 按下：位移 2px 并转为内凹阴影。
- `prefers-reduced-motion` 下呼吸与过渡停止（底座已处理）。

## 8. 插画与图像

- 题材：面板本体——旋钮、推子、按键矩阵、指示灯、扬声器网孔、丝印刻度、接口。
- 画法：用 CSS 与内联 SVG 画"实体"：每个元件都有顶面高光与底面阴影；旋钮是圆 + 指针线 + 刻度；指示灯是实心小圆点。
- 装框：面板有 1px 描边与圆角 8px，四周留 24px 的壳体留白。
- 图标：直角几何图标，2px 描边，像丝印。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：冷色、霓虹、荧光绿；把信号橙当文字色。
- 字体：衬线、手写体、过细字重、把丝印标签放大成标题。
- 形状：大圆角、毛玻璃、柔和的弥散阴影、扁平到没有厚度的按钮。
- 版式：脱离 8px 网格、面板没有功能区边界、元件挤在一起。
- 文案：夸张的性能承诺、感叹号、营销词。
- 动效：弹跳、慢速过渡、超过一个常驻循环。
