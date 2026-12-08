---
name: 孔版印刷
en: Risograph
summary: 米白再生纸上荧光粉与钴蓝专色叠印，细密网点与轻微套印错位的手工油墨味。
theme: light
order: 25
dial:
  density: 6
  variance: 7
  motion: 3
color:
  bg: '#F3EEE2'
  surface: '#FAF7EE'
  surface-muted: '#E8E1D0'
  surface-strong: '#DAD1BC'
  border: '#1E2A5A'
  text: '#1E2A5A'
  text-muted: '#4C5684'
  text-faint: '#767E9E'
  primary: '#C41E6E'
  on-primary: '#FFFFFF'
  primary-hover: '#A8175F'
  primary-soft: '#FBD8E6'
  on-primary-soft: '#8A1447'
  accent-soft: '#D8E2F7'
  on-accent-soft: '#1B3F8F'
  spot-pink: '#FF48B0'
  spot-blue: '#2A4BB0'
  spot-yellow: '#FFD23F'
  success: '#176B54'
  danger: '#B8281A'
  danger-soft: '#FADCD5'
  on-danger-soft: '#8A1E0F'
  inverse: '#1E2A5A'
  on-inverse: '#FAF7EE'
font:
  display: "'Epilogue Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  body: "'Figtree Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Space Mono', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 54px, weight: 800, line: 58px, tracking: -0.02em }
  h1: { font: display, size: 36px, weight: 800, line: 42px, tracking: -0.01em }
  h2: { font: display, size: 25px, weight: 700, line: 32px }
  h3: { font: display, size: 19px, weight: 700, line: 26px }
  lede: { font: body, size: 18px, weight: 500, line: 29px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 13px, weight: 700, line: 18px, tracking: 0.04em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 56px
radius:
  sm: 0px
  md: 2px
  lg: 2px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 2px
control:
  height: 46px
  height-sm: 36px
  padding-x: 20px
  press: translate(2px, 2px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 90ms
  base: 160ms
  slow: 240ms
  ease: steps(3, end)
shadow:
  control: '3px 3px 0 0 var(--color-spot-blue)'
  control-hover: '4px 4px 0 0 var(--color-spot-blue)'
  control-active: '0 0 0 0 var(--color-spot-blue)'
  card: '4px 4px 0 0 var(--color-spot-pink)'
  float: '6px 6px 0 0 var(--color-spot-blue)'
effect:
  grain: 0.07
---

# 孔版印刷 · Risograph

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一台老式孔版印刷机印出来的独立出版物：米白的再生纸、荧光粉与钴蓝两种专色、细密的网点、边缘 1~4px 的套印错位。它比糖果撞色更有**独立艺术出版与手工油墨味**，比浮世绘更现代轻快。关键在"专色叠印"：两种油墨叠在一起会压出第三种颜色，渐变只靠网点疏密实现，边缘永远有一点没对准。整页的再生纸颗粒由 `effect.grain`（0.07）给出，噪点纸纹由底座压在所有内容底下。

关键词：专色、叠印、网点、错位、再生纸。

- 密度 6：海报式的信息密度，留白靠纸色而不是空白框。
- 变化 7：靠两种专色的叠压与错位制造节奏，每张卡都不一样。
- 动效 3：像印刷走纸，一格一格地切换。

## 2. 色彩

- `bg` 米白再生纸：整页底色，带一点灰，不是纯白。
- `surface` 略亮的纸 / `surface-muted` 纸背 / `surface-strong` 网点灰：三档只用来区分"卡面、衬底、禁用"。
- `text` 钴蓝墨：**正文是蓝墨印的**，所以全页文字都带蓝；`text-muted` 灰蓝写说明；`text-faint` 只给占位。
- `primary` 深粉：**交互用粉墨**，用于需要承载白字的按钮与链接（在米白底上满足 4.5:1）；悬停底色加深一档，落到 `primary-hover`。
- `spot-pink` / `spot-blue` / `spot-yellow`：**印刷专色**，只用于色块、叠印、硬阴影、网点，不承载正文。
- `accent-soft` 浅钴底配 `on-accent-soft` 深钴：第二点缀，用于标签、点缀进度与表格表头。
- `danger` 印刷红只用于错误与「已满」；`success` 孔版绿只用于「有余位」。

规矩：专色不得当作文字色；同一屏内三种专色不必同时出现，但粉色与蓝色必须至少出现一种；渐变只靠网点，不靠 linear-gradient。

## 3. 字体排印

- 标题用 Epilogue Variable：厚重的几何无衬线，字重 700~900，字距收紧到 -0.02em，像海报上的大字。
- 正文用 Figtree Variable：友好的几何无衬线，400 写正文，500 写导语。
- 标签用 Space Mono：等宽，字重 700，负责摊位编号、场次编号、印刷参数。
- 字阶：display 54 / h1 36 / h2 25 / h3 19；标题行高 1.1，正文 16/26，导语 18/29。
- 编号写成 `A-03` `NO.07` 这种印刷标签格式，全大写。
- 禁用：衬线、手写体、细字重、过窄的字体。

## 4. 组件规范

- 套印错位是核心：`shadow.card` 是 4px 粉色硬边，`shadow.control` 是 3px 蓝色硬边，`shadow.float` 是 6px 蓝色硬边、留给 toast 与悬停抬起的卡片——卡片和按钮的右侧、下方永远露出一道没对准的专色。
- 按钮：直角；primary 深粉底白字 + 蓝色错位边，secondary 纸底配 2px 钴蓝描边，tonal 浅粉底，inverse 钴蓝底（实底按钮不再另加描边）。悬停错位量加 1px，按下错位归零并位移 2px。
- 输入框：直角，2px 钴蓝线，纸底；聚焦时 2px 深粉焦点环向外让 2px。
- 卡片：直角、2px 钴蓝线、粉色错位硬边；卡面可以是纸色，也可以是浅粉或浅钴。
- 标签：直角，等宽字；高亮标签用浅钴底深钴字。
- 表格：只有横线，线是 2px 钴蓝；表头浅钴底。
- 进度条：是"印刷进度"，带 2px 蓝框，主色粉、点缀钴蓝、中性灰蓝。
- 开关与复选：直角方形，选中态深粉实心。
- 焦点：2px 深粉外环，不能去掉。

## 5. Hero 与版式

- 版心 1160px，海报式排版：大字压在叠印图形上，文字与图形可以互相压叠。
- Hero 是一张海报：两个专色色块以 `mix-blend-mode: multiply` 叠出第三色，上面压超大标题、导语与两个行动号召；海报整体带双层错位边（粉 + 蓝）。
- 标题一到三行，可以跨行错位；导语一句；行动号召最多两个。
- 每张卡片都有印刷标签（摊位号 / 场次号），像真的从印刷厂出来的。
- 纵向节奏：区块间距 56px，区块内 24px；卡片之间列距 16px、行距 24px，但错位边可以让它们看起来更紧。

## 6. 响应式

- 1440：海报图形与文案左右叠压，展商卡三列。
- 768：海报保持左右叠压；展商卡两列，场次与售票退为单栏。
- 375：全部单列；海报改为上下叠压：叠印图形缩成顶部一条，文案从图形下方开始，不压字；场次表只留时间、活动、名额三列；导航链接收进菜单；按钮撑满。
- 触控目标最小 44 × 44；表格靠收列适配窄屏，任何宽度都不出现横向滚动。

## 7. 动效

- 手感像走纸：fast 90ms / base 160ms / slow 240ms，缓动 `steps(3, end)`，分格切换。
- 没有常驻微循环；没有平滑的位移动画。
- 悬停：错位量加 1px，像纸张被轻轻推了一下。
- 按下：错位归零并位移 2px，像压印下去。
- `prefers-reduced-motion` 下过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 题材：叠印色块、放射线、错位的圆与方、半色调网点、印刷套准标记。
- 画法：两种专色用 `mix-blend-mode: multiply` 叠压；网点用 `radial-gradient` 做点阵，大面积用 6~8px 间距，小面积纹理（如进度条填充）可以密到 4px；边缘允许 2~6px 错位。
- 装框：色块与卡片都带直角硬边，不用模糊；仅提示条与菜单面板这类浮层保留 `radius.md` / `radius.lg` 的 2px 极小圆角。
- 图标：粗线几何图标，2px 描边，方头端点。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：干净的线性渐变、柔和阴影、第四种专色、把专色当文字色。
- 字体：衬线、手写体、细字重。
- 形状：圆角、模糊、发光、细腻的投影。
- 版式：留白过多的"设计感"排版、没有错位边的卡片。
- 文案：企业腔、冗长说明。
- 动效：平滑缓动、淡入淡出、超过 240ms 的过渡。
