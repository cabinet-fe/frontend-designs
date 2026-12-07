---
name: 艺术油画
en: Oil Painting
summary: 未漂白亚麻画布上的古典罩染与矿物颜料。厚重、温润、馆藏质感。
order: 8
dial:
  density: 3
  variance: 5
  motion: 3
color:
  bg: '#F3ECE0'
  surface: '#FAF6ED'
  surface-muted: '#EAE0CE'
  surface-strong: '#DDD0B8'
  text: '#211A14'
  text-muted: '#5D4F40'
  text-faint: '#8F806E'
  border: '#CBBBA0'
  primary: '#21408A'
  on-primary: '#FAF6ED'
  primary-hover: '#2D50A3'
  primary-soft: '#DAE2F3'
  on-primary-soft: '#142859'
  accent-soft: '#EFE0BE'
  on-accent-soft: '#5C4110'
  success: '#486138'
  danger: '#9E3520'
  danger-soft: '#F3DBD4'
  on-danger-soft: '#611C0E'
  inverse: '#211A14'
  on-inverse: '#F3ECE0'
  sienna: '#A64226'
  ochre: '#D6A84F'
  umber: '#4A3623'
  verdigris: '#4F695B'
  frame-gold: '#B58D43'
  lapis-deep: '#122452'
  carmine-deep: '#6E2017'
  prussian-deep: '#192F45'
  brass-surface: '#E6D6B3'
  brass-border: '#9E7B3B'
font:
  display: "'Fraunces Variable', 'Noto Serif SC Variable', serif"
  body: "'Lora Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'IBM Plex Mono', 'Fraunces Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 66px, weight: 600, line: 1.08, tracking: -0.02em }
  h1: { font: display, size: 42px, weight: 600, line: 1.18, tracking: -0.015em }
  h2: { font: display, size: 28px, weight: 600, line: 1.28 }
  h3: { font: display, size: 20px, weight: 600, line: 1.38 }
  lede: { font: body, size: 18px, weight: 400, line: 1.72 }
  body: { font: body, size: 16px, weight: 400, line: 1.8 }
  caption: { font: body, size: 14px, weight: 400, line: 1.65 }
  label: { font: label, size: 12px, weight: 500, line: 1.25, tracking: 0.06em }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.25, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  section: clamp(4.5rem, 10vw, 7.5rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  xl: 4px
  field: 2px
  control: 2px
  card: 3px
border:
  width: 1px
shadow:
  card: '0 18px 44px -22px rgb(33 26 20 / 0.30), 0 3px 8px rgb(33 26 20 / 0.10)'
  float: '0 36px 72px -28px rgb(33 26 20 / 0.42), 0 8px 20px -8px rgb(33 26 20 / 0.18)'
  control: 'inset 0 -3px 0 rgb(22 16 12 / 0.28)'
  control-hover: 'inset 0 -3px 0 rgb(22 16 12 / 0.28), 0 14px 28px -16px rgb(33 26 20 / 0.38)'
  control-active: 'inset 0 -1px 0 rgb(22 16 12 / 0.28)'
control:
  height: 50px
  height-sm: 44px
  padding-x: 24px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.06
  weave: 0.05
  vignette: 'inset 0 0 72px rgb(33 26 20 / 0.28)'
  varnish: 'linear-gradient(155deg, rgb(250 246 237 / 0.16), rgb(250 246 237 / 0) 44%)'
motion:
  fast: 180ms
  base: 420ms
  slow: 720ms
  ease: cubic-bezier(0.33, 0, 0.2, 1)
---

# 艺术油画 · Oil Painting

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字定义这套国家美术馆策展画册美学的设计准则。

## 1. 氛围与气质

一间把自然天光控在柔焦里的国家美术馆展厅。未漂白亚麻画布的细密织纹隐约可见，矿物颜料经过多层透明罩染（Glazing）沉淀出深邃的明暗层次，表面覆着一层温润的达玛树脂上光油。没有闪烁的提示，没有仓促的动效——作品静静悬在墙面与暗木画框中，黄铜展牌写着精确的矿物配比与馆藏编号。

关键词：厚重、温润、馆藏权威、罩染层次、慢。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 策展般的疏朗。宽裕留白托起画框与题签，每屏只立一个核心视点 |
| 变化 | 5 / 10 | 典雅的不对称分栏（5/7、4/8）与错落展签，不机械均分，也不失序 |
| 动效 | 3 / 10 | 如油彩缓慢流平。晕开入场、悬停微抬、色域研究切换柔和过渡，绝无弹跳 |

**厚重，但有教养。** 视觉重量集中在装框作品、按钮颜料断面与深木暗影；正文与馆藏目录维持安定的阅读节奏，对比清晰、装饰克制。

**材质隐喻：未漂白亚麻与透明罩染。** 表面纹理仅由四层极轻的物理材质构成：亚麻织纹（`effect.weave`，横竖细线交织）、纸面颗粒（`effect.grain`）、画框内缘上光暗角（`effect.vignette`）以及斜掠画面的光泽反射（`effect.varnish`）。它们只落在画框与色域表面，绝不干扰界面文字的锐利度。

## 2. 色彩

整套色板取自古典坦培拉与油画颜料箱：中性色源自未漂白亚麻与铅白底料，交互主色锁定为青金石群青，其余矿物颜料仅用于色域研究画作、展牌标线与材质层叠。全盘暖底、暖字、暖影，杜绝冷灰。

**画布与底料（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 未漂白亚麻 | `#F3ECE0` | 页面画布、展墙默认底色 |
| `color.surface` | 铅白底漆 | `#FAF6ED` | 卡纸内衬、卡片、输入框与表格底面（代替纯白） |
| `color.surface-muted` | 浅生褐 | `#EAE0CE` | 悬停底面、表头、静默凹槽 |
| `color.surface-strong` | 熟灰赭 | `#DDD0B8` | 默认标签、进度条轨道、填充态表面 |
| `color.border` | 亚麻线 | `#CBBBA0` | 1px 发丝边框与目录分隔线 |
| `color.text-faint` | 灰褐 | `#8F806E` | 占位符与辅助性禁用文字（仅作非关键辅助，不做正文） |
| `color.text-muted` | 沉稳褐 | `#5D4F40` | 展签说明、副题、表头文字（对亚麻 6.73:1） |
| `color.text` | 熟褐碳黑 | `#211A14` | 主正文与主标题，温润深褐黑（对亚麻 14.63:1） |

**唯一交互色：青金石群青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 青金石群青 | `#21408A` | 主按钮、链接、选中态与焦点环（对亚麻 8.26:1） |
| `color.on-primary` | 铅白 | `#FAF6ED` | 群青上的文字与图标（8.99:1） |
| `color.primary-hover` | 提亮群青 | `#2D50A3` | 主按钮悬停微亮态 |
| `color.primary-soft` | 天青灰蓝 | `#DAE2F3` | 柔和选中容器、选中标签、提示底色 |
| `color.on-primary-soft` | 深青金石 | `#142859` | 天青灰蓝上的文字（10.93:1） |

**环境底漆：土黄底漆**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 土黄底漆 | `#EFE0BE` | 策展批注块、高亮标签与调色底光底色（不做按钮） |
| `color.on-accent-soft` | 深赭褐 | `#5C4110` | 土黄底漆上的文字（7.25:1） |

**矿物颜料与画框专色（只进画框、展牌与材质，不做交互色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.sienna` | 熟赭朱红 | `#A64226` | 提香红釉层、色卡标线、配方色点 |
| `color.ochre` | 黄土赭石 | `#D6A84F` | 维米尔窗光、伦勃朗暗金高光层 |
| `color.umber` | 深棕画框 | `#4A3623` | 胡桃木外框与暗部罩染底色 |
| `color.verdigris` | 铜绿灰 | `#4F695B` | 古典静物背景釉色与配方标点 |
| `color.frame-gold` | 画框鎏金 | `#B58D43` | 内嵌金线、展牌边线与目录分割短线 |
| `color.lapis-deep` | 深群青釉 | `#122452` | 夜空罩染深层 |
| `color.carmine-deep` | 深胭脂红 | `#6E2017` | 威尼斯红釉暗部 |
| `color.prussian-deep` | 普鲁士深蓝 | `#192F45` | 远景暗调釉层 |
| `color.brass-surface` | 黄铜展牌底 | `#E6D6B3` | 作品下方黄铜质感展牌表面 |
| `color.brass-border` | 黄铜刻线 | `#9E7B3B` | 黄铜展牌外框描边 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 橄榄绿 | `#486138` | 成功状态点与修复完成标记 |
| `color.danger` | 镉红深 | `#9E3520` | 校验错误文字 |
| `color.danger-soft` | 陶土粉 | `#F3DBD4` | 错误提示条底色 |
| `color.on-danger-soft` | 深陶褐 | `#611C0E` | 陶土粉上的文字（9.46:1） |
| `color.inverse` | 碳黑褐墙 | `#211A14` | 深色典藏预约墙与 Toast |
| `color.on-inverse` | 未漂白亚麻 | `#F3ECE0` | 碳黑褐墙上的文字（14.63:1） |

**禁用色**：纯黑 `#000000`、纯白 `#FFFFFF` 作表面、冷灰（slate/zinc）、霓虹与高饱和糖果色、冷色调投影。

## 3. 排版

融合古典出版衬线与档案等宽字体的三重声线——像一本印刷精良的美术馆特展图录。

- **展示与标题 `font.display`**：`'Fraunces Variable', 'Noto Serif SC Variable', serif`。Fraunces 使用 `soft` 轴文件（含斜体），拉丁字母带温润雕琢感；中文落到思源宋体。Display 66px（字重 600，行高 1.08，字距 `-0.02em`）、H1 42px（行高 1.18，字距 `-0.015em`）、H2 28px（行高 1.28）、H3 20px（行高 1.38）。
- **正文 `font.body`**：`'Lora Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。Lede 18px（行高 1.72）、Body 16px（行高 1.8）、Caption 14px（行高 1.65）。散文与表格数字启用 `font-variant-numeric: tabular-nums`。
- **馆藏编号与标签 `font.label`**：`'IBM Plex Mono', 'Fraunces Variable', 'Noto Serif SC Variable', serif`。用于展厅索引号、馆藏目录编号、配方百分比与按钮标签（12px，字距 `0.06em`；眉标 `label-caps` 11px，字距 `0.16em`，拉丁字母全大写）。
- **引言规矩**：中文保持正体，不用伪斜体拉斜宋体；拉丁学术词汇与画作外文副题方可用 Lora / Fraunces 真斜体。

**禁用**：Inter、Roboto、system-ui、Arial、Times New Roman、Georgia、超过 700 的超粗字重、渐变或发光文字。

## 4. 布局与空间

- **网格体系**：12 栏 CSS Grid 非对称编排（Hero 为 `5fr / 7fr`，目录与预约墙分别为 `4fr / 8fr` 或 `7fr / 5fr`），版心最大 `1180px`，左右留白 `clamp(20px, 4vw, 64px)`。
- **纵向韵律**：区块间距 `space.section`（`clamp(4.5rem, 10vw, 7.5rem)`），以留白和 1px 发丝线分隔章节，绝不使用等宽三栏卡片阵列。
- **响应式断点**：
  - `960px` 以下：多栏非对称布局折叠为单栏，画框落于展题下方；表单与导览区块纵排。
  - `900px` 以下：导航链接收进带文字的 `Menu` 面板按钮（触控高度 ≥ 44px）。
  - `600px` 以下：外木框厚度微缩至 `9px`，关键按钮通栏，表格置于 `overflow-x: auto` 横向容器内，375px / 768px / 1440px 均零横向溢出。

## 5. 组件

- **按钮**：颜料块质感。`2px` 微圆角，高 `50px`（小号 `44px`），底部 `shadow.control` 模拟厚涂颜料断面；按下微缩 `scale(0.98)`。单屏保持一个核心主操作。
- **古典画框（`.frame` + `.mat`）**：由深棕胡桃木外框（`--color-umber`）+ 鎏金内嵌细线（`--color-frame-gold`）+ 铅白卡纸内衬（`--color-surface`）+ 多层罩染画芯构成，配 `shadow.card` 暖褐落影。
- **黄铜展牌（`.brass-plaque`）**：紧贴画框下方，使用 `--color-brass-surface` 与 `--color-brass-border`，承载馆藏编号、光源方位、罩染技法与实时矿物颜料配方比。
- **标签页与目录表（`Tabs` + `Table`）**：用于切换「常设馆藏目录」与「修复与光检日志」，表格行高宽松、数字等宽对齐，表头用 `--color-surface-muted`。
- **表单与通知（`Field` + `Check` + `Toast`）**：坐落于 `--color-inverse` 深褐炭墙内，标签采用亮亚麻对比色，校验就地提示错误，提交后弹出固定底部居中 `Toast`。

## 6. 动效

- **流平手感**：`fast 180ms / base 420ms / slow 720ms`，统一采用 `cubic-bezier(0.33, 0, 0.2, 1)`，克制沉稳、绝无弹性回弹。
- **色域罩染切换**：切换 4 组矿物颜料研究时，画芯各层渐变与光源角度以 `motion.slow` 平滑过渡，配方进度条随之缓动对齐。
- **唯一常驻微循环**：画框内天窗光斑缓慢漂移（14s 周期、极低位移），仅动 `transform` 与 `opacity`，由底座 `@media (prefers-reduced-motion: reduce)` 统一静止。

## 7. 插画与材质

- **零简笔画铁律**：严禁使用手写 SVG 绘制瓶花、水果、船只、人物或建筑等具象简笔画。除 24px 以下极简 UI 图标（如导航展开箭头）外，所有视觉锚点均由**古典排版 + 纯 CSS 多层物理光影材质**完成。
- **纯 CSS 色域罩染画作（Rothko / 明暗研究）**：通过 5 层堆叠的 `radial-gradient` / `linear-gradient` 分别模拟「亚麻底胶 → 土黄底漆（Imprimatura）→ 主矿物颜料透明罩染 → 厚涂高光（Impasto）→ 窗光/烛光入射方向」，再在最上层叠加 `repeating-linear-gradient` 亚麻织纹与 `effect.varnish` 倾斜反光层。
- **调色色点**：研究按钮上的小色标采用方形框边或微圆角颜料块（`2px`），贴合直角画布体系。

## 8. 文案语气

像国家美术馆策展人与文物修复师合写的展签与目录：精确、克制、重名词与材料学细节（「天然阿富汗青金石」「核桃油调和铅白」「四层威尼斯红透明罩染」）。不使用感叹号、营销催促语或空洞形容词；中英文混排时，拉丁词汇标明目录索引、年代或技法原名。

## 9. 禁用模式

- 严禁手写任何具象物体或风景简笔画 SVG，严禁外链摄影图或 `picsum/unsplash`。
- 严禁使用「吸顶导航 + 通用卡片网格 + 假头像证言 + 邮箱订阅框」SaaS 八股模板。
- 严禁使用 emoji、`#000000`、`#FFFFFF`、`Inter`、`100vh`、冷灰阴影、大药丸圆角（> 4px）及霓虹外发光。
- 严禁在 `example.css` 中写散落硬编码 `#hex`，所有颜色与尺寸均消费 `--color-*`、`--type-*`、`--space-*` 等变量。
- 严禁使用 `LABEL // 2025`、假统计数字（如 `99.99%`、`124ms`）、占位名（张三/Acme/Nexus）或 AI 套话（赋能/无缝/重塑/极致体验）。
