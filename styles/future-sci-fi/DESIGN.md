---
name: 未来科幻
en: Future Sci-Fi
summary: 舷窗外是缓慢旋转的星环。冷静、精确，像一台刚完成自检的舱内终端。
order: 17
dial:
  density: 6
  variance: 5
  motion: 6
color:
  bg: '#060A12'
  surface: '#0C1320'
  surface-muted: '#111A2B'
  surface-strong: '#18243A'
  border: '#26354F'
  line: 'rgb(230 238 251 / 0.06)'
  text: '#E6EEFB'
  text-muted: '#9DB0CF'
  text-faint: '#5A6D8E'
  primary: '#3FE0E8'
  on-primary: '#041318'
  primary-hover: '#7DF0F4'
  primary-soft: '#0E2A36'
  on-primary-soft: '#8DF3F6'
  accent-soft: '#33220A'
  on-accent-soft: '#FFC978'
  amber: '#FFB454'
  on-amber: '#1A1204'
  success: '#4BE39A'
  danger: '#FF6B81'
  danger-soft: '#3A0F1A'
  on-danger-soft: '#FFB6C1'
  inverse: '#E6EEFB'
  on-inverse: '#060A12'
font:
  display: "'Oxanium Variable', 'Noto Sans SC Variable', 'PingFang SC', 'Microsoft YaHei', sans-serif"
  body: "'Space Grotesk Variable', 'PingFang SC', 'Noto Sans SC Variable', 'Microsoft YaHei', sans-serif"
  label: "'JetBrains Mono Variable', 'PingFang SC', 'Noto Sans SC Variable', 'Microsoft YaHei', monospace"
type:
  display: { font: display, size: 52px, weight: 700, line: 60px, tracking: '0.01em' }
  h1: { font: display, size: 36px, weight: 700, line: 44px, tracking: '0.01em' }
  h2: { font: display, size: 26px, weight: 600, line: 34px, tracking: '0.01em' }
  h3: { font: display, size: 19px, weight: 600, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 13px, weight: 500, line: 18px, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 600, line: 16px, tracking: '0.18em' }
  readout: { font: label, size: 22px, weight: 500, line: 28px, tracking: '0.02em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 8vw, 6.5rem)
radius:
  sm: 2px
  md: 4px
  lg: 6px
  field: 2px
  control: 2px
  card: 4px
border:
  width: 1px
shadow:
  card: '0 18px 40px -28px rgb(0 0 0 / 0.9)'
  float: '0 0 0 1px rgb(63 224 232 / 0.28), 0 24px 48px -24px rgb(0 0 0 / 0.9)'
  control: '0 0 0 1px rgb(63 224 232 / 0.14)'
  control-hover: '0 0 0 1px rgb(125 240 244 / 0.55), 0 0 22px -6px rgb(63 224 232 / 0.45)'
  control-active: '0 0 0 1px rgb(63 224 232 / 0.7), 0 0 26px -4px rgb(63 224 232 / 0.55)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
effect:
  grain: 0.05
  grid: 'linear-gradient(rgb(230 238 251 / 0.05) 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, rgb(230 238 251 / 0.05) 1px, transparent 1px) 0 0 / 48px 100%'
  glow: 'radial-gradient(70% 46% at 50% 0%, rgb(63 224 232 / 0.13), transparent 72%)'
motion:
  fast: 120ms
  base: 200ms
  slow: 320ms
  ease: cubic-bezier(0.16, 1, 0.3, 1)
---

# 未来科幻 · Future Sci-Fi

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

舷窗外是缓慢旋转的星环，舱内只有仪表的微光。这套风格是一台**刚完成自检的舱内终端**：深空色的舱壁、发丝一样细的结构线、等宽字排出来的读数。它不炫技，不闪烁，不喊口号——它只负责把状态说清楚。

关键词：深空、舱内终端、遥测、冷静、精确、克制。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 6 / 10 | 信息按仪表盘的方式排布：读数、标签、刻度线。密，但每一条线都有用途，不堆装饰 |
| 变化 | 5 / 10 | 结构规整，靠轨道图与角标破一破对称。不做大幅错落，不做斜切 |
| 动效 | 6 / 10 | 精确、有余韵。入场快而干净，常驻微循环只有轨道流动与信标呼吸两三种 |

**亮，但只在必要处发光。** 发光（`shadow.control-*` 里的青色辉光）只给三样东西：主操作、焦点环、当前选中的状态。其余一切靠 1px 发丝线（`color.border`）和明度差区分。把辉光铺满全站，这套风格立刻退化成霓虹灯牌。

**材质隐喻：舱壁 + 发丝线 + 读数。** 底色是近黑的深空蓝（`#060A12`），不是纯黑；面板比底色亮一档，靠 1px 描边而不是投影分层；信息的主角是等宽数字。角标（corner bracket）是这套风格的签名：重要面板的左上、右下各一段 2px 青色折线，像取景框。

**不是赛博朋克。** 没有紫粉霓虹渐变、没有故障错位、没有扫描线铺满全屏、没有全息少女。它更像《2001》的仪表板与今天的空间站地面站：干净、可信、有点冷。

**语气。** 短句、报数、说明文：「轨道高度 408 KM，周期 92.7 分钟。」产品设定里的数字（轨道高度、舱内体积、发射窗口）可以写，那是设定不是吹嘘；不要编「99.99% 可靠」这类成绩单。不用感叹号，不用「赋能」「无缝」「重塑」「引领未来」。

## 2. 色彩

整套色板是「深空蓝黑 + 等离子青 + 琥珀告警」。中性色全部偏冷蓝，交互色只有一个青色，琥珀只做点缀与提醒。

**深空与舱壁（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 深空 | `#060A12` | 页面画布。近黑的深空蓝，不用纯黑 `#000000` |
| `color.surface` | 舱壁 | `#0C1320` | 卡片、输入框、表格、导航面板 |
| `color.surface-muted` | 暗舱 | `#111A2B` | 表头、悬停态、次级面板 |
| `color.surface-strong` | 仪器槽 | `#18243A` | 填充型控件底、开关轨道、进度轨道、骨架屏底 |
| `color.border` | 发丝线 | `#26354F` | 1px 结构线：分割线、描边、网格。对深空只有 1.7:1，只许当线，不许当文字 |
| `color.line` | 网格线 | `rgb(230 238 251 / 0.06)` | 大面积背景网格、刻度线。比发丝线更淡，铺满也不抢戏 |
| `color.text-faint` | 远星 | `#5A6D8E` | 占位符、禁用文字、装饰性编号。对深空 3.8:1，不许承载需要读清的信息 |
| `color.text-muted` | 星光灰 | `#9DB0CF` | 次级文字、说明、标签 |
| `color.text` | 冷白 | `#E6EEFB` | 主文字。全系统最亮的颜色，不用纯白 `#FFFFFF` |

**交互色：等离子青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 等离子青 | `#3FE0E8` | 主按钮、链接、选中态、焦点环、角标、进度填充 |
| `color.on-primary` | 墨蓝 | `#041318` | 青色上的文字与图标（主按钮键面文字，对青色 11.7:1） |
| `color.primary-hover` | 提亮青 | `#7DF0F4` | 主按钮悬停、链接悬停 |
| `color.primary-soft` | 青色暗舱 | `#0E2A36` | 青色系的浅容器：选中行、info 提示条、行动号召底 |
| `color.on-primary-soft` | 浅青 | `#8DF3F6` | 青色暗舱上的文字 |

**点缀色：琥珀，只做提醒不做交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.amber` | 琥珀 | `#FFB454` | 轨道上的信标、告警点、角标里的小方块。面积不超过指甲盖 |
| `color.on-amber` | 深褐 | `#1A1204` | 琥珀色块上的文字（10.5:1） |
| `color.accent-soft` | 琥珀暗舱 | `#33220A` | 高亮标签、提醒容器底 |
| `color.on-accent-soft` | 浅琥珀 | `#FFC978` | 琥珀暗舱上的文字 |

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 链路绿 | `#4BE39A` | 链路正常、任务成功 |
| `color.danger` | 告警红 | `#FF6B81` | 错误文字、危险操作（对深空 7.2:1，可直接当文字色） |
| `color.danger-soft` | 红色暗舱 | `#3A0F1A` | 错误容器底 |
| `color.on-danger-soft` | 浅红 | `#FFB6C1` | 红色暗舱上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 冷白 | `#E6EEFB` | 浅色面板：Toast、极少量需要跳出深色的徽标。整页最多一处 |
| `color.on-inverse` | 深空 | `#060A12` | 冷白面板上的文字 |

**阴影与辉光。** 深色界面上投影几乎看不见，所以阴影只做两件事：给浮层一点厚度（`shadow.card`、`shadow.float`，大半径、极低透明度、负扩散），以及给按钮一圈能量环（`shadow.control` 常态极淡，悬停 `shadow.control-hover` 提亮并带辉光，按下 `shadow.control-active` 最亮）。辉光的颜色永远是 `color.primary` 的透明版本，不引入第二种发光色。

**禁用的颜色**：纯黑 `#000000` 与纯白 `#FFFFFF`；紫、蓝紫、粉的霓虹色；任何饱和度高的暖色做主交互色（琥珀不算，它不交互）；在青色上叠第二种发光色；把 `color.border` 或 `color.text-faint` 当文字色用。

## 3. 字体排印

一台终端上有三种字：型号名、说明文、读数。

- **标题：`font.display`**。Oxanium 负责拉丁与数字（方肩、几何、字腔开阔，天生仪表脸），中文落到思源黑体（Noto Sans SC Variable）的 700。层级靠字号拉：display 52px、H1 36px、H2 26px、H3 19px。标题一到两行，短句收尾用句号。拉丁标题可以全大写并加 0.04–0.08em 字距，中文标题不要加字距。
- **正文：`font.body`**。Space Grotesk 400，强调 500–600，导语 400。行高 1.6，一行最多 65 字符。次级文字用星光灰。
- **标签与读数：`font.label`**。JetBrains Mono，全站的「丝印字」：按钮标签、眉标、编号、单位、表格表头、遥测读数。配 `text-transform: uppercase` 与 0.08em 字距（`control.label-transform` 已让按钮拉丁字自动大写；中文不受影响，落到苹方）。更小的眉标用 `type.label-caps`（11px / 0.18em），大号读数用 `type.readout`（22px）。
- **数字一律开 `font-variant-numeric: tabular-nums`**（读数、表格、进度、倒计时）。数字是这套风格的主角，但只用产品设定里的真实数字。
- **单位**：读数与单位之间空一格，单位用 `type.label-caps` 大写（`408 KM`、`92.7 MIN`）。中文单位（米、天、次）直接跟在数字后，不加空格。
- **禁用**：衬线体；圆润可爱的字体（Baloo、Fredoka、Quicksand、圆体）；手写体；压缩海报体（Anton、Bebas Neue）——它们属于街头与电影，不属于舱内；渐变文字、描边发光文字、故障错位文字。

## 4. 组件规范

- **按钮**：终端按键。高 48px（小号 44px），左右内边距 22px，标签 JetBrains Mono 自动大写，圆角 2px。常态一圈极淡的能量环，悬停提亮并带辉光，按下 `translateY(1px)`、辉光最亮。
  - 主按钮：等离子青键面 + 墨蓝文字。一个视图只有一个。
  - 次按钮：舱壁底 + 1px 发丝线描边，悬停底色升到 `surface-muted`。
  - 柔和按钮：`primary-soft` 底 + 浅青文字。文字按钮：星光灰，悬停转冷白。
  - 反色按钮（`inverse`）留给需要跳出深色的唯一位置，不做常规操作。
- **卡片**：舱壁底，4px 圆角，1px 发丝线描边，内边距 24–32px。悬停描边转青（`color.primary` 的 45% 透明度）并上浮 2px。**重要面板加角标**：左上、右下各一段 2px 青色折线（14×14px），位置压在描边上。
- **输入框**：舱壁底，1px 发丝线描边，2px 圆角，高 48px。标签在上方（`type.label`，星光灰），辅助与错误在下方（`type.caption`）。焦点环 2px 等离子青。
- **标签**：2px 圆角（跟随 `radius.control`）。默认仪器槽底冷白字；选中青色暗舱底浅青字；高亮琥珀暗舱底浅琥珀字。标签里的编号用等宽字。
- **导航**：左边一枚轨道字标（青色圆环 + 琥珀信标点）加品牌名，中间等宽大写链接，右边小号青色按钮。底部一条 1px 发丝线；吸顶时底色保持不透明深空。
- **加载**：骨架屏，形状与布局一致，仪器槽与青色暗舱之间的扫光（底座 shimmer 自动生效）。不用转圈。
- **空状态**：发丝线虚线框 + 一句陈述（「过去 24 小时没有告警。」）+ 一个次按钮。不要插画。
- **错误与提示**：错误用红色暗舱 + 浅红文字；info 用青色暗舱 + 浅青文字；提示条前置 8px 圆点。Toast 用冷白底深空字（`inverse`/`on-inverse`），带 1px 青色外环。
- **表格**：表头暗舱底 + JetBrains Mono；行间 1px 发丝线；数字列 `tabular-nums`。整表包在带角标的面板里，窄屏允许在面板内横向滚动。
- **进度**：6px 仪器槽轨道，等离子青填充；`tone="accent"` 用浅琥珀，`tone="neutral"` 用星光灰。读数写在轨道上方一行（标签左、数值右）。
- **开关**：轨道用仪器槽，选中转等离子青，滑块方角（跟随 `radius.control`）。
- **分割线**：一律 1px 发丝线；需要强调的分界用青色 45% 透明度的一条，不用粗线。

## 5. Hero 与版式

Hero 是舷窗：左边一段说明，右边一张轨道图。

- **左文右图**：文字列（5/12）挨着轨道图面板（7/12），垂直居中。文字永远落在干净的深空上，不压网格与插画。
- **轨道图面板**：舱壁底 + 1px 发丝线 + 角标 + `effect.grid` 网格（向下渐隐）。图里是行星弧、虚线轨道、舱段立绘与两三条引线标注；常驻微循环只有虚线流动与信标呼吸。
- **标题**：display 字体，一到两行，短句收尾用句号（「把实验室搬到 408 公里之上。」）。字号 clamp 到 40–58px。
- **规格 Chips**：标题下方一排 Chip（408 KM 轨道 / 92.7 分钟一圈 / 6 个实验机位），第一枚用青色选中态。
- **行动对**：一个青色主按钮 + 一个次按钮，并排；不许第三个。
- **全高 Hero**：`min-height: calc(100dvh - 72px)`（导航高度），垂直居中。

版式规则：

- **12 栏 CSS Grid，错落不均分。** 卡片用不等宽跨度（如 7+5 一行、第二行 5+7），或加 margin-top 制造阶梯。禁止三个等宽卡片并排。不用 `calc(33% - 1rem)` 这类 flexbox 百分比算术。
- **版心**最大 1200px 居中；左右内边距手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距 `space.section`；区块之间一条 1px 发丝线。
- **眉标**：等宽大写小字（`type.label-caps`），前面一段 24px 的青色细线；关键区块的眉标可以把细线换成琥珀小方块。
- **编号与代号**：区块与卡片带代号（`CORE-01`、`AIRLOCK-02`），页脚放一行 `SHUOWANG-1 · LEO 408 KM · 51.6°` 这类遥测小字。禁止「标签 // 年份」格式。
- **网格子项一律 `min-width: 0`**；全高区块用 `min-height: 100dvh`，不用 `100vh`。
- **圆角语言**：按钮与输入框 2px，卡片 4px，面板 6px。没有大圆角；正圆只出现在头像、轨道与开关滑块以外的仪表圆点。

## 6. 响应式

硬性要求：375px、768px、1440px 三个宽度都成立，任何宽度不出横向滚动。

- **900px 以下**：Hero、遥测面板、页脚等多栏塌成单栏，轨道图排到文字下方；导航链接收进带文字的 Menu；卡片全部通栏，阶梯 margin 清零。
- **600px 以下**：区块间距缩到 `clamp(3rem, 10vw, 4rem)`；Hero 与行动区的按钮通栏；卡片内边距降一档；表格允许在面板内横向滚动（页面本身不滚）。
- **字号缩放**：Hero 标题 `clamp(2.4rem, 5vw, 3.6rem)`，区块标题 `clamp(1.75rem, 3vw, 2.4rem)`；正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px（`control.height-sm` 已是 44px）。
- **SVG**：`max-width: 100%`、`height: auto`；引线标注的字号在窄屏随 viewBox 等比缩小，可接受，不必换布局。

## 7. 动效

手感：精确、干脆、有一点余韵。缓动 `cubic-bezier(0.16, 1, 0.3, 1)`（快出慢收），时长 120–320ms。不用弹跳过冲——舱内设备没有弹簧。

- **按键**：按下 `translateY(1px)`，能量环同时最亮。悬停只提亮描边与辉光，不做位移。
- **轨道流动**：轨道虚线的 `stroke-dashoffset` 匀速流动，周期 18 秒；信标点每 3 秒呼吸一次（`scale` + `opacity`）；舱段舱门的青色核心每 4 秒呼吸一次。轨道图不动结构，只动这三处。
- **卡片**：悬停上浮 2px、描边转青；入场级联一次，间隔 60ms，向上 12px 淡入，滚动不重播。
- **Toast**：从底部滑入 8px + 淡入，200ms。
- **性能**：只动 `transform`、`opacity` 与轨道虚线的 `stroke-dashoffset`；网格与辉光放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关停；页面自己的常驻微循环再显式写一条 `animation: none`。

## 8. 插画与图像

- **风格**：发丝线技术图。1–1.5px 描边、深色填充、大量留白；一个形状只用一种描边色。发光只出现在一两个点上（信标、舱门核心），用不透明度而不是滤镜模糊。
- **题材**：行星弧、轨道、舱段立绘（圆柱舱体 + 太阳翼 + 对接口）、刻度与引线标注。不画人物，不画飞船大战，不画任何现有 IP 的飞船造型。
- **装框方式**：插画放在带角标的舱壁面板里，四周留出 24–32px 呼吸位；引线标注用 1px 青色细线 + 等宽小字，文字落在面板内的干净区域。
- **图标**：1.5px 描边、方角、单色（星光灰或冷白），20–24px；激活态用等离子青。任何地方不用 emoji。
- **SVG 允许写死的色值**（全部属于本风格色板，SVG 内渐变/组 id 一律以 `future-sci-fi-` 开头）：深空 `#060A12`、舱壁 `#0C1320`、暗舱 `#111A2B`、仪器槽 `#18243A`、发丝线 `#26354F`、冷白 `#E6EEFB`、星光灰 `#9DB0CF`、等离子青 `#3FE0E8`、青色暗舱 `#0E2A36`、浅青 `#8DF3F6`、琥珀 `#FFB454`。
- **不用外链图片**（picsum / unsplash 都不用）；头像用色块 + 单字。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用紫粉霓虹渐变、全屏扫描线、故障错位、全息投影；不引入第二种发光色。
- 不把辉光铺满全站：只有主操作、焦点环、选中态能发光。
- 不用纯黑 `#000000`、纯白 `#FFFFFF`；不用 `color.border`、`color.text-faint` 承载需要读清的文字。
- 不用大圆角（超过 8px 就是错的）；不用弥散彩色投影；不用玻璃拟态与背景模糊。
- 不用衬线体、圆润体、手写体、压缩海报体；不用渐变文字与描边发光文字。
- 不要三个等宽卡片并排；不要居中 Hero；不要便当盒磁贴。
- 不编造性能与销量数据（「99.99% 可靠」「销量破万」）；产品设定数字（轨道高度、舱内体积、发射窗口、价格）是唯一允许的数字。
- 不用套话（「赋能」「无缝」「重塑」「引领未来」）；不用「张三 / Acme / Nexus」占位名；不用感叹号。
- 不重叠元素；文字不压网格与插画；z-index 只给导航、菜单、Toast。
- 不用光秃秃的汉堡图标（Menu 要带「菜单」文字）；不用 `h-screen`（用 `min-height: 100dvh`）。
- 同一屏琥珀不超过两处；琥珀永远不做按钮底色。
