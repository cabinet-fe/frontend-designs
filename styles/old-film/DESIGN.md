---
name: 怀旧老电影
en: Old Film
summary: 灯一暗，放映机咔哒作响。旧时光落在幕布上。
order: 7
dial:
  density: 4
  variance: 5
  motion: 4
color:
  bg: '#EFE5CD'
  surface: '#F8F1E0'
  surface-muted: '#E7DBC1'
  surface-strong: '#DCCCA6'
  text: '#2C2214'
  text-muted: '#6C5840'
  text-faint: '#8E7C60'
  border: '#D9C9A6'
  primary: '#2F6459'
  on-primary: '#F3EDDD'
  primary-hover: '#3A7266'
  primary-soft: '#D5E1D4'
  on-primary-soft: '#1E3F36'
  accent-soft: '#E4CB80'
  on-accent-soft: '#59420F'
  success: '#5E6C30'
  danger: '#A3492A'
  danger-soft: '#F1DBC7'
  on-danger-soft: '#5D2812'
  inverse: '#282115'
  on-inverse: '#EFE5CD'
  rust: '#B65B31'
font:
  display: Limelight, ZCOOL XiaoWei, Songti SC, serif
  body: Newsreader Variable, Noto Serif SC Variable, Songti SC, serif
  label: Special Elite, PingFang SC, Noto Sans SC, Microsoft YaHei, sans-serif
type:
  display: { font: display, size: 56px, weight: 400, line: 62px, tracking: 0.03em }
  h1: { font: display, size: 36px, weight: 400, line: 46px, tracking: 0.03em }
  h2: { font: display, size: 26px, weight: 400, line: 34px }
  h3: { font: display, size: 20px, weight: 400, line: 28px }
  lede: { font: body, size: 19px, weight: 400, line: 32px }
  body: { font: body, size: 16px, weight: 400, line: 27px }
  caption: { font: body, size: 14px, weight: 400, line: 21px }
  label: { font: label, size: 14px, weight: 400, line: 20px, tracking: 0.05em }
  label-caps: { font: label, size: 12px, weight: 400, line: 16px, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 7rem)
radius:
  sm: 3px
  md: 4px
  lg: 8px
  field: 4px
  control: 4px
  card: 6px
border:
  width: 1px
shadow:
  card: '0 12px 28px -16px rgba(44, 34, 20, 0.28), 0 2px 6px rgba(44, 34, 20, 0.10)'
  float: '0 28px 56px -20px rgba(44, 34, 20, 0.36)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 24px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.10
  vignette: 'radial-gradient(ellipse at center, transparent 55%, rgba(40, 33, 21, 0.26) 100%)'
motion:
  fast: 200ms
  base: 360ms
  slow: 640ms
  ease: cubic-bezier(0.45, 0, 0.25, 1)
---

# 怀旧老电影 · Old Film

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

老电影院的下场四点。灯一暗，放映机的光从头顶掠过去，尘埃在光柱里慢悠悠地转，幕布亮起来。这套风格要做的就是那个厅：硝烟米色的墙、铁锈红的丝绒座椅、芥末黄的灯、票根上哒哒打出来的字。它温暖、褪色、有灰尘感，慢——但干净，是有人天天擦拭的老，不是没人管的旧。

关键词：老电影院、胶片、字幕卡、票根、颗粒、暗角、灯牌、慢。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 场刊式的排版。每个区块只讲一件事，留白比内容略多 |
| 变化 | 5 / 10 | 有节奏的非对称。字幕卡居中、片单成条、票根偏置，各安其位 |
| 动效 | 4 / 10 | 放映机式的慢。光锥摆、尘埃漂、极轻的闪烁，都是常驻的呼吸 |

**做旧，不是脏。** 颗粒（`effect.grain` 0.10）明显但均匀，暗角（`effect.vignette`）只包住四角，闪烁若有若无。一切都要像「保存得很好的老物」，不是 grunge 素材堆。纹理再多，字必须清楚。

**两种光。** 页面整体是浅色的：硝烟米画布上排铅字，像场刊和说明书；只有「放映厅」场景（Hero 舞台、页脚）落进胶片黑（`color.inverse`），靠幕布的光与出口灯牌发亮。一套页面只允许这两种光，别的表面不引入深色。

**语气。** 旧、慢、有礼，像老式说明书：「欢迎光临」「敬请提早入场」「散场慢走」。短句，少形容词，不网络化，不堆感叹号。

## 2. 色彩

整套色板是褪过色的：米、褐、铁锈、芥末，唯一冷一点的交互色是老彩色胶片褪出来的青。没有一种颜色是新鲜的。

**硝烟与牛皮（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 硝烟米 | `#EFE5CD` | 页面画布、默认底色，像晒旧的胶片纸 |
| `color.surface` | 胶片纸 | `#F8F1E0` | 卡片、输入框、票根。全系统最亮的颜色，用它代替纯白 |
| `color.surface-muted` | 旧纸 | `#E7DBC1` | 悬停态、表头、票根存根、安静的凹槽 |
| `color.surface-strong` | 牛皮 | `#DCCCA6` | 填充型输入、默认标签、骨架屏 |
| `color.border` | 旧纸边 | `#D9C9A6` | 发丝线：边框与分割线。重要的框升级为 3px double 双线（线色可用 `text-faint`） |
| `color.text-faint` | 灰褐 | `#8E7C60` | 占位符、装饰、双线框线。对 bg 只有 3.2:1，凡是需要阅读的内容都不要用它 |
| `color.text-muted` | 褐 | `#6C5840` | 次级文字、说明、字幕 |
| `color.text` | 胶片黑 | `#2C2214` | 主文字、深色表面。暖黑，不用纯黑 |

**唯一的交互色：褪色青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 褪色青 | `#2F6459` | 主按钮、链接、选中态、焦点环。老彩色胶片褪出来的青，对 bg 5.4:1 |
| `color.on-primary` | 奶油 | `#F3EDDD` | 褪青上的文字与图标 |
| `color.primary-hover` | | `#3A7266` | 主按钮悬停时略提亮，也兼作深底上的灯牌描边 |
| `color.primary-soft` | 青灰纸 | `#D5E1D4` | 浅色容器：选中行、柔和按钮、标签 |
| `color.on-primary-soft` | 墨青 | `#1E3F36` | 青灰纸上的文字与图标 |

褪青上的文字只用奶油；褪青做的文字只放在硝烟米或胶片纸上，放在有色底上时改用墨青。深色舞台上，褪青只做灯牌与描边，不做大面积填充。

**环境光：芥末黄，只做背景与灯光**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 芥末黄 | `#E4CB80` | 灯光底色：灯牌、高亮卡、CTA 面板、进度轨道、SVG 里的光束。不做按钮、链接、正文底 |
| `color.on-accent-soft` | 深褐 | `#59420F` | 芥末黄上的文字与图标 |

**状态：铁锈与橄榄**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 橄榄绿 | `#5E6C30` | 成功，用于文字与小图标 |
| `color.danger` | 铁锈红 | `#A3492A` | 错误文字、警示；也是插画里座椅与幕帘的红 |
| `color.danger-soft` | 旧粉 | `#F1DBC7` | 错误容器 |
| `color.on-danger-soft` | 铁锈深 | `#5D2812` | 旧粉上的文字 |

**反色：放映厅**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.inverse` | 胶片黑 | `#282115` | Hero 舞台、页脚、Toast。全站只这两三处深色 |
| `color.on-inverse` | 硝烟米 | `#EFE5CD` | 胶片黑上的文字 |

**插画专用**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.rust` | 铁锈橙 | `#B65B31` | 插画、幕帘亮部、灯泡、喇叭。比 danger 亮一档，只给画用，不做文字 |

对比度备注：`text-faint` 允许低于 4.5（占位符、装饰、双线框线）；其余成对 token 全部达标（check 卡的八对都 ≥ 4.5）。

**阴影**永远带暖褐底色（rgba(44, 34, 20, …)），不用冷黑。卡片用 `shadow.card`，浮层与抬起态用 `shadow.float`。

**禁用的颜色**：纯黑 `#000000`；纯白做表面；冷灰（slate、zinc、蓝灰）；蓝紫与现代霓虹；高饱和色（饱和度高于 80%）；玻璃拟态与高光渐变；任何第二种交互色相。

## 3. 字体排印

三种声线：灯牌的、铅字印的、打字机哒出来的。

- **标题：`font.display`**。Limelight 是 Art Deco 的放映灯字，只管拉丁字母与数字；中文落到 ZCOOL XiaoWei（站酷小薇，旧海报味的宋体变体），再退到系统宋体。一律 400 字重——铅字与字幕卡没有粗体，层级全靠字号与字距：display 56px、H1 36px、H2 26px、H3 20px，display 与 H1 带 0.03em 字距。标题像片名，一口气读完。
  - **已知坑（务必处理）**：@fontsource/zcool-xiaowei 的 118 号子集把「回」（U+56DE）映射到了损坏的字形数据上，浏览器只会画出该字体自带的 .notdef 方块。example.css 顶部用一条同族名的 @font-face（`unicode-range: U+56de`，优先本地宋体、退化到随包的 Noto Serif SC 子集文件）覆写此码位；文案里用到「回」时请原样带上这条覆写，或干脆避开此字。
- **正文：`font.body`**。Newsreader Variable 管拉丁与数字，Noto Serif SC Variable 管中文，通栏衬线，像场刊的印刷体。正文 400，强调用 600。行高 1.6–1.7，一行最多 65 个字符；次级文字用褐色。字号：导语 19px、正文 16px、说明 14px。散文里的数字开 `font-variant-numeric: tabular-nums`。
- **标签与界面：`font.label`**。Special Elite 打字机体管拉丁字母与数字，中文退到苹方、思源黑体。票根编号、场次时间、导航链接、按钮、眉标都用它：14px / 400 / 0.05em 字距；小眉标用 `type.label-caps`（12px / 0.16em），拉丁自动大写——`control.label-transform: uppercase` 只影响拉丁，中文不受影响，正好做出「TODAY'S SHOW」式灯牌感。
- **中文黑体的唯一去处**是 label 的兜底（PingFang / 思源黑体）。标题永远不落黑体。
- 只有真正的代码用等宽字体；本风格的数字气质交给打字机体。

**禁用**：Inter、Roboto、system-ui 做身份字体；通用衬线（Times New Roman、Georgia）；标题加粗或字重超过 600；渐变、描边、发光的文字。

## 4. 组件规范

- **按钮**：高 48px（小号 40px），左右内边距 24px，打字机标签（拉丁自动大写、0.05em 字距）。
  - 主按钮：褪青底、奶油字。悬停提亮到 `color.primary-hover`，没有光晕。
  - 次按钮：胶片纸底加 1px 旧纸边，或旧纸底加胶片黑字。
  - 柔和按钮：青灰纸底、墨青字。
  - 文字按钮：褐字，悬停加深到胶片黑。
  - 按下 `scale(0.97)`，像按下一枚铅字。焦点是 2px 褪青描边、向外 offset 3px。一个视图里只有一个主按钮。
- **卡片**：胶片纸底，6px 圆角，1px 旧纸边，安静的阴影，内边距 24–32px。重要的「印刷品」（票根、字幕卡、灯牌面板）再内缩一圈 **3px double 双线框**（线色用 `text-faint` 或 `on-accent-soft`）——这是本风格的签名边框。
- **票根**：胶片纸底。撕口处 1px 虚线 + 两侧半圆缺口（缺口填页面底色 `bg`），存根一侧旧纸底、打字机字、条码装饰（两排 `repeating-linear-gradient` 画的装饰性条码）。圆角用 `radius.card`。
- **输入框**：胶片纸底，1px 旧纸边，4px 圆角，高 48px。标签在上方（`type.label`，褐），辅助说明在下方（`type.caption`，褐），错误说明用铁锈红。不用浮动标签。
- **标签**：直角感（`radius.control` 4px），不做药丸。默认牛皮底胶片黑字；选中青灰纸底墨青字；高亮芥末底深褐字——「修复版」「胶片放映」这类场次属性用高亮。
- **导航**：浅色、sticky。左边灯牌字标（芥末底、深褐 display 字、双线框的小牌匾），中间打字机文字链接，右边一个购票主按钮。底部一条 3px double 旧纸边。
- **加载**：骨架屏，牛皮底加芥末微光扫过。不用圆形转圈。
- **空状态**：一幅小装饰 SVG，一句旧式话术（「这一场还没有排片。」），一个操作。不要只写「暂无数据」。
- **错误状态**：就地一句礼节话（「这张票怕是没取成，再试一次。」），旧粉容器加铁锈深文字，并给出明确的恢复动作。不只用颜色区分。
- **Toast**：胶片黑底、硝烟米字（`color.inverse` / `color.on-inverse`），4px 圆角，柔和阴影，带打字机编号感（「NO. 1933-0842 已出票」）。
- **分割线**：1px 旧纸边；章节之间可用 3px double。能用留白就不用分割线。
- **进度与滑块**：6px 牛皮轨道，褪青填充。

## 5. Hero 与版式

Hero 是「灯一暗」的那一下。

- **Letterbox 舞台**：一块约 16:9 的胶片黑舞台（圆角 8px、1px 旧纸边），里面一幅放映厅插画：一束芥末黄的光锥打在幕布上、成排铁锈红座椅的剪影、尘埃光点、一枚褪青的出口灯牌。舞台带暗角（`effect.vignette`）、本地颗粒与极慢的闪烁。
- **字幕卡文字**：文字叠在舞台中央，居中排——这是片头字幕卡，本风格明确允许居中 Hero，一般规则里「禁居中」在这里让位。墨色字打在亮幕布上，正是默片字幕卡的反白：打字机眉标用深褐（`color.on-accent-soft`）、display 大标题用胶片黑（`color.text`）、一枚褪青主按钮。
- **标题**最多两行，具体、有画面（「回到放映厅。」）。不喊口号，不放感叹号。
- **只放一个主按钮**，按钮下不放小字。

版式规则：

- **网格优先，非对称。** 12 栏 CSS Grid，用 7/5、8/4 分栏。「本周重映」胶片条是明确允许的严格三栏网格——它是胶片画格，不是卡片行。不用 flexbox 的百分比算术（禁用 `calc(33% - 1rem)` 这类写法）。
- **版心**最大 1160px 居中。左右内边距：手机 20px、平板 32px、桌面 64px。
- **纵向节奏**：区块间距用 `space.section`。8px 基础单位，间距档位 8 / 16 / 24 / 32 / 48 / 64。
- **印刷品容器**有三种固定语法：胶片画格（1px 内衬边 + 深色条上下齿孔）、票根（见组件规范）、灯牌（芥末底 + 双线框 + display 字）。其余内容靠留白与发丝线，不用盒子包。
- **不重叠**：文字压图只允许出现在 Hero 舞台这一处，其余地方各占其位。`z-index` 只给导航、弹窗和遮罩用。
- **全高区块**用 `min-height: 100dvh`，不用 `100vh`。
- **圆角语言**：直角到 8px（sm 3 / md 4 / card 6 / lg 8），输入框与控件 4px。没有药丸，没有大圆角白卡。

## 6. 响应式

硬性要求：每个屏幕都要在 375px、768px、1440px 三个宽度下成立，任何宽度都不出现横向滚动。网格子项一律 `min-width: 0`。

- **900px 以下**：所有多栏布局塌成单栏；胶片条竖排成片单（齿孔仍在上下）；票根的存根移到底部，撕口从竖转横；导航链接收进带文字的菜单按钮，不要光秃秃的汉堡图标。
- **字号缩放**：舞台标题 `clamp(2rem, 5vw, 3.5rem)`。正文不小于 14px，尽量 16px。
- **触控目标**：最小 44px。
- 长英文与编号处 `overflow-wrap: anywhere`（票号、表头）。
- 胶片条的 hover 横移在触屏上不触发，属可接受的装饰损失。

## 7. 动效

- **手感**：放映机式的机械慢。base 360ms，缓动 `cubic-bezier(0.45, 0, 0.25, 1)`（缓入缓出，像马氏轮的间歇运动）。不用线性缓动，不用弹跳。
- **常驻微循环，幅度小到容易错过**：放映机光锥缓慢摆动（约 11s 往复，摆幅 ±1.5°）；尘埃光点在光柱里上浮消散（10–14s 一轮）；舞台极慢的轻微闪烁（opacity 0.97–1，约 7s）。一个视图同时最多两三处循环，宁可少不可闹。
- **字幕卡淡入后停留**：Hero 文字依次上浮 12px 淡入（间隔约 90ms），只播一次，不随滚动重播。
- **悬停**：卡片抬起 2px、阴影加深；胶片条齿孔横向滑动（transform，linear 循环）；按钮提亮到 `color.primary-hover`。
- **性能**：只动 `transform` 与 `opacity`。颗粒与暗角放在 `pointer-events: none` 的伪元素上。`prefers-reduced-motion` 由底座统一降级，不写 JS 动画。

## 8. 插画与图像

- **风格**：装饰艺术（Art Deco）与平面剪影。几何形、对称构图、扇形光线、饰花线条，描边不超过 2px。不要 3D 渲染，不要光亮的企业风矢量图，不要照片拼贴。
- **视觉锚点**：每个页面一幅认真的大幅内联 SVG（如放映厅）：固定 viewBox、`role="img"`、中文 `aria-label`、`max-width: 100%`；SVG 内渐变与 clipPath 的 id 以 `old-film-` 开头。
- **只用色板颜色。** SVG 里写死的色值仅限下表：

| 色值 | 用途 |
| :-- | :-- |
| `#282115` | 厅壁（胶片黑） |
| `#221A10` | 厅壁暗部、地面 |
| `#1E170D` | 台口、放映窗框、银幕木框 |
| `#5A2416` | 近排座椅剪影（最暗） |
| `#8C3A22` | 幕帘深部、中排座椅 |
| `#6E2C1A` | 幕帘褶皱阴影 |
| `#A3492A` | 远排座椅、幕帘（铁锈红） |
| `#B65B31` | 幕帘亮部檐口、喇叭（rust） |
| `#2F6459` | 出口灯牌底（褪青） |
| `#3A7266` | 灯牌描边与光晕 |
| `#5E6C30` | 画中枝条（橄榄绿） |
| `#DCCCA6` | 画中断墙（牛皮） |
| `#2C2214` | 画中线条、音符 |
| `#6C5840` | 画中裂纹、声波弧线（褐） |
| `#F8F1E0` | 幕布亮部 |
| `#E2D3AC` | 幕布暗部（渐变端） |
| `#EFE5CD` | 尘埃、画中天光（硝烟米） |
| `#E4CB80` | 光束、灯泡、画中月（芥末黄） |

- **小幅插画**（影片画格里的剪景）：一座春园、一支喇叭、一片渔火——每幅不超过十个形状，同样只用上表颜色。
- **头像**：芥末底深褐字的首字母，圆形。不用外链照片（不用 picsum / unsplash）。
- **图标**：1.5px 描边，圆头，单色（褐或胶片黑），20–24px。任何地方都不用 emoji。

## 9. 反模式

- 不用 emoji，界面、文案、代码、alt 文本里都不用。
- 不用现代扁平蓝紫、高饱和色、渐变文字、发光标题；霓虹只属于旧灯牌（出口牌、灯标），不给标题和按钮加光。
- 不用玻璃拟态、高光渐变、厚重彩色投影。
- 不用大圆角白卡与药丸控件；圆角最大 8px。
- 不用黑体 / 无衬线做标题；标题不加粗，全部 400 字重。
- 不用纯黑 `#000000`；不用纯白做表面；不用冷灰。
- 不做脏乱 grunge：不撕纸、不泼墨、不堆噪点；颗粒与划痕保持「有颗粒但干净」。
- 不做青橙现代大片调色：不搞全站深色界面，胶片黑只用于放映厅舞台与页脚。
- 不要三个等宽圆角白卡并排（胶片条的画格是简报明确允许的严格网格）；不要便当盒磁贴。
- 文字不压图，唯一例外是 Hero 舞台的字幕卡。
- 不编造统计数字与凑整的假数据；不用「张三 / Acme / Nexus」占位名；不用「标签 // 年份」格式。
- 不用 AI 味的套话（「赋能」「无缝」「重塑」「引领未来」）；不堆感叹号；不制造紧迫感（「限时」「错过再等一年」）。
- 不网络化：不说「上线」「打卡」「种草」，用「开演」「散场」「明日重映」这套词。
- 不用圆形转圈加载；不用光秃秃的汉堡图标；不用 `h-screen`（用 `min-height: 100dvh`）。
- `text-faint` 只做占位与装饰，不给需要阅读的内容。
