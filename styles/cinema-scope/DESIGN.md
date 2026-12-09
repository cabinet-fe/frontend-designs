---
name: 宽幕夜映
en: Cinema Scope
summary: 放映厅深黑为幕、钨丝炽橙与变形镜冰青分光，高对比银幕衬线与 2.39:1 宽幅画框构成的当代影院美学。
theme: dark
order: 12
dial:
  density: 4
  variance: 7
  motion: 5
color:
  bg: '#090B0E'
  void: '#050608'
  surface: '#11151B'
  surface-muted: '#181E26'
  surface-strong: '#232B36'
  border: '#28323F'
  border-subtle: '#1C242E'
  text: '#F3EFE8'
  text-muted: '#A0AAB8'
  text-faint: '#687382'
  primary: '#F26B3A'
  on-primary: '#0E0705'
  primary-hover: '#FF8254'
  primary-soft: '#2E1710'
  on-primary-soft: '#FFC2AA'
  accent-soft: '#0F3D47'
  on-accent-soft: '#7EE8EF'
  beam-warm: 'rgb(242 107 58 / 0.28)'
  beam-warm-core: 'rgb(255 154 102 / 0.44)'
  beam-cool: 'rgb(126 232 239 / 0.22)'
  beam-cool-deep: 'rgb(15 61 71 / 0.64)'
  success: '#4CC99E'
  danger: '#E85D5D'
  danger-soft: '#311417'
  on-danger-soft: '#FFB5B5'
  inverse: '#F3EFE8'
  on-inverse: '#090B0E'
font:
  display: "'Bodoni Moda Variable', 'Noto Serif SC Variable', serif"
  body: "'Jost Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Azeret Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 76px, weight: 500, line: 1.02, tracking: -0.02em }
  h1: { font: display, size: 48px, weight: 500, line: 1.08, tracking: -0.015em }
  h2: { font: display, size: 32px, weight: 500, line: 1.18, tracking: -0.01em }
  h3: { font: display, size: 22px, weight: 500, line: 1.3 }
  lede: { font: body, size: 18px, weight: 400, line: 1.66 }
  body: { font: body, size: 16px, weight: 400, line: 1.72 }
  caption: { font: body, size: 14px, weight: 400, line: 1.56 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: 0.1em }
  micro: { font: label, size: 11px, weight: 500, line: 1.2, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 56px
  section: clamp(4.5rem, 9vw, 7rem)
radius:
  sm: 2px
  md: 2px
  lg: 4px
  field: 2px
  control: 2px
  card: 2px
border:
  width: 1px
shadow:
  card: '0 22px 54px -26px rgba(3, 5, 8, 0.9)'
  float: '0 32px 80px -24px rgba(3, 5, 8, 0.96)'
control:
  height: 46px
  height-sm: 38px
  padding-x: 24px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: '0.045'
  vignette: '0.52'
motion:
  fast: 180ms
  base: 360ms
  slow: 720ms
  ease: cubic-bezier(0.22, 1, 0.36, 1)
---

# 宽幕夜映 · Cinema Scope

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明这套当代 70mm 影院与宽银幕界面的建立方式。

## 1. 氛围与气质

开场前三十秒的艺术影院放映厅。场灯渐熄，四周沉入极净的深黑绒幕，而非浑浊发绿的暗青底；唯有银幕与光学片门处，钨丝灯的炽橙光柱与变形镜头折射出的冰青寒影彼此分离。整套界面以画册级的排版留白、高对比电影海报衬线、1px 暗钢细线与极克制的光影分层构筑空间，像一场值得盛装赴约的午夜首映，而不是堆满开关与仪表的后期工作站。

关键词：深黑绒幕、钨丝炽橙、变形镜冰青、高对比银幕衬线、2.39:1 宽银幕、建筑感细线、电影片门秩序。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 留白慷慨，给深黑暗场与宽银幕光影足够呼吸，不堆叠控制台小部件 |
| 变化 | 7 / 10 | 5/7 非对称首屏分栏、2.39:1 银幕展映区、排片表与策展手记错落对照 |
| 动效 | 5 / 10 | 放映机光圈渐显、缓慢微幅光束漂移与平稳切帧，沉稳克制、绝不弹跳 |

**中性深黑底，让冷暖双色真正发光。** 画布采用极低明度的放映厅深黑 `#090B0E`，表面阶梯（`#11151B` → `#181E26` → `#232B36`）保持克制的冷炭中性，绝不把整页染成浑浊青灰；因此当钨丝炽橙（`#F26B3A`）与变形镜深青（`#0F3D47` / `#7EE8EF`）落入画面时，视觉焦点一眼成立。

**材质隐喻：70mm 银幕、暗红幕布余温与光学片门。** 极细微的 35mm 银盐颗粒（`effect.grain: 0.045`）与轻度暗角（`effect.vignette: 0.52`）托起质感，避免脏旧噪点；主文字取带一丝放映光暖意的银幕白 `#F3EFE8`，在暗底上柔和而不刺眼。

## 2. 色彩

极净的暗室中性色托底；钨丝炽橙承担唯一主行动与暖光焦点；变形镜冰青承担冷色光学点缀与拷贝规格标识。

**放映厅中性与表面**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 放映厅深黑 | `#090B0E` | 主画布底色，中性深邃，不偏泥青 |
| `color.void` | 片门遮幅黑 | `#050608` | 2.39:1 遮幅条、极暗投影基底（非纯黑 `#000000`） |
| `color.surface` | 黑绒幕面 | `#11151B` | 卡片、订座面板、输入框底色 |
| `color.surface-muted` | 暗幕台阶 | `#181E26` | 表头、悬停态、图标胶囊底槽 |
| `color.surface-strong` | 银灰冷钢 | `#232B36` | 默认标签、进度条轨道、禁用态衬底 |
| `color.border` | 细框刻线 | `#28323F` | 1px 卡片边框、输入框边线、票根裁切线 |
| `color.border-subtle` | 暗分割线 | `#1C242E` | 区块通栏细线与排片表行隔 |
| `color.text` | 银幕暖白 | `#F3EFE8` | 主标题、核心正文、银幕亮字（对 bg 17.19:1） |
| `color.text-muted` | 胶片冷银 | `#A0AAB8` | 次级说明、排片元数据、导航链接（对 bg 8.38:1） |
| `color.text-faint` | 暗场注脚 | `#687382` | 占位符、页脚版权、弱化时间码 |

**唯一主交互色：钨丝炽橙**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 钨丝炽橙 | `#F26B3A` | 主按钮、开关激活、焦点环、焦点数字（对 bg 6.51:1） |
| `color.on-primary` | 焦炭黑 | `#0E0705` | 主按钮高对比文字（对 primary 6.60:1） |
| `color.primary-hover` | 亮钨橙 | `#FF8254` | 主按钮悬停态 |
| `color.primary-soft` | 暗火余烬 | `#2E1710` | 柔和按钮、选中标签、信息提示底色 |
| `color.on-primary-soft` | 暖映珊瑚 | `#FFC2AA` | 暗火余烬容器上的高可读文字（10.87:1） |

**冷色光学点缀：变形镜冰青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 深镜青 | `#0F3D47` | 拷贝制式胶囊底色、冷光色卡主面 |
| `color.on-accent-soft` | 光学冰青 | `#7EE8EF` | 深镜青上的高对比文字（8.25:1）、次级进度条与片门角标 |
| `color.beam-warm` | 钨丝光幕 | `rgb(242 107 58 / 0.28)` | 银幕光学场景里的暖色光柱叠层 |
| `color.beam-cool` | 冰青折光 | `rgb(126 232 239 / 0.22)` | 变形镜头冷色光学折射与边缘辉光 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 翡翠放映绿 | `#4CC99E` | 余席充足与放映就绪指示 |
| `color.danger` | 暗房警示红 | `#E85D5D` | 表单校验错误、红线警示 |
| `color.danger-soft` | 暗赤底 | `#311417` | 错误提示条背景 |
| `color.on-danger-soft` | 浅赤粉 | `#FFB5B5` | 错误提示条文字（10.08:1） |
| `color.inverse` | 银幕暖白 | `#F3EFE8` | 反色按钮与亮面 Toast 提示 |
| `color.on-inverse` | 放映厅深黑 | `#090B0E` | 反色容器文字（17.19:1） |

**禁用色**：纯黑 `#000000`、纯白 `#FFFFFF`、浑浊蓝绿整页底色、蓝紫霓虹渐变、荧光糖果色。

## 3. 排版与字阶

以电影节海报与 70mm 胶片片门为蓝本，三套字体拉开优雅的粗细与性格落差：

- **`font.display`**：`'Bodoni Moda Variable', 'Noto Serif SC Variable', serif`。高对比现代衬线，竖笔挺拔、横笔如刃，斜体专用于英文副片名与策展引语；中文搭配思源宋体中等字重，自带国际影展海报的剧场气度。`type.display` 为 `76px / 1.02 / -0.02em`，`type.h1` 为 `48px / 1.08`，`type.h2` 为 `32px / 1.18`。
- **`font.body`**：`'Jost Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。Futura 血统的几何无衬线，干净克制，配合 `16px / 1.72` 行高与 `60ch` 左右行宽，在深黑背景下久读不累。
- **`font.label`**：`'Azeret Mono Variable', 'Noto Sans SC Variable', monospace`。精确的等宽字体，负责胶片片门规格、放映时刻、座区编号与按钮文字（配合 `uppercase` 与 `tabular-nums`）。`type.label` 为 `12px / 1.2 / 0.1em`，`type.micro` 为 `11px / 1.2 / 0.16em`。

## 4. 布局与空间

- **非对称电影海报分栏**：首屏采用 5/7 非对称网格，左侧纯净暗底承载主标题、导语与行动按钮，右侧独立展示 2.39:1 光学银幕画框，文字与光影图像互不重叠、空间清晰分离。
- **细线代替套娃卡片**：能用 `1px solid var(--color-border-subtle)` 通栏细线与大留白建立层级的地方，就不用外框卡片；卡片只用于独立交互容器（订座表单、电子票根）和样板格。
- **利落片门圆角**：全系统采用克制的 `2px` 锐角（`sm / md / field / control / card` 均为 `2px`，弹层 `lg: 4px`），像精密裁切的胶片片门与纸质影票，绝不用松散大圆角或药丸胶囊。
- **响应式断点**：`<= 960px` 顶部导航折叠进 `<Menu />`，所有双栏（5/7、7/5）收束为单栏并保证图像位于清晰视野；`<= 640px` 缩减段落垂直留白、排片表支持容器内横向滚动，全视口零横向溢出且触控目标 `>= 44px`。

## 5. 组件规范

- **按钮 (`Button`)**：高 `46px`（小号 `38px`），`2px` 锐角，等宽大写字标，按下微沉 `1px`（`translateY(1px)`）。同一视觉区域只出现一个钨丝炽橙 `primary` 按钮，其余用 `secondary` 细线框或 `ghost`。
- **标签页 (`Tabs`) & 标签 (`Chip`)**：`Tabs` 以 `2px` 钨丝炽橙下划线标示当前片目；`Chip` 为 `2px` 方角，`highlight` 态呈现深镜青底配光学冰青字，专用于 `70MM 5-PERF`、`2.39:1 SCOPE` 等制式标注。
- **表格 (`Table`)**：用于放映排期表，表头铺 `surface-muted` 配大写等宽标签，行间仅留 `1px` 细线，数字对齐 `tabular-nums`。
- **输入 (`Field`)、复选 (`Check`)、开关 (`Switch`)**：标签置于输入框上方，聚焦呈现 `2px` 钨丝炽橙外轮廓；开关轨道与滑块保持 `2px` 利落方角，呼应电影片门语汇。
- **卡片 (`Card`) & 票根**：暗绒面 `surface` 配 `1px` 细边线与深沉暗场影（`shadow.card`），票根以虚线裁切线与左右半圆缺口营造实体收藏感。

## 6. 动效

- **光圈渐显入场**：首屏文字随 `motion.slow`（720ms，`cubic-bezier(0.22, 1, 0.36, 1)`）分阶微幅上浮 10px 显现，仅播放一次，绝不弹跳。
- **光学光场微呼吸**：银幕内的暖橙光柱与冰青折光以 12 秒缓慢周期做极低幅度 `opacity` 与 `transform` 呼吸，模拟放映机光束穿行空气的微妙流动。
- **切帧与遮幅响应**：切换片目或开关「2.39:1 遮幅」「安全框线」时，按 `motion.base`（360ms）平稳过渡，严格只动 `transform` 与 `opacity`。
- **降级处理**：遵循 `prefers-reduced-motion: reduce`，所有动画与过渡瞬间完成。

## 7. 插画与材质

- **零简笔画与零外链图**：严禁手写 SVG 绘出建筑、人物、船只等具象插画，也不依赖外部图床。
- **建筑感光学场合成**：银幕与片目预览全部由多层 CSS 径向与线性渐变构筑——钨丝垂直光缝、变形镜头水平折光、深镜青环境暗部与片门压暗角，以真实影院光学语言传递氛围，避免廉价霓虹发光条。
- **精密几何矢量限定**：SVG 仅用于 16px 导航箭头与电子票根的几何条形码。

## 8. 文案语气

沉静、笃定、具策展人眼光，像独立艺术影院场刊与胶片放映说明书。

- 使用准确放映与胶片词汇：`70MM 5-PERF`、`2.39:1 ANAMORPHIC`、`KODAK VISION3 500T`、`DOLBY ATMOS`、`SALLE 07`。
- 禁止感叹号、禁止推销词（「颠覆」「极致体验」「沉浸式赋能」）、禁止 `LABEL // 2026` 模板拼接、禁止「向下滑动探索」等填充提示。

## 9. 禁用模式

- 禁止 emoji、外链图片、`#000000`、`#FFFFFF`、`Inter` 与通用默认衬线（Times New Roman / Georgia）。
- 禁止把整个页面底色铺成浑浊暗青色或堆砌仪表盘开关墙。
- 禁止大圆角胶囊按钮、霓虹外发光阴影、三列等宽营销卡片墙。
- 禁止通用占位人名（张三、Acme、Nexus）或凭空捏造的 SaaS 指标数字。
