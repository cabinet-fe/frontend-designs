/*
 * 基础组件：只消费 token（CSS 变量），同一份代码挂上不同风格的变量就是另一副样子。
 * 风格样板页靠它展示组件；成品示例直接拿它搭页面。
 * 样式在 ui.css，各风格共用的页面底座在 base.css；字阶用 t-* 辅助类（t-caption、t-label…）。
 */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react'
import './base.css'
import './ui.css'

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ')

const FullscreenExitContext = createContext<(() => void) | null>(null)

/** 全屏预览上下文：只在全屏挂载时提供退出回调，缩略预览中保持 null */
export function FullscreenProvider({ onExit, children }: { onExit: () => void; children: ReactNode }) {
  return <FullscreenExitContext.Provider value={onExit}>{children}</FullscreenExitContext.Provider>
}

/** 融入成品示例导航的退出全屏按钮：非全屏时不渲染 */
export function FullscreenExit({
  variant = 'secondary',
  label = '退出全屏',
  className,
}: {
  variant?: 'primary' | 'secondary' | 'tonal' | 'inverse' | 'ghost'
  label?: string
  className?: string
}) {
  const onExit = useContext(FullscreenExitContext)
  if (!onExit) return null
  return (
    <button
      type="button"
      className={cx('ui-btn', `is-${variant}`, 'is-sm', 'ui-fullscreen-exit', className)}
      onClick={onExit}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
      </svg>
      <span className="ui-fullscreen-exit-label">{label}</span>
    </button>
  )
}

/* 按钮：给了 href 就渲染成链接 */
type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'tonal' | 'inverse' | 'ghost'
  small?: boolean
} & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
)

export function Button({ variant = 'primary', small, className, ...rest }: ButtonProps) {
  const classes = cx('ui-btn', `is-${variant}`, small && 'is-sm', className)
  return rest.href !== undefined ? (
    <a className={classes} {...rest} />
  ) : (
    <button className={classes} type="button" {...rest} />
  )
}

/* 输入框：标签在上方；有错误时错误说明顶替辅助说明 */
type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  helper?: ReactNode
  error?: ReactNode
}

export function Field({ label, helper, error, className, ...input }: FieldProps) {
  return (
    <label className="ui-field">
      <span className="ui-field-label t-label">{label}</span>
      <input
        className={cx('ui-input', error ? 'is-invalid' : undefined, className)}
        aria-invalid={error ? true : undefined}
        {...input}
      />
      {error ? (
        <span className="ui-field-error t-caption">{error}</span>
      ) : (
        helper && <span className="ui-field-helper t-caption">{helper}</span>
      )}
    </label>
  )
}

/* 复选框与单选框：外观画在相邻的 span 上，传进来的 props 都给原生 input */
type CheckProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { type: 'checkbox' | 'radio' }

export function Check({ type, className, children, ...rest }: CheckProps) {
  return (
    <label className={cx('ui-check', type === 'radio' && 'ui-check-radio', className)}>
      <input type={type} {...rest} />
      <span className="ui-check-box" aria-hidden="true" />
      {children}
    </label>
  )
}

export function Switch({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cx('ui-switch', className)}>
      <input {...rest} type="checkbox" />
      <span className="ui-switch-track" aria-hidden="true" />
    </label>
  )
}

/* 卡片：hover 时抬起；media 在顶部加一条 16:9 的示意媒体区 */
type CardProps = HTMLAttributes<HTMLElement> & { hover?: boolean; media?: boolean }

export function Card({ hover, media, className, children, ...rest }: CardProps) {
  return (
    <article className={cx('ui-card', hover && 'ui-card-hover', className)} {...rest}>
      {media && <div className="ui-card-media" />}
      {children}
    </article>
  )
}

export function Chip({
  variant = 'default',
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { variant?: 'default' | 'selected' | 'highlight' }) {
  return <span className={cx('ui-chip', variant !== 'default' && `is-${variant}`, className)} {...rest} />
}

export function Alert({ tone, children }: { tone: 'success' | 'danger' | 'info'; children: ReactNode }) {
  return (
    <div className={`ui-alert is-${tone}`}>
      <span className="ui-alert-dot" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

export function Toast({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div role="status" className={cx('ui-toast', className)} {...rest} />
}

export function Avatar({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('ui-avatar', className)} {...rest} />
}

export function Empty({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('ui-empty', className)} {...rest} />
}

/* 表格：head 是表头，body 每项是一行 */
export function Table({ head, body }: { head: string[]; body: string[][] }) {
  return (
    <table className="ui-table">
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell}>{cell}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {body.map((row, index) => (
          <tr key={index}>
            {row.map((cell, i) => (
              <td key={i}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* 进度条与骨架屏 */
export function Progress({
  value = 60,
  tone = 'primary',
  className,
}: {
  value?: number
  /** 填充色：主色、点缀色的深色配对、中性文字色 */
  tone?: 'primary' | 'accent' | 'neutral'
  className?: string
}) {
  return (
    <div className={cx('ui-progress', tone !== 'primary' && `is-${tone}`, className)} style={{ '--value': `${value}%` } as CSSProperties}>
      <i />
    </div>
  )
}

export function Skeleton({ width, className }: { width: string; className?: string }) {
  return <div className={cx('ui-skeleton', className)} style={{ width }} />
}

/* 导航：字标、文字链接、右侧一个操作 */
export function Nav({
  brand,
  links,
  action,
  className,
}: {
  brand: ReactNode
  links: { href: string; label: string }[]
  action?: ReactNode
  className?: string
}) {
  return (
    <nav className={cx('ui-nav', className)}>
      <span className="ui-nav-brand t-h3">{brand}</span>
      {links.map((link) => (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ))}
      {action}
    </nav>
  )
}

/* 标签页：默认自己记住当前项；传入 value 则由外部控制 */
type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: string[]
  value?: number
  onChange?: (index: number) => void
}

export function Tabs({ items, value, onChange, className, ...rest }: TabsProps) {
  const [inner, setInner] = useState(0)
  const active = value ?? inner
  return (
    <div className={cx('ui-tabs', className)} {...rest}>
      {items.map((item, index) => (
        <button
          key={item}
          className={index === active ? 'is-active' : undefined}
          type="button"
          onClick={() => {
            setInner(index)
            onChange?.(index)
          }}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

/* 折叠菜单：窄屏导航用它收起链接。点了链接、点到外面或按 Esc 都会收起 */
export function Menu({ label, icon, className, children }: { label: ReactNode; icon?: ReactNode; className?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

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

  return (
    <div ref={root} className={cx('ui-menu', className)}>
      <button ref={trigger} className="ui-menu-trigger" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {label}
        {icon}
      </button>
      {open && (
        <div
          className="ui-menu-panel"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a')) setOpen(false)
          }}
        >
          {children}
        </div>
      )}
    </div>
  )
}
