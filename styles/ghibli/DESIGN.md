---
name: 吉卜力
en: Ghibli
summary: 夏天的风穿过稻田。云很低，光很软，什么都会好起来。
theme: light
order: 10
dial:
  density: 3
  variance: 6
  motion: 5
color:
  bg: '#F9F6EE'
  surface: '#FFFDF8'
  surface-muted: '#F0ECE0'
  surface-strong: '#E4DEC9'
  text: '#22382B'
  text-muted: '#566350'
  text-faint: '#84917B'
  border: '#D2C9B0'
  primary: '#2B6AA3'
  on-primary: '#FFFDF8'
  primary-hover: '#3A7BB5'
  primary-soft: '#D9EAF6'
  on-primary-soft: '#164066'
  accent-soft: '#F7E19C'
  on-accent-soft: '#594412'
  success: '#4D7A43'
  danger: '#B34532'
  danger-soft: '#F7DBD2'
  on-danger-soft: '#6B2316'
  inverse: '#22382B'
  on-inverse: '#F9F6EE'
  sky-top: '#79B4DC'
  sky-horizon: '#DCEAF4'
  meadow: '#86A85C'
  meadow-deep: '#5C7D42'
  spring-mist: '#DDECE4'
  autumn-wheat: '#E5BE73'
  winter-hearth: '#D8C7B4'
  cloud: '#FCF9F0'
  spring-sky: '#A9CDBE'
  autumn-sky: '#B8CDE0'
  winter-sky: '#AEBFCF'
  terracotta: '#C87D5E'
font:
  display: "'Shippori Mincho B1', 'Noto Serif SC Variable', serif"
  body: "'DM Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Klee One', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 58px, weight: 700, line: 1.15, tracking: 0.02em }
  h1: { font: display, size: 38px, weight: 700, line: 1.24, tracking: 0.01em }
  h2: { font: display, size: 28px, weight: 700, line: 1.32, tracking: 0.01em }
  h3: { font: display, size: 20px, weight: 500, line: 1.4 }
  lede: { font: body, size: 18px, weight: 400, line: 1.72 }
  body: { font: body, size: 16px, weight: 400, line: 1.78 }
  caption: { font: body, size: 14px, weight: 400, line: 1.6 }
  label: { font: label, size: 14px, weight: 600, line: 1.25, tracking: 0.02em }
  label-caps: { font: label, size: 12px, weight: 600, line: 1.25, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 6.5rem)
radius:
  sm: 10px
  md: 14px
  lg: 18px
  xl: 24px
  field: 14px
  control: 999px
  card: 20px
border:
  width: 1.5px
shadow:
  card: '0 10px 26px -14px rgba(34, 56, 43, 0.14), 0 2px 5px rgba(34, 56, 43, 0.05)'
  float: '0 24px 48px -18px rgba(34, 56, 43, 0.20)'
  control: '0 2px 0 rgba(34, 56, 43, 0.11)'
  control-hover: '0 3px 0 rgba(34, 56, 43, 0.15)'
  control-active: '0 1px 0 rgba(34, 56, 43, 0.09)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 22px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
effect:
  grain: 0.05
motion:
  fast: 180ms
  base: 320ms
  slow: 640ms
  ease: cubic-bezier(0.22, 1, 0.36, 1)
---

# 吉卜力 · Ghibli

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

三鹰之森美术馆清澈画册与背景美术手稿的气质：水彩平涂与湿边晕染出晴朗高天、压得很低的柔云、带空气透视的远山草色，以及四季流转的光线变化。界面不是贴满卡通涂鸦的儿童画，而是装裱在暖白水彩纸上的田野风物志——呼吸松弛，留白能吹过风，每一块色面都带着纸纤维与水彩叠色的温润感。

关键词：四季、风、水彩画册、明朝体书卷、低云天色、晴空蓝、苔绿阴影、治愈、不喧哗。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 乡野画册的疏朗。一屏只讲一件事，板块之间留出充足的水彩纸空白 |
| 变化 | 6 / 10 | 画册的错落节奏。全宽水彩天色框、非对称双栏手账、带纸卡装裱感的错落版式 |
| 动效 | 5 / 10 | 风吹过云层与指针的慢节奏，交互则保持轻快利落，绝不拖沓或喧宾夺主 |

**书卷气与自然光。** 不使用潦草涂鸦字体，而是以典雅的明朝体（`Shippori Mincho B1` + `Noto Serif SC Variable`）作为标题脊梁，配合铅笔手账感注记体（`Klee One`）做眉标与节气标签。版心网格对齐严整，呼吸感靠留白与水彩氛围建立。

**材质隐喻：阿诗水彩纸（Arches）与多层水彩罩染。** 没有玻璃拟态、没有塑料反光、没有金属高光。质感由两层建立：全站常驻的水彩纸颗粒肌理（`effect.grain: 0.05`），以及多层 CSS 径向/线性水彩渐变晕染。所有投影统一使用深林苔绿的半透明色调（`rgba(34, 56, 43, …)`），禁用纯黑阴影。

## 2. 色彩

明亮、通透、自然微暖。中性色从水彩画纸白过渡到深林苔绿，杜绝冷灰；交互主色严格收束为夏日晴空蓝，点缀色只作阳光底衬与气象刻度。

**画纸与林荫（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 水彩纸白 | `#F9F6EE` | 页面主画布，清澈略暖的纸张底色 |
| `color.surface` | 象牙纸面 | `#FFFDF8` | 卡片、表单、浮起的画册纸页 |
| `color.surface-muted` | 浅麦底 | `#F0ECE0` | 悬停底面、表格表头、安静的次级区域 |
| `color.surface-strong` | 沙砾底 | `#E4DEC9` | 默认标签底色、进度条轨道、输入禁用底 |
| `color.border` | 枯麦线 | `#D2C9B0` | 发丝分割线、纸框装裱线 |
| `color.text-faint` | 远山灰绿 | `#84917B` | 占位符、辅助刻度，不用于正文阅读 |
| `color.text-muted` | 苔枝褐绿 | `#566350` | 副标题、说明文案、表格次级字。对画布对比度 5.90:1 |
| `color.text` | 深林苔绿 | `#22382B` | 主标题、正文与精密仪表线。对画布对比度 11.65:1，替代纯黑 |

**交互色：夏日晴空蓝**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 晴空蓝 | `#2B6AA3` | 主按钮、选中边框、链接、焦点环。对画布 5.27:1 |
| `color.on-primary` | 象牙纸面 | `#FFFDF8` | 主按钮上的文字与图标，对比度 5.59:1 |
| `color.primary-hover` | 午后晴空 | `#3A7BB5` | 主按钮悬停微亮态 |
| `color.primary-soft` | 浅晴空 | `#D9EAF6` | 提示条、选中标签、柔和按钮底色 |
| `color.on-primary-soft` | 深海蓝 | `#164066` | 浅晴空上的文字，对比度 8.70:1 |

**阳光与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 向日葵暖阳 | `#F7E19C` | 高亮标签、日照进度、暖阳底衬（不作主按钮） |
| `color.on-accent-soft` | 蜂蜡深褐 | `#594412` | 向日葵底色上的文字，对比度 7.17:1 |
| `color.success` | 草木绿 | `#4D7A43` | 成功圆点与状态标记 |
| `color.danger` | 柿红 | `#B34532` | 错误提示文字与校验边框 |
| `color.danger-soft` | 淡柿水彩 | `#F7DBD2` | 错误提示容器底色 |
| `color.on-danger-soft` | 深赤褐 | `#6B2316` | 淡柿底色上的文字，对比度 8.53:1 |
| `color.inverse` | 深林苔绿 | `#22382B` | Toast 字条底色 |
| `color.on-inverse` | 水彩纸白 | `#F9F6EE` | Toast 字条文字，对比度 11.65:1 |

**四季水彩天空与草木专色**（用于 Hero 天色氛围与手账水彩色票头，通过 CSS 变量消费，不在组件内部硬编码）：`color.sky-top`（`#79B4DC`）、`color.sky-horizon`（`#DCEAF4`）、`color.meadow`（`#86A85C`）、`color.meadow-deep`（`#5C7D42`）、`color.spring-mist`（`#DDECE4`）、`color.autumn-wheat`（`#E5BE73`）、`color.winter-hearth`（`#D8C7B4`）、`color.cloud`（`#FCF9F0`）、`color.spring-sky`（`#A9CDBE`）、`color.autumn-sky`（`#B8CDE0`）、`color.winter-sky`（`#AEBFCF`）、`color.terracotta`（`#C87D5E`）。

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF`；冷灰（slate/zinc）；紫色；高饱和霓虹色与发光边缘。

## 3. 排版

三种气质分明的东亚书卷声线，全部通过 `@fontsource` 自托管：

- **展示与标题：`font.display`**（`'Shippori Mincho B1', 'Noto Serif SC Variable', serif`）。清雅明朝体赋予汉字与假名极高的画册质感，配合 700 字重（`display` 58px / `h1` 38px / `h2` 28px）与 500 字重（`h3` 20px），字距略舒（`0.01em–0.02em`），无需涂鸦手写即可传达温柔叙事感。
- **正文与散文：`font.body`**（`'DM Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`）。正文字号 16px、行高 1.78；导语 18px、行高 1.72；说明 14px、行高 1.6。段落开启 `text-wrap: pretty` 或 `balance`，单行不超过 42 汉字。
- **眉标与手账标签：`font.label`**（`'Klee One', 'Noto Serif SC Variable', serif`）。温润铅笔楷体字重 600，用于按钮、切换标签、节气眉标（`type.label-caps` 12px / 0.14em 字距），像写在画框右下角的铅笔注记。
- **数字排版**：气象读数、列车时刻、节气纪日等场景统一开启 `font-variant-numeric: tabular-nums`，保持表盘与列表对齐严整。

**禁用**：`Long Cang` 等难以辨认的潦草手写体；`Inter`、系统 `Yuanti SC`；文字渐变、描边或发光效果。

## 4. 布局与空间

画册式非对称网格，强调空气感与季节流动性：

- **网格与版心**：主版心最大宽度 `1200px` 居中，左右留白 `--gutter: clamp(20px, 4vw, 64px)`。使用 12 栏 CSS Grid（`5fr / 7fr`、`7fr / 5fr`、`6fr / 6fr`），所有网格子项强制 `min-width: 0`。
- **Hero 水彩画框**：全宽带圆角的水彩纸框（不直接硬切浏览器边缘），高度 `clamp(480px, 68vh, 660px)`（窄屏自动塌缩为自适高度），内部左栏为明朝体标题与四时切换控件，右栏为精密几何风向罗盘。
- **非对称手账编排**：小院手账左侧为散文叙事与实时气象进度条，右侧为「1 张主幅水彩卡 + 2 张副幅水彩卡」的 2 栏交错结构，避免三等宽 SaaS 卡片矩阵。
- **纵向节奏**：区块间距使用 `space.section`（`clamp(4rem, 9vw, 6.5rem)`），块内严格走 `4 / 8 / 16 / 24 / 32 / 48` 刻度。
- **响应式断点**：900px 以下多栏塌为单栏，Hero 改为标题与四时切换在上、风向罗盘在下；375px / 768px / 1280px / 1440px 下保证零横向滚动，所有交互触控高度 ≥ 44px。

## 5. 组件

基础组件全部消费 `src/ui`，只在表面质感与季节语义上做温润配合：

- **按钮（Button）**：全圆角药丸形（`999px`），高 `48px`（小号 `40px`），垫一层 2px 的苔绿实心底影 `shadow.control`，悬停略加厚，按下 `scale(0.97)` 压实；焦点环为 2px 晴空蓝外扩 `3px`。
- **四时切换台（Season Switcher）**：4 枚并排或网格排列的药丸/纸签按钮（`春雨`、`盛夏`、`秋收`、`冬炉`），高度 ≥ 44px，激活态以晴空蓝框线与象牙纸面浮起，带 10px 节气小色点。
- **手账风物卡（Journal Card）**：`20px` 圆角、1.5px 枯麦线描边、`shadow.card`。顶部采用纯 CSS 多层水彩渐变色票头（体现当季天空与物候色调），内部配合 `Chip` 节气标签与简洁叙事。
- **气象进度条（Progress）**：`6px` 沙砾轨道，分别以晴空蓝（湿度）、蜂蜡深褐（日照）与苔枝褐绿（风力）展示当季实时数值。
- **列车时刻表（Table）与预约表单（Card + Tabs + Field + Check + Alert + Toast）**：表头用浅麦底与铅笔手账字体；预约卡支持切换三间客房同步更新房型 `Chip`，支持校验输入日期并在提交后在卡片角浮出深林苔绿的 `Toast` 字条回执。

## 6. 动效

母题是**穿堂而过的微风**：慢、舒缓、顺滑，绝不做弹性过冲或高频率闪烁。

- **缓动与时长**：快交互 `180ms`（`motion.fast`）、一般状态与季节色温过渡 `320ms–640ms`（`motion.base` / `motion.slow`），统一使用 `cubic-bezier(0.22, 1, 0.36, 1)`。
- **季节环境切换**：切换「春雨 / 盛夏 / 秋收 / 冬炉」时，Hero 多层水彩渐变以 `640ms` 柔滑过渡，精密风向罗盘的风向针按真实方位角旋转，风物卡顺序轻柔上浮 `10px` 淡入。
- **微循环**：Hero 天际云雾层做 28s 极慢速水平漂移（幅度 < 24px），风向罗盘外圈做细微呼吸微动；所有动画命名带 `ghibli-` 前缀，并严格遵守 `prefers-reduced-motion: reduce` 降级。

## 7. 插画与材质

彻底告别简笔画 SVG 与卡通涂鸦，画面锚点由**纯 CSS 多层水彩渐变材质 + 精密几何风向罗盘矢量**共同承担：

- **纯 CSS 水彩天空与远山**：在 Hero 与风物卡色票头中，通过多层 `radial-gradient`（低云柔光、暖阳散射）叠加 `linear-gradient`（高空到天际的空气透视、远山草色梯度），再覆以极轻的水彩纸噪点纹理，呈现真实水彩的湿润边界与通透度。
- **精密几何风向罗盘（Wind Compass）**：页面唯一的大幅矢量元素。由细线同心圆轨道、`360°` 精密分度线、四方位坐标轴（北/东/南/西）、季节风向指针与风速读数构成。线条控制在 `1px–1.5px`，仅使用 `--color-text`、`--color-primary` 与 `--color-border` 变量着色。
- **极简图标与印记**：品牌印记与折叠箭头控制在 `24px` 以下，仅使用同心几何框或单线矢量，禁用任何具象人物、房屋或小动物简笔画。

## 8. 文案语气

像乡间老友在季节交替时寄来的明信片：克制、具象、有体温，不煽情、不说教。

- **多用物候与感官细节**：写「梅雨落在青竹梢上，檐下听得见滴水声」「南风把云压得很低，七点半柴火粥刚好滚开」，不写「赋能您的诗意栖居」「打造极致度假体验」。
- **数字真实克制**：列车班次、风速（`2.4 m/s`）、湿度（`68%`）、日照（`9.5 小时`）全部服务于四季风物氛围，不编造 SaaS 虚高百分比或毫秒指标。
- **禁用**：emoji、多余感叹号、营销紧迫感（限时/抢购）、占位符假名。

## 9. 禁用模式

- 严禁绘制任何具象物体或场景简笔画 SVG（房屋、晾衣绳、碗筷、人物、太阳云朵、稻草人、蜻蜓、萤火虫等）。
- 严禁使用 `Long Cang` 潦草体或系统 `Yuanti SC`；严禁使用 `Inter` 字体或 `>700` 黑体粗标题。
- 严禁使用 `LABEL // 2025` 机械标签格式、emoji、外链图片或纯黑 `#000000` / 纯白 `#FFFFFF` 表面。
- 严禁在 `example.css` 中散落硬编码 `#hex` 色值，所有颜色、字号、圆角、阴影与动效必须消费 `DESIGN.md` 派生的 CSS 变量。
- 严禁堆砌三等宽 SaaS 特性卡片、假用户头像证言墙或无效装饰按钮；所有交互必须真实可用、触控区域 ≥ 44px。
