---
name: 银盐胶片
en: Silver Halide
summary: 银盐相纸与 35mm 柯达暗红，Criterion 出版物秩序里的胶片修复美学。
theme: light
order: 7
dial:
  density: 4
  variance: 5
  motion: 4
color:
  bg: '#F3EEE3'
  surface: '#FAF7F0'
  surface-muted: '#E8E0D0'
  surface-strong: '#DCD2BD'
  text: '#1E1914'
  text-muted: '#5C5244'
  text-faint: '#8C7F6E'
  border: '#C4B79E'
  primary: '#9E2B25'
  on-primary: '#FAF7F0'
  primary-hover: '#B5352E'
  primary-soft: '#F3D9D6'
  on-primary-soft: '#641713'
  accent-soft: '#EAE0C2'
  on-accent-soft: '#4F3E16'
  success: '#3B6652'
  danger: '#9E2B25'
  danger-soft: '#F3D9D6'
  on-danger-soft: '#641713'
  inverse: '#1E1914'
  on-inverse: '#F3EEE3'
  sprocket-dark: '#221C16'
  silver-halation: 'rgb(250 247 240 / 0.36)'
  screen-ink: '#17130F'
  screen-frame: '#2A231B'
  silver-edge: 'rgb(250 247 240 / 0.16)'
  halation-mist: 'rgb(168 186 196 / 0.28)'
  halation-tungsten: 'rgb(212 132 84 / 0.30)'
  halation-platinum: 'rgb(232 224 208 / 0.34)'
font:
  display: "'Bodoni Moda Variable', 'Instrument Serif', 'Noto Serif SC Variable', serif"
  body: "'Newsreader Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'IBM Plex Mono', 'Newsreader Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 66px, weight: 700, line: 1.05, tracking: '-0.02em' }
  h1: { font: display, size: 42px, weight: 700, line: 1.15, tracking: '-0.015em' }
  h2: { font: display, size: 28px, weight: 700, line: 1.25 }
  h3: { font: display, size: 20px, weight: 600, line: 1.35 }
  lede: { font: body, size: 18px, weight: 400, line: 1.7 }
  body: { font: body, size: 16px, weight: 400, line: 1.75 }
  caption: { font: body, size: 14px, weight: 400, line: 1.6 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.2, tracking: '0.18em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 7vw, 6rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  xl: 6px
  field: 2px
  control: 3px
  card: 3px
border:
  width: 1px
shadow:
  card: '0 10px 24px -14px rgba(30, 25, 20, 0.22), 0 1px 4px rgba(30, 25, 20, 0.08)'
  float: '0 22px 44px -18px rgba(30, 25, 20, 0.30)'
control:
  height: 44px
  height-sm: 44px
  padding-x: 22px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: '0.08'
  vignette: 'radial-gradient(ellipse at center, transparent 48%, rgba(23, 19, 15, 0.42) 100%)'
motion:
  fast: 180ms
  base: 340ms
  slow: 620ms
  ease: cubic-bezier(0.32, 0.08, 0.24, 1)
---

# 银盐胶片 · Silver Halide

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。正文九节说明色彩、排印、版式与质感准则，供实现与审查对照。

## 1. 氛围与气质

以 Criterion Collection 修复版蓝光出版物与 35mm 柯达暗房为灵感。这里不是喧哗的怀旧游乐场，也不是泥黄做旧的破败墙纸，而是一座安静、克制、考据严谨的「银盐资料馆」：银盐相纸象牙白上印着高反差现代衬线标题，35mm 柯达暗红充当片盒封条与安全灯交互色，等宽时间码沿着胶片齿孔缓缓推进。

关键词：银盐相纸、Criterion 出版物、35mm 柯达暗红、显影幕布、等宽时间码、锐利纸边、呼吸感。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 刊物与场刊式编排，克制留白，信息以双栏索引与分栏目录展开 |
| 变化 | 5 / 10 | 5/7 非对称主视窗、报纸双栏排片、打孔票根左右分工 |
| 动效 | 4 / 10 | 暗房显影式的柔和呼吸光晕与机械切帧，克制而精准 |

**做旧，是光学与纸张质感，不是脏乱 grunge。** 全局维持 `effect.grain: 0.08` 的均匀银盐乳剂颗粒；暗角（`effect.vignette`）仅作用于 1.85:1 暗房幕布内部，保证浅色阅读区极度清澈锐利。

**明暗两极。** 页面主体是高可读性的银盐象牙白画布（`color.bg`），仅在胶片齿孔片边（`color.sprocket-dark`）、1.85:1 显影幕布（`color.screen-ink`）与刊尾页脚（`color.inverse`）落入深炭黑，形成强烈的光学反差。

## 2. 色彩

彻底告别泥黄与灰绿，建立由「银盐象牙纸 + 35mm 柯达暗红 + 暗房银幕炭黑」构成的经典出版色系。

**银盐相纸与炭墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 银盐象牙白 | `#F3EEE3` | 页面主画布，带有温和钡地相纸底色 |
| `color.surface` | 纯净相纸面 | `#FAF7F0` | 卡片、输入框、纪念票根底色，取代纯白 |
| `color.surface-muted` | 温灰纸槽 | `#E8E0D0` | 表头、副券存根、悬停衬底 |
| `color.surface-strong` | 档案卡纸 | `#DCD2BD` | 默认标签、轨道底槽、禁用态 |
| `color.border` | 裁纸边线 | `#C4B79E` | 1px 细框线与双线报头线 |
| `color.text-faint` | 浅炭灰 | `#8C7F6E` | 占位符、装饰编号与虚线撕口（不用于正文阅读） |
| `color.text-muted` | 银盐深褐 | `#5C5244` | 导语、表格说明、旁白图注（对 `bg` 对比度 6.61:1） |
| `color.text` | 银盐深炭黑 | `#1E1914` | 主文字与高反差衬线标题（对 `bg` 对比度 15.07:1） |

**主交互色：35mm 柯达暗红**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 柯达暗红 | `#9E2B25` | 主按钮、选中片目框、印章与焦点环（对 `bg` 对比度 6.42:1） |
| `color.on-primary` | 相纸白 | `#FAF7F0` | 暗红底上的文字与图标（对比度 6.95:1） |
| `color.primary-hover` | 暗红提亮 | `#B5352E` | 主按钮悬停态 |
| `color.primary-soft` | 浅暗红纸 | `#F3D9D6` | 柔和按钮、选中标签、信息提示底色 |
| `color.on-primary-soft` | 深朱褐 | `#641713` | 浅暗红底上的文字（对比度 9.38:1） |

**辅助与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 档案暖金纸 | `#EAE0C2` | 重点片目徽标底色、高亮排片提示 |
| `color.on-accent-soft` | 深金褐 | `#4F3E16` | 暖金纸上的文字（对比度 7.84:1） |
| `color.success` | 暗房松绿 | `#3B6652` | 修复完成度与确认状态点 |
| `color.danger` | 柯达警示红 | `#9E2B25` | 校验错误提示 |
| `color.danger-soft` | 浅红警示纸 | `#F3D9D6` | 错误提示条底色 |
| `color.on-danger-soft` | 深红墨 | `#641713` | 错误提示条文字 |
| `color.inverse` | 显影炭黑 | `#1E1914` | Toast 与刊尾页脚底色 |
| `color.on-inverse` | 象牙白 | `#F3EEE3` | 深炭黑底上的文字（对比度 15.07:1） |

**暗房专色（仅用于胶片齿孔与 1.85:1 银幕材质）**

- `color.sprocket-dark` (`#221C16`)：35mm 胶片边条底色。
- `color.silver-halation` (`rgb(250 247 240 / 0.36)`)：银盐高光溢散层。
- `color.screen-ink` (`#17130F`)：暗房银幕最深暗部底色。
- `color.halation-mist` / `color.halation-tungsten` / `color.halation-platinum`：三部修复影片对应的冷银雾、钨丝暖琥珀与铂金极夜光晕色温。

**禁用颜色**：纯黑 `#000000`、纯白 `#FFFFFF`、冷调霓虹青橙、高饱和赛博光晕与廉价彩虹渐变。

## 3. 排版

摒弃俗气的马戏团字形与粗糙打字机字体，确立「高反差现代衬线 + 出版级正文衬线 + 等宽胶片时间码」的三重声线：

- **展示与标题（`font.display`）**：`'Bodoni Moda Variable', 'Instrument Serif', 'Noto Serif SC Variable', serif`。
  - `display` 为 `66px / 700 / line 1.05 / tracking -0.02em`；`h1` 为 `42px / 700 / line 1.15 / tracking -0.015em`；`h2` `28px / 700 / line 1.25`；`h3` `20px / 600 / line 1.35`。
  - 英文副题可穿插 `Instrument Serif` 斜体（`italic`），与 `Bodoni Moda` 700 字重中文形成锐利的现代刊物张力。
- **正文与图注（`font.body`）**：`'Newsreader Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。
  - `lede` `18px / 400 / line 1.7`；`body` `16px / 400 / line 1.75`；`caption` `14px / 400 / line 1.6`。数字一律开启 `font-variant-numeric: tabular-nums`。
- **编号、时间码与控件标签（`font.label`）**：`'IBM Plex Mono', 'Newsreader Variable', 'Noto Sans SC Variable', monospace`。
  - `label` `12px / 500 / line 1.2 / tracking 0.08em`；`label-caps` `11px / 500 / line 1.2 / tracking 0.18em`，配合大写字母呈现专业冲印实验室刻码质感。

**禁用**：`Limelight`、`Special Elite`、`Inter`、通用系统无衬线充当标题字族。

## 4. 布局与空间

- **胶片齿孔顶栏 + 出版物报头**：最顶部以 `color.sprocket-dark` 构建 35mm 片边齿孔（纯 CSS `repeating-linear-gradient` 透出 `color.bg` 方孔）与片边刻码；下方采用 `3px double` 双线报头分隔。
- **版心与栅格**：版心最大 `1200px`，左右安全边距 `clamp(20px, 4vw, 64px)`，采用 12 栏 CSS Grid（`5fr / 7fr` 主视窗与 `7fr / 5fr` 票根预约台）。所有网格子项强制 `min-width: 0`。
- **8px 基准节奏与锐利纸边**：圆角极致收敛（`sm: 2px`、`md: 3px`、`card: 3px`、`lg: 4px`、`xl: 6px`），彻底告别大圆角与药丸按钮，保留相纸裁切感。
- **全高与响应式**：绝不使用 `100vh`，必要处使用 `min-height: 100dvh`；在 `900px` 以下塌为单栏并收起顶栏文字链接至带文字的 `Menu` 按钮；在 `640px` 以下票根副券由右侧折叠至底部、半圆缺口同步转为水平撕口。全部交互触控高度 ≥ `44px`。

## 5. 组件

只选用契合电影档案刊物语境的 `src/ui` 基础组件：

- **按钮（`Button`）**：高 `44px`，`3px` 微圆角，等宽大写标签。主按钮采用柯达暗红底配相纸白字，悬停提亮至 `primary-hover`；次按钮保持相纸底配 1px 裁纸边线。
- **片目切换器**：Hero 左侧三条可交互索引，选中态以柯达暗红左边框线与 `primary-soft` 衬底标出，点击即时驱动右侧银幕光晕、焦距与时间码。
- **排片索引（`Tabs` + `Table`）**：报纸排片双栏，支持按档期实时切换表格数据，单元格严格对齐 `tabular-nums`。
- **打孔纪念票根（`Card` + `Field` + `Check` + `Switch` + `Toast`）**：左侧表单实时校验与联动右侧实体打孔票根，支持单选场次、加盖银盐几何钢印开关、生成动态编号并触发底部 `color.inverse` 暗底 `Toast` 回执。
- **修复状态（`Progress` + `Chip` + `Alert`）**：用于标示原底片片基保存完好度、35mm 光学规格与资料馆防光守则。

## 6. 动效

- **力学特征**：`fast: 180ms`、`base: 340ms`、`slow: 620ms`，缓动 `cubic-bezier(0.32, 0.08, 0.24, 1)`，稳重阻尼、无弹跳。
- **暗房显影光晕切换**：切换 3 部修复片目时，1.85:1 银幕内的三层径向光晕与暗角在 `620ms` 内交叉融变，伴随轻微常驻银盐呼吸脉动（`opacity` 与 `transform` 合成层动画，零重排）。
- **片边齿孔与微交互**：悬停片边或票根按钮时，呈现精确的 `translateY` 与底色过渡；所有动画遵循 `prefers-reduced-motion` 自动降级。

## 7. 插画与材质

- **零简笔画原则**：严禁任何手绘具象物体或场景 SVG（无座椅、茶杯、胶片盘、花枝或人物剪影）。
- **纯 CSS 光学与印刷材质**：
  - **35mm 片边齿孔**：利用双层背景渐变与 `color.sprocket-dark` 构建精准孔距。
  - **1.85:1 暗房显影幕布**：利用三层径向光晕（`silver-halation` + 片目色温光晕）、`effect.vignette` 暗角、四隅对焦直角准星（CSS 边框裁切）与等宽时间码叠层共同塑造真实光学纵深。
  - **实体打孔票根**：以 `3px double` 内框线、两侧透出画布底色的半圆缺口、`1px dashed` 撕口线与双频 `repeating-linear-gradient` 光学条码构成完整印刷器物。
  - **UI 图标**：仅在折叠菜单触发器保留 16px 极简几何折线箭头（`strokeWidth: 1.5`）。

## 8. 文案语气

- 采用电影资料馆图录与修复手记的理性书面语：精准、克制、重考据（如「湿门扫描」「光学印片」「原底片片基保存度」）。
- 杜绝感叹号堆砌、网络流行语、AI 套话（「赋能」「重塑」「极致体验」）以及虚假统计数字。
- 人名与机构名使用真实感中文表达（如「银盐资料馆」「一号暗房厅」「林疏月」）。

## 9. 禁用模式

- 严禁手写任何具象简笔画 SVG 插画。
- 严禁套用「吸顶导航 → 居中广告语 Hero → 多张无关组件卡 → 假证言 → 邮箱订阅框」的 SaaS 模板。
- 严禁使用 `#000000`、`#FFFFFF`、`Inter`、emoji、外链图片或 `LABEL // YEAR` 格式。
- 严禁将 `color.text-faint` 用于正文或需阅读的标签文本；严禁在任意视口（375 / 768 / 1280 / 1440）出现横向溢出。
