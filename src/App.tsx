import {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { styles, type Style } from './registry'
import { deliver, type Format } from './delivery'
import { Board } from './specimen/Board'
import type { ThemeMode } from './tokens'
import { FullscreenProvider } from './ui'

const THEME_LABELS: Record<ThemeMode, string> = {
  light: '浅色系',
  dark: '深色系',
}

const THEME_GROUPS: { mode: ThemeMode; label: string }[] = [
  { mode: 'light', label: '浅色系' },
  { mode: 'dark', label: '深色系' },
]

/** 复制文本到剪贴板：在非安全上下文或权限受限时自动回退到离屏 textarea */
async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // 非 HTTPS / 权限拒绝时继续走降级方案
    }
  }
  if (typeof document === 'undefined' || !document.body) return false
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.cssText = 'position:fixed;top:0;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;'
  document.body.appendChild(textarea)
  try {
    textarea.focus({ preventScroll: true })
    textarea.select()
    textarea.setSelectionRange(0, text.length)
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    document.body.removeChild(textarea)
  }
}

/** 缩略预览按这个宽度排版，再整体缩放进面板；成品示例的桌面版式在 1280 下成立 */
const PREVIEW_WIDTH = 1280
/** 面板很窄时退到平板宽度，否则整页缩到看不清 */
const PREVIEW_WIDTH_NARROW = 768

/** 路由形如 #/<风格>。成品示例里的普通锚点（#xxx）不走路由，交给示例自己处理 */
function parseHash(): string {
  const [, slug = ''] = location.hash.split('/')
  return slug
}

function useSlug(): string {
  const [slug, setSlug] = useState(parseHash)

  useEffect(() => {
    const onHashChange = () => {
      if (!location.hash.startsWith('#/')) return
      setSlug(parseHash())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    addEventListener('hashchange', onHashChange)
    return () => removeEventListener('hashchange', onHashChange)
  }, [])

  return slug
}

export default function App() {
  const slug = useSlug()
  const style = styles.find((item) => item.slug === slug) ?? styles[0]
  const [fullscreen, setFullscreen] = useState(false)
  const closeFullscreen = useCallback(() => setFullscreen(false), [])

  useEffect(() => {
    document.title = `${style.meta.name} · frontend-designs`
  }, [style])

  /* 页面底色与系统 color-scheme 交给根节点 */
  useLayoutEffect(() => {
    document.body.style.background = style.meta.color.bg
    document.documentElement.style.colorScheme = style.meta.theme
  }, [style])

  return (
    <div className="shell-app" data-surface data-theme={style.meta.theme} style={style.vars as CSSProperties}>
      {/* 换风格时整棵重挂，上一套风格演示里点过的状态不会残留 */}
      <main className="shell-main" key={style.slug}>
        <Description style={style} />
        <Block title="风格样板">
          <div className="shell-panel board-frame">
            <Board style={style} />
          </div>
        </Block>
        <Block
          title="成品示例"
          action={
            <button type="button" className="shell-btn" onClick={() => setFullscreen(true)}>
              全屏预览
            </button>
          }
        >
          <div className="shell-panel">
            <Suspense fallback={null}>
              <Preview style={style} />
            </Suspense>
          </div>
        </Block>
      </main>
      {fullscreen && <Fullscreen style={style} onClose={closeFullscreen} />}
      <StylePicker current={style} />
    </div>
  )
}

function Block({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="shell-block">
      <header className="shell-head">
        <h2>{title}</h2>
        {action}
      </header>
      {children}
    </section>
  )
}

const DIALS = [
  ['密度', 'density'],
  ['变化', 'variance'],
  ['动效', 'motion'],
] as const

/** 风格描述：定位、刻度，以及 DESIGN.md 原文 */
function Description({ style }: { style: Style }) {
  const { meta } = style
  return (
    <section className="shell-desc">
      <div className="shell-eyebrow-row">
        <p className="shell-eyebrow t-label">{meta.en}</p>
        <span className="shell-theme-tag t-caption">{THEME_LABELS[meta.theme]}</span>
      </div>
      <h1 className="t-display">{meta.name}</h1>
      <p className="shell-summary t-lede">{meta.summary}</p>
      <dl className="shell-dials">
        {DIALS.map(([label, key]) => (
          <div key={key}>
            <dt className="t-label">{label}</dt>
            <dd>
              <span className="shell-meter">
                <i style={{ width: `${meta.dial[key] * 10}%` }} />
              </span>
              <span className="t-caption">{meta.dial[key]} / 10</span>
            </dd>
          </div>
        ))}
      </dl>
      <DesignDoc style={style} />
    </section>
  )
}

const COPY_LABELS = {
  agent: '复制给 Agent',
  ultra: '复制 Ultra UI',
  css: '复制 CSS',
  json: '复制 JSON',
  full: '复制全文',
} satisfies Record<Exclude<Format, 'brief'>, string>

function DesignDoc({ style }: { style: Style }) {
  const [expanded, setExpanded] = useState(false)
  const [result, setResult] = useState<{ format: Format; ok: boolean }>()
  useEffect(() => {
    if (!result) return
    const timer = window.setTimeout(() => setResult(undefined), 2000)
    return () => window.clearTimeout(timer)
  }, [result])

  async function copy(format: Format) {
    const ok = await copyToClipboard(deliver(style, format))
    setResult({ format, ok })
  }

  return (
    <div className="shell-doc">
      <div className="shell-export">
        <button className="shell-path" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {`styles/${style.slug}/DESIGN.md`}
        </button>
        <div className="shell-actions" role="group" aria-label="复制风格">
          {(Object.keys(COPY_LABELS) as (keyof typeof COPY_LABELS)[]).map((format) => (
            <button key={format} type="button" className="shell-btn" aria-live="polite" onClick={() => copy(format)}>
              {result?.format === format ? (result.ok ? '已复制' : '复制失败') : COPY_LABELS[format]}
            </button>
          ))}
        </div>
      </div>
      {expanded && <pre>{style.raw}</pre>}
    </div>
  )
}

/**
 * 风格选择器：固定在页面底部中央的浮层，不占布局空间，样式取当前风格的 token，
 * 所以它看起来就是风格内容页自己的一部分。全屏预览里也在，换风格不用先退出。
 */
function StylePicker({ current }: { current: Style }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const active = useRef<HTMLAnchorElement>(null)

  /* 换风格后收起面板 */
  useEffect(() => setOpen(false), [current])

  useEffect(() => {
    if (!open) return
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', onEscape)
    }
  }, [open])

  /* 面板打开时把当前风格滚进视野 */
  useEffect(() => {
    if (open) active.current?.scrollIntoView({ block: 'nearest' })
  }, [open])

  return createPortal(
    <div ref={root} className="shell-picker" data-surface data-theme={current.meta.theme} style={current.vars as CSSProperties}>
      {open && (
        <nav className="shell-picker-panel" aria-label="风格">
          {THEME_GROUPS.map(({ mode, label }) => {
            const items = styles.filter((item) => item.meta.theme === mode)
            if (items.length === 0) return null
            return (
              <section key={mode} className="shell-picker-group" aria-label={label}>
                <header className="shell-picker-group-head">
                  <span className="t-label">{label}</span>
                  <span className="t-caption">{items.length}</span>
                </header>
                <div className="shell-picker-group-grid">
                  {items.map((item) => (
                    <a
                      key={item.slug}
                      ref={item.slug === current.slug ? active : undefined}
                      className={item.slug === current.slug ? 'shell-option is-active' : 'shell-option'}
                      href={`#/${item.slug}`}
                      aria-current={item.slug === current.slug ? 'page' : undefined}
                    >
                      <Swatches style={item} />
                      <span className="shell-name">{item.meta.name}</span>
                      <span className="shell-en">{item.meta.en}</span>
                    </a>
                  ))}
                </div>
              </section>
            )
          })}
        </nav>
      )}
      <button ref={trigger} type="button" className="shell-picker-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Swatches style={current} />
        <span className="shell-name">{current.meta.name}</span>
        <span className="shell-picker-mode t-caption">{THEME_LABELS[current.meta.theme]}</span>
        <svg
          className="shell-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>,
    document.body,
  )
}

/** 一套风格的底色 / 主色 / 文字色三个圆点 */
function Swatches({ style }: { style: Style }) {
  const { color } = style.meta
  return (
    <span className="shell-dots" aria-hidden="true">
      <i style={{ background: color.bg }} />
      <i style={{ background: color.primary }} />
      <i style={{ background: color.text }} />
    </span>
  )
}

/**
 * 缩略预览：按 PREVIEW_WIDTH 排版后整体缩放，面板再窄也是完整的桌面版式。
 * 缩放不改变布局尺寸，所以外面再套一层把滚动高度补回去。
 */
function Preview({ style }: { style: Style }) {
  const { Example } = style
  const frame = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState({ width: PREVIEW_WIDTH, scale: 1, height: 0 })

  useLayoutEffect(() => {
    const frameEl = frame.current!
    const pageEl = page.current!
    const measure = () => {
      const width = frameEl.clientWidth < 640 ? PREVIEW_WIDTH_NARROW : PREVIEW_WIDTH
      const scale = frameEl.clientWidth / width
      setBox({ width, scale, height: pageEl.offsetHeight * scale })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frameEl)
    observer.observe(pageEl)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="shell-preview" ref={frame} onClick={onAnchorClick}>
      <div className="shell-sizer" style={{ height: box.height }}>
        <div className="shell-page" ref={page} style={{ width: box.width, transform: `scale(${box.scale})` }}>
          <Example />
        </div>
      </div>
    </div>
  )
}

/** 全屏预览：直接铺满视口，退出按钮融入各成品示例的顶部导航栏，也可按 Esc 退出 */
function Fullscreen({ style, onClose }: { style: Style; onClose: () => void }) {
  const { Example } = style
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    containerRef.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <div
      ref={containerRef}
      tabIndex={-1}
      className="shell-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${style.meta.name} 成品示例`}
      data-surface
      data-theme={style.meta.theme}
      style={style.vars as CSSProperties}
      onClick={onAnchorClick}
    >
      <FullscreenProvider onExit={onClose}>
        <Suspense fallback={null}>
          <Example />
        </Suspense>
      </FullscreenProvider>
    </div>,
    document.body,
  )
}

/**
 * 成品示例里的页内锚点（#hot、#cta）就地滚动，不改地址栏：
 * 否则一次点击就把 #/<风格> 路由冲掉了。滚动只动预览自己的容器，不带动外层页面。
 */
function onAnchorClick(event: MouseEvent<HTMLElement>) {
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
  if (!link) return
  const hash = link.getAttribute('href')!
  if (hash.startsWith('#/')) return
  event.preventDefault()
  const scope = event.currentTarget
  const target = hash.length > 1 ? scope.querySelector(`#${CSS.escape(hash.slice(1))}`) : null
  const top = target ? target.getBoundingClientRect().top - scope.getBoundingClientRect().top + scope.scrollTop : 0
  scope.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' })
}
