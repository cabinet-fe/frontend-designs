import { expect, test } from 'bun:test'
import { deliver, readStyle } from '../src/delivery'
import { contrast } from '../src/tokens'
import { ultraTheme } from '../src/ultra'

const raw = await Bun.file('styles/nacre-night/DESIGN.md').text()
const fonts = await Bun.file('styles/nacre-night/fonts.ts').text()
const style = readStyle('nacre-night', raw, fonts)

test('交付稿保留原文、字体入口和字族引用，短版只引用 CSS', () => {
  expect(deliver(style, 'full')).toBe(raw)
  expect(JSON.parse(deliver(style, 'json'))).toEqual(style.meta)
  const css = deliver(style, 'css')
  expect(css).toContain('--type-h1-font: var(--font-display)')
  expect(css).toContain('--color-shell-iris:')
  expect(deliver(style, 'agent')).toContain(css)
  const brief = deliver(style, 'brief')
  expect(brief).toContain('./tokens.css')
  expect(brief).not.toContain(':root')
  expect(brief).toContain("import '@fontsource-variable/cinzel'")
  expect(brief.match(/^## \d/gm)).toEqual(['## 5', '## 8', '## 9'])
  expect(deliver(readStyle('no-fonts', raw), 'agent')).not.toContain('## 自托管字体')
})

test('Ultra UI 只接收语义覆盖，基座保留控件尺寸，阴影可独立使用', () => {
  const spec = JSON.parse(deliver(style, 'ultra'))
  expect(spec.series).toBe('dark')
  expect(spec.overrides.color.onPrimary).toBe(style.meta.color['on-primary'])
  expect(spec.overrides.shadow.sm).toContain(style.meta.color.surface)
  expect(spec.overrides.transition.normal).toBe(style.meta.motion.base)
  expect(spec.overrides).not.toHaveProperty('form-component-height')
  expect(spec.overrides).not.toHaveProperty('breakpoint')
  expect(spec.overrides).not.toHaveProperty('dial')
  expect(spec.review).toEqual([])
})

test('缺少状态色时保留基座，显式状态色按实底独立选择前景', () => {
  const { warning, info, ...rest } = style.meta.color
  const meta = { ...style.meta, color: { ...rest, success: style.meta.color.bg } }
  const spec = ultraTheme(meta, [])
  expect(spec.inheritedColors).toEqual(['warning', 'info'])
  expect(spec.overrides.button['success-text-color']).toBe(style.meta.color.text)
  expect(spec.overrides.button['warning-text-color']).toBe('var(--u-bg-color-black)')
  expect(style.meta.color).toMatchObject({ warning, info })
})

test('所有风格的主题覆盖不泄漏源变量，五种已声明的实底按钮可读', async () => {
  for (const path of new Bun.Glob('styles/*/DESIGN.md').scanSync('.')) {
    const { meta } = readStyle(path.split('/')[1], await Bun.file(path).text())
    const { overrides, review } = ultraTheme(meta, [])
    expect(review).toEqual([])
    expect(JSON.stringify(overrides)).not.toMatch(/var\(--(?!u-)|undefined|:null/)
    for (const tone of ['primary', 'success', 'warning', 'info', 'danger']) {
      if (!meta.color[tone]) continue
      const ink = String(overrides.button[tone + '-text-color'] ?? overrides.color.onPrimary)
        .replace('var(--u-bg-color-black)', '#000')
        .replace('var(--u-text-color-white)', '#fff')
      expect(contrast(ink, meta.color[tone])).toBeGreaterThanOrEqual(4.5)
    }
  }
})
