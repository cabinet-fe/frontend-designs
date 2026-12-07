---
name: 潮流机玩
en: Tech Toy
summary: 阳极氧化铝灰、国际安全橙机械键与深黑 OLED 波形屏，精工掌上合成器级工业设计系统。
order: 16
dial:
  density: 7
  variance: 7
  motion: 7
color:
  bg: '#EBECEF'
  surface: '#F7F8FA'
  surface-muted: '#E0E2E7'
  surface-strong: '#D2D5DC'
  text: '#141619'
  text-muted: '#525761'
  text-faint: '#7C828E'
  border: '#B8BDC7'
  outline: '#141619'
  primary: '#C4350A'
  on-primary: '#FFFFFF'
  primary-hover: '#DC4314'
  primary-soft: '#FCE3DA'
  on-primary-soft: '#7A1E04'
  accent-soft: '#F5DC49'
  on-accent-soft: '#292200'
  success: '#1E7D4B'
  danger: '#C92828'
  danger-soft: '#FADCD9'
  on-danger-soft: '#751010'
  inverse: '#141619'
  on-inverse: '#F7F8FA'
  oled-bg: '#0E1116'
  oled-ink: '#F59E2D'
  oled-cyan: '#39D5C4'
  chassis-dark: '#22262C'
  chassis-light: '#E6E8EC'
  led-off: '#353A44'
  highlight-edge: '#FFFFFF'
font:
  display: "'Space Grotesk Variable', 'Anton', 'Noto Sans SC Variable', sans-serif"
  body: "'Barlow', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'IBM Plex Mono', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 68px, weight: 700, line: 1.0, tracking: '-0.03em' }
  h1: { font: display, size: 42px, weight: 700, line: 1.1, tracking: '-0.025em' }
  h2: { font: display, size: 28px, weight: 700, line: 1.2, tracking: '-0.015em' }
  h3: { font: display, size: 19px, weight: 700, line: 1.3 }
  lede: { font: body, size: 17px, weight: 500, line: 1.6 }
  body: { font: body, size: 15px, weight: 400, line: 1.65 }
  caption: { font: body, size: 13px, weight: 400, line: 1.5 }
  label: { font: label, size: 12px, weight: 700, line: 1.2, tracking: 0.08em }
  label-caps: { font: label, size: 11px, weight: 700, line: 1.2, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 7vw, 5.5rem)
radius:
  sm: 4px
  md: 6px
  lg: 10px
  xl: 14px
  field: 4px
  control: 4px
  card: 10px
border:
  width: 1px
  strong: 2px
shadow:
  card: '0 2px 0 #B8BDC7, 0 8px 20px rgb(20 22 25 / 0.08)'
  float: '0 4px 0 #141619, 0 14px 28px rgb(20 22 25 / 0.14)'
  control: 'inset 0 1px 0 rgb(255 255 255 / 0.35), 0 3px 0 #141619'
  control-hover: 'inset 0 1px 0 rgb(255 255 255 / 0.42), 0 3px 0 #141619'
  control-active: 'inset 0 1px 0 rgb(255 255 255 / 0.2)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 20px
  press: translateY(3px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
effect:
  grain: 0.025
  speaker-grid: 'radial-gradient(#141619 1.6px, transparent 1.8px) 0 0 / 8px 8px repeat'
  anodized: 'linear-gradient(165deg, #F5F6F8 0%, #E2E5EA 48%, #D6DAE1 100%)'
motion:
  fast: 120ms
  base: 220ms
  slow: 380ms
  ease: cubic-bezier(0.22, 1, 0.36, 1)
---

# 潮流机玩 · Tech Toy

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面九节正文定义这套风格的完整设计哲学与使用约束。

## 1. 氛围与气质

一台刚下产线的掌上硬件仪器：整块 6061 航空铝 CNC 铣削而成的冷调灰壳体、边缘清晰利落的倒角、丝印在面板上的等宽标尺、深黑 OLED 视窗里跳动的琥珀与青色波形，以及那枚无法被忽视的国际安全橙物理按键。它继承 Braun 实验室的秩序与 Teenage Engineering 的玩心——把专业音频硬件的精密度压缩进随时能放入口袋的实体器物里。

关键词：阳极铝、机械按键、安全橙、丝印标尺、OLED 视窗、紧凑秩序。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 硬件面板式信息密度。参数、读数与开关排在严格网格里，不留多余装饰留白 |
| 变化 | 7 / 10 | 非对称 Bento 分栏（7+5、5+7）与明暗硬件区隔，克制而有节奏 |
| 动效 | 7 / 10 | 机械键帽按压行程、步进 LED 扫描与波形切换，干净利落，不拖泥带水 |

**硬朗的实体物理感。** 所有操作件都遵循实体硬件的力学逻辑：顶部一像素高光倒角、底部 3px 碳黑键裙厚边、按下时沿 Y 轴落入键床 `3px`。禁止软绵绵的大圆角、毛玻璃漂浮卡片或毫无反馈的纯扁平色块。

## 2. 色彩

整套色板源自「阳极氧化铝 + 国际安全橙 + 示警黄 + 深黑 OLED」经典工业配色。

**中性铝灰与碳墨（表面与结构）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 阳极浅铝灰 | `#EBECEF` | 页面主画布，模拟细喷砂氧化铝金属表面 |
| `color.surface` | 精工面板白 | `#F7F8FA` | 硬件壳体表层、卡片、输入框、表格底面 |
| `color.surface-muted` | 次级铝灰 | `#E0E2E7` | 表头、次级分区、悬停底面 |
| `color.surface-strong` | 深铝灰 | `#D2D5DC` | 控件槽位、开关轨道、进度条底槽 |
| `color.border` | 铣削分界线 | `#B8BDC7` | 1px 结构线与面板刻线 |
| `color.outline` | 碳墨轮廓 | `#141619` | 机械按键裙边、重型硬件面板框线 |
| `color.text` | 碳墨 | `#141619` | 主标题、核心参数与正文（不用 `#000000`） |
| `color.text-muted` | 石墨灰 | `#525761` | 说明文案、丝印标签、次级读数 |
| `color.text-faint` | 铅灰 | `#7C828E` | 占位符与弱化刻度 |

**主交互色：国际安全橙**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 国际安全橙 | `#C4350A` | 主按键、焦点环、激活态与安全指示灯（对 `#EBECEF` 4.61:1，配纯白文字 5.44:1） |
| `color.on-primary` | 键帽白 | `#FFFFFF` | 主按键键面字符 |
| `color.primary-hover` | 亮安全橙 | `#DC4314` | 主按键悬停提亮 |
| `color.primary-soft` | 浅橙底 | `#FCE3DA` | 提示条与选中态浅底 |
| `color.on-primary-soft` | 深锈橙 | `#7A1E04` | `primary-soft` 上的高对比文字 |

**高能点缀与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 示警高能黄 | `#F5DC49` | 工程铭牌底块、高亮参数胶囊、骨架屏扫光 |
| `color.on-accent-soft` | 深橄榄墨 | `#292200` | `accent-soft` 上的文字 |
| `color.success` | 信号绿 | `#1E7D4B` | 校准通过、联机就绪标记 |
| `color.danger` | 故障红 | `#C92828` | 错误状态与过载提示 |
| `color.danger-soft` | 浅警红 | `#FADCD9` | 错误容器底 |
| `color.on-danger-soft` | 深警红 | `#751010` | 错误容器文字 |
| `color.inverse` | 机壳碳黑 | `#141619` | Toast 与反色工程规格面板 |
| `color.on-inverse` | 丝印白 | `#F7F8FA` | 反色面板文字 |

**硬件专属色板（OLED 与机壳）**

- `color.oled-bg` (`#0E1116`)：深黑 OLED 屏幕底色
- `color.oled-ink` (`#F59E2D`)：OLED 琥珀橘波形与读数
- `color.oled-cyan` (`#39D5C4`)：OLED 青色同步脉冲与运行状态
- `color.chassis-dark` (`#22262C`)：深色橡胶框与音频模块暗舱
- `color.chassis-light` (`#E6E8EC`)：阳极拉丝副面板
- `color.led-off` (`#353A44`)：未点亮的步进 LED 槽位

**禁用的颜色**：纯黑 `#000000`；紫粉渐变霓虹光晕；高饱和糖果粉彩；与冷灰金属冲突的暖褐或米黄色系。

## 3. 排版

一台硬件有两种字符系统：压在铝合金上的几何标题，与印在开关旁的等宽丝印参数。

- **展示与标题：`font.display`**。`Space Grotesk Variable` 负责拉丁与大字号型号数字（几何硬朗、自带建筑工程感），`Anton` 作为高冲击数字备选，中文由 `Noto Sans SC Variable` 承接。Display 68px、H1 42px、H2 28px、H3 19px，收紧字距（`-0.03em` ~ `-0.015em`）制造紧凑机械感。
- **正文与说明：`font.body`**。`Barlow`（400 / 500 / 600 / 700）窄肩清晰、具有仪器说明书的理性节奏；中文回落 `Noto Sans SC Variable` / `PingFang SC`。正文 15px / 行高 1.65，导语 17px / 1.6。
- **丝印与读数：`font.label`**。`IBM Plex Mono`（400 / 500 / 700）用于全部按键刻字、BPM 读数、OLED 状态行、表头与出厂编码。配 `0.08em`（`label-caps` 为 `0.16em`）字距与 `tabular-nums` 等宽数字，确保动态切换 BPM 与步进数时不抖动。
- **禁用**：任何衬线体、圆体、手写体以及 `Inter` / `Roboto`；禁止渐变字或发光霓虹描边字。

## 4. 布局与空间

- **工业铭牌顶栏**：单行高 72px，底部 `1px` 铣削线压界。左侧 `MOD-07` 铝牌字标 + 安全橙指示方点；中间 3 枚等宽导航锚点；右侧 `44px` 小号主按键。窄屏自动切换为带「菜单」文字的 `Menu`。
- **Hero 双栏（5 : 7）**：左栏放型号排版、核心规格铭牌条与双按钮；右栏为整机尺度的「MOD-07 可交互硬件机身」，包含顶部 OLED 显示屏、模式机械键、BPM 步进器、左下点阵扬声器孔阵与 8 步进鼓垫矩阵。
- **非对称 Bento 规格区**：12 栏 CSS Grid 错落排布（上行 `7 + 5`，下行 `5 + 7`），严禁三张等宽卡片机械并排。
- **版心与留白**：最大版心 `1200px`，左右边距 `clamp(20px, 4vw, 64px)`，区块间距 `section: clamp(3.5rem, 7vw, 5.5rem)`。
- **圆角与边界**：卡片 `10px`、大壳体 `14px`、按键与输入框 `4px`、一般容器 `6px`。所有网格子项强制 `min-width: 0`。

## 5. 组件

- **机械按键（Button）**：高 `48px`（小号 `44px`），圆角 `4px`，标签全大写等宽字体。顶部 `inset 0 1px 0` 倒角高光，底部 `3px` 碳墨键裙；按下触发 `translateY(3px)` 落入键床。主按钮为国际安全橙，次按钮为精工白键面配 1px 灰线。
- **硬件开关与鼓垫（Switch / Step Pads）**：开关轨道使用 `surface-strong` 配 `4px` 方直圆角；8 步进鼓垫最小高度 `52px`（触控区 ≥ `44px`），顶缘嵌入物理 LED 灯条（激活橙色、播放头扫描高亮青/黄色）。
- **卡片（Card）**：`surface` 底色、`1px` 铣削边框、`10px` 圆角及实体底边阴影（`shadow.card`）。关键模块可用 `chassis-dark` 深舱或 `accent-soft` 示警黄铭牌形成反差。
- **标签（Chip）**：`4px` 方直圆角，作硬件物理参数铭牌（重量、采样率、接口类型）。
- **表格与标签页（Table / Tabs）**：`Tabs` 切换硬件版本或附件视图，`Table` 包裹在 `1px` 边框与 `10px` 圆角面板内，窄屏支持面板内横向滚动，数字列全开 `tabular-nums`。

## 6. 动效

机械触点手感：快、准、干脆，不搞粘滞弹簧大回弹。缓动 `cubic-bezier(0.22, 1, 0.36, 1)`，时长 `120ms`（微按压）/ `220ms`（状态切换）/ `380ms`（入场）。

- **按键行程**：点击按键与鼓垫下沉 `3px`，键裙阴影同步收起，释放瞬间回弹。
- **OLED 波形与步进扫描**：播放开启后按真实 BPM 节奏推进 8 步进游标，仅通过状态类切换亮度与 LED 指示，避免昂贵重排；波形图根据当前声学引擎平滑变形（`transition`）。
- **性能与无障碍**：仅动画 `transform` 与 `opacity`；遵守 `prefers-reduced-motion` 自动静止。

## 7. 插画与材质

- **零简笔画原则**：严禁绘制卡通人物、机器人或具象物体简笔画。视觉焦点完全由「阳极铝材质渐变 + 点阵扬声器孔阵 + 深黑 OLED 精密几何波形 + 物理键帽矩阵 + 精密条形码」构成。
- **点阵扬声器孔阵**：使用 `effect.speaker-grid`（CSS `radial-gradient` 点阵）在左下声学腔体内精确排布，配合内凹边框呈现冲孔铝网质感。
- **OLED 扫描线与波形**：屏幕内部仅绘制等分坐标网格线与数学正弦/方波/锯齿几何路径，配合琥珀橘（`oled-ink`）与青色（`oled-cyan`）高对比读数。
- **金属表面**：主机身采用 `effect.anodized` 浅灰线性渐变，配合四角沉头螺丝装饰（纯 CSS 几何），拒绝滥用强反光或外发光。

## 8. 文案语气

像一份为声音工程师准备的硬件出厂手册：克制、准确、言简意赅。

- 用客观工程规格说话：`340g`、`6061-T6 航空铝`、`24-bit / 48kHz`、`±0.05mm CNC 公差`、`18h 续航`。
- 禁止空洞营销词（「赋能」「重塑」「极致体验」「划时代」），禁止编造虚假销量与好评率，禁止出现「标签 // 年份」或占位公司名。

## 9. 禁用模式

- 严禁出现任何 emoji、外链图片或 `#000000` 纯黑。
- 严禁使用任何卡通简笔画 SVG（机甲、机器人、动物、气泡、云朵等）。
- 严禁套用左文右图 SaaS 八股文，禁止塞入假用户头像评价或无关订阅表单。
- 严禁出现霓虹紫蓝光晕、弥散玻璃拟态或超过 `14px` 的软圆角卡片。
- 严禁在任意视口宽度（375px / 768px / 1280px / 1440px）产生横向滚动条，所有触控目标不得小于 `44px`。
