---
name: 潮流机玩
en: Tech Toy
summary: 拆开包装盒的那一刻。合金、齿轮、贴纸，还有点街头的脾气。
order: 16
dial:
  density: 7
  variance: 7
  motion: 7
color:
  bg: '#F2F3F5'
  surface: '#FFFFFF'
  surface-muted: '#E9EBEE'
  surface-strong: '#DCE0E4'
  text: '#181B1E'
  text-muted: '#575C63'
  text-faint: '#8A9098'
  border: '#D3D7DC'
  outline: '#181B1E'
  primary: '#181B1E'
  on-primary: '#F7F8F9'
  primary-hover: '#2E3238'
  primary-soft: '#E4E7EA'
  on-primary-soft: '#181B1E'
  accent-soft: '#FFDE45'
  on-accent-soft: '#181B1E'
  success: '#1E7B3C'
  danger: '#C22036'
  danger-soft: '#F9DCDF'
  on-danger-soft: '#701023'
  inverse: '#181B1E'
  on-inverse: '#F2F3F5'
  pop-orange: '#E85D0F'
  on-pop-orange: '#181B1E'
  pop-cyan: '#00B7CD'
  on-pop-cyan: '#181B1E'
  pop-yellow: '#FFD21E'
  on-pop-yellow: '#181B1E'
  pop-red: '#D7263D'
  on-pop-red: '#FFFFFF'
font:
  display: "Anton, 'Noto Sans SC Variable', 'PingFang SC', 'Microsoft YaHei', sans-serif"
  body: "Barlow, 'PingFang SC', 'Noto Sans SC Variable', 'Microsoft YaHei', sans-serif"
  label: "'Space Mono', 'PingFang SC', 'Noto Sans SC Variable', 'Microsoft YaHei', monospace"
  hud: "'Chakra Petch', 'PingFang SC', 'Noto Sans SC Variable', 'Microsoft YaHei', sans-serif"
type:
  display: { font: display, size: 56px, weight: 900, line: 60px, tracking: '-0.02em' }
  h1: { font: display, size: 40px, weight: 900, line: 46px, tracking: '-0.02em' }
  h2: { font: display, size: 28px, weight: 900, line: 34px, tracking: '-0.01em' }
  h3: { font: display, size: 20px, weight: 800, line: 28px }
  lede: { font: body, size: 18px, weight: 500, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 20px }
  label: { font: label, size: 13px, weight: 700, line: 18px, tracking: 0.04em }
  label-caps: { font: label, size: 11px, weight: 700, line: 16px, tracking: 0.18em }
  spec: { font: label, size: 12px, weight: 700, line: 16px, tracking: 0.08em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 8vw, 6rem)
radius:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 10px
  field: 6px
  control: 6px
  card: 10px
border:
  width: 1px
  strong: 2px
  heavy: 3px
shadow:
  card: '4px 4px 0 rgb(24 27 30 / 0.12)'
  float: '8px 8px 0 rgb(24 27 30 / 0.16)'
  control: 'inset 0 1px 0 rgb(255 255 255 / 0.28), 0 4px 0 #0E1114'
  control-hover: 'inset 0 1px 0 rgb(255 255 255 / 0.32), 0 4px 0 #0E1114'
  control-active: 'inset 0 1px 0 rgb(255 255 255 / 0.18)'
control:
  height: 52px
  height-sm: 44px
  padding-x: 24px
  press: translateY(4px)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.03
  halftone: 'radial-gradient(rgb(24 27 30 / 0.15) 1.2px, transparent 1.4px) 0 0 / 9px 9px repeat'
  metal: 'linear-gradient(165deg, #EDEFF2 0%, #C6CBCF 34%, #F6F7F8 52%, #9FA6AC 78%, #D8DBDE 100%)'
motion:
  fast: 140ms
  base: 240ms
  slow: 420ms
  ease: cubic-bezier(0.34, 1.56, 0.64, 1)
---

# 潮流机玩 · Tech Toy

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

拆开一盒模型的那一刻：盒子是白的，贴纸还没撕，说明书上的规格印得清清楚楚，零件在吸塑壳里排得整整齐齐。这套风格要的就是这种「崭新的精密感」——潮玩盲盒的张扬配色，加上机甲模型的规格标注、编号与条形码。它是一个刚下产线的玩具，不是一件传了三代的老物件。

关键词：机玩、拼装、贴纸、规格、街头、精密、玩心。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 满当但有秩序。信息像包装盒侧面的参数表一样排布，靠等宽小字与网格线撑住密度 |
| 变化 | 7 / 10 | 错落与斜切。卡片宽度不一、色块斜切、贴纸歪着贴，但不乱 |
| 动效 | 7 / 10 | 机械与按键的手感。按下去有行程，贴纸会弹，引线会展开，略带过冲 |

**硬朗，但好玩的。** 所有结构线都是硬边：2–3px 的碳黑描边、偏移的硬阴影、方直的小圆角（4–10px）。柔和的东西一概不要——没有大圆角、没有弥散投影、没有玻璃拟态。趣味来自玩具色和贴纸，不来自把形状揉圆。

**材质隐喻：塑料与合金。** 按钮是塑料按键（顶部一道硬边高光，底部一条 4px 厚边，按下有 4px 行程）；面板是合金（多段灰的金属渐变 `effect.metal`）；背景衬半调网点（`effect.halftone`）。高光必须是硬边的（一条不透明度很高的浅色矩形），不要柔焦光晕。

**语气。** 热血、干脆、口号式短句：「拆开就拼，拼完就能动。」有狂气但不中二，不堆感叹号，不编数据。规格可以写（1/12、17 CM、26 处可动关节），那是产品的设定，不是吹嘘的成绩单。

## 2. 色彩

整套色板是「模型盒白 + 碳黑 + 玩具色」：中性色略带蓝灰的冷调，交互色就是碳黑本身，玩具色只在色块、贴纸和插画里出现。没有柔和的中间地带。

**盒白与碳黑（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 盒白 | `#F2F3F5` | 页面画布。略带蓝灰的白，像模型包装盒的卡纸 |
| `color.surface` | 面白 | `#FFFFFF` | 卡片、输入框、表格。产品摄影的白，允许纯白 |
| `color.surface-muted` | 浅灰 | `#E9EBEE` | 表头、悬停态、装甲暗面 |
| `color.surface-strong` | 深灰 | `#DCE0E4` | 填充型控件底、开关轨道、进度轨道 |
| `color.border` | 灰线 | `#D3D7DC` | 1px 结构线：分割线、次级描边 |
| `color.outline` | 碳黑描边 | `#181B1E` | 粗描边（2–3px）：插画板、贴纸、重要面板的轮廓 |
| `color.text-faint` | 铅灰 | `#8A9098` | 占位符、禁用文字。对盒白只有 2.9:1，只许装饰性文字用 |
| `color.text-muted` | 石板灰 | `#575C63` | 次级文字、说明、规格引线的英文小字 |
| `color.text` | 碳黑 | `#181B1E` | 主文字。全系统最深的颜色，不用纯黑 `#000000` |

**交互色：碳黑即主色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 碳黑 | `#181B1E` | 主按钮、链接、选中态、焦点环。黑底白字是街头品牌的常规做法 |
| `color.on-primary` | 塑白 | `#F7F8F9` | 碳黑上的文字与图标（主按钮的键面文字） |
| `color.primary-hover` | 炭灰 | `#2E3238` | 主按钮悬停时略提亮 |
| `color.primary-soft` | 浅钢灰 | `#E4E7EA` | 浅色容器：柔和按钮、选中行、info 提示条 |
| `color.on-primary-soft` | 碳黑 | `#181B1E` | 浅钢灰上的文字 |

**环境光：柠檬黄，只做底色不做交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 柠檬黄 | `#FFDE45` | 大色块底：Hero 插画板、CTA 斜切块、高亮标签、骨架屏微光 |
| `color.on-accent-soft` | 碳黑 | `#181B1E` | 柠檬黄上的文字 |

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 深绿 | `#1E7B3C` | 成功状态、合格标记 |
| `color.danger` | 樱桃红 | `#C22036` | 错误文字、危险操作（对盒白 5.3:1，可直接当文字色） |
| `color.danger-soft` | 樱花粉 | `#F9DCDF` | 错误容器底 |
| `color.on-danger-soft` | 深樱 | `#701023` | 樱花粉上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 碳黑 | `#181B1E` | 深色面板：Toast、整盒清单、CTA 暗块 |
| `color.on-inverse` | 盒白 | `#F2F3F5` | 碳黑面板上的文字 |

**玩具色（pop）：只做色块与贴纸，承载文字必须配对 `on-pop-*`**

| token | 名字 | 色值 | 配对文字 | 用途 |
| :-- | :-- | :-- | :-- | :-- |
| `color.pop-orange` | 安全橙 | `#E85D0F` | `on-pop-orange` 碳黑（4.9:1） | 次按钮、机甲核心、警示标、eyebrow 方块 |
| `color.pop-cyan` | 电光青 | `#00B7CD` | `on-pop-cyan` 碳黑（7.1:1） | 目镜、斜切色块、机甲高光件 |
| `color.pop-yellow` | 柠檬黄 | `#FFD21E` | `on-pop-yellow` 碳黑（11.9:1） | 贴纸、零件编号牌、插画点缀 |
| `color.pop-red` | 樱桃红 | `#D7263D` | `on-pop-red` 白（5.0:1） | 警告标签、危险贴纸。注意：它上面只能用白字，不能用碳黑 |

玩具色不许单独当文字色用在浅底上（安全橙对盒白只有 3.5:1）；要作为文字出现时，永远成对使用 `on-pop-*`，或者把整块作为底色。安全橙例外地可以做「次按钮」的底色（整键填充 + 碳黑文字，对比过 4.5）。柠檬黄的大面积底色用 `accent-soft`（更柔一档），`pop-yellow` 留给小面积贴纸。

**阴影**全是硬边的偏移阴影，不带模糊：卡片 `shadow.card`（4px 4px）、浮层与悬停 `shadow.float`（8px 8px）、按键 `shadow.control`（顶部 inset 高光 + 底部 4px 厚边 `#0E1114`，比碳黑更深一档，黑键上也能看出侧面）。按下时厚边收起（`shadow.control-active`）。绝不用弥散柔影。

**禁用的颜色**：纯黑 `#000000`；紫蓝霓虹与渐变发光；低饱和粉彩当主交互色；冷调之外的杂色（棕色、米色）；同一个界面里出现三种以上玩具色。

## 3. 字体排印

一台机器有两种铭牌：大大的型号名，和小小的规格表。

- **标题：`font.display`**。Anton 负责拉丁与数字（压缩粗黑，天生海报脸），中文落到 Noto Sans SC 的 900 特粗黑，可给 -0.02em 的负字距。**使用 display 字族时必须配 `font-synthesis-weight: none`**：Anton 只有 400 一档真字重，不关掉合成加粗，浏览器会给它糊上一层假粗。层级靠字号拉：display 56px、H1 40px、H2 28px、H3 20px。标题短、硬、口号式。
- **正文：`font.body`**。Barlow 是工程师味的窄形无衬线，中文用苹方、思源黑体。正文 400，强调 600，导语 500。行高 1.6，一行最多 65 字符。次级文字用石板灰。
- **规格与编号：`font.label`**。Space Mono 700，全站的「丝印字」：按钮标签、零件编号、条码、计时读数、表格表头。配 `text-transform: uppercase` 与 0.04em 字距（`control.label-transform` 已让按钮拉丁字自动大写；中文不受影响，落到苹方 700）。更小的规格注释用 `type.spec`（12px / 0.08em）。
- **HUD 标签：`font.hud`**。Chakra Petch 600 用于导航链接、页脚链接这类「界面铭牌」，它有斜切的科技感但不抢戏。中文照样落苹方。
- 数字一律开 `font-variant-numeric: tabular-nums`（价格、读数、表格）。数字是这套风格的装饰主角，但只用产品自己的真实设定数字。
- **禁用**：衬线体（整机上没有一处衬线）；圆润可爱的字体（Baloo、Fredoka、Quicksand、圆体）；手写体；Inter、Roboto、system-ui 做身份字体；渐变文字与描边发光文字。

## 4. 组件规范

- **按钮**：塑料按键。高 52px（小号 44px），左右内边距 24px，标签 Space Mono 700 自动大写，圆角 6px。
  - 主按钮：碳黑键面 + 塑白文字。顶部 inset 高光，底部 4px 厚边；悬停键面提亮到 `primary-hover`；按下 `translateY(4px)`，厚边收起，像真的按进了键床。
  - 次按钮：面白键面 + 2px 灰线描边。
  - 橙色按钮（本风格的「次主行动」）：安全橙整键填充 + 碳黑文字，按键结构不变。用页面级类实现（如 `.btn-pop`），不新造底座变体。
  - 柔和按钮：浅钢灰底、碳黑文字。文字按钮：石板灰，悬停加深。
  - 一个视图只有一个碳黑主按钮；橙色按钮是它唯一的搭档。
- **卡片**：面白底，10px 圆角，1px 灰线描边，4px 硬阴影，内边距 24–32px。悬停上浮 4px、阴影变大到 8px。重要面板（插画板、整盒清单）升级为 2px 碳黑描边 + 硬阴影。
- **贴纸**：任意内容加 3px 白描边 + 4px 4px 0 的碳黑偏移硬阴影，再旋转 ±3–6°，就是一张贴纸。用于角标（NEW、NO.007）、零件编号牌、警告标。一个视图贴纸不超过两张。
- **输入框**：面白底，1px 灰线描边，6px 圆角，高 52px。标签在上方（`type.label`，石板灰），辅助与错误在下方（`type.caption`）。焦点环 2px 碳黑。
- **标签**：方直小圆角（跟随 `radius.control` 6px）。默认深灰底碳黑字；选中浅钢灰底；高亮柠檬黄底（`accent-soft`）。玩具色 Chip 用于贴纸感的高亮，必须写全 `on-pop-*` 配色。
- **导航**：左边黑色小方块字标（编号 07，微微旋转），中间 Chakra Petch 链接，右边小号黑色按键「立即预约」。底部压一条 2px 碳黑线，像包装盒的封条。
- **加载**：骨架屏，形状与布局一致，深灰与柠檬黄之间的扫光（底座 shimmer 自动生效）。不用转圈。
- **空状态**：一个小的机器人线稿 + 一句干脆的话 + 一个橙色小按钮。
- **错误与提示**：错误用樱花粉容器 + 深樱文字；info 用浅钢灰容器；提示条前置 8px 圆点。Toast 用碳黑底盒白字（`inverse`/`on-inverse`），硬阴影。
- **表格**：表头浅灰底 + Space Mono；行间 1px 灰线；数字列 `tabular-nums`。整表包在 2px 碳黑描边的面板里，窄屏允许在面板内横向滚动。
- **进度**：6px 深灰轨道，碳黑填充——像电量条一样直给。
- **分割线**：1px 灰线；关键区块之间用 2px 碳黑线（`border.strong`）压界，像盒子的分层。

## 5. Hero 与版式

Hero 是包装盒的正面：左边印型号名，右边印产品大图。

- **左文右图**：文字列（5/12）挨着插画板（7/12）。文字永远落在干净的盒白上，不压网点、不压插画；确需叠放时给文字一块实色底板。
- **插画板**：柠檬黄底 + 半调网点 + 一块电光青斜切色块（clip-path），外圈 2px 碳黑描边 + 4px 硬阴影。机甲立绘居中，四周留出呼吸位。
- **规格引线**（spec callout）是这套风格的签名：从零件引出 2px 碳黑细线，末端一枚玩具色圆点（描 2px 碳黑边），线外一端两行小字——中文一行、Space Mono 大写英文一行。引线在入场时从零件端 scaleX 展开。
- **标题**：display 字体，一到两行，短句收尾用句号（「组装你的第一台机甲。」）。字号 clamp 到 56–64px。
- **规格 Chips**：标题下方一排 Chip（1/12 SCALE、全高 17 CM、锌合金骨架），第一枚用柠檬黄高亮。
- **行动对**：一个碳黑主按钮 + 一个安全橙按钮，并排；不许第三个。
- **全高 Hero**：`min-height: calc(100dvh - 76px)`（导航高度），垂直居中。

版式规则：

- **12 栏 CSS Grid，错落不均分。** 产品卡用不等宽跨度（如 5+7 一行、第二行 8+4 偏移），或加 margin-top 制造阶梯。禁止三个等宽卡片并排。不用 `calc(33% - 1rem)` 这类 flexbox 百分比算术。
- **版心**最大 1200px 居中；左右内边距手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距 `space.section`；区块之间先 1px 灰线，重要分界用 2px 碳黑线。
- **斜切色块**：CTA、横幅用 clip-path 做单边斜切（平行四边形/梯形），斜边只许一条，别把整个版面切成菱形阵。
- **编号与条码**：区块眉标（eyebrow）前置一枚 10px 安全橙方块；页脚放条形码与「UNIT-07 · 1/12 SCALE」这类丝印小字。禁止「标签 // 年份」格式。
- **网格子项一律 `min-width: 0`**；全高区块用 `min-height: 100dvh`，不用 `100vh`。
- **圆角语言**：按钮与输入框 6px，卡片 10px，贴纸 4px。没有大圆角，没有正圆容器（头像除外）。

## 6. 响应式

硬性要求：375px、768px、1440px 三个宽度都成立，任何宽度不出横向滚动。

- **900px 以下**：Hero、控制器、页脚等多栏塌成单栏，插画板排到文字下方；导航链接收进带文字的 Menu；产品卡全部通栏，阶梯 margin 清零。
- **600px 以下**：区块间距缩到 `clamp(3rem, 10vw, 4rem)`；Hero 与 CTA 的按钮通栏；卡片内边距降一档；表格允许在碳黑描边面板内横向滚动（页面本身不滚）。
- **字号缩放**：Hero 标题 `clamp(2.6rem, 5.6vw, 4rem)`，区块标题 `clamp(1.9rem, 3.2vw, 2.6rem)`；正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px（`control.height-sm` 已是 44px）。
- **SVG**：`max-width: 100%`、`height: auto`；规格引线的字号在窄屏随 viewBox 等比缩小，可接受，不必换布局。

## 7. 动效

手感：机械、有行程、略带过冲。弹簧 `cubic-bezier(0.34, 1.56, 0.64, 1)`，时长 140–420ms。

- **按键行程**：所有按钮按下 `translateY(4px)`，底部厚边同时收起（`shadow.control-active`）。这是全站的手感锚点，不许改成 scale。
- **贴纸弹跳**：悬停插画板或贴纸时，贴纸 `scale(1.04)` 并多转 2°，回弹靠过冲缓动。
- **规格引线展开**：入场时引线从零件端 scaleX（竖线 scaleY）展开，文字随之淡入，逐条延迟 120ms。
- **机甲待机**：目镜每 5 秒眨一次（scaleY 压扁）；天线灯与胸核心亮度呼吸（opacity 0.35↔1）；不做整机位移，引线不能跟零件脱开。
- **卡片**：悬停上浮 4px + 阴影从 4px 变 8px；入场级联一次，间隔 60–80ms，向上 14px 淡入，滚动不重播。
- **Toast**：从底部弹入（上移 + 轻微 scale）。
- **性能**：只动 `transform` 与 `opacity`；半调网点放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关停，不另写 JS 动画。

## 8. 插画与图像

- **风格**：硬边平面机甲立绘。几何形状拼装，2–3px 碳黑描边，直角与硬边高光（一条高不透明度的浅色小矩形代表塑料反光）。比例偏 Q（大头、短肢）或硬朗方直，但**不许画成任何现有 IP 的机体**（避开高达、EVa 等的配色与轮廓语言）。
- **半调网点**：`effect.halftone` 的碳黑圆点阵铺在插画板与 CTA 底上，透明度已含在值里，不要再叠。
- **金属**：合金件用 `effect.metal` 的多段灰渐变（SVG 内直接写同样的 stop 值）。渐变只许用于合金件，不许用于文字、按钮、背景大面。
- **SVG 允许写死的色值**（全部属于本风格色板，SVG 内渐变/组 id 一律以 `tech-toy-` 开头）：碳黑 `#181B1E`、盒白 `#F2F3F5`、面白 `#FFFFFF`、浅灰 `#E9EBEE`、深灰 `#DCE0E4`、合金灰阶 `#EDEFF2 / #C6CBCF / #F6F7F8 / #9FA6AC / #D8DBDE`（即 `effect.metal` 的 stop 值）、安全橙 `#E85D0F`、电光青 `#00B7CD`、柠檬黄 `#FFDE45 / #FFD21E`、樱桃红 `#D7263D`、塑白 `#F7F8F9`。
- **条形码与编号**：装饰性 SVG 用 `currentColor` 上色，跟随文字色；标注文字用页面字体变量（Space Mono / 苹方），不描边。
- **图标**：2px 描边、方角、单色碳黑或石板灰，20–24px；激活态可用安全橙。任何地方不用 emoji。
- **不用外链图片**（picsum / unsplash 都不用）；头像用色块 + 单字。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不画任何现有 IP 的机体；不把机甲画得圆润可爱。
- 不用紫蓝霓虹渐变、外发光、渐变文字；不引入第二种冷光色。
- 不用弥散柔影；阴影全是硬边偏移影。按钮不许只有 hover 变色没有行程。
- 不用衬线体；不用圆润/手写/儿童体做任何层级；display 字族必须关掉合成加粗（`font-synthesis-weight: none`）。
- 不用纯黑 `#000000` 做色板色；玩具色不单独做浅底上的文字色。
- 不要三个等宽卡片并排；不要居中 Hero；不要便当盒磁贴。
- 不要柔软的圆角大卡片（圆角超过 12px 就是错的）；不要正圆容器（头像除外）。
- 不用「标签 // 年份」格式；eyebrow 不用两个感叹号。
- 不编造性能与销量数据（「99.9% 精度」「销量破万」）；产品的设定数字（1/12、17 CM、关节 26 处、价格）是唯一允许的数字。
- 不用套话（「赋能」「无缝」「重塑」「引领未来」）；不用「张三 / Acme / Nexus」占位名。
- 不重叠元素；文字不压插画与网点；z-index 只给导航、菜单、Toast。
- 不用光秃秃的汉堡图标（Menu 要带「菜单」文字）；不用 `h-screen`（用 `min-height: 100dvh`）。
- 同一屏幕玩具色不超过三种；大底色块只用柠檬黄（`accent-soft`）。
