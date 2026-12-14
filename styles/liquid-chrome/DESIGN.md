---
name: "液态铬银"
en: "Liquid Chrome"
summary: "浅丁香色的无缝摄影棚，用宽窄交替的银质反射带、极细黑字与椭圆控件塑造流动感。"
theme: light
order: 28
dial: { density: 4, variance: 8, motion: 5 }
color:
  bg: '#F2F2FA'
  surface: '#FCFCFF'
  surface-muted: '#E9E9F4'
  surface-strong: '#DADBE8'
  border: '#BBBBCC'
  text: '#17171E'
  text-muted: '#515364'
  text-faint: '#6D6F83'
  primary: '#24232D'
  primary-hover: '#41404F'
  on-primary: '#F8F7FE'
  primary-soft: '#E1E1EE'
  on-primary-soft: '#232330'
  accent-soft: '#D8D4F3'
  on-accent-soft: '#383253'
  success: '#246457'
  warning: '#875517'
  info: '#405984'
  danger: '#A63953'
  danger-soft: '#FFE2E7'
  on-danger-soft: '#722036'
  inverse: '#383253'
  on-inverse: '#F4F2FF'
  chrome-low: '#1E1D30'
  chrome-mid: '#84859F'
  chrome-high: '#E0E0FA'
  chrome-glint: '#FEFEFF'
  chrome-haze: '#BAB9D1'
font:
  display: "'Manrope Variable', 'Noto Sans SC Variable', sans-serif"
  body: "'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Geist Mono Variable', 'Noto Sans SC Variable', monospace"
type:
  display: { font: display, size: 54px, weight: 330, line: 1.18, tracking: -0.055em }
  h1: { font: display, size: 38px, weight: 400, line: 1.25, tracking: -0.04em }
  h2: { font: display, size: 30px, weight: 460, line: 1.32, tracking: -0.03em }
  h3: { font: display, size: 22px, weight: 540, line: 1.36, tracking: -0.02em }
  lede: { font: body, size: 18px, weight: 360, line: 1.7 }
  body: { font: body, size: 16px, weight: 400, line: 1.7 }
  caption: { font: body, size: 14px, weight: 400, line: 1.6 }
  label: { font: label, size: 14px, weight: 500, line: 1.3, tracking: 0.02em }
space: { xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 40px, 2xl: 64px }
radius: { sm: 8px, md: 16px, lg: 32px, field: 16px, control: 999px, card: 28px }
border: { width: 1px }
control:
  height: 52px
  height-sm: 44px
  padding-x: 24px
  press: scale(0.96)
  focus-width: 2px
  focus-offset: 3px
shadow:
  control: 'inset 0 1px 1px rgb(255 255 255 / 36%), 0 3px 5px rgb(40 36 70 / 10%)'
  control-hover: '0 6px 14px rgb(40 36 70 / 18%)'
  card: 'inset 0 1px 0 var(--color-surface), 0 12px 32px -14px rgb(59 54 95 / 25%)'
  float: '0 14px 42px -8px rgb(46 40 73 / 24%)'
motion: { fast: 150ms, base: 280ms, slow: 560ms, ease: 'cubic-bezier(.2,.72,.22,1)' }
---

# 液态铬银 · Liquid Chrome

## 1. 氛围与气质

想象一个有弧形背景墙的静物棚。留白和大件雕塑形成强反差。信息量适中，变换形态时保持机位稳定。

## 2. 色彩

冷白 bg 承接浅丁香 accent-soft，正文用 text，次要信息用 text-muted。primary 与 on-primary 配对用于主操作。surface-strong 用在选中轨道。chrome-low 至 chrome-glint 五个反射色只进入金属表面。危险色仅用于错误。

## 3. 字体排印

Manrope 轻字重短标题以负字距连成轮廓，长中文用思源黑体常规字重。编号、标签和文件格式用 Geist Mono。数字等宽，英文缩写大写。不用衬线体或立体字效。

## 4. 组件规范

黑色胶囊承载主动作。悬停微抬投影，按下收缩。输入框和浮层保留上缘高光，焦点环外移。导航、标签和目录用细线分组，进度用深灰实线。加载保留物体尺寸，空态提供起始形态，失败就地显示文字，确认通知放在操作附近。

## 5. Hero 与版式

内容上限 1320px。上方一行紧凑字标，下方左四成排一个短词、等宽眉题和一个主操作。右六成展示独立的镜面物体，保留轮廓外的空隙。下方以带编号的横向目录承载切换与导出操作。

## 6. 响应式

1440px 放大物体，768px 压缩外边距。低于 768px 物体置顶，标题和操作在它下方。375px 目录隐藏附注，保留名称和状态，操作高度至少 44px。

## 7. 动效

变换时先更新模型，再用 slow 将新物体从轻微缩小恢复原状。焦点与悬停只用 fast。无持续渲染，减少动效时取消缩放。

## 8. 插画与图像

用弯曲管体搭出有前后遮挡的闭合曲面。反射条带沿法线折转，宽银面之间穿插一条极窄的暗线与一道锐利高光。仅在物体下方留弥散投影。图标保持平面单色。

## 9. 反模式

不把镀铬反射贴到标题和按钮上。不用彩色霓虹、发光边框、磨砂卡片墙或假参数。不要让悬浮物遮住文字，禁止无限自转。
