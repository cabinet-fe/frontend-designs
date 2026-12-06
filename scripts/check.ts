/**
 * 校验每套风格：文件齐全、必需 token 齐全、关键对比度达标。
 * 用法：bun run check
 */
import { readdirSync } from 'node:fs'
import { REQUIRED, contrast, parseDesign, type DesignTokens, type TokenGroup } from '../src/tokens'

/** 必须达到 WCAG AA（4.5:1）的前景 / 背景配对：正文与主色对画布，on-* 对各自的底色 */
const CONTRAST_PAIRS: [foreground: string, background: string][] = [
  ['text', 'bg'],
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

for (const slug of readdirSync('styles')) {
  const doc = Bun.file(`styles/${slug}/DESIGN.md`)
  if (!(await doc.exists())) {
    failures.push(`${slug}: 缺少 DESIGN.md`)
    continue
  }

  let meta: DesignTokens
  try {
    meta = parseDesign(await doc.text())
  } catch (error) {
    failures.push(`${slug}: DESIGN.md 无法解析，${error instanceof Error ? error.message : error}`)
    continue
  }

  for (const file of ['example.tsx', 'example.css']) {
    if (!(await Bun.file(`styles/${slug}/${file}`).exists())) failures.push(`${slug}: 缺少 ${file}`)
  }

  /* 成品示例的根元素必须带 data-surface 与自己的 data-style，否则样式会串到别的风格或漏进样板 */
  const example = await Bun.file(`styles/${slug}/example.tsx`).text()
  if (!example.includes('data-surface')) failures.push(`${slug}: example.tsx 的根元素缺少 data-surface`)
  if (!example.includes(`data-style="${slug}"`)) failures.push(`${slug}: example.tsx 的根元素缺少 data-style="${slug}"`)

  if (meta.order !== undefined && !Number.isInteger(meta.order)) failures.push(`${slug}: order 必须是整数`)

  for (const [group, keys] of Object.entries(REQUIRED) as [TokenGroup, readonly string[]][]) {
    const tokens = meta[group] as Record<string, unknown> | undefined
    for (const key of keys) {
      const token = tokens?.[key]
      if (token === undefined) {
        failures.push(`${slug}: 缺少 token ${group}.${key}`)
        continue
      }
      if (group !== 'type') continue
      const entry = token as Record<string, unknown>
      for (const prop of ['font', 'size', 'weight', 'line']) {
        if (entry[prop] === undefined) failures.push(`${slug}: type.${key} 缺少 ${prop}`)
      }
      if (typeof entry.font === 'string' && !meta.font[entry.font]) {
        failures.push(`${slug}: type.${key}.font 指向不存在的 font.${entry.font}`)
      }
    }
  }

  for (const [foreground, background] of CONTRAST_PAIRS) {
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
console.log(`✓ ${readdirSync('styles').length} 套风格通过校验`)
