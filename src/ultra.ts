import { contrast, type DesignTokens } from './tokens'

/**
 * @veltra/styles/theme 的局部覆盖。主题基座负责控件密度、字号档位、断点、
 * 侧栏、玻璃材质与派生色。插画、首屏字阶和运行时 CSS 变量不进入 Theme。
 */
export function ultraTheme(meta: DesignTokens, imports: string[]) {
  const { color, font, type, radius, border, shadow, motion } = meta
  const px = (value: string) => /^\d+(?:\.\d+)?px$/.test(value) ? Number(value.slice(0, -2)) : undefined
  // 本仓库的颜色变量在 Ultra UI 中不存在，阴影必须自包含。
  const resolve = (value?: string) => value?.replace(/var\(--color-([\w-]+)\)/g, (_, name) => color[name])
  const button: Record<string, string | number | undefined> = {
    radius: px(radius.control),
    'primary-hover-bg': color['primary-hover'],
    'primary-hover-border': color['primary-hover'],
  }
  const inheritedColors: string[] = []
  const review: string[] = []
  for (const tone of ['success', 'warning', 'danger', 'info']) {
    const background = color[tone]
    const key = tone + '-text-color'
    if (!background) {
      // 两套基座的 warning、info 均为亮底，沿用其黑色变量以免误用浅色 onPrimary。
      inheritedColors.push(tone)
      button[key] = 'var(--u-bg-color-black)'
      continue
    }
    // UButton 的所有实底色默认共享 onPrimary，只有不够清晰时才增加组件级变量。
    const candidates = [color['on-primary'], color.text, color.bg, color.inverse, color['on-inverse']]
    const foreground = candidates.find((ink) => (contrast(ink, background) ?? 0) >= 4.5)
    if (foreground) {
      if (foreground !== color['on-primary']) button[key] = foreground
    } else if ((contrast('#fff', background) ?? 0) >= 4.5) {
      button[key] = 'var(--u-text-color-white)'
    } else if ((contrast('#000', background) ?? 0) >= 4.5) {
      button[key] = 'var(--u-bg-color-black)'
    } else {
      review.push('button.' + key)
    }
  }
  return {
    series: meta.theme,
    fontImports: imports,
    inheritedColors,
    review,
    overrides: {
      color: {
        primary: color.primary, onPrimary: color['on-primary'],
        success: color.success, warning: color.warning, danger: color.danger, info: color.info,
        default: color['surface-muted'], disabled: color['surface-strong'],
      },
      bg: {
        color: {
          bottom: color.bg, middle: color['surface-muted'], top: color.surface,
          hover: color['surface-muted'], selected: color['surface-strong'],
        },
      },
      'text-color': {
        title: color.text, main: color.text, second: color['text-muted'],
        assist: color['text-faint'], placeholder: color['text-faint'], disabled: color['text-faint'],
      },
      border: { color: color.border, mutedColor: color.border, width: px(border.width) },
      radius: { small: px(radius.sm), default: px(radius.field), large: px(radius.lg) },
      button,
      card: { radius: px(radius.card) },
      'font-family': font.body,
      'font-family-display': font.display,
      'font-family-label': font.label,
      'font-weight-title': Number(type.h3.weight),
      'font-weight-body': Number(type.body.weight),
      shadow: { sm: resolve(shadow?.card), lg: resolve(shadow?.float), emboss: resolve(shadow?.control) },
      transition: { fast: motion.fast, normal: motion.base, slow: motion.slow, ease: motion.ease },
    },
  }
}
