import type { CSSProperties, ReactNode } from 'react'
import './board.css'
import type { Style } from '../registry'
import { Button, Progress } from '../ui'
import { contrast, type DesignTokens, type TypeToken } from '../tokens'

/** 色阶：从深到浅九格，正中一格是 token 本身 */
const RAMP = [-80, -60, -40, -20, 0, 20, 40, 60, 80]

const rampStep = (base: string, step: number) =>
  step === 0
    ? base
    : step < 0
      ? `color-mix(in srgb, ${base} ${100 + step}%, #000)`
      : `color-mix(in srgb, ${base} ${100 - step}%, #fff)`

/** 色卡：四张，各带一条色阶 */
const COLOR_ROLES = [
  ['主色', 'primary'],
  ['点缀', 'accent-soft'],
  ['中性', 'text'],
  ['表面', 'surface-strong'],
] as const

/** 字体卡：三个字族各一张 */
const TYPE_ROLES = [
  ['标题', 'display'],
  ['正文', 'body'],
  ['标签', 'label'],
] as const

/**
 * 在某个底色上挑一个读得清的文字色：先试风格自己的 on-* 配对，再试文字色与底色，
 * 都不行才退回纯黑纯白。
 */
function readableOn(base: string, color: Record<string, string>): string {
  const candidates = ['on-primary', 'on-inverse', 'text', 'bg', '#000000', '#ffffff']
  let pick = ''
  let top = 0
  for (const candidate of candidates) {
    const value = color[candidate] ?? candidate
    const ratio = contrast(value, base) ?? 0
    if (ratio > top) {
      top = ratio
      pick = value
    }
  }
  return pick
}

/** 字体栈里排第一的家族名，去掉引号和 Variable 后缀 */
const familyName = (stack: string) =>
  stack
    .split(',')[0]
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\s+Variable$/, '')

export function Board({ style }: { style: Style }) {
  const { meta } = style
  return (
    <div className="board-grid">
      {COLOR_ROLES.map(([label, key]) => (
        <ColorCard key={key} label={label} tokenKey={key} value={meta.color[key]} color={meta.color} />
      ))}
      {TYPE_ROLES.map(([label, key]) => (
        <TypeCard key={key} label={label} role={key} token={meta.type[key]} stack={meta.font[meta.type[key].font]} />
      ))}
      <ShapeCard meta={meta} />

      <Tile>
        <div className="board-buttons">
          <Button>主操作</Button>
          <Button variant="secondary">次操作</Button>
          <Button variant="tonal">柔和</Button>
          <Button variant="inverse">反色</Button>
        </div>
      </Tile>

      <Tile>
        <label className="board-search">
          <Icon name="search" />
          <input className="ui-input" placeholder="搜索" />
        </label>
      </Tile>

      <Tile>
        <div className="board-bars">
          <Progress value={78} />
          <Progress value={52} tone="accent" />
          <Progress value={34} tone="neutral" />
        </div>
      </Tile>

      <Tile>
        <div className="board-pill">
          <span className="is-active">
            <Icon name="home" />
          </span>
          <span>
            <Icon name="search" />
          </span>
          <span>
            <Icon name="user" />
          </span>
        </div>
      </Tile>

      <Tile>
        <Button variant="tonal" className="board-icon" aria-label="编辑">
          <Icon name="pencil" />
        </Button>
      </Tile>

      <Tile>
        <Button small>
          <Icon name="pencil" />
          标签
        </Button>
      </Tile>

      <Tile className="board-span">
        <div className="board-dots">
          <span className="board-dot" style={dotStyle(meta.color.primary, meta.color)}>
            <Icon name="sparkle" />
          </span>
          <span className="board-dot" style={dotStyle(meta.color['text-muted'], meta.color)}>
            <Icon name="shapes" />
          </span>
          <span className="board-dot" style={dotStyle(meta.color['on-accent-soft'], meta.color)}>
            <Icon name="tag" />
          </span>
          <span className="board-dot" style={dotStyle(meta.color.danger, meta.color)}>
            <Icon name="trash" />
          </span>
        </div>
      </Tile>
    </div>
  )
}

const dotStyle = (base: string, color: Record<string, string>) => ({ background: base, color: readableOn(base, color) })

const Tile = ({ className, children }: { className?: string; children: ReactNode }) => (
  <figure className={className ? `ui-card board-tile ${className}` : 'ui-card board-tile'}>{children}</figure>
)

function ColorCard({
  label,
  tokenKey,
  value,
  color,
}: {
  label: string
  tokenKey: string
  value: string
  color: Record<string, string>
}) {
  return (
    <figure className="ui-card board-color" style={{ '--c': value, '--on-c': readableOn(value, color) } as CSSProperties}>
      <header>
        <div>
          <b>{label}</b>
          <span>{value}</span>
        </div>
        <code>{`color.${tokenKey}`}</code>
      </header>
      <ol className="board-ramp">
        {RAMP.map((step) => (
          <li key={step} style={{ background: rampStep(value, step) }} />
        ))}
      </ol>
    </figure>
  )
}

function TypeCard({ label, role, token, stack }: { label: string; role: string; token: TypeToken; stack: string }) {
  return (
    <Tile className="board-tile-head">
      <header className="board-head">
        <b>{label}</b>
        <span>{familyName(stack)}</span>
      </header>
      <p
        className="board-type-sample"
        style={{
          fontFamily: `var(--font-${token.font})`,
          fontWeight: token.weight,
          letterSpacing: token.tracking ?? 0,
        }}
      >
        Aa
      </p>
      <footer className="t-caption">{`type.${role} · ${token.size} · ${token.weight}`}</footer>
    </Tile>
  )
}

/** 形状：圆角、描边、阴影各取一个 token 画在一块板上 */
function ShapeCard({ meta }: { meta: DesignTokens }) {
  return (
    <Tile className="board-tile-head">
      <header className="board-head">
        <b>形状</b>
        <span>{meta.shadow ? '带阴影' : '无阴影'}</span>
      </header>
      <span className="board-shape" />
      <footer className="t-caption">{`圆角 ${meta.radius.card} · 描边 ${meta.border.width}`}</footer>
    </Tile>
  )
}

/* 图标：2px 描边、圆头圆角、单色，跟随 currentColor */
const ICONS = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.5L12 4l8 7.5" />
      <path d="M6.5 10v9.5h11V10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.6 3.8-5 7-5s5.8 1.4 7 5" />
    </>
  ),
  pencil: <path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5 4 20z" />,
  sparkle: (
    <>
      <path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z" />
      <path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </>
  ),
  shapes: (
    <>
      <circle cx="8" cy="8.5" r="4" />
      <path d="M14 4.5h6v6h-6z" />
      <path d="M17 14l4 6.5h-8z" />
    </>
  ),
  tag: (
    <>
      <path d="M4 12.5V5h7.5l8 8-7.5 7.5z" />
      <circle cx="8.5" cy="8.5" r="1.2" />
    </>
  ),
  trash: (
    <>
      <path d="M5 7h14" />
      <path d="M9 7V4.5h6V7" />
      <path d="M7 7l.8 12.5h8.4L17 7" />
    </>
  ),
} as const

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}
