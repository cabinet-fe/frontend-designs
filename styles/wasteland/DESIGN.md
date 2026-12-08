---
name: 末日废土
en: Wasteland
summary: 冷铁灰黑与工业锈橙铸就的粗野荒原美学，不靠虚饰，一切只认可靠的参数。
theme: dark
order: 11
dial:
  density: 7
  variance: 6
  motion: 5
color:
  bg: '#111210'
  surface: '#1A1B18'
  surface-muted: '#22241F'
  surface-strong: '#2C2E27'
  border: '#43453B'
  text: '#E8E4D8'
  text-muted: '#A39E8E'
  text-faint: '#6E6A5C'
  primary: '#E06D22'
  on-primary: '#140B04'
  primary-hover: '#F07D32'
  primary-soft: '#361D0D'
  on-primary-soft: '#FFB784'
  accent-soft: '#2A301C'
  on-accent-soft: '#C5D48E'
  success: '#7DB35C'
  danger: '#E05248'
  danger-soft: '#361513'
  on-danger-soft: '#FFB5AE'
  inverse: '#E8E4D8'
  on-inverse: '#111210'
  hazard: '#E5AE2B'
  on-hazard: '#141004'
  steel-rivet: '#6B6E63'
  rust-shadow: '#080907'
font:
  display: "'Oswald Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Barlow', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'IBM Plex Mono', 'Share Tech Mono', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 72px, weight: 700, line: 0.98, tracking: '0.03em' }
  h1: { font: display, size: 44px, weight: 700, line: 1.08, tracking: '0.02em' }
  h2: { font: display, size: 28px, weight: 600, line: 1.2, tracking: '0.02em' }
  h3: { font: display, size: 20px, weight: 600, line: 1.3, tracking: '0.01em' }
  lede: { font: body, size: 17px, weight: 400, line: 1.62 }
  body: { font: body, size: 15px, weight: 400, line: 1.68 }
  caption: { font: body, size: 13px, weight: 400, line: 1.55 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.2, tracking: '0.16em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 8vw, 6rem)
radius:
  sm: 1px
  md: 2px
  lg: 2px
  xl: 2px
  field: 2px
  control: 2px
  card: 2px
border:
  width: 1px
  strong: 2px
shadow:
  card: '4px 4px 0 #080907'
  float: '8px 8px 0 #080907'
  control: '3px 3px 0 #080907'
  control-hover: '4px 4px 0 #080907'
  control-active: '1px 1px 0 #080907'
control:
  height: 48px
  height-sm: 44px
  padding-x: 20px
  press: translateY(2px)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.08
  vignette: 'radial-gradient(120% 100% at 50% 25%, transparent 50%, rgb(8 9 7 / 0.62))'
motion:
  fast: 120ms
  base: 200ms
  slow: 360ms
  ease: cubic-bezier(0.2, 0, 0, 1)
---

# 末日废土 · Wasteland

> 用法：front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。正文规范面向工业级界面重构，严禁偏离色板、字体阶梯与材质边界。

## 1. 氛围与气质

脱离泥浆与卡通末日的刻板印象，转向 **粗野工业荒原美学（Brutalist Industrial Wasteland）**。它像一座建在玄武岩裂谷上的前哨站配电室与野外勘测器材铭牌库：冷轧钢板、阳极氧化外壳、实心六角铆钉、45 度斜纹警示钢带、晒白帆布标签与等宽硬件遥测读数。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 装备手册与自检终端式的紧凑信息密度，编号、质量、工作温域、备件代号全部摊在明面上 |
| 变化 | 6 / 10 | 非对称双栏与错落铭牌矩阵（7+5 / 5+7），面板与硬件模块如装配线工装般错位咬合 |
| 动效 | 5 / 10 | 机械继电器式的干脆反馈：零回弹、零弹性缓动，指示灯按固定周期呼吸，按下即物理落锁 |

**材质隐喻：带铆钉的冷轧钢板与野外勘测终端。** 面板以 1–2px 刚硬微切角收口，四角嵌实心钢铆钉（`steel-rivet`），关键通道以斜纹警示黄黑钢带（`hazard` / `rust-shadow`）框定边界，底部垫一块 `4px 4px 0` 的纯硬偏移投影。没有玻璃拟态、没有柔光霓虹、没有涂鸦或手绘简笔画。

## 2. 色彩

冷铁灰黑（Cold Gunmetal）与晒白帆布米白（Bleached Canvas）构成骨架；工业警示锈橙（Industrial Rust Orange）是唯一的交互色相；军用橄榄深底仅用于特种环境区块；警示黄严格限制在斜纹钢带与警戒边线中。

**冷铁灰中性色阶**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 冷铁灰黑 | `#111210` | 全局画布底色，偏冷微橄榄铁灰，绝不用 `#000000` |
| `color.surface` | 冷轧钢板 | `#1A1B18` | 卡片、自检终端主机体、输入控件背景 |
| `color.surface-muted` | 蚀刻铁灰 | `#22241F` | 表头、次级内嵌槽、悬浮高亮行 |
| `color.surface-strong` | 暗钢压铸 | `#2C2E27` | 默认标签底、进度条轨道、面板分槽 |
| `color.border` | 焊缝灰线 | `#43453B` | 1px 结构描边与表格分割线 |
| `color.text` | 晒白帆布 | `#E8E4D8` | 主正文与铭牌主体刻字（对 `bg` 对比度 14.78:1） |
| `color.text-muted` | 风化卡其 | `#A39E8E` | 次级说明、标签、单位（对 `bg` 对比度 7.01:1） |
| `color.text-faint` | 铅印灰 | `#6E6A5C` | 占位符、禁用字、非关键背景刻痕（不用于正文阅读） |

**主交互与警示体系**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 工业警示锈橙 | `#E06D22` | 主按钮、开关激活态、进度条、焦点环（对 `bg` 5.71:1） |
| `color.on-primary` | 炭褐黑 | `#140B04` | 主按钮与亮橙控件上的高对比暗字（5.91:1） |
| `color.primary-hover` | 高亮锈橙 | `#F07D32` | 主按钮悬停态 |
| `color.primary-soft` | 暗铜褐底 | `#361D0D` | 柔和按钮、选中铭牌、信息条底色 |
| `color.on-primary-soft` | 熔橙高光 | `#FFB784` | `primary-soft` 上的亮字与读数（9.23:1） |
| `color.accent-soft` | 野战橄榄深底 | `#2A301C` | 空投登记面板与环境区块背景 |
| `color.on-accent-soft` | 苔藓荧光 | `#C5D48E` | `accent-soft` 上的高亮文字（8.57:1） |
| `color.success` | 链路绿 | `#7DB35C` | 硬件自检通过指示灯 |
| `color.danger` | 过载红 | `#E05248` | 错误提示与离线警戒指示 |
| `color.danger-soft` | 暗红铁底 | `#361513` | 危险警告容器底色 |
| `color.on-danger-soft` | 浅赤橙 | `#FFB5AE` | `danger-soft` 上的可读亮字（9.79:1） |
| `color.inverse` | 晒白帆布 | `#E8E4D8` | Toast 调度指令单与反色吊牌 |
| `color.on-inverse` | 冷铁灰黑 | `#111210` | 反色容器文字（14.78:1） |

**专色与结构色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.hazard` | 警示黄 | `#E5AE2B` | 45° 斜纹钢带亮条、校准刻度标尺 |
| `color.on-hazard` | 焦炭黑 | `#141004` | 警示黄条带上的暗字（9.43:1） |
| `color.steel-rivet` | 钢铆钉灰 | `#6B6E63` | 面板四角实体铆钉与机械旋钮金属点 |
| `color.rust-shadow` | 深铁黑影 | `#080907` | 零模糊硬偏移投影基准色 |

## 3. 排版

建立清晰的三级工业字阶体系，彻底舍弃涂鸦体与低清像素字体，以极强的中西文混排秩序感立住纪念碑式构图：

- **展示与标题 `font.display`**：`'Oswald Variable', 'Noto Sans SC Variable', sans-serif`。Oswald Variable 承担所有英文紧缩大写型号（`RUSTFIRE 09`、`SPEC SHEET`）与大号序列号，配 `Noto Sans SC Variable` 600–700 字重排布中文核心标题。
  - `display`: `72px / 0.98 / weight 700 / tracking 0.03em`（窄屏随视口自适应缩放）
  - `h1`: `44px / 1.08 / weight 700 / tracking 0.02em`
  - `h2`: `28px / 1.2 / weight 600`
  - `h3`: `20px / 1.3 / weight 600`
- **正文与参数说明 `font.body`**：`'Barlow', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。工程感十足的无衬线体，克制而中性，数字统一开启 `font-variant-numeric: tabular-nums`。
  - `lede`: `17px / 1.62`，`body`: `15px / 1.68`，`caption`: `13px / 1.55`
- **遥测与标签 `font.label`**：`'IBM Plex Mono', 'Share Tech Mono', 'Noto Sans SC Variable', monospace`。所有硬件代号、频率读数、控制台日志流、表格头与控件标签均使用等宽字。
  - `label`: `12px / 1.2 / weight 500 / tracking 0.08em`
  - `label-caps`: `11px / 1.2 / weight 500 / tracking 0.16em`

## 4. 布局与空间

拒绝常规 SaaS 卡片流与等宽三栏布局，页面结构严格遵循「野外勘测手册 + 硬件终端面板」的工业逻辑：

- **顶部状态与导航带**：最上方为单行大气与频道遥测条（频道频段、气压、微粒浓度），其下为铆钉导航栏，宽屏展示锚点与动作按钮，窄屏收起为带文字的 `Menu` 按钮。
- **非对称双栏 Hero（7fr / 5fr）**：左侧以 72px 紧缩大写标题与工兵编队代号锚定视觉重心；右侧是一块完整的纯 CSS 冷轧钢板「野外生存自检终端」，通过四角铆钉、斜纹钢带与内嵌控制台屏构成硬核工业视觉核心。
- **12 栏非对称铭牌矩阵**：装备卡片按 `7 + 5` 与 `5 + 7` 交错排布（窄屏塌为单栏），并联动底部的「铭牌详规检验台」，避免平铺直叙的营销卡片列表。
- **版心与间距**：版心上限 `1240px`，左右留白 `clamp(20px, 4vw, 64px)`；区块垂直间距由 `--space-section`（`clamp(3.5rem, 8vw, 6rem)`）控制，768px 以下自动塌缩为单栏且保证零横向溢出。

## 5. 组件

全部基础交互由 `src/ui` 提供，并在 `[data-style='wasteland']` 作用域下与工业钢板容器整合：

- **刚硬切角与硬投影**：所有按钮、输入框、标签、卡片圆角严格锁定在 `1px–2px`（`radius.*`），配合 `1px` 焊缝描边与 `4px 4px 0 #080907` 硬偏移投影；按钮按下产生 `translateY(2px)` 与 `1px 1px 0` 投影缩进，模拟机械开关落锁手感。
- **Switch（硬件自检开关）**：自检终端核心控件，外包 `min-height: 44px` 完整触控行，实时驱动终端综合耐久度百分比、`Progress` 分段状态条、控制台日志流与 `Alert` 警戒等级。
- **Tabs & Table（抗毁规格表）**：支持按系统分类切换（防护与呼吸 / 供电与信标 / 破拆与净水），表格外层提供受控横向滚动容器，确保 375px 下不撑破页面宽度。
- **Field / Check / Button / Toast（空投坐标登记）**：表单错误态由 `Field.error` 原生驱动，提交校验通过后弹出 `inverse` 反色调度指令单 `Toast`。
- **触控安全区**：所有按钮、切换标签、链接、开关触控行高度均 ≥ 44px。

## 6. 动效

动效模拟机电继电器与精密仪表，干脆、直白、无弹性回弹：

- **时序基准**：`fast: 120ms`（开关拨动、按钮按压）、`base: 200ms`（铭牌选中切换、悬停抬起）、`slow: 360ms`（Hero 级联显影），统一使用 `cubic-bezier(0.2, 0, 0, 1)`。
- **克制的常驻微循环**：仅允许终端状态灯的缓慢脉动（`wasteland-lamp`）与内嵌控制台一条极淡扫描线（`wasteland-scan`），仅操作 `transform` 与 `opacity`，绝不在全页铺满闪烁元素；系统 `prefers-reduced-motion` 自动关停全部动画。

## 7. 插画与材质

- **零简笔画 SVG 禁令**：彻底禁止绘制任何具象物品简笔画（禁止防毒面具、铁铲、净水杆、火焰、人物、云朵或场景矢量图）。
- **纯 CSS 多层工业材质**：
  1. **冷轧钢板肌理**：由 `surface` 基色、极微弱对角拉丝渐变、焊缝描边、四角实体 `steel-rivet` 铆钉伪元素与 `4px 4px 0` 硬阴影共同构建。
  2. **斜纹警示钢带**：`repeating-linear-gradient(-45deg, var(--color-hazard) 0 10px, var(--color-rust-shadow) 10px 20px)`，仅用在终端边框饰条与区块眉标。
  3. **材料识别纹样**：装备铭牌上的材料区使用纯 CSS 几何工艺纹路（滚花菱格、陶瓷微孔栅格、防滑肋条、阳极氧化双轨），以材质本身而非卡通图标区分装备类型。
  4. **精密几何标识**：品牌徽标与 UI 箭头仅限 24px 以下极简几何图形（准星标尺框、折线箭头），全部使用 `currentColor` 或 CSS 变量。

## 8. 文案语气

军工技术手册与前哨调度官口吻：**先报型号与物理参数，再给操作指令**。

- 使用真实物理与工程单位：`65Mn 锰钢`、`52 HRC`、`0.1 µm 陶瓷微孔`、`433.92 MHz`、`-35°C ~ +55°C`、`IP68 / 2.4 m`。
- 禁止夸大营销统计数字（禁止 `99.99%`、`124ms`）、禁止 `LABEL // 2025` 斜杠拼接格式（编号统一用 `·` 分隔，如 `UNIT NO. RF-M2 · BATCH 09`）、禁止 AI 空洞套话（赋能、无缝、重塑、极致体验）以及虚假占位名。

## 9. 禁用模式

- 严禁出现任何具象简笔画 SVG、emoji、外链图片或真实照片占位。
- 严禁使用 `#000000` 纯黑、`#FFFFFF` 纯白背景、`Inter` 字体或已淘汰的 `Black Ops One` / `VT323`。
- 严禁圆角超过 2px（头像或状态圆点除外），严禁玻璃拟态（backdrop-blur）、柔光霓虹阴影或高饱和荧光绿/紫渐变。
- 严禁三个等宽卡片并排或套用 SaaS 通用营销页结构（假证言头像流、无状态装饰开关、邮箱订阅套路）。
- 严禁在 `example.css` 中编写散落的硬编码 `#hex` 色值，所有颜色、间距、字阶、圆角与阴影必须消费 `DESIGN.md` 派生的 CSS 变量。
