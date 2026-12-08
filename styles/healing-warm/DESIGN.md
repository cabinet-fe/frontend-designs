---
name: 午后暖纸
en: Warm Paper
summary: 冬日午后的一段室内阳光。温柔、纸感、不催促。
theme: light
order: 1
dial:
  density: 3
  variance: 5
  motion: 4
color:
  bg: '#FAF7F2'
  surface: '#FFFDF9'
  surface-muted: '#F3EDE3'
  surface-strong: '#E9E0D1'
  border: '#E2D7C5'
  text: '#2C231D'
  text-muted: '#66584D'
  text-faint: '#948477'
  primary: '#B84A27'
  on-primary: '#FFFDF9'
  primary-hover: '#C95A36'
  primary-soft: '#F8E1D6'
  on-primary-soft: '#6A240E'
  accent-soft: '#F5E6CC'
  on-accent-soft: '#6E4715'
  success: '#4F6E48'
  danger: '#AC3E34'
  danger-soft: '#F7DDD7'
  on-danger-soft: '#691E18'
  inverse: '#2C231D'
  on-inverse: '#F5EEE2'
  sun-beam: '#FCEFD4'
  sun-shade: '#E6D3B3'
  rain-beam: '#EFEBE2'
  rain-shade: '#DED7C8'
  dusk-beam: '#F8D9C6'
  dusk-shade: '#E0BA9F'
font:
  display: "'Instrument Serif', 'Newsreader Variable', 'Noto Serif SC Variable', serif"
  body: "'DM Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'DM Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif"
type:
  display: { font: display, size: 64px, weight: 400, line: 1.08, tracking: -0.02em }
  h1: { font: display, size: 40px, weight: 400, line: 1.18, tracking: -0.015em }
  h2: { font: display, size: 28px, weight: 400, line: 1.25 }
  h3: { font: display, size: 20px, weight: 400, line: 1.35 }
  lede: { font: body, size: 18px, weight: 400, line: 1.65 }
  body: { font: body, size: 16px, weight: 400, line: 1.7 }
  caption: { font: body, size: 14px, weight: 400, line: 1.55 }
  label: { font: label, size: 13px, weight: 500, line: 1.2, tracking: 0.04em }
  label-caps: { font: label, size: 11px, weight: 600, line: 1.2, tracking: 0.14em }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: clamp(4rem, 9vw, 6.5rem)
radius:
  sm: 10px
  md: 16px
  lg: 22px
  xl: 28px
  field: 14px
  control: 999px
  card: 22px
border:
  width: 1px
shadow:
  card: '0 10px 28px -14px rgba(44, 35, 29, 0.10), 0 1px 2px rgba(44, 35, 29, 0.04)'
  float: '0 24px 48px -18px rgba(44, 35, 29, 0.16)'
control:
  height: 48px
  height-sm: 40px
  padding-x: 22px
  press: scale(0.97)
  focus-width: 2px
  focus-offset: 3px
effect:
  grain: 0.045
motion:
  fast: 160ms
  base: 280ms
  slow: 480ms
  ease: cubic-bezier(0.22, 1, 0.36, 1)
---

# 午后暖纸 · Warm Paper

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（`color.primary` → `--color-primary`，`type.h1.size` → `--type-h1-size`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

冬日午后，木百叶窗半掩的房间。斜照的光束缓慢横越奶油色棉纸墙面，桌上的纸笺留着墨痕，没有任何界面在催促行动。这套风格追求独立生活杂志（如 Kinfolk 与 Cereal）的编辑部质地：克制、宽阔、纸感真实，用大字阶衬线与柔和光影取代任何具象装饰。

关键词：暖棉纸、斜光、慢节拍、杂志编年、触感、克制、安静。

| 刻度 | 取值 | 在这里的意思 |
| :-- | :-- | :-- |
| 密度 | 3 / 10 | 画廊级的留白。每屏只聚焦一件事，靠大面积纸底呼吸，不塞满信息盒 |
| 变化 | 5 / 10 | 温和的非对称。5/7 与 7/5 编辑部双栏、偏置光影画布，既不呆板也不凌乱 |
| 动效 | 4 / 10 | 像日光移动一样缓慢。仅作用于透明度、位移与光影角度，不做弹跳 |

**柔软，但有出版物纪律。** 边框与阴影圆润、低对比，靠 `64px` 展示字阶与 `16px` 正文拉开清晰的阅读秩序。情绪锚点永远来自「排版构图 + 纯 CSS 光学材质 + 可交互的纸面器物」，绝不使用简笔画插图充数。

**材质隐喻：暖棉纸与百叶窗斜光。** 表面为哑光棉纸（`effect.grain: 0.045`），没有高光玻璃拟态，没有冷灰金属，阴影带有深烘焙褐底色。唯一的光感来自纯 CSS 多层斜向渐变模拟的窗棂日影。

**语气。** 平实、具体、有分寸。像朋友在书桌旁留下的短笺，不用感叹号，不制造焦虑与紧迫感。

## 2. 色彩

整套色板以暖棉纸、燕麦、深烘焙褐构成中性轴，没有任何冷灰或纯黑；交互焦点只保留明净焦柿红一种色相。

**棉纸与烘焙褐（中性色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.bg` | 暖棉纸白 | `#FAF7F2` | 页面画布、默认底色，柔和温润的印刷纸感 |
| `color.surface` | 象牙纸白 | `#FFFDF9` | 卡片、输入框、浮起手记纸面，全系统最亮的表面 |
| `color.surface-muted` | 浅奶泡 | `#F3EDE3` | 次级托盘、安静凹槽、悬停衬底 |
| `color.surface-strong` | 燕麦纸 | `#E9E0D1` | 色调标签底、进度条轨道、骨架屏 |
| `color.border` | 暖沙线 | `#E2D7C5` | 1px 发丝线：栏位分割与卡片描边 |
| `color.text-faint` | 麦茶灰 | `#948477` | 占位符、辅助序号。禁止用于需要仔细阅读的正文 |
| `color.text-muted` | 浅焙褐 | `#66584D` | 眉标、日期说明、次级段落 |
| `color.text` | 深烘焙褐 | `#2C231D` | 主标题、正文、深色表面。全系统最深的颜色，绝不用纯黑 |

**唯一的交互色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.primary` | 焦柿红 | `#B84A27` | 主按钮、激活态、焦点环、当前日期标记。明净而有泥土质感 |
| `color.on-primary` | 象牙纸白 | `#FFFDF9` | 焦柿红按钮上的文字与图标 |
| `color.primary-hover` | 暖柿橙 | `#C95A36` | 主按钮悬停微亮 |
| `color.primary-soft` | 柿皮粉 | `#F8E1D6` | 选中标签、柔和按钮、轻提示底色 |
| `color.on-primary-soft` | 烤柿棕 | `#6A240E` | 柿皮粉上的深色文字 |

**环境光与百叶窗色阶（只做画布气氛，不作交互色）**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.accent-soft` | 暖蜜底 | `#F5E6CC` | 日光纸板底色、高亮标签底、引文衬底 |
| `color.on-accent-soft` | 深蜜褐 | `#6E4715` | 暖蜜底上的文字 |
| `color.sun-beam` / `sun-shade` | 午后光与影 | `#FCEFD4` / `#E6D3B3` | 14:20 晴日百叶窗光栅梯度 |
| `color.rain-beam` / `rain-shade` | 雨后散射光影 | `#EFEBE2` / `#DED7C8` | 16:05 雨后书页的柔和漫射光栅 |
| `color.dusk-beam` / `dusk-shade` | 暮色斜光影 | `#F8D9C6` / `#E0BA9F` | 17:40 日落归途的暖橘光栅 |

**状态与反色**

| token | 名字 | 色值 | 用途 |
| :-- | :-- | :-- | :-- |
| `color.success` | 鼠尾草 | `#4F6E48` | 完成与安静确认状态 |
| `color.danger` | 陶土红 | `#AC3E34` | 错误与不可逆操作文字 |
| `color.danger-soft` | 浅陶粉 | `#F7DDD7` | 错误提示容器 |
| `color.on-danger-soft` | 深陶褐 | `#691E18` | 错误容器上的文字 |
| `color.inverse` | 深烘焙褐 | `#2C231D` | 深色提示条与 Toast 底色 |
| `color.on-inverse` | 浅奶泡 | `#F5EEE2` | 反色表面文字 |

**禁用的颜色**：纯黑 `#000000`；纯白 `#FFFFFF`；冷灰（slate/zinc/cool-gray）；紫罗兰与高饱和霓虹色；与焦柿红竞争的第二种交互色相。

## 3. 排版与字阶

以出版物级衬线撑起情绪高度，用干净人文无衬线承接长文与界面交互。

- **展示与标题（`font.display`）**：`'Instrument Serif', 'Newsreader Variable', 'Noto Serif SC Variable', serif`。`Instrument Serif` 的修长笔势与斜体（400 italic）负责西文刊头与时刻数字，中文自然落入思源宋体（400 字重，绝不加粗）。
- **正文（`font.body`）**：`'DM Sans Variable', 'Noto Sans SC Variable', 'PingFang SC', sans-serif`。16px 字号搭配 `1.7` 宽裕行高，单行中文控制在 28–36 字以内。
- **界面与标签（`font.label`）**：同族无衬线，13px / 500 / `0.04em` 字距用于操作按钮与标签；眉标用 `type.label-caps`（11px / 600 / `0.14em`）。
- **数字排版**：计时器、日期与时刻编号统一开启 `font-variant-numeric: tabular-nums`，确保秒数跳动时不发生左右位移。

**字阶张力**：`display` 64px（1.08 行高，-0.02em 字距）→ `h1` 40px → `h2` 28px → `h3` 20px → `lede` 18px → `body` 16px → `caption` 14px → `label` 13px。靠清晰的尺度差建立秩序，不用粗体衬线硬撑层级。

## 4. 布局与空间

- **版心与边距**：最大宽度 `1200px` 居中，左右留白 `clamp(20px, 4vw, 64px)`。
- **编辑部非对称分栏**：优先使用 `5fr 7fr` 或 `7fr 5fr` CSS Grid，让文字与光影画布各安其位，不把文字叠压在装饰图上。
- **结构层次**：先用 `space.section`（`clamp(4rem, 9vw, 6.5rem)`）留白隔开主题，再用 `1px` 暖沙发丝线做微弱分界，最后才在可交互的纸质器物上使用 `Card` 装框。
- **圆角家族**：小型标签与按钮用 `control: 999px` 药丸；输入框用 `field: 14px`；日常卡片与手记纸张用 `card: 22px`；外层光影画布用 `xl: 28px`。圆润统一，无生硬尖角。

## 5. 组件规范

- **按钮（`Button`）**：全圆角药丸，高 `48px`（小号 `40px`），水平内边距 `22px`。主按钮为焦柿红底配象牙纸白字；次按钮象牙纸白底配 1px 暖沙描边；柔和按钮使用柿皮粉底配烤柿棕字。按下微缩 `scale(0.97)`，焦点环为 `2px` 焦柿红加 `3px` 外偏。
- **纸质手记卡（`Card`）**：`22px` 圆角，象牙纸白底，1px 暖沙描边，可可色调柔和阴影 `shadow.card`。仅在容纳独立互动单元（如午后手记卡、一周晴雨索引卡）时使用。
- **心境标签（`Chip`）**：药丸形，默认燕麦纸底，选中切换为柿皮粉配烤柿棕文字，高亮态用暖蜜底。作可点击筛选或心境标记时，触控容器热区不小于 `44px`。
- **进度条（`Progress`）**：`6px` 高燕麦纸圆角轨道，焦柿红填充，用于静息计时器等缓变状态，不用喧闹的环形仪表盘。
- **导航与折叠菜单（`Nav` / `Menu`）**：顶栏以 `1px` 暖沙底线收束，左为衬线字标与极简几何印记，中为 3 个克制锚点，右为单一小号主按钮；窄屏下收进带文字标签的 `Menu` 按钮。

## 6. 动效规范

- **阻尼节奏**：`fast: 160ms`、`base: 280ms`、`slow: 480ms`，统一采用 `cubic-bezier(0.22, 1, 0.36, 1)` 平滑减速，禁止弹性回弹（bounce）与夸张旋转。
- **状态联动**：切换不同午后时刻时，百叶窗斜光条纹角度、色温梯度与纸面微移同步在 `slow` 时长内过渡，给人太阳西斜的真实感。
- **性能与可访问性**：仅对 `transform`、`opacity`、`background` 与自定义角度变量做轻过渡；纸纹 `::before` 层设为 `pointer-events: none`；在 `prefers-reduced-motion: reduce` 下自动关闭入场与缓动循环。

## 7. 材质与光线（零简笔画铁律）

- **纯 CSS 光影画布**：Hero 主视觉由多层 CSS 渐变构造——基底为随时间变化的暖光渐变，中层为 `repeating-linear-gradient` 斜向百叶窗栅格光影，表层叠加柔和椭圆日光漫射晕染与全局棉纸颗粒（`effect.grain: 0.045`）。
- **几何符号克制**：除 `20px` 以下极简 UI 图标（如折叠菜单箭头）与纯几何圆点/细线（如晴雨索引的几何标记）外，**严禁手绘任何具象物体或场景简笔画**（禁止猫、茶杯、云朵、房子、人物、植物等 SVG）。
- **引文装帧**：杂志编年里的引文不使用社交软件式圆形头像证言卡，而采用左侧 `2px` 焦柿红竖线装帧与出版物式地点/日期落款。

## 8. 文案语气

- **真实生活切面**：描述具体的光影、气温、茶温或街道细节（「三点半的阳光移到书脊上」「雨停后巷口飘来一点桂花味」），而非空洞的口号。
- **不催促的留白感**：功能提示语保持温和与可选性（「随时可以停下，也可以随时继续」），绝不出现连续打卡天数、完成率排名或焦躁的倒计时红字。
- **书志式落款**：页脚像书籍版权页一样简明交代字族、纸色与刊号，干净收尾。

## 9. 禁用模式

- 严禁手写 SVG 具象简笔画（猫、茶杯、太阳云朵、花草等）与外链图库图片。
- 严禁使用 emoji、纯黑 `#000000`、纯白 `#FFFFFF`、冷灰色系、霓虹外发光与玻璃拟态模糊。
- 严禁使用 `Inter`、`Roboto`、`system-ui` 作为风格字体，严禁衬线加粗（weight > 500）。
- 严禁套用「居中大字 + 三列等宽特征卡片 + 假头像证言 + 邮箱订阅框」的千篇一律 SaaS 模板。
- 严禁使用 `LABEL // 2025` 格式、AI 套话（「赋能」「无缝」「重塑」「极致体验」）以及虚假的占位人名与统计数字。
