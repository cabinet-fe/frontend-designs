---
name: "北欧针织"
en: "Nordic Knit"
summary: "燕麦白羊毛和蔓越莓红织成连绵提花，粗圆衬线、锁边细节和软垫按钮带来冬日手感。"
theme: light
order: 29
dial: { density: 5, variance: 6, motion: 2 }
color:
  bg: '#F6EEE1'
  surface: '#FFFAF0'
  surface-muted: '#F0E5D4'
  surface-strong: '#E6D5BF'
  border: '#CFB79F'
  text: '#462721'
  text-muted: '#735246'
  text-faint: '#936F5E'
  primary: '#983339'
  primary-hover: '#80252D'
  on-primary: '#FFF7E8'
  primary-soft: '#EED8CD'
  on-primary-soft: '#74262D'
  accent-soft: '#ECD4AE'
  on-accent-soft: '#5C3D24'
  success: '#285B46'
  warning: '#8B500D'
  info: '#365775'
  danger: '#942331'
  danger-soft: '#F5D9D6'
  on-danger-soft: '#771D25'
  inverse: '#492B26'
  on-inverse: '#FFF7E9'
  oat: '#FAE7C8'
  pine: '#225E4D'
  indigo: '#334D7C'
font:
  display: "'Fraunces Variable', 'Noto Serif SC Variable', serif"
  body: "'Noto Sans SC Variable', 'PingFang SC', sans-serif"
  label: "'Fraunces Variable', 'Noto Sans SC Variable', sans-serif"
type:
  display: { font: display, size: 50px, weight: 800, line: 1.26, tracking: -0.02em }
  h1: { font: display, size: 38px, weight: 750, line: 1.38 }
  h2: { font: display, size: 30px, weight: 750, line: 1.42 }
  h3: { font: display, size: 22px, weight: 700, line: 1.5 }
  lede: { font: body, size: 17px, weight: 400, line: 1.8 }
  body: { font: body, size: 16px, weight: 400, line: 1.75 }
  caption: { font: body, size: 14px, weight: 430, line: 1.55 }
  label: { font: label, size: 15px, weight: 630, line: 1.5, tracking: 0.035em }
space: { xs: 5px, sm: 10px, md: 16px, lg: 24px, xl: 36px, 2xl: 52px }
radius: { sm: 5px, md: 12px, lg: 22px, field: 10px, control: 14px, card: 18px }
border: { width: 2px }
control:
  height: 48px
  height-sm: 44px
  padding-x: 22px
  press: translateY(2px)
  focus-width: 2px
  focus-offset: 4px
shadow:
  card: '0 4px 0 var(--color-surface-strong), 0 10px 26px rgb(70 39 33 / 7%)'
  control: 'inset 0 -3px 0 rgb(69 28 18 / 16%), 0 2px 0 rgb(69 28 18 / 10%)'
  control-active: 'inset 0 2px 3px rgb(69 28 18 / 16%)'
  float: '0 8px 24px rgb(72 40 30 / 16%)'
motion: { fast: 120ms, base: 210ms, slow: 360ms, ease: 'cubic-bezier(.26,.64,.31,1)' }
effect: { grain: 0.065 }
---

# 北欧针织 · Nordic Knit

## 1. 氛围与气质

像把一条手织围巾铺在桌上。中等密度让图案与说明交替出现，变化来自针法和横向色带。交互保持安静。

## 2. 色彩

燕麦纸色 bg 配深可可 text。蔓越莓 primary 用于主按钮和当前项，搭配 on-primary。浅麦糖 accent-soft 承载小提示，surface-strong 表示厚度。织物底线用 oat，主线可选 primary、pine 或 indigo，每块只选一种。换毛线不改变错误和成功的语义。

## 3. 字体排印

Fraunces 粗斜体只给英文商标。中文标题用粗宋体，正文和小字用思源黑体。标签略加字距。计数随标签排。大面积说明避免花体和过细字重。

## 4. 组件规范

按钮有厚底和短圆角，悬停压深底色，按下时下沉。输入框双像素边框，外圈指示焦点。卡片保留一层硬底，分区用虚线锁边。标签和导航用文字加短线，进度用圆头实线。加载预留织片尺寸，空态引导选线。错误紧邻控件，成功反馈用短句。

## 5. Hero 与版式

将连续织物横贯整个首屏，两侧让花型自然裁切，上下保留完整的锁边。上方放宽松字标，下方左排标题与配色名称，右排可触摸的线团。正文版心上限 1180px，以虚线分隔花型与图解。

## 6. 响应式

1440px 展开连续花带，768px 从两侧等量裁去重复单元，保持针脚大小。375px 先放织样再放标题、色选和图解。线团热区至少 44px。

## 7. 动效

换色立即重织，不闪烁。按键只在 fast 内下沉，当前项保持轮廓和文字双重提示。减少动效时移除位移。

## 8. 插画与图像

每针由左右斜向的两股线构成 V 字，靠线股两侧的暗边和稀疏亮纤维体现厚度。雪花、松树或菱格按整数针循环。图解与实物共用同一份花型。背景只留极轻纸纹。

## 9. 反模式

不要把纹理盖在文字上，不用塑料高光、冷灰阴影和胶囊堆叠。不要拉伸单针来填满横幅，也不要在同一织片上混用三种主线。
