---
name: 建筑蓝图
en: Blueprint
summary: 普鲁士深蓝底上的白描细线与等宽标注，不发光、哑光纸感的精密测绘理性。
theme: dark
order: 18
dial:
  density: 8
  variance: 4
  motion: 2
color:
  bg: '#0B2545'
  surface: '#0F2E57'
  surface-muted: '#133869'
  surface-strong: '#1A447C'
  border: '#2A5A96'
  text: '#F4F8FD'
  text-muted: '#A9C4E4'
  text-faint: '#6F93BE'
  primary: '#FFFFFF'
  on-primary: '#0B2545'
  primary-hover: '#DCE8F6'
  primary-soft: '#123869'
  on-primary-soft: '#D8E8FA'
  accent-soft: '#0E3A66'
  on-accent-soft: '#FFD27A'
  accent: '#FFC857'
  success: '#7BE0B0'
  danger: '#FF8A7A'
  danger-soft: '#4A1B1E'
  on-danger-soft: '#FFC2BA'
  inverse: '#F4F8FD'
  on-inverse: '#0B2545'
  line: '#3B6BA8'
font:
  display: "'Saira Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  body: "'IBM Plex Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Martian Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 52px, weight: 600, line: 58px, tracking: 0.02em }
  h1: { font: display, size: 36px, weight: 600, line: 44px, tracking: 0.02em }
  h2: { font: display, size: 26px, weight: 600, line: 34px }
  h3: { font: display, size: 19px, weight: 600, line: 27px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 15px, weight: 400, line: 25px }
  caption: { font: label, size: 13px, weight: 400, line: 20px }
  label: { font: label, size: 12px, weight: 500, line: 16px, tracking: 0.08em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
radius:
  sm: 0px
  md: 2px
  lg: 2px
  field: 0px
  control: 0px
  card: 2px
border:
  width: 1px
control:
  height: 44px
  height-sm: 36px
  padding-x: 18px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 90ms
  base: 160ms
  slow: 260ms
  ease: cubic-bezier(0.2, 0, 0, 1)
effect:
  grain: 0.05
  grid-line: rgba(244, 248, 253, 0.06)
  grid-strong: rgba(244, 248, 253, 0.12)
---

# 建筑蓝图 · Blueprint

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

像一张摊在绘图桌上的氰版晒图纸：普鲁士蓝底、白色细线、等宽标注，一切都被网格与尺寸约束着。它不是科幻全息，也不是霓虹终端——**不发光、没有辉光、没有渐变光晕**，只有哑光纸面上 1px 的白线和压得住的深蓝。

关键词：测绘、约束、哑光、精密、克制。

- 密度 8：图纸是信息密集的，图签、轴号、尺寸、说明挤在一起但各有其位。
- 变化 4：层级靠线宽、字阶与网格对齐拉开，不靠大小对比和色彩。
- 动效 2：只有状态切换，没有任何表演性的动画。

## 2. 色彩

- `bg` 普鲁士蓝：整页底色，也是晒图纸的药膜面，永远不做渐变。
- `surface` / `surface-muted` / `surface-strong`：三档深浅，只用来区分「图框内 / 键槽 / 表头」，不允许出现第五种蓝。
- `text` 近白：白描线与正文；`text-muted` 淡蓝写说明文字；`text-faint` 只给占位符与辅助刻度。
- `primary` 纯白：主操作是一块「白墨」，上面反蓝字，悬停降到 `primary-hover`。它靠面积而不是亮度成立，所以绝不加辉光。
- `primary-soft` / `on-primary-soft`：白墨的淡蓝衬底与衬底上的浅字，给 tonal 按钮、info 提示条与选中标签用。
- `accent-soft` 深蓝底配 `on-accent-soft` 琥珀：琥珀是**批注色**，只用于尺寸标注、修订提示、需要被看见的小面积文字，不铺大面；`accent` 是琥珀本体，只给样板色卡与图形填充，不直接当文字色。
- `border` / `line` 两档中蓝：`border` 是基础组件的默认框线（卡片、输入框、表格行线、提示条），`line` 亮一档，画版面里的图框、分割线与图纸辅助线；纸面网格取 `effect.grid-line`（细格）与 `effect.grid-strong`（粗格）两层半透明白，`effect.grain` 是底座纸纹层的透明度，压住「晒图纸」的哑光颗粒感。
- `danger` 淡红只用于作废图章与错误，铺 `danger-soft` 底时配 `on-danger-soft` 字；`success` 只用于「已校核」；`inverse` / `on-inverse` 只给 toast 这类反色浮层。

规矩：任何颜色都不配 `box-shadow` 发光；不出现高饱和的青、品红、荧光色；琥珀色不得当作区块底色。

## 3. 字体排印

- 标题用 Saira Variable，带宽度轴，大标题压到约 87.5% 宽度，字距略开，像图签里的工程字。
- 正文用 IBM Plex Sans Variable，说明书式的理性正文，中文落到思源黑体。
- 标注一律 Martian Mono Variable：图号、比例、坐标轴号、尺寸数字、日期全部等宽，字距 0.08em，拉丁与数字大写（`control.label-transform`）。
- 字阶：display 52 / h1 36 / h2 26 / h3 19，行高收紧在 1.1~1.3；正文 15/25，导语 18/30。
- 数字必须等宽并对齐，单位与数字之间留一个空格；坐标与标高写成 `+3.600` 这种工程记法。
- 禁用：书法体、圆体、高对比衬线、任何带手写感或装饰感的字体。

## 4. 组件规范

- 按钮：直角，1px 白线；primary 白底蓝字，secondary 透明底白线，tonal 深蓝底，ghost 只剩文字。悬停只换底色，按下位移 1px，没有缩放与阴影。
- 输入框：直角，1px 白线，聚焦时 2px 白色焦点环向外让 2px。
- 卡片：就是「图框」，2px 圆角、1px 中蓝框线、无阴影；卡片底部带图签条（图号 / 比例 / 阶段）。
- 标签：直角小方块，等宽字，用于「已校核 / 施工中 / 作废」这类状态。
- 表格：细线表，表头深蓝底；图号、比例这类标注列用等宽字，纯数字列右对齐。
- 进度条：细到 4px 的白线，表示出图进度；点缀进度用琥珀。
- 开关与复选框：方形，无圆角；选中态是实心白块。
- 分割线：1px 通栏；不允许用阴影、渐变或空白替代线。
- 焦点：始终是 2px 白色外框，任何情况下都不能去掉。

## 5. Hero 与版式

- 版心 1200px，左右留白按 24px 网格走；所有区块对齐到 24px 基线网格。
- Hero 是一张完整的图纸：顶部图签栏四格（项目 / 图号 / 比例 / 阶段），中间大幅平面或剖面线稿，底部一行比例尺与指北针，说明文字放在图稿右侧。
- 标题一到两行，导语一句，行动号召最多两个（查看图纸 / 预约看图）。
- 图稿永远带尺寸标注：至少两条尺寸线、三个轴号；没有标注的图不算图稿。
- 纵向节奏：区块间距 64px，区块内 24px；图框内留白 16px。

## 6. 响应式

- 1440：图稿与说明左右两栏（7 : 5），图签栏四格横排。
- 768：图稿占满宽度，说明移到图稿下方，图签栏两格一行。
- 375：图签栏一格一行；图稿随宽度等比缩小，尺寸标注与轴号跟着变小但不消失；项目索引只留图号、项目、阶段三列；导航链接收进菜单。
- 触控目标最小 44 × 44；表格靠收列适配窄屏，任何宽度都不出现横向滚动，表格容器内也不行。

## 7. 动效

- 手感干脆、无回弹：fast 90ms / base 160ms / slow 260ms，缓动 cubic-bezier(0.2, 0, 0, 1)。
- 没有常驻微循环；入场位移不超过 8px。
- 悬停只换颜色（线变亮、底变深），不放大、不抬升、不加阴影。
- 按下位移 1px，模拟笔尖落纸。
- `prefers-reduced-motion` 下所有过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 题材：平面图、剖面图、立面图、节点大样、比例尺、指北针。
- 画法：纯线稿，细部描边 1px，墙体等结构线加粗到 3px 靠线宽分层级；无填充或只用 `primary-soft` 做 6% 以下的淡填充；不画投影、不画材质、不上色。
- 装框：每张图都套图框与图签，图框外侧留 16px 空白。
- 图标：几何直角图标，1px 描边，方头端点，不用圆角线性图标。
- SVG 里只允许 `currentColor`；其余颜色一律取 CSS 变量。

## 9. 反模式

- 颜色：霓虹青、发光辉光、彩虹渐变、高饱和强调色。
- 字体：手写体、圆体、等宽字体用在长正文。
- 形状：大于 2px 的圆角、任何阴影与模糊。
- 版式：随意的留白、脱离网格的元素、没有尺寸标注的图稿。
- 文案：营销腔、感叹号、夸张承诺。
- 动效：弹跳、旋转、视差、超过 300ms 的过渡。
