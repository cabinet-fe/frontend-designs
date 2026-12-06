---
name: 史诗
en: Epic Saga
summary: 钟声在石殿里回荡。宏大、庄重、不容置疑。
order: 6
dial:
  density: 5
  variance: 3
  motion: 5
color:
  bg: '#14110C'
  surface: '#1D1812'
  surface-muted: '#272017'
  surface-strong: '#342A1D'
  text: '#EFE6D3'
  text-muted: '#A79C88'
  text-faint: '#6E6353'
  border: '#54472F'
  border-gold: '#C2A05E'
  primary: '#D9B560'
  on-primary: '#241A0A'
  primary-hover: '#E6C673'
  primary-soft: '#382C14'
  on-primary-soft: '#EBCB86'
  accent-soft: '#3E1F18'
  on-accent-soft: '#F09C7F'
  success: '#A8B070'
  danger: '#D85C41'
  danger-soft: '#421F17'
  on-danger-soft: '#F2A88C'
  inverse: '#EFE6D3'
  on-inverse: '#14110C'
font:
  display: Cinzel Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
  body: EB Garamond Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
  label: Cinzel Variable, Noto Serif SC Variable, Songti SC, SimSun, serif
  deco: Cinzel Decorative, Cinzel Variable, serif
type:
  display: { font: display, size: 64px, weight: 700, line: 72px, tracking: 0.08em }
  h1: { font: display, size: 44px, weight: 700, line: 54px, tracking: 0.08em }
  h2: { font: display, size: 30px, weight: 700, line: 40px, tracking: 0.08em }
  h3: { font: display, size: 21px, weight: 700, line: 30px, tracking: 0.06em }
  lede: { font: body, size: 19px, weight: 400, line: 32px, tracking: 0.02em }
  body: { font: body, size: 16px, weight: 400, line: 28px }
  caption: { font: body, size: 13px, weight: 400, line: 20px }
  label: { font: label, size: 13px, weight: 600, line: 16px, tracking: 0.14em }
  label-caps: { font: label, size: 12px, weight: 600, line: 16px, tracking: 0.24em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(5rem, 11vw, 9rem)
radius:
  sm: 1px
  md: 2px
  lg: 2px
  field: 2px
  control: 1px
  card: 2px
border:
  width: 1px
shadow:
  card: '0 18px 48px -20px rgb(5 4 2 / 0.90)'
  float: '0 28px 72px -24px rgb(5 4 2 / 0.95)'
  control: 'inset 0 1px 0 rgb(240 216 150 / 0.18)'
  control-hover: 'inset 0 1px 0 rgb(240 216 150 / 0.34)'
  control-active: 'inset 0 2px 4px rgb(5 4 2 / 0.60)'
control:
  height: 52px
  height-sm: 44px
  padding-x: 30px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.08
  vignette: 'radial-gradient(120% 90% at 50% 42%, rgb(15 12 8 / 0) 55%, rgb(15 12 8 / 0.60) 100%)'
  torch: 'radial-gradient(closest-side, rgb(230 198 115 / 0.22), rgb(230 198 115 / 0))'
motion:
  fast: 200ms
  base: 400ms
  slow: 900ms
  ease: cubic-bezier(0.32, 0, 0.12, 1)
---

# 史诗 · Epic Saga

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

神话时代的石殿。玄武岩砌成的墙，青铜的门闩，金箔贴出的题字，火把在甬道两侧明明灭灭，钟声敲一下，回声在石头之间走了很久才停。这套风格要做的就是那座殿：宏大、庄重、不容置疑，像一座纪念碑或一部史诗电影的片头，而不是一个软件界面。

关键词：巨石、青铜、金箔、火把、卷轴、铭文、对称、明暗。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 疏朗而庄严。一屏只讲一件事，留白是巨石之间的空隙，但不空到冷淡 |
| 变化 | 3 / 10 | 轴对称、纪念碑式构图。居中在这里不是平庸，而是秩序——中轴线就是 procession 的路线 |
| 动效 | 5 / 10 | 慢而有重量。像推开的石门、刻进石头的字，绝不弹跳、绝不轻佻 |

**厚重，但有分寸。** 重量来自三层东西：极大的字号对比（display 巨大、caption 极小）、强明暗光影、只有 1–2px 的锐利边角。装饰只允许四种——金色发丝线、菱形分隔符、罗马数字、纹章式双线框——多一样都算谄媚。每个视图留一个视觉锚点：一幅大幅插画，或一个巨大的标题，其余元素全部退到中轴线两侧站好。

**材质隐喻：玄武岩与青铜。** 表面是哑光的深色石头，结构线是青铜，点睛处贴金箔。没有玻璃、塑料、霓虹；唯一的「光」是火把的暖光和金环的微光，永远缓慢明暗。

**语气。** 庄重、简短、有分量。多用四字短语（「百川所归」「潮起之时」），不用口语，不用感叹号，不催促，不讨好。文案读起来应该像碑上的铭文，删到不能再删。

## 2. 色彩

整套色板全部沉在暗处。中性色从玄武岩黑逐级提到石褐，交互色只有帝王金一种；绯红不参与交互，只做暗处的一层底色光。所有 `on-*` 都是「深底上的亮字」或「亮底上的深字」，成对使用，不单拿出来。

**石与火（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 玄武岩黑 | `#14110C` | 页面画布。带暖意的近黑，全系统最深的颜色，不用纯黑 |
| `color.surface` | 石椁褐 | `#1D1812` | 卡片、输入框、石碑面的底色。比画布深半档，像一块凿平的石面 |
| `color.surface-muted` | 檐下褐 | `#272017` | 表头、悬停态、云海与远山的过渡色 |
| `color.surface-strong` | 燧石褐 | `#342A1D` | 填充型控件、标签底、进度轨道、骨架屏。深色系里「最亮的一档石面」 |
| `color.border` | 青铜线 | `#54472F` | 1px 结构线：边框、分割线、双线框的外线 |
| `color.border-gold` | 金色发丝线 | `#C2A05E` | 强调框、金色符线、菱形饰。只描边，不做大面积填充 |
| `color.text-faint` | 暗青铜灰 | `#6E6353` | 占位符、装饰性文字。对玄武岩黑只有约 3.2:1，凡是需要阅读的内容不要用它 |
| `color.text-muted` | 大理石灰 | `#A79C88` | 次级文字、说明、导语。对深底过 4.5，可以放心读 |
| `color.text` | 羊皮纸白 | `#EFE6D3` | 主文字。暖白，像写在水渍羊皮上的字，不用纯白 |

**帝王金（交互色，只有这一种）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 帝王金 | `#D9B560` | 主按钮、链接、选中态、进度填充、焦点环。深底上的金必须够亮，对玄武岩黑约 9.5:1 |
| `color.on-primary` | 碑刻黑 | `#241A0A` | 帝王金上的文字与图标。金底上刻深字，像金字反刻 |
| `color.primary-hover` | 熔金 | `#E6C673` | 主按钮悬停时略提亮，没有光晕 |
| `color.primary-soft` | 暗金褐 | `#382C14` | 「深一档的金底」：柔和按钮、选中标签、信息提示条的底 |
| `color.on-primary-soft` | 亮金 | `#EBCB86` | 暗金褐上的文字与图标 |

金做的文字只放在玄武岩黑或石椁褐上；金底上的字只用碑刻黑。粉彩在这里不存在——浅金一律压暗成 `primary-soft` 这种「深一档的底」。

**祭火（环境光：只做底色，不参与交互）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 暗绯红 | `#3E1F18` | 「深一档的绯红底」：高亮容器、徽记底、骨架屏微光的过渡色。不做按钮、链接 |
| `color.on-accent-soft` | 亮绯 | `#F09C7F` | 暗绯红上的文字与图标 |

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 青铜绿 | `#A8B070` | 成功的小图标与文字 |
| `color.danger` | 朱红 | `#D85C41` | 错误文字、危险操作的描边 |
| `color.danger-soft` | 暗红褐 | `#421F17` | 错误容器底 |
| `color.on-danger-soft` | 焰白 | `#F2A88C` | 暗红褐上的文字 |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 羊皮纸白 | `#EFE6D3` | 反色段落、Toast 的底——整页黑暗里唯一一块亮石碑 |
| `color.on-inverse` | 玄武岩黑 | `#14110C` | 羊皮纸白上的文字 |

**阴影**永远极深、带暖褐底色（`shadow.card` / `shadow.float`），像石雕投在地面上的影子，不用纯黑也不发光。控件顶部一道极淡的金边（`shadow.control` 系列）是金箔包边的暗示，只在主按钮上出现。

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF` 做文字或大面积底；粉彩；霓虹色；赛博蓝紫；冷灰（slate、zinc、蓝灰）；饱和度高于 80% 的色；任何第二种交互色相（绯红只许做底色光，绝不做按钮）。

## 3. 字体排印

一套铭文系统，三种声线，外加一味花体。

- **标题：`font.display`**。Cinzel Variable 负责拉丁字母——它本身就是罗马碑刻的复刻，小写即小型大写，700–900 字重，字距 0.08em；中文落到 Noto Serif SC 900 粗宋，字距 0.08–0.12em。这套风格的中文声线是**粗宋，不是毛笔**。字号对比拉到最大：display 64px、H1 44px、H2 30px、H3 21px。
- **正文：`font.body`**。EB Garamond 负责拉丁与数字，中文用思源宋体 400。行高 1.75（28/16），一行不超过 65 字符。表格与属性条里的数字开 `font-variant-numeric: tabular-nums`。
- **标签与界面：`font.label`**。Cinzel 600，全大写（由 `control.label-transform: uppercase` 统一完成，中文不受影响），按钮与导航字距 0.14em；眉标与罗马数字用 `type.label-caps`（12px / 600 / 0.24em），像碑文的开题。中文标签落到宋体 600。
- **花体：`font.deco`**。Cinzel Decorative 只用于拉丁字标、副题这类一处性的点缀，不排正文，不排中文。一个视图至多出现一次。
- **caption 故意很小**（13px）：碑文的注脚本来就小，这是本风格的字号对比语言。小字用 `text-muted`，保证可读。

**禁用**：毛笔、手写、快乐体（Ma Shan Zheng、Zhi Mang Xing、Long Cang、ZCOOL KuaiLe）；国潮配色与水墨腔；Inter、Roboto、system-ui 做身份字体；无衬线字体做标题；正文用 600 以上字重；渐变、描边、发光的文字；用 Cinzel 排中文（它没有汉字，会静默掉进宋体栈，不如直接声明清楚）。

## 4. 组件规范

- **按钮**：近方形，圆角 1px，高 52px（小号 44px），左右内边距 30px，标签全大写、字距 0.14em。
  - 主按钮：帝王金底、碑刻黑字，顶部一道极淡金边（`shadow.control`）。悬停提亮到 `primary-hover`，按下 `scale(0.98)`、金边收进（`shadow.control-active`）。一个视图里只有一枚。
  - 次按钮：石椁褐底、1px 青铜描边、羊皮纸白字。悬停时描边由青铜转为金色发丝线。
  - 柔和按钮：暗金褐底、亮金字。
  - 文字按钮：大理石灰字，悬停提到羊皮纸白。
  - 焦点：2px 帝王金描边、向外 offset 3px。
- **卡片（石碑）**：石椁褐底，圆角 2px，1px 青铜外线，向内缩 5px 再加一道第二线（纹章式双线框），`shadow.card` 极深。盾牌 / 石碑形用 `clip-path` 切八角（切角 12–18px），切角卡不画外线、只留内线。悬停：外线由青铜转金、上浮 2px。卡片只用来归组，列表与章节数据用符线与留白。
- **输入框**：石椁褐底，1px 青铜描边，圆角 2px，高 52px。标签在上方（`type.label`，大理石灰），辅助说明在下方（`type.caption`），错误说明用朱红。聚焦时描边变金。
- **标签（Chip）**：长方石片，圆角 1px。默认燧石褐底羊皮纸白字；选中用暗金褐底亮金字；高亮用暗绯红底亮绯字。
- **导航**：居中对称。字标居中（两侧各一枚金色小菱形），链接分列左右各两组，最右一枚小号主按钮；底一条 1px 青铜线。窄屏收进带文字的菜单按钮，不用光秃秃的汉堡图标。
- **加载**：骨架屏，形状与布局完全一致，燧石褐与暗绯红之间缓慢（2.4s）微光扫过。不用圆形转圈。
- **空状态**：一枚徽记式的线描图形，一句铭文式短语，一个操作。不写「暂无数据」。
- **错误状态**：就地提示，暗红褐容器、焰白文字，句子给出明确的出路（「信使未能送达，再试一次。」）。不只靠颜色，配文字或图标。
- **Toast**：羊皮纸白底、玄武岩黑字（`color.inverse` / `color.on-inverse`），圆角 2px，深影，像递到手里的一枚铜牌。
- **分割线（金色符线）**：本风格的标志性装饰——两侧各一道向端点渐隐的金色发丝线，中央一枚 7px 空心菱形。用于章节之间、标题之下。能用留白就不用线。
- **进度**：6px 燧石褐轨道，帝王金填充，端头方角。属性条并排三根以内，右侧数值用 tabular 数字、金色。

## 5. Hero 与版式

Hero 是一次登殿：穿过门，看见碑。

- **全高、轴对称**：`min-height: 100dvh`，内容沿中轴线居中。顶一行 Cinzel 眉标（拉丁全大写、0.24em 字距），中央巨大的标题（clamp 到 11rem 级，900 字重粗宋），下一行拉丁副标（`font.deco` 花体或 Cinzel，0.4em 以上字距），一道金色符线，一句导语，最底一枚金色主按钮加至多一枚描边次按钮。不多一样。
- **背景即插画**：大幅内联 SVG 铺满 Hero（巨门、层叠的山、云海、飞鸟剪影，金黑配色），`preserveAspectRatio` 贴底裁切，上面叠 `effect.vignette` 压暗四周，保证文字永远落在足够深的区域上。文字不与插画的高亮部分重叠。
- **章节用罗马数字**：I / II / III 用 Cinzel 700、金色、0.08em 字距，下接粗宋标题与一句铭文，章节之间用金色符线分隔。**不要三个等宽卡片并排**——用轴对称的章节列表或居中的时间线，这是本风格明确允许（且偏爱）的居中构图。
- **双线框与切角**：重要容器（表单石碑、版本铭牌）用双线框或切角八角形；角落装饰用菱形或小十字，克制使用。
- **版心**最大 1200px 居中；左右内边距手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`（clamp 5–9rem）。8px 基础单位。
- **z-index 纪律**：只给粘性导航、菜单面板和遮罩用。文字不压图——Hero 插画是背景层，其余元素各占各的位置。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。

## 6. 响应式

硬性要求：每个屏幕都要在 375px、768px、1440px 三个宽度下成立，任何宽度不出现横向滚动。

- **900px 以下**：多栏塌成单栏；导航两侧链接收进带文字的菜单按钮；章节、角色卡、表格上下堆叠，保持居中。
- **600px 以下**：`space.section` 缩到 clamp(4rem, 12vw, 6rem)；按钮通栏；切角收窄到 12px。
- **字号缩放**：display 用 `clamp(4.5rem, 15vw, 11rem)`，节标题用 `clamp(1.75rem, 4.5vw, var(--type-h1-size))`。正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px（导航链接、复选框整行、按钮都算）。
- **网格子项**一律 `min-width: 0`；长英文与数字处 `overflow-wrap: anywhere`；SVG `max-width: 100%`，Hero 场景用 `xMidYMax slice` 贴底裁切，窄屏只裁两侧、不裁主体。

## 7. 动效

一切动效都该像石头：慢、沉、一次到位。

- **手感**：慢而有重量。时长 200 / 400 / 900ms，缓出 `cubic-bezier(0.32, 0, 0.12, 1)`——起步沉、收尾稳。不用线性，不用弹性、弹跳曲线。
- **标题「刻入」**：Hero 标题入场时淡入并从 102% 缩落到 100%，如石印落纸。动效纪律只允许 `transform` 与 `opacity`，所以不做「字距从宽收拢」的布局动画；若确要表达，可用极短的字距过渡且只放在首屏标题一处，默认不做。
- **金色符线从中间向两侧展开**：`scaleX(0) → 1`，左右两段分别以靠中心的一侧为原点，`--motion-slow` 一次。
- **常驻微循环**：火把光缓慢明暗（opacity 7s）、云海横向漂移（translateX 30s 往复）、飞鸟缓慢掠过、金尘明灭。幅度小到容易错过，周期长到像自然环境。
- **悬停**：卡片与石碑的外线由青铜转为金色发丝线并上浮 2px；主按钮提亮；按下 `scale(0.98)`。
- **错落入场**：Hero 内容自上而下级联出现，间隔 90ms，上移 14px 淡入，只在挂载时播一次。
- **性能**：只动 `transform` 与 `opacity`。颗粒与渐晕放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一关闭。

## 8. 插画与图像

- **风格**：平面化的纪念碑式矢量。剪影层叠（远山—巨门—中山—云海—近山），边缘锐利，无描边或 1px 金线勾边。颜色只从本系统取，允许写死的色值全部列在下表（渐变与半透明只由这些色值加透明度派生）：

| 色值 | 名字 | 来源 | 用途 |
| :-- | :-- | :-- | :-- |
| `#0F0C08` | 深空黑 | 比 `color.bg` 更深一档 | 夜空顶部、画脚渐隐 |
| `#2A2013` | 天际燃褐 | 比 `color.surface-muted` 更亮一档 | 天际线、远山 |
| `#14110C` | 玄武岩黑 | = `color.bg` | 巨门、近山、飞鸟剪影 |
| `#1D1812` | 石椁褐 | = `color.surface` | 中山 |
| `#272017` | 檐下褐 | = `color.surface-muted` | 天空中段、云海 |
| `#54472F` | 青铜 | = `color.border` | 门扇嵌线 |
| `#C2A05E` | 金 | = `color.border-gold` | 门额菱饰与勾边、云顶高光、金尘 |
| `#D9B560` | 帝王金 | = `color.primary` | 日轮 |
| `#E6C673` | 亮金 | = `color.primary-hover` | 日心、光尘、日晕 |

- **题材**：巨门与升起的巨日、层叠的山、云海、飞鸟剪影、火把与星尘。不要人物特写、不要卡通、不要 3D 渲染、不要图库照片。
- **构图**：贴底铺满区块（`slice` 裁切），中轴对称；渐晕（`effect.vignette`）压暗四周；火光用 `effect.torch` 这类径向渐变，只做环境光。
- **SVG 纪律**：内联 SVG 带 `viewBox`、`role="img"` 与中文 `aria-label`；渐变与 `clipPath` 的 id 一律以 `epic-saga-` 开头；装饰性小图形（菱形、图标）`aria-hidden`。
- **图标**：2px 描边，方头或圆头，单色，随 `currentColor`；只有激活或主操作的图标用帝王金。任何地方不用 emoji。
- **不使用外链图片**（不用 picsum / unsplash），需要图像的地方一律画内联 SVG。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用毛笔字、手写体、快乐体；不做国潮配色、水墨腔。中文标题的声线是粗宋。
- 不用粉彩、霓虹、赛博蓝紫、冷灰；不用纯黑、不用纯白做大面积底。
- 不引入第二种交互色相；绯红只做暗底光，绝不做按钮或链接。
- 不要三个等宽卡片并排；不要便当盒磁贴；章节用轴对称列表或罗马数字。
- 圆角不超过 2px；没有药丸形、没有大圆角卡片。
- 不用圆形转圈加载；不用光秃秃的汉堡图标（菜单按钮要带文字）。
- 动效不弹跳、不摇摆、不发光；不做字距布局动画（默认）；只动 transform 与 opacity。
- 不用 AI 味套话（「赋能」「无缝」「重塑」「引领未来」）；不用感叹号；不口语、不催促。
- 不编造统计数据与凑整假数字；虚构商品的定价等示例内容除外；不用「张三 / Acme / Nexus」占位名。
- 不用「标签 // 年份」格式。
- 不要填充性界面文字（「向下滚动探索」「上滑查看」）、滚动箭头、跳动箭头。
- 不用外链图片；不用照片；不用卡通插画。
- 装饰不超过四种：金线、菱形、罗马数字、双线框。多一样都算谄媚。
- 不用 `100vh`（用 `min-height: 100dvh`）；不出现横向滚动。
