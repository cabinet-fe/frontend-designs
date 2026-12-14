/**
 * 校验每套风格：文件齐全、必需 token 齐全、关键对比度达标。
 * 用法：bun run check [slug ...]
 */
import { readdirSync } from 'node:fs'
import { sections } from '../src/delivery'
import { REQUIRED, contrast, parseDesign, relativeLuminance, type DesignTokens, type TokenGroup } from '../src/tokens'

/** 必须达到 WCAG AA（4.5:1）的前景 / 背景配对：正文与主色对画布，on-* 对各自的底色 */
const CONTRAST_PAIRS: [foreground: string, background: string][] = [
  ['text', 'bg'],
  ['text', 'surface-strong'],
  ['text-muted', 'bg'],
  ['primary', 'bg'],
  ['on-primary', 'primary'],
  ['on-primary-soft', 'primary-soft'],
  ['on-accent-soft', 'accent-soft'],
  ['on-danger-soft', 'danger-soft'],
  ['on-inverse', 'inverse'],
]

const failures: string[] = []
const notes: string[] = []

const requested = process.argv.slice(2)
const slugs = requested.length
  ? [...new Set(requested)]
  : readdirSync('styles', { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
for (const slug of slugs) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    failures.push(`无效的风格名 ${slug}`)
    continue
  }
  const doc = Bun.file(`styles/${slug}/DESIGN.md`)
  if (!(await doc.exists())) {
    failures.push(`${slug}: 缺少 DESIGN.md`)
    continue
  }

  let meta: DesignTokens
  try {
    const raw = await doc.text()
    meta = parseDesign(raw)
    const headings = sections(raw).map((part) => part.match(/^##\s+(\d+)\b/)?.[1])
    if (headings.join(',') !== '1,2,3,4,5,6,7,8,9') failures.push(`${slug}: DESIGN.md 需按顺序包含 1–9 节二级标题`)
  } catch (error) {
    failures.push(`${slug}: DESIGN.md 无法解析，${error instanceof Error ? error.message : error}`)
    continue
  }

  if (!(await Bun.file(`styles/${slug}/example.css`).exists())) failures.push(`${slug}: 缺少 example.css`)

  /* 成品示例的根元素必须带 data-surface 与自己的 data-style，且须融入 FullscreenExit */
  const component = Bun.file(`styles/${slug}/example.tsx`)
  if (!(await component.exists())) {
    failures.push(`${slug}: 缺少 example.tsx`)
    continue
  }
  const example = await component.text()
  if (!example.includes('data-surface')) failures.push(`${slug}: example.tsx 的根元素缺少 data-surface`)
  if (!example.includes(`data-style="${slug}"`)) failures.push(`${slug}: example.tsx 的根元素缺少 data-style="${slug}"`)
  if (!/<FullscreenExit\b/.test(example)) failures.push(`${slug}: example.tsx 缺少 <FullscreenExit /> 退出全屏组件`)

  for (const key of ['density', 'variance', 'motion'] as const) {
    const value = meta.dial?.[key]
    if (!Number.isFinite(value) || value < 0 || value > 10) failures.push(`${slug}: dial.${key} 应在 0 到 10 之间`)
  }

  if (meta.theme !== 'light' && meta.theme !== 'dark') {
    failures.push(`${slug}: 缺少有效的 theme（必须为 light 或 dark）`)
  } else if (typeof meta.color?.bg === 'string') {
    const bgLuminance = relativeLuminance(meta.color.bg)
    if (bgLuminance !== null) {
      if (meta.theme === 'light' && bgLuminance < 0.35) {
        failures.push(`${slug}: theme 为 light，但 color.bg (${meta.color.bg}) 亮度仅 ${bgLuminance.toFixed(3)}（应 >= 0.35）`)
      } else if (meta.theme === 'dark' && bgLuminance > 0.25) {
        failures.push(`${slug}: theme 为 dark，但 color.bg (${meta.color.bg}) 亮度达 ${bgLuminance.toFixed(3)}（应 <= 0.25）`)
      }
    }
  }

  if (meta.order !== undefined && !Number.isInteger(meta.order)) failures.push(`${slug}: order 必须是整数`)

  for (const [group, keys] of Object.entries(REQUIRED) as [TokenGroup, readonly string[]][]) {
    const tokens = meta[group] as Record<string, unknown> | undefined
    for (const key of keys) {
      const token = tokens?.[key]
      if (token == null || token === '') {
        failures.push(`${slug}: 缺少 token ${group}.${key}`)
        continue
      }
      if (group !== 'type') continue
      const entry = token as Record<string, unknown>
      for (const prop of ['font', 'size', 'weight', 'line']) {
        if (entry[prop] === undefined) failures.push(`${slug}: type.${key} 缺少 ${prop}`)
      }
      if (typeof entry.font === 'string' && !meta.font?.[entry.font]) {
        failures.push(`${slug}: type.${key}.font 指向不存在的 font.${entry.font}`)
      }
    }
  }

  for (const [foreground, background] of CONTRAST_PAIRS) {
    if (typeof meta.color?.[foreground] !== 'string' || typeof meta.color?.[background] !== 'string') continue
    const ratio = contrast(meta.color[foreground], meta.color[background])
    if (ratio === null) {
      notes.push(`${slug}: ${foreground} / ${background} 无法解析成颜色，跳过对比度检查`)
    } else if (ratio < 4.5) {
      failures.push(`${slug}: ${foreground} 对 ${background} 的对比度 ${ratio.toFixed(2)}，低于 4.5`)
    }
  }
}

for (const note of notes) console.log(`· ${note}`)
if (failures.length > 0) {
  console.error(failures.map((failure) => `✗ ${failure}`).join('\n'))
  process.exit(1)
}
console.log(`✓ ${slugs.length} 套风格通过校验`)
