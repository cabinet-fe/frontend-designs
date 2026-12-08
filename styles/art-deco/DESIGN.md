---
name: 装饰艺术
en: Art Deco
summary: 午夜墨绿底、香槟哑金双线框与对称阶梯切角，爵士时代的轻盈摩登华丽。
theme: dark
order: 19
dial:
  density: 5
  variance: 6
  motion: 4
color:
  bg: '#07140F'
  surface: '#0C1F18'
  surface-muted: '#102820'
  surface-strong: '#15342A'
  border: '#6B5C3A'
  text: '#F3EAD7'
  text-muted: '#B9B49E'
  text-faint: '#8A8570'
  primary: '#D8B36A'
  on-primary: '#0A1711'
  primary-hover: '#E4C687'
  primary-soft: '#2A2416'
  on-primary-soft: '#EBD3A0'
  accent-soft: '#0D2B27'
  on-accent-soft: '#9FDDD2'
  success: '#8FD3A8'
  danger: '#E8766B'
  danger-soft: '#3B1714'
  on-danger-soft: '#F8BCB4'
  inverse: '#F3EAD7'
  on-inverse: '#07140F'
  gold: '#D8B36A'
  peacock: '#0D2B27'
font:
  display: "'Poiret One', 'Josefin Sans Variable', 'Noto Serif SC Variable', sans-serif"
  body: "'Jost Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Josefin Sans Variable', 'Noto Sans SC Variable', sans-serif"
type:
  display: { font: display, size: 60px, weight: 400, line: 66px, tracking: 0.14em }
  h1: { font: label, size: 38px, weight: 300, line: 46px, tracking: 0.1em }
  h2: { font: label, size: 26px, weight: 400, line: 34px, tracking: 0.08em }
  h3: { font: label, size: 18px, weight: 500, line: 26px, tracking: 0.06em }
  lede: { font: body, size: 18px, weight: 300, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 27px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 13px, weight: 600, line: 18px, tracking: 0.16em }
space:
  xs: 6px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 48px
  2xl: 72px
radius:
  sm: 0px
  md: 0px
  lg: 0px
  field: 0px
  control: 0px
  card: 0px
border:
  width: 1px
control:
  height: 48px
  height-sm: 38px
  padding-x: 24px
  press: none
  focus-width: 1px
  focus-offset: 4px
  label-transform: uppercase
motion:
  fast: 220ms
  base: 380ms
  slow: 600ms
  ease: cubic-bezier(0.4, 0, 0.2, 1)
shadow:
  card: 'inset 0 0 0 3px var(--color-bg), inset 0 0 0 4px var(--color-primary)'
  float: '0 0 0 3px var(--color-bg), 0 0 0 4px var(--color-primary)'
effect:
  grain: 0.04
---

# 装饰艺术 · Art Deco

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

午夜的孔雀绿、香槟哑金的细双线、左右对称的阶梯几何。它来自 1920 年代的剧院海报与远洋邮轮沙龙：**轻盈、摩登、对称、华丽而克制**。金色永远是细线，从不铺成大面；几何永远是轴对称，从不随手一画。它不是暗黑奇幻史诗，也不是厚重油彩——没有铁锈、没有熔金、没有粗粝肌理。

关键词：对称、阶梯、细金线、孔雀绿、爵士时代。

- 密度 5：留白足够让金色细线呼吸，内容居中成组。
- 变化 6：靠放射线、扇形、阶梯这些几何母题制造节奏，而不是靠颜色数量。
- 动效 4：慢而有仪态，像幕布与吊灯，一切过渡都是缓出。

## 2. 色彩

- `bg` 午夜孔雀绿近黑：整页底色，深到能把金线衬亮，但仍是绿而不是黑。
- `surface` / `surface-muted` / `surface-strong`：三档墨绿，用于卡面、分隔带与表头；永不出现第四种带彩度的底色。
- `text` 暖象牙白：正文与标题；`text-muted` 灰绿写说明；`text-faint` 只给辅助信息。
- `primary` 香槟哑金：主操作、细线框、放射线、价格数字；它是**哑光**的，不加渐变高光、不加发光。
- `accent-soft` 孔雀绿底配 `on-accent-soft` 浅孔雀：第二装饰色，只用于点缀标签、点缀进度与扇形图案。
- `gold` / `peacock` 是页面画装饰线与底纹时用的别名，和 `primary` / `accent-soft` 同值。
- `danger` 珊瑚红只用于错误与「已售罄」，错误提示条以 `danger-soft` 深红褐做底、`on-danger-soft` 浅珊瑚做字；`success` 浅玉绿只用于「有余座」。

规矩：金色只走 1px 线、小字与价格数字，填充不超过 8%，不做大面实色；不出现饱和的红、蓝、紫；不出现金属渐变。

## 3. 字体排印

- display 用 Poiret One：细线几何、字腔开阔，是大标题与门牌号的字体；只有 400 字重，靠字号与字距立住。
- 小标题与标签用 Josefin Sans Variable：高挑、低 x 高、1920 年代几何无衬线的血统，字重 300~600，字距 0.06~0.16em。
- 正文用 Jost Variable：Futura 一脉的几何无衬线，300 写导语，400 写正文。
- 字阶：display 60 / h1 38 / h2 26 / h3 18；标题行高 1.1~1.45（字号越小行高越松），正文 16/27。
- 标题与标签全部大写、宽字距；中文标题落到思源宋体，与拉丁细线几何并置。
- 禁用：粗黑体、方衬线、手写体、等宽字体。

## 4. 组件规范

- 双线框是核心：`border` 画外线，`shadow.card` 用内缩阴影在 3px 处再套一圈金线，卡片自动得到「细双线框」。
- 按钮：直角；primary 金底墨绿字，secondary 墨绿底暗金线，tonal 深金褐底，inverse 象牙底。悬停亮度略提，按下不位移。
- 输入框：直角，金色 1px 线，聚焦时线变亮并向外让 4px 的细焦点环。
- 卡片：直角、双线框、内部留白 32px；卡片顶部可放一条阶梯形装饰线。
- 标签：直角，细金线描边，用于座区、场次这类分类。
- 表格：无竖线，行间用 1px 暗金细线分隔，表头金色大写。
- 开关：直角，关是金线框 + 金色实心滑块，开是金底墨绿滑块；不用圆形轨道。
- 进度条：细到 4px，金色；点缀进度用孔雀绿。
- 浮层：菜单、Toast 这类浮出元素用 `shadow.float`，在元素外缘 3px 处再套一圈金线。
- 分割线：永远居中对称，中间可嵌一枚菱形或放射线小徽记。
- 焦点：1px 金色外环，偏移 4px，不能去掉。

## 5. Hero 与版式

- 版心 1120px，一切居中：标题、导语、按钮都沿中轴对称排布。
- Hero 是一张海报：顶部一枚沿中轴对称的日冕扇面（同心弧夹等角射线），其下一行金色小字（眉题，字距可放宽到 0.32em），再是超大细线标题与一句导语，最后是对称排布的行动号召（最多两个）。
- 标题一到两行，全大写或宽字距；导语一句；两侧可以对称放两条细金线或菱形。
- 纵向节奏：区块间距 72px，区块内 32px；卡片之间 32px。
- 三栏卡片必须等宽等高，左右两栏的装饰镜像对称。

## 6. 响应式

- 1440：三栏卡片与左右对称的双栏都成立。
- 768：三栏退为两栏（第三栏跨满或下移），双栏退为单栏，装饰线缩到内容宽度。
- 375：全部单栏；日冕扇面缩为顶部一枚小扇面；眉题拆成两行（期一行、季一行，不带分隔点）；演出单收成日期、演出、开场三列，不再有横向滚动的表格；导航链接收进菜单，菜单图标贴齐版心右缘；按钮撑满宽度。
- 触控目标最小 44 × 44，按钮高度 48px；任何宽度不出现横向滚动。

## 7. 动效

- 手感慢而有仪态：fast 220ms / base 380ms / slow 600ms，缓动 cubic-bezier(0.4, 0, 0.2, 1)。
- 没有常驻微循环；悬停时金线由暗变亮、卡片的内圈金线向内收 1px。
- 按下不位移，只把亮度压低一档。
- 入场：内容自下 8px 淡入，顺序由中间向两侧。
- `prefers-reduced-motion` 下过渡降为瞬时（底座已处理）。

## 8. 插画与图像

- 母题：放射线扇形、阶梯山形、同心圆弧、菱形与三角的对称组合、细线棕榈与喷泉。
- 画法：1px 金线或孔雀绿线，不填充或只填充 8% 以下的金；没有金属渐变、没有投影，渐隐只用于分割线两端。
- 纸纹：整页叠一层 4% 的噪点（`effect.grain`），像老海报的纸面。
- 装框：每张图都套细双线框，框角可做阶梯切角（用 clip-path 的对称多边形）。
- 图标：几何对称的线性图标，端点方头，1px 描边。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量。

## 9. 反模式

- 颜色：金属渐变、发光金色、高饱和红蓝紫、彩虹。
- 字体：粗黑体、方衬线、手写体、等宽字体。
- 形状：圆角卡片、任意不对称的装饰、大面积金色填充。
- 版式：左对齐的随意排布、没有中轴的标题、密集到看不见金线的留白。
- 文案：网络热词、促销语气、感叹号。
- 动效：弹跳、闪烁、旋转、快于 200ms 的过渡。
