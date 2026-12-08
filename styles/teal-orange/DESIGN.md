---
name: 青橙电影感
en: Teal & Orange
summary: 阴影是石油青，光束是钠灯琥珀。像一帧 2.39:1 变形宽银幕电影与调色台。
theme: dark
order: 12
dial:
  density: 5
  variance: 6
  motion: 6
color:
  bg: '#071014'
  letterbox: '#04080A'
  surface: '#0D1B22'
  surface-muted: '#122630'
  surface-strong: '#193542'
  border: '#234654'
  border-glow: '#356476'
  text: '#EBF3F4'
  text-muted: '#93B2BA'
  text-faint: '#5B7A84'
  primary: '#F08B33'
  on-primary: '#140B04'
  primary-hover: '#FFA24D'
  primary-soft: '#311D0C'
  on-primary-soft: '#FFC48C'
  teal: '#35C4BD'
  teal-bright: '#7EE0DA'
  accent-soft: '#0F2E36'
  on-accent-soft: '#7EE0DA'
  amber-beam: 'rgb(240 139 51 / 0.24)'
  amber-hot: 'rgb(255 162 77 / 0.42)'
  teal-flare: 'rgb(53 196 189 / 0.36)'
  teal-mist: 'rgb(126 224 218 / 0.16)'
  success: '#48C996'
  danger: '#EB6A5B'
  danger-soft: '#361614'
  on-danger-soft: '#FFB8AF'
  inverse: '#EBF3F4'
  on-inverse: '#071014'
font:
  display: "'Bebas Neue', 'Oswald Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Barlow', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Barlow Condensed', 'IBM Plex Mono', 'Noto Sans SC Variable', sans-serif"
type:
  display: { font: display, size: 80px, weight: 700, line: 0.96, tracking: 0.04em }
  h1: { font: display, size: 48px, weight: 700, line: 1.06, tracking: 0.02em }
  h2: { font: display, size: 30px, weight: 700, line: 1.18, tracking: 0.02em }
  h3: { font: display, size: 20px, weight: 700, line: 1.3 }
  lede: { font: body, size: 18px, weight: 400, line: 1.62 }
  body: { font: body, size: 16px, weight: 400, line: 1.68 }
  caption: { font: body, size: 14px, weight: 400, line: 1.55 }
  label: { font: label, size: 13px, weight: 600, line: 1.2, tracking: 0.08em }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.2, tracking: 0.18em }
  billing: { font: label, size: 12px, weight: 500, line: 1.45, tracking: 0.1em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 6.5rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  xl: 6px
  field: 3px
  control: 3px
  card: 3px
border:
  width: 1px
shadow:
  card: '0 18px 44px -22px rgba(4, 8, 10, 0.85)'
  float: '0 26px 68px -26px rgba(4, 8, 10, 0.92)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 24px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: '0.08'
  vignette: '0.58'
motion:
  fast: 180ms
  base: 320ms
  slow: 640ms
  ease: cubic-bezier(0.16, 1, 0.3, 1)
---

# 青橙电影感 · Teal & Orange

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明这套电影调色与宽银幕界面的建立方式。

## 1. 氛围与气质

深夜的 DI 调色间与 IMAX 巨幕放映厅。银幕上下压着深沉的 `letterbox` 黑遮幅，暗部沉进石油深青里，高光与路灯光束是高压钠灯的琥珀橙，变形镜头拉出水平切穿银幕的冷青光学炫光。界面不追求轻盈的卡片，而是像精密的胶片监视器与放映片门，用明度级差、1px 结构线和克制的光学层建立秩序。

关键词：2.39:1 变形宽银幕、青橙分光、钠灯琥珀、光学炫光、胶片颗粒、硬朗压缩字。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 画面克制、留出暗场呼吸；调色控制台与购票台参数紧凑有序 |
| 变化 | 6 / 10 | 2.39:1 宽幅银幕、7/5 非对称调色台与双栏排版、底部密排演职员表 |
| 动效 | 6 / 10 | 镜头推近（Ken Burns）、水平变形眩光横扫、调色预设平稳过渡，绝不弹跳 |

**深青底色，而非死黑。** 画布底色 `#071014` 带着石油深青的冷意，遮幅黑边 `#04080A` 用作画幅边界。所有 UI 表面按洗印密度逐档提亮：`surface` (`#0D1B22`) → `surface-muted` (`#122630`) → `surface-strong` (`#193542`)，以此拉开空间层次。

**材质隐喻：35mm 胶片与变形镜头。** 细腻的胶片颗粒（`effect.grain: 0.08`）与暗角（`effect.vignette: 0.58`）压在全页基底上；光学高光（钠灯斜光束与青色水平 flare）只用于银幕视窗和调色监视器内部，不滥用于普通操作按钮。

## 2. 色彩

青负责空间、阴影与监视器读数；橙负责行动、高亮与物理交互。两极之外只保留必要的状态色。

**画布与银幕中性色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 石油深青黑 | `#071014` | 主画布底色 |
| `color.letterbox` | 遮幅黑 | `#04080A` | 宽银幕上下遮幅与片门深暗衬底 |
| `color.surface` | 深海青黑 | `#0D1B22` | 卡片、控制台面板、输入框底色 |
| `color.surface-muted` | 潮汐暗青 | `#122630` | 表头、悬停容器、监视器控制台内槽 |
| `color.surface-strong` | 深潜青 | `#193542` | 轨道、默认标签、激活外框衬底 |
| `color.border` | 钢青线 | `#234654` | 1px 结构边线与片门框线 |
| `color.border-glow` | 辉青线 | `#356476` | 监视器高亮框线、安全框辅助线 |
| `color.text` | 银屏冷白 | `#EBF3F4` | 主标题、核心正文、银幕亮字 |
| `color.text-muted` | 雾青灰 | `#93B2BA` | 次级文案、时间码说明、演职员名字 |
| `color.text-faint` | 暗礁灰 | `#5B7A84` | 占位符、演职员职务小字、纯辅助刻线 |

**交互主色：钠灯琥珀橙**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 钠灯琥珀橙 | `#F08B33` | 主按钮、选中开关、焦点环、进度主填充（对 bg 7.73:1） |
| `color.on-primary` | 焦褐黑 | `#140B04` | 主按钮内的高对比文字（对 primary 7.82:1） |
| `color.primary-hover` | 亮钠橙 | `#FFA24D` | 主按钮悬停态 |
| `color.primary-soft` | 暗烬橙 | `#311D0C` | 柔和按钮、选中标签、提示底色 |
| `color.on-primary-soft` | 暖琥珀 | `#FFC48C` | 暗烬橙容器上的高可读文字（10.31:1） |

**环境与光学色：变形镜青与光束层**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.teal` | 监控青 | `#35C4BD` | 时间码、焦段标尺、眉标指示 |
| `color.teal-bright` | 炫光亮青 | `#7EE0DA` | 水平变形眩光核心、英文副标题 |
| `color.accent-soft` | 深潭青 | `#0F2E36` | 青色信息胶囊底色 |
| `color.on-accent-soft` | 炫光亮青 | `#7EE0DA` | 深潭青上的文字（9.26:1） |
| `color.amber-beam` | 钠灯光束 | `rgb(240 139 51 / 0.24)` | 纯 CSS 大气光锥叠加 |
| `color.teal-flare` | 青色镜晕 | `rgb(53 196 189 / 0.36)` | 纯 CSS 水平变形镜头炫光 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 航标绿 | `#48C996` | 锁座成功与同步状态圆点 |
| `color.danger` | 信号红 | `#EB6A5B` | 校验错误、警告边线 |
| `color.danger-soft` | 暗赤底 | `#361614` | 错误提示条背景 |
| `color.on-danger-soft` | 浅珊瑚 | `#FFB8AF` | 错误提示条文字（9.93:1） |
| `color.inverse` | 银屏冷白 | `#EBF3F4` | 亮面 Toast 与反色提示卡 |
| `color.on-inverse` | 石油深青黑 | `#071014` | 反色容器文字（17.07:1） |

**禁用色**：纯黑 `#000000`、纯白 `#FFFFFF`、蓝紫/洋红赛博渐变、荧光绿、高饱和糖果色。

## 3. 排版与字阶

三套字体分工明确，构建宽银幕电影宣发与专业调色台的混合声部：

- **`font.display`**：`'Bebas Neue', 'Oswald Variable', 'Noto Sans SC Variable', sans-serif`。拉丁字母呈刀削般的紧缩竖体，中文标题由思源黑体高字重支撑。配合 `font-synthesis-weight: none` 保持笔画利落。`type.display` 为 `80px / 0.96 / 0.04em`，`type.h1` 为 `48px / 1.06 / 0.02em`，`type.h2` 为 `30px / 1.18 / 0.02em`。
- **`font.body`**：`'Barlow', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。16px 正文搭配 1.68 行高，18px 导语搭配 1.62 行高，冷静理智，在深青暗部中清晰易读。
- **`font.label`**：`'Barlow Condensed', 'IBM Plex Mono', 'Noto Sans SC Variable', sans-serif`。承担界面标签、按钮、放映制式、时间码（`tabular-nums`）和演职员 Billing Block。`type.label` 为 `13px / 1.2 / 0.08em`，`type.label-caps` 为 `11px / 1.2 / 0.18em`。

## 4. 布局与空间

- **宽银幕片门与遮幅**：Hero 采用全幅 `letterbox` 上下黑边包裹 2.39:1 变形宽银幕画幅（窄屏退化为 `min-height` 保构图），四周带 1px `border-glow` 框线和片门角标。
- **调色控制台 7/5 非对称结构**：核心交互区左侧（7 栏）为实时调色监视器画框，右侧（5 栏）为场景选择、LUT 预设、变形眩光开关与 RGB 分光占比仪。
- **紧凑方正圆角**：全系统采用硬朗工业直角，`sm: 2px`、`md: 3px`、`lg: 4px`、`xl: 6px`，`card`/`control`/`field` 统一 `3px`，没有任何胶囊圆角或松散卡片。
- **响应式断点**：`<= 960px` 折叠导航为文字按钮「菜单」、双栏塌陷为单栏；`<= 640px` 收紧区块纵向间距并让主按钮通栏，全程保持 `min-width: 0` 与 `>= 44px` 触控热区，任意视口无横向滚动。

## 5. 组件规范

- **按钮 (`Button`)**：高 48px（小号 40px），3px 直角，全大写 `font.label`。一个视图内仅一个 `primary` 钠灯橙按钮，其余用 `secondary` 钢青框或 `ghost`。
- **卡片 (`Card`)**：`surface` 底色 + 1px `border` + 3px 圆角。避免多层卡片套娃，内部以 1px 分割线组织字段。
- **标签页 (`Tabs`) & 标签 (`Chip`)**：`Tabs` 采用 2px 钠灯橙下划线激活态，用于切换场次、LUT 调色预设与人物档案；`Chip` 为 3px 直角，选中态使用 `primary-soft` 配 `on-primary-soft`。
- **开关 (`Switch`) & 复选 (`Check`)**：开关轨道保持 3px 直角，避免圆润药丸造型，用于控制「变形眩光叠层」与「开场前提醒」。
- **进度条 (`Progress`) & 提示 (`Toast` / `Alert`)**：6px 直角轨道用于显示阴影青/高光橙的色彩直方占比；`Toast` 采用 `inverse` 反色银屏冷白底配深青文字。

## 6. 动效

- **片名与文本入场**：`Ken Burns` 缓慢推近（`scale(1.04) → 1`，640ms `cubic-bezier(0.16, 1, 0.3, 1)`）配合字幕级联上移 12px，仅播一次，不弹跳。
- **光学炫光横扫**：水平变形镜头 flare 在 Hero 银幕与监视器上缓慢呼吸或切镜时轻扫，严格只动 `transform` 与 `opacity`。
- **调色 LUT 过渡**：切换不同场景帧与青橙 LUT 预设时，画面色彩滤镜、光束浓度与直方图长度按 `motion.base` (320ms) 平滑插值。
- **降级处理**：遵循全局 `prefers-reduced-motion: reduce`，动态切换即时完成。

## 7. 插画与材质

- **零简笔画原则**：严禁手写 SVG 绘制具象楼房、船只、人物剪影、伞、灯塔、云浪等场景简笔画。
- **纯 CSS 多层光影建筑与光学合成**：Hero 银幕与调色监视器全部使用多层 CSS 渐变（`radial-gradient` 钠灯球光、`conic-gradient` 大气光束、`linear-gradient` 水平变形镜 flare 细线、地平线倒影层）与 `mix-blend-mode` / `filter` 构筑真实电影感镜头光影。
- **精密几何矢量限定**：SVG 仅用于 16px 导航下拉箭头和票根的精密条形码，以及 CSS 标尺刻线，绝不承载插画叙事。

## 8. 文案语气

冷峻、克制、工业感强，像场记单、分镜编号与影院放映排期表。

- 使用真实剧组制式术语：`SEQ 04`、`ANAMORPHIC 40MM T2.0`、`KODAK 2383`、`REC.709`、`2.39:1 SCOPE`。
- 禁止感叹号、禁止推销式修辞、禁止「赋能 / 重塑 / 极致体验」等空话、禁止 `LABEL // 2025` 格式。

## 9. 禁用模式

- 禁止 emoji、外链图床、`#000000`、`#FFFFFF`、`Inter` 字体。
- 禁止任何具象物体或场景简笔画 SVG。
- 禁止胶囊按钮、大圆角卡片、霓虹外发光按钮、三列等宽营销卡片墙。
- 禁止伪造 SaaS 性能指标（如 `99.99%`、`124ms`）或通用占位名（张三、Acme、Nexus）。
