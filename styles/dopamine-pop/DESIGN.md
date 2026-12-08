---
name: 热烈多巴胺
en: Dopamine Pop
summary: 高饱和撞色、锐利墨线描边与实体偏移影，像一张会互动的当代平面海报。
theme: light
order: 5
dial:
  density: 7
  variance: 8
  motion: 7
color:
  bg: '#FAF9F4'
  surface: '#FFFFFF'
  surface-muted: '#F2EFE6'
  surface-strong: '#E6E1D3'
  text: '#18141E'
  text-muted: '#544D60'
  text-faint: '#847D92'
  border: '#18141E'
  primary: '#D6155F'
  on-primary: '#FFFFFF'
  primary-hover: '#EE2571'
  primary-soft: '#FFE0EC'
  on-primary-soft: '#780A34'
  accent-soft: '#F7EB52'
  on-accent-soft: '#2A2400'
  success: '#1D8A4E'
  danger: '#C92E1C'
  danger-soft: '#FFE0DA'
  on-danger-soft: '#6E1409'
  inverse: '#18141E'
  on-inverse: '#FAF9F4'
  cobalt: '#1E4BFF'
  on-cobalt: '#FFFFFF'
  lime: '#B8F53D'
  on-lime: '#1B2C00'
  tangerine: '#FF6B2B'
  on-tangerine: '#FFFFFF'
font:
  display: "'Syne Variable', 'Bricolage Grotesque Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'IBM Plex Mono', 'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 70px, weight: 800, line: 0.98, tracking: '-0.03em' }
  h1: { font: display, size: 42px, weight: 800, line: 1.12, tracking: '-0.025em' }
  h2: { font: display, size: 28px, weight: 700, line: 1.2, tracking: '-0.02em' }
  h3: { font: display, size: 20px, weight: 700, line: 1.3 }
  lede: { font: body, size: 18px, weight: 500, line: 1.6 }
  body: { font: body, size: 16px, weight: 400, line: 1.65 }
  caption: { font: body, size: 14px, weight: 500, line: 1.5 }
  label: { font: label, size: 13px, weight: 700, line: 1.2, tracking: 0.04em }
  label-caps: { font: label, size: 11px, weight: 700, line: 1.2, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 8vw, 5.5rem)
radius:
  sm: 10px
  md: 14px
  lg: 20px
  xl: 24px
  field: 12px
  control: 999px
  card: 20px
border:
  width: 2px
shadow:
  card: '5px 5px 0 #18141E'
  float: '8px 8px 0 #18141E'
  control: '3px 3px 0 #18141E'
  control-hover: '5px 5px 0 #18141E'
  control-active: 'none'
control:
  height: 52px
  height-sm: 44px
  padding-x: 24px
  press: translate(2px, 2px)
  focus-width: 3px
  focus-offset: 3px
motion:
  fast: 140ms
  base: 220ms
  slow: 380ms
  ease: cubic-bezier(0.34, 1.56, 0.64, 1)
---

# 热烈多巴胺 · Dopamine Pop

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明这套当代平面波普系统为什么成立、该怎么落地。

## 1. 氛围与气质

当代平面设计双年展与城市声音艺术节的视觉现场——Studio Dumbar 的张力排版遇上 Figma Config 的高饱和色块纪律。干净的画廊奶白画布托起电光洋红、钴蓝、酸柠绿与柠檬波普黄，每一张卡片、每一枚药丸按钮都由 2px 锐利暗墨描边与硬朗实体偏移影锁定边界。它热闹但不幼稚，高饱和但不糊成一团。

关键词：当代波普、画廊奶白、电光撞色、锐利墨线、实色硬影、高张力排印。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 节奏紧实、信息模块各占明确版位；用网格切分和高反差色块建立秩序，不靠堆砌填满 |
| 变化 | 8 / 10 | 非对称海报分栏、大小错落的 Bento 排期卡、打孔票根与斜切跑马灯打破三等分平均律 |
| 动效 | 7 / 10 | 过冲回弹的弹性曲线配合按压位移，组件像实体丝网印卡片与物理按键一样干脆落位 |

**热烈，但极度利落。** 告别甜腻卡通和浑浊奶油底色：页面底色收束为冷静微暖的画廊奶白 `#FAF9F4`，用接近黑色的深紫墨 `#18141E`（非纯黑）勾出 2px 结构框线，让高饱和专色在清晰的结构栅格内彼此冲撞。

**材质隐喻：丝网印刷海报与打孔入场票根。** 色彩只平涂、不混浊渐变；阴影只有实色偏移，没有毛玻璃或模糊投影；票根接缝处采用半圆缺口与 2px 虚线撕口，装饰元素严格限定为精密几何棋盘格、条形码、等宽编码与同心圆印章。

## 2. 色彩

画廊奶白做冷静纸底，深紫墨做结构骨架，电光洋红担纲主交互，钴蓝、酸柠绿、柠檬黄与亮橘在海报与票根中分庭抗礼。

**画布与墨色结构**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 画廊奶白 | `#FAF9F4` | 页面主画布，低饱和微暖纸底，让电光色块边缘极度干净 |
| `color.surface` | 纯白 | `#FFFFFF` | 卡片、输入框、导航药丸与票根内页 |
| `color.surface-muted` | 浅亚麻 | `#F2EFE6` | 悬停底、表头、次级功能区槽位 |
| `color.surface-strong` | 暖纸灰 | `#E6E1D3` | 默认标签底、开关轨道、进度条空槽 |
| `color.border` | 暗墨 | `#18141E` | 全系统 2px 结构描边，赋予卡片与按钮印刷级锐度 |
| `color.text` | 暗墨 | `#18141E` | 主标题、正文与界面主文字，对比度 17.2:1，严禁使用 `#000000` |
| `color.text-muted` | 烟紫灰 | `#544D60` | 次级说明、时间地点与辅助文案，对画布 7.6:1 |
| `color.text-faint` | 浅灰紫 | `#847D92` | 占位符与禁用文字 |

**主交互与高亮**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 电光洋红 | `#D6155F` | 主按钮、选中边框、核心数字与焦点环，对奶白画布 4.8:1 |
| `color.on-primary` | 纯白 | `#FFFFFF` | 洋红按钮上的文字与图标，对比度 5.08:1 |
| `color.primary-hover` | 霓光玫红 | `#EE2571` | 主按钮悬停态提亮 |
| `color.primary-soft` | 浅樱粉 | `#FFE0EC` | 柔和按钮、选中标签、提示底框 |
| `color.on-primary-soft` | 深莓红 | `#780A34` | 浅樱粉上的高可读文字，对比度 9.05:1 |
| `color.accent-soft` | 柠檬波普黄 | `#F7EB52` | 海报高亮带、跑马灯点缀、Highlight 标签与进度条 |
| `color.on-accent-soft` | 深橄榄墨 | `#2A2400` | 柠檬波普黄上的文字，对比度 12.56:1 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 信号绿 | `#1D8A4E` | 正常入场与成功提示圆点 |
| `color.danger` | 朱红 | `#C92E1C` | 表单错误提示与校验警告 |
| `color.danger-soft` | 浅朱红 | `#FFE0DA` | 错误提示容器底 |
| `color.on-danger-soft` | 深砖红 | `#6E1409` | 错误容器上的高可读文字，对比度 9.58:1 |
| `color.inverse` | 暗墨夜 | `#18141E` | 倾斜跑马灯带、Toast 通知与页脚底色 |
| `color.on-inverse` | 画廊奶白 | `#FAF9F4` | 暗墨夜上的文字，对比度 17.2:1 |

**撞色专色组（海报与舞台分区专用）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.cobalt` | 钴蓝 | `#1E4BFF` | 舞台票根、Bento 头图块与棋盘格撞色，文字配 `color.on-cobalt`（5.99:1） |
| `color.on-cobalt` | 纯白 | `#FFFFFF` | 钴蓝底上的反白文字与等宽编码 |
| `color.lime` | 酸柠绿 | `#B8F53D` | 露天市集舞台、波形进度与棋盘格点缀，文字配 `color.on-lime`（11.49:1） |
| `color.on-lime` | 深林墨 | `#1B2C00` | 酸柠绿上的文字 |
| `color.tangerine` | 亮橘 | `#FF6B2B` | 仅作撞色线条、几何切块或配暗墨文字（`color.text` 对亮橘达 6.38:1）；`color.on-tangerine` 为纯白作图标/大号色块备用 |

**色彩纪律**：同一屏内的主舞台色最多与两种撞色专色同台；长正文只落在纯白或画廊奶白底上。阴影全部为实色偏移（`5px 5px 0 #18141E` / `8px 8px 0 #18141E`），严禁模糊阴影与半透明外发光。

## 3. 排版与字阶

建筑感极强的宽展几何显示字体配工业等宽标签，撑起平面海报的现代感。

- **标题：`font.display`**：拉丁字符与大数字使用 `Syne Variable`（辅以 `Bricolage Grotesque Variable`），中文落在 `Noto Sans SC Variable`。`display` 达到 `70px / 800 / line-height: 0.98 / tracking: -0.03em`，大标题紧致有力，中英双语混排时像海报丝网标题一样成块压下。
- **正文：`font.body`**：`Plus Jakarta Sans Variable` 配 `Noto Sans SC Variable`，正文 `16px / 1.65`，导语 `18px / 1.6`，兼顾几何利落感与长阅读清晰度。
- **标签与编码：`font.label`**：`IBM Plex Mono`（500 / 700）负责全部按钮、日期码、票号、声压指数与舞台编号；配合 `font-variant-numeric: tabular-nums` 让时间与编码严丝合缝对齐。`label-caps` 采用 `11px / 700 / tracking: 0.14em` 全大写等宽呈现。

**禁用字体**：`Lilita One`、`ZCOOL KuaiLe`、`Fredoka`、`Inter`、`Roboto` 与廉价圆体；不用字体阴影或外发光。

## 4. 布局与空间

- **版心与栅格**：最大宽度 `1200px` 居中，左右内边距 `clamp(20px, 4.5vw, 64px)`。使用 12 栏 CSS Grid 构建非对称版面（如 Hero `1.05fr 0.95fr`，Bento 排期 `7fr 5fr` / `5fr 7fr` 错落排布）。
- **纵向节奏**：区块间隔采用 `space.section`（`clamp(3.5rem, 8vw, 5.5rem)`），以 8px 为基础步进单位。
- **票根与 Bento 语法**：信息卡片不再三等分并排；核心交互区（Hero 实体票根生成器）占据首屏视觉重心，下部排期采用不等宽 Bento 栅格，并搭配一条 `-1.2deg` 倾斜跑马灯带切断视线惯性。
- **响应式断点**：`900px` 以下双栏与 Bento 网格收束为单栏，导航切换为带明确文字标签的 `Menu` 按钮；`600px` 以下按钮通栏，表单与页脚塌成单列。全宽度范围 `min-width: 0` 防溢出，触控目标不小于 `44px`。

## 5. 组件规范

- **按钮（`Button`）**：全圆角胶囊（`999px`），`2px solid #18141E` 描边，常态带 `3px 3px 0 #18141E` 硬影，悬停上浮并加深阴影至 `5px 5px 0 #18141E`，按下沿对角线位移 `translate(2px, 2px)` 且阴影归零，呈现按实物理按键的手感。最小高度 `52px`（小号 `44px`）。
- **实体票根容器（`Ticket Stub`）**：上方舞台色头块 + 下方白底校验区，接缝处用 `2px dashed` 撕线与两侧半圆挖空缺口（缺口底色严格跟随 `--color-bg`）。
- **输入框与表单（`Field` / `Check` / `Switch`）**：`12px` 圆角、`2px` 暗墨描边；聚焦环采用 `3px` 电光洋红向外偏移 `3px`。错误反馈使用 `Alert`（`danger` 浅朱红底配深砖红文字）。
- **导航（`Nav` / `Menu`）**：吸顶纯白大胶囊，带 `2px` 暗墨描边与 `5px 5px 0` 偏移影；窄屏折叠进 `Menu` 面板，保持 `44px` 以上触控高度。
- **标签与选项卡（`Chip` / `Tabs`）**：舞台筛选按钮与日期选项卡均确保 `≥ 44px` 点击区；选中态直接反转为实色撞色底或电光洋红底线。

## 6. 动效

- **核心曲线**：`cubic-bezier(0.34, 1.56, 0.64, 1)`，带干脆的过冲回弹；快交互 `140ms`，卡片与面板 `220ms`，入场错落 `380ms`。
- **交互反馈**：舞台切换时票根发生轻量弹性重印（`scale` + 位移微弹），并即时联动条形码脉冲宽度、声压进度条与印章编号；跑马灯带匀速线性无限滚动（`28s`），保持平静而持续的节奏感。
- **无障碍与性能**：动效仅作用于 `transform` 与 `opacity`；入场动画统一使用 `animation-fill-mode: backwards`，防止锁定 hover 状态；在 `prefers-reduced-motion` 下由底座自动停用。

## 7. 插画与材质

- **零简笔画铁律**：严禁太阳笑脸、气球、卡通波浪、人物头像等具象简笔画 SVG。
- **几何母题**：
  1. **纯 CSS 棋盘格丝带**：`repeating-conic-gradient` 生成的锐利双色几何格带，边框 `2px solid #18141E`。
  2. **精密几何条形码 SVG**：由不同宽度的竖直矩形条阵列构成，随所选舞台序列号动态切换宽度组合。
  3. **同心几何舞台印章 SVG**：纯几何同心圆与十字准星圆环，用于票根压印回执。
  4. **极简品牌脉冲标志**：24×24 像素以内的四象限脉冲方块阵列。

## 8. 文案语气

像独立音乐节或当代美术馆策展团队发出的现场指令：短促、自信、精确、带一点城市夜间的兴奋感。多用时间、场地、声压格式与具体动作（「19:30 开舱」「压印入场票根」「加入我的排期」），不堆叠感叹号，不用营销空话。

## 9. 禁用模式

- 严禁手绘任何具象简笔画 SVG（笑脸、太阳、气球、波浪、人物、猫、咖啡杯等）。
- 严禁使用 `Lilita One`、`ZCOOL KuaiLe`、`Fredoka`、`Inter`、`Roboto` 字体。
- 严禁使用纯黑 `#000000`、莫兰迪灰、模糊柔影、毛玻璃模糊或紫蓝霓虹渐变。
- 严禁三张等宽同色卡片一字排开，禁止使用假头像证言或伪造「99.99% / 124ms」统计数字。
- 严禁使用 emoji、`LABEL // 2025` 格式、外链图片或 AI 空洞套话（赋能、重塑、无缝、极致体验）。
- 严禁 `100vh`（统一使用 `100dvh`），严禁出现横向滚动条。
