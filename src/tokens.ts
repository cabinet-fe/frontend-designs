import { parse } from 'yaml'

/** 字阶条目：font 指向 font 组里的键 */
export interface TypeToken {
  font: string
  size: string
  weight: number | string
  line: string
  tracking?: number | string
}

export type ThemeMode = 'light' | 'dark'

export interface DesignTokens {
  name: string
  en: string
  summary: string
  /** 主题色系：深色系 / 浅色系 */
  theme: ThemeMode
  /** 风格选择器里的展示顺序；不写则排在末尾 */
  order?: number
  /** 品味刻度，0–10 */
  dial: { density: number; variance: number; motion: number }
  color: Record<string, string>
  font: Record<string, string>
  type: Record<string, TypeToken>
  space: Record<string, string>
  radius: Record<string, string>
  border: Record<string, string>
  control: Record<string, string>
  motion: Record<string, string>
  /** 可选组：阴影、毛玻璃、纹理等 */
  shadow?: Record<string, string>
  effect?: Record<string, string>
}

/** 每套风格必须提供的 token；scripts/check.ts 据此校验 */
export const REQUIRED = {
  color: [
    'bg', 'surface', 'surface-muted', 'surface-strong',
    'text', 'text-muted', 'text-faint', 'border',
    'primary', 'on-primary', 'primary-soft', 'on-primary-soft',
    'accent-soft', 'on-accent-soft',
    'success', 'danger', 'danger-soft', 'on-danger-soft',
    'inverse', 'on-inverse',
  ],
  font: ['display', 'body', 'label'],
  type: ['display', 'h1', 'h2', 'h3', 'lede', 'body', 'caption', 'label'],
  space: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
  radius: ['sm', 'md', 'lg', 'field', 'control', 'card'],
  border: ['width'],
  control: ['height', 'height-sm', 'padding-x', 'press', 'focus-width', 'focus-offset'],
  motion: ['fast', 'base', 'slow', 'ease'],
} as const

export type TokenGroup = keyof typeof REQUIRED

const FRONT_MATTER = /^---\n([\s\S]*?)\n---(?:\n|$)/

/** front matter 里描述风格本身的键，不参与拍平成 CSS 变量 */
const META_KEYS = ['name', 'en', 'summary', 'theme', 'order']

/** 解析 DESIGN.md：front matter 是结构化 token */
export function parseDesign(raw: string): DesignTokens {
  const match = FRONT_MATTER.exec(raw)
  if (!match) throw new Error('DESIGN.md 缺少 front matter')
  return parse(match[1]) as DesignTokens
}

/**
 * 把 front matter 拍平成 CSS 变量：type.h1.size → --type-h1-size。
 * 字阶的 font 写的是 font 组里的键，解析为对 --font-* 的引用。
 */
export function cssVars(meta: DesignTokens): Record<string, string> {
  const vars: Record<string, string> = {}
  const walk = (value: unknown, path: string[]) => {
    if (value !== null && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) walk(child, [...path, key])
    } else {
      const isFontRole = path[0] === 'type' && path[2] === 'font'
      vars[`--${path.join('-')}`] = isFontRole ? `var(--font-${value})` : String(value)
    }
  }
  for (const [group, tokens] of Object.entries(meta)) {
    if (META_KEYS.includes(group)) continue
    walk(tokens, [group])
  }
  return vars
}

/** 解析 #rgb / #rrggbb；其余格式（半透明、渐变等）返回 null */
/**
 * 解析 #rgb / #rrggbb 与 rgb() / rgba()（透明度按 1 算，只用来估读不读得清）；
 * 其余格式（渐变、颜色关键字、百分比写法等）返回 null。
 */
function rgb(color: string): [number, number, number] | null {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim())
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map((char) => char + char).join('') : hex[1]
    return [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16) / 255) as [number, number, number]
  }
  const fn = /^rgba?\(([^)]+)\)$/i.exec(color.trim())
  if (!fn) return null
  const channels = fn[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => Number(part) / 255)
  if (channels.length < 3 || channels.some((value) => !Number.isFinite(value))) return null
  return channels.map((value) => Math.min(1, Math.max(0, value))) as [number, number, number]
}

/** 计算相对亮度（0–1）；无法解析时返回 null */
export function relativeLuminance(color: string): number | null {
  const channels = rgb(color)
  if (!channels) return null
  return channels
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4))
    .reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0)
}

/** WCAG 对比度；任一颜色无法解析时返回 null */
export function contrast(foreground: string, background: string): number | null {
  const lumFront = relativeLuminance(foreground)
  const lumBack = relativeLuminance(background)
  if (lumFront === null || lumBack === null) return null
  const [high, low] = [lumFront, lumBack].sort((a, b) => b - a)
  return (high + 0.05) / (low + 0.05)
}
