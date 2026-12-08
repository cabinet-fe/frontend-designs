---
name: 浮世绘
en: Ukiyo-e
summary: 江户木版锦绘套印：松烟墨线框骨、贝洛蓝与朱赤专色，楮纸错版硬影。
theme: light
order: 14
dial:
  density: 5
  variance: 6
  motion: 3
color:
  bg: '#F4EDE0'
  surface: '#FBF7EC'
  surface-muted: '#EBE1CE'
  surface-strong: '#DFD2B8'
  border: '#231E18'
  hairline: '#C6B99E'
  text: '#1F1A15'
  text-muted: '#574E42'
  text-faint: '#877D6E'
  primary: '#1B4B72'
  on-primary: '#FBF7EC'
  primary-hover: '#265E8C'
  primary-soft: '#D7E3EC'
  on-primary-soft: '#12334F'
  accent-soft: '#F0D9B5'
  on-accent-soft: '#682815'
  success: '#2C6B4F'
  danger: '#B83824'
  danger-soft: '#F5D8D2'
  on-danger-soft: '#6B1A0D'
  inverse: '#1F1A15'
  on-inverse: '#F4EDE0'
  vermilion: '#B83824'
  on-vermilion: '#FBF7EC'
  indigo-deep: '#173452'
  mist-blue: '#9AB6CC'
  ochre: '#C4933B'
  ochre-soft: '#E5CAA0'
  wisteria: '#8E7CA8'
  sumi-wash: '#3D352C'
font:
  display: "'Shippori Mincho B1', 'Noto Serif SC Variable', serif"
  body: "'EB Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Kaisei Decol', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 64px, weight: 800, line: 1.15, tracking: 0.02em }
  h1: { font: display, size: 40px, weight: 800, line: 1.25, tracking: 0.02em }
  h2: { font: display, size: 28px, weight: 700, line: 1.3 }
  h3: { font: display, size: 20px, weight: 700, line: 1.4 }
  lede: { font: body, size: 18px, weight: 400, line: 1.7 }
  body: { font: body, size: 16px, weight: 400, line: 1.75 }
  caption: { font: body, size: 14px, weight: 400, line: 1.6 }
  label: { font: label, size: 13px, weight: 700, line: 1.2, tracking: 0.06em }
  label-caps: { font: label, size: 12px, weight: 700, line: 1.2, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 6.5rem)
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
  card: '3px 3px 0 #1F1A15'
  float: '5px 5px 0 #1F1A15'
  control: '2px 2px 0 #1F1A15'
  control-hover: '3px 3px 0 #1F1A15'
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
  grain: 0.06
  wood: 'repeating-linear-gradient(180deg, rgb(31 26 21 / 0.045) 0 1px, transparent 1px 8px)'
motion:
  fast: 160ms
  base: 300ms
  slow: 600ms
  ease: cubic-bezier(0.22, 0.9, 0.32, 1)
---

# 浮世绘 · Ukiyo-e

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

江户木版锦绘工房与歌川、北斋《富岳三十六景》的套印版式美学。主版先刻出硬朗统一的 2px 松烟墨线（`border`），再把普鲁士蓝、浅暖赭、朱赤、藤紫等色版逐一按「见当印」套印到微黄的楮纸和纸上。整个界面如同一册打开的木版图录与料理折帖：平面、克制、边角锋利，每一张短册卡片都带着错版硬偏移投影与版木纹理。

关键词：木版套印、见当注记、松烟墨线、贝洛蓝、暖赭底、擦色晕染（Bokashi）、和纹几何、直角硬影。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 疏朗有序。以 2px 墨线双框与几何和纹带分段，每区只讲一件事，留白如楮纸余边 |
| 变化 | 6 / 10 | 非对称海报分栏与 5/4/3 错落短册布局，竖排短册题签与横排正交构成张力 |
| 动效 | 3 / 10 | 印版压纸般的沉稳。入场微升定格，切换套印版次时墨色即时重排，绝无弹跳 |

**平面与错版重影，是这套风格的骨架。** 所有容器保持 `0px` 直角，深度不靠模糊高斯阴影，而靠 `3px 3px 0 #1F1A15` / `5px 5px 0 #1F1A15` 的实心错版硬投影，仿佛木版多压一次产生的实墨重影。

**双框短册与材质隐喻。** 重要卡片外框用 2px `color.border`（`#231E18`）勾勒，内侧缩进 6–7px 套一圈 1px `color.hairline`（`#C6B99E`）细内框。背景铺设 `effect.grain`（0.06）模拟楮纸纤维，大幅海报版面叠加 `effect.wood` 模拟樱木版材横纹，绝不出现玻璃反光或塑料高光。

## 2. 色彩

江户多色套印有严格的色版纪律：纸墨打底、贝洛蓝主交互、暖赭作浅点缀底、朱赤留给印章落款。全部前景与背景配对均满足 WCAG AA（≥ 4.5:1）。

**纸与墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 楮纸白 | `#F4EDE0` | 页面画布。未漂白的和纸底色，温润耐读 |
| `color.surface` | 胡粉纸 | `#FBF7EC` | 短册卡片、海报衬底、输入框表面 |
| `color.surface-muted` | 淡砂 | `#EBE1CE` | 表格表头、次级按钮悬停、版次注记底槽 |
| `color.surface-strong` | 熟宣 | `#DFD2B8` | 默认 Chip 标签底、进度条轨道、骨架屏底色 |
| `color.border` | 松烟墨线 | `#231E18` | 2px 主版结构线、卡片与输入框外框 |
| `color.hairline` | 淡墨内线 | `#C6B99E` | 短册卡片的内嵌细框线与表内次级分割 |
| `color.text` | 松烟墨 | `#1F1A15` | 主文字与硬投影墨色，比对 bg 达 14.8:1，不用纯黑 `#000000` |
| `color.text-muted` | 灰茶墨 | `#574E42` | 导语、表格表头、辅助注记，比对 bg 达 7.0:1 |
| `color.text-faint` | 枯墨 | `#877D6E` | 占位符与禁用文字，不承载需精读的正文 |

**主交互色：贝洛蓝（普鲁士蓝）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 贝洛蓝 | `#1B4B72` | 主按钮、选中态、Tabs 下划线、焦点环（江户进口洋蓝颜料） |
| `color.on-primary` | 胡粉白 | `#FBF7EC` | 贝洛蓝底上的文字与图标（对比度 8.5:1） |
| `color.primary-hover` | 浅群青 | `#265E8C` | 悬停态蓝版色阶 |
| `color.primary-soft` | 浅缥 | `#D7E3EC` | 柔和按钮（tonal）、info 提示条、选中标签底色 |
| `color.on-primary-soft` | 浓蓝靛 | `#12334F` | 浅缥底上的文字（对比度 9.9:1） |

**浅点缀与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 浅暖赭 | `#F0D9B5` | 高亮标签、和纸温润点缀底与夕照版面擦色基底 |
| `color.on-accent-soft` | 焦赭褐 | `#682815` | 浅暖赭底上的深褐文字（对比度 8.0:1） |
| `color.success` | 常盘绿 | `#2C6B4F` | 成功状态圆点与确认提示 |
| `color.danger` | 朱砂红 | `#B83824` | 校验错误描边与危险提示 |
| `color.danger-soft` | 淡朱 | `#F5D8D2` | 错误提示条背景 |
| `color.on-danger-soft` | 暗苏芳 | `#6B1A0D` | 淡朱底上的深红文字（对比度 8.8:1） |
| `color.inverse` | 整版墨 | `#1F1A15` | Toast 黑札底色 |
| `color.on-inverse` | 楮纸白 | `#F4EDE0` | 黑札反白文字（对比度 14.8:1） |

**木版套印专色（仅用于版画海报、几何和纹、印章落款）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.vermilion` | 朱赤 | `#B83824` | 落款印章、短册竖签、夕照版主墨与朱日圆盘 |
| `color.on-vermilion` | 胡粉白 | `#FBF7EC` | 朱赤印章上的反白刻字（对比度 5.4:1） |
| `color.indigo-deep` | 浓绀 | `#173452` | 擦色晕染深端、青海波深线版 |
| `color.mist-blue` | 远缥 | `#9AB6CC` | 蓝摺版擦色中阶 |
| `color.ochre` | 黄土 | `#C4933B` | 麻叶纹几何线、夕照版霞带 |
| `color.ochre-soft` | 淡黄土 | `#E5CAA0` | 夕照版擦色中阶 |
| `color.wisteria` | 藤紫 | `#8E7CA8` | 季节图鉴辅色与版次印记点缀 |
| `color.sumi-wash` | 淡松烟 | `#3D352C` | 墨摺单色版次阶墨色 |

## 3. 排版与字阶

三套刻本衬线字族各司其职，全部自托管导入：

- **展示与标题 `font.display`**：`'Shippori Mincho B1', 'Noto Serif SC Variable', serif`。Shippori Mincho B1 以 700/800 字重接管数字、拉丁字母与日文汉字，中文由 Noto Serif SC Variable 承接，保持刀刻明朝体的锐利起落。`display` 为 `64px / 1.15 / 800`（窄屏随 `clamp` 缩放），`h1` 为 `40px / 1.25 / 800`，`h2` 为 `28px / 1.3 / 700`，`h3` 为 `20px / 1.4 / 700`。
- **正文 `font.body`**：`'EB Garamond Variable', 'Noto Serif SC Variable', 'Songti SC', serif`。`lede` 18px / 1.7，`body` 16px / 1.75，`caption` 14px / 1.6。典雅古典的衬线数字与汉字共同构成长文阅读节奏。
- **标签与数据 `font.label`**：`'Kaisei Decol', 'Noto Serif SC Variable', serif`。Kaisei Decol 的微圆角笔锋赋予价目、标签、按钮独特的明治印本辨识度。`label` 为 `13px / 1.2 / 700 / 0.06em`，`label-caps` 为 `12px / 1.2 / 700 / 0.14em`。价目与统计数值必须开启 `font-variant-numeric: tabular-nums`。
- **竖排特权**：仅用于海报竖排短册题签、区块序签与朱赤落款印（`writing-mode: vertical-rl`），正文与表单永远横排。

## 4. 布局与空间

- **网格与节奏**：采用 12 栏 CSS Grid。Hero 采用 5/7 或 6/6 非对称双框分栏；「本季三品」使用 `5fr / 4fr / 3fr` 不等宽错落列（第二、三列依次下沉 `32px` 与 `64px`，900px 以下归为单栏），严禁三等分齐平 SaaS 卡片。所有网格子项强制 `min-width: 0`。
- **间距体系**：基于 `space`（`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `2xl: 48px`），区块纵向呼吸由 `space.section`（`clamp(4rem, 9vw, 6.5rem)`）控制。版心最大宽度 `1180px`，左右留白 `clamp(20px, 4vw, 64px)`。
- **零圆角铁律**：全站 `radius` 全部为 `0px`，依靠边框粗细、双线内框与硬偏移投影界定层级。

## 5. 组件

- **按钮（`Button`）**：直角 `0px`，高 `48px`（小号 `40px`），自带 `2px 2px 0 #1F1A15` 偏移投影；悬停加深或换版，阴影增至 `3px 3px 0 #1F1A15`；按下执行 `translate(2px, 2px)` 并收掉投影，模拟版木压入纸面。焦点环为 2px 贝洛蓝外描边，offset `3px`。
- **双框短册卡（`Card`）**：2px `color.border` 外框 + `outline: 1px solid var(--color-hairline); outline-offset: -7px` 内框 + `shadow.card`。
- **标签（`Chip`）**：默认熟宣底配松烟墨字；选中态用浅缥底配浓蓝靛字；高亮态用浅暖赭底（`accent-soft`）配焦赭褐字（`on-accent-soft`），用于「季限定」「初刷」等标示。
- **页签（`Tabs`）与表格（`Table`）**：`Tabs` 底部 2px 墨线分隔，激活项亮出贝洛蓝底线；`Table` 表头用淡砂底，单元格以 2px 墨线分隔，数字列保持等宽对齐。
- **表单与提示（`Field`、`Check`、`Alert`、`Toast`）**：输入框直角 48px，标签居上；复选框/单选框触控区 ≥ 44px；`Toast` 采用整版墨反白黑札配硬投影。

## 6. 动效

- **克制入场**：仅用 `transform` 与 `opacity`，入场动效 `ukiyo-e-rise` 在 `300ms cubic-bezier(0.22, 0.9, 0.32, 1)` 内完成 6px 位移淡入。
- **状态交互**：切换套印版次（蓝摺版 / 朱赤版 / 墨摺版）或点选料理拆解食单时，颜色与参数条在 `160ms–300ms` 内平滑落版，不添加无限漂浮、霓虹闪烁或弹性过冲动画。
- **无障碍**：跟随底座 `prefers-reduced-motion: reduce` 自动降为即时切换。

## 7. 插画与材质

- **绝对禁止具象简笔画 SVG**：严禁手写 SVG 绘制波浪爪、山峰、太阳、飞鸟、花瓣、枫叶或人物物体轮廓。
- **合法的视觉语言**：
  1. **木版擦色晕染（Bokashi）**：利用多层纯 CSS 线性渐层模拟版画师以湿布在木板上擦拭出的浓淡过渡（仅限海报色带）。
  2. **精密传统几何和纹**：使用 SVG `<pattern>` 与标准几何路径平铺 **青海波（Seigaiha）**、**麻叶纹（Asanoha）** 与 **七宝纹（Shippō）**，以及纯 CSS 双层 `radial-gradient` 青海波分割带。
  3. **见当印与几何日轮**：海报四角安置江户木版印刷特有的「见当（Kentō）」直角对位线，配合纯粹同心几何圆盘与色带，构成高度抽象化的现代木版海报。
- **所有 SVG 与 CSS 颜色均通过 `var(--color-*)` 消费 token**，不在样式表中写死孤立色值。

## 8. 文案语气

像老铺版画屋主人亲笔写就的图录折帖：短句、精准、重风土与节气（如「鸣门寒鲷 · 昆布一夜渍」「初刷五版套印」「周一定休」），不堆砌感叹号，不用网络营销流行词或空洞形容。

## 9. 禁用模式

- 禁止使用任何圆角（`border-radius > 0`）、模糊弥散投影、毛玻璃拟态或霓虹发光。
- 禁止手绘具象物体简笔画 SVG（浪花爪、花朵、叶子、山峰、动物、器皿简笔）。
- 禁止在 `example.css` 中散落硬编码 `#hex` 色值。
- 禁止三个等宽 SaaS 卡片并排、假头像用户评价、邮箱订阅框或 `99.99%` 类伪造统计。
- 禁止使用纯黑 `#000000`、纯白 `#FFFFFF`、`Inter` 字体、emoji 与外部图床链接。
