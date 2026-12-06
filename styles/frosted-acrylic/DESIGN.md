---
name: 磨砂亚克力
en: Frosted Acrylic
summary: 光透过磨砂面板，散成一团柔雾。层与层之间，看得见，摸不透。
order: 13
dial:
  density: 4
  variance: 5
  motion: 4
color:
  bg: '#EDF1F4'
  surface: 'rgb(255 255 255 / 0.62)'
  surface-muted: 'rgb(255 255 255 / 0.45)'
  surface-strong: 'rgb(228 236 241 / 0.8)'
  text: '#233036'
  text-muted: '#57676F'
  text-faint: '#8E9FA8'
  border: 'rgb(255 255 255 / 0.55)'
  edge: 'rgb(255 255 255 / 0.9)'
  primary: '#0E756C'
  on-primary: '#F1FAF8'
  primary-hover: '#12877B'
  primary-soft: '#CFE2E1'
  on-primary-soft: '#0A4B45'
  accent-soft: '#F4E3D8'
  on-accent-soft: '#7A3F16'
  glow-mint: '#C7EFE0'
  glow-peach: '#FFDCC3'
  glow-sky: '#C9E3F8'
  success: '#2E7D5F'
  danger: '#B7453E'
  danger-soft: '#F2D9D6'
  on-danger-soft: '#64201C'
  inverse: '#26313A'
  on-inverse: '#F2F7F9'
font:
  display: Outfit Variable, Noto Sans SC Variable, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif
  body: Manrope Variable, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif
  label: Manrope Variable, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif
type:
  display: { font: display, size: 48px, weight: 400, line: 56px }
  h1: { font: display, size: 34px, weight: 400, line: 42px }
  h2: { font: display, size: 24px, weight: 500, line: 32px }
  h3: { font: display, size: 18px, weight: 500, line: 26px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 14px, weight: 600, line: 20px, tracking: 0.08em }
  label-caps: { font: label, size: 12px, weight: 600, line: 16px, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 9vw, 6.5rem)
radius:
  sm: 10px
  md: 16px
  lg: 20px
  xl: 28px
  field: 16px
  control: 999px
  card: 24px
border:
  width: 1px
shadow:
  card: 'inset 0 1px 0 rgb(255 255 255 / 0.9), inset 0 0 0 1px rgb(255 255 255 / 0.35), 0 2px 6px -2px rgba(35, 48, 54, 0.08), 0 16px 40px -20px rgba(35, 48, 54, 0.22)'
  float: 'inset 0 1px 0 rgb(255 255 255 / 0.9), inset 0 0 0 1px rgb(255 255 255 / 0.35), 0 2px 8px -2px rgba(35, 48, 54, 0.08), 0 28px 56px -24px rgba(35, 48, 54, 0.28)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 3px
effect:
  surface: blur(24px) saturate(160%)
  grain: 0.03
motion:
  fast: 200ms
  base: 280ms
  slow: 360ms
  ease: 'cubic-bezier(0.33, 1, 0.68, 1)'
  drift: 28s
---

# 磨砂亚克力 · Frosted Acrylic

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一块磨砂亚克力板，由四颗小螺柱架在墙前。板后面亮着几团 colored 光，透过哑光的板面，散成看不见边界的柔雾；板的上缘接住一线光，成了整块板唯一锋利的地方。这套风格要做的就是这种「物」：安静、精致、现代，摸得到厚度，但看不透内里。

关键词：柔雾、半透明、亮边、螺柱、层叠、厚度、安静。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 留白从容，但组件可以成组出现。一屏一个主面板，面板内部允许密一档 |
| 变化 | 5 / 10 | 层与层错位叠放、区块左右交错。非对称，但不凌乱 |
| 动效 | 4 / 10 | 光斑缓慢漂移，面板悬停轻轻上浮。无弹跳，无炫技 |

**材质隐喻：磨砂亚克力。** 半透明、哑光、均匀柔光扩散。没有镜面高光，没有彩虹边缘，没有玻璃拟态的炫彩。锋利只有一处：顶缘那 1px 亮边（`color.edge`），像切面接住的光。面板不是贴在页面上的，是「架」起来的——多层柔和投影给出厚度，四角可以加螺柱装饰。板面有一层几乎看不见的磨砂颗粒（`effect.grain` = 0.03，底座自动铺），它是哑光的来由，不许再叠加别的纹理。

**颜色来自光，不来自板。** 板面接近白（半透明的白叠在浅雾灰上），色彩全部来自板背后的光源：薄荷、蜜桃、天蓝三团光斑（`color.glow-*`），永远垫在面板后面，永远不做前景。

**语气。** 安静、干净、像一份好读的产品说明。短句，少形容词，不制造紧迫感，不用感叹号。

## 2. 色彩

画布是浅雾灰，面板是半透明的白，颜色都在板后的光里。这套只做浅色（深色玻璃是另一套风格的事）。

**雾灰与板面（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 雾灰 | `#EDF1F4` | 页面画布。光斑垫在它上面，面板浮在它上面 |
| `color.surface` | 磨砂板 | `rgb(255 255 255 / 0.62)` | 卡片、输入框、导航、浮层——一切面板。半透明的白，配 `effect.surface` 磨出柔雾；下面的雾灰足够浅，文字实读对比度只升不降 |
| `color.surface-muted` | 薄雾 | `rgb(255 255 255 / 0.45)` | 悬停态、次级面板、表头。比板面更透一层 |
| `color.surface-strong` | 厚雾 | `rgb(228 236 241 / 0.8)` | 填充态：默认标签底、开关未选中轨道、进度轨道、骨架屏 |
| `color.border` | 白雾线 | `rgb(255 255 255 / 0.55)` | 面板描边与分割线。半透明的亮线，不是灰线 |
| `color.edge` | 亮边 | `rgb(255 255 255 / 0.9)` | 面板顶缘的接光亮边（`inset 0 1px 0`），全系统唯一「锋利」的元素 |
| `color.text-faint` | 雾岩 | `#8E9FA8` | 占位符、禁用文字、装饰。对雾灰约 2.7:1，低于 4.5 是允许的，但只给不需要阅读的内容 |
| `color.text-muted` | 青灰 | `#57676F` | 次级文字、说明、标签 |
| `color.text` | 石板青 | `#233036` | 主文字。带一点青的深灰，不用纯黑 |

半透明的 surface 不是偷懒：面板必须留透明度，后面的光才能透出来，磨砂才有意义。凡是文字坐上去的表面，实际亮度都高于雾灰画布，所以对比度只会更好。

**主色：压深的青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 深青 | `#0E756C` | 主按钮、链接、选中态、焦点环。teal 压深一档，刻意避开紫与蓝紫 |
| `color.on-primary` | 云白 | `#F1FAF8` | 深青上的文字与图标 |
| `color.primary-hover` | | `#12877B` | 主按钮悬停时略提亮，像光挪近了一点 |
| `color.primary-soft` | 青雾 | `#CFE2E1` | 主色低透明度叠在雾灰上的等效实色：选中标签、柔和按钮、info 提示条 |
| `color.on-primary-soft` | 墨青 | `#0A4B45` | 青雾上的文字与图标 |

深青是板后最沉的一团光，负责所有「可以按、可以选」的地方。深青上的文字只用云白。

**环境光：蜜桃，只做背景**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 蜜桃雾 | `#F4E3D8` | 蜜桃色低透明度的等效实色：高亮标签、骨架屏的微光。不做按钮、链接、图标 |
| `color.on-accent-soft` | 焦糖 | `#7A3F16` | 蜜桃雾上的文字与图标 |

**背景光斑：只垫在面板后面**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.glow-mint` | 薄荷光 | `#C7EFE0` | 背景光斑。阅读、清晨、安静的时段 |
| `color.glow-peach` | 蜜桃光 | `#FFDCC3` | 背景光斑。晚餐、暖调的时刻 |
| `color.glow-sky` | 天蓝光 | `#C9E3F8` | 背景光斑。影院、夜晚的余光 |

三团光做成大而柔的径向渐变，缓慢漂移。它们是背景光，不做按钮、文字、边框；永远在面板后面，不压在文字正下方。

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 苔绿 | `#2E7D5F` | 成功的圆点与小图标 |
| `color.danger` | 陶红 | `#B7453E` | 错误文字、危险操作 |
| `color.danger-soft` | 暖雾红 | `#F2D9D6` | 错误容器：低透明度红底叠雾灰的等效实色 |
| `color.on-danger-soft` | 深赭 | `#64201C` | 暖雾红上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 石墨 | `#26313A` | 深色 toast、tooltip |
| `color.on-inverse` | 云白 | `#F2F7F9` | 石墨上的文字 |

**阴影**是面板厚度的一部分：第一层永远是亮边（`inset 0 1px 0` 的白），外圈才是带石板青墨色的多层柔影。`shadow.card` 给静态面板，`shadow.float` 给悬浮与悬停。全部大模糊、低不透明度，没有锐利硬阴影。按钮一律不带投影——厚度感只留给面板，按钮靠颜色与按下位移区分自己，文字按钮才像文字。

**禁用的颜色**：纯黑 `#000000`；不透明的纯白做面板（面板必须留透明度）；紫色与蓝紫渐变；彩虹边缘；镜面高光；霓虹色；与深青抢戏的第二种交互色相；深色画布。

## 3. 字体排印

三种声线，都安静。

- **标题：`font.display`**。Outfit 是几何感很强的无衬线，圆头、安静、带一点产品的精密气。只用 400–500 字重，层级靠字号：display 48px、H1 34px、H2 24px、H3 18px。中文落到思源黑体或苹方，跟 Outfit 的几何感接得上。标题短，一口气读完。
- **正文：`font.body`**。Manrope 400，强调 600。行高 1.6 以上，一行最多 65 个字符，次级文字用青灰。字号：导语 18px、正文 16px、说明 14px。中文由苹方、思源黑体接管。
- **标签与界面：`font.label`**。Manrope 600、14px、0.08em 字距——字距是这套的界面指纹，按钮和导航都带一点呼吸感。眉标用 `type.label-caps`（12px / 600 / 0.14em），放在标题上方交代「这里是什么」。
- **数字**：读数类数字（色温、百分比）用 display 字体放大，并开 `font-variant-numeric: tabular-nums`；正文里的数字用正文字体。只有真正的代码才用等宽。
- **禁用**：Inter、Roboto、system-ui 做身份字体；通用衬线（Times、Georgia）；字重超过 600；渐变、描边、发光的文字；正文全大写。

## 4. 组件规范

- **按钮**：药丸形，高 48px（小号 40px），左右内边距 22px，`type.label` 字阶。一律不带投影：文字按钮是透明的，任何投影都会把它变回一颗凸起的药丸。
  - 主按钮：深青底、云白字。悬停提亮到 `color.primary-hover`；按下下沉 1px（`control.press`），像轻轻按进亚克力。
  - 次按钮：磨砂白底（`color.surface`）加白雾线，悬停变薄雾。
  - 柔和按钮：青雾底、墨青字。
  - 文字按钮：青灰字，悬停加深到石板青。
  - 焦点是 2px 深青描边、向外 offset 3px。一个视图里只有一个主按钮。
- **卡片**：一块磨砂板——`color.surface` 底 + 白雾线描边 + `shadow.card`（亮边是第一层）+ `effect.surface` 磨砂。24px 圆角，内边距 24–32px。四角可加螺柱：雾岩色小圆点，顶上一点白高光。悬停上浮 4px、阴影换 `shadow.float`。卡片只用来归组，列表用留白与白雾线。
- **输入框**：磨砂白底、白雾线、16px 圆角、高 48px。标签在上方（`type.label`，青灰），辅助说明在下方，错误说明用陶红。不用浮动标签。
- **标签**：药丸形。默认厚雾底石板青字；选中青雾底墨青字；高亮蜜桃雾底焦糖字。
- **导航**：一块悬浮的磨砂条——sticky 吸顶、与页面边缘留缝、`color.surface` 底 + `effect.surface` + `shadow.float`。左边字标，中间四五个文字链接，右边一个小药丸主按钮。底部不加分割线，投影就是它的边界。
- **加载**：骨架屏，形状与布局完全一致，厚雾底加缓慢（2.4s）的蜜桃微光扫过。不用圆形转圈。
- **空状态**：一块小磨砂面板，一句短话，一个操作。不要只写「暂无数据」。
- **错误状态**：暖雾红底、深赭字，句子语气，给明确的恢复操作（「这次没发出去，再试一次。」）。不只靠颜色，配上文字或图标。
- **Toast**：石墨底、云白字（`color.inverse` / `color.on-inverse`），16px 圆角，`shadow.float` 加 `effect.surface`。
- **分割线**：白雾线 1px。能用留白就不用线。
- **进度与滑块**：6px 厚雾轨道，深青填充，圆头。

## 5. Hero 与版式

**签名构图：两块磨砂面板前后错位叠放。** 后面一块是产品界面卡（大），前面一块小面板露出一个当前读数（小），错位 24–48px，压在后面那块的角上。两层之间透出后面的光，这就是「看得见，摸不透」。面板都水平架设，不旋转。

- **背景光**：Hero 后面 2–3 团 `glow-*` 光斑，大而柔，缓慢漂移。光斑是舞台灯，内容是演员，别让光抢戏。
- **非对称**：文字列（5/12）挨着面板列（7/12），或反过来。禁用居中 Hero。
- **标题**：display 字体，一到两行，短句（「光，可以更柔一点。」）。不喊口号。
- **克制行动号召**：Hero 里只放一个主按钮。
- **不要填充文字**：不要「向下滚动探索」、滚动箭头、跳动的箭头。
- **不重叠**：层叠构图只发生在面板与面板之间；文字永远在自己的面板或画布上，不压图，不压光斑最浓处。

版式规则：

- **网格优先**：12 栏 CSS Grid，用 5/7、7/5 分栏；特性区左右交错。不用 flexbox 百分比算术（禁 `calc(33% - 1rem)` 这类写法）。
- **版心**最大 1200px 居中。左右内边距：手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`。8px 基础单位，档位 8 / 16 / 24 / 32 / 48 / 64。
- **层与层**：面板是唯一的「盒子」。面板内部不再套面板（签名构图里的小读数面板除外，它就是「层」的一部分）。`z-index` 只给导航和浮层。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。
- **圆角语言**：可交互的东西用药丸（`radius.control`），小角标等小元素 10px（`radius.sm`），输入框与提示条 16px（`radius.md` / `radius.field`），小面板 20px（`radius.lg`），卡片 24px（`radius.card`），大画板与区块容器 28px（`radius.xl`），头像是正圆。没有尖角。

## 6. 响应式

硬性要求：375px、768px、1440px 三个宽度都成立，任何宽度不出横向滚动。

- **768px 以下**：多栏塌成单栏，文字与面板上下叠放。签名构图保留——前后两块板改成上下错位（负 margin 继续压角），挤不下时才完全分开。叠放的主按钮通栏。区块间距缩到 `clamp(3rem, 10vw, 4rem)`。
- **网格子项一律 `min-width: 0`**；长英文与数字（读数、邮箱）加 `overflow-wrap: anywhere`；SVG `max-width: 100%`。
- **字号缩放**：display `clamp(2.25rem, 5vw, 3rem)`，H1 `clamp(1.75rem, 4vw, 2.125rem)`。正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px，包括列表里的复选框行。
- **导航**：链接收进带文字的菜单按钮（文字加图标），不用光秃秃的汉堡图标；菜单面板本身就是一块磨砂板。
- **光斑**：缩小、漂移幅度减小，但不消失——夜里也得有光。

## 7. 动效

- **手感**：柔和、无弹跳。时长 200–360ms，缓出 `cubic-bezier(0.33, 1, 0.68, 1)`。不用线性，不用弹性曲线。
- **常驻微循环**：光斑缓慢漂移（`motion.drift` = 28s，位移只有百分之几）、面板悬浮呼吸（上下 4px、8–12s）、骨架屏的蜜桃微光。幅度小到容易错过，周期长到让人安心。
- **错落入场**：列表与面板挂载时级联出现一次，间隔 60–80ms，向上 12px 淡入。不随滚动重播。
- **悬停**：卡片上浮 4px、阴影从 `shadow.card` 换成 `shadow.float`；按钮提亮。
- **按下**：下沉 1px，阴影收进板内。是「按进亚克力」，不是「弹起来」。
- **性能**：只动 `transform` 与 `opacity`。光斑放在 `pointer-events: none` 的层里。`prefers-reduced-motion` 由底座统一关掉，不另写 JS。

## 8. 插画与图像

- **风格**：光的剖面图。平面、安静、带一点建筑制图气质：大圆角矩形是板，一团团径向渐变是光，小圆点是螺柱。不画 3D 渲染，不画光亮的科技感矢量图。
- **母题**：面板 + 亮边 + 螺柱 + 光斑。插画和界面共享同一套零件，一看就是一家人。
- **颜色**：只用本系统色板。SVG 里允许写死的色值：薄荷光 `#C7EFE0`、蜜桃光 `#FFDCC3`、天蓝光 `#C9E3F8`、白系 `rgb(255 255 255 / 0.35–0.9)`（板面、亮边、光池）、螺柱与细节用雾岩 `#8E9FA8`、投影用 `rgb(35 48 54 / 0.16–0.18)`（石板青的墨）。除此之外不得引入新色。
- **渐变与 `clipPath` 的 id 一律以 `frosted-acrylic-` 开头**，避免与页面其它 SVG 冲突。
- **装框**：面板插画自带「框」（板本身就是框）；放在版心内，不满屏出血。一个视图一幅主插画，作为视觉锚点。
- **占位图**：不用外链图片（不用 picsum / unsplash），一律内联 SVG。
- **图标**：1.5px 描边，圆头圆角，单色（青灰或石板青），20–24px；激活与主操作才用深青。任何地方不用 emoji。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用紫色、蓝紫渐变、霓虹色；不引入第二种与深青抢戏的交互色相。
- 不做彩虹边缘、镜面高光、炫彩玻璃拟态——亮边只有顶缘那 1px。
- 不做深色底；整套只有浅雾灰画布。
- 不用锐利硬阴影（小模糊、大偏移、高不透明度的黑影）；阴影必须大模糊、低不透明度、带石板青墨色。
- 不用纯黑文字；不用 100% 不透明的白做面板——面板必须留透明度，否则磨砂没有意义。
- 不用 Inter、Roboto、system-ui 做身份字体；display 字重不超过 500；不用渐变或发光文字。
- 不要三个等宽卡片并排；不要居中 Hero；不要便当盒磁贴。
- 面板不旋转堆叠；文字不压图，不压光斑最浓处。
- 光斑三色只做背景光，不做按钮、链接、文字色。
- 不编造统计数据；不用凑整的假数字；不用「张三 / Acme / Nexus」占位名；不用「标签 // 年份」格式。
- 不用 AI 套话（「赋能」「无缝」「重塑」「引领未来」）；不用感叹号；不制造紧迫感。
- 不要填充性界面文字（「向下滚动探索」）、滚动箭头、跳动的箭头。
- 不用圆形转圈加载；不用光秃秃的汉堡图标；不用 `100vh`（用 `100dvh`）。
- `text-faint` 不用于需要阅读的内容；半透明 surface 的后面不许垫深色。
