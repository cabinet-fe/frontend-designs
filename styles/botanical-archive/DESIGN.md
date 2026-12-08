---
name: 博物图鉴
en: Botanical Archive
summary: 陈年标本纸、橄榄绿与赭石褐，细线编目表与档案编号构成的理性自然档案。
theme: light
order: 26
dial:
  density: 7
  variance: 4
  motion: 2
color:
  bg: '#EFE7D4'
  surface: '#F6F0E0'
  surface-muted: '#E4DABB'
  surface-strong: '#D3C6A2'
  border: '#B8A982'
  text: '#2A2519'
  text-muted: '#5C5238'
  text-faint: '#7D7253'
  primary: '#4B5A2A'
  on-primary: '#F7F2E2'
  primary-hover: '#3D4A21'
  primary-soft: '#DCE2C4'
  on-primary-soft: '#2F3A18'
  accent-soft: '#EBD3B0'
  on-accent-soft: '#6B3F12'
  accent: '#8A5220'
  success: '#4F6B2E'
  danger: '#A33A22'
  danger-soft: '#F0D8CB'
  on-danger-soft: '#6E2210'
  inverse: '#2A2519'
  on-inverse: '#F6F0E0'
  ink: '#2A2519'
  ochre: '#8A5220'
  olive: '#4B5A2A'
font:
  display: "'Spectral', 'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Libre Baskerville Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'Courier Prime', 'Noto Serif SC Variable', monospace"
type:
  display: { font: display, size: 54px, weight: 400, line: 60px, tracking: -0.01em }
  h1: { font: display, size: 38px, weight: 400, line: 46px }
  h2: { font: display, size: 27px, weight: 400, line: 35px }
  h3: { font: display, size: 20px, weight: 700, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 15px, weight: 400, line: 26px }
  caption: { font: body, size: 13px, weight: 400, line: 21px }
  label: { font: label, size: 13px, weight: 700, line: 18px, tracking: 0.08em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
radius:
  sm: 2px
  md: 2px
  lg: 2px
  field: 2px
  control: 2px
  card: 2px
border:
  width: 1px
control:
  height: 44px
  height-sm: 36px
  padding-x: 18px
  press: none
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
motion:
  fast: 180ms
  base: 300ms
  slow: 480ms
  ease: cubic-bezier(0.4, 0, 0.2, 1)
effect:
  grain: 0.1
---

# 博物图鉴 · Botanical Archive

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一本十九世纪的植物志摊在标本馆的长桌上：陈年的标本纸、橄榄深绿与赭石褐、细线的编目表、打字机敲出来的档案编号、精密的植物线稿。它比动画风更**理性、克制、偏博物与自然档案**，比暖色治愈风更有**结构秩序和知识密度**。每一条记录都有编号、采集地、采集年份与拉丁学名。

关键词：标本、编目、线稿、学名、档案。

- 密度 7：编目表与标签把信息排得紧，但纸面的留白足够让线稿呼吸。
- 变化 4：层级靠字阶、斜体与细线，不靠颜色数量。
- 动效 2：慢而静，像翻一页旧纸。
- 纸面：`effect.grain` 0.1 的旧纸颗粒由底座铺满页面，示例不另加纹理。

## 2. 色彩

- `bg` 陈年标本纸：整页底色，是带黄的纸，不是米白。
- `surface` 略亮的标本卡纸 / `surface-muted` 纸背 / `surface-strong` 网点灰褐：三档只用来区分"卡、衬、禁用"。
- `border` 浅赭细线：编目表的横线、卡片与输入框的描边、区块分隔线；比 `ochre` 深赭浅一档，专管结构线。
- `text` 深墨褐：正文与标题；`text-muted` 褐灰写说明；`text-faint` 只给占位与页码。
- `primary` 橄榄深绿：主操作、表头、选中态；它是叶子的绿压暗之后的颜色，不是鲜绿。
- `accent-soft` 赭石浅底配 `on-accent-soft` 赭石褐：第二点缀，用于档案标签、点缀进度与表头分组。
- `ink` 深墨褐 / `ochre` 赭石 / `olive` 橄榄绿：页面画线稿、标注引线与标签时用的别名；`accent` 与 `ochre` 同值，是给组件用的深赭别名。
- `danger` 锈红只用于「已损坏」与错误，浅底 `danger-soft` 配深锈红字 `on-danger-soft`；`success` 橄榄绿只用于「已数字化」。

规矩：全页不出现饱和的绿、黄、红；橄榄绿不得铺满一个区块；赭石只走细线与小标签。

## 3. 字体排印

- 标题用 Spectral：古典衬线，字重 400，大标题稳重；**斜体只用于拉丁学名**，这是植物志的铁律。
- 正文用 Libre Baskerville Variable：为长文设计的衬线，400 写正文，编目说明用它的小字号。
- 标签用 Courier Prime：打字机等宽，字重 700，负责档案编号（`No. 0412`）、采集年份、页码。
- 字阶：display 54/60 · h1 38/46 · h2 27/35 · h3 20/28；导语 18/30，正文 15/26，说明 13/21，标签 13/18。
- 学名写成 *Ginkgo biloba* 这种"属名斜体 + 种加词斜体"的格式，中文名在前，学名在后。
- 禁用：几何无衬线、圆体、高对比 didone、手写体。

## 4. 组件规范

- 按钮：圆角 2px；primary 橄榄绿底纸色字，secondary 纸底浅赭线（`border`），tonal 浅橄榄底，inverse 深墨褐。悬停绿加深一档，按下不位移。
- 输入框：圆角 2px，1px 浅赭线（`border`），纸底；聚焦时 2px 橄榄绿焦点环向外让 2px。
- 卡片：就是"标本卡"，圆角 2px、1px 浅赭线（`border`）、**无阴影**；左上角贴一枚等宽编号，卡底是学名、中文名、部位的点线编目行。
- 标签：等宽小方块；默认纸底细线灰字，筛选项选中用橄榄绿底纸色字，点缀用 `accent-soft` 赭石浅底深赭字。
- 表格：细线编目表，只有横线，表头橄榄绿底纸色字；编号列等宽。
- 进度条：细到 4px 的橄榄绿线，表示数字化进度。
- 开关与复选：圆角 2px 的方形，选中态橄榄绿实心。
- 焦点：2px 橄榄绿外环，不能去掉。

## 5. Hero 与版式

- 版心 1160px，左右两栏：左侧一张大幅植物线稿，右侧是档案标签、学名、标题与导语。
- 档案标签是 Hero 的第一行：等宽字写 `No. 0413 · 采集于 1999 · 西谷`，像贴在标本上的签条。
- 标题一到两行，导语一到两句，行动号召最多两个（检索馆藏 / 预约参观）。
- 线稿必须带标注引线：至少三条引线指向叶、叶脉、花序。
- 纵向节奏：区块间距 64px，区块内 24px；标本卡之间 24px。

## 6. 响应式

- 1440：线稿与文案左右两栏（6 : 6），标本卡三列，编目表六列。
- 768：线稿移到文案上方，宽度收到 380px 以内居中；标本卡两列，落单的一张跨满一行居中。
- 375：全部单列；线稿占满宽度；编目表只留编号、中文名、学名三列；导航链接收进菜单。
- 触控目标最小 44 × 44；表格靠收列适配窄屏，任何宽度都不出现横向滚动，表格容器内也不行。

## 7. 动效

- 手感慢而静：fast 180ms / base 300ms / slow 480ms，缓动 cubic-bezier(0.4, 0, 0.2, 1)。
- 没有常驻微循环；没有入场动画。
- 悬停：标本卡的线稿由墨褐转为橄榄绿（叶脉保持赭石）、卡片边线加深一档。
- 按下：不位移、不缩放。
- `prefers-reduced-motion` 下过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 题材：叶片、叶脉、花序、根茎、蕨类羽叶的精密线稿，配标注引线与编号。
- 画法：1px 描边、`currentColor` 取色；不填充，需要体量时（如花冠）只用 `primary-soft` 平涂一层淡绿，不叠更深的色；引线用赭石虚线或实线，末端不加箭头。
- 装框：每张线稿都贴在"标本卡"里，卡外留 24px 的纸面。
- 图标：植物学式线性图标，1px 描边，端点方头。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：饱和绿、明黄、鲜红、任何渐变。
- 字体：几何无衬线、圆体、手写体、把斜体用在中文上。
- 形状：圆角超过 2px、阴影、毛玻璃。
- 版式：没有编号的标本卡、没有引线的线稿、用卡片代替编目表。
- 文案：营销腔、表情符号、把示意数据写成真实馆藏。
- 动效：弹跳、闪烁、超过 500ms 的过渡。
