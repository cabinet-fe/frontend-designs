---
name: 深夜爵士
en: Midnight Vinyl
summary: 黑胶炭黑与胡桃木底上的暖钨丝琥珀光，深色里少有的松弛与温度。
theme: dark
order: 20
dial:
  density: 4
  variance: 5
  motion: 4
color:
  bg: '#17120F'
  surface: '#211A15'
  surface-muted: '#2A211A'
  surface-strong: '#33281F'
  border: '#46372A'
  text: '#F2E7D8'
  text-muted: '#B9A892'
  text-faint: '#94826D'
  primary: '#E0A046'
  on-primary: '#1B130B'
  primary-hover: '#E9B25E'
  primary-soft: '#3A2915'
  on-primary-soft: '#F3D29A'
  accent-soft: '#3A1B1E'
  on-accent-soft: '#EFA9A4'
  accent: '#C4686A'
  success: '#8FBF8A'
  danger: '#E2705F'
  danger-soft: '#3D1A15'
  on-danger-soft: '#F5B9AE'
  inverse: '#F2E7D8'
  on-inverse: '#17120F'
  walnut: '#2A211A'
  amber: '#E0A046'
  wine: '#7A2E33'
font:
  display: "'Alegreya Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Karla Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Chivo Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 54px, weight: 500, line: 60px, tracking: -0.01em }
  h1: { font: display, size: 38px, weight: 500, line: 46px }
  h2: { font: display, size: 27px, weight: 500, line: 36px }
  h3: { font: display, size: 20px, weight: 600, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 31px }
  body: { font: body, size: 16px, weight: 400, line: 27px }
  caption: { font: body, size: 14px, weight: 400, line: 23px }
  label: { font: label, size: 12px, weight: 500, line: 18px, tracking: 0.1em }
space:
  xs: 4px
  sm: 10px
  md: 18px
  lg: 28px
  xl: 44px
  2xl: 68px
radius:
  sm: 6px
  md: 12px
  lg: 20px
  field: 10px
  control: 999px
  card: 14px
border:
  width: 1px
control:
  height: 46px
  height-sm: 36px
  padding-x: 22px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
motion:
  fast: 180ms
  base: 320ms
  slow: 560ms
  ease: cubic-bezier(0.25, 0.8, 0.25, 1)
shadow:
  card: 'inset 0 1px 0 rgba(255, 244, 224, 0.04), 0 18px 40px -18px rgba(0, 0, 0, 0.7)'
  control: 'inset 0 1px 0 rgba(255, 244, 224, 0.06)'
  float: '0 24px 48px -12px rgba(0, 0, 0, 0.75)'
effect:
  grain: 0.08
---

# 深夜爵士 · Midnight Vinyl

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

一间打烊前的唱片行：胡桃木唱片架、炭黑墙面、一盏钨丝灯，唱机上的唱片慢慢转着。这是**温柔松弛的深色**——深色里的生活感与温度。它刻意不追求张力：没有霓虹、没有熔金、没有强主题符号；光是暖的，字是软的，角是圆的，节奏是慢的。

关键词：胡桃木、钨丝、琥珀、酒红、松弛。

- 密度 4：唱片封套之间要留出能呼吸的木纹。
- 变化 5：靠封套的配色与大小制造节奏，而不是靠高亮色块。
- 动效 4：像唱片的转速，慢、连续、不打扰。

## 2. 色彩

- `bg` 炭黑偏暖：整页底色，带一点胡桃木的褐，而不是纯黑。
- `surface` / `surface-muted` / `surface-strong`：三档木褐，卡面像唱片封套的纸板，越深越靠里。
- `text` 暖象牙：正文与标题；`text-muted` 亚麻色写说明；`text-faint` 只给占位与曲目时长。
- `primary` 钨丝琥珀：主操作、唱片中心标签、播放指示。它是暖光，不是霓虹——**只做小面积的亮点，不做大面积底色，不发光**。
- `accent-soft` 酒红底配 `on-accent-soft` 淡酒红：第二点缀，只用于「绝版」「限定」标签与点缀进度。
- `primary-soft` 深琥珀底配 `on-primary-soft` 淡琥珀字：tonal 按钮、选中标签的底；`primary-hover` 是主按钮悬停时亮一档的琥珀。
- `accent` 是比 `wine` 亮一档的酒红，留给封套画细节点缀；`danger-soft` 砖红底配 `on-danger-soft` 给错误提示；`inverse` 暖象牙面板配 `on-inverse`，是 toast 这类浮层的底；`border` 木纹线只做 1px 的分隔与细描边。
- `walnut` / `amber` / `wine` 是页面画木纹、暖光与酒红封套时用的别名。
- `danger` 砖红只用于「已售罄」与错误；`success` 灰绿只用于「有货」。

规矩：琥珀色不得铺满一个区块；酒红不得与琥珀同时大面积出现；不出现冷白、蓝紫等冷色。

## 3. 字体排印

- 标题用 Alegreya Variable：人文主义衬线，笔画里带着手写的温度，字重 500 即可，斜体留给曲名与乐手名。
- 正文用 Karla Variable：略带古怪的 grotesque，读起来不僵，300 写导语，400 写正文。
- 标签用 Chivo Mono Variable：唱片编号、时长、转速、曲目序号一律等宽，字距 0.1em。
- 字阶：display 54 / h1 38 / h2 27 / h3 20；标题行高 1.2~1.3，正文 16/27，导语 18/31，说明 14/23。
- 曲目序号写成 `A1` `B2` 这种唱片面的记法；时长写成 `3:42`。
- 禁用：几何无衬线、高对比 didone、等宽字体写长正文。

## 4. 组件规范

- 按钮：胶囊形（`radius.control: 999px`），高 46px、小号 36px，左右留 22px，顶部一条暖光内阴影（`shadow.control`）；primary 琥珀底深褐字，secondary 木褐底细线，tonal 深琥珀底，ghost 只剩文字。悬停亮度略提，按下缩到 97%。
- 输入框：圆角 10px，木褐底细线，聚焦时琥珀色 2px 焦点环向外让 3px。
- 卡片：圆角 14px，木褐纸板底，**暖暗阴影**（不是冷黑）；卡片顶部可放封套。
- 标签：胶囊，等宽字；选中态深琥珀底（`primary-soft`），高亮态酒红底（`accent-soft`），「再版」这类中性信息用三档木褐当底。
- 表格：曲目单式，行间 1px 木纹线，序号与时长等宽右对齐。
- 进度条：胶囊形、6px，琥珀色表示播放进度。
- 开关：胶囊轨道，选中态琥珀色，旋钮是圆的。
- 分割线：1px 木纹色，可有可无，多用留白代替。
- 焦点：2px 琥珀色外环，不能去掉。

## 5. Hero 与版式

- 版心 1160px，左右留白宽松；整体像一张摊开的唱片封套。
- Hero 左侧是一张封套：方形卡面居中放一张旋转的唱片，四周只露出窄窄一圈封套底，中心一枚琥珀标签；右侧是标题区。从封套右侧露出半张唱片的画法，留给唱片卡的小封面。
- 标题一到两行，导语一到两句，行动号召最多两个（在售唱片 / 预约听音室）。
- 标题下方可放三格「在售 / 听音室 / 营业至」的小信息，等宽字。
- 纵向节奏：区块间距 68px，区块内 28px；卡片间距 18px。

## 6. 响应式

- 1440：Hero 左封套右文案（5 : 7），唱片卡三到四列。
- 768：Hero 改为上下排列，封套缩到 360px 以内居中；唱片卡两列，落单的一张横过来铺满一行。
- 375：全部单列；封套缩到 70% 宽；导航链接收进菜单；按钮撑满。
- 触控目标最小 44 × 44；任何宽度不出现横向滚动。

## 7. 动效

- 手感慢而连续：fast 180ms / base 320ms / slow 560ms，缓动 cubic-bezier(0.25, 0.8, 0.25, 1)。
- 常驻微循环只有一个：Hero 的唱片以 24s 一圈匀速旋转。
- 悬停：封套抬起 4px、阴影换成更深的浮起阴影（`shadow.float`）；按钮亮度略提。
- 按下：缩到 97%，像手指压在封套上。
- `prefers-reduced-motion` 下旋转与过渡全部停止（底座已处理）。

## 8. 插画与图像

- 题材：唱片与沟槽、封套、木纹、钨丝灯的光晕、唱机的唱臂。
- 画法：同心圆用 1px 细线，沟槽靠 `repeating-radial-gradient`；封套只用三档木褐与酒红；光晕用径向渐变，透明度不超过 12%。
- 装框：封套是方的、唱片是圆的，二者并置；没有硬描边，没有发光。
- 图标：圆润的线性图标，1.5px 描边，圆头端点。
- SVG 里只允许 `currentColor`；其余颜色取 CSS 变量，半透明用 `color-mix` 从 token 调。
- 颗粒：`effect.grain` 是整页纸纹噪点的透明度，底座会自动叠上；示例里的木纹与封套横纹用细线渐变画，不再额外叠噪点。

## 9. 反模式

- 颜色：霓虹、冷白、蓝紫、任何发光；琥珀大面积铺底。
- 字体：几何无衬线、didone、等宽字体写正文。
- 形状：直角卡片、硬阴影、细线描边过多。
- 版式：把页面填满、封套挤在一起、没有木纹留白。
- 文案：催促、促销、感叹号。
- 动效：快速弹跳、闪烁、超过一个常驻循环。
