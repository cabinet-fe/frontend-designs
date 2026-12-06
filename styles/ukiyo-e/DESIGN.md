---
name: 浮世绘
en: Ukiyo-e
summary: 木版刷出的浮世：一道墨线，几块平涂的蓝，浪花卷起。
order: 14
dial:
  density: 5
  variance: 6
  motion: 3
color:
  bg: '#F5EFE2'
  surface: '#FBF7EB'
  surface-muted: '#EFE6D0'
  surface-strong: '#E4D5AE'
  keyline: '#332E27'
  text: '#2C2721'
  text-muted: '#6B6151'
  text-faint: '#9A8F7B'
  border: '#CBC0A6'
  primary: '#1F4E79'
  on-primary: '#F8F3E5'
  primary-hover: '#173C60'
  primary-soft: '#D8E1E9'
  on-primary-soft: '#1E3A57'
  accent-soft: '#B8402A'
  on-accent-soft: '#F8F3E5'
  success: '#45704B'
  danger: '#8E3438'
  danger-soft: '#EFD9D2'
  on-danger-soft: '#5C2225'
  inverse: '#2C2721'
  on-inverse: '#F5EFE2'
  indigo: '#223A70'
  saffron: '#C0973C'
  wisteria: '#9A87B5'
  pale-green: '#9DB489'
font:
  display: Shippori Mincho B1, Noto Serif SC Variable, Songti SC, STSong, SimSun, serif
  body: EB Garamond Variable, Noto Serif SC Variable, Songti SC, STSong, SimSun, serif
  label: Kaisei Decol, Noto Serif SC Variable, Songti SC, STSong, SimSun, serif
type:
  display: { font: display, size: 48px, weight: 900, line: 60px, tracking: 0.02em }
  h1: { font: display, size: 32px, weight: 900, line: 42px, tracking: 0.02em }
  h2: { font: display, size: 24px, weight: 700, line: 34px }
  h3: { font: display, size: 18px, weight: 700, line: 26px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 28px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 14px, weight: 600, line: 20px, tracking: 0.05em }
  label-caps: { font: label, size: 12px, weight: 600, line: 16px, tracking: 0.18em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 10vw, 7rem)
radius:
  sm: 0px
  md: 0px
  lg: 0px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 2px
shadow:
  card: '2px 2px 0 rgb(43 38 33 / 0.10)'
  float: '4px 4px 0 rgb(43 38 33 / 0.16)'
  control: '2px 2px 0 rgb(43 38 33 / 0.14)'
  control-hover: '3px 3px 0 rgb(43 38 33 / 0.20)'
  control-active: 'none'
control:
  height: 48px
  height-sm: 40px
  padding-x: 20px
  press: translate(2px, 2px)
  focus-width: 2px
  focus-offset: 3px
  label-transform: none
effect:
  grain: 0.07
  wood: 'repeating-linear-gradient(180deg, rgb(43 38 33 / 0.05) 0 1px, transparent 1px 8px)'
motion:
  fast: 160ms
  base: 300ms
  slow: 600ms
  ease: cubic-bezier(0.22, 0.9, 0.32, 1)
  cloud: 64s linear
---

# 浮世绘 · Ukiyo-e

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

江户的木版画工房。主版刻一道有粗细的墨线，几块色版按位置压上去：普鲁士蓝的浪、朱赤的日、黄土的霞，纸是胡粉刷过的和纸，凑近能看到木纹与纸纹。这套风格要做的就是一个这样的印刷品：平面、克制、带着「版」的痕迹，像一张贴在料理店门口的看板，而不是一块发光的屏幕。

关键词：木版、平涂、墨线、普鲁士蓝、图案、题签、季节感、印刷味。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 带状疏排。一条横向的「版面带」讲一件事，元素不拥挤也不空旷 |
| 变化 | 6 / 10 | 明确的非对称：5/7 分栏、题签卡不等宽错落、地平线高高横过画面 |
| 动效 | 3 / 10 | 「贴纸被放上去」。淡入加一点位移，之后基本静止；没有弹跳 |

**平面，是纪律也是身份。** 一切颜色都是平涂色块，边缘干净，不许柔光、不许大面积渐变；唯一的例外是浪头上那一指宽的晕染（见「插画与图像」）。深度不靠阴影的虚边，靠**错版的硬投影**：`shadow.card` 是 `2px 2px 0` 的方块影子，像同一块版多刷了一次、位置略偏，这是木版画特有的「重影」，也是这套风格唯一的立体感。

**主版墨线（keyline）。** `color.keyline` 是比 `color.text` 略深的墨色，专门画轮廓：题签卡的 2px 边框、插画的描边、导航与区块的分隔线。结构线有两种粗细——发丝级的 `color.border`（2px 淡墨）负责普通分隔，`color.keyline` 负责强调。一个视图里 keyline 线不要超过四五条，多了就不像版画、像表格。

**材质隐喻：和纸与木纹。** 不是玻璃、不是塑料。`effect.grain`（0.07）铺一层纸纹，`effect.wood` 是极淡的横向木纹线，用在大幅插画板上，模拟版木的纹路。没有高光，没有反光。

**语气。** 料理店卡片上的字：短句，季节感，克制。说「寒鰆正当时」，不说「极致新鲜」；说「周一定休」，不用感叹号。

## 2. 色彩

色版是有限的：一块墨版、两块蓝、一块朱、一块黄土，加上点睛的藤紫与薄绿。交互色只有一个——普鲁士蓝。

**纸与墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 胡粉白 | `#F5EFE2` | 页面画布。刷过胡粉的和纸，暖而不黄得过分 |
| `color.surface` | 纸白 | `#FBF7EB` | 题签卡、输入框、浮起的表面。比 bg 亮半档，代替纯白 |
| `color.surface-muted` | 淡黄土 | `#EFE6D0` | 悬停态、表头、安静的凹槽 |
| `color.surface-strong` | 黄土 | `#E4D5AE` | 填充型标签、进度轨道、骨架屏。黄土色版 |
| `color.border` | 淡墨线 | `#CBC0A6` | 发丝分隔线、题签的内框线 |
| `color.keyline` | 主版墨线 | `#332E27` | 强调框、插画描边、导航底线。深墨但不纯黑 |
| `color.text-faint` | 淡墨 | `#9A8F7B` | 占位符、禁用文字。对 bg 只有 2.8:1，凡是要读的内容不用它 |
| `color.text-muted` | 灰墨 | `#6B6151` | 次级文字、说明、标签。对 bg 5.3:1 |
| `color.text` | 墨 | `#2C2721` | 主文字。烧好的墨，不用纯黑 |

**唯一的交互色：普鲁士蓝**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 普鲁士蓝 | `#1F4E79` | 主按钮、链接、选中态、焦点环。进口的贝罗蓝，江户人叫它「柏林蓝」 |
| `color.on-primary` | 胡粉白 | `#F8F3E5` | 普鲁士蓝上的文字与图标 |
| `color.primary-hover` | 深蓝 | `#173C60` | 悬停时多刷一版，颜色加深而不是提亮 |
| `color.primary-soft` | 淡蓝 | `#D8E1E9` | 深一档的蓝底：柔和按钮、选中行、行动区底色 |
| `color.on-primary-soft` | 深靛 | `#1E3A57` | 淡蓝上的文字与图标 |

蓝上的文字只用胡粉白；蓝做的文字只放在纸色底上。

**印章红：高亮标签的「红底白字」**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 朱赤 | `#B8402A` | 印章式标签、「预约」等关键动作按钮、落款印。名字里带 soft 是 token 结构的要求，它其实是实打实的朱赤，对 bg 对比 4.98，白字直接压上去就是一枚印 |
| `color.on-accent-soft` | 胡粉白 | `#F8F3E5` | 朱赤上的文字。红底白字就是一枚印章，不要再叠描边 |

朱赤不做链接和选中态——那是普鲁士蓝的领地。悬停加深时落向 `color.danger`（苏芳），同一支红多刷一版。

**状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 若竹绿 | `#45704B` | 成功的文字与小图标，不做大面积填充 |
| `color.danger` | 苏芳红 | `#8E3438` | 错误与危险操作。比朱赤暗一档的深红，错误输入框、错误说明 |
| `color.danger-soft` | 苏芳淡 | `#EFD9D2` | 错误容器底 |
| `color.on-danger-soft` | 暗苏芳 | `#5C2225` | 苏芳淡上的文字 |

**反色（墨版整面刷）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 墨 | `#2C2721` | Toast、深色告示札。像一整块墨版刷出的小黑牌 |
| `color.on-inverse` | 胡粉白 | `#F5EFE2` | 墨底上的文字 |

**装饰色版：只画图案与插画，不碰交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.indigo` | 紺青 | `#223A70` | 插画里的远山、浪的第二层色 |
| `color.saffron` | 黄土 | `#C0973C` | 霞形云、秋叶、装饰带 |
| `color.wisteria` | 藤紫 | `#9A87B5` | 春天的图案、云、点缀。灰紫，不是荧光紫 |
| `color.pale-green` | 薄绿 | `#9DB489` | 夏天的图案、松叶、点缀 |

**阴影**永远是硬边方块影，带一点墨色透明度，绝不模糊：卡片 `shadow.card`，浮层 `shadow.float`，按钮 `shadow.control`。模糊投影会立刻毁掉版画的平面感。

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF` 做表面；大面积渐变（唯一例外是浪头的晕染）；紫蓝霓虹；荧光色；饱和度高于 80% 的粉彩；任何第二种交互色相。

## 3. 字体排印

三种声线，全是刻本的脸。

- **标题：`font.display`**。Shippori Mincho B1 先接管拉丁字母与数字，中文落到 Noto Serif SC Variable，再兜底系统宋体。字重 700–900：display 与 H1 用 900（粗宋，像看板上的大字），H2、H3 用 700。字距放宽 0.02em，让宋体的笔画透口气。Shippori 只含 JIS 字符，中文一律由 Noto Serif SC 或系统宋体接住，这是设计好的分层，不是缺陷。
- **正文：`font.body`**。EB Garamond 先排拉丁字母与数字（价格里的「1,600」很美），中文落 Noto Serif SC Variable 400–500。行高 1.75，一行不超过 60 字符，次级文字用灰墨。
- **标签与界面：`font.label`**。Kaisei Decol 是圆润的明治朝颜体，先排拉丁数字（按钮上的「OK」、价签），中文落宋体 600。标签 14px / 600 / 0.05em；眉标用 `type.label-caps`（12px / 600 / 0.18em 宽字距），像版画角落的小注记。
- **数字与价格**：价目、小票合计用 label 声线加 `font-variant-numeric: tabular-nums`；长数字与价格加 `overflow-wrap: anywhere`，窄屏不撑破版面。
- **竖排是这套风格的特权**：店名题签、季节短语可用 `writing-mode: vertical-rl`，配 700–900 宋体；一次只用一处，正文永远横排。

**禁用**：Inter、Roboto、system-ui 做身份字体；Times New Roman、Georgia 等系统衬线（EB Garamond 是指定字体，不在此列）；无衬线做标题；字重不足 700 的标题；渐变、描边、发光的文字。

## 4. 组件规范

- **按钮**：直角（`radius.control: 0`），高 48px（小号 40px），左右内边距 20px，label 声线。
  - 主按钮：普鲁士蓝底、胡粉白字。悬停加深到 `color.primary-hover`（多刷一版），硬投影从 `2px 2px` 变 `3px 3px`。
  - 印章按钮：朱赤底、胡粉白字，只给「预约」这类关键动作，一个视图最多一个。悬停落向苏芳红。
  - 次按钮：纸白底、2px 淡墨描边。柔和按钮：淡蓝底、深靛字。文字按钮：灰墨字，悬停变墨。
  - 按下 `translate(2px, 2px)`，影子同时收掉——像版被按进纸里。焦点是 2px 普鲁士蓝描边，向外 offset 3px。
- **题签卡**：本风格的主角。直角、纸白底、2px keyline 边框，内侧 7px 处再套一圈 1px 淡墨内框（`outline` 负 offset 实现），加 `shadow.card` 硬投影。内容内边距 24px 起步，不要让内容碰到内框。菜单、表单、小票都住题签卡里；三张并排时不等宽、上下错落。
- **输入框**：纸白底、2px 淡墨边、直角、高 48px。标签在上方（`type.label`，灰墨），辅助说明在下方（caption，灰墨），错误说明用苏芳红。不用浮动标签。
- **标签（Chip）**：直角小札。默认黄土底加墨字；选中用淡蓝底加深靛字；高亮就是朱赤底加胡粉白字的**印章**（`variant="highlight"`），「季限定」「腊月」这类词配它。
- **导航**：纸色底、2px keyline 下边线。左边字标（粗宋 + 一枚小朱印），宽屏中间三四个文字链接，右侧一枚印章按钮；窄屏收进带文字的「菜单」按钮。
- **Tabs**：文字选项，选中项下画 2px 普鲁士蓝短线，像版面里的朱线。用于午市/晚市、四季切换。
- **表格**：表头淡黄土底，行线 2px 淡墨，数字列用 label 声线。小票、价目用它。
- **Toast**：墨底胡粉白字的小黑札，直角，硬投影，前面可缀一枚朱点。
- **Alert**：直角框。info 用淡蓝底深靛字，danger 用苏芳淡底暗苏芳字，success 用纸白框加若竹点。
- **进度**：6px 黄土轨道、普鲁士蓝填充、直角。头像保留正圆——那是版画里的日轮。
- **加载**：骨架屏，直角，黄土底上朱色微光扫过（2.4s），不用圆形转圈。
- **空状态**：虚线墨框的告示札，一枚小图案、一句话、一个操作。「暂无数据」四个字禁止单独出现。

## 5. Hero 与版式

Hero 是一幅完整的版画，不是一段推销词。

- **全幅插画**：一幅只用本色板画的木版风 SVG 做成全宽横幅带，铺满版心；文字列（眉标、大标题、导语与按钮）横在画的上方。巨浪要有扑面的体量。插画有 2px keyline 画框和硬投影，像贴上去的一张印。
- **竖排题签挂画**：一幅白底细框的题签，`writing-mode: vertical-rl` 写店名，挂在插画的左上角（天空入海处），避开浪头的泡沫。题签是版画构图的一部分，是全站唯一允许压在图上的文字；除此之外，文字不压图。
- **横向带状构图**：每个区块是一条横向的「版面带」：区块头（竖排小签或眉标 + 标题）+ 一条内容带。地平线可以高——大的色块带横贯版面，天空只留窄窄一条。
- **图案带做分隔**：区块之间按「留白 → 青海波图案带 → 2px keyline」的顺序选用分隔。青海波用双层 radial-gradient 瓦片拼出，普鲁士蓝环、胡粉白心，只用蓝白两色，高度 64px 上下，不喧宾夺主。
- **克制的行动号召**：Hero 一主一次；单独的行动区只放一个主按钮，下面配一句周定休之类的实用小字。
- 版式规则：
  - **12 栏 CSS Grid**，5/7 或 7/5 分栏；题签卡区用 5/4/3 的不等宽列，第二、三张卡依次下沉，错落而不凌乱。禁用三个等宽卡片并排，禁用 `calc(33% - 1rem)` 这类百分比算术。所有网格子项 `min-width: 0`。
  - **版心**最大 1160px 居中；左右内边距手机 20px、平板 32px、桌面 64px。
  - **纵向节奏**：区块间距 `space.section`，内部 8px 基数，档位 8 / 16 / 24 / 32 / 48。
  - **全高区块**用 `min-height: 100dvh`，不用 `100vh`。
  - **零圆角**：全系统没有一处圆角，`radius` 六个键全为 0。唯一的圆是头像日轮。

## 6. 响应式

硬性要求：375px、768px、1440px 三个宽度都成立，任何宽度不出横向滚动。

- **900px 以下**：多栏全部塌成单栏。文字列与插画上下叠放；题签卡的错落取消，三张卡顺次直排；预约区与证言区的分栏合并；导航链接收进「菜单」按钮，宽屏链接与印章按钮隐藏。
- **600px 以下**：区块间距缩到 `clamp(3rem, 10vw, 4rem)`；题签卡只留店名大字，副题收起；通栏按钮；页脚塌成单列。
- **字号缩放**：display `clamp(2.1rem, 5vw, 3rem)`，H1 `clamp(1.75rem, 4vw, 2rem)`；正文不小于 14px，尽量 16px。
- **触控目标**：链接、Tabs、菜单项的最小命中区 44px。
- **插画**：SVG `max-width: 100%`，题签压图时用百分比定位，随画框等比缩放；窄屏优先保证题签完整可读，必要时收起副题，绝不裁掉店名。
- **长内容**：价格、小票数字加 `overflow-wrap: anywhere`；表格允许横向压缩行内文字，不出滚动条。

## 7. 动效

- **手感**：贴纸被放上去。入场 `opacity 0 → 1` 配 `translateY(6px → 0)`，300ms `motion.ease` 缓出，错落间隔 80ms。放好之后基本静止。
- **悬停是「多刷一版」**：色块加深（按钮落向 `primary-hover` / 苏芳），硬投影多出一像素；题签卡由基础组件抬起 2px、影子加深。160–300ms。
- **常驻微循环只有两处**：插画里的霞形云以 `motion.cloud`（64s linear）极慢横移，往返幅度不超过 60px；除此之外没有无限动画。没有弹跳、没有发光扫过、没有视差。
- **性能**：只动 `transform` 与 `opacity`；纸纹与木纹放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关闭，不写 JS 动画。

## 8. 插画与图像

- **风格**：木版浮世绘的平涂世界。有粗细变化的墨色主版线（描边 2–3px，`color.keyline`），色块边缘干净，透视扁平，地平线高。颜色只从本系统取。不要 3D、不要光效、不要动漫人物。
- **题材**：海与山、食物与器物、季节图案：大浪与泡沫爪、富士山、赤日、飞鸟、霞形云、青海波、麻叶纹、雪轮、落雁和菓子、押寿司。构图取「大浪 + 富士 + 朱日」的语汇，但不照搬任何名作的构图与商标。
- **允许的晕染（全站唯一一处）**：大浪的蓝可以用一个纵向 `linearGradient`，从 `#173C60` 晕到 `#1F4E79`，宽度不超过浪头顶部一指；其余一切色块都是平涂。SVG 里渐变与 clipPath 的 id 一律以 `ukiyo-e-` 开头。
- **SVG 里允许写死的色值**（必须属于色板，改色先改这里）：

| 色值 | 对应 token |
| :-- | :-- |
| `#F8F3E5` | `color.on-primary`（胡粉白，浪花泡沫与雪冠） |
| `#FBF7EB` | `color.surface` |
| `#1F4E79` | `color.primary`（普鲁士蓝浪身） |
| `#173C60` | `color.primary-hover`（晕染深端） |
| `#223A70` | `color.indigo`（远山、浪的第二层） |
| `#D8E1E9` | `color.primary-soft`（海面淡蓝） |
| `#B8402A` | `color.accent-soft`（朱赤日轮、落款印） |
| `#8E3438` | `color.danger`（苏芳，秋叶暗部） |
| `#C0973C` | `color.saffron`（霞云、秋叶） |
| `#9A87B5` | `color.wisteria`（春樱、云） |
| `#9DB489` | `color.pale-green`（松叶、夏图案） |
| `#2C2721` | `color.text`（墨） |
| `#332E27` | `color.keyline`（主版线） |
| `#6B6151` | `color.text-muted`（灰墨细部） |

- **题签**：白底（surface）、2px keyline 边、1px 内框、竖排文字，挂在插画左上，是插画的落款位。
- **落款印章**：正方形朱赤底、胡粉白字（一两字竖排），宽 32–44px，用在页脚与证言，替代引号、徽标这类装饰。全页最多两枚。
- **图案的实现**：青海波用双层 `radial-gradient` 瓦片（尺寸约 44×22px，第二层偏移半格）；麻叶纹、七宝纹可做小面积 SVG 印花，不放大面积底纹。
- **占位**：不放外链照片。需要占位头像就用朱赤或淡蓝底的字印（日轮）；需要占位图就画一幅小 SVG。
- **图标**：1.5–2px 描边、直角转折、单色（墨或灰墨），20–24px；只有激活态用普鲁士蓝。任何地方不用 emoji。

## 9. 反模式

- 不用渐变。浮世绘是平涂，唯一例外是浪头那一指宽的晕染。
- 不用任何圆角（`border-radius` 保持 0），不用模糊投影、光晕、玻璃拟态、霓虹。
- 不用紫蓝霓虹与荧光色；藤紫是灰调的，只做点缀。
- 不做日系动漫风：没有大眼角色、没有樱花粉渐变、没有气泡对话框。
- 不照搬名作构图或商标（《神奈川冲浪里》《赤富士》的构图都要重画）。
- 不要三个等宽卡片并排；题签卡必须不等宽、有错落。
- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不与水墨风混淆：这套没有大面积晕染、没有以留白为主角的构图、没有朱砂点睛；识别靠平涂、墨线、普鲁士蓝、图案与题签。
- 不用 Inter、Roboto、无衬线做标题；不用系统衬线（Times、Georgia）。
- 不用纯黑、纯白做表面；不用冷灰。
- 不引入第二种交互色相；朱赤只做印章，不做链接与选中。
- 不堆感叹号，不写「鲜掉眉毛」「匠心之作」这类口号，不用「赋能 / 无缝 / 重塑 / 引领未来」套话。
- 不编造统计数字与凑整假数字；菜单与小票里的价格是示例内容，仅此而已。
- 不用「张三 / Acme / Nexus」占位名，不用「标签 // 年份」格式。
- 没有填充性界面文字（「向下滚动探索」）、跳动箭头；没有圆形转圈加载；没有 `100vh`（用 `100dvh`）。
- 竖排只用于题签、小签与落款这类短字，正文永远横排；大幅竖排（如 Hero 店名题签）一屏只一处。
