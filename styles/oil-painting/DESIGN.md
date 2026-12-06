---
name: 艺术油画
en: Oil Painting
summary: 亚麻画布上未干的颜料。厚重、温润、有笔触。
order: 8
dial:
  density: 3
  variance: 5
  motion: 3
color:
  bg: '#F4EDDB'
  surface: '#FAF6EB'
  surface-muted: '#ECE2CC'
  surface-strong: '#E3D3B4'
  text: '#2A2018'
  text-muted: '#6B543C'
  text-faint: '#96816A'
  border: '#D5C49E'
  primary: '#2D4B9B'
  on-primary: '#F8F2E3'
  primary-hover: '#3A5CAC'
  primary-soft: '#D6DCEF'
  on-primary-soft: '#233269'
  accent-soft: '#E6C57C'
  on-accent-soft: '#5B3A12'
  success: '#5C6D2F'
  danger: '#A83B26'
  danger-soft: '#F0D3C5'
  on-danger-soft: '#5D2317'
  inverse: '#251C13'
  on-inverse: '#F3ECDB'
  vermilion: '#C14A26'
  prussian: '#1E3A5C'
  ochre: '#A06B32'
  sage: '#8A9779'
  burnt: '#6E4C2E'
  frame: '#4B3626'
  gilt: '#AE8C4B'
font:
  display: Fraunces Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
  body: Lora Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
  label: Fraunces Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
type:
  display: { font: display, size: 52px, weight: 640, line: 60px }
  h1: { font: display, size: 34px, weight: 620, line: 44px }
  h2: { font: display, size: 25px, weight: 600, line: 34px }
  h3: { font: display, size: 19px, weight: 600, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 31px }
  body: { font: body, size: 16px, weight: 400, line: 27px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 14px, weight: 500, line: 20px, tracking: 0.08em }
  label-caps: { font: label, size: 12px, weight: 600, line: 16px, tracking: 0.18em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  section: clamp(4.5rem, 11vw, 8rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  field: 2px
  control: 2px
  card: 4px
border:
  width: 1px
shadow:
  card: '0 18px 44px -22px rgb(48 32 16 / 0.32), 0 3px 8px rgb(48 32 16 / 0.10)'
  float: '0 36px 72px -28px rgb(48 32 16 / 0.42), 0 8px 20px -8px rgb(48 32 16 / 0.18)'
  control: 'inset 0 -3px 0 rgb(24 16 8 / 0.28)'
  control-hover: 'inset 0 -3px 0 rgb(24 16 8 / 0.28), 0 14px 28px -16px rgb(48 32 16 / 0.40)'
  control-active: 'inset 0 -1px 0 rgb(24 16 8 / 0.28)'
control:
  height: 52px
  height-sm: 44px
  padding-x: 26px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.06
  weave: 0.045
  vignette: 'inset 0 0 64px rgb(43 27 10 / 0.16)'
  varnish: 'linear-gradient(165deg, rgb(255 250 238 / 0.14), rgb(255 250 238 / 0) 46%)'
motion:
  fast: 180ms
  base: 420ms
  slow: 720ms
  ease: cubic-bezier(0.33, 0, 0.2, 1)
---

# 艺术油画 · Oil Painting

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一间把灯调暗过的美术馆。亚麻画布的织纹还看得见，颜料堆得厚的地方反着上光油的光。没有东西在闪，没有东西在催——画挂在墙上等你看，展签写得短而认真。这套风格要做的就是那面墙：沉稳、温润、有笔触，像一间美术馆或一间画室，而不是一个软件。

关键词：厚重、温润、有笔触、安静、有教养、慢。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 布展般的疏朗。一面墙只挂一两件作品，一屏只讲一件事，留白就是那面墙 |
| 变化 | 5 / 10 | 错落挂墙。非对称分栏、展签偏置、作品上下错开一截。不僵硬，也不凌乱 |
| 动效 | 3 / 10 | 颜料干得很慢。入场是晕开，悬停是抬起画框，没有弹跳 |

**厚重，但有教养。** 重量只放在该放的地方：按钮是一块颜料、卡片是一只有厚度的画框、插画有罩染的层次。正文和界面文字保持安静的阅读感，对比舒服、装饰极少。画框投在墙上的阴影深而柔、带暖褐，是这套风格里唯一「重」的东西。

**材质隐喻：亚麻画布与厚涂颜料。** 不是玻璃、金属或霓虹。全部纹理只有四层，都很轻：画布织纹（`effect.weave`，横竖细线网格）、细微颗粒（`effect.grain`）、画芯边缘一圈上光油的暗角（`effect.vignette`）、斜过画面的一道反光（`effect.varnish`）。它们只上在「画」上，不上在界面文字上。

**语气。** 像展签：短句，名词多、形容词少，具体（「两只还没吃的苹果」），有教养但不端着。不用感叹号，不制造紧迫感，标题一口气读完。

## 2. 色彩

整套色板来自颜料箱：中性色是画布与底料，交互色只有一个群青，其余颜料色只进插画与色块。暖底、暖字、暖阴影，没有任何冷灰。

**画布与底料（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 亚麻 | `#F4EDDB` | 页面画布、默认底色。织纹底下就是它 |
| `color.surface` | 铅白 | `#FAF6EB` | 卡片内衬卡纸、输入框、浮起的表面。全系统最亮的颜色，用它代替纯白 |
| `color.surface-muted` | 生褐浅 | `#ECE2CC` | 悬停态、安静的凹槽、表头 |
| `color.surface-strong` | 灰赭 | `#E3D3B4` | 填充型输入、默认标签、进度轨道、骨架屏 |
| `color.border` | 淡赭 | `#D5C49E` | 发丝线：边框与分割线 |
| `color.text-faint` | 灰褐 | `#96816A` | 占位符、禁用文字、装饰性文字。对亚麻只有 3.1:1，凡是要读的内容都不要用它 |
| `color.text-muted` | 熟褐 | `#6B543C` | 次级文字、展签说明、标签 |
| `color.text` | 象牙黑 | `#2A2018` | 主文字。暖黑，不是纯黑 |

**唯一的交互色：群青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 群青 | `#2D4B9B` | 主按钮、链接、选中态、焦点环。经典油画里最贵的蓝，沉稳不刺眼，全系统唯一交互色相 |
| `color.on-primary` | 铅白 | `#F8F2E3` | 群青上的文字与图标 |
| `color.primary-hover` | | `#3A5CAC` | 主按钮悬停时略提亮 |
| `color.primary-soft` | 灰蓝 | `#D6DCEF` | 浅色容器：选中行、柔和按钮、标签 |
| `color.on-primary-soft` | 深群青 | `#233269` | 灰蓝上的文字与图标 |

群青上的文字只用铅白；群青做的文字只放在亚麻或铅白上。

**环境光：赭黄，只做背景**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 赭黄 | `#E6C57C` | 画的底色、Hero 插画的墙面、高亮标签、骨架屏微光。不做按钮、链接、图标 |
| `color.on-accent-soft` | 深褐 | `#5B3A12` | 赭黄上的文字与图标 |

**颜料色：插画与色块专用，不进交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.vermilion` | 镉朱红 | `#C14A26` | 插画里的花、苹果、铜壶；展签左侧的色标线 |
| `color.prussian` | 普鲁士蓝 | `#1E3A5C` | 插画里的海、暗部罩染 |
| `color.ochre` | 赭石 | `#A06B32` | 插画里的木桌、面包、陶土 |
| `color.sage` | 灰绿 | `#8A9779` | 插画里的叶子、灰绿墙面 |
| `color.burnt` | 熟褐 | `#6E4C2E` | 插画里的阴影、枝干、深色木纹 |

这五种只出现在插画、装饰性色块和展签色标线里，不做按钮、链接或正文文字——界面里的蓝只有群青一种。

**画框与金线**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.frame` | 深木 | `#4B3626` | 画框木色：卡片与画框的外框背景 |
| `color.gilt` | 古金 | `#AE8C4B` | 框内金线、展签色标、暗底上的小点缀。只做装饰线，不做文字色（对深木只有 3.6:1） |

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 橄榄绿 | `#5C6D2F` | 成功；也当插画里的深绿叶子用 |
| `color.danger` | 镉红深 | `#A83B26` | 错误文字与危险操作，对亚麻 5.4:1 |
| `color.danger-soft` | 陶粉 | `#F0D3C5` | 错误容器 |
| `color.on-danger-soft` | 深陶 | `#5D2317` | 陶粉上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 象牙黑 | `#251C13` | 深色 toast、CTA 暗墙、tooltip |
| `color.on-inverse` | 铅白 | `#F3ECDB` | 象牙黑上的文字 |

inverse 底上不要放群青文字（对比只有 2.1:1）；要点缀用 `color.gilt`，正文用 `color.on-inverse`。

**阴影**永远带暖褐，不用黑。卡片与画框用 `shadow.card`（投在墙上的影子），浮层用 `shadow.float`；按钮的颜料厚度是 `shadow.control` 一组 inset——底部一条深色边是颜料的侧断面，悬停加深、按下变薄。

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF` 做表面；冷灰（slate、zinc、蓝灰）；霓虹与荧光色；糖果粉彩；紫色；任何第二种交互色相；带冷调的阴影。

## 3. 字体排印

三种声线，全是衬线——像一本画册，不像后台。

- **标题：`font.display`**。Fraunces Variable（用 soft 轴的字体文件，笔画更圆润）600–640 负责拉丁字母，是一副有绘画感的老式衬线；中文落到思源宋体 600–640。靠字号和字重拉开层级：display 52px、H1 34px、H2 25px、H3 19px。标题像展签，名词句优先，一口气读完。
- **正文：`font.body`**。Lora Variable 400–500 + 思源宋体。正文也是衬线，行高放到 1.7，一行最多 65 个字符，次级文字用熟褐。字号：导语 18px、正文 16px、说明 14px。
- **标签与界面：`font.label`**。Fraunces 500 + 宋体 600。拉丁字母直接大写（`text-transform: uppercase`），配 0.08em 字距——不做合成小型大写，字体里没有的特性不用；按钮标签的大写由 `control.label-transform` 提供。标题上方的眉标用 `type.label-caps`（12px / 600 / 0.18em）。
- **引言**：中文一律正体，层级靠字号、引号与颜色区分，绝不用浏览器的伪斜体拉斜宋体；斜体只给拉丁字母（Lora italic，fonts.ts 里单独引入斜体文件）。
- 散文里的数字用正文字体，开启等宽数字（`font-variant-numeric: tabular-nums`）；只有真正的代码场景才考虑等宽字体，这套不自带。

**禁用**：Inter、Roboto、system-ui、苹方做身份字体；通用衬线（Times New Roman、Georgia、Garamond）；无衬线做标题；字重超过 700；渐变、描边或发光的文字。

## 4. 组件规范

- **按钮**：颜料块。直角 2px，高 52px（小号 44px），左右内边距 26px，label 体加宽字距，拉丁自动大写。
  - 主按钮：群青底、铅白字。底部一条深色 inset 是颜料的厚度（`shadow.control`），悬停提亮到 `color.primary-hover` 并微微浮起，按下 `scale(0.98)`、厚度变薄——像把颜料按进画布。
  - 次按钮：铅白底加 1px 淡赭描边；柔和按钮：灰蓝底深群青字；文字按钮：熟褐字，悬停加深到象牙黑。
  - 焦点是 2px 群青描边、向外 offset 3px。一个视图里只有一个主按钮。
- **卡片**：画框。从外到内：10–14px 深木框（`color.frame` 背景）→ 1px 古金内线（`color.gilt`）→ 铅白卡纸衬（`color.surface`，内边距 20–36px）→ 内容。圆角不超过 4px，配 `shadow.card`。悬停上浮 4px、阴影加深到 `shadow.float`，可以略倾 0.5°。内容多的界面卡照用这套框法，只是衬里内边距放宽。
- **输入框**：铅白底，1px 淡赭描边，2px 直角，高 52px。标签在上方（`type.label`，熟褐），辅助说明在下方（`type.caption`，熟褐），错误说明在下方（镉红深）。不用浮动标签。
- **标签**：2px 直角的色标小块。默认灰赭底象牙黑字；选中灰蓝底深群青字；高亮赭黄底深褐字。
- **导航**：亚麻底，只留一条 1px 淡赭底线。左边细字标加一枚颜料点，中间四五个文字链接（label 体），右边一枚小号主按钮。窄屏收进带文字的菜单按钮。
- **加载**：骨架屏，形状与布局完全一致，灰赭底加缓慢（2.4s）的赭黄微光扫过。不用圆形转圈。
- **空状态**：一幅小色稿插画，一句展签式的话，一个操作。不要只写「暂无数据」。
- **错误状态**：就地提示，句子语气，带恢复动作（「没寄出去。检查一下号码，再试一次。」）。陶粉容器加深陶字，不只靠颜色区分。
- **Toast**：象牙黑底、铅白字（`color.inverse` / `color.on-inverse`），3px 圆角，`shadow.float`，前面一枚群青或橄榄绿的小点。
- **分割线**：1px 淡赭。展签左侧允许一条不超过 2px 的金线或颜料色标线。能用留白就不用分割线。
- **进度**：6px 灰赭轨道、群青填充，像画刀刮出来的一条。

## 5. Hero 与版式

Hero 是一面挂好了画的展墙，不是一段推销词。

- **非对称分栏**：左对齐的文字列（5/12）挨着装框的画（7/12），或反过来。禁用居中 Hero。
- **文字永远落在干净的亚麻底上**，不压在画的细节上；确需叠放时给文字一块实色底板。画必须装框（深木框 + 金线 + 卡纸 + 暗角 + 织纹），一屏只有一幅主画。
- **画廊墙**：作品错落挂墙——两大一小、不等宽，第二件往下错开 40–64px；每幅配一张展签：作品名、画家、年份、尺寸、材质，展签左缘一条金色或颜料色的色标线。
- **标题**：display 字体，最多两行，名词句（「凝视的速度」「展期与场次」）。不要口号，不要感叹号。
- **克制行动号召**：一屏一枚主按钮，不放一排按钮。
- **不要填充文字**：不要「向下滚动探索」、滚动箭头、跳动的箭头。
- **不重叠**：文字不压画，展签不压框。

版式规则：

- **网格优先，错落地非对称。** 12 栏 CSS Grid：5/7、7/5、4/8 分栏；并排的东西必有主次，不用 flexbox 百分比算术（禁用 `calc(33% - 1rem)`）。
- **版心**最大 1180px 居中。左右内边距：手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`，8px 基础单位。区块之间先留白，其次发丝线，最后才是画框。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。
- **圆角语言**：全系统 0–4px，画布是直角的；唯一的圆是头像——调色盘上的一粒颜料。

## 6. 响应式

硬性要求：375px、768px、1440px 三个宽度下都成立，任何宽度不出横向滚动。

- **960px 以下**：所有多栏布局塌成单栏，画移到文字下方，绝不并排；画廊墙的错落 margin 归零，作品全宽顺排。叠放的操作通栏。
- **600px 以下**：按钮与输入框通栏；画框收窄到 8–10px，卡纸内边距缩小；表格放进横向滚动容器，滚动的是容器不是页面。
- **字号缩放**：display `clamp(2.4rem, 5.4vw, 3.4rem)`，H1 `clamp(1.8rem, 3.4vw, 2.2rem)`。正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px。
- **导航**：链接收进带文字的菜单按钮，不要光秃秃的汉堡图标。
- **长内容**：网格子项 `min-width: 0`，日期、尺寸这类长串加 `overflow-wrap: anywhere`，SVG `max-width: 100%`。

## 7. 动效

- **手感**：慢，像颜料干。fast 180ms / base 420ms / slow 720ms，缓出 `cubic-bezier(0.33, 0, 0.2, 1)`。不弹跳、不过冲、不线性。
- **入场「颜料晕开」**：淡入 + 轻微的 `scale(1.01 → 1)`，列表与卡片错落出现，间隔 60–80ms。只在挂载时播一次，不随滚动重播。
- **悬停**：画框上浮 4px、阴影加深到 `shadow.float`、可略倾 0.5°，历时 base；按钮提亮。都是慢动作，不敏捷。
- **常驻微循环，克制**：整套只留一处——画中的那团光缓慢漂移（10–14s）。幅度小到容易错过，周期长到让人安心。带动画的元素放在滤镜组外，不动画滤镜。
- **性能**：只动 `transform` 与 `opacity`。织纹、反光放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关闭，不另写 JS。

## 8. 插画与图像

- **风格**：厚涂油画，不是扁平矢量。造型靠层叠的半透明色块（opacity 0.2–0.7 逐层罩染）和宽窄不一的笔道（stroke 8–22px、圆头、走向带手感），不靠均匀描边勾线；高光是一笔铅白，暗部是熟褐或普鲁士蓝的透明罩染。宁拙毋巧，边缘不必干净。
- **笔触（每个大色块都要有，缺了就是扁平插画）**：
  - 先给形体统一的轻微边缘扰动：SVG 滤镜 `feTurbulence + feDisplacementMap`（scale 2–4），让硬边变「毛」；底色矩形向外多铺几个像素，避免扰动后露边。
  - 再在大色块上叠 4–8 条半透明笔触：宽窄不一、方向顺着形体（墙面横扫、瓶身绕弧、海面平铺），色相在原色上下偏一档，不透明度 0.15–0.35。墙面、桌面、衬布、海面都要有，不只天空。
  - 最上面叠一层极淡的画布织纹（不透明度 0.04–0.06）。
  - 滤镜只用于静态内容：带动画的元素放在滤镜组外，不做动画滤镜。
- **SVG 只用下面的色板色值**（与 front matter 一一对应）；渐变与 clipPath 的 id 以 `oil-painting-` 开头。

| token | 色值 | 在画里的角色 |
| :-- | :-- | :-- |
| `color.bg` | `#F4EDDB` | 亮部罩染、天空浅处 |
| `color.surface` | `#FAF6EB` | 铅白物体：瓷瓶、白花、布 |
| `color.surface-muted` | `#ECE2CC` | 铅白的暗面、墙的浅影 |
| `color.accent-soft` | `#E6C57C` | 赭黄墙面、光的底色、铜的亮部 |
| `color.primary` | `#2D4B9B` | 群青衬布、海面主体 |
| `color.primary-hover` | `#3A5CAC` | 群青的受光褶 |
| `color.primary-soft` | `#D6DCEF` | 黄昏天色、海的远端 |
| `color.vermilion` | `#C14A26` | 朱红的花瓣、苹果、铜壶、陶罐 |
| `color.danger` | `#A83B26` | 朱红的暗面（当深一号的镉红用） |
| `color.prussian` | `#1E3A5C` | 海的深部、夜色罩染 |
| `color.ochre` | `#A06B32` | 木桌、面包、藤篮 |
| `color.sage` | `#8A9779` | 灰绿叶子、灰绿墙面 |
| `color.success` | `#5C6D2F` | 橄榄绿的深叶与叶脉 |
| `color.burnt` | `#6E4C2E` | 熟褐阴影、枝干、木板 |
| `color.frame` | `#4B3626` | 画中最深的暗、木纹 |
| `color.gilt` | `#AE8C4B` | 金色点缀：壶钮、光斑 |
| `color.on-primary` | `#F8F2E3` | 最亮的高光与签名 |
| `color.on-inverse` | `#F3ECDB` | 暗底上的签名笔迹 |
| `color.text` | `#2A2018` | 画中的签名与小线 |

- **题材**：静物——瓶花、水果、衬布、陶罐、铜壶、面包；窗与窗光；海与小船。不要办公室、仪表盘、握手这类图库素材。
- **装框**：插画永远在画框里，框上叠 vignette、weave、varnish 三层质感。一个视图只有一幅主画，其余退后。
- **不用外链照片**（picsum、unsplash 都不用）；缺图时画一幅小色稿，或者放灰赭色块加展签。
- **头像**：正圆，灰蓝底（`color.primary-soft`）加深群青首字母。
- **图标**：1.5px 描边、圆头、单色（熟褐或灰褐），20–24px；当前激活或主操作用群青。任何地方都不用 emoji。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用无衬线做标题；不用 Inter、Roboto、system-ui、苹方做身份字体；不用 Georgia、Times 这类通用衬线。
- 不用纯黑做文字；不用纯白做表面；不用冷灰。
- 不用霓虹、荧光、外发光、玻璃拟态、渐变文字、高饱和底色。
- 不把油画做成「油画滤镜照片」——噪点滤镜堆不出笔触，笔触要一条一条画出来。
- 不用扁平矢量插画（均匀描边加纯色填充的那种）。
- 不引入第二种交互色相；颜料色（朱红、普蓝、赭石、灰绿、熟褐）不做按钮、链接、正文文字。
- 不用大圆角：全系统 0–4px，没有药丸，开关轨道也是 2px。
- 不要三个等宽卡片并排；不要居中 Hero；不要便当盒磁贴；文字不压画。
- 不编造统计数据与凑整的假数字；不用「张三 / Acme / Nexus」占位名；不用「标签 // 年份」格式。
- 不用「赋能 / 无缝 / 重塑 / 引领未来」套话；不用感叹号；不制造紧迫感（「限时」「错过再等一年」）。
- inverse 底上不放群青文字（对比只有 2.1:1）；暗处点缀用古金，文字用铅白。
- 不用圆形转圈加载；不用光秃秃的汉堡图标；不用 `100vh`（用 `min-height: 100dvh`）。
- 中文不做伪斜体；不做合成小型大写——字体里没有的特性不用。
- 阴影不带冷色；发丝线 1px，装饰性色标线不超过 2px。
