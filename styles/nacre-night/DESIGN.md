---
name: "螺钿漆艺"
en: "Nacre Lacquer"
summary: "乌紫漆面上嵌入青贝与碎金，竖排宋体沿器物边缘展开，移光时才显出虹彩。"
theme: dark
order: 27
dial: { density: 3, variance: 7, motion: 3 }
color:
  bg: '#131117'
  surface: '#1C1921'
  surface-muted: '#24212B'
  surface-strong: '#35303E'
  text: '#F3EBD9'
  text-muted: '#C6BBAD'
  text-faint: '#9E91A0'
  border: '#5B514C'
  primary: '#AADCCF'
  primary-hover: '#C3F0E0'
  on-primary: '#132826'
  primary-soft: '#213632'
  on-primary-soft: '#CAEBDF'
  accent-soft: '#433448'
  on-accent-soft: '#F3DBEC'
  success: '#A4D6B5'
  warning: '#E9BC7B'
  info: '#A9C3E9'
  danger: '#F4AB9D'
  danger-soft: '#43242C'
  on-danger-soft: '#F5CFC2'
  inverse: '#F3EBD9'
  on-inverse: '#201B22'
  gold: '#C6A774'
  shell-pink: '#F4D3D0'
  shell-iris: '#AD97C9'
  shell-azure: '#7BAFC6'
  shell-deep: '#54517D'
  shell-light: '#FFF0CD'
  shell-green: '#C7F2D8'
font:
  display: "'Noto Serif SC Variable', 'Songti SC', serif"
  body: "'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Cinzel Variable', 'Noto Serif SC Variable', serif"
type:
  display: { font: display, size: 52px, weight: 450, line: 1.32, tracking: 0.1em }
  h1: { font: display, size: 36px, weight: 500, line: 1.4, tracking: 0.09em }
  h2: { font: display, size: 30px, weight: 500, line: 1.5, tracking: 0.07em }
  h3: { font: display, size: 21px, weight: 550, line: 1.5, tracking: 0.06em }
  lede: { font: body, size: 17px, weight: 350, line: 1.9, tracking: 0.025em }
  body: { font: body, size: 16px, weight: 400, line: 1.85, tracking: 0.025em }
  caption: { font: body, size: 14px, weight: 400, line: 1.75 }
  label: { font: label, size: 14px, weight: 550, line: 1.5, tracking: 0.09em }
space: { xs: 4px, sm: 10px, md: 16px, lg: 26px, xl: 36px, 2xl: 56px }
radius: { sm: 1px, md: 2px, lg: 4px, field: 2px, control: 2px, card: 3px }
border: { width: 1px }
control:
  height: 50px
  height-sm: 44px
  padding-x: 22px
  press: translateY(1px)
  focus-width: 2px
  focus-offset: 4px
shadow:
  card: 'inset 0 0 0 3px var(--color-surface), inset 0 0 0 4px var(--color-border)'
  control: 'inset 0 -2px 0 rgb(23 13 32 / 22%)'
  float: '0 16px 52px rgb(10 7 13 / 60%)'
motion: { fast: 180ms, base: 420ms, slow: 820ms, ease: 'cubic-bezier(.25,.7,.2,1)' }
effect: { grain: 0.045 }
---

# 螺钿漆艺 · Nacre Lacquer

## 1. 氛围与气质

在暗处近看一件漆器。低密度给漆面留出倒影，竖横两种阅读方向形成变化。光线只响应观者的动作。

## 2. 色彩

用 bg 铺底，surface 和 surface-strong 分隔不同深度。正文用象牙色 text，说明用 text-muted。青贝 primary 只给动作与当前项，搭配 on-primary。淡紫 accent-soft 托住短注。碎金 gold 只勾边，shell 系列只进镶嵌图。四种状态色用浅色实底，文字统一用深色 on-primary。

## 3. 字体排印

宋体标题用中等字重，竖排不加标点。正文用思源黑体，每行至多三十二个汉字。铭牌用 Cinzel 大写，中文标签回落宋体。数字随正文排，禁用粗黑海报字。

## 4. 组件规范

主操作用青贝实底或一条青贝底线，悬停提亮，按下沉一像素。输入框和次按钮用直角细线，焦点环与边框之间留出漆底。卡片用双层内线。导航与标签轻排，进度沿一条金属细轨展开。加载留轮廓，空态给出选择入口。错误文字贴近输入框，临时反馈沿用暗底浅字。

## 5. Hero 与版式

版心上限 1240px。首屏左侧约三成排二至四字竖题和一列小字，右边留给一件完整器物或纹样。用通栏细线连接题签与正文，主操作放在竖题下方。后续内容以局部放大图配横排短注。

## 6. 响应式

1440px 居中留边，768px 保留左右关系。窄于 768px 将竖题改横排，图与操作依次下移。375px 导航保留短名和必要操作。触控区域至少 44px。

## 7. 动效

按钮用 fast，移光用 base，让贝片颜色缓慢换向，器形保持静止。无自动播放。减少动效时直接切换色相。

## 8. 插画与图像

轮廓用极细金线，内部分成不等宽的贝片，片间保留黑漆缝。沿不同方向在海青、淡紫和粉白之间折射；把少量碎金撒在轮廓之外。图标用单线，文字始终落在漆面上。

## 9. 反模式

避开整屏彩虹渐变、外发光、满页金框和粗圆按钮。长文禁止竖排。不要把每件展品都做成发光卡片，也不要让器物自行旋转。
