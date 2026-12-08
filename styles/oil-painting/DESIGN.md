---
name: 艺术油画
en: Oil Painting
summary: 伦勃朗暗调明暗法、深核桃画布上的厚涂笔触与雕刻鎏金画框。
theme: dark
order: 8
dial:
  density: 4
  variance: 6
  motion: 3
color:
  bg: '#16110C'
  surface: '#211912'
  surface-muted: '#2B2017'
  surface-strong: '#382A1E'
  text: '#F5EBDC'
  text-muted: '#BDA98F'
  text-faint: '#826F58'
  border: '#574330'
  primary: '#DE9E48'
  on-primary: '#181007'
  primary-hover: '#ECB15E'
  primary-soft: '#342412'
  on-primary-soft: '#F6D49A'
  accent-soft: '#16283D'
  on-accent-soft: '#A8CCF0'
  success: '#7CA878'
  danger: '#E05D4B'
  danger-soft: '#3A1713'
  on-danger-soft: '#F7B8AF'
  inverse: '#F5EBDC'
  on-inverse: '#16110C'
  crimson-glaze: '#8C231D'
  ultramarine: '#1C3B6E'
  verdigris: '#2E5647'
  raw-ochre: '#C98A32'
  gilt-frame: '#B5893D'
  walnut-deep: '#0C0906'
font:
  display: "'Fraunces Variable', 'Noto Serif SC Variable', serif"
  body: "'Lora Variable', 'Noto Serif SC Variable', 'Songti SC', serif"
  label: "'IBM Plex Mono', 'Fraunces Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 64px, weight: 600, line: 1.08, tracking: -0.02em }
  h1: { font: display, size: 40px, weight: 600, line: 1.16, tracking: -0.015em }
  h2: { font: display, size: 28px, weight: 600, line: 1.26 }
  h3: { font: display, size: 20px, weight: 600, line: 1.36 }
  lede: { font: body, size: 18px, weight: 400, line: 1.72 }
  body: { font: body, size: 16px, weight: 400, line: 1.8 }
  caption: { font: body, size: 14px, weight: 400, line: 1.65 }
  label: { font: label, size: 12px, weight: 500, line: 1.25, tracking: 0.06em }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.25, tracking: 0.16em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  section: clamp(4.5rem, 10vw, 7.5rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  xl: 4px
  field: 2px
  control: 2px
  card: 3px
border:
  width: 1px
shadow:
  card: '0 22px 48px -18px rgb(8 5 3 / 0.88), inset 0 1px 0 rgb(222 158 72 / 0.12)'
  float: '0 32px 72px -20px rgb(6 4 2 / 0.94), 0 0 0 1px rgb(181 137 61 / 0.25)'
  control: 'inset 0 -2px 0 rgb(12 9 6 / 0.45), 0 4px 12px rgb(6 4 2 / 0.45)'
  control-hover: 'inset 0 -2px 0 rgb(12 9 6 / 0.45), 0 10px 24px -8px rgb(222 158 72 / 0.22)'
  control-active: 'inset 0 2px 4px rgb(12 9 6 / 0.65)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 24px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 3px
  label-transform: uppercase
effect:
  grain: 0.065
  weave: 'repeating-linear-gradient(0deg, rgb(245 235 220 / 0.03) 0 1px, transparent 1px 5px), repeating-linear-gradient(90deg, rgb(245 235 220 / 0.03) 0 1px, transparent 1px 5px)'
  varnish: 'linear-gradient(148deg, rgb(245 235 220 / 0.16) 0%, rgb(245 235 220 / 0) 42%)'
motion:
  fast: 180ms
  base: 420ms
  slow: 720ms
  ease: cubic-bezier(0.33, 0, 0.2, 1)
---

# 艺术油画 · Oil Painting

> 用法：front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下文说明古典暗调油画（Chiaroscuro）的色彩、厚涂笔触质感与画廊版式原则。

## 1. 氛围与气质

夜幕降临后的阿姆斯特丹私人修复画室。墙面刷成深沉的熟褐与生赭暗调，唯有顶棚一束柔焦天光斜斜打在雕刻鎏金画框上：多层透明油彩罩染（Glazing）透出琥珀、茜草深红与群青夜色，笔锋厚涂（Impasto）堆起的赭石与铅白高光在达玛树脂上光油下泛着温润微光。

关键词：明暗对比（Chiaroscuro）、深核桃画布、厚涂笔触、透明罩染、鎏金画框、松节油光晕。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 博物馆暗室展厅的呼吸感。每件装框画作周围保留宽裕暗影与亚麻底布 |
| 变化 | 6 / 10 | 7/5 画框主展台与错落修复解剖台，让画作本身成为绝对视觉中心 |
| 动效 | 3 / 10 | 颜料流平与上光油光泽慢掠。无弹跳、无脉冲闪烁，如推开画室暗门 |

**从暗部浮出光亮，而非用浅纸打底。** 摒弃平淡的亮米白纸页，让界面沉入 `#16110C` 深核桃画布中，以黄铜琥珀金作唯一交互焦点，使每块高饱和矿物油彩都像伦勃朗画作里的黄金高光一样从阴影中发光。

## 2. 色彩

全部界面围绕「暗室油画颜料箱」展开：熟褐、焦赭与黑胡桃构成暗部基座，陈年亚麻白承担高对比正文，鎏金黄铜负责交互焦点，深红罩染、群青与铜绿仅出现在画作笔触与颜料解剖区。

**暗画布与亚麻底料（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 深核桃暗布 | `#16110C` | 页面画布、展厅暗墙底色 |
| `color.surface` | 焦赭底漆 | `#211912` | 卡片、展签底座、输入框与表格底面 |
| `color.surface-muted` | 熟褐罩底 | `#2B2017` | 悬停底面、表头与次级凹槽 |
| `color.surface-strong` | 暗木衬板 | `#382A1E` | 默认标签底、进度条底槽 |
| `color.border` | 铜褐框线 | `#574330` | 画框内衬线、表行分割线与结构边框 |
| `color.text` | 陈年铅白 | `#F5EBDC` | 主标题、画作名与核心阅读正文，对比度 15.6:1 |
| `color.text-muted` | 麻布灰褐 | `#BDA98F` | 策展旁注、年代与材料说明，对比度 7.5:1 |
| `color.text-faint` | 暗褐灰 | `#826F58` | 占位符与弱化馆藏编号 |

**黄铜琥珀与矿物颜料（主色与画彩）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 鎏金琥珀 | `#DE9E48` | 主按钮、聚焦描边、现行选中项与修复进度条 |
| `color.on-primary` | 焦褐黑 | `#181007` | 琥珀底上的深色正文，对比度 7.9:1 |
| `color.primary-hover` | 亮金釉 | `#ECB15E` | 主按钮悬停提亮 |
| `color.primary-soft` | 暗金底 | `#342412` | 选中芯片、提示条底色 |
| `color.on-primary-soft` | 淡金白 | `#F6D49A` | 暗金底上的高亮文字 |
| `color.accent-soft` | 深普鲁士蓝 | `#16283D` | Highlight 标签与冷调颜料区底色 |
| `color.on-accent-soft` | 浅群青 | `#A8CCF0` | 深普鲁士底上的文字 |

专色：`crimson-glaze`（茜草深红 `#8C231D`）、`ultramarine`（天然群青 `#1C3B6E`）、`verdigris`（古典铜绿 `#2E5647`）、`raw-ochre`（生赭 `#C98A32`）、`gilt-frame`（雕刻金框 `#B5893D`）。

## 3. 字体排印

- **展示字 (`font.display`)**：`Fraunces Variable`（启用 `soft` 柔化轴与斜体）搭配 `Noto Serif SC Variable`。`64px` Display 带着油画刀抹开的弧度与暖意。
- **正文字 (`font.body`)**：`Lora Variable` 配 `Noto Serif SC Variable`，`16px / line 1.8`，长文如美术馆典藏目录般耐读。
- **编号字 (`font.label`)**：`IBM Plex Mono`（`11–12px`），仅用于黄铜展牌上的 `CAT.` 编号、年份与颜料配比。
- **禁用字体**：粗重街头压缩字、科技等宽主导的正文、冷峻几何无衬线。

## 4. 组件规范

- **按钮 (`Button`)**：微圆角（`2px`）带底部硬木压边影（`shadow.control`），主按钮呈鎏金琥珀，按下微缩 `scale(0.98)`。
- **画框卡片 (`Card`)**：嵌套多层边框与外暗影模拟「画框 → 卡纸衬边 → 油画画布」三重结构。
- **图层开关 (`Switch`) & 颜料条 (`Progress`)**：`Switch` 控制透明罩染层与上光油层显示；`Progress` 展示矿石颜料配比。
- **标签 (`Chip`) & 表格 (`Table`)**：黄铜与普鲁士蓝铭牌标签；馆藏修复台账使用 `Table` 清晰记录基底、媒介剂与保存温度。

## 5. Hero 与版式

- **导航栏**：深核桃粘性顶栏配 1px 铜褐底线，右侧集成主预约钮与 `<FullscreenExit />`。
- **Hero 7/5 策展构图**：左侧为 **雕刻鎏金框大画幅油画画布**（纯 CSS 多层厚涂笔触色块 + 亚麻纹理 + 透明罩染层 + 上光油斜掠反光 + 伦勃朗聚光暗角），右侧可切换四组古典画派罩染研究并实时开关上光油与罩染层。
- **纵向节奏**：1. 明暗聚光 Hero 画布 → 2. 油画四层工艺解剖（亚麻底布 → 熟褐底稿 → 透明罩染 → 厚涂高光）→ 3. 矿物颜料与修复台账（`Table`）→ 4. 暗室修复与观展预约表单 → 5. 典藏页脚。

## 6. 响应式

- **1440 / 1280px**：7/5 画作主舞台与 4 列工艺解剖台并排呈现。
- **768px**：Hero 转为上下构图，工艺台转为 2×2 网格，导航折叠为 `<Menu>` + `<FullscreenExit />`。
- **375px**：单栏流体布局，全宽按钮，无横向滚动。

## 7. 动效

- **手调流平感**：`420ms` 罩染切换，`720ms` 上光油与聚光渐变过渡，`cubic-bezier(0.33, 0, 0.2, 1)`。
- **无障碍**：所有材质纹与聚光遮罩标为 `pointer-events: none`，`prefers-reduced-motion` 下关闭过渡。

## 8. 插画与材质

- **纯 CSS 厚涂油彩与多层罩染**：严禁任何简笔画 SVG。画作区以多层非规则 `radial-gradient` 与斜向 `linear-gradient` 笔触叠出茜草红、群青、生赭与铅白高光，覆上 5px 十字亚麻布纹（`effect.weave`）和 148° 达玛树脂光泽反光（`effect.varnish`）。

## 9. 反模式

- 禁止使用轻飘飘的高白纸底（与浅色系其它风格混同）。
- 禁止用纯黑 `#000000` 与冷蓝紫霓虹渐变。
- 禁止省略画作材质层次，让页面退化成普通深色博客模板。
