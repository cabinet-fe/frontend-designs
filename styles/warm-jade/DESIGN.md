---
name: 青瓷古玉
en: Celadon Jade
summary: 一块握久了的玉。不凉，不亮，光被吃进去再温和透出来。
theme: light
order: 15
dial:
  density: 3
  variance: 4
  motion: 3
color:
  bg: '#F0F3EC'
  surface: '#F8FAF5'
  surface-muted: '#E6ECE0'
  surface-strong: '#D9E2D2'
  text: '#1E2C24'
  text-muted: '#4E6156'
  text-faint: '#7E9185'
  border: '#C5D2BE'
  primary: '#256146'
  on-primary: '#F8FAF5'
  primary-hover: '#2E7555'
  primary-soft: '#DCEBE2'
  on-primary-soft: '#17402E'
  accent-soft: '#EFE4CA'
  on-accent-soft: '#5E471C'
  success: '#2E6B4F'
  danger: '#A63B32'
  danger-soft: '#F5DDD9'
  on-danger-soft: '#691E18'
  inverse: '#1E2C24'
  on-inverse: '#F0F3EC'
  jade-mutton: '#EAECE3'
  jade-spinach: '#3B6E54'
  jade-caramel: '#B57B45'
  jade-ink: '#45514B'
  jade-gold: '#C49A45'
font:
  display: "'Cormorant Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Lora Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Newsreader Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 60px, weight: 500, line: 1.15, tracking: 0.02em }
  h1: { font: display, size: 40px, weight: 500, line: 1.22 }
  h2: { font: display, size: 28px, weight: 500, line: 1.3 }
  h3: { font: display, size: 20px, weight: 500, line: 1.4 }
  lede: { font: body, size: 18px, weight: 400, line: 1.72 }
  body: { font: body, size: 16px, weight: 400, line: 1.8 }
  caption: { font: body, size: 14px, weight: 400, line: 1.65 }
  label: { font: label, size: 13px, weight: 600, line: 1.25, tracking: 0.04em }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.25, tracking: 0.16em }
  quote: { font: body, size: 20px, weight: 400, line: 1.75 }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4.5rem, 10vw, 8rem)
radius:
  sm: 10px
  md: 16px
  lg: 20px
  xl: 26px
  field: 14px
  control: 999px
  card: 20px
border:
  width: 1px
shadow:
  card: '0 12px 34px -18px rgb(30 44 36 / 0.14), 0 1px 2px rgb(30 44 36 / 0.05)'
  float: '0 28px 58px -22px rgb(30 44 36 / 0.22), 0 4px 12px -4px rgb(30 44 36 / 0.08)'
  ring: 'inset 0 1px 0 rgb(248 250 245 / 0.92), inset 0 -1px 0 rgb(197 210 190 / 0.45), inset 0 0 0 1px rgb(217 226 210 / 0.55)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 26px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
effect:
  grain: 0.025
  sheen: 'linear-gradient(155deg, rgb(248 250 245 / 0) 32%, rgb(248 250 245 / 0.22) 48%, rgb(248 250 245 / 0) 64%)'
motion:
  fast: 180ms
  base: 380ms
  slow: 680ms
  ease: cubic-bezier(0.22, 0.61, 0.36, 1)
---

# 青瓷古玉 · Celadon Jade

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下文规则与 token 共同定义「不亮、不凉、光被吃进去再温和透出来」的东方器物志体系。

## 1. 氛围与气质

一块握在手心许多年的老玉，配一盏宋代官窑粉青瓷。新抛的石头刺眼、冰冷；养熟的玉恰恰相反——光落在上面不弹回来，而是先吃进半寸，在内部棉絮和结构里缓缓散开，再从边缘温温地透出一线暖意。这套风格服务的不是快销科技产品，而是一座**宋瓷与和田玉器物馆**：疏朗、沉静、有手泽感。

关键词：温润、内透、油脂光、青白、留白、慢。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 器物图录式的展陈留白。每屏只讲一个主物或一道工序，不堆砌指标卡片 |
| 变化 | 4 / 10 | 沉稳的东方非对称。左静右物、长卷交错，但轴线端正克制，不追奇 |
| 动效 | 3 / 10 | 缓慢如光线斜移过案面。只动位移与透明度，不弹跳，不做戏 |

**圆融但有骨骼。** 造型保留大圆角与温和曲率（10–26px），同时借用馆藏铭牌的极细边框与 `1px` 描金线建立秩序；多一分繁复就流于俗气。

## 2. 色彩

全套中性色取自青白玉到深碧玉墨的连续矿物色阶，不掺冷灰；交互色收敛于唯一的翠青玉绿，辅以沁暖糖金与五种玉料光学专色。

**玉白与碧玉墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 微透青白玉 | `#F0F3EC` | 全局画布。偏青绿的温润底色，不刺眼 |
| `color.surface` | 凝脂青白 | `#F8FAF5` | 卡片、输入框、铭牌表面。全系统最亮层，替代纯白 |
| `color.surface-muted` | 淡青石 | `#E6ECE0` | 标本展台底垫、表头、悬停态与静谧凹槽 |
| `color.surface-strong` | 苍青灰 | `#D9E2D2` | 进度轨道、默认标签、辅助条带 |
| `color.border` | 青玉细线 | `#C5D2BE` | 发丝分割线与容器描边 |
| `color.text` | 深碧玉墨 | `#1E2C24` | 主正文、标题与反色深底。带碧意的深墨色，对画布 13.0:1 |
| `color.text-muted` | 苍碧灰 | `#4E6156` | 次级说明、标签、图录注释。对画布 5.91:1 |
| `color.text-faint` | 雾青 | `#7E9185` | 占位符与装饰刻度。不用于需要仔细阅读的正文 |

**交互色与暖环境色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 翠青玉 | `#256146` | 主按钮、激活态、进度条填充、焦点环。压灰的沉稳碧玉，对画布 6.51:1 |
| `color.on-primary` | 凝脂白 | `#F8FAF5` | 主按钮前景色，对比度 6.95:1 |
| `color.primary-hover` | 青松翠 | `#2E7555` | 主按钮悬停态，保持同一玉色脉络内的微调 |
| `color.primary-soft` | 浅青玉 | `#DCEBE2` | 柔和容器、选中态标签、提示条底色 |
| `color.on-primary-soft` | 墨碧 | `#17402E` | 浅青玉上的文字，对比度 9.41:1 |
| `color.accent-soft` | 沁暖糖金 | `#EFE4CA` | 糖皮环境底色：标本高亮、铭牌点缀，不作交互主按钮 |
| `color.on-accent-soft` | 熟褐金 | `#5E471C` | 沁暖糖金上的文字，对比度 6.94:1 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 碧竹 | `#2E6B4F` | 成功状态点与状态文字 |
| `color.danger` | 赭朱 | `#A63B32` | 校验错误与警示文本 |
| `color.danger-soft` | 淡赭 | `#F5DDD9` | 错误提示底 |
| `color.on-danger-soft` | 深陶褐 | `#691E18` | 淡赭底上的文字，对比度 9.02:1 |
| `color.inverse` | 深碧玉墨 | `#1E2C24` | 预约回执 Toast、馆藏收尾墨玉画板 |
| `color.on-inverse` | 微透青白玉 | `#F0F3EC` | 墨玉画板文字，对比度 13.0:1 |

**五种玉料光学专色（展台与材质限定）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.jade-mutton` | 羊脂白玉 | `#EAECE3` | 光学标本「羊脂白玉」内透基底 |
| `color.jade-spinach` | 碧玉老青 | `#3B6E54` | 光学标本「碧玉老青」深碧透光基调 |
| `color.jade-caramel` | 糖色沁玉 | `#B57B45` | 光学标本「糖色沁玉」暖褐沁缘与色点 |
| `color.jade-ink` | 青花墨玉 | `#45514B` | 光学标本「青花墨玉」石墨沁散调 |
| `color.jade-gold` | 描金线 | `#C49A45` | 1px 馆藏描金框线、玉璧细金环与印记刻度，绝不成面填充 |

## 3. 排版

全衬线馆藏级混排体系，以古雅西文衬线与宋明体中文衬托东方玉石的静谧秩序。

- **展示与标题栈 `font.display`**：`'Cormorant Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。Cormorant Garamond 承担大字西文与序号（`01`–`04`），思源宋体（`Noto Serif SC Variable`）统一承担全部简体中文主标题，避免日文字库缺字混排。`display` 为 `60px / 500 / 1.15`（`tracking: 0.02em`），`h1` 为 `40px / 1.22`，`h2` 为 `28px / 1.3`，`h3` 为 `20px / 1.4`。全角标点开启 `font-feature-settings: 'halt' 1` 收紧，长标题在标点处断行。
- **正文与图录注释 `font.body`**：`'Lora Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。`lede` 18px（行高 1.72），`body` 16px（行高 1.8），`caption` 14px（行高 1.65）。正文中矿物比重、折射率等数字开启 `font-variant-numeric: tabular-nums`。
- **铭牌与标签 `font.label`**：`'Newsreader Variable', 'Noto Serif SC Variable', serif`。`label` 13px / 600 / 0.04em；`label-caps` 11px / 600 / 0.16em，配合斜体拉丁矿物学名（如 *Nephrite*），中文一律不倾斜。

## 4. 布局与空间

- **版心与留白**：桌面最大版心 `1200px`，左右边距随视口从 `20px` 平滑过渡至 `64px`；区块垂直节奏取 `space.section`（`clamp(4.5rem, 10vw, 8rem)`）。
- **Hero 标本双栏**：左栏 5 份承载静谧标题、器物导语与 4 枚玉料切换按钮；右栏 7 份为纯 CSS 光学透玉标本鉴赏台与下方动态鉴赏铭牌，文字不叠压在标本玉环上。
- **四道工坊工序**：以 `01 选料 / 02 开料 / 03 慢磨 / 04 盘养` 构成非对称长卷，每道工序左侧或右侧配一块纯 CSS 材质切面卡（同心刻度、斜光层与线纹），杜绝三个等宽卡片并排。
- **响应式**：900px 以下塌为单栏；768px 以下展台与按钮全宽自适应，所有交互按钮、标签页与导航链接触控高度不小于 `44px`，375px 下零横向滚动。

## 5. 组件

- **按钮（`Button`）**：全圆药丸 `radius.control: 999px`，高 `48px`（小号 `44px`），左右内边距 `26px`，按下 `scale(0.97)`。一屏仅设一个主色调行动入口，其余切换与次级操作采用 `secondary` 或微描边药丸。
- **卡片与铭牌（`Card`）**：`radius.card: 20px`，`1px` 青玉细线边框，叠加 `shadow.card` 与双层温润内高光 `shadow.ring`，悬停微抬 `2px` 并换 `shadow.float`。
- **玉料切换器与标签页（`Tabs` / 原生按钮组）**：每枚玉料切换按钮内置 `10px` 矿物色点，触控高度 ≥ `44px`，切换时联动标本 CSS 变量、产区、油润度与透光率 `Progress` 条。
- **表单与回执（`Field` + `Check` + `Toast`）**：输入框 `radius.field: 14px`，高 `48px`，标签置顶；预约提交后以反色墨玉 `Toast`（`inverse` / `on-inverse`）温和提示。
- **图谱对照表（`Table`）**：淡青石表头配发丝底线，窄屏收窄内边距且首列不折行。

## 6. 动效

- **节奏**：`fast: 180ms`、`base: 380ms`、`slow: 680ms`，统一采用温顺缓出 `cubic-bezier(0.22, 0.61, 0.36, 1)`，禁止弹性过冲与机械匀速。
- **光学标本动态**：玉料切换时，标本玉色、透光晕与沁缘在 `slow`（`680ms`）内平滑过渡；玉身内部保留两项极轻微的常驻光学呼吸——油脂光斜掠与棉絮云雾微漂移，幅度轻到接近静态，`prefers-reduced-motion` 下自动静止。

## 7. 插画与材质

- **零简笔画 SVG 铁律**：严禁绘制玉器、动物、器皿、花草等具象或模糊圆环 SVG 插画。全页所有视觉锚点均由**纯 CSS 多层光学与材质技术**构成。
- **纯 CSS 光学透玉标本**：
  - 使用中空环形遮罩与多层偏心 `radial-gradient` 叠加出真玉的「外圈透光亮边 + 内部棉絮云雾 + 边缘糖色/石墨沁染 + 表面油脂斜光 + 底座柔绿弥散背光」；
  - 环身镶嵌极细 `1px` 描金细环（`--color-jade-gold`），作为馆藏展台唯一的金属线饰。
- **背景肌理**：依靠全局底座的 `effect.grain: 0.025` 微细宣纸矿物颗粒与 `shadow.ring` 的顶部 `1px` 凝脂高光，体现「光被吃进去」的厚实触感。
- **UI 图标**：仅在折叠菜单触发器使用 `16px` 极简折线箭头，其余信息由字体、线框与真实材质层表达。

## 8. 文案语气

像博物院老馆长或平江路案前掌眼师傅：句子克制、精准、有物性温度。

- 多写矿物物理与手作事实（如透闪石、交织结构、比重 `2.95`、油砂与牛皮抛光、宋代官窑粉青开片）。
- 绝不写迷信或功效承诺（「辟邪」「转运」「招财」），不用感叹号，不制造限时紧迫感。
- 避免任何 AI 空话与占位假数据。

## 9. 禁用模式

- 严禁使用任何 emoji、外链图片或简笔画 SVG 插画（包括旧版大玉璧/小玉卵/茶器 SVG）。
- 严禁纯黑 `#000000`、纯白 `#FFFFFF` 作为大面积画布、冷调蓝灰、高饱和翡翠艳绿或霓虹发光。
- 严禁使用 Inter / Roboto / 黑体做标题，严禁衬线字重超过 600 或中文斜体。
- 严禁三个等宽卡片并排、居中堆叠 SaaS Hero、假统计数字（`99.99%`）及「标签 // 年份」装饰。
- `color.text-faint` 不用于任何需阅读的正文或铭牌说明；所有可交互元素触控目标不得小于 `44px`。
