import type { ComponentType } from 'react'
import { cssVars, parseDesign, type DesignTokens } from './tokens'

const docs = import.meta.glob<string>('../styles/*/DESIGN.md', { query: '?raw', import: 'default', eager: true })
// 成品示例自己 import 专属的 example.css，这里只收组件
const examples = import.meta.glob<ComponentType>('../styles/*/example.tsx', { import: 'default', eager: true })
// 字体包：styles/<slug>/fonts.ts 是可选文件，写了就在这里自动载入，示例不用自己 import
const fontPacks = import.meta.glob('../styles/*/fonts.ts', { eager: true })
void fontPacks

export interface Style {
  slug: string
  meta: DesignTokens
  raw: string
  /** 由 DESIGN.md 的 front matter 拍平而来，挂在整页根节点上 */
  vars: Record<string, string>
  /** 成品示例，根元素带 data-surface 与 data-style="<slug>" */
  Example: ComponentType
}

/** 新增风格只要建目录：顺序写 DESIGN.md 的 order，没写的按 slug 排在末尾 */
export const styles: Style[] = Object.entries(docs)
  .map(([path, raw]) => {
    const slug = path.split('/').at(-2)!
    const meta = parseDesign(raw)
    return {
      slug,
      meta,
      raw,
      vars: cssVars(meta),
      Example: examples[`../styles/${slug}/example.tsx`],
    }
  })
  .sort((a, b) => (a.meta.order ?? Infinity) - (b.meta.order ?? Infinity) || a.slug.localeCompare(b.slug))
