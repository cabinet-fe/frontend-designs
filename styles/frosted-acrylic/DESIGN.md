---
name: 磨砂亚克力
en: Frosted Acrylic
summary: 光穿过冷雾光学亚克力，在层叠高光边缘间安静折射。
theme: light
order: 13
dial:
  density: 4
  variance: 5
  motion: 4
color:
  bg: '#E8EEF5'
  surface: 'rgb(255 255 255 / 0.68)'
  surface-muted: 'rgb(255 255 255 / 0.46)'
  surface-strong: '#DCE5F0'
  text: '#16212B'
  text-muted: '#4C5D6E'
  text-faint: '#7B8C9E'
  border: 'rgb(255 255 255 / 0.85)'
  glass-edge: 'rgb(255 255 255 / 0.92)'
  glass-shadow-tint: 'rgb(22 33 43 / 0.12)'
  primary: '#1B5CE6'
  on-primary: '#FFFFFF'
  primary-hover: '#286AF5'
  primary-soft: '#DCE8FF'
  on-primary-soft: '#10378C'
  accent-soft: '#F5E4D8'
  on-accent-soft: '#6E3E1F'
  orb-cobalt: '#8EB8FF'
  orb-warm: '#FFD7BA'
  orb-mint: '#AEE8DB'
  success: '#187953'
  danger: '#C93445'
  danger-soft: '#FBE2E5'
  on-danger-soft: '#7D1622'
  inverse: '#16212B'
  on-inverse: '#F2F6FA'
font:
  display: "'Outfit Variable', 'Plus Jakarta Sans Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Geist Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Geist Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 64px, weight: 500, line: 1.08, tracking: -0.03em }
  h1: { font: display, size: 40px, weight: 500, line: 1.15, tracking: -0.025em }
  h2: { font: display, size: 28px, weight: 500, line: 1.24, tracking: -0.02em }
  h3: { font: display, size: 20px, weight: 500, line: 1.32 }
  lede: { font: body, size: 18px, weight: 400, line: 1.65 }
  body: { font: body, size: 16px, weight: 400, line: 1.68 }
  caption: { font: body, size: 14px, weight: 400, line: 1.55 }
  label: { font: label, size: 12px, weight: 500, line: 1.2, tracking: 0.06em }
  label-caps: { font: label, size: 11px, weight: 500, line: 1.2, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 8vw, 6.5rem)
radius:
  sm: 12px
  md: 16px
  lg: 22px
  xl: 28px
  field: 14px
  control: 999px
  card: 24px
border:
  width: 1px
shadow:
  card: 'inset 0 1px 0 rgb(255 255 255 / 0.92), inset 0 0 0 1px rgb(255 255 255 / 0.4), 0 18px 40px -22px rgb(22 33 43 / 0.16)'
  float: 'inset 0 1px 0 rgb(255 255 255 / 0.96), inset 0 0 0 1px rgb(255 255 255 / 0.5), 0 28px 56px -24px rgb(22 33 43 / 0.22)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 3px
effect:
  surface: blur(28px) saturate(180%)
  grain: 0.025
motion:
  fast: 180ms
  base: 280ms
  slow: 420ms
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)'
  drift: 26s
---

# 磨砂亚克力 · Frosted Acrylic

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。正文说明每个 token 为什么存在、该怎么用，实现界面时需将 token 与规则一并遵循。

## 1. 氛围与气质

这套系统融合 Apple visionOS 的空间光学层叠与 Dieter Rams 的克制功能主义：底层是一片干净通透的冷光雾蓝空间，光学钴蓝、暖琥珀与薄荷青三团柔和光源在其间流动；上方架设半透明高光白亚克力面板，经由 `blur(28px) saturate(180%)` 的强色度饱和磨砂折射出底层光晕，仅在面板顶缘保留一道清晰的光学折射亮边。

关键词：光学折射、冷雾蓝、克制精密、层叠切片、高光切边、静谧秩序。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 4 / 10 | 外部空间从容呼吸，控制台面板内部允许精密排列读数与控件 |
| 变化 | 5 / 10 | 面板错落悬浮叠放，文字区与器物区保持明确的非对称平衡 |
| 动效 | 4 / 10 | 底层光晕缓慢迁移，控件随色温实时响应，交互克制而有物理阻尼 |

**材质隐喻：多片光学导光亚克力。** 没有机械螺柱装饰，没有花哨渐变边框。物理质感只靠三件事建立：68% 不透明度的冷白玻璃底、28px 强饱和背景模糊（`effect.surface`），以及面板上缘 1px 的光学折光高光（`color.glass-edge`）。底层 0.025 的极微颗粒（`effect.grain`）赋予材质哑光雾感。

## 2. 色彩

以冷雾蓝画布为基础，保持绝对通透的高亮度浅色表面，所有彩度来自底层光源与单一光学钴蓝交互色。

**冷雾画布与光学面板（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 冷光雾蓝 | `#E8EEF5` | 页面画布底色，承载底层光晕与悬浮面板 |
| `color.surface` | 光学白玻璃 | `rgb(255 255 255 / 0.68)` | 主面板、输入框、浮层与卡片，透出底层折射光感 |
| `color.surface-muted` | 轻雾层 | `rgb(255 255 255 / 0.46)` | 次级切片、悬停表面与表头 |
| `color.surface-strong` | 凝雾蓝 | `#DCE5F0` | 实体填充底：默认标签、开关未激活轨道、进度轨道 |
| `color.border` | 玻璃切边 | `rgb(255 255 255 / 0.85)` | 面板半透明亮线描边 |
| `color.glass-edge` | 光学上缘 | `rgb(255 255 255 / 0.92)` | 面板顶部 `inset 0 1px 0` 的折射高光切线 |
| `color.glass-shadow-tint` | 冷墨影 | `rgb(22 33 43 / 0.12)` | 环境投影色基，保持阴影干净不发脏 |
| `color.text` | 深海墨 | `#16212B` | 主标题、读数、正文文字，对比度稳超 12:1 |
| `color.text-muted` | 冷石板 | `#4C5D6E` | 次级说明、标签说明、导航链接 |
| `color.text-faint` | 淡雾灰 | `#7B8C9E` | 输入框占位符、禁用态与装饰标尺 |

**主交互色：光学钴蓝**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 光学钴蓝 | `#1B5CE6` | 主按钮、激活开关、选中态、焦点环 |
| `color.on-primary` | 纯白 | `#FFFFFF` | 钴蓝底上的文字与图标 |
| `color.primary-hover` | 亮钴蓝 | `#286AF5` | 主按钮悬停态 |
| `color.primary-soft` | 晴空雾 | `#DCE8FF` | 柔和按钮、选中标签、信息提示条底色 |
| `color.on-primary-soft` | 深钴蓝 | `#10378C` | 晴空雾上的可读文字 |

**暖调点缀与底层光学光球**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 暖玻雾 | `#F5E4D8` | 暖色温高亮标签、暖调微光容器 |
| `color.on-accent-soft` | 琥珀褐 | `#6E3E1F` | 暖玻雾上的可读文字 |
| `color.orb-cobalt` | 钴蓝光球 | `#8EB8FF` | 底层环境光球：晴昼、冷静、专注时段 |
| `color.orb-warm` | 暖琥珀光球 | `#FFD7BA` | 底层环境光球：暖烛、日落、休憩时段 |
| `color.orb-mint` | 薄荷光球 | `#AEE8DB` | 底层环境光球：阅览、自然平衡时段 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 光学绿 | `#187953` | 在线指示点、成功标记 |
| `color.danger` | 光学红 | `#C93445` | 校验错误、警告提示 |
| `color.danger-soft` | 绯雾 | `#FBE2E5` | 错误提示条底色 |
| `color.on-danger-soft` | 深绯红 | `#7D1622` | 绯雾上的文字 |
| `color.inverse` | 深海墨 | `#16212B` | Toast 浮层、反色操作 |
| `color.on-inverse` | 冷霜白 | `#F2F6FA` | 反色容器文字 |

## 3. 排版

几何精密与工业工程感并重，三种字体各司其职：

- **展示与标题：`font.display`**。`Outfit Variable` 与 `Plus Jakarta Sans Variable` 搭配 `Noto Sans SC Variable`。`display` 达到 `64px / 1.08 / -0.03em`（小屏用 `clamp` 平滑缩放），`h1` `40px`、`h2` `28px`、`h3` `20px`，统一采用 `500` 中等字重，靠紧凑负字距和比例形成纪念碑式的清晰层级，绝不堆砌粗黑字重。
- **正文：`font.body`**。`Geist Variable` 搭配 `Noto Sans SC Variable`，`lede` `18px / 1.65`、`body` `16px / 1.68`、`caption` `14px / 1.55`，行宽控制在 52–65 字符以内。
- **仪表读数与标签：`font.label`**。`Geist Mono Variable` 负责所有标签、眉标、按钮文案与控制台仪表标识。`label` `12px / 500 / 0.06em`，`label-caps` `11px / 500 / 0.14em`。所有流明、开尔文色温与层片编号启用 `font-variant-numeric: tabular-nums`。

## 4. 布局与空间

- **非对称空间网格**：主画布采用 12 栏 CSS Grid（`5fr / 7fr` 或 `7fr / 5fr`），版心最大宽度 `1200px`，左右安全边距 `clamp(20px, 4vw, 64px)`。
- **双层悬浮控制台构图**：Hero 区右侧为前后错落的实体双层玻璃控件——后方是全功能空间光控面板，前方左下角悬停一块实时光谱读数切面。两块面板之间保留透光间隙，直接折射后方环境光球。
- **圆角家族**：交互按钮、药丸标签为 `999px`（`radius.control`）；输入框 `14px`（`radius.field`）；小芯片与提示条 `12px–16px`（`radius.sm` / `radius.md`）；独立小读数切面 `22px`（`radius.lg`）；主面板卡片 `24px`（`radius.card`）；大容器画框 `28px`（`radius.xl`）。

## 5. 组件

- **按钮**：全圆角药丸形，主高度 `48px`、小号 `40px`，使用 `Geist Mono` 12px 精密标签字阶。主按钮为光学钴蓝实色，悬停微提亮至 `#286AF5`，按下下沉 `1px`；次按钮使用 `color.surface` 玻璃底配白色半透明亮边。
- **卡片与面板**：使用 `color.surface` + `1px solid var(--color-border)` + `shadow.card` + `backdrop-filter: var(--effect-surface)`。严禁在玻璃面板内部叠放杂乱边框。
- **控制器与开关**：`Tabs` 用于空间切换，`Chip` 作为可点击的色温/档位开关片，`Progress` 展示当前亮度流明占比，`Switch` 控制日落自动调暖与空间总电源。所有触控目标高度或点击热区不低于 `44px`。
- **提示与反馈**：`Alert` 汇报自动化节律状态，`Field` 配合表单校验展示 `error` 或 `helper`，提交后通过 `Toast` 给出反色浮层确认。

## 6. 动效

- **实时光学联动**：用户调节亮度、色温或房间电源时，底层环境光球的色相混合比（暖琥珀 / 钴蓝 / 薄荷）与亮度在 `420ms cubic-bezier(0.22, 1, 0.36, 1)` 内平滑过渡，产生真实物理光晕折射变化。
- **常驻微漂移**：背景环境光球以 `26s` 极缓周期做 2%–4% 幅度的位移呼吸，绝不喧宾夺主。
- **阻尼微交互**：卡片悬停上浮并切换至 `shadow.float`；按钮按下下沉 `1px`。所有动画遵守 `prefers-reduced-motion` 自动降级。

## 7. 插画与材质

- **纯 CSS 物理光学标本**：禁止绘制具象简笔画或拟物螺丝装饰。视觉锚点由「三层亚克力折射标本」构成——三片沿纵深错落叠放的真实半透明玻璃层（分别施加 `blur(10px)`、`blur(20px)`、`blur(34px)` 与递进亮边），下方垫着动态响应当前色温的核心光源，点击不同层片说明即可高亮对应切片。
- **极简几何图标**：仅限 `24px` 以下品牌光学环标与折叠菜单箭头，单色线性绘制，线宽 `1.5px`。

## 8. 文案语气

- 像 Dieter Rams 时代的产品说明书与空间建筑指南：平实、精准、短句、零感叹号。
- 用物理量（`2700K`、`4000K`、`6500K`、`740 lm`、`Ra 97`）和具体生活切片（阅览、入夜、专注）传递信息，杜绝空洞形容词与营销套话。

## 9. 禁用模式

- 禁止绘制机械螺柱（`Studs`）或任何具象物体/灯具剖面简笔画 SVG。
- 禁止使用 `Inter`、纯黑 `#000000`、不透明纯白卡片、紫蓝霓虹发光或廉价彩虹边缘。
- 禁止使用伪造统计数字（如 `99.99%`、`124ms`）、占位人名、假头像证言、emoji 或 `标签 // 年份` 装饰文本。
- 禁止居中对称八股 Hero 或三个等宽卡片并排的 SaaS 模板结构。
