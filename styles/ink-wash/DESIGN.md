---
name: 新中式水墨
en: Ink Wash
summary: 熟宣铺卷，宋刻清骨，四时节气与墨晕留白相生。
order: 9
dial:
  density: 2
  variance: 6
  motion: 3
color:
  bg: '#F4F1EA'
  surface: '#FAF8F2'
  surface-muted: '#EBE6DC'
  surface-strong: '#DED8CB'
  text: '#1B1916'
  text-muted: '#575248'
  text-faint: '#888175'
  border: '#CFC8B8'
  primary: '#A63322'
  on-primary: '#FAF8F2'
  primary-hover: '#B8412F'
  primary-soft: '#F3DFDA'
  on-primary-soft: '#6B1C11'
  accent-soft: '#DCE3DC'
  on-accent-soft: '#24382B'
  success: '#3B5E47'
  danger: '#9E2F20'
  danger-soft: '#F4DCD8'
  on-danger-soft: '#661A10'
  inverse: '#1B1916'
  on-inverse: '#F4F1EA'
  ink-mist: 'rgb(27 25 22 / 0.06)'
  ink-deep: 'rgb(27 25 22 / 0.14)'
  celadon-mist: 'rgb(59 94 71 / 0.08)'
  celadon-deep: 'rgb(59 94 71 / 0.16)'
  ochre-mist: 'rgb(158 106 58 / 0.09)'
  ochre-deep: 'rgb(158 106 58 / 0.17)'
  indigo-mist: 'rgb(44 62 76 / 0.09)'
  indigo-deep: 'rgb(44 62 76 / 0.17)'
  paper-sheen: 'rgb(250 248 242 / 0.82)'
  seal-ring: 'rgb(250 248 242 / 0.85)'
font:
  display: "'Noto Serif SC Variable', 'Shippori Mincho B1', 'Cormorant Garamond Variable', serif"
  body: "'Noto Serif SC Variable', 'Cormorant Garamond Variable', 'Songti SC', serif"
  label: "'Noto Serif SC Variable', 'Cormorant Garamond Variable', serif"
  seal: "'Ma Shan Zheng', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 60px, weight: 600, line: 1.25, tracking: 0.06em }
  h1: { font: display, size: 40px, weight: 600, line: 1.3, tracking: 0.04em }
  h2: { font: display, size: 28px, weight: 500, line: 1.38, tracking: 0.03em }
  h3: { font: display, size: 20px, weight: 500, line: 1.45 }
  lede: { font: body, size: 18px, weight: 400, line: 1.8 }
  body: { font: body, size: 16px, weight: 400, line: 1.85 }
  caption: { font: body, size: 14px, weight: 400, line: 1.7 }
  label: { font: label, size: 13px, weight: 500, line: 1.3, tracking: 0.08em }
  label-caps: { font: label, size: 12px, weight: 500, line: 1.3, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  section: clamp(5.5rem, 12vw, 9rem)
radius:
  sm: 2px
  md: 2px
  lg: 4px
  xl: 4px
  field: 2px
  control: 2px
  card: 2px
border:
  width: 1px
shadow:
  card: '0 2px 24px -12px rgb(27 25 22 / 0.08)'
  float: '0 18px 42px -18px rgb(27 25 22 / 0.14)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 24px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
effect:
  grain: 0.055
  bloom: 'radial-gradient(closest-side, rgb(27 25 22 / 0.06), transparent)'
  vignette: 'radial-gradient(120% 100% at 50% 0%, rgb(27 25 22 / 0) 60%, rgb(27 25 22 / 0.05))'
motion:
  fast: 180ms
  base: 340ms
  slow: 720ms
  drift: 48s
  ease: cubic-bezier(0.33, 0, 0.2, 1)
---

# 新中式水墨 · Ink Wash

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的正文说明每条设计原则如何落地。

## 1. 氛围与气质

一张铺开在案头的熟宣手卷。宋版刻本的清刚骨架居中，笔锋墨韵在其间缓缓晕散。整卷真正落墨不过三成，余下七成留给宣纸呼吸——留白不是空缺，而是气脉流动的空间。全卷唯一的重彩是一枚朱砂印泥，钤在题签或诗笺右下角，一页的目光便有了着落。

关键词：熟宣、宋明清骨、留白、层叠墨晕、淡石青、朱砂印、手卷、四时节气。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 2 / 10 | 疏可走马。一屏只讲一件事，大面积留白让字句与墨晕各自呼吸 |
| 变化 | 6 / 10 | 虚实不对称。左侧清瘦题咏、右侧宣纸画框，随四时节气切换晕染气氛 |
| 动效 | 3 / 10 | 如墨入水，缓慢、单向、微幅漂移。无弹性回弹，无剧烈位移 |

**材质隐喻：熟宣冷金笺。** 表面哑光微温，自带细腻纤维肌理（`effect.grain: 0.055`），不出现玻璃反光、金属拉丝或重度投影。纵深感靠纸色亮暗与多层径向 CSS 墨晕渐变建立，不靠浮夸的立体效果。

**语气。** 清雅、节制、有书卷气。短句白话与宋诗原文并举，不造作、不喧嚣，不用感叹号与促迫字眼。

## 2. 色彩

以熟宣白与松烟焦墨为底，朱砂作唯一交互重彩，淡石青作画意底色，另附四时节气晕染微色供纯 CSS 墨晕层消费。

**纸与墨（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 熟宣白 | `#F4F1EA` | 全页画布底色，微暖而不漂白 |
| `color.surface` | 素笺纸 | `#FAF8F2` | 册页、笺面、输入框与菜单底色，比画布轻亮半档 |
| `color.surface-muted` | 淡墨底 | `#EBE6DC` | 悬停底、表头与次级凹槽 |
| `color.surface-strong` | 重墨灰 | `#DED8CB` | 填充型容器、折角背面与控制轨道 |
| `color.border` | 淡墨栏线 | `#CFC8B8` | 宋版界栏、发丝分隔线 |
| `color.text` | 松烟焦墨 | `#1B1916` | 主标题、正文与核心碑刻文字，对熟宣白 15.55:1 |
| `color.text-muted` | 灰墨 | `#575248` | 眉标、题注、诗人出处，对熟宣白 6.88:1 |
| `color.text-faint` | 淡烟 | `#888175` | 占位符与装饰性微字（仅作非阅读装饰） |

**朱砂（唯一交互强调色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 朱砂印泥 | `#A63322` | 朱砂方印、主按钮、焦点环与选中线，对熟宣白 5.97:1 |
| `color.on-primary` | 宣纸白 | `#FAF8F2` | 朱砂底上的反白字与白文印刻，对比度 6.34:1 |
| `color.primary-hover` | 朱砂提亮 | `#B8412F` | 主按钮悬停微提亮 |
| `color.primary-soft` | 淡朱 | `#F3DFDA` | 柔和提示容器与选中微底 |
| `color.on-primary-soft` | 深朱 | `#6B1C11` | 淡朱底上的可读深字，对比度 9.10:1 |

**淡石青与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 淡石青 | `#DCE3DC` | 春意画框底染、Highlight 标签与书目徽记底 |
| `color.on-accent-soft` | 深松青 | `#24382B` | 淡石青上的文字，对比度 9.59:1 |
| `color.success` | 竹青 | `#3B5E47` | 钤印成功、藏笺落款状态提示 |
| `color.danger` | 赭红 | `#9E2F20` | 校验错误字色，比朱砂略沉 |
| `color.danger-soft` | 赭粉 | `#F4DCD8` | 错误提示条底色 |
| `color.on-danger-soft` | 深赭 | `#661A10` | 赭粉底上的错误文字，对比度 9.35:1 |
| `color.inverse` | 焦墨漆底 | `#1B1916` | 页脚卷尾书志与 Toast 浮条底色 |
| `color.on-inverse` | 熟宣反白 | `#F4F1EA` | 焦墨底上的反白文字，对比度 15.55:1 |

**纯 CSS 宣纸墨晕专用微色**（禁止做实心文本块，只用于径向渐变叠加）：
`ink-mist`、`ink-deep`、`celadon-mist`、`celadon-deep`、`ochre-mist`、`ochre-deep`、`indigo-mist`、`indigo-deep`、`paper-sheen`、`seal-ring`。

**禁用颜色**：纯黑 `#000000`、纯白 `#FFFFFF`、霓虹荧光色、紫蓝渐变、俗艳大红配亮金的「国潮」配色。

## 3. 排版

告别连绵草书做界面主标题带来的杂乱感，确立**高雅宋明体主导、拉丁人文衬线辅佐、行楷仅守印章单字**的三层体系。

- **标题：`font.display`**。`Noto Serif SC Variable` 为先，辅以 `Shippori Mincho B1`（处理特定繁体异体及数字符号韵味）与 `Cormorant Garamond Variable`（处理西文衬线字偶）。主标题 `display` 为 `60px / weight 600 / line 1.25 / tracking 0.06em`，`h1` `40px / 1.3`，`h2` `28px / 1.38`，`h3` `20px / 1.45`。字骨挺拔，横细竖粗，自带宋版雕版印刷的端严气度。
- **正文：`font.body`**。`Noto Serif SC Variable` 配 `Cormorant Garamond Variable`，字号 `16px`，行高 `1.85`，导语 `18px / 1.8`，图注 `14px / 1.7`。正文行宽控制在 `34–38` 个汉字以内。
- **标签与眉标：`font.label`**。`13px / weight 500 / line 1.3 / tracking 0.08em`；眉标 `label-caps` 收紧到 `12px / 0.16em`，拉出金石题跋般的呼吸感。
- **印章专用字：`font.seal`**。`Ma Shan Zheng`（`400`）严格限定用于朱砂印章内的单双字或宣纸墨晕深处极低透明度的单字水印，绝不用于按钮、导航或正文标题。
- **排式切换**：诗笺支持横排书版与竖排行款（`writing-mode: vertical-rl`）交互切换；竖排仅用于短诗正文与竖排题签，长段散记始终保持横排。

## 4. 布局与空间

**留白优先于框线，框线优先于色块。**

- **网格体系**：12 栏 CSS Grid 不对称分布（如 Hero 左 6 栏诗题、右 6 栏画框，宋刻凡例左 7 栏、右 5 栏案头册页），所有网格子项强制 `min-width: 0`。
- **版心与留白**：版心最大 `1160px`，两侧呼吸边距 `clamp(20px, 5vw, 72px)`。区块纵向间距消费 `space.section`（`clamp(5.5rem, 12vw, 9rem)`）。
- **圆角克制**：全系统 `2px` 到 `4px` 近直角裁剪，像裁切整齐的宣纸与方正印石；严禁胶囊圆角与大卡片圆角。
- **响应式**：
  - `900px` 以下塌缩为单栏，Hero 宣纸画框自动调谐比例居下，导航切换为带「目录」二字的 `Menu` 组件。
  - `600px` 以下竖排诗笺字号与列高收敛，触控按钮与节气切换钮一律保持 `>= 44px` 点击高度。
  - 375px / 768px / 1280px / 1440px 下全页零横向溢出。

## 5. 组件

只挑选契合「山居诗笺」气质的基础组件，拒绝强塞无关的后台表格、开关或骨架屏。

- **按钮 (`Button`)**：主按钮为朱砂方印质感（`48px` 高，`2px` 圆角），悬停提亮至 `primary-hover`，按下微缩 `scale(0.98)`。`ghost` 次按钮改造为上下双墨线形式，贴合宋版界栏。
- **节气牌记切换组**：四枚节气按钮（`春分`、`夏至`、`秋分`、`冬至`）构成核心交互中枢，高度 `48px`，未选时呈素宣细栏框，选中后呈朱砂底白字并带内嵌白框印记。
- **笺纸册页 (`Card`)**：采用 `surface` 素笺纸底与 `1px` 淡墨界栏，右上角折角细节模拟手翻书页；悬停时纸色微深半档，卡片不漂浮、不抬升。
- **提示条 (`Alert`) & 标签 (`Chip`)**：`Chip` 改造为宋刻牌记边框样式；`Alert` 用于「钤印藏笺」后的落款反馈，以竹青点或淡朱点作安静回应。
- **输入框 (`Field`) & 复选 (`Check`)**：信笺底线式输入框，用于访客自定义斋号题签，实时映射至印鉴落款；绝不堆砌假邮箱订阅表单。

## 6. 动效

**慢渗不回头**：所有过渡取 `cubic-bezier(0.33, 0, 0.2, 1)`，时长 `180ms`（状态切换）、`340ms`（笺面过渡）、`720ms`（墨晕初落）。

- **宣纸墨晕呼吸**：画框内部的多层径向墨晕随 `motion.drift`（`48s`）做极微弱的位置与透明度漂移，营造云岚散漫的静谧感。
- **钤印落定**：点击「钤印藏笺」时，诗笺右下角朱砂印章以 `scale(1.08 → 1)` 与 `opacity(0 → 1)` 在 `340ms` 内稳稳印入纸面，不作夸张弹跳。
- **无障碍**：全部装饰层设置 `pointer-events: none`；`prefers-reduced-motion` 下由底座统一归零动效。

## 7. 插画与材质

**零简笔画 SVG 原则**：严禁绘制小舟、山峰轮廓、飞鸟、芦苇等具象简笔画 SVG。

- **纯 CSS 宣纸墨晕画框**：Hero 右侧及诗笺底景完全由多层 CSS `radial-gradient` 叠加实现——焦墨浓心、淡烟外晕、石青/暖赭/冷靛气韵与熟宣纤维共同构建抽象山水意境；边框配宋版双栏线与直角几何印章，清雅高级而不落俗套。
- **几何矢量边界**：页面中仅允许出现 `16px` UI 折线箭头、`1px` 界栏线与方正朱砂印框，不引入复杂人物或景物插画。

## 8. 文案语气

以「山居诗笺 · 宋式诗画与四时节气读本」为核心叙事：

- 诗作采用真实可考的宋代名篇（徐俯《春游湖》、杨万里《小池》、苏轼《赠刘景文》、王安石《梅花》），配合真实古琴名曲（《鸥鹭忘机》《潇湘水云》《平沙落雁》《梅花三弄》）与四时物候注记。
- 不使用「赋能、重塑、无缝、极致体验」等腔调；不虚构统计百分比、响应毫秒数或假用户评价。

## 9. 禁用模式

- 严禁使用任何手绘山水/船只/花草/人物简笔画 SVG。
- 严禁使用 `Zhi Mang Xing` 排布页面主标题或正文。
- 严禁套用「假头像证言 + 邮箱订阅框 + 后台表格/骨架屏/开关凑数」的 SaaS 模板结构。
- 严禁出现 emoji、外链图床、`#000000`、`Inter`、`LABEL // 2025`、占位名或英文硬编码。
