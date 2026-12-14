import { cssVars, parseDesign } from './tokens'
import { ultraTheme } from './ultra'

/** 站点、命令行、构建产物共用解析与导出逻辑。字体只提取静态依赖，不执行模块。 */
export function readStyle(slug: string, raw: string, fonts = '') {
  const meta = parseDesign(raw)
  const imports = Array.from(fonts.matchAll(/^\s*import\s+['"](@fontsource(?:-variable)?\/[\w./-]+)['"]/gm), ([, path]) => path)
  return { slug, raw, meta, vars: cssVars(meta), imports }
}

export const files = {
  agent: 'agent.md',
  brief: 'brief.md',
  ultra: 'ultra.json',
  css: 'tokens.css',
  json: 'tokens.json',
  full: 'DESIGN.md',
}
export type Format = keyof typeof files

export function sections(raw: string) {
  return raw.split(/(?=^##\s)/m).slice(1).map((part) => part.trim())
}

function fenced(language: string, source: string) {
  return ['```' + language, source, '```'].join('\n')
}

export function deliver({ slug, raw, meta, vars, imports }: ReturnType<typeof readStyle>, format: Format) {
  if (format === 'full') return raw
  if (format === 'json') return JSON.stringify(meta, null, 2)
  if (format === 'ultra') return JSON.stringify(ultraTheme(meta, imports), null, 2)

  const declarations = Object.entries(vars).map(([key, value]) => `  ${key}: ${value};`)
  const css = [':root {', `  color-scheme: ${meta.theme};`, ...declarations, '}'].join('\n')
  if (format === 'css') return css

  const guide = [
    `# ${meta.name} · ${meta.en} (${slug})\n\n${meta.summary}`,
    '将此风格应用到用户指定的界面。沿用目标项目的框架、组件和业务内容，示例题材仅供参考。',
    '把变量放入主题作用域。主按钮配对使用 primary 和 on-primary，其他 on-* 同理。字阶按 font、size、weight、line 和 tracking 成组使用。保留键盘焦点，支持减少动效。在 375、768、1440px 验证排版与对比度，交互目标至少 44px。',
    // 只提取版式、图像与反模式，不再维护第二套规则。
    ...sections(raw).filter((part) => /^##\s+[589]\b/.test(part)),
  ]
  if (imports.length) {
    const packages = new Set(imports.map((path) => path.split('/').slice(0, 2).join('/')))
    guide.push('## 自托管字体', `安装 ${[...packages].join(' ')}，在入口引入`, fenced('js', imports.map((path) => `import '${path}'`).join('\n')))
  }
  if (format === 'brief') {
    guide.push(`引用同目录的 [tokens.css](./tokens.css)。在源码仓库中可用 \`bun run design ${slug} css\` 导出。需要完整规则时查阅 [DESIGN.md](./DESIGN.md)。`)
  } else {
    guide.push('## CSS 变量', fenced('css', css))
  }
  return guide.join('\n\n')
}
