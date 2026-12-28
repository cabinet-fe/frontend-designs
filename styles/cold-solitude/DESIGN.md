---
name: 清水展馆
en: Concrete Gallery
summary: 冬雾降临海岸美术馆，混凝土墙面只余光缝、细线与静默回声。
theme: light
order: 4
dial:
  density: 2
  variance: 7
  motion: 2
color:
  bg: '#F2F4F5'
  surface: '#F9FAFA'
  surface-muted: '#E7ECEE'
  surface-strong: '#DCE3E6'
  border: '#CFD8DC'
  text: '#1B2328'
  text-muted: '#52626B'
  text-faint: '#84949D'
  primary: '#2D5266'
  on-primary: '#F9FAFA'
  primary-hover: '#38657D'
  primary-soft: '#DFE7EB'
  on-primary-soft: '#1F3B4A'
  accent-soft: '#DFE7EB'
  on-accent-soft: '#264252'
  success: '#3D6659'
  danger: '#8C3B3E'
  danger-soft: '#F0DFDF'
  on-danger-soft: '#5E2225'
  inverse: '#1B2328'
  on-inverse: '#F2F4F5'
  void-deep: '#11181C'
  concrete-shadow: '#2A3942'
  twilight-slate: '#1E3342'
  mist-beam: '#EDF1F3'
font:
  display: "'Cormorant Garamond Variable', 'Noto Serif SC Variable', serif"
  body: "'Manrope Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Geist Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 68px, weight: 300, line: 1.05, tracking: -0.02em }
  h1: { font: display, size: 44px, weight: 300, line: 1.15, tracking: -0.015em }
  h2: { font: display, size: 28px, weight: 400, line: 1.28, tracking: -0.01em }
  h3: { font: display, size: 19px, weight: 400, line: 1.4 }
  lede: { font: body, size: 17px, weight: 300, line: 1.7 }
  body: { font: body, size: 15px, weight: 400, line: 1.75 }
  caption: { font: body, size: 13px, weight: 400, line: 1.6 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: 0.1em }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.2, tracking: 0.18em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4.5rem, 11vw, 10rem)
radius:
  sm: 0px
  md: 0px
  lg: 2px
  xl: 2px
  field: 0px
  control: 0px
  card: 2px
border:
  width: 1px
shadow:
  card: none
  float: 0 12px 32px -16px rgba(27, 35, 40, 0.10)
control:
  height: 48px
  height-sm: 44px
  padding-x: 24px
  press: scale(0.985)
  focus-width: 1px
  focus-offset: 4px
  label-transform: uppercase
effect:
  fog: radial-gradient(ellipse 66% 52% at 64% 24%, rgba(249, 250, 250, 0.64), transparent 74%)
motion:
  fast: 240ms
  base: 480ms
  slow: 840ms
  ease: cubic-bezier(0.45, 0, 0.25, 1)
---

# 清水展馆 · Concrete Gallery

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下文说明这套北欧独立美术馆图录与建筑光影系统的设计准则。

## 1. 氛围与气质

海岸美术馆的冬季展厅。海雾贴着玻璃幕墙推进，天窗只切开一道窄缝，冷光在清水混凝土墙面上缓慢偏移。四周安静，只听见脚步和空气循环的低频。这套风格并不扮演活泼的商业产品，而是一本建筑摄影单展图录与空间观察索引。

关键词：冬雾、清水混凝土、光缝、发丝细线、超大留白、克制错位。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 2 / 10 | 极度疏朗。大面积冷雾灰白画布本身即空间容器，只用留白与 1px 细线组织阅读秩序 |
| 变化 | 7 / 10 | 建筑感的不对称网格。标题下移、光缝画框偏右悬置、展品索引与预约区错位分布，全部受控于 12 栏网格 |
| 动效 | 2 / 10 | 接近静止。只有光线切换时的缓慢显影与一层几乎不可察觉的雾气位移 |

**材质隐喻：哑光冷灰混凝土与光学磨砂玻璃。** 不采用暖纸纹、不模拟木质肌理、不做玻璃拟态高光。层次靠 1px 雾线、冷灰明度梯度与光缝投影构成，唯一允许的环境渐变是极淡的雾气径向晕染（`effect.fog`）与光学光束梯度。

**语气。** 冷静、精确、不煽情。用建筑图录与策展档案的平实陈述句，避免感叹号与情绪化修辞。

## 2. 色彩

全系统坚持冷调灰阶体系：从冷雾灰白到寒铁深墨均含微量冷蓝倾向；交互色相仅保留深渊海蓝灰一脉；仅在危险提示中启用克制的暗冷红。

**冷雾与混凝土（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 冷雾灰白 | `#F2F4F5` | 画布底色，呈阴天漫射光下的中性冷灰白 |
| `color.surface` | 霜白 | `#F9FAFA` | 卡片、菜单浮层与受光界面表面，避免刺眼纯白 |
| `color.surface-muted` | 浅雾灰 | `#E7ECEE` | 悬停底色、静音区块凹槽、展品微缩底面 |
| `color.surface-strong` | 冷水泥 | `#DCE3E6` | 禁用态容器、骨架占位、标签底色与建筑灰面 |
| `color.border` | 雾线 | `#CFD8DC` | 1px 发丝分割线、断线、输入框底线与图录框线 |
| `color.text-faint` | 灰蓝 | `#84949D` | 占位符、禁用文案、角落坐标刻度。禁止用于正文阅读 |
| `color.text-muted` | 青灰 | `#52626B` | 次级说明、策展批注、导航链接与展签标签（对画布对比度 5.74:1） |
| `color.text` | 寒铁深墨 | `#1B2328` | 主标题、正文与图录主索引（对画布对比度 14.45:1） |

**唯一交互色相：深渊海蓝灰**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 深渊海蓝灰 | `#2D5266` | 主操作按钮、激活态指示、焦点外框、进度条填充（对画布 7.58:1） |
| `color.on-primary` | 霜白 | `#F9FAFA` | 深渊海蓝灰底上的反白文字（对比度 8.00:1） |
| `color.primary-hover` | 浅渊海蓝 | `#38657D` | 悬停时略微提升亮度层次，克制不张扬 |
| `color.primary-soft` | 冰雾蓝灰 | `#DFE7EB` | 选中态胶囊、信息提示条底色 |
| `color.on-primary-soft` | 墨蓝灰 | `#1F3B4A` | 冰雾蓝灰上的高对比度文字（对比度 9.41:1） |

**环境底色与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 冰雾灰青 | `#DFE7EB` | 环境微弱强调底色、进度条配对底面 |
| `color.on-accent-soft` | 寒青 | `#264252` | 冰雾灰青上的文字与图标（对比度 8.45:1） |
| `color.success` | 冷苔绿 | `#3D6659` | 预约成功与通过状态微标 |
| `color.danger` | 寒赭红 | `#8C3B3E` | 校验错误提示文字与边框 |
| `color.danger-soft` | 冻粉灰 | `#F0DFDF` | 错误提示容器底色 |
| `color.on-danger-soft` | 深冻红 | `#5E2225` | 冻粉灰容器上的高对比文字（对比度 9.43:1） |
| `color.inverse` | 寒铁深墨 | `#1B2328` | 底部确认 Toast 与深色反显块 |
| `color.on-inverse` | 冷雾灰白 | `#F2F4F5` | 深墨底上的反显文字（对比度 14.45:1） |

**建筑光学专色（供纯 CSS 光缝构图与阴影层次消费）**

- `color.void-deep` (`#11181C`)、`color.concrete-shadow` (`#2A3942`)、`color.twilight-slate` (`#1E3342`)、`color.mist-beam` (`#EDF1F3`)：全部声明在色板中并映射为 CSS 变量，禁止在样式表中散落硬编码色值。

## 3. 排版

采用「纪念碑式极细衬线 + 精密冷调无衬线 + 建筑刻度等宽字体」的三重声线：

- **展示与标题 `font.display`**：`'Cormorant Garamond Variable', 'Noto Serif SC Variable', serif`。依靠 300/400 的极细字重与大尺度对比建立剧场级张力，拒绝粗体堆砌。
  - `display`: `68px` / 字重 `300` / 行高 `1.05` / 字距 `-0.02em`（Hero 主展题，窄屏通过 `clamp()` 平滑收缩）
  - `h1`: `44px` / 字重 `300` / 行高 `1.15` / 字距 `-0.015em`
  - `h2`: `28px` / 字重 `400` / 行高 `1.28` / 字距 `-0.01em`
  - `h3`: `19px` / 字重 `400` / 行高 `1.4`
- **正文与导语 `font.body`**：`'Manrope Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。导语 `17px / 300 / 1.7`；正文 `15px / 400 / 1.75`；注脚 `13px / 400 / 1.6`。正文栏宽控制在 `28em`–`34em`，保持优雅呼吸。
- **标号与技术刻度 `font.label`**：`'Geist Mono Variable', 'Noto Sans SC Variable', monospace`。`label` 为 `12px / 500 / 1.2 / 0.1em`；`label-caps` 为 `11px / 500 / 1.2 / 0.18em`。展品编号、光影时刻读数、坐标经纬、表格数字全部开启 `font-variant-numeric: tabular-nums`。

## 4. 布局与空间

- **12 栏非对称建筑网格**：桌面端使用 `repeat(12, minmax(0, 1fr))` 与 `clamp(20px, 5vw, 72px)` 侧边留白，版心上限 `1160px`。
- **节奏与留白**：区块纵向间距消费 `--space-section`（`clamp(4.5rem, 11vw, 10rem)`）。用留白与 `1px` 发丝断线分割内容，而非层层嵌套的填充卡片。
- **断裂线（Broken Hairline）**：宽度受限（约 55%–60%）的 1px 雾线，在近末端处留出一小段缺口，体现静谧未完的建筑结构感。
- **全高度区块**：使用 `min-height: 100dvh` 替代 `100vh`，避免移动端地址栏跳动。

## 5. 组件

- **方角克制**：控件与输入框圆角 `0px`，卡片圆角 `2px`，边框统一 `1px solid var(--color-border)`。
- **卡片无投影**：`shadow.card` 为 `none`，仅在悬浮菜单或浮层提示中保留极轻弥散阴影 `shadow.float`。
- **按钮**：常规高 `48px`、小号 `44px`，左右内边距 `24px`。焦点态使用 `1px` 深渊海蓝灰外框与 `4px` 外偏移，形成冷静精确的框选感。
- **输入框**：在本风格成品页面中，输入框采用透明底与仅底部 `1px` 细线设计（信纸/展签填写线），激活时底线切换为 `color.primary`。
- **发丝索引表与表格**：去掉厚重灰底表头，以 `1px` 上下边线与等宽数字分隔信息，支持行内展开策展批注与材质明细。
- **触控底线**：所有按钮、导航链接、筛选标签、时刻切换钮与复选框均保证不低于 `44px` 的点击热区。

## 6. 动效

房间里几乎静止，唯有光影在时刻更迭时缓缓推移。

- **缓动曲线**：`cubic-bezier(0.45, 0, 0.25, 1)`，配合 `fast: 240ms`、`base: 480ms`、`slow: 840ms`。零回弹、零弹簧、零缩放弹跳。
- **时刻光影过渡**：切换清晨、阴昼、蓝调时刻时，纯 CSS 建筑光缝的角度、光束透明度、灰阶墙面明度与雾层浓度在 `840ms` 内同步渐进演变。
- **微弱雾气漂移**：仅在 Hero 光学画框内保留一层 `pointer-events: none` 的慢速雾气渐变呼吸动画（28s 循环），遵守 `prefers-reduced-motion` 自动静止规则。

## 7. 插画与材质

- **绝对禁止简笔画与具象卡通 SVG**：不使用手绘线条家具、器物、人物或风景简笔画。
- **纯 CSS 建筑光学构图**：主视觉「雾面建筑光缝」完全由多层 CSS 线性/径向渐变、几何裁切面、1px 坐标标尺、十字准星与光束投影组成，随交互实时改变光学参数。
- **展品研究切片**：每件展品展开后呈现专属的纯 CSS 空间灰阶研究面（如双柱隙光、北向高窗阶梯、海平雾带渐变、声学腔体切面），与文字参数构成严谨的展览图录。
- **图标节制**：仅在折叠菜单等必需界面处使用 `16px` 单色 `1.5px` 线性 UI 指示箭头，全站禁用 emoji 与外部图库图片。

## 8. 文案语气

- 使用专业、内敛、具有建筑与摄影策展质感的中文与英文副标。
- 展品参数使用真实感材质描述（如：`Baryta 银盐手工放大`、`现浇清水混凝土试件`、`432Hz 低频声场驻波`）与严谨尺寸单位（`cm`、`mm`、`K`、`lx`）。
- 提示与错误反馈直接陈述事实，不堆砌客套或感叹号（例如：`"请填写姓名，以便核对入场名录。"`）。

## 9. 禁用模式

- 禁止使用任何暖黄、奶油、橙棕等暖色调与高饱和霓虹色。
- 禁止使用 `> 2px` 圆角（胶囊、药丸按钮、圆形徽章均禁用）。
- 禁止使用纯黑 `#000000` 或大面积刺眼纯白 `#FFFFFF`。
- 禁止使用粗体（`>= 600`）标题、文字发光、渐变字或廉价霓虹投影。
- 禁止使用常规 SaaS 三栏卡片堆叠、假数据看板、`LABEL // YEAR` 标签格式或占位名称。
- 禁止在 375px / 768px / 1280px / 1440px 任何视口产生横向滚动。
