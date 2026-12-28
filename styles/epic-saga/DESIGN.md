---
name: 黑曜史诗
en: Obsidian Epic
summary: 黑曜铁石穹下的熔金日蚀、战旗绯红与巨型镌刻衬线构成电影级宏大史诗。
theme: dark
order: 6
dial:
  density: 4
  variance: 5
  motion: 6
color:
  bg: '#090A0F'
  surface: '#12141D'
  surface-muted: '#1A1D29'
  surface-strong: '#242838'
  border: '#383E54'
  text: '#F3EFE8'
  text-muted: '#A9AEBF'
  text-faint: '#6B7187'
  primary: '#F0B44C'
  on-primary: '#140E04'
  primary-hover: '#F7C86F'
  primary-soft: '#2E220D'
  on-primary-soft: '#FAD896'
  accent-soft: '#3B1319'
  on-accent-soft: '#F7B0BA'
  success: '#6EB88A'
  danger: '#E55A5E'
  danger-soft: '#3D1318'
  on-danger-soft: '#FAB5B8'
  inverse: '#F3EFE8'
  on-inverse: '#090A0F'
  banner-crimson: '#A8262E'
  forge-gold: '#FFCA63'
  citadel-glow: 'rgb(240 180 76 / 0.24)'
  abyss-shadow: '#040508'
font:
  display: "'Cinzel Decorative', 'Cinzel Variable', 'Noto Serif SC Variable', serif"
  body: "'EB Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Cinzel Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 74px, weight: 700, line: 1.04, tracking: 0.08em }
  h1: { font: display, size: 44px, weight: 700, line: 1.14, tracking: 0.06em }
  h2: { font: label, size: 30px, weight: 700, line: 1.24, tracking: 0.05em }
  h3: { font: label, size: 20px, weight: 700, line: 1.35, tracking: 0.04em }
  lede: { font: body, size: 19px, weight: 400, line: 1.72 }
  body: { font: body, size: 16px, weight: 400, line: 1.8 }
  caption: { font: body, size: 14px, weight: 400, line: 1.65 }
  label: { font: label, size: 12px, weight: 600, line: 1.2, tracking: 0.16em }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.2, tracking: 0.22em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(5rem, 11vw, 8.5rem)
radius:
  sm: 1px
  md: 2px
  lg: 3px
  xl: 4px
  field: 2px
  control: 1px
  card: 2px
border:
  width: 1px
shadow:
  card: '0 22px 52px -18px rgb(4 5 8 / 0.92), inset 0 1px 0 rgb(240 180 76 / 0.14)'
  float: '0 32px 84px -20px rgb(4 5 8 / 0.96), 0 0 40px -12px rgb(240 180 76 / 0.18)'
  control: 'inset 0 1px 0 rgb(255 224 160 / 0.28), 0 4px 16px rgb(4 5 8 / 0.7)'
  control-hover: 'inset 0 1px 0 rgb(255 224 160 / 0.45), 0 8px 28px rgb(240 180 76 / 0.24)'
  control-active: 'inset 0 2px 5px rgb(4 5 8 / 0.75)'
control:
  height: 52px
  height-sm: 44px
  padding-x: 28px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.05
  horizon: 'radial-gradient(65% 55% at 50% 42%, rgb(240 180 76 / 0.22), rgb(168 38 46 / 0.12) 48%, transparent 78%)'
motion:
  fast: 180ms
  base: 420ms
  slow: 920ms
  ease: cubic-bezier(0.28, 0, 0.12, 1)
---

# 黑曜史诗 · Obsidian Epic

> 用法：front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面说明电影级宏大史诗美学的苍穹构图、色板与礼制排印规范。

## 1. 氛围与气质

《指环王》黑门前对峙、《沙丘》巨石柱殿堂与《艾尔登法环》黄金树陨落之前的苍穹时刻。它不再是一座狭小的室内碑铭陈列柜，而是一幅**纵深千里的史诗巨幕**：冷峻玄铁山脊与堡垒剪影伏在底层，天地中央悬着一轮灼烧的熔金日蚀光柱，火星余烬缓缓升空，猩红战旗在石柱间展开。

关键词：黑曜玄铁、熔金日蚀、战旗绯红、巨型雕刻衬线、中轴仪仗、千军纵深。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 宽阔的电影银幕视野。每屏立一座巨构舞台，用空间尺度制造史诗压迫感 |
| 变化 | 5 / 10 | 仪式性中轴对称首屏 + 黄金比例纪元疆域沙盘，肃穆中透出战火张力 |
| 动效 | 6 / 10 | 余烬缓缓升腾、日蚀晕轮呼吸、纪元星图切换如巨石机关转动 |

**宏大来自光柱尺度与铁金对冲。** 底色采用冷黑曜玄铁灰 `#090A0F`（与暖褐色 `oil-painting` 严格区隔），将熔金 `#F0B44C` 留作日蚀天光与帝国印玺，战旗绯红 `#A8262E` 仅作徽章与危险警示。

## 2. 色彩

**玄铁苍穹（中性色阶）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 黑曜玄铁 | `#090A0F` | 苍穹夜幕底色，冷调深铁灰，禁用纯黑 `#000000` |
| `color.surface` | 锻铁石台 | `#12141D` | 疆域沙盘、英雄碑牌、输入框与表格底色 |
| `color.surface-muted` | 堡垒暗影 | `#1A1D29` | 表头、悬停态与次级殿堂面 |
| `color.surface-strong` | 铁甲灰 | `#242838` | 标签底槽、进度条背景轨道 |
| `color.border` | 钢铸边线 | `#383E54` | 双层发丝线、矛尖菱形边框 |
| `color.text` | 象牙圣白 | `#F3EFE8` | 主标题、史诗诗行与核心正文，对比度 16.9:1 |
| `color.text-muted` | 银甲灰 | `#A9AEBF` | 编年注记、战史年表与次级说明，对比度 8.1:1 |
| `color.text-faint` | 远山烟灰 | `#6B7187` | 占位符与弱化纪年 |

**熔金日蚀与战旗绯红**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 熔金日蚀 | `#F0B44C` | 主 CTA 按钮、日蚀核心、活跃纪元标线与焦点环 |
| `color.on-primary` | 玄铁黑 | `#140E04` | 熔金底上的高对比深字，对比度 9.5:1 |
| `color.primary-hover` | 炽金光 | `#F7C86F` | 主按钮悬停亮化 |
| `color.primary-soft` | 暗金余晖 | `#2E220D` | 选中芯片与高亮提示条 |
| `color.on-primary-soft` | 浅金帛 | `#FAD896` | 暗金余晖底上的文字 |
| `color.accent-soft` | 战旗深绯 | `#3B1319` | Highlight 标签、战功徽记与皇室印信底色 |
| `color.on-accent-soft` | 绯红浅帛 | `#F7B0BA` | 战旗深绯底上的可读文字 |

## 3. 字体排印

- **展示字 (`font.display`)**：`Cinzel Decorative`（带古老刻纹衬线尾钩）配 `Cinzel Variable` 与 `Noto Serif SC Variable`。`74px` Display 采用大字距（`0.08em`）形成凯旋门铭文般的纵横张力。
- **正文字 (`font.body`)**：`EB Garamond Variable` 配 `Noto Serif SC Variable`，`16px / line 1.8`，承接史诗长段序言与英雄列传。
- **标签与纪年 (`font.label`)**：`Cinzel Variable`，全大写配合 `0.16em–0.22em` 字距。
- **禁用字体**：圆体、街头压缩黑体、机械等宽码表字。

## 4. 组件规范

- **按钮 (`Button`)**：1px 锐利直角（`1px` 圆角），顶部镶嵌高光金丝线，主按钮以熔金渐变承托玄铁深字。
- **碑铭石台 (`Card`)**：带 `inset 0 1px 0` 金色天光顶线与深渊投影；关键英雄卡四角嵌 45° 矛尖菱形角饰。
- **纪元标签页 (`Tabs`) & 战役进度 (`Progress`)**：以 `Tabs` 在三大纪元之间切换，联动改变天光色调、战旗号令与疆域收复进度条。
- **编年矩阵 (`Table`) & 立誓表单 (`Field` / `Check` / `Toast`)**：典藏级战役时间表与观影/首映立誓入卷表单。

## 5. Hero 与版式

- **导航栏**：中轴仪式感布局——左侧帝国双刃徽标，中间三枚史诗章节链接，右侧首映号召与 `<FullscreenExit />`。
- **Hero 全宽银幕构图**：背景以多层纯 CSS `clip-path` 铸造玄铁群峰与堡垒剪影，中央立起熔金日蚀双环与垂直天光柱，叠加缓缓上浮的纯 CSS 火星微粒；前置巨型居中标题与双号召按钮，一眼确立电影巨制气场。
- **纵向节奏**：1. 苍穹日蚀巨幕 Hero → 2. 三大纪元疆域沙盘（交互切换纪元氛围）→ 3. 英雄谱与圣物长廊 → 4. 王国战史编年表 → 5. 首映观礼立誓单 → 6. 铭文页脚。

## 6. 响应式

- **1440 / 1280px**：全宽银幕视效完全铺开，沙盘双栏与英雄三联卡气势完整。
- **768px**：沙盘与英雄三联转为单栏或双栏，导航收起文字链接启用 `<Menu>`，保留 `<FullscreenExit />`。
- **375px**：巨型标题按 `clamp()` 平滑收缩至 `38px`，按钮全宽堆叠，零横向溢出。

## 7. 动效

- **缓动**：庄严慢加速 `cubic-bezier(0.28, 0, 0.12, 1)`，切换纪元耗时 `420ms–920ms`。
- **常驻微循环**：日蚀晕轮轻呼吸（`8s`）与三组火星微粒竖向升腾（`7s–11s`）。
- **无障碍**：`prefers-reduced-motion: reduce` 下停止一切颗粒与光环动画。

## 8. 插画与材质

- **纯 CSS 电影级造景**：用多段 `clip-path: polygon(...)` 叠加出远山与堡垒剪影，用多重同心 `radial-gradient` 与 `conic-gradient` 构筑熔金日蚀光柱；不使用廉价线条图标充当画面主角。

## 9. 反模式

- 禁止把史诗做成枯燥的白底或纯平面小表格。
- 禁止使用赛博青紫霓虹或街头荧光绿。
- 禁止出现任何简笔画宝剑或卡通皇冠图标。
