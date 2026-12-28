---
name: 城市机能
en: Urban Techwear
summary: 暗黑防撕裂炭底、酸性信号绿与织带洗水标构成的深色潮牌机能风。
theme: dark
order: 16
dial:
  density: 7
  variance: 8
  motion: 7
color:
  bg: '#0A0C0B'
  surface: '#131715'
  surface-muted: '#1B211E'
  surface-strong: '#252E29'
  border: '#36423B'
  text: '#EEF4EF'
  text-muted: '#9CA8A0'
  text-faint: '#647068'
  primary: '#5CE635'
  on-primary: '#081405'
  primary-hover: '#7BF257'
  primary-soft: '#132910'
  on-primary-soft: '#9BF781'
  accent-soft: '#262B0E'
  on-accent-soft: '#E6F576'
  success: '#47D674'
  danger: '#F25757'
  danger-soft: '#361313'
  on-danger-soft: '#FFB3B3'
  inverse: '#EEF4EF'
  on-inverse: '#0A0C0B'
  volt: '#D8F53E'
  stealth-weave: 'rgb(238 244 239 / 0.04)'
  signal-glow: 'rgb(92 230 53 / 0.22)'
  chassis-shadow: '#040605'
font:
  display: "'Big Shoulders Display Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Space Grotesk Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'IBM Plex Mono', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 78px, weight: 800, line: 0.96, tracking: '0.02em' }
  h1: { font: display, size: 46px, weight: 800, line: 1.06, tracking: '0.01em' }
  h2: { font: display, size: 30px, weight: 700, line: 1.16, tracking: '0.01em' }
  h3: { font: body, size: 19px, weight: 600, line: 1.3 }
  lede: { font: body, size: 17px, weight: 400, line: 1.6 }
  body: { font: body, size: 15px, weight: 400, line: 1.65 }
  caption: { font: body, size: 13px, weight: 400, line: 1.5 }
  label: { font: label, size: 12px, weight: 700, line: 1.2, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 700, line: 1.2, tracking: '0.18em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 7vw, 5.5rem)
radius:
  sm: 2px
  md: 4px
  lg: 6px
  xl: 8px
  field: 3px
  control: 3px
  card: 4px
border:
  width: 1px
  strong: 2px
shadow:
  card: '0 2px 0 #36423B, 0 14px 32px -18px rgb(0 0 0 / 0.85)'
  float: '0 6px 0 #040605, 0 22px 44px -16px rgb(0 0 0 / 0.92)'
  control: 'inset 0 1px 0 rgb(255 255 255 / 0.16), 0 3px 0 #040605'
  control-hover: 'inset 0 1px 0 rgb(255 255 255 / 0.24), 0 4px 0 #040605'
  control-active: 'inset 0 1px 0 rgb(255 255 255 / 0.12)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 22px
  press: translateY(3px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
effect:
  grain: 0.04
  ripstop: 'repeating-linear-gradient(0deg, rgb(238 244 239 / 0.035) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, rgb(238 244 239 / 0.035) 0 1px, transparent 1px 16px)'
motion:
  fast: 110ms
  base: 210ms
  slow: 360ms
  ease: cubic-bezier(0.2, 0.9, 0.25, 1)
---

# 城市机能 · Urban Techwear

> 用法：front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面九节正文定义深色潮牌机能风的设计规范与使用边界。

## 1. 氛围与气质

Acronym 机能织带、Nike ACG 暗夜野训装备与客制化掌上黑盒合成器的交汇现场：防撕裂尼龙（Ripstop）织纹铺满深炭黑底色，酸性信号绿刺穿暗部作为唯一交互焦点，等宽工业洗水标、序列号条码与卡扣织带贯穿视觉结构。它与浅色纸感、多色撞色的「当代波普」彻底拉开距离——所有装饰都必须看起来能承受户外夜训与街头实穿的物理损耗。

关键词：暗黑炭底、酸性信号绿、防撕裂格纹、机能洗水标、卡扣硬体、街头限量。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 机能吊牌与装备铭牌式排布，把材质克重、防水指数、序列批号紧凑压进 Bento 格栅 |
| 变化 | 8 / 10 | 不对称 7/5 Lookbook 构图、斜向织带标条、异形切角机身卡，拒绝千篇一律的均分卡片 |
| 动效 | 7 / 10 | 卡扣落锁般的干脆位移与信号绿脉冲闪烁，绝无轻飘飘的慢回弹 |

**硬朗机能，而非廉价荧光网游。** 酸性信号绿 `#5CE635` 只落在主按钮、选中状态、关键指示灯与限量编号上；大面积基底坚持炭黑 `#0A0C0B` 与冷军绿深灰 `#131715`、`#1B211E`，保证高强度户外看板般的锐利反差。

## 2. 色彩

整套色板以低明度冷调炭黑绿灰为基底，酸性信号绿担纲唯一交互主轴，伏特黄绿作为副标点缀。

**防撕裂炭黑与军绿灰（中性色阶）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 暗夜炭黑 | `#0A0C0B` | 页面主画布，带微弱冷绿底色，严禁 `#000000` |
| `color.surface` | 尼龙壳体 | `#131715` | 卡片、装备检视台、输入框与表格底面 |
| `color.surface-muted` | 战术暗灰 | `#1B211E` | 表头、悬停态与次级功能舱 |
| `color.surface-strong` | 织带深槽 | `#252E29` | 标签底色、进度条轨道与开关背景槽 |
| `color.border` | 缝线灰绿 | `#36423B` | 1px 结构缝线、面板边线与网格刻度 |
| `color.text` | 漂白标签白 | `#EEF4EF` | 主标题、核心规格与正文，对比度 17.5:1 |
| `color.text-muted` | 迷彩雾灰 | `#9CA8A0` | 洗水标说明、次级导航与规格注释，对比度 8.1:1 |
| `color.text-faint` | 暗刻灰 | `#647068` | 占位符、辅助序号与禁用文本 |

**酸性信号绿与点缀**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 酸性信号绿 | `#5CE635` | 主操作按钮、激活态边线、库存高亮与焦点环 |
| `color.on-primary` | 墨绿黑 | `#081405` | 信号绿底上的高对比深字，对比度 12.1:1 |
| `color.primary-hover` | 信号绿提亮 | `#7BF257` | 主按钮悬停态 |
| `color.primary-soft` | 暗绿底 | `#132910` | 选中芯片与状态提示底色 |
| `color.on-primary-soft` | 荧光嫩绿 | `#9BF781` | 暗绿底上的可读文字 |
| `color.accent-soft` | 伏特暗橄榄 | `#262B0E` | Highlight 标签与限定批号底色 |
| `color.on-accent-soft` | 伏特黄绿 | `#E6F576` | 伏特暗橄榄底上的文字 |

**禁用颜色**：高饱和粉紫渐变、甜腻奶油浅底、纯白卡片、传统商务深蓝。

## 3. 字体排印

采用「超压缩无衬线海报字 + 现代几何无衬线 + 等宽洗水标」三段式体系：

- **展示字 (`font.display`)**：`Big Shoulders Display Variable`（100–900 可变窄黑体）配 `Noto Sans SC Variable`，`display` 与 `h1` 均使用 `800` 重字重、`h2` 使用 `700` 字重，保证英文高压缩海报冲击力与中文标题粗黑层级同步成立（不再出现单字重拉丁字拖累中文变细的问题）。
- **正文字 (`font.body`)**：`Space Grotesk Variable` 配 `Noto Sans SC Variable`，`15px / line 1.65`，兼顾数字机能感与长句清晰度。
- **标尺与洗水标 (`font.label`)**：`IBM Plex Mono`（`700` 字重，`tracking 0.08em–0.18em`），所有编号、材质克重、防水等级与条码均使用等宽大写排版，并启用 `font-variant-numeric: tabular-nums`。
- **禁用字体**：衬线体、手写花体、圆润卡通字体。

## 4. 组件规范

- **按钮 (`Button`)**：微切角矩形（`3px` 圆角），带 `inset 0 1px 0` 顶部反光与 `3px` 硬底影；主按钮信号绿配墨绿黑字，按下沿 Y 轴下沉 `3px`。
- **机能装备卡 (`Card`)**：`1px` 缝线边框 + `4px` 圆角，右上角嵌序列批号与库存指示点，悬停时边框转为信号绿微亮。
- **标签 (`Chip`) & 开关 (`Switch`)**：`Chip` 用于尺码/配色选择与防水等级标牌；`Switch` 改造为工业拨动开关，激活时亮起信号绿。
- **表格 (`Table`) & 进度 (`Progress`)**：表格展示面料实验室参数与批号状态；`Progress` 展示剩余配额与耐磨指数。
- **输入框 (`Field`) & 提示 (`Alert` / `Toast`)**：直切边槽输入框，焦点环使用 `2px` 信号绿外框；抽签结果以高对比 `Alert` 与浮动 `Toast` 反馈。

## 5. Hero 与版式

- **导航栏**：吸顶深炭条，左侧机能黑匣徽标与批号，中间三枚导航锚点，右侧主 CTA 与 `<FullscreenExit />`。
- **Hero 7/5 非对称布局**：左侧超大压扁展示字 `KINETIC LAB // DROP 09` 与配额说明；右侧为可交互 **黑匣装备检视台**——支持在 `信号绿 SIGNAL` / `隐匿碳黑 STEALTH` / `伏特黄绿 VOLT` 三种机能涂装间切换，实时联动纯 CSS 防撕裂机身面板、卡扣织带、条形码与配额进度。
- **纵向节奏**：1. 装备检视 Hero → 2. 限量单品 Bento 矩阵（支持尺码点选与加入抽签清单）→ 3. 机能面料参数矩阵（含极端工况切换开关）→ 4. 限量抽签登记表 → 5. 工业洗水标页脚。

## 6. 响应式

- **1440 / 1280px**：12 栏非对称网格完全展开，装备矩阵 2×2 / 3 列错落排布。
- **768px**：Hero 改为上下堆叠，导航收起文字链接启用 `<Menu>`，保留主按钮与 `<FullscreenExit />`。
- **375px**：单栏流体布局，全宽按钮，`<FullscreenExit />` 仅保留图标（保持 `44×44px` 触控面积），零横向滚动。

## 7. 动效

- **节奏**：干脆利落（`110ms` 快速响应、`210ms` 涂装切换、`cubic-bezier(0.2, 0.9, 0.25, 1)`）。
- **常驻微循环**：检视台状态灯呈 `2.4s` 呼吸闪烁，表示系统实时锁定配额；无耗能大面积阴影动画。
- **无障碍**：所有动画在 `prefers-reduced-motion: reduce` 下归零。

## 8. 插画与材质

- **纯 CSS 防撕裂格纹与机能硬件渲染**：以 16px 十字交叉线（`effect.ripstop`）模拟防撕裂尼龙面料，以 `repeating-linear-gradient` 生成真实感工业条形码与卡扣织带，以多层渐变打造金属阳极壳体与信号灯组。
- **禁用**：手绘涂鸦插画、低龄贴纸风 emoji、廉价模糊彩虹光晕。

## 9. 反模式

- 禁止使用浅奶白/米黄底色配红粉黄蓝撞色（那是 `dopamine-pop` 的领域）。
- 禁止在黑底上滥用模糊霓虹灯箱阴影。
- 禁止使用无意义的占位品牌名或虚构虚假好评。
