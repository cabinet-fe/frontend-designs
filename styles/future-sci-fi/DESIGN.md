---
name: 未来科幻
en: Future Sci-Fi
summary: 科幻电影全息投影与黑客渗透终端：深渊青黑、蓝绿体积光锥、3D 透视网与实时协议流。
theme: dark
order: 17
dial:
  density: 7
  variance: 7
  motion: 8
color:
  bg: '#030B0D'
  surface: '#07161A'
  surface-muted: '#0B2026'
  surface-strong: '#122E36'
  border: '#1C4B56'
  text: '#E4FBF8'
  text-muted: '#82B8B8'
  text-faint: '#4A7A7E'
  primary: '#19E6CC'
  on-primary: '#021614'
  primary-hover: '#4BF5DF'
  primary-soft: '#092B2B'
  on-primary-soft: '#86F7E8'
  accent-soft: '#0B2B1E'
  on-accent-soft: '#79F5B8'
  success: '#2EE696'
  danger: '#FF5C77'
  danger-soft: '#36101B'
  on-danger-soft: '#FFB3C0'
  inverse: '#E4FBF8'
  on-inverse: '#030B0D'
  matrix-green: '#2BFFB0'
  holo-glow: 'rgb(25 230 204 / 0.34)'
  holo-line: 'rgb(25 230 204 / 0.14)'
  scan-beam: 'rgb(43 255 176 / 0.22)'
font:
  display: "'Oxanium Variable', 'Chakra Petch', 'Noto Sans SC Variable', sans-serif"
  body: "'Chakra Petch', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'JetBrains Mono Variable', 'Share Tech Mono', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 66px, weight: 700, line: 1.04, tracking: '-0.02em' }
  h1: { font: display, size: 42px, weight: 700, line: 1.12, tracking: '-0.015em' }
  h2: { font: display, size: 28px, weight: 600, line: 1.22, tracking: '0.02em' }
  h3: { font: display, size: 19px, weight: 600, line: 1.3 }
  lede: { font: body, size: 17px, weight: 500, line: 1.62 }
  body: { font: body, size: 15px, weight: 500, line: 1.65 }
  caption: { font: body, size: 13px, weight: 500, line: 1.5 }
  label: { font: label, size: 12px, weight: 600, line: 1.2, tracking: '0.08em' }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.2, tracking: '0.16em' }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(3.8rem, 8vw, 6.2rem)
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
  card: '0 0 24px -10px rgb(25 230 204 / 0.22), 0 18px 40px -20px rgb(0 0 0 / 0.92)'
  float: '0 0 32px -6px rgb(25 230 204 / 0.34), 0 24px 52px -18px rgb(0 0 0 / 0.96)'
  control: '0 0 0 1px rgb(25 230 204 / 0.28), 0 0 18px -6px rgb(25 230 204 / 0.42)'
  control-hover: '0 0 0 1px rgb(75 245 223 / 0.72), 0 0 26px -4px rgb(25 230 204 / 0.56)'
  control-active: 'inset 0 1px 4px rgb(0 0 0 / 0.75)'
control:
  height: 48px
  height-sm: 44px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 2px
  label-transform: uppercase
effect:
  grain: 0.03
  surface: 'blur(12px)'
  holo-grid: 'linear-gradient(rgb(25 230 204 / 0.09) 1px, transparent 1px) 0 0 / 100% 36px, linear-gradient(90deg, rgb(25 230 204 / 0.09) 1px, transparent 1px) 0 0 / 36px 100%'
motion:
  fast: 110ms
  base: 220ms
  slow: 420ms
  ease: cubic-bezier(0.16, 1, 0.3, 1)
---

# 未来科幻 · Future Sci-Fi

> 用法：front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面九节正文定义蓝绿全息投影与黑客渗透终端美学的视觉约束。

## 1. 氛围与气质

《攻壳机动队》电子脑全息拓扑、《银翼杀手 2049》体积光投影台与钢铁侠全息沙盘的交叠现场：整个界面是一块悬在暗青空气中的**蓝绿色全息光学 HUD**。背景沉入深渊青黑 `#030B0D`，三维透视全息网托起向上散开的蓝绿光锥，同心光学光环反向慢转，激光扫描线逐行扫过，黑客协议流与十六进制内存地址在半透明青绿玻璃面板上实时刷新。

关键词：全息投影、蓝绿光学、3D 透视网、激光扫描线、黑客协议流、切角 HUD。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 7 / 10 | 实时监控与终端密集度：密钥哈希、节点延迟、数据包日志与开关同屏对齐 |
| 变化 | 7 / 10 | 左侧协议控制台 + 右侧悬浮 3D 全息投影台，伴随切角取景框与双栏黑客终端 |
| 动效 | 8 / 10 | 多环反向慢转、全息光锥激光扫描、数据流注入反馈，营造活着的投影仪器 |

**克制且精准的光学蓝绿。** 主交互色锁定青绿光 `#19E6CC`，辅以矩阵荧光绿 `#2BFFB0` 标定数据包与解密进度。杜绝俗气的红蓝赛博朋克粉紫霓虹，全部光晕严格收敛在半透明蓝绿边界与体积光锥内部。

## 2. 色彩

**深渊青黑与蓝绿全息玻璃（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 深渊青黑 | `#030B0D` | 投影空间底色，极深冷青黑 |
| `color.surface` | 投影玻璃黑 | `#07161A` | 全息悬浮卡片、终端舱壁、输入框底面 |
| `color.surface-muted` | 次级量子舱 | `#0B2026` | 表头、悬停行、日志槽位 |
| `color.surface-strong` | 信道底槽 | `#122E36` | 标签底色、开关底槽、进度条空白轨 |
| `color.border` | 全息边线 | `#1C4B56` | 1px 半透光学框线与坐标刻线 |
| `color.text` | 冰青荧光白 | `#E4FBF8` | 主标题、核心协议字句与读取正文，对比度 18.2:1 |
| `color.text-muted` | 全息雾青 | `#82B8B8` | 次级节点信息、注释与表头，对比度 8.9:1 |
| `color.text-faint` | 远距青灰 | `#4A7A7E` | 占位符与非活跃寄存器地址 |

**蓝绿全息主轴**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 全息青绿 | `#19E6CC` | 主操作钮、光环扫描线、取景角标与焦点环，对比度 12.1:1 |
| `color.on-primary` | 暗渊青 | `#021614` | 青绿实心按钮上的深字，对比度 13.0:1 |
| `color.primary-hover` | 光学提亮 | `#4BF5DF` | 悬停态光学高亮 |
| `color.primary-soft` | 全息微光底 | `#092B2B` | 选中模式芯片与提示框底色 |
| `color.on-primary-soft` | 浅青光 | `#86F7E8` | 微光底上的文字 |
| `color.accent-soft` | 矩阵深绿 | `#0B2B1E` | 黑客渗透高优先级芯片底色 |
| `color.on-accent-soft` | 矩阵荧光绿 | `#79F5B8` | 矩阵深绿底上的高对比绿字 |

## 3. 字体排印

- **展示字 (`font.display`)**：`Oxanium Variable`（带科幻切角骨架）配 `Chakra Petch` 与 `Noto Sans SC Variable`。`66px` Display 具强硬件 HUD 辨识度。
- **正文字 (`font.body`)**：`Chakra Petch`（`500` 中等字重，棱角切面）配 `Noto Sans SC Variable`，`15px / line 1.65`。
- **终端等宽字 (`font.label`)**：`JetBrains Mono Variable` 配 `Share Tech Mono`，用于 IP/端口、十六进制指令与时间码，启用 `font-variant-numeric: tabular-nums`。
- **禁用字体**：衬线体、手写体、软绵圆体。

## 4. 组件规范

- **按钮 (`Button`)**：锐利微切角（`2px`）配合蓝绿外光学辉光（`shadow.control`），按下微沉 `1px`。
- **全息面板 (`Card`)**：`backdrop-filter: blur(12px)` 半透明青黑玻璃，叠加四角青绿 L 型取景器角标与 `shadow.card` 光学边影。
- **模式标签页 (`Tabs`) & 终端开关 (`Switch`)**：`Tabs` 控制全息核心投影模式；`Switch` 用于开启路由混淆、内存转储与隐匿跳板。
- **节点矩阵 (`Table`) & 解密进度 (`Progress`)**：实时遥测节点表与 `matrix-green` 解密进度条。

## 5. Hero 与版式

- **导航栏**：半透明蓝绿光学顶栏，左嵌闪烁绿色渗透状态灯，中置模块锚点，右侧集成 `<FullscreenExit />`。
- **Hero 5/7 投影舞台**：左侧为简洁切角黑客叙事与三维投影模式 `Tabs`（`全息拓扑` / `数据包截获` / `内核渗透`）；右侧为 **科幻三维蓝绿全息投影台**——以 CSS `perspective` + `rotateX` 铺出 3D 透视网格底座，向上投射体积青绿光锥，内嵌三层反向旋转的全息光学环、十字准星与持续下扫的激光线。
- **纵向节奏**：1. 3D 全息投影 Hero → 2. 交互式黑客渗透控制台（指令注入 + 实时协议日志 + 加密进度）→ 3. 暗网节点遥测矩阵 → 4. 神经密钥握手终端 → 5. 系统页脚。

## 6. 响应式

- **1440 / 1280px**：5/7 投影舞台与双栏黑客终端完整展开。
- **768px**：投影舞台改为上下结构，导航折叠至 `<Menu>`，保留 `<FullscreenExit />`。
- **375px**：单栏流体布局，全宽按钮，终端日志容器不撑破屏幕宽，零横向滚动。

## 7. 动效

- **投影动态**：外环 `18s` 顺时针慢转，内环 `12s` 逆时针旋转，全息激光扫描线 `3.6s` 垂直往复扫描，信号灯持续呼吸。
- **无障碍**：所有动画层设为 `pointer-events: none`，`prefers-reduced-motion: reduce` 下统一静止。

## 8. 插画与材质

- **纯 CSS 全息投影体**：通过 CSS 3D `perspective(520px) rotateX(64deg)` 渲染无限延伸的全息透视地板，通过 `clip-path: polygon(...)` 塑造体积光锥，通过多层旋转 `border-style: dashed` 圆环实现电影级全息 HUD，零冗余装饰图。

## 9. 反模式

- 禁止出现紫红/桃粉赛博朋克霓虹配色（必须严守蓝绿色系）。
- 禁止只画两条静止细线假装科幻——必须有全息体积光、透视网格与实时黑客指令交互。
- 禁止在 375px 宽度下因等宽代码长行导致页面横向溢出。
