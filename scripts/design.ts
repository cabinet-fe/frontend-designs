import { readdirSync } from 'node:fs'
import { deliver, files, readStyle, type Format } from '../src/delivery'

const [target, format = 'agent', ...extra] = process.argv.slice(2)
const slugs = readdirSync('styles', { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
const build = target === '--build'
if (extra.length || !Object.hasOwn(files, format) || (target && !build && !slugs.includes(target))) {
  console.error(`用法：bun run design [<slug> [${Object.keys(files).join('|')}]]`)
  process.exit(1)
}

async function load(slug: string) {
  const fonts = Bun.file(`styles/${slug}/fonts.ts`)
  const raw = await Bun.file(`styles/${slug}/DESIGN.md`).text()
  return readStyle(slug, raw, (await fonts.exists()) ? await fonts.text() : '')
}

if (target && !build) {
  process.stdout.write(deliver(await load(target), format as Format))
} else {
  const list = await Promise.all(slugs.map(async (slug) => {
    const style = await load(slug)
    if (build) {
      for (const key of Object.keys(files) as Format[]) {
        await Bun.write(`dist/designs/${slug}/${files[key]}`, deliver(style, key))
      }
    }
    const { name, en, theme, summary, order } = style.meta
    return { slug, name, en, theme, summary, order }
  }))
  list.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.slug.localeCompare(b.slug))
  if (build) {
    await Bun.write('dist/designs/index.json', JSON.stringify(list, null, 2))
    console.log(`✓ ${list.length} 套风格已导出至 dist/designs/`)
  } else {
    for (const { slug, name, theme, summary } of list) console.log([slug, name, theme, summary].join('\t'))
  }
}
