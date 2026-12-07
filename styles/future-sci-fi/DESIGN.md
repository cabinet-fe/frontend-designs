---
name: 未来科幻
en: Future Sci-Fi
summary: 冷静、精密的近地轨道飞控终端：深空黑曜石、1px 发丝线与几何雷达投影。
order: 17
dial:
  density: 6
  variance: 5
  motion: 6
color:
  bg: '#07090E'
  surface: '#0D111A'
  surface-muted: '#131926'
  surface-strong: '#1B2336'
  border: '#28344B'
  line: 'rgb(237 242 250 / 0.06)'
  hairline-cyan: 'rgb(75 214 229 / 0.36)'
  text: '#EDF2FA'
  text-muted: '#96A6C2'
  text-faint: '#5D6D8C'
  primary: '#4BD6E5'
  on-primary: '#041218'
  primary-hover: '#7CE3EE'
  primary-soft: '#0F2733'
  on-primary-soft: '#96ECF5'
  accent-soft: '#2F210E'
  on-accent-soft: '#FFC675'
  amber: '#F5A63B'
  on-amber: '#1A1104'
  success: '#43D48D'
  danger: '#F26378'
  danger-soft: '#361019'
  on-danger-soft: '#FFB3BF'
  inverse: '#EDF2FA'
  on-inverse: '#07090E'
font:
  display: "'Geist Variable', 'Space Grotesk Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Geist Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Geist Mono Variable', 'JetBrains Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 68px, weight: 600, line: '1.05', tracking: '-0.03em' }
  h1: { font: display, size: 42px, weight: 600, line: '1.12', tracking: '-0.025em' }
  h2: { font: display, size: 28px, weight: 600, line: '1.22', tracking: '-0.02em' }
  h3: { font: display, size: 19px, weight: 600, line: '1.32' }
  lede: { font: body, size: 17px, weight: 400, line: '1.65' }
  body: { font: body, size: 15px, weight: 400, line: '1.68' }
  caption: { font: body, size: 13px, weight: 400, line: '1.55' }
  label: { font: label, size: 12px, weight: 500, line: '1.2', tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 600, line: '1.2', tracking: '0.16em' }
  readout: { font: label, size: 22px, weight: 500, line: '1.15', tracking: '0.02em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 8vw, 6.5rem)
radius:
  sm: 2px
  md: 3px
  lg: 4px
  xl: 6px
  field: 2px
  control: 2px
  card: 4px
border:
  width: 1px
shadow:
  card: '0 16px 36px -24px rgb(0 0 0 / 0.85)'
  float: '0 0 0 1px rgb(75 214 229 / 0.28), 0 20px 44px -24px rgb(0 0 0 / 0.92)'
  control: '0 0 0 1px rgb(75 214 229 / 0.22)'
  control-hover: '0 0 0 1px rgb(124 227 238 / 0.65)'
  control-active: 'inset 0 1px 2px rgb(0 0 0 / 0.6)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
effect:
  grain: 0.04
  grid: 'linear-gradient(rgb(237 242 250 / 0.05) 1px, transparent 1px) 0 0 / 100% 48px, linear-gradient(90deg, rgb(237 242 250 / 0.05) 1px, transparent 1px) 0 0 / 48px 100%'
  glow: 'radial-gradient(70% 46% at 50% 0%, rgb(75 214 229 / 0.11), transparent 72%)'
motion:
  fast: 120ms
  base: 200ms
  slow: 320ms
  ease: cubic-bezier(0.16, 1, 0.3, 1)
---

# 未来科幻 · Future Sci-Fi

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。

## 1. 氛围与气质

灵感来自 SpaceX Dragon 飞船舱内触控界面与《2001 太空漫游》的精密仪表美学：深空黑曜石底色、1px 发丝结构线、高精度等宽遥测数字，以及无冗余装饰的几何投影视图。它不是炫彩网游或赛博朋克霓虹招牌，而是一套**经过校准、可随时移交飞控值守的在轨控制台**。

关键词：近地轨道、航天飞控、发丝线、几何投影、克制、精密。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 6 / 10 | 信息以遥测读数、状态开关、规格矩阵方式紧凑排布，每一像素都承载实测或配置含义 |
| 变化 | 5 / 10 | 骨架严格对齐 12 栏网格与 48px 坐标底纹，用 2px 青色取景角标打破大面积深色面板的单调 |
| 动效 | 6 / 10 | 干脆的仪器阻尼感。状态切换实时响应，常驻循环只保留轨道雷达扇区与信标脉冲 |

**零霓虹模糊外发光。** 彻底取消廉价的 `0 0 22px` 漫散射发光阴影。交互优先级通过 `1px` 仪器高亮描边（`shadow.control-*`）、明度台阶与冰青角标建立，保证深空背景下的长期可读性。

**材质隐喻：深空黑曜石 + 阳极深灰面板 + 精密丝印。** 底色 `#07090E` 拒绝纯黑死黑；面板层用 `#0D111A`、`#131926`、`#1B2336` 拉开三档清晰层次；角标（corner bracket）在关键面板左上与右下各落一段 2px 仪器冰青折线，形成取景器边界。

## 2. 色彩

整套色板以极低饱和度的冷灰蓝作为结构基座，仅保留「仪器冰青」作交互主色、「琥珀信号」作方位信标与状态提示。

**深空与舱壁（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 深空黑曜石 | `#07090E` | 页面画布。极深冷灰蓝，禁用纯黑 `#000000` |
| `color.surface` | 控制台舱壁 | `#0D111A` | 卡片、输入框、表格、遥测面板底色 |
| `color.surface-muted` | 次级舱室 | `#131926` | 表头、读数单元格、悬停态 |
| `color.surface-strong` | 仪器槽 | `#1B2336` | 标签芯片底、开关轨道、进度条底槽 |
| `color.border` | 结构发丝线 | `#28344B` | 1px 描边与分割线。只用作结构线，严禁承载正文文字 |
| `color.line` | 坐标底纹线 | `rgb(237 242 250 / 0.06)` | 48px 坐标背景网格与辅助分度线 |
| `color.hairline-cyan` | 冰青发丝线 | `rgb(75 214 229 / 0.36)` | 高亮面板描边、雷达扇区向量线与焦点辅助线 |
| `color.text-faint` | 远轨灰 | `#5D6D8C` | 占位符、禁用控件文字、弱化编号 |
| `color.text-muted` | 星图灰 | `#96A6C2` | 说明文本、表头、次级指标标签（对画布对比度达标） |
| `color.text` | 冷星白 | `#EDF2FA` | 主标题与核心数值。禁用纯白 `#FFFFFF` |

**交互色：仪器冰青**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 仪器冰青 | `#4BD6E5` | 主按钮、激活边框、焦点环、取景角标、进度条填充 |
| `color.on-primary` | 深渊蓝 | `#041218` | 主按钮文字与图标 |
| `color.primary-hover` | 高亮冰青 | `#7CE3EE` | 主按钮与链接悬停态 |
| `color.primary-soft` | 冰青暗舱 | `#0F2733` | 选中舱段按钮底、信息提示条底、选中 Chip 底 |
| `color.on-primary-soft` | 浅冰青 | `#96ECF5` | 冰青暗舱上的文字 |

**点缀与状态色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.amber` | 琥珀信标 | `#F5A63B` | 雷达目标信标点、链路静默告警点，面积极小 |
| `color.on-amber` | 深褐 | `#1A1104` | 琥珀底色上的高对比文字 |
| `color.accent-soft` | 琥珀暗舱 | `#2F210E` | 高亮标签容器底 |
| `color.on-accent-soft` | 浅琥珀 | `#FFC675` | 琥珀暗舱上的文字 |
| `color.success` | 链路绿 | `#43D48D` | 下行链路锁定、自检通过 |
| `color.danger` | 告警红 | `#F26378` | 校验错误、越界告警 |
| `color.danger-soft` | 红色暗舱 | `#361019` | 错误提示条底 |
| `color.on-danger-soft` | 浅告警红 | `#FFB3BF` | 红色暗舱上的文字 |
| `color.inverse` | 冷星白 | `#EDF2FA` | Toast 提示条底色 |
| `color.on-inverse` | 深空黑曜石 | `#07090E` | Toast 提示条文字 |

## 3. 排版与字阶

采用现代航天软件的精密无衬线与等宽字族组合，彻底告别早期的机甲网游体：

- **显示与标题：`font.display`** — `'Geist Variable', 'Space Grotesk Variable', 'Noto Sans SC Variable', sans-serif`。紧凑的负字距（`-0.03em` / `-0.025em`）搭配 600 字重，在 68px Display 与 42px H1 上呈现冷静权威的工程几何感。
- **正文：`font.body`** — `'Geist Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。15px 字号配 1.68 行高，确保长参数说明段落行间通透。
- **标签与遥测读数：`font.label`** — `'Geist Mono Variable', 'JetBrains Mono Variable', 'Noto Sans SC Variable', monospace`。12px 常规标签（`0.08em` 字距）、11px 全大写眉标（`0.16em` 字距）与 22px 遥测数值（`readout`）。所有数值与表格数字强制开启 `font-variant-numeric: tabular-nums`。
- **数值与单位**：数值与拉丁单位之间保留一个空格（`408 KM`、`92.7 MIN`、`101.3 kPa`），中文单位紧贴数字。

## 4. 布局与空间

- **版心与栅格**：最大宽度 `1200px` 居中，水平安全留白 `clamp(20px, 4vw, 64px)`。基于 12 栏 CSS Grid，Hero 采用 `5:7` 左文右控布局，所有网格子项强制 `min-width: 0`。
- **呼吸与间距**：区块纵向间距采用 `space.section`（`clamp(4rem, 8vw, 6.5rem)`），以 `1px solid var(--color-border)` 发丝线分隔系统模块。
- **背景坐标网格**：由 `effect.grid` 提供 48px × 48px 细线底纹，仅铺设在雷达视口面板与顶部微光区下层，通过径向或垂直遮罩渐隐，不干扰正文阅读。
- **圆角尺度**：极度克制的硬朗倒角——输入框与控件 `2px`、中容器 `3px`、卡片与控制台面板 `4px`、外部视口 `6px`。

## 5. 组件规范

- **按钮**：高度 48px（小号 44px），圆角 2px，1px 描边环替代模糊发光。主按钮为冰青底配深渊蓝字；次按钮为舱壁底配发丝线描边；按下仅下沉 `1px` 并配合内阴影。
- **舱段切换按钮组**：3 枚等高终端切换键（最小高度 44px），展示舱段编号与名称；选中态切换至 `primary-soft` 底、`hairline-cyan` 描边与冰青指示条，实时驱动上方雷达与遥测数值。
- **开关（Switch）与勾选（Check）**：方角滑块与方角复选框（`2px` 圆角），均保证至少 `44px` 可点击热区。
- **表格与标签页（Tabs + Table）**：使用 `Tabs` 在多维工程规范之间切换；`Table` 置于 `.bracket` 框体中，表头采用 `surface-muted` + 等宽字，窄屏允许在表格容器内横向滚动。
- **面板角标（`.bracket`）**：左上与右下各 `14 × 14px` 的 `2px` 仪器冰青折线，标示核心交互控制台与规范矩阵。

## 6. 动效

- **阻尼曲线**：统一使用 `cubic-bezier(0.16, 1, 0.3, 1)`，快速响应（120ms）、标准切换（200ms）、面板投影过渡（320ms）。禁止任何弹性回弹（spring overshoot）。
- **状态联动过渡**：切换舱段节点时，雷达扇区角度通过 `transform: rotate(...)` 平滑转至对应方位角；进度条与遥测数字同步切换。
- **常驻微循环**：仅限雷达信标外圈的 `3s` 克制脉冲与轨道坐标环的缓慢旋转；在 `prefers-reduced-motion: reduce` 下全部静默停摆。

## 7. 插画与材质

- **纯精密几何矢量，零具象简笔画**：禁止绘制飞船立绘、太阳翼、星辰卡通或人物插画。视觉重心完全由**同心圆轨道雷达投影图**承担：包含三层精密同心轨道环、正交十字准星、45° 方位刻度、行星地平线几何弧、动态高亮扫描扇区与琥珀目标信标点。
- **全部色值由 CSS Token 驱动**：雷达几何图形的描边与填充通过 CSS 类绑定 `--color-primary`、`--color-border`、`--color-amber` 等变量，确保色板一致性。
- **表面颗粒**：支持 `effect.grain: 0.04` 微弱胶片颗粒质感与顶部克制 `effect.glow` 冷青光源。

## 8. 文案语气

- 冷静、客观、工程化报数风格。例如：「常压实验舱体运行于 408 公里近地轨道，6 个标准机位向载荷任务开放。」
- 严禁编造虚假性能指标（如 `99.99%`、`124ms`），仅陈述产品设定的物理参数（轨道高度 408 KM、倾角 51.6°、周期 92.7 MIN、标准舱压 101.3 kPa）。
- 严禁使用感叹号、营销套话（赋能/无缝/重塑/极致体验）、`LABEL // YEAR` 双斜杠格式、emoji 与占位姓名。

## 9. 禁用模式

- 严禁出现任何模糊霓虹外发光阴影（如 `0 0 22px`、`text-shadow` 霓虹光晕）或紫粉赛博朋克渐变。
- 严禁使用任何具象物体或场景简笔画 SVG，严禁使用 `Skeleton` 假加载条与假用户头像证言。
- 严禁使用纯黑 `#000000`、纯白 `#FFFFFF`、`Inter` 字体或高于 8px 的圆角。
- 严禁任何宽度（375px / 768px / 1280px / 1440px）出现页面级横向滚动，严禁触控目标小于 44px。
