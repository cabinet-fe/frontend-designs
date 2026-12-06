---
name: 吉卜力
en: Ghibli
summary: 夏天的风穿过稻田。云很低，光很软，什么都会好起来。
order: 10
dial:
  density: 3
  variance: 6
  motion: 5
color:
  bg: '#FBF8EF'
  surface: '#FFFEF8'
  surface-muted: '#F4EFDC'
  surface-strong: '#E9E1C6'
  text: '#2F4634'
  text-muted: '#66603F'
  text-faint: '#8F9C80'
  border: '#CBBB97'
  primary: '#2F6EA5'
  on-primary: '#FFFEF8'
  primary-hover: '#3F7FB4'
  primary-soft: '#D9E9F2'
  on-primary-soft: '#1C4967'
  accent-soft: '#F6D87A'
  on-accent-soft: '#5C451A'
  success: '#5E8B4B'
  danger: '#B84B36'
  danger-soft: '#F6DBC9'
  on-danger-soft: '#6E2B16'
  inverse: '#2F4634'
  on-inverse: '#FBF8EF'
  sky: '#A8D2EB'
  sky-deep: '#7CB4DB'
  cloud: '#FDFBF2'
  mist: '#C6DCE9'
  grass: '#94AF63'
  grass-deep: '#70904A'
  wheat: '#E4CB86'
  roof: '#7F9D80'
  wood: '#8B6B4F'
  night: '#243628'
font:
  display: '"Long Cang", "Klee One", "Yuanti SC", "PingFang SC", "Noto Sans SC Variable", "Microsoft YaHei", cursive'
  body: '"Yuanti SC", YouYuan, "M PLUS Rounded 1c", "PingFang SC", "Noto Sans SC Variable", "Microsoft YaHei", sans-serif'
  label: '"Yuanti SC", YouYuan, "M PLUS Rounded 1c", "PingFang SC", "Noto Sans SC Variable", "Microsoft YaHei", sans-serif'
type:
  display: { font: display, size: 52px, weight: 400, line: 64px }
  h1: { font: display, size: 36px, weight: 400, line: 46px }
  h2: { font: display, size: 26px, weight: 400, line: 36px }
  h3: { font: display, size: 20px, weight: 400, line: 30px }
  lede: { font: body, size: 18px, weight: 400, line: 31px }
  body: { font: body, size: 16px, weight: 400, line: 28px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 14px, weight: 500, line: 20px, tracking: 0.02em }
  label-caps: { font: label, size: 12px, weight: 500, line: 16px, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 10vw, 7rem)
radius:
  sm: 10px
  md: 14px
  lg: 18px
  xl: 26px
  field: 14px
  control: 999px
  card: 20px
border:
  width: 1.5px
shadow:
  card: '0 10px 24px -14px rgba(47, 70, 52, 0.16), 0 2px 4px rgba(47, 70, 52, 0.06)'
  float: '0 26px 48px -18px rgba(47, 70, 52, 0.22)'
  control: '0 2px 0 rgba(47, 70, 52, 0.12)'
  control-hover: '0 3px 0 rgba(47, 70, 52, 0.16)'
  control-active: '0 1px 0 rgba(47, 70, 52, 0.10)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 22px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
effect:
  grain: 0.05
motion:
  fast: 180ms
  base: 320ms
  slow: 640ms
  ease: cubic-bezier(0.22, 1, 0.36, 1)
---

# 吉卜力 · Ghibli

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

手绘动画电影里的一幕夏天：水彩刷出来的天空，边缘软软的积云压得很低，远山蒙着一层淡蓝的雾，稻子绿得发亮，锈绿的屋顶上晒着白床单。画面主体是「场景」而不是「图案」——界面像是从一整幅风景里裁下来的一块，而不是往白底上贴装饰。它是风格致敬，不是复刻：不用任何吉卜力作品的角色、名字或形象，只借那种「什么都会好起来」的光。

关键词：夏天、风、水彩、云、稻田、手绘线、怀旧、治愈、有生机。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 乡下的疏朗。一屏只讲一件事，元素之间留出能吹过风的地方 |
| 变化 | 6 / 10 | 风景的错落。全宽场景 Hero、左右交错的区块、四角不一致的手绘圆角。像田埂一样歪得有道理，不凌乱 |
| 动效 | 5 / 10 | 有风，但风不着急。云一直在飘、稻子一直在摆，幅度小到容易错过；交互快而柔 |

**手绘，而不是手抖。** 直线允许一点点不直（勾线、四角不一致的圆角、幅度小于 1° 的倾斜），但排版网格是齐的：版心居中、基线整齐、间距走刻度。「歪」只发生在画框和装饰上，不发生在文字对齐上。

**材质隐喻：水彩纸。** 不是玻璃、金属或塑料。没有高光、没有玻璃拟态、没有反光。质感来自两层：一层水彩纸纹（`effect.grain`，0.05，全页面常驻），和插画色块里半透明叠出来的笔触。阴影永远带苔绿色（`rgba(47, 70, 52, …)`），不用黑。

**语气。** 像朋友写信：温暖、具体、生活化，短句。说「蝉声连成一片」，不说「极致体验」。不卖萌，不用 emoji，不堆感叹号。

## 2. 色彩

明亮、自然、饱和适中。中性色全部偏暖偏绿——白是云的白、米白，绿是苔绿、稻绿，没有任何冷灰；交互色只有一个：晴空蓝。

**云与大地（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 云白 | `#FBF8EF` | 页面画布、默认底色。暖暖的云白，不是冷白 |
| `color.surface` | 米白 | `#FFFEF8` | 卡片、输入框、浮起的表面。全系统最亮的颜色，用它代替纯白 |
| `color.surface-muted` | 麦秆 | `#F4EFDC` | 悬停态、安静的凹槽、表头、画面里的浅色墙面 |
| `color.surface-strong` | 沙粒 | `#E9E1C6` | 填充型输入、默认标签、骨架屏、小路上的土色 |
| `color.border` | 淡木线 | `#CBBB97` | 发丝线：ui 组件自带的边框与分割线 |
| `color.text-faint` | 灰绿 | `#8F9C80` | 占位符、禁用、装饰性文字。对云白只有 2.7:1，凡是需要阅读的内容都不要用它 |
| `color.text-muted` | 橄榄褐 | `#66603F` | 次级文字、说明、标签。对云白 6.0:1 |
| `color.text` | 深苔绿 | `#2F4634` | 主文字、深色表面、手绘勾线的基色。全系统最深的颜色，不用纯黑 |

**交互色：晴空蓝**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 晴空蓝 | `#2F6EA5` | 主按钮、链接、选中态、焦点环。天空蓝往深里压一档的「果酱色」，对云白 5.1:1。淡天蓝不做交互色，交互永远用这个深蓝 |
| `color.on-primary` | 米白 | `#FFFEF8` | 晴空蓝上的文字与图标 |
| `color.primary-hover` | 上午蓝 | `#3F7FB4` | 主按钮悬停时略提亮 |
| `color.primary-soft` | 淡天蓝 | `#D9E9F2` | 浅色容器：选中行、柔和按钮、标签、CTA 面板的天空 |
| `color.on-primary-soft` | 深海蓝 | `#1C4967` | 淡天蓝上的文字与图标 |

淡天蓝上的文字只用深海蓝；晴空蓝上的文字只用米白；晴空蓝做的文字只放在云白、米白或淡天蓝上。

**阳光：只做背景，不参与交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 向日葵 | `#F6D87A` | 阳光底色：高亮卡片、进度轨道、插画里的太阳和窗光。不做按钮、链接、文字 |
| `color.on-accent-soft` | 蜂蜡褐 | `#5C451A` | 向日葵上的文字与图标 |

**状态：只用在文字、小图标和小色块上**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 草色 | `#5E8B4B` | 成功。只做提示条圆点和小图标，对云白 3.75:1，不要拿它当文字色 |
| `color.danger` | 番茄红 | `#B84B36` | 错误与危险操作的文字，对云白 4.8:1 |
| `color.danger-soft` | 番茄汽水 | `#F6DBC9` | 错误容器 |
| `color.on-danger-soft` | 陈醋 | `#6E2B16` | 番茄汽水上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 深苔绿 | `#2F4634` | 深色 toast、tooltip，插画里的夜空 |
| `color.on-inverse` | 云白 | `#FBF8EF` | 深苔绿上的文字、夜空里的星星 |

**风景色：只进插画，不进界面**（色值与用途见第 8 节）：`color.sky` `color.sky-deep` `color.cloud` `color.mist` `color.grass` `color.grass-deep` `color.wheat` `color.roof` `color.wood` `color.night`。界面组件永远不用它们，风景画永远只用色板里的颜色。

**阴影**永远带苔绿。卡片用 `shadow.card`，浮层用 `shadow.float`；按钮、标签这类「小木牌」用 `shadow.control` 三件套——一层 2px 的实心投影，悬停加厚、按下去变薄，像把木牌按进桌子。

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF` 做表面；冷灰（slate、zinc、蓝灰）；紫色；霓虹色；healing-warm 的柿子橙 + 蜜色组合；饱和度高于 80% 的强调色；任何第二种交互色相。

## 3. 字体排印

三种声线，都在「手写」这一边，但分工清楚：标题是毛笔随手写的，正文是圆珠笔慢慢写的，标签是铅笔规规矩矩写的。

- **标题：`font.display`**。中文由 Long Cang 承担——放松的楷书手写，故事感全在这里。栈里 Long Cang 在前，让中文标题自始至终一种笔迹；Klee One 排在后面补字。`weight` 只有 400：Long Cang 没有粗体，标题层级全靠字号（display 52 / H1 36 / H2 26 / H3 20），永不加粗。
- **正文：`font.body`**。中文按栈先落到系统圆体（macOS 的 Yuanti SC、Windows 的 YouYuan），保证一行中文自始至终一种笔迹；「M PLUS Rounded 1c」排在系统圆体之后，在没有圆体的环境里兜住拉丁字母与数字的圆润感；再往后是苹方与自托管的思源黑体。行高 1.7–1.75，一行最多 42 个汉字，次级文字用橄榄褐。字号：导语 18px、正文 16px、说明 14px。强调用晴空蓝或 500 字重，不用粗体。
- **标签与界面：`font.label`**。与正文同一套栈，用 500 字重。按钮、标签、导航 14px / 500 / 0.02em 字距；眉标用 `type.label-caps`（12px / 500 / 0.16em 字距），像画框下方的小字条。
- **族名要带引号**：栈里所有真实字体族名都写成带双引号的字符串（如 `"M PLUS Rounded 1c"`）——族名里出现以数字开头的词时，不加引号不是合法的 CSS 标识符，整条 `font` 声明会静默失效；serif、sans-serif、cursive 这类通用族不加引号。
- **日文字体的边界**：M PLUS Rounded 1c、Klee One 只覆盖 JIS 字符，简体中文必须落到栈前面的系统圆体或后面的思源黑体。日文字体只负责给拉丁字母与数字写出圆润的铅笔感，不要让它直接对着汉字。
- 散文里的数字用正文字体，开启等宽数字（`font-variant-numeric: tabular-nums`）；真正需要等宽的场景（时间表、价目）可以再用 label 声线加字距。
- 标题可以微微歪：整行 `rotate(-0.5deg)` 到 `rotate(0.5deg)`，像写在招牌上。一个页面最多歪一处，正文永远不歪。

**禁用**：Inter、Roboto、system-ui 做身份字体；黑体粗体大标题（含思源黑体的 700+ 做标题）；字重超过 500（正文强调允许 500）；渐变、描边、发光的文字。

## 4. 组件规范

- **按钮**：药丸形，高 48px（小号 40px），左右内边距 22px，label 声线 500。像一枚小木牌：
  - 主按钮：晴空蓝底、米白字，垫 `shadow.control`。悬停提亮到 `color.primary-hover`、投影加厚到 `shadow.control-hover`；按下 `scale(0.97)`、投影压薄到 `shadow.control-active`。焦点是 2px 晴空蓝描边、向外 offset 3px。一个视图里只有一个主按钮。
  - 次按钮：米白底加 1.5px 淡木线描边；或沙粒底加深苔绿文字。
  - 柔和按钮：淡天蓝底、深海蓝文字。
  - 文字按钮：橄榄褐文字，悬停加深到深苔绿。
- **卡片**：基础组件的卡片是米白「纸牌」——20px 圆角、1.5px 淡木线描边、`shadow.card`，内边距 24–32px。页面自制的展示画框（场景插画、证言、CTA）可以做「木头招牌」：描边换成深苔绿 30% 透明度的手绘线，四角圆角刻意不一致（例如 `28px 36px 30px 42px`），并给整块小于 1° 的倾斜。同一页面招牌式画框不超过三处。卡片只用来归组相关内容；能用留白就用留白。
- **输入框**：米白底，1.5px 淡木线描边，14px 圆角，高 48px。标签在上方（`type.label`，橄榄褐），辅助说明在下方（说明 14px，橄榄褐），错误说明在下方（番茄红）。不用浮动标签。
- **标签（Chip）**：药丸形。默认沙粒底加深苔绿文字；选中用淡天蓝底加深海蓝文字；高亮用向日葵底加深蜂蜡文字。
- **导航**：一块挂着的木牌。左边的字标用手写 display 声线加一枚小圆徽（徽里画一小栋房子或一丛稻子），中间四五个文字链接，右边一枚小号主按钮。宽屏是文字链接，窄屏收进带文字的菜单按钮（不要光秃秃的汉堡图标）。木牌底用米白或云白加 1.5px 手绘线，吸顶时底下压一条 1.5px 淡木线。
- **加载**：骨架屏，形状与布局完全一致，沙粒底加缓慢（2.4s）的向日葵微光扫过。不用圆形转圈。
- **空状态**：一幅小场景插画（一块空田、一把空椅子），一句像说话一样的文案，一个操作。不要只写「暂无数据」。
- **错误状态**：就地提示，句子语气，带着安抚（「这一晚已经被订走了，换一天试试。」）。番茄汽水容器加陈醋文字，并给出明确的恢复操作。不只用颜色区分，一定配上文字或图标。
- **Toast**：深苔绿底、云白文字（`color.inverse` / `color.on-inverse`），14px 圆角，`shadow.float`，前面带一枚草色或向日葵色的小圆点。语气像留张字条：「问出去了，看到信就回。」
- **分割线**：1.5px 淡木线。能用留白就不用分割线。
- **进度与滑块**：6px 沙粒轨道，晴空蓝填充。

## 5. Hero 与版式

Hero 是一整幅能走进去的风景，不是一张海报。

- **全宽场景 Hero**：一幅横构图的大插画铺满整块 Hero——天空占上半，下半是稻田、小屋、晾衣绳。标题落在天空的留白处，底下垫一团半透明的积云白（`color.cloud` 兑透明）保证可读；文字永远不压在复杂画面上，天空里只留云和一只鸟。
- **标题**：display 手写体，一句话，具体而温柔（「来住进夏天里。」）。不写口号，不堆感叹号。
- **行动号召**：Hero 里只放一枚主按钮加一行小字说明；后面区块里再出现次级链接。
- **特性区左右交错**：两栏 5/7 或 7/5，文字一栏、场景画框一栏，逐行交换方向；画框带轻微倾斜。禁用三个等宽卡片并排。
- **不重叠**：除了 Hero 里「标题落在天空留白」这一处设计，任何文字不压在插画上。`z-index` 只给导航、弹窗和遮罩用。
- **不要填充文字**：不要「向下滚动探索」、滚动箭头、跳动的箭头。

版式规则：

- **网格优先**。12 栏 CSS Grid，分栏走 5/7、7/5、4/8。不用 flexbox 的百分比算术（禁用 `calc(33% - 1rem)` 这类写法）。网格子项一律 `min-width: 0`。
- **版心**最大 1200px 居中。左右内边距：手机 20px、平板 32px、桌面 64px（`--gutter: clamp(20px, 4vw, 64px)`）。
- **纵向节奏**：区块间距用 `space.section`，块内走 8px 档位（8 / 16 / 24 / 32 / 48 / 64）。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。Hero 高度用 `clamp(560px, 92dvh, 900px)` 这类上限，不要无条件铺满。
- **圆角语言**：控件用药丸，输入框 14px，卡片 20px，画框 26px 或四角不一致的手绘圆角。没有尖角。
- **手绘线的来处**：界面里的深色勾线用 `color-mix(in srgb, var(--color-text) 30%, transparent)` 这类派生变量，和插画里 1.5–2px 的勾线是一支笔画的。

## 6. 响应式

硬性要求：每个屏幕都要在 375px、768px、1440px 三个宽度下成立，任何宽度都不出现横向滚动。

- **900px 以下**：Hero 的文字层从场景上方挪出来，变成「文字在上、插画在下」的单栏；场景装进圆角画框，`aspect-ratio` 固定、SVG `max-width: 100%`，不生硬裁切。所有多栏布局塌成单栏，交错区恢复先文后图。叠放的按钮通栏。
- **任何宽度**：网格子项 `min-width: 0`；长英文、日期、邮箱处 `overflow-wrap: anywhere`；SVG 一律 `max-width: 100%`。场景 SVG 用 `preserveAspectRatio="xMidYMid slice"` 配合固定高度裁切左右，重点内容（房子、路径）放在画面中央 60% 以内。
- **字号缩放**：display `clamp(2.5rem, 7vw, 3.25rem)`，H1 `clamp(1.9rem, 4vw, 2.25rem)`。正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px。
- **导航**：900px 以下链接收进带文字的菜单按钮，菜单面板用米白底加手绘线，像翻开的小本子。

## 7. 动效

一切动效的母题是**风**：慢、柔、不停，但从不大惊小怪。

- **手感**：快交互 180ms（`motion.fast`），一般过渡 320ms（`motion.base`），氛围循环 640ms 以上（`motion.slow`）。缓出统一 `cubic-bezier(0.22, 1, 0.36, 1)`，不用线性，不用弹跳。
- **常驻微循环（风一直在吹）**：
  - 云慢慢横飘：`translateX` 20–40px，20–40s 一来一回，各云错开延迟；
  - 稻田摆动：整块田以底部为轴 `rotate` 1–2°，7–10s；
  - 床单在晾衣绳上摆：以挂点为轴 `rotate` 约 2°，4–6s；
  - 光斑与萤火虫闪烁：`opacity` 0.15 到 1，2–4s，各自错开；
  - 夜空星星极轻微地眨眼。
- **入场**：标题、导语、按钮自下而上 14px 淡入，间隔 80ms 错开一次；区块插画跟随其文字一起出现。只在挂载时播一次，不随滚动重播。
- **悬停**：卡片被风掀起 2px、阴影换 `shadow.float`；按钮投影加厚；插画内的局部（鸟、床单）可以加一档幅度。
- **性能**：只动 `transform` 与 `opacity`。水彩纸纹放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关闭，不自写 JS 动画。

## 8. 插画与图像

插画是这套风格的主角。**画面主体是场景：天空、田野、房子、生活里的小物**（晾晒的床单、旧木门、一只鸟、一碗粥），不是图案、不是角色。

- **画法**：水粉 / 水彩的平面插画。形状圆润、边缘柔和，勾线 1.5–2px、深色略透明（深苔绿兑透明），线条允许一点点不直。色块里用同色系半透明叠一层做笔触（例如稻田上叠 `color.grass-deep` 的横向笔触），远处一律加雾——远山、远树用 `color.mist` 压低对比，做出空气透视。
- **题材**：夏天的乡间。积云、稻田、锈绿屋顶的小屋、晾衣绳、小路、鸟、蜻蜓、萤火虫、星空、一桌早饭。不画城市、办公室、仪表盘，不画任何吉卜力作品的角色、名字、场景复刻。
- **装框**：大幅场景可以全宽出血；小场景装进圆角画框（`radius.xl` 或四角不一致的手绘圆角），框内 `aspect-ratio` 固定。一个区块只放一幅插画。
- **只从色板取色**。SVG 里允许写死色值，但必须全部出自下面的表；半透明叠色、渐变两端也都取自表内颜色。渐变与 clipPath 的 id 以 `ghibli-` 开头。
- **占位图**：不用外链图片。需要占位时画一幅小场景 SVG，或垫 `color.surface-muted` 色块加一句文案；头像用淡天蓝底的首字母。
- **图标**：1.5px 描边、圆头圆角、单色（橄榄褐或深苔绿），20–24px；当前激活或主操作的图标用晴空蓝。任何地方都不用 emoji。

**插画色板**（界面组件不使用这些颜色）：

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.sky` | 天空蓝 | `#A8D2EB` | 白天的天空主体 |
| `color.sky-deep` | 高天蓝 | `#7CB4DB` | 天空渐变的顶端、深一点的远空 |
| `color.cloud` | 积云白 | `#FDFBF2` | 云、床单、米、汤碗；标题后的柔光也用它 |
| `color.mist` | 雾蓝 | `#C6DCE9` | 空气透视：远山、远树、云的阴影 |
| `color.grass` | 稻绿 | `#94AF63` | 稻田、草地、树叶的亮部 |
| `color.grass-deep` | 田深绿 | `#70904A` | 稻田的笔触、树影、山脚 |
| `color.wheat` | 麦黄 | `#E4CB86` | 小路、稻草人、麦秆、天顶的太阳 |
| `color.roof` | 锈绿 | `#7F9D80` | 锈绿的铁皮屋顶、屋顶的水箱 |
| `color.wood` | 暖木 | `#8B6B4F` | 木墙、门框、桌椅、晾衣绳的柱子 |
| `color.night` | 夜山 | `#243628` | 夜景里的剪影、夜空的深端 |

界面中性色也常进画面：`color.bg`（云白）、`color.surface`（米白）、`color.surface-muted`（麦秆）、`color.surface-strong`（沙粒）、`color.primary-soft`（淡天蓝：字标徽记里的天空）、`color.accent-soft`（向日葵：太阳、窗光、萤火虫）、`color.primary`（晴空蓝：天空的深端）、`color.inverse`（深苔绿：夜空）、`color.on-inverse`（星星）、`color.text`（勾线与剪影）、`color.text-muted`（次级勾线）、`color.text-faint`（灰绿：早饭的热气）、`color.border`（浅色勾线）、`color.danger`（番茄红：蜻蜓、水桶）、`color.on-danger-soft`（陈醋：红色器物的暗部）。

## 9. 反模式

- 不使用吉卜力作品的角色、名字、标志或场景复刻（无脸男、龙猫、千与千寻……都不出现）。
- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用 3D 渲染、等距视图、渐变金属质感；不用赛博霓虹、发光描边、深底荧光。
- 不用锐利几何：没有尖角、没有 0px 圆角、没有硬边的色块拼贴。
- 不用无纹理的扁平矢量：大色块要叠笔触，页面要有水彩纸纹；不要 PowerPoint 剪贴画。
- 不用黑体粗体大标题；display 不加粗，字重不超过 500。
- 不用纯黑、纯白做表面、冷灰、紫色、第二种交互色相；不用 healing-warm 的柿子橙 + 蜜色。
- 淡彩（淡天蓝、向日葵）不做按钮和链接，交互永远用晴空蓝。
- 不要三个等宽卡片并排；不要便当盒磁贴；不要居中 Hero（全宽场景 Hero 例外，标题落在天空留白处）。
- 文字不压在复杂画面上；不用「标签 // 年份」格式。
- 不要填充性界面文字（「向下滚动探索」「上滑查看」）、滚动箭头、跳动的箭头。
- 不用通用占位名（张三、Acme、Nexus）；不编造统计数据与凑整的假数字，没有真实数据就用 `[指标]` 占位；不要「关键数据」这类板块。
- 不用 AI 味套话（「赋能」「无缝」「重塑」「引领未来」）；不堆感叹号；不制造紧迫感（「限时」「错过再等一年」）。
- 界面取值只用 CSS 变量；写死的色值只允许出现在 SVG 里，且必须出自第 8 节的色板表。
- 不用圆形转圈加载；不用光秃秃的汉堡图标；不用 `100vh`（用 `min-height: 100dvh`）。
