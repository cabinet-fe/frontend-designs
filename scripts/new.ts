/**
 * 新建一套风格：生成一套能直接通过 bun run check 的骨架，之后只改内容。
 * 用法：bun run new <slug> [--name 中文名] [--en English Name] [--summary 一句话定位] [--theme light|dark]
 */
import { readdirSync } from 'node:fs'
import { parseDesign } from '../src/tokens'

const args = process.argv.slice(2)
const slug = args[0]
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    '用法：bun run new <slug> [--name 中文名] [--en English Name] [--summary 一句话定位] [--theme light|dark]\nslug 用小写字母、数字和连字符',
  )
  process.exit(1)
}

const option = (name: string, fallback: string) => {
  const index = args.indexOf(`--${name}`)
  return index === -1 ? fallback : (args[index + 1] ?? fallback)
}

const name = option('name', slug)
const en = option('en', slug)
const summary = option('summary', '一句话说清这套风格的气质。')
const theme = option('theme', 'light')
if (theme !== 'light' && theme !== 'dark') {
  console.error('--theme 必须为 light 或 dark')
  process.exit(1)
}

if (readdirSync('styles').includes(slug)) {
  console.error(`styles/${slug} 已存在`)
  process.exit(1)
}

/** 排在现有风格之后 */
const orders = await Promise.all(
  readdirSync('styles').map(async (dir) => {
    const doc = Bun.file(`styles/${dir}/DESIGN.md`)
    return (await doc.exists()) ? (parseDesign(await doc.text()).order ?? 0) : 0
  }),
)
const order = Math.max(0, ...orders) + 1

const darkColors = `color:
  bg: '#121316'
  surface: '#1A1C21'
  surface-muted: '#22252C'
  surface-strong: '#2C3039'
  border: '#3B404C'
  text: '#F2F3F5'
  text-muted: '#A3A9B5'
  text-faint: '#6B7280'
  primary: '#5C8DF6'
  on-primary: '#0B1222'
  primary-hover: '#76A0FA'
  primary-soft: '#1B2845'
  on-primary-soft: '#BFD4FF'
  accent-soft: '#2B2415'
  on-accent-soft: '#F0D497'
  success: '#4EA874'
  danger: '#E35B52'
  danger-soft: '#3A1715'
  on-danger-soft: '#F7B7B2'
  inverse: '#F2F3F5'
  on-inverse: '#121316'`

const lightColors = `color:
  bg: '#FAFAF8'
  surface: '#FFFFFF'
  surface-muted: '#F1F0EC'
  surface-strong: '#E4E2DC'
  border: '#D9D6CE'
  text: '#1B1A17'
  text-muted: '#5B574E'
  text-faint: '#9A968C'
  primary: '#2B59C3'
  on-primary: '#FFFFFF'
  primary-hover: '#23489C'
  primary-soft: '#E3EAFB'
  on-primary-soft: '#1B3A8A'
  accent-soft: '#FBEED2'
  on-accent-soft: '#6A4A05'
  success: '#2F7A4D'
  danger: '#B02A20'
  danger-soft: '#FBE5E2'
  on-danger-soft: '#7A1B13'
  inverse: '#1B1A17'
  on-inverse: '#FAFAF8'`

const design = `---
name: ${name}
en: ${en}
summary: ${summary}
theme: ${theme}
order: ${order}
dial:
  density: 5
  variance: 5
  motion: 5
${theme === 'dark' ? darkColors : lightColors}
font:
  display: system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif
  body: system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif
  label: system-ui, 'PingFang SC', 'Microsoft YaHei', sans-serif
type:
  display: { font: display, size: 48px, weight: 600, line: 56px }
  h1: { font: display, size: 34px, weight: 600, line: 42px }
  h2: { font: display, size: 24px, weight: 600, line: 32px }
  h3: { font: display, size: 19px, weight: 600, line: 28px }
  lede: { font: body, size: 18px, weight: 400, line: 30px }
  body: { font: body, size: 16px, weight: 400, line: 26px }
  caption: { font: body, size: 14px, weight: 400, line: 22px }
  label: { font: label, size: 14px, weight: 600, line: 20px }
space:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
radius:
  sm: 6px
  md: 10px
  lg: 16px
  field: 8px
  control: 8px
  card: 12px
border:
  width: 1px
control:
  height: 44px
  height-sm: 36px
  padding-x: 20px
  press: scale(0.98)
  focus-width: 2px
  focus-offset: 2px
motion:
  fast: 140ms
  base: 220ms
  slow: 360ms
  ease: cubic-bezier(0.2, 0, 0, 1)
---

# ${name} · ${en}

> 用法：上面的 front matter 是这套风格的全部 token，按「组-键」对应 CSS 变量（\`color.primary\` → \`--color-primary\`）。下面的文字说明每个 token 为什么存在、该怎么用。交给代理实现界面时，token 和规则一起给。

## 1. 氛围与气质

写清这套风格像什么、不是什么。列三到五个关键词，再用刻度说明密度、变化、动效各自取几分、为什么。

## 2. 色彩

按用途分组说明每个颜色：名字、色值、什么时候用、什么时候不用。写清哪些颜色永远不能当交互色，哪些颜色不承载文字。

## 3. 字体排印

三个字族各自负责什么，字阶怎么拉开层级，数字怎么处理。列出禁用的字体。

## 4. 组件规范

按钮、卡片、输入框、标签、导航、加载、空状态、错误状态、Toast、分割线、进度各长什么样，悬停、按下、焦点分别是什么反应。

## 5. Hero 与版式

Hero 的固定站位、标题写几句、行动号召放几个。版心宽度、纵向节奏、网格怎么分。

## 6. 响应式

在 375 / 768 / 1440 三个宽度下分别怎么塌。触控目标最小多少，导航怎么收起。

## 7. 动效

手感是什么（缓动与时长），有哪些常驻微循环，悬停与入场怎么做，性能与 \`prefers-reduced-motion\` 怎么处理。

## 8. 插画与图像

插画风格、题材、装框方式；图标描边粗细与颜色；SVG 里允许写死哪些色值。

## 9. 反模式

列一份「不要这样做」的清单：颜色、字体、形状、版式、文案、动效各有哪些禁区。
`

const example = `import './example.css'
import { Button, Card, Chip, Field, FullscreenExit } from '../../src/ui'

const LINKS = [
  { href: '#features', label: '功能' },
  { href: '#cta', label: '联系' },
]

export default function Example() {
  return (
    <article data-surface data-style="${slug}">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#">
            品牌名
          </a>
          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <Button href="#cta" small>
            主操作
          </Button>
          <FullscreenExit />
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <p className="eyebrow">一句话眉标</p>
          <h1>用一句话说清这是什么。</h1>
          <p className="t-lede">导语：再补一句它替谁省了什么事。</p>
          <Button href="#cta">主操作</Button>
        </section>

        <section className="features wrap" id="features">
          <h2>三个理由。</h2>
          <div className="features-grid">
            {['第一条', '第二条', '第三条'].map((title) => (
              <Card key={title} className="feature">
                <h3>{title}</h3>
                <p className="t-caption">这里写一句具体的说明，不用套话。</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="cta wrap" id="cta">
          <div className="cta-card">
            <h2>最后一句。</h2>
            <p>想要的人留下称呼。</p>
            <form className="cta-form" onSubmit={(event) => event.preventDefault()}>
              <Field label="称呼" placeholder="怎么称呼你" />
              <Button type="submit">提交</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© 2026 品牌名</span>
        <Chip>占位标签</Chip>
      </footer>
    </article>
  )
}
`

const css = `/*
 * ${name} · 成品示例
 * 只写这个页面专属的版式与插画；按钮、标签、卡片、输入框等基础组件在 src/ui 里。
 * 规则嵌套在 [data-style='${slug}'] 下，与其它风格隔离；
 * 颜色、字体、间距、动效全部取自 DESIGN.md 派生的 CSS 变量。
 */
[data-style='${slug}'] {
  --gutter: clamp(20px, 4vw, 64px);

  & .wrap {
    width: min(100% - 2 * var(--gutter), 1120px);
    margin-inline: auto;
  }

  & .eyebrow {
    color: var(--color-text-muted);
    font: var(--type-label-weight) var(--type-label-size) / 1.4 var(--type-label-font);
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  /* 导航 */
  & .nav-wrap {
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--color-bg);
    border-bottom: var(--border-width) solid var(--color-border);
  }

  & .nav {
    display: flex;
    align-items: center;
    gap: var(--space-xl);
    height: 72px;
  }

  & .brand {
    font: var(--type-h3-weight) 22px / 1 var(--type-display-font);
  }

  & .nav-links {
    display: flex;
    gap: var(--space-lg);
    margin-inline: auto;
    font: var(--type-label-weight) var(--type-label-size) / 1 var(--type-label-font);
  }

  & .nav-links a {
    color: var(--color-text-muted);
  }

  /* Hero */
  & .hero {
    display: grid;
    gap: var(--space-lg);
    justify-items: start;
    padding-block: var(--space-2xl);
  }

  & .hero h1 {
    max-width: 16em;
  }

  & .hero .t-lede {
    max-width: 34em;
    color: var(--color-text-muted);
  }

  /* 功能 */
  & .features {
    display: grid;
    gap: var(--space-xl);
    padding-block: var(--space-2xl);
  }

  & .features-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-lg);
  }

  & .feature {
    display: grid;
    gap: var(--space-sm);
    padding: var(--space-lg);
  }

  /* 行动区 */
  & .cta {
    padding-block: var(--space-2xl);
  }

  & .cta-card {
    display: grid;
    gap: var(--space-lg);
    padding: var(--space-xl);
    background: var(--color-primary-soft);
    border-radius: var(--radius-card);
  }

  & .cta-form {
    display: grid;
    gap: var(--space-md);
    max-width: 420px;
  }

  /* 页脚 */
  & .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding-block: var(--space-xl);
    border-top: var(--border-width) solid var(--color-border);
    color: var(--color-text-muted);
  }

  @media (max-width: 767px) {
    & .nav-links {
      display: none;
    }

    & .features-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
`

await Bun.write(`styles/${slug}/DESIGN.md`, design)
await Bun.write(`styles/${slug}/example.tsx`, example)
await Bun.write(`styles/${slug}/example.css`, css)

console.log(`✓ 已生成 styles/${slug}/（order: ${order}）`)
console.log(
  [
    '接下来：',
    `1. 改 styles/${slug}/DESIGN.md 的 token 与规则`,
    `2. 要字体时：bun add @fontsource-variable/xxx，再新建 styles/${slug}/fonts.ts import 它（可选文件）`,
    `3. 改 styles/${slug}/example.tsx 与 example.css 搭成品示例`,
    '4. bun run check',
  ].join('\n'),
)
