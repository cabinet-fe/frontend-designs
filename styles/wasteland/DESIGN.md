---
name: 废土末日
en: Wasteland
summary: 文明塌了，风里有铁锈。活着，靠手里的家伙。
order: 11
dial:
  density: 7
  variance: 6
  motion: 5
color:
  bg: '#1A1410'
  surface: '#241C15'
  surface-muted: '#2E241B'
  surface-strong: '#3A2D21'
  text: '#EFE6D4'
  text-muted: '#C0AC8E'
  text-faint: '#8C7961'
  border: '#4A3A2A'
  border-hazard: '#C79A2A'
  primary: '#D97C2E'
  on-primary: '#1A1410'
  primary-hover: '#E68D3F'
  primary-soft: '#3C2413'
  on-primary-soft: '#F2A35B'
  accent-soft: '#2C321A'
  on-accent-soft: '#C9CF87'
  success: '#94A85B'
  danger: '#E25944'
  danger-soft: '#422016'
  on-danger-soft: '#F5A08C'
  inverse: '#EFE6D4'
  on-inverse: '#1A1410'
  hazard: '#F2B638'
  olive: '#6E7842'
  rust-deep: '#7C4517'
font:
  display: Black Ops One, Noto Sans SC Variable, PingFang SC, Microsoft YaHei, sans-serif
  body: Barlow, PingFang SC, Noto Sans SC Variable, Microsoft YaHei, sans-serif
  label: Share Tech Mono, PingFang SC, Noto Sans SC Variable, Microsoft YaHei, monospace
  terminal: VT323, Share Tech Mono, monospace
type:
  display: { font: display, size: 52px, weight: 900, line: 60px, tracking: 0.04em }
  h1: { font: display, size: 34px, weight: 900, line: 44px, tracking: 0.03em }
  h2: { font: display, size: 24px, weight: 900, line: 32px, tracking: 0.03em }
  h3: { font: display, size: 18px, weight: 700, line: 26px, tracking: 0.02em }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 27px }
  caption: { font: body, size: 14px, weight: 400, line: 21px }
  label: { font: label, size: 14px, weight: 400, line: 20px, tracking: 0.06em }
  label-caps: { font: label, size: 12px, weight: 400, line: 16px, tracking: 0.2em }
  readout: { font: terminal, size: 44px, weight: 400, line: 48px, tracking: 0.04em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.5rem, 9vw, 6rem)
radius:
  sm: 0px
  md: 2px
  lg: 3px
  xl: 4px
  field: 2px
  control: 2px
  card: 2px
border:
  width: 1px
  strong: 2px
shadow:
  card: '6px 6px 0 rgb(10 6 3 / 0.9)'
  float: '10px 10px 0 rgb(10 6 3 / 0.9)'
  control: '3px 3px 0 rgb(10 6 3 / 0.9)'
  control-hover: '4px 4px 0 rgb(10 6 3 / 0.9)'
  control-active: '1px 1px 0 rgb(10 6 3 / 0.9)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 20px
  press: translateY(2px)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.10
  vignette: 'radial-gradient(120% 100% at 50% 30%, transparent 55%, rgb(10 6 3 / 0.55))'
motion:
  fast: 120ms
  base: 200ms
  slow: 360ms
  ease: cubic-bezier(0.2, 0, 0, 1)
---

# 废土末日 · Wasteland

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

文明塌了之后的第三十个年头。风里全是铁锈味，太阳被沙尘磨成一块昏黄的圆片。这套风格是「末日后的装备清单 / 避难所终端」：锈蚀的铁板、喷漆模板字、黄黑警示条纹、胶带贴的便签、四角的铆钉、划痕与锈斑。它粗粝、脏、硬、直白——不精致，但**可靠**。东西都有划痕，因为都用过；都用过，所以都还活着。

关键词：锈蚀、沙尘、军规、模板字、警示条纹、终端、耐用、黑色幽默。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 装备清单式的紧凑。信息排得密，规格、编号、耐久度都写在明面上，像一张塞在背包里的补给单 |
| 变化 | 6 / 10 | 切角与错落。卡片切掉一两个角、不等宽排布、终端卡与货卡交错，像随手码放的军械箱 |
| 动效 | 5 / 10 | 机械、干脆。警示灯慢闪，终端扫描线慢爬，悬停像金属板抬起，按下像按进机器 |

**硬，但读得清。** 粗粝只放在材质层（纹理、切角、硬阴影、模板字），信息的对比度一点不含糊：骨白对焦土黑有 14.7:1，沙褐次级文字对焦土黑有 8.3:1。脏的是表面，不是可读性。

**材质隐喻：砸过军械箱的铁板。** 每块面板都像从箱子上拆下来的：有一两个切角、四角有铆钉、边上有划痕，重要之处贴一条黄黑警示条纹或一截胶带。没有玻璃拟态、没有柔光、没有渐变按钮。

**语气。** 短句、命令式、军用品说明书口吻：先说结论，再说规格。可以有黑色幽默（「别死在冬天。」），但不血腥、不猎奇、不堆感叹号。编号与规格写具体：M-2、FM-9、740 g，比形容词可信。

## 2. 色彩

深色系统。中性色全部偏暖——焦土黑、铁板、锈褐，没有冷灰；交互色只有锈橙一个；警示黄是唯一的装饰性亮色，只做条纹与描边。

**铁与沙（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 焦土黑 | `#1A1410` | 页面画布。暖黑，不是纯黑，像夜里的焦土 |
| `color.surface` | 铁板 | `#241C15` | 卡片、输入框、终端面板。最常用的一档表面 |
| `color.surface-muted` | 锈褐 | `#2E241B` | 悬停态、表头、插画里的大块铁皮 |
| `color.surface-strong` | 锈铁灰 | `#3A2D21` | 填充型输入、默认标签、进度槽、骨架屏 |
| `color.border` | 铁锈线 | `#4A3A2A` | 1px 描边与分割线。看得见但不吵 |
| `color.text-faint` | 灰褐 | `#8C7961` | 占位符、禁用文字、纯装饰刻字。对焦土黑只有 4.4:1，**凡是需要阅读的内容不许用它** |
| `color.text-muted` | 沙褐 | `#C0AC8E` | 次级文字、说明、标签。对焦土黑 8.3:1 |
| `color.text` | 骨白 | `#EFE6D4` | 主文字。不是纯白，像骨头和旧纸 |

**唯一的交互色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 锈橙 | `#D97C2E` | 主按钮、链接、选中态、进度填充、焦点环。深底上够亮（对焦土黑 6.0:1），像磨掉漆露出的底漆 |
| `color.on-primary` | 焦土黑 | `#1A1410` | 锈橙上的文字与图标（对锈橙 6.0:1）。主按钮是亮底暗字，和浅色系统反过来 |
| `color.primary-hover` | 亮锈 | `#E68D3F` | 主按钮悬停时提亮一档 |
| `color.primary-soft` | 深锈褐 | `#3C2413` | **深一档的底**：柔和按钮、选中行、info 提示条的底色 |
| `color.on-primary-soft` | 亮橙 | `#F2A35B` | 深锈褐上的亮字与图标（7.0:1），也用来画插画里的高光 |

注意方向：深色系统里 `*-soft` 不是粉彩，是「深一档的底」；`on-*-soft` 是压在它上面的亮字。别拿 `primary-soft` 当浅粉色用。

**军绿（环境底）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 军绿深底 | `#2C321A` | 大面积环境底：行动号召面板、高亮标签、终端里的补给区。只做背景，不做按钮和链接 |
| `color.on-accent-soft` | 亮橄榄 | `#C9CF87` | 军绿深底上的文字与图标（8.1:1），插画里的橄榄高光 |

**状态**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 军营绿 | `#94A85B` | 成功文字与指示灯。对焦土黑 7.0:1，可做小面积文字 |
| `color.danger` | 警示红 | `#E25944` | 错误文字、警示灯。对铁板 4.6:1 |
| `color.danger-soft` | 深红褐 | `#422016` | 错误容器的底：danger 提示条、辐射警报 |
| `color.on-danger-soft` | 亮橘红 | `#F5A08C` | 深红褐上的文字（7.1:1） |

**反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 骨白 | `#EFE6D4` | Toast、纸质便签、吊牌的底。像贴上来的纸条 |
| `color.on-inverse` | 焦土黑 | `#1A1410` | 骨白上的文字与图标 |

**装饰色（不参与状态，只做识别）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.hazard` | 警示黄 | `#F2B638` | 黄黑斜纹、警示灯、模板字的点漆。只做条纹、小色块与描边，**不做按钮、链接、大面积填充** |
| `color.border-hazard` | 警示黄线 | `#C79A2A` | 警示描边：危险面板的 2px 边框、警戒区分隔线。比 hazard 沉一档，压得住深底 |
| `color.olive` | 橄榄军绿 | `#6E7842` | 插画里的背带、帆布、军械漆面 |
| `color.rust-deep` | 深锈 | `#7C4517` | 插画里的锈斑、金属暗部、滤罐描边 |

**阴影**是硬的：`shadow.card`（6px 偏移）、`shadow.float`（10px 偏移）、`shadow.control`（3px 偏移）全部实心偏移、零模糊，颜色是比焦土黑更深的焦黑 `rgb(10 6 3 / 0.9)`。阴影像垫在铁板下面的方木，不像光晕。悬停按钮换 `shadow.control-hover`（4px），按下换 `shadow.control-active`（1px）——像按进机器。

**禁用的颜色**：纯黑 `#000000`、纯白 `#FFFFFF` 做表面；柔和粉彩；霓虹青紫（赛博朋克那套）；血腥的暗红做装饰；饱和度高于 80% 的荧光色；任何第二种交互色相（警示黄永远只做条纹与描边）。

## 3. 字体排印

三种声线：喷漆模板字喊话，Barlow 讲规格，等宽字报数。

- **标题：`font.display`**。Black Ops One 是模板喷漆字，只管拉丁字母与数字（字标、STENCIL 编号）；中文一律落到思源黑体的 900 特粗。`type.display/h1/h2` 的 weight 900 是给中文准备的；**纯拉丁的模板字（字标、喷涂编号）显式写 400**——Black Ops One 只有 400 一档，交给浏览器仿粗会把镂空糊死。字距按 token 给：display 0.04em、h1/h2 0.03em，喷漆字要留缝。display 52px、H1 34px、H2 24px、H3 18px（700）。
- **正文：`font.body`**。Barlow 400/500 是工程图纸上的现代哥特体，中文接苹方、思源黑体。正文 400，强调 500（这套风格不放大加粗，靠锈橙和模板字拉层级）。行高 27px/16px ≈ 1.7，一行最多 65 字符。字号：导语 18px、正文 16px、说明 14px。散文里的数字开 `font-variant-numeric: tabular-nums`。
- **标签与界面：`font.label`**。Share Tech Mono 是打字机式等宽，管拉丁字母、数字、编号、规格；中文标签落到苹方/思源黑体 400。按钮、标签、表格头用 `type.label`（14px / 0.06em 字距）；眉标用 `type.label-caps`（12px / 0.2em 字距，拉丁大写）。`control.label-transform: uppercase` 已在按钮上生效，中文不受影响。
- **终端读数：`font.terminal`**（额外键）。VT323 是 CRT 屏幕字，只含拉丁与数字，**只用于终端界面的大号读数**（`type.readout`，44px）：温度、水位、倒计时。别拿它排中文，别拿它排正文。
- 中文正文永远落到苹方 / 思源黑体；Klee One、Shippori 等日文字体不含简体中文字形，这套风格不引入。

**禁用**：Inter、Roboto、system-ui 做身份字体；通用衬线（Times、Georgia）；圆润的可爱字体（Baloo、Fredoka、Quicksand）；手写楷书做正文；字重超过 900；渐变字、描边字、发光字（喷漆的质感靠字型本身，不靠特效）。

## 4. 组件规范

一切控件像军械：直角、1px 铁锈线、硬偏移阴影。

- **按钮**：高 48px（小号 44px，保住触控目标），左右内边距 20px，2px 圆角，Share Tech Mono 标签自动大写。
  - 主按钮：锈橙底、焦土黑字，带 3px 硬阴影。悬停提亮到 `primary-hover`、阴影 4px；按下 `translateY(2px)`、阴影缩到 1px——像按进机器。
  - 次按钮：铁板底 + 1px 铁锈线；柔和按钮：深锈褐底、亮橙字；文字按钮：沙褐字，悬停变骨白。
  - 焦点环 2px 锈橙、外扩 3px。一个视图只有一个主按钮。
- **卡片（铁板 / 军械箱）**：铁板底、1px 铁锈线、2px 圆角、6px 硬阴影。**切角是这套风格的签名**：用 `clip-path` 切掉一两个对角（12px 左右），像被砸过的箱子；切角后 box-shadow 会被裁掉，硬阴影改画在外层包壳的 `filter: drop-shadow()` 上。重要面板加**四角铆钉**（伪元素小圆点）和**胶带**（半透明骨白斜贴矩形，`color-mix(in srgb, var(--color-text) 14%, transparent)`）。
- **警示条纹**：`repeating-linear-gradient(45°, hazard 0 12px, bg 12px 24px)`，高 10–14px。用在区块眉标旁、Hero 旗标、危险面板顶缘。一屏最多两三条，多了就成游乐场。
- **输入框**：铁板底、1px 铁锈线、高 48px、2px 圆角。标签在上方（`type.label`，沙褐），辅助说明在下（`type.caption`，沙褐），错误说明用警示红。聚焦时边框变锈橙。
- **标签**：2px 圆角小方牌，不是药丸。默认锈铁灰底骨白字（规格牌：`M-2`、`740 g`）；选中深锈褐底亮橙字；高亮军绿深底亮橄榄字。
- **提示条**：普通为铁板底；danger 用深红褐底 + 亮橘红字（辐射警报就长这样），可加 2px 警示黄线描边；success 圆点用军营绿。
- **Toast**：骨白底、焦土黑字（`inverse` / `on-inverse`），像贴过来的一张纸条，带 10px 硬阴影。前缀用等宽字的「>>」。
- **表格（军规规格表）**：表头锈褐底沙褐字大写等宽，行间 1px 铁锈线。规格、重量、耐久评级都写具体值。
- **进度（耐久槽）**：6px 锈铁灰轨道，锈橙填充，2px 圆角。旁边配等宽数字（`64%`）。
- **骨架屏**：锈铁灰底扫军绿微光（底座自带），形状与真实内容一致。
- **空状态**：一句带黑色幽默的实话（「日志烧掉取暖了。」）加一个小图标，给一个操作。不写「暂无数据」。
- **分割线**：1px 铁锈线。能用留白就用留白，能用铆钉对齐就不用分割线。

## 5. Hero 与版式

Hero 是一块立在废墟上的广告铁牌：话少，字大，东西画得清楚。

- **非对称分栏**：文字列 7/12，插画板 5/12（窄屏上下叠）。禁用居中 Hero。
- **标题**：display 模板字 / 特粗黑，一两行，命令式（「活过下一个冬天。」）。标题**必须落在干净的焦土黑或铁板底色上**，不压在插画细节上；确需叠放，给文字一块实色底板。
- **眉标**：`label-caps` 等宽大写（「RUSTFIRE · 求生装备」），旁边配一小段警示条纹。
- **插画板**：切角铁板包壳装大幅内联 SVG，硬阴影用外层 `drop-shadow`。插画只用本风格色板（见第 8 节）。
- **克制的行动号召**：一个主按钮。不放一排次级链接。
- **不重叠**：胶带、警示条纹、铆钉都是版面的正式元素，各占各的位置；不做绝对定位的文字压图。

版式规则：

- **CSS Grid 优先**：12 栏网格，用 7/5、5/7 分栏；产品卡**错落不等宽**（7+5 一行、通栏一行），终端卡与货卡交错。禁三个等宽卡片并排，禁 `calc(33% - 1rem)` 这类 flexbox 算术。
- **版心**最大 1240px 居中。左右内边距：手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`；8px 基础单位，档位 8 / 16 / 24 / 32 / 48。密度 7 允许排得紧，但一个区块只讲一件事。
- **编号体系**：区块像清单条目，眉标里给等宽编号（`01 / 装备库`——用「01 ·」这类分隔，别用「//」）。
- **全高区块**用 `min-height: 100dvh`。
- **圆角语言**：一切都是 0–4px 的直角。圆角超过 4px 就不是这套风格。

## 6. 响应式

硬性要求：375px、768px、1440px 都要成立，任何宽度不出横向滚动。

- **768px 以下**：多栏塌成单栏；Hero 文字在上、插画板在下；产品卡全宽；表格横向容器可滚动但页面本身不滚。叠放的按钮通栏。
- **字号缩放**：display `clamp(2.125rem, 6vw, 3.25rem)`，H1 `clamp(1.625rem, 4vw, 2.125rem)`。正文不小于 14px。
- **触控目标**：最小 44px。
- **导航**：宽屏文字链接 + 右侧操作；窄屏收进带文字的菜单按钮（Menu），别用光秃秃的汉堡图标。
- **网格子项**一律 `min-width: 0`，长编号与英文规格 `overflow-wrap: anywhere`；SVG `max-width: 100%`。
- 插画板窄屏保留切角、降低高度，不生硬裁切。

## 7. 动效

机械感：干脆、有分量、像机构而不是像水。

- **手感**：fast 120ms、base 200ms、slow 360ms，缓动 `cubic-bezier(0.2, 0, 0, 1)`。不弹跳、不回弹、不用线性长动画。
- **常驻微循环**（幅度小到容易错过）：警示灯 opacity 慢闪（约 2.8s，红或黄）；终端屏上一条扫描线缓爬（7s）；除此之外不再加循环。别让整个页面都在闪。
- **错落入场**：Hero 子元素级联浮现一次，间隔 60–80ms，向上 12px 淡入。只在挂载时播一次，滚动不重播。
- **悬停**：铁板抬起 2px（`translateY(-2px)`），硬阴影随 drop-shadow 包壳同步移动，读起来是「板子翘起一角」；按钮提亮、阴影 3px→4px。
- **按压**：`translateY(2px)` + 阴影缩到 1px，像按进机器。
- **性能**：只动 `transform` 与 `opacity`；扫描线动的是已渐变好的长条，不是 background。`prefers-reduced-motion` 由底座统一关停，不写 JS 动画。

## 8. 插画与图像

- **风格**：粗粝的军事装备图。硬线条（2–3px 描边，直角转角、平头端点）、大色块平涂、模板字编号、可见的铆钉与划痕。允许用色板内的颜色做 `linearGradient` 金属明暗，但不做柔焦和光晕。禁止 3D 渲染、禁止企业风圆润矢量小人、禁止可爱吉祥物。
- **题材**：装备本身——防毒面具、工兵铲、净水杆、滤罐、背包、罐头、警示牌、辐射标志、终端屏幕。不画丧尸、不画血、不画废墟尸体；荒凉感靠沙尘与锈，不靠恐怖。
- **内联 SVG 是唯一图像来源**：这套风格不用照片（照片太「干净」），一律手绘内联 SVG，`viewBox` + `role="img"` + `aria-label` 齐备；渐变与 clipPath 的 id 以 `wasteland-` 开头。无图可配时，用色块 + 编号 + 条纹的「货签」占位。
- **插画可用色板**（只许用这些，写死也必须是下列值）：

| 色值 | 用途 |
| :-- | :-- |
| `#1A1410`（bg / on-primary / on-inverse） | 最深的镂空、镜片、条纹的暗半 |
| `#241C15`（surface） | 铁板底、背板 |
| `#2E241B`（surface-muted） | 大块铁皮、面具壳体 |
| `#3A2D21`（surface-strong） | 次级铁件、皮带扣 |
| `#4A3A2A`（border） | 描边、缝隙线 |
| `#7C4517`（rust-deep） | 锈斑、滤罐描边、金属暗部 |
| `#D97C2E`（primary） | 滤罐漆面、点漆高亮 |
| `#E68D3F`（primary-hover） | 金属受光的亮边 |
| `#F2A35B`（on-primary-soft） | 高光、透出的灯光 |
| `#F2B638`（hazard） | 警示条纹的亮半、辐射牌 |
| `#C79A2A`（border-hazard） | 模板喷字的漆色 |
| `#6E7842`（olive） | 帆布、背带、军械漆 |
| `#C9CF87`（on-accent-soft） | 帆布受光面 |
| `#EFE6D4`（text / inverse） | 纸吊牌、划痕亮线 |
| `#C0AC8E`（text-muted） | 次级刻字、焊点 |
| `#8C7961`（text-faint） | 远处的淡刻痕 |

- **图标**：2px 描边、直角端点（`stroke-linecap: butt`、`stroke-linejoin: miter`），单色，20–24px，颜色用 `on-primary-soft` 或 `text-muted`。只有警示类图标允许警示黄。任何地方不用 emoji。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用干净明亮的科技感：白底、浅灰卡片、玻璃拟态、柔光大阴影，一概禁止。
- 不用圆润与粉彩：圆角不超过 4px、不用药丸形按钮、不用柔和粉彩色相。
- 不用霓虹赛博的青紫渐变、发光描边、网格线背景。
- 不用僵尸恐怖式的血腥与惊吓元素；黑色幽默可以，猎奇不行。
- 不用纯黑 `#000000`、纯白做表面；中性色必须偏暖。
- 不要三个等宽卡片并排；不要居中 Hero；不要便当盒磁贴仪表盘。
- 警示黄只做条纹、描边、小灯，不做按钮与链接；不与锈橙抢交互色。
- 不重叠元素；文字不压在插画细节上。
- 不用填充文字（「向下滚动探索」）、滚动箭头、跳动箭头。
- 不编造统计数字（「99% 防护率」）；规格写成产品参数（740 g、400 L）而不是营销数据；不用「张三 / Acme / Nexus」占位名。
- 不用「标签 // 年份」格式（「SHELTER // 2048」）；编号用「01 ·」这类分隔。
- 不用 AI 套话（「赋能」「无缝」「重塑」「引领未来」）；不堆感叹号；不猎奇式大写惊呼。
- 纯拉丁模板字不加仿粗（显式 400）；中文标题靠思源黑 900，不描边不发光。
- 不用圆形转圈加载；不用照片当占位图；不用 `h-screen`（用 `min-height: 100dvh`）。
- 阴影必须有偏移、零模糊；不用模糊光晕阴影。
- 日文字体（Klee One、Shippori 等）不用于简体中文正文；VT323 只用于终端读数。
