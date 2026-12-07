---
name: 史诗
en: Epic Saga
summary: 幽微穹顶下的青铜碑铭。肃穆、对称、不容置疑。
order: 6
dial:
  density: 5
  variance: 3
  motion: 5
color:
  bg: '#0C0B09'
  surface: '#151310'
  surface-muted: '#1E1B16'
  surface-strong: '#2A251E'
  text: '#EFEAE0'
  text-muted: '#A99F8D'
  text-faint: '#6E6556'
  border: '#3A3226'
  primary: '#D4B26A'
  on-primary: '#14110B'
  primary-hover: '#E2C47F'
  primary-soft: '#2A2315'
  on-primary-soft: '#E8CF96'
  accent-soft: '#2D1917'
  on-accent-soft: '#EABBB4'
  success: '#6CA37A'
  danger: '#D46056'
  danger-soft: '#331614'
  on-danger-soft: '#F2B5AE'
  inverse: '#EFEAE0'
  on-inverse: '#0C0B09'
  bronze-hairline: 'rgb(212 178 106 / 0.28)'
  torch-glow: 'rgb(212 178 106 / 0.16)'
  obsidian-vignette: 'rgb(8 7 5 / 0.72)'
font:
  display: "'Cinzel Variable', 'Noto Serif SC Variable', serif"
  body: "'EB Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Cinzel Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 72px, weight: 700, line: 1.05, tracking: 0.12em }
  h1: { font: display, size: 44px, weight: 700, line: 1.15, tracking: 0.08em }
  h2: { font: display, size: 30px, weight: 700, line: 1.25, tracking: 0.06em }
  h3: { font: display, size: 20px, weight: 700, line: 1.35, tracking: 0.04em }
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
  section: clamp(5rem, 11vw, 9rem)
radius:
  sm: 1px
  md: 2px
  lg: 2px
  xl: 4px
  field: 2px
  control: 1px
  card: 2px
border:
  width: 1px
shadow:
  card: '0 20px 52px -20px rgb(5 4 2 / 0.92)'
  float: '0 32px 80px -24px rgb(5 4 2 / 0.96)'
  control: 'inset 0 1px 0 rgb(212 178 106 / 0.20)'
  control-hover: 'inset 0 1px 0 rgb(212 178 106 / 0.36)'
  control-active: 'inset 0 2px 4px rgb(5 4 2 / 0.65)'
control:
  height: 52px
  height-sm: 44px
  padding-x: 30px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.06
  vignette: 'radial-gradient(115% 88% at 50% 40%, rgb(8 7 5 / 0) 48%, rgb(8 7 5 / 0.78) 100%)'
  torch: 'radial-gradient(closest-side, rgb(212 178 106 / 0.16), rgb(212 178 106 / 0))'
motion:
  fast: 200ms
  base: 420ms
  slow: 900ms
  ease: cubic-bezier(0.32, 0, 0.12, 1)
---

# 史诗 · Epic Saga

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下文说明色彩、排版、布局、材质与交互纪律，确保每一次实现都保有统一的典藏级史诗气质。

## 1. 氛围与气质

这是一座沉入深暗穹顶之下的古典青铜碑铭展厅——既有 A24 暗黑史诗电影的冷峻穹光，也有卢浮宫古代铭文馆的肃穆秩序。玄武岩般的深黑吸纳了一切杂光，唯有高处天窗漏下的一束逆光与碑面上 1px 退火古铜金发丝线，锚定整条中轴线的庄严感。

关键词：穹顶逆光、玄武岩、退火古铜、石膏暖白、精密星盘、碑铭对称。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 疏朗而有仪式感。每一屏只陈列一件主展品或一通碑文，留白是石柱与展柜之间的静默通道 |
| 变化 | 3 / 10 | 严谨的中轴对称构图。居中在这里不是惰性，而是仪式动线与碑铭礼制 |
| 动效 | 5 / 10 | 沉稳、有惯性。如转动青铜浑仪或翻动厚重铜页，绝无轻佻弹跳或霓虹闪光 |

**克制即厚重。** 重量来自极致的字阶反差（72px Display 对 12px 眉标）、极低的明度底色（`#0C0B09`）、精确的 1–2px 切角与双层古铜发丝线框。允许使用的装饰仅限于四种：1px 古铜金发丝线、45° 菱形刻度、罗马数字纪年、以及精密几何星盘刻度。

## 2. 色彩

全部界面沉在低照度暗域中。中性色从玄武岩深黑过渡到陈年石面；交互主色仅保留「退火古铜金」一种；「暗赤绯」仅作史官朱批或背景微光，绝不用于常规交互控件。

**石材与阴影（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 玄武岩深黑 | `#0C0B09` | 全局画布底色，比纯黑更温润沉稳 |
| `color.surface` | 暗碑石面 | `#151310` | 展柜、碑铭牌、输入框与悬浮面板底色 |
| `color.surface-muted` | 廊柱褐黑 | `#1E1B16` | 表头、次级面板与悬停底色 |
| `color.surface-strong` | 锻石深褐 | `#2A251E` | 标签底色、进度条轨道与骨架屏底色 |
| `color.border` | 氧化青铜 | `#3A3226` | 基础结构线、表行分割线与外框 |
| `color.text-faint` | 幽铜灰 | `#6E6556` | 占位符与辅助刻度，禁止用于需要阅读的正文 |
| `color.text-muted` | 古石膏灰 | `#A99F8D` | 史官旁注、说明文字与次级导航 |
| `color.text` | 石膏暖白 | `#EFEAE0` | 主标题、碑文正本与核心阅读文本 |

**退火古铜金（唯一交互主色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 退火古铜金 | `#D4B26A` | 主按钮、星盘指针、选中态边框、罗马数字与焦点环 |
| `color.on-primary` | 碑刻暗墨 | `#14110B` | 主按钮金色底上的反刻文字 |
| `color.primary-hover` | 鎏金微亮 | `#E2C47F` | 主按钮悬停提亮状态 |
| `color.primary-soft` | 暗金铜底 | `#2A2315` | 柔和按钮、选中标签与信息提示底色 |
| `color.on-primary-soft` | 浅金箔 | `#E8CF96` | 暗金铜底上的高对比文字 |

**暗赤绯与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 暗赤绯 | `#2D1917` | 典藏孤本徽记底、史官印笺容器底色 |
| `color.on-accent-soft` | 浅朱砂 | `#EABBB4` | 暗赤绯容器上的文字 |
| `color.success` | 古铜青绿 | `#6CA37A` | 校勘完成与确认状态标识 |
| `color.danger` | 褐朱红 | `#D46056` | 校验错误描边与提示文字 |
| `color.danger-soft` | 深赭红 | `#331614` | 错误警示条底色 |
| `color.on-danger-soft` | 浅赭粉 | `#F2B5AE` | 深赭红容器上的文字 |
| `color.inverse` | 石膏暖白 | `#EFEAE0` | 反色铜牌 Toast 底色 |
| `color.on-inverse` | 玄武岩深黑 | `#0C0B09` | 反色容器上的深色文字 |

**氛围与发光层（自定义色板 token）**

| token | 色值 | 用途 |
| :-- | :-- | :-- |
| `color.bronze-hairline` | `rgb(212 178 106 / 0.28)` | 双层碑铭内框、精密几何星盘刻度与发丝分割线 |
| `color.torch-glow` | `rgb(212 178 106 / 0.16)` | 穹顶天窗逆光与切角碑面的微弱暖金环境光 |
| `color.obsidian-vignette` | `rgb(8 7 5 / 0.72)` | 四周暗角压边，聚拢中央视觉重心 |

## 3. 排版

三种衬线声线协同构筑古典碑铭体统，全部自托管加载：

- **展示与标题（`font.display`）**：`'Cinzel Variable', 'Noto Serif SC Variable', serif`。拉丁文字母采用罗马碑刻比例的 Cinzel（700 字重，字距 0.08–0.12em）；中文则以高对比度宋体（Noto Serif SC 700）承接，刚劲端严，绝不使用毛笔狂草或浮夸花字。
- **碑文与旁注（`font.body`）**：`'EB Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。EB Garamond 含真实斜体（`wght-italic`），专用于拉丁文献校勘词、纪年旁注与拉丁副题；正文 16px 配 1.8 行高，数字一律开启 `font-variant-numeric: tabular-nums`。
- **眉标与控件（`font.label`）**：Cinzel 600 全大写配宽字距（`label` 12px / 0.16em，`label-caps` 11px / 0.22em），建立如同展柜铜牌的秩序感。

## 4. 布局与空间

- **对称仪式感顶栏**：左右各放置 2 个导航锚点，居中托起「归墟 · GUIXU」双语碑铭徽标。900px 以下平稳收拢为带文字的 `Menu` 按钮。
- **全宽剧场穹顶逆光 Hero**：`min-height: 100dvh`，由纯 CSS 垂直穹顶天光、双层 1px 古铜金发丝碑框、精密几何星盘日晷与纪念碑大字构成中轴秩序。
- **单轴推进与展柜陈列**：版心最大宽度 1200px，左右留白 `clamp(20px, 4vw, 64px)`；区块垂直间距使用 `space.section`（`clamp(5rem, 11vw, 9rem)`），确保每通碑铭周围留足呼吸空间。
- **响应式防线**：375px / 768px / 1280px / 1440px 下均零横向滚动；所有网格子项设 `min-width: 0`，长数字与西文启用 `overflow-wrap: anywhere`；所有可交互元素触控高度 ≥ 44px。

## 5. 组件

- **按钮（`Button`）**：锐利 1px 圆角，主按钮高 52px，顶部保留 1px 淡金包边内影（`shadow.control`），悬停提亮至 `primary-hover`，按下微缩 `scale(0.98)`。
- **纪年卷轴切换器**：三枚等权碑铭卷轴按钮（`min-height: 48px`），选中态呈现 `primary-soft` 底色与 `primary` 1px 描边及菱形指示符，点击实时联动中央碑文正本、纪年跨度、史官旁注、星盘倾角及进度条。
- **石碑卡片与展柜（`Card` / `Table` / `Tabs`）**：采用 2px 圆角与内缩 6px 的双层 `bronze-hairline` 框线；`Tabs` 切换典藏形制，`Table` 右对齐数值列并启用等宽数字。
- **切角预约碑（`Field` / `Check` / `Button`）**：以 16px（窄屏 12px）八角切角形成实体石碑廓形，内嵌 1px 古铜金发丝框与微弱暖金聚光。

## 6. 动效

一切动效均模拟重金属仪器与石门运转的物理阻尼：
- 时长阶梯为 `200ms`（交互反馈）/ `420ms`（状态切换）/ `900ms`（碑文入场与星盘偏转），缓动统一为 `cubic-bezier(0.32, 0, 0.12, 1)`。
- 星盘倾角切换时，仅对内环刻度与菱形指针施加 `transform: rotate(...)` 过渡；穹顶呼吸光仅作极微幅 `opacity` 变化。
- 严格遵守 `prefers-reduced-motion` 底座降级机制，只动 `transform` 与 `opacity`，不做任何弹跳或布局重排动画。

## 7. 插画与材质

- **禁止任何具象或卡通简笔画 SVG**（无山峦、飞鸟、人物、太阳、火焰或门楼剪影）。
- **纯 CSS 光影材质**：穹顶垂直逆光柱（`linear-gradient` + `radial-gradient`）、暗角渐晕（`effect.vignette`）以及底座 6% 细微石质噪点（`effect.grain`）共同营造深邃展厅空间。
- **精密几何矢量**：仅允许用于核心的「星盘日晷仪」与 16px UI 指示图标。星盘由同心圆度盘、360° 精密分度线、子午线与 45° 菱形指针组成，描边随 `--color-bronze-hairline` 与 `--color-primary` 渲染，不添加任何多余装饰。

## 8. 文案语气

庄重、简练、如博物馆典藏图录与金石题跋：
- 标题与碑文多用四字或短句断句，信息密度高而克制，不使用感叹号与网络流行语。
- 西文副题与馆藏编号采用真实拉丁语/学术体例（如 `CHRONICLE · STELE I`、`INCLINATION 23° 26′`），不使用虚假百分比或营销口号。

## 9. 禁用模式

- 严禁使用任何 emoji、外链图片或 `#000000` / `#FFFFFF` 纯极端色值。
- 严禁使用手写体、毛笔体或 `Inter` 等无衬线字体作为风格主体。
- 严禁出现页游式高饱和土豪金渐变、廉价霓虹外发光、假玩家评分或虚构用户头像证言。
- 严禁套用 SaaS 多栏特性卡或圆角药丸标签；圆角严格控制在 1–4px 以内。
- 严禁出现 `LABEL // YEAR` 格式或任何 AI 套话（赋能、无缝、重塑、极致体验）。
