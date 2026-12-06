---
name: 瑞士国际主义
en: Swiss International
summary: 网格、无衬线、红黑白。秩序本身就是设计。
order: 2
dial:
  density: 5
  variance: 5
  motion: 2
color:
  bg: '#FAFAF7'
  surface: '#FFFFFF'
  surface-muted: '#F1F1EC'
  surface-strong: '#DEDED7'
  text: '#141414'
  text-muted: '#56554E'
  text-faint: '#9C9C93'
  border: '#D8D8D1'
  rule: '#141414'
  primary: '#C8120A'
  on-primary: '#FFFFFF'
  primary-hover: '#A50E05'
  primary-soft: '#F9E1DC'
  on-primary-soft: '#5C120A'
  accent-soft: '#EFEFE9'
  on-accent-soft: '#141414'
  success: '#1F5B37'
  danger: '#7E1A10'
  danger-soft: '#F4DDD6'
  on-danger-soft: '#4E130A'
  inverse: '#141414'
  on-inverse: '#FAFAF7'
font:
  display: Archivo Variable, Noto Sans SC Variable, PingFang SC, Microsoft YaHei, sans-serif
  body: Archivo Variable, Noto Sans SC Variable, PingFang SC, Microsoft YaHei, sans-serif
  label: Archivo Variable, Noto Sans SC Variable, PingFang SC, Microsoft YaHei, sans-serif
type:
  display: { font: display, size: 56px, weight: 700, line: 60px, tracking: '-0.03em' }
  h1: { font: display, size: 40px, weight: 700, line: 46px, tracking: '-0.02em' }
  h2: { font: display, size: 28px, weight: 600, line: 36px, tracking: '-0.01em' }
  h3: { font: display, size: 20px, weight: 600, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 13px, weight: 400, line: 20px }
  label: { font: label, size: 14px, weight: 600, line: 20px, tracking: 0.02em }
  label-caps: { font: label, size: 12px, weight: 600, line: 16px, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(5rem, 11vw, 8.5rem)
radius:
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 1px
  width-strong: 4px
shadow:
  card: 'none'
  float: 'none'
control:
  height: 48px
  height-sm: 40px
  padding-x: 20px
  press: 'none'
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 120ms
  base: 200ms
  slow: 300ms
  ease: cubic-bezier(0.25, 0, 0.1, 1)
---

# 瑞士国际主义 · Swiss International

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

1950 年代瑞士排版工作室的一页印刷品。纸是白的，字是黑的，红只有一处。没有装饰，没有阴影，没有圆角——网格就是全部的装饰。这套风格要的是那种印刷品：精确、冷静、理性、有力量，像一本建筑作品集或一张展览海报，而不是一个消费产品。

关键词：网格、秩序、无衬线、红黑白、规线、编号、不对称、精确。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 版面充实但不拥挤。栏线把内容钉在位置上，留白是刻意的，不是没画完 |
| 变化 | 5 / 10 | 不对称，但被网格约束。标题跨 8 栏、文本跨 4 栏，左对齐、右侧不齐 |
| 动效 | 2 / 10 | 几乎没有。悬停时颜色瞬间就位，位置不动，大小不变 |

**秩序本身就是设计。** 每个区块顶部一条 4px 黑规线（`border.width-strong` + `color.rule`），左上角一个编号（01、02），右端一枚英文图签。编号不是装饰，是这套风格的目录系统：整个页面因此像一份装订好的文件。不对称是允许的，但每一条不对称的栏都落在 12 栏网格上。

**材质隐喻：纸与印刷。** 纸可以白——`color.bg` 纸白就是画布本身，这是少数「白可以当表面」的风格。但黑不许是纯黑：墨黑 `#141414` 带一点点呼吸，纯黑 `#000000` 是打印机的错误。没有渐变，没有发光，没有玻璃拟态，没有纹理（effect 组刻意留空）；整套风格的光，就是印刷本身的光。

**语气。** 精确、简短、声明式。像图签和说明书一样写文案，不堆形容词，不用感叹号，不制造紧迫感。一句话说完一个事实：「柱距 8.4 米。层高 3.6 米。」

## 2. 色彩

红黑白，再加一档灰。中性色是纸与墨，交互色只有一个。

**纸与墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 纸白 | `#FAFAF7` | 页面画布、默认底色。微微偏暖的白，是纸，不是荧光屏 |
| `color.surface` | 纯白 | `#FFFFFF` | 卡片、输入框、表格、面板。比纸白亮一档，用来「贴」在纸面上 |
| `color.surface-muted` | 灰白 | `#F1F1EC` | 表头、悬停底、安静的分区底 |
| `color.surface-strong` | 中灰 | `#DEDED7` | 标签底、开关与进度轨道、骨架屏、图纸里的次要体块 |
| `color.border` | 灰线 | `#D8D8D1` | 栏线、行线、表格内线。一切发丝线 |
| `color.rule` | 墨线 | `#141414` | 结构主线：区块顶部的粗规线、面板外框、字标旁的竖线。和 `text` 同色——结构线就是墨 |
| `color.text-faint` | 浅墨 | `#9C9C93` | 占位符、禁用文字、装饰性小字。对纸白只有 2.65:1，需要阅读的内容一律不用它 |
| `color.text-muted` | 深灰 | `#56554E` | 次级文字、说明、图签、表头。对纸白 7.2:1，放心读 |
| `color.text` | 墨黑 | `#141414` | 主文字与结构黑。全系统最深的颜色，不用纯黑 |

**唯一的交互色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 瑞士红 | `#C8120A` | 链接、选中、悬停、进度、焦点环，以及页面里唯一一处红色图形。对纸白 5.66、白字压红 5.92，两个方向都留足余量 |
| `color.on-primary` | 纯白 | `#FFFFFF` | 红底上的文字与图标 |
| `color.primary-hover` | 深红 | `#A50E05` | 主按钮悬停时加深一档，120ms 瞬间切换 |
| `color.primary-soft` | 浅红 | `#F9E1DC` | 选中底、柔和按钮、提示条 |
| `color.on-primary-soft` | 深红字 | `#5C120A` | 浅红上的文字与图标 |

瑞士红是这套风格的全部脾气：一页里红色出现得越少，每一次出现越响。主按钮、悬停态、进度、选中，以及插画里的一扇红门——同一个红。浅红 `primary-soft` 只做容器底，永远不做主色；主色是果酱级的深红。

**环境色：只做底，不参与交互**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 浅灰 | `#EFEFE9` | 大面积安静底、高亮标签、骨架屏的微光 |
| `color.on-accent-soft` | 墨黑 | `#141414` | 浅灰上的文字 |

**状态：小面积，低频次**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 深绿 | `#1F5B37` | 成功状态点与文字。能不用就不用，绿色不做按钮 |
| `color.danger` | 深砖红 | `#7E1A10` | 错误文字。比瑞士红更深更暗，和主色拉开身份 |
| `color.danger-soft` | 浅砖 | `#F4DDD6` | 错误容器底 |
| `color.on-danger-soft` | 深砖字 | `#4E130A` | 浅砖上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 墨黑 | `#141414` | Toast、深色提示块 |
| `color.on-inverse` | 纸白 | `#FAFAF7` | 墨黑上的文字 |

**阴影全为 none。** 层次靠灰阶（纸白 → 纯白 → 灰白 → 中灰）和规线（灰线 → 墨线）表达，不靠投影。`shadow.card` 与 `shadow.float` 显式设为 none，是在提醒：这里不出现阴影。

**禁用的颜色**：纯黑 `#000000`；紫色与蓝紫；第二种交互色相（蓝、绿、橙按钮）；渐变（包括极淡的装饰渐变）；半透明底加毛玻璃；把 `primary-soft` 浅红当主按钮色；把 `success` 深绿当交互色。

## 3. 字体排印

只有一种声音——这是立场，不是偷懒。

- **一个字库包办三角色**：`font.display` / `font.body` / `font.label` 全部是 Archivo Variable（Helvetica 式 grotesque，100–900 可变字重），中文落到思源黑体、苹方。层级只靠字号、字重、字距拉开，不靠换字体。这正是瑞士排版的出发点： Neutral 的无衬线 + 严格的网格。
- **标题**：display 56px / 700 起步，字距收紧到 -0.03em；h1 40px / 700 / -0.02em；h2 28px / 600；h3 20px / 600。标题永远左对齐，右侧不齐；两行以内，`text-wrap: balance` 兜底。
- **眉标与图签**：`type.label-caps`（12px / 600 / 0.14em）。拉丁字母配 `text-transform: uppercase`，中文直接用宽字距。放在区块标题上方或右端，前面常带编号（01 / 02）。
- **正文**：16px / 400，行高 1.625，一行最多 65 个字符——正文块永远只跨 4 栏。导语 18px。强调用 600 字重，不用斜体、不用颜色。
- **数字**：年份、柱距、面积、编号一律 `font-variant-numeric: tabular-nums`，对齐在网格上。不用等宽字体——数字要的是对齐，不是打字机味。
- **巨大与极小并存**：display 级大标题挨着 12px 图签，是这套风格刻意的对比；中间层级（18、20px）尽量少用。
- **禁用**：Inter（被品味基线禁用）；一切衬线（这套风格里衬线等于出错）；手写体、圆体；800 以上的字重（标题最多 700）；斜体；渐变或描边文字。

## 4. 组件规范

- **按钮**：矩形，圆角 0，高 48px（小号 40px），左右内边距 20px。标签全大写（`control.label-transform: uppercase`，中文不受影响）。
  - 主按钮：瑞士红底、纯白字。悬停加深到 `primary-hover`，120ms，无光晕无位移；按下不做缩放（`control.press: none`）。
  - 次按钮：纯白底加 1px 灰线；需要结构感时把边框覆写为墨线。
  - 柔和按钮：浅红底、深红字。
  - 文字按钮：深灰字，悬停变红。
  - 焦点环：2px 瑞士红，offset 2px。一屏只放一个主按钮。
- **卡片**：几乎不用。瑞士风格用规线与留白归组内容。必须用时：纯白底、圆角 0、1px 灰线或 1px 墨线外框，无阴影。
- **输入框**：纯白底，1px 灰线，圆角 0，高 48px。标签在上方（`type.label`），辅助说明在下方（`type.caption`，深灰），错误说明在下方（`color.danger`）。聚焦时边框变红。不用浮动标签。
- **标签 Chip**：方形。默认中灰底墨字；选中浅红底深红字；高亮浅灰底墨字。
- **导航**：一条 1px 墨线压底。左边字标（墨黑粗字 + 一枚红色小方块），中间四五个文字链接，右边一个小号主按钮。窄屏收进带文字的菜单按钮（Menu），不用光秃的汉堡图标。
- **表格**：粗外框细内线——外框 1px 墨线，表头灰白底加 1px 墨线压底，行与行之间 1px 灰线。数字列 `tabular-nums`，需要时右对齐。
- **加载**：骨架屏，中灰底浅灰微光扫过（组件自带 2.4s）。形状与最终布局一致。不用圆形转圈。
- **空状态**：一幅小几何图 + 一句声明式的话 + 一个操作。不只写「暂无数据」。
- **错误状态**：`danger-soft` 底加 `on-danger-soft` 字，就地提示，句子语气，给出恢复操作；不只靠颜色区分。
- **Toast**：墨黑底纸白字（`inverse` / `on-inverse`），方形，无阴影。
- **分割线**：行内与行间用 1px 灰线；区块之间用 4px 黑规线（`border.width-strong`）。
- **进度与滑块**：6px 中灰轨道，瑞士红填充，方形端点。
- **头像**：组件默认圆形，在这套风格里覆写为方形（`border-radius: 0`），与方角语言一致。

## 5. Hero 与版式

Hero 是一张扉页，不是一段推销词。

- **12 栏网格，栏线可见**：`repeat(12, 1fr)` 的 CSS Grid，栏与栏之间可以拉出 1px 灰线或墨线作为设计元素。Hero 的标准构图：h1 跨 8 栏，右侧窄栏（跨 4 栏，左缘一条 1px 墨线）放一段导语和一枚红色方块。禁用居中 Hero。
- **编号系统**：每个区块顶部 4px 黑规线，下面一行「编号 + 标题 + 右端英文图签」。编号是这套风格的目录，全部区块连续编号（01、02、03……）。
- **标题跨栏，文本窄栏**：h1 跨 8 栏、display 级字号；正文块跨 4 栏，一行 65 字符。中间留 1–2 栏的呼吸位。
- **版心**：最大 1280px 居中。左右内边距：手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`（至少 5rem）。分隔手段的优先级：留白 → 灰线 → 墨线 → 卡片。
- **等宽无框栏是允许的**：三步法、四个数据栏这类内容，可以做严格等宽的栏，每栏顶部一条 1px 墨线 + 编号——这是网格，不是卡片。一旦给栏加了底色或边框盒子，它就变成了被禁止的「三等分卡片」。
- **红色落点**：一屏最多一处大红色块（Hero 的红方块、一张图里的红门、一个进度条）。红色的位置要有理由。
- **不重叠**：文字不压图，编号不压字。`z-index` 只给导航和弹层。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。

## 6. 响应式

硬性要求：375px、768px、1440px 三档都成立，任何宽度不出横向滚动。

- **网格塌缩**：768px 以下 12 栏塌成单栏，栏线退场（竖线消失，只留横线）。Hero 的大标题、导语、红方块依次竖排。
- **项目行重排**：窄屏下「编号 + 项目名 + 类型 + 年份」改为编号占一行、信息换行到项目名下方，不硬挤一行。
- **字号缩放**：display `clamp(2.75rem, 7vw, 5rem)`，h1 同理用 clamp。正文不小于 14px，图签与说明允许 13px。
- **触控目标**：不小于 44px；导航链接与菜单项都按这个下限做。
- **导航**：820px 以下收进带文字的菜单按钮。
- **表格**：窄屏只保留关键列，横向不出滚动条；宁可减列，不加滚动。
- **网格子项**一律 `min-width: 0`，长拉丁名与数字 `overflow-wrap: anywhere`，SVG `max-width: 100%`。

## 7. 动效

- **时长**：fast 120ms / base 200ms / slow 300ms，缓动 `cubic-bezier(0.25, 0, 0.1, 1)`——快、直、果断，像开关，不像呼吸。
- **悬停只换颜色**：链接与列表行 hover 变瑞士红，主按钮红加深，输入框边框变红。位置不动、大小不变、不做位移、不淡入。
- **keyframes 只用 transform 与 opacity**；颜色过渡（悬停变红）不属于动画，时长取 `motion.fast`。
- **不做的事**：入场级联、视差滚动、浮动循环、光晕呼吸、按压缩放。这套风格的动效预算几乎为零，把预算花在「悬停变红的瞬间」这一件事上。
- **常驻动画**只有骨架屏微光（组件自带）。`prefers-reduced-motion` 由底座统一关停，页面不另写 JS 动画。

## 8. 插画与图像

- **风格**：图纸感——平面图、立面图、轴测体块。直线、直角、平行线；唯一的曲线是门的开启弧线（这是制图惯例，不是装饰）。线条干净，直角利落。
- **颜色**：只从本系统色板取色——墨黑 `#141414`、纸白 `#FAFAF7`、纯白 `#FFFFFF`、中灰 `#DEDED7`、灰线 `#D8D8D1`、瑞士红 `#C8120A`。每幅图最多一处红色，放在最该被看见的位置：一扇门、一个入口、一部楼梯。SVG 里允许写死这些色值。
- **构图**：背景可以垫极浅的网格线（呼应 12 栏版式的暗纹），主体是墨黑体块与白面，1px 灰线收边；红线是唯一的落款。体块与留白的比例要夸张——大面积留白衬一小块黑，这是海报构图，不是示意图。
- **装框**：图纸直接出血到栏边界，不装圆角相框；图纸下方一行图签（编号 + 项目名 + 类型 + 年份）。
- **不用照片**：不用外链图库（picsum / unsplash 都不用），图像一律内联 SVG 绘制。
- **图标**：1.5px 描边，方角，单色墨黑或深灰；当前项或主操作允许红。不用 emoji。
- **头像**：方形（覆写组件默认的圆形），墨黑字压浅红底。

## 9. 反模式

- 不用圆角。radius 全为 0：按钮、输入框、开关、卡片、头像、Toast，一切都是矩形。
- 不用阴影；不用渐变（装饰性淡渐变也不行）；不用毛玻璃、纹理与颗粒（effect 组刻意为空）。
- 不用衬线、手写体、圆体；不用 Inter。
- 不用纯黑 `#000000`；不用比瑞士红更亮更橙的红当主色（`#E30613` 这类霓虹红既刺眼又不够对比度）。
- 不用紫色、蓝紫；不引入第二种交互色相；绿色只做成功状态点，不做按钮与链接。
- 不用居中 Hero；不做带底色或边框盒子的等宽三卡片；无框等宽栏（每栏只有顶部规线）除外。
- 不用 emoji，界面、文案、代码、alt 文本里都不用；不用感叹号。
- 不用「标签 // 年份」格式；图签写成「编号 + 名称 + 类型 + 年份」的表格行。
- 不编造统计数据与凑整假数字（「99% 满意率」「120+ 项目」）；项目信息要么真实要么留白。
- 不做入场动画、视差、位移悬停、光晕呼吸、按压缩放；不用圆形转圈加载。
- 不重叠元素，文字不压图；不用光秃的汉堡图标；不用 `100vh`（用 `100dvh`）。
- 红色不滥用：一屏最多一处大红块，红字不做大面积正文。
