---
name: 瑞士国际主义
en: Swiss International
summary: 网格、无衬线、信号红。以精确的模数与排版秩序构筑空间。
theme: light
order: 2
dial:
  density: 5
  variance: 5
  motion: 2
color:
  bg: '#F7F7F3'
  surface: '#FFFFFF'
  surface-muted: '#ECECE6'
  surface-strong: '#DFDFD7'
  border: '#C8C8C0'
  ink-line: '#141414'
  text: '#111111'
  text-muted: '#4E4E4A'
  text-faint: '#7C7C76'
  primary: '#D41910'
  on-primary: '#FFFFFF'
  primary-hover: '#B5140C'
  primary-soft: '#FBE2E0'
  on-primary-soft: '#7D0C06'
  accent-soft: '#EAEAE2'
  on-accent-soft: '#111111'
  success: '#2A6B3F'
  danger: '#D41910'
  danger-soft: '#FBE2E0'
  on-danger-soft: '#7D0C06'
  inverse: '#111111'
  on-inverse: '#F7F7F3'
  grid-line: 'rgba(212, 25, 16, 0.16)'
  grid-tint: 'rgba(212, 25, 16, 0.035)'
  grid-hairline: 'rgba(20, 20, 20, 0.07)'
font:
  display: "'Archivo Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  body: "'Archivo Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'IBM Plex Mono', 'Archivo Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 76px, weight: 800, line: 0.96, tracking: '-0.04em' }
  h1: { font: display, size: 46px, weight: 700, line: 1.08, tracking: '-0.03em' }
  h2: { font: display, size: 30px, weight: 700, line: 1.18, tracking: '-0.02em' }
  h3: { font: display, size: 19px, weight: 600, line: 1.3 }
  lede: { font: body, size: 18px, weight: 400, line: 1.6 }
  body: { font: body, size: 15px, weight: 400, line: 1.68 }
  caption: { font: body, size: 13px, weight: 400, line: 1.55 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.2, tracking: '0.16em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4.5rem, 9vw, 7.5rem)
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
  width-strong: 2px
  width-heavy: 4px
shadow:
  card: 'none'
  float: 'none'
control:
  height: 48px
  height-sm: 44px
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

1950 至 1960 年代苏黎世国际主义平面与建筑年鉴。以 Josef Müller-Brockmann 的理性网格系统为骨，以建筑测绘图谱的精密尺度为皮：纸面哑光微暖，字族凌厉且不对称，信号红仅在关键轴线或核心筒处落笔一次。没有圆角，没有阴影，没有多余的装饰线——比例与网格本身就是审美。

关键词：苏黎世网格、模数比例、无衬线张力、等宽图签、信号红、正交规线、建筑年鉴。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 5 / 10 | 版面充实、结构紧凑。栏线与顶线将信息钉在精确的模数交点上，留白是经过计算的呼吸空间 |
| 变化 | 5 / 10 | 强不对称构图，但严格受 12 栏网格约束。巨型标题跨 7 栏，右侧模数矩阵跨 5 栏，左重右密 |
| 动效 | 2 / 10 | 克制且干脆。交互切换与悬停只做颜色与边框状态跃迁，不做位移、弹性或光晕 |

**秩序本身就是设计。** 每个主区块顶部以 `2px` 墨线（`border.width-strong` + `color.ink-line`）起头，配合等宽编号（`01`、`02`、`03`）与全大写英文图签建立目录检索系统。版面中的所有对齐必须能够回溯到 12 栏或 3 等分模数网格，页面甚至可以直接提供「12 栏网格叠层」开关供校对参考。

**材质隐喻：档案纸与制图油墨。** `color.bg` 采用温暖哑光档案纸白 `#F7F7F3`，卡片与图纸面板采用纯白 `#FFFFFF` 作为贴附纸层。正文字体使用油墨黑 `#111111`，结构主线使用 `#141414`，严禁使用刺眼的 `#000000` 纯黑。没有装饰性渐变，没有模糊玻璃，整套界面的视觉深度完全来自纸面灰阶（`#F7F7F3` → `#FFFFFF` → `#ECECE6` → `#DFDFD7`）与 1px/2px 规线的切分。

## 2. 色彩

红黑白，辅以哑光档案纸灰阶。

**纸与墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 档案纸白 | `#F7F7F3` | 页面默认画布底色，模拟温暖哑光的建筑档案纸面 |
| `color.surface` | 纯白 | `#FFFFFF` | 图纸底板、表格行、输入框表面 |
| `color.surface-muted` | 灰白 | `#ECECE6` | 表头底色、激活行底、次要结构底面 |
| `color.surface-strong` | 中灰 | `#DFDFD7` | 进度与开关轨道、标签底、图纸次要填充体块 |
| `color.border` | 灰线 | `#C8C8C0` | 发丝分栏线、表格行线、次要轮廓 |
| `color.ink-line` | 结构墨线 | `#141414` | 区块顶部 `2px` 粗规线、图纸外框、导航底线、方法论顶线 |
| `color.text` | 油墨黑 | `#111111` | 主标题、正文与核心可读文本，对纸白对比度 > 17:1 |
| `color.text-muted` | 深炭灰 | `#4E4E4A` | 次级说明、表头、参数名称、方法论正文，对纸白对比度 > 7.8:1 |
| `color.text-faint` | 浅灰墨 | `#7C7C76` | 输入框占位符、辅助标尺刻度与低优先级注释 |

**唯一的交互色与结构焦点**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 瑞士信号红 | `#D41910` | 主按钮、激活项编号角标、图纸红色核心筒、焦点环与交互高亮 |
| `color.on-primary` | 纯白 | `#FFFFFF` | 信号红底上的文字与编号 |
| `color.primary-hover` | 深信号红 | `#B5140C` | 主按钮悬停态，120ms 干脆切换 |
| `color.primary-soft` | 浅红底 | `#FBE2E0` | 柔和提示容器、选中标签底色 |
| `color.on-primary-soft` | 深红墨 | `#7D0C06` | 浅红底上的高对比度文字 |

**环境、状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 档案浅灰 | `#EAEAE2` | 大面积安静底、高亮标签、图纸辅助底块 |
| `color.on-accent-soft` | 油墨黑 | `#111111` | `accent-soft` 上的文字 |
| `color.success` | 森林绿 | `#2A6B3F` | 预约确认状态提示点与文字，不作按钮色 |
| `color.danger` | 信号红 | `#D41910` | 校验错误提示与边框 |
| `color.danger-soft` | 浅砖红 | `#FBE2E0` | 错误消息容器底 |
| `color.on-danger-soft` | 深砖墨 | `#7D0C06` | 错误容器内的文字 |
| `color.inverse` | 油墨黑 | `#111111` | 反色提示块、Toast 与高亮序号块 |
| `color.on-inverse` | 档案纸白 | `#F7F7F3` | 反色块内的文字 |
| `color.grid-line` | 网格参考线 | `rgba(212, 25, 16, 0.16)` | 12 栏教学叠层参考线的红色发丝边线 |
| `color.grid-tint` | 网格参考底 | `rgba(212, 25, 16, 0.035)` | 12 栏教学叠层的极淡栏位填充 |

**阴影全为 `none`。** 禁绝投影、禁绝外发光、禁绝渐变的装饰性底色。

## 3. 排版

双语无衬线海报张力 + 精密等宽建筑标注。

- **字体家族**：
  - `font.display` 与 `font.body`：`'Archivo Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。Archivo 拥有强烈的新怪诞无衬线几何张力与 100–900 可变字重，负责展示与正文。
  - `font.label`：`'IBM Plex Mono', 'Archivo Variable', 'Noto Sans SC Variable', monospace`。专用于标尺刻度、等宽编号（`01–06`）、轴号（`A–D`、`1–4`）、柱网与面积参数、全大写图签。
- **字阶梯度**：
  - `display`：**76px** / 800 / line-height `0.96` / tracking `-0.04em`（在移动端通过 `clamp` 平滑缩放），形成苏黎世海报式的压迫感与纪念碑感。
  - `h1`：**46px** / 700 / `1.08` / `-0.03em`；`h2`：**30px** / 700 / `1.18` / `-0.02em`；`h3`：**19px** / 600 / `1.3`。
  - `lede`：**18px** / 400 / `1.6`；`body`：**15px** / 400 / `1.68`；`caption`：**13px** / 400 / `1.55`。
  - `label`：**12px** / 500 / `1.2` / `0.08em`（等宽）；`label-caps`：**11px** / 600 / `1.2` / `0.16em`（全大写等宽图签）。
- **数字排版**：所有年份、标高、柱网跨度、建筑面积统一开启 `font-variant-numeric: tabular-nums`，确保纵列与表格数字严格垂直对齐。

## 4. 布局与空间

- **版心与 12 栏基准**：桌面端最大版心 `1280px`，左右留白 `clamp(20px, 4.5vw, 64px)`。桌面结构严格对齐 `repeat(12, minmax(0, 1fr))` 12 栏网格（栏间距 `16px`）。
- **顶栏标尺导航**：顶栏底部压 `1px` 结构墨线，边缘带精密刻度标尺线；右侧放置「12 栏网格」开关，开启后可在整个页面上方投射贯穿全文的 12 栏红色参考网格（`pointer-events: none`），将网格本身变为可检视的设计装置。
- **苏黎世海报式 Hero**：左侧 7 栏放置巨型负字距标题与精密坐标摘要；右侧 5 栏布置建筑模数切分矩阵，以 `8.4m × 3.6m` 为基准切割体块，**红色仅占据其中一格核心模数**。
- **不装卡片的三栏方法论**：三列严格等宽布局，仅以顶部 `2px` 墨线与大号等宽编号 `01 / 02 / 03` 分隔，绝不给列加底色或四周边框，杜绝 SaaS 三等分卡片感。
- **响应式塌缩**：
  - `960px` 以下 12 栏主分栏（Hero、年鉴索引与图纸联动区）退化为单栏纵排，左右分界竖线切换为横线。
  - `820px` 以下导航链接收进带文字的 `Menu` 按钮，网格开关保持可见且触控高度 `>= 44px`。
  - `375px` / `768px` / `1280px` / `1440px` 全宽度零横向滚动。

## 5. 组件

克制选用真正契合建筑档案与图纸台账气质的 `src/ui` 基础组件：

- **Button**：全直角（`radius: 0`），高度 `48px`（小号 `44px`，确保移动端触控达标），全大写标签（`uppercase`），无按压缩放（`press: none`），悬停仅变色，焦点环 `2px` 信号红。
- **Switch**：覆写为直角矩形轨道（`radius: 0`），用于顶栏「12 栏网格叠层」实时切换。
- **Tabs**：用于建筑图纸视口的 `平面结构 PLAN 1:200` 与 `立面剖切 ELEVATION 1:200` 模式切换，底部 2px 信号红指示当前视图。
- **Field & Check & Alert**：仅在预约阅览表单区克制使用，全直角 `1px` 边框，聚焦时边框变信号红；提交后就地给出 `Alert` 状态反馈。
- **禁止滥用**：不在年鉴页面硬塞头像证言（Avatar）、骨架屏（Skeleton）、进度条（Progress）或空搜索框（Empty）。

## 6. 动效

- **时长与曲线**：`fast: 120ms` / `base: 200ms` / `slow: 300ms`，缓动 `cubic-bezier(0.25, 0, 0.1, 1)`——如机械开关般干脆利落，无回弹、无惯性滑行。
- **状态跃迁**：项目索引行悬停与选中仅切换文字颜色、左侧红线与编号方块底色；视图切换、网格叠层显隐仅做 `opacity` 或颜色过渡，不做位移、放大、弹性或漂浮动画。
- **无障碍兜底**：全局遵守 `prefers-reduced-motion: reduce`。

## 7. 插画与材质

- **精密几何建筑结构图谱**：严禁任何人物剪影、树木花草、门扇小装饰等简笔画 SVG。所有图形锚点严格限定为：
  1. **正交建筑结构平面/立面 SVG**：仅由正交轴线（虚线）、轴号圆圈（`1–4`、`A–D`）、承重柱网黑方点、剪力墙实线、标高基准线（`±0.000` / `+3.600`）、比例尺标尺，以及 **唯一的瑞士信号红核心筒/中庭结构块** 构成。
  2. **SVG 变量绑定**：图纸内部描边与填充直接消费 `var(--color-ink-line)`、`var(--color-primary)`、`var(--color-border)`、`var(--color-surface-muted)`，与主题 token 保持单一事实来源。
- **纯 CSS 标尺材质**：顶栏边缘的精密比例标尺刻度由 CSS 重复线性标尺线构成，模拟建筑比例尺的物理刻痕，不使用任何位图、照片或光晕纹理。

## 8. 文案语气

客观、冷峻、建筑师式的声明体。

- 像竣工档案卡和施工图说明一样写作：短句、精确数字、无形容词堆砌、不用感叹号。
- 示范：「柱距 8.4 米。层高 3.6 米。核心筒偏置 1/3 跨。」「先画场地等高线，后谈体量。」
- 严禁空洞营销辞令（如「赋能」「重塑」「极致体验」），严禁使用 `LABEL // 2025` 拼接格式或编造 `99.99%` 等虚构统计数据。

## 9. 禁用模式

- 严禁出现任何非零 `border-radius`（圆角必须全为 `0px`）。
- 严禁使用投影、模糊毛玻璃、霓虹发光或装饰性渐变背景。
- 严禁使用衬线体、手写体或 `Inter` 字体。
- 严禁使用 `#000000` 纯黑。
- 严禁在 SVG 中绘制人物、树木、云朵、器物等具象简笔画。
- 严禁套用 SaaS 模板（吸顶广告条、三等分带框卡片、假用户头像评价、订阅邮箱框）。
- 严禁使用 emoji、感叹号以及 `100vh`（全高容器用 `100dvh`）。
