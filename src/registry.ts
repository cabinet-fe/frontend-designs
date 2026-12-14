import { lazy, type ComponentType } from 'react'
import { readStyle } from './delivery'

const docs = import.meta.glob<string>('../styles/*/DESIGN.md', { query: '?raw', import: 'default', eager: true })
// 切换时才加载对应示例和字体样式，目录与复制功能无需等待它们。
const examples = import.meta.glob<{ default: ComponentType }>('../styles/*/example.tsx')
const fontPacks = import.meta.glob('../styles/*/fonts.ts')
const fonts = import.meta.glob<string>('../styles/*/fonts.ts', { query: '?raw', import: 'default', eager: true })

export interface Style extends ReturnType<typeof readStyle> {
  /** 成品示例，根元素带 data-surface 与 data-style="<slug>" */
  Example: ComponentType
}

/** 新增风格只要建目录：顺序写 DESIGN.md 的 order，没写的按 slug 排在末尾 */
export const styles: Style[] = Object.entries(docs)
  .map(([path, raw]) => {
    const slug = path.split('/').at(-2)!
    const fontPath = `../styles/${slug}/fonts.ts`
    return {
      ...readStyle(slug, raw, fonts[fontPath]),
      Example: lazy(async () => {
        const [example] = await Promise.all([examples[`../styles/${slug}/example.tsx`](), fontPacks[fontPath]?.()])
        return example
      }),
    }
  })
  .sort((a, b) => (a.meta.order ?? Infinity) - (b.meta.order ?? Infinity) || a.slug.localeCompare(b.slug))
