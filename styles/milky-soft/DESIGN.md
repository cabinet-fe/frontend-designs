---
name: 柔雾奶油
en: Milky Soft
summary: 柔雾奶油与手工慕斯般的舒软质感，圆润饱满、回弹温润。
theme: light
order: 3
dial:
  density: 3
  variance: 5
  motion: 5
color:
  bg: '#FBF6F3'
  surface: '#FFFDFB'
  surface-muted: '#F4EAE5'
  surface-strong: '#EBDCD4'
  border: '#E5D1C8'
  text: '#3A2522'
  text-muted: '#725550'
  text-faint: '#A48781'
  primary: '#B33951'
  on-primary: '#FFFDFB'
  primary-hover: '#C64760'
  primary-soft: '#F9E2E7'
  on-primary-soft: '#6D182A'
  accent-soft: '#F5E8CE'
  on-accent-soft: '#634818'
  success: '#4D7A5E'
  danger: '#BD3A3A'
  danger-soft: '#FADEDD'
  on-danger-soft: '#731C1C'
  inverse: '#3A2522'
  on-inverse: '#FBF6F3'
  strawberry: '#F2BAC4'
  strawberry-deep: '#D4687D'
  custard: '#F4DFB6'
  custard-deep: '#D4A253'
  matcha: '#BFD8C6'
  matcha-deep: '#6B9A79'
  ceramic-highlight: 'rgb(255 253 251 / 0.85)'
  cocoa-shadow: 'rgb(84 48 42 / 0.14)'
font:
  display: "'Bricolage Grotesque Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  body: "'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
type:
  display: { font: display, size: 60px, weight: 700, line: 1.1, tracking: '-0.03em' }
  h1: { font: display, size: 38px, weight: 700, line: 1.2, tracking: '-0.02em' }
  h2: { font: display, size: 28px, weight: 700, line: 1.28, tracking: '-0.015em' }
  h3: { font: display, size: 20px, weight: 600, line: 1.35 }
  lede: { font: body, size: 18px, weight: 500, line: 1.65 }
  body: { font: body, size: 16px, weight: 400, line: 1.65 }
  caption: { font: body, size: 14px, weight: 500, line: 1.55 }
  label: { font: label, size: 13px, weight: 600, line: 1.2, tracking: '0.02em' }
  label-caps: { font: label, size: 11px, weight: 700, line: 1.2, tracking: '0.14em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 6.5rem)
radius:
  sm: 12px
  md: 18px
  lg: 24px
  xl: 32px
  field: 16px
  control: 999px
  card: 28px
border:
  width: 1.5px
shadow:
  card: 'inset 0 2px 0 rgb(255 255 255 / 0.75), 0 18px 42px -18px rgba(84, 48, 42, 0.14), 0 4px 12px -4px rgba(84, 48, 42, 0.06)'
  float: 'inset 0 2px 0 rgb(255 255 255 / 0.8), 0 28px 60px -22px rgba(84, 48, 42, 0.2), 0 8px 20px -6px rgba(84, 48, 42, 0.08)'
  control: 'inset 0 2px 0 rgb(255 255 255 / 0.65), 0 8px 18px -8px rgba(84, 48, 42, 0.16)'
  control-hover: 'inset 0 2px 0 rgb(255 255 255 / 0.75), 0 12px 24px -8px rgba(84, 48, 42, 0.22)'
  control-active: 'inset 0 3px 6px rgba(84, 48, 42, 0.16)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 24px
  press: scale(0.95)
  focus-width: 2.5px
  focus-offset: 3px
effect:
  grain: 0.03
motion:
  fast: 180ms
  base: 320ms
  slow: 540ms
  ease: cubic-bezier(0.34, 1.45, 0.64, 1)
---

# 柔雾奶油 · Milky Soft

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明这套风格的设计决策与使用约束。

## 1. 氛围与气质

首尔与东京独立甜品工作室的晨间温度：刚打发到七分挺度的低温慕斯，盛在带着微暖釉面的手工柔雾陶瓷碟里。它保有软糯、圆润、轻盈与可触摸的安稳感，但彻底告别幼态卡通或甜腻过头的堆砌，转而追求一种成年人也会心安的克制柔感。

关键词：奶油燕麦、手工慕斯、柔雾陶瓷、温润回弹、烘焙温度、舒缓空气感。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 像刚打发的淡奶油一样保留蓬松留白。每个视口只承载一个视觉重心，信息舒展、节奏缓慢 |
| 变化 | 5 / 10 | 稳中有致的不对称节奏。Hero 左文字右光影雕塑台，Bento 卡片错落微沉，既有呼吸感又保持秩序 |
| 动效 | 5 / 10 | 绵密缓慢的弹性过渡。按下有微凹按压感，松手带恰到好处的缓回弹，不喧闹、不跳跃 |

**软，来自受光与层叠的体量。** 全系统拒绝锋利直角：控件使用大药丸圆角，卡片采用 28px 柔雾倒角，描边收细至 1.5px 的温和陶土奶边。所有表面顶部保留一线柔和白瓷高光（`inset 0 2px 0 rgb(255 255 255 / 0.75)`），配合暖可可调的弥散外影，形成「奶油陶瓷器皿」般的触觉轮廓。

**材质隐喻：打发奶油、柔雾釉面陶瓷、微孔慕斯。** 不做高反光镜面玻璃，不做廉价霓虹发光。仅借由 `effect.grain: 0.03` 的细腻哑光颗粒与多层径向光影渐变，塑造接近实体器物与甜点切面的温润肌理。

## 2. 色彩

整套色板取自低温乳制品、烘焙可可与浆果果泥：暖燕麦奶白铺底，深烘焙可可压住字重，覆盆子红承担唯一交互主轴，风味专色只做器物与材质表现，绝不直接用于高对比正文或交互主色。

**奶油与可可（中性色阶）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 奶油燕麦白 | `#FBF6F3` | 页面画布。带着一丝烘烤燕麦暖意的低饱和奶白 |
| `color.surface` | 温润瓷白 | `#FFFDFB` | 卡片、输入框、浮层与陶瓷容器顶面 |
| `color.surface-muted` | 浅奶杏 | `#F4EAE5` | 次级底衬、交互切换轨道、静默区块背景 |
| `color.surface-strong` | 烘烤杏仁奶 | `#EBDCD4` | 填充型容器、进度轨道、默认标签底色、凹槽底座 |
| `color.border` | 柔陶奶边 | `#E5D1C8` | 1.5px 的微暖边线与器皿轮廓 |
| `color.text-faint` | 轻可可灰 | `#A48781` | 占位符、辅助刻度与装饰序号，不承载正文阅读 |
| `color.text-muted` | 浅焙可可 | `#725550` | 说明文案、风味注释、次级标签，对 `bg` 对比度 6.25:1 |
| `color.text` | 深烘焙可可 | `#3A2522` | 主标题、正文与深色锚点，对 `bg` 对比度 13.34:1 |

**交互与语义色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 覆盆子红 | `#B33951` | 主按钮、焦点环、激活状态、进度填充。饱和适中且足够深沉，对 `bg` 达 5.41:1 |
| `color.on-primary` | 瓷白 | `#FFFDFB` | 主色按钮与填充块上的文字，对比度 5.72:1 |
| `color.primary-hover` | 亮覆盆子 | `#C64760` | 主按钮悬停态微提亮 |
| `color.primary-soft` | 蔷薇淡奶 | `#F9E2E7` | 选中标签、柔和提示容器、风味切换浅底 |
| `color.on-primary-soft` | 深浆果酒 | `#6D182A` | 浅红容器上的文字，对比度 9.40:1 |
| `color.accent-soft` | 香草卡仕达 | `#F5E8CE` | 工作室手记板、高亮风味标签底色 |
| `color.on-accent-soft` | 焦糖棕 | `#634818` | 卡仕达底色上的文字，对比度 7.01:1 |
| `color.success` | 鼠尾草绿 | `#4D7A5E` | 预订确认、出品完成状态圆点与标记 |
| `color.danger` | 烤莓砖红 | `#BD3A3A` | 校验错误提示与警示边界 |
| `color.danger-soft` | 淡莓红 | `#FADEDD` | 错误提示条容器 |
| `color.on-danger-soft` | 深莓褐 | `#731C1C` | 错误容器上的文字，对比度 8.66:1 |
| `color.inverse` | 深可可黑 | `#3A2522` | Toast 浮层、反色状态徽章 |
| `color.on-inverse` | 燕麦奶白 | `#FBF6F3` | 反色表面上的文字，对比度 13.34:1 |

**风味材质专色（仅用于 CSS 光影雕塑与材质标本，不直接承载文字）**

- `color.strawberry`（`#F2BAC4`）与 `color.strawberry-deep`（`#D4687D`）：覆盆子玫瑰慕斯体的高光与暗部过渡。
- `color.custard`（`#F4DFB6`）与 `color.custard-deep`（`#D4A253`）：焦糖燕麦布蕾体的暖金柔雾渐变。
- `color.matcha`（`#BFD8C6`）与 `color.matcha-deep`（`#6B9A79`）：宇治初摘抹茶生巧的微苦青绿过渡。
- `color.ceramic-highlight` 与 `color.cocoa-shadow`：用于多层 CSS 径向高光与柔雾投影。

## 3. 排版

告别低幼卡通字体，改用兼具几何温柔感与当代编辑张力的字体组合：

- **展示与标题 `font.display`**：`'Bricolage Grotesque Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。Bricolage Grotesque 的微妙圆润转折与柔和字怀，能精准传达高端烘培坊的现代品味；字重 600–700，字距收紧至 `-0.03em`（Display）与 `-0.02em`（H1），形成饱满紧凑的视觉块面。
- **正文与界面 `font.body` / `font.label`**：`'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。开放匀称的字形结构保证长句与配方说明的清晰度。
- **字阶规范**：
  - `display`: `60px` / `700` / `1.1` / `-0.03em`
  - `h1`: `38px` / `700` / `1.2` / `-0.02em`
  - `h2`: `28px` / `700` / `1.28` / `-0.015em`
  - `h3`: `20px` / `600` / `1.35`
  - `lede`: `18px` / `500` / `1.65`
  - `body`: `16px` / `400` / `1.65`
  - `caption`: `14px` / `500` / `1.55`
  - `label`: `13px` / `600` / `1.2` / `0.02em`
  - `label-caps`: `11px` / `700` / `1.2` / `0.14em`
- **数字排版**：价格、克重与风味百分比统一开启 `font-variant-numeric: tabular-nums`，保证交互切换时数值对齐不跳动。

## 4. 布局与空间

- **版心与留白**：桌面端最大版心 `1180px`，采用随视口流式缩放的 `--gutter: clamp(20px, 4vw, 64px)`，区块纵向间距由 `--space-section`（`clamp(4rem, 9vw, 6.5rem)`）控制，留出充裕的空气缓冲。
- **非对称编排**：
  - 顶栏为漂浮柔枕质感导航条（`surface` 底色 + `1.5px` 边线 + `shadow.card`），桌面端平铺字标、三枚导航锚点与实时礼盒计数 CTA；窄屏切换至 `Menu` 下拉面板。
  - Hero 采用 `5fr / 7fr` 非对称结构：左侧稳重展示标题、配方简述与主操作按钮；右侧整块区域留给可交互的 **3D 柔雾慕斯光影雕塑与风味切换台**。
  - 每日三款 Bento 甜点展台采用 12 栏网格（`5 / 4 / 3` 比例与微错落下沉），平板端回落为两栏，手机端归为单栏齐平。
  - 礼盒定制区采用 `5fr / 7fr` 双栏：左侧为实时同步的四格陶瓷托盘视觉化预览，右侧为规格、保鲜与手写卡片定制表单。
- **响应式底线**：`375px`、`768px`、`1280px`、`1440px` 均零横向滚动；所有网格子项强制 `min-width: 0`；全部可点击按钮、风味切换器、托盘格位与链接触控热区不少于 `44px`。

## 5. 组件

全部基础交互复用 `src/ui` 组件（`Button`、`Card`、`Chip`、`Progress`、`Field`、`Check`、`Switch`、`Alert`、`Menu`、`Toast`），通过 CSS 变量自然呈现奶陶瓷性格：

- **按钮（`Button`）**：高 `48px`（小号 `44px`），全圆药丸弧度，带有顶部陶瓷高光与按下微缩回弹（`scale(0.95)` + 内嵌阴影）。主按钮为覆盆子红，次按钮为瓷白配柔陶描边，柔和按钮为蔷薇淡奶底。
- **卡片（`Card`）**：`28px` 大圆角 + `1.5px` 暖边 + `shadow.card`。悬停态仅增强表面浮起影与温和微膨，不做夸张弹跳。
- **标签（`Chip`）**：药丸圆角，默认烘烤杏仁奶底；选中态切至蔷薇淡奶与深浆果文字；高亮季节限定用香草卡仕达配焦糖棕。
- **进度条（`Progress`）**：用于表达甜点的绵密气孔度、回弹指数、甜度平衡与礼盒装填进度，轨道圆润、填充平滑过渡。
- **表单控件（`Field` / `Switch` / `Check`）**：`16px` 圆角输入框，聚焦时呈 `2.5px` 覆盆子焦点环；`Switch` 与 `Check` 用于冰袋保鲜、丝带手写卡与盒型切换。

## 6. 动效

- **缓动性格**：使用 `cubic-bezier(0.34, 1.45, 0.64, 1)`，提供温柔但不夸张的慢回弹触感；快速交互 `180ms`，状态切换 `320ms`，雕塑光影与进场 `540ms`。
- **风味光影过渡**：切换雕塑台风味时，慕斯体块的径向渐变色域、底座晕光、风味指标进度条同步以 `320ms` 平滑过渡，带来真实的器物温度变化感。
- **呼吸微循环**：雕塑台核心慕斯球体与底座光晕维持极其克制的 8 秒长周期柔和呼吸缩放（幅度 ≤ 2.5%），仅动画 `transform` 与 `opacity`，并在 `prefers-reduced-motion: reduce` 下自动归零。

## 7. 插画与材质

- **零简笔画 SVG 原则**：严禁绘制任何具象卡通生物、人脸表情、云朵、星星或手绘食物简笔画。全站 SVG 仅限 `< 24px` 的极简界面符号（如向下折线箭头）。
- **纯 CSS 3D 柔雾光影材质**：所有核心视觉锚点（Hero 慕斯雕塑台、每日 Bento 甜点断面标本、四格陶瓷托盘内的风味圆胚）完全通过多层 CSS `radial-gradient`、`linear-gradient`、`inset` 边缘受光、表面高光弧与暖可可柔雾阴影构筑立体体量，辅以 `effect.grain` 颗粒呈现手工慕斯与哑光陶瓷的细腻肌理。

## 8. 文案语气

- 像一位在东京或首尔经营小型独立甜品工作室的甜点师：专注配方细节、温度、空气感与口感层次，温柔、克制、具体。
- 多用真实烘焙与感官词汇（如「低温打发」「6°C 冷藏」「前调覆盆子果泥」「微苦宇治初摘」），少用空洞修辞。
- 禁用感叹号堆砌、禁用紧迫营销词、禁用任何 emoji。

## 9. 禁用模式

- 严禁手写任何具象简笔画 SVG（团子、笑脸、云朵、奶滴、星芒）。
- 严禁使用 `ZCOOL QingKe HuangYou`、`Baloo 2`、`Inter`、`Roboto` 或系统默认 UI 字体充当品牌识别字体。
- 严禁使用纯黑 `#000000`、冷灰（slate/zinc）、纯白 `#FFFFFF` 硬边高光或霓虹外发光。
- 严禁将低对比度粉彩（`strawberry` / `custard` / `matcha`）直接作为按钮或正文交互色。
- 严禁套用固定 SaaS 营销模板、假头像证言卡片、虚假性能指标（如 `99.99%`）或 `LABEL // 2026` 格式标签。
- 严禁在 `example.css` 中编写散落的硬编码 `#hex` 色值，所有颜色必须引用 `DESIGN.md` 生成的 CSS 变量。
