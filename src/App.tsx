import {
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
import { Board } from './specimen/Board'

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

  /* 页面底色交给 body：根节点之外露出的画布（回弹、portal）也是当前风格的底色 */
  useLayoutEffect(() => {
    document.body.style.background = style.meta.color.bg
  }, [style])

  return (
    <div className="shell-app" data-surface style={style.vars as CSSProperties}>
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
            <Preview style={style} />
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
      <p className="shell-eyebrow t-label">{meta.en}</p>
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

/** DESIGN.md 原文：默认收起，要交给别人时一键复制 */
function DesignDoc({ style }: { style: Style }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(style.raw)
    setCopied(true)
  }

  return (
    <details className="shell-doc">
      <summary>
        <span>{`styles/${style.slug}/DESIGN.md`}</span>
        {/* 复制不该顺带把折叠面板开合一次 */}
        <button
          type="button"
          className="shell-btn"
          onClick={(event) => {
            event.stopPropagation()
            void copy()
          }}
        >
          {copied ? '已复制' : '复制全文'}
        </button>
      </summary>
      <pre>{style.raw}</pre>
    </details>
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
    <div ref={root} className="shell-picker" data-surface style={current.vars as CSSProperties}>
      {open && (
        <nav className="shell-picker-panel" aria-label="风格">
          {styles.map((item) => (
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
        </nav>
      )}
      <button ref={trigger} type="button" className="shell-picker-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Swatches style={current} />
        <span className="shell-name">{current.meta.name}</span>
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

/** 全屏预览：整页按原尺寸渲染，Esc 或按钮退出 */
function Fullscreen({ style, onClose }: { style: Style; onClose: () => void }) {
  const { Example } = style

  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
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
      className="shell-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${style.meta.name} 成品示例`}
      data-surface
      style={style.vars as CSSProperties}
    >
      <header className="shell-lightbox-bar">
        <span>{`${style.meta.name} · 成品示例`}</span>
        <button type="button" className="shell-btn" onClick={onClose} autoFocus>
          退出全屏
        </button>
      </header>
      <div className="shell-lightbox-page" onClick={onAnchorClick}>
        <Example />
      </div>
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
