import { useState } from 'react'
import '../../src/ui'
import './example.css'
import {
  Alert,
  Avatar,
  Button,
  Card,
  Check,
  Chip,
  Field,
  Menu,
  Progress,
  Switch,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#hot', label: '本周热门' },
  { href: '#how', label: '怎么玩' },
  { href: '#say', label: '玩家说' },
]

const TICKER = ['这周末出门就有事干', '免费好玩', '带朋友来', '票根攒进站里', '下雨也有室内场']

/* 图标与贴纸 */

function Smile({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#FFD23F" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="11.5" cy="14" r="2" fill="#341331" />
      <circle cx="20.5" cy="14" r="2" fill="#341331" />
      <path d="M10.5 19.5q5.5 4.5 11 0" fill="none" stroke="#341331" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 四角星星，size 是外接圆直径 */
function Sparkle({ x, y, size, color }: { x: number; y: number; size: number; color: string }) {
  return (
    <path
      d="M0-1L.3-.3L1 0L.3 .3L0 1L-.3 .3L-1 0L-.3-.3Z"
      fill={color}
      transform={`translate(${x} ${y}) scale(${size / 2})`}
    />
  )
}

/** Hero 的贴纸拼贴：笑脸太阳、气球、粉色票根、波浪、棋盘格和星星 */
function HeroCollage() {
  return (
    <svg
      className="collage"
      viewBox="0 0 720 560"
      role="img"
      aria-label="快乐补给站贴纸拼贴：一个笑着的太阳、三只气球、一张粉色笑脸票根、波浪、棋盘格和星星"
    >
      {/* 满天撒的圆点 */}
      <g>
        <circle cx="360" cy="66" r="6" fill="#FFCFE1" />
        <circle cx="650" cy="58" r="5" fill="#5CC2FF" />
        <circle cx="84" cy="322" r="5" fill="#FF8A3B" />
        <circle cx="348" cy="296" r="4" fill="#FFFFFF" />
        <circle cx="614" cy="296" r="6" fill="#FFFFFF" />
      </g>

      {/* 星星 */}
      <Sparkle x={396} y={96} size={26} color="#FFFFFF" />
      <Sparkle x={664} y={112} size={32} color="#FFD23F" />
      <Sparkle x={74} y={300} size={22} color="#FFFFFF" />
      <Sparkle x={366} y={296} size={24} color="#FF8A3B" />

      {/* 太阳：先一圈浅粉放射线，再光芒与圆脸 */}
      <g transform="translate(195 180)" fill="#FFCFE1" opacity=".55">
        <path d="M0 0L-16-238L16-238Z" transform="rotate(30)" />
        <path d="M0 0L-16-238L16-238Z" transform="rotate(90)" />
        <path d="M0 0L-16-238L16-238Z" transform="rotate(150)" />
        <path d="M0 0L-16-238L16-238Z" transform="rotate(210)" />
        <path d="M0 0L-16-238L16-238Z" transform="rotate(270)" />
        <path d="M0 0L-16-238L16-238Z" transform="rotate(330)" />
      </g>
      <g transform="translate(195 180) rotate(-8)">
        <g className="sun-rays" stroke="#FFD23F" strokeWidth="16" strokeLinecap="round">
          <path d="M0-108V-138" transform="rotate(0)" />
          <path d="M0-108V-138" transform="rotate(45)" />
          <path d="M0-108V-138" transform="rotate(90)" />
          <path d="M0-108V-138" transform="rotate(135)" />
          <path d="M0-108V-138" transform="rotate(180)" />
          <path d="M0-108V-138" transform="rotate(225)" />
          <path d="M0-108V-138" transform="rotate(270)" />
          <path d="M0-108V-138" transform="rotate(315)" />
        </g>
        <circle r="80" fill="#FFD23F" stroke="#FFFFFF" strokeWidth="5" />
        <g fill="none" stroke="#341331" strokeWidth="5.5" strokeLinecap="round">
          <path d="M-32-16q10-14 20 0" />
          <path d="M12-16q10-14 20 0" />
          <path d="M-34 14q34 34 68 0" />
        </g>
        <circle cx="-44" cy="8" r="8" fill="#FFCFE1" />
        <circle cx="44" cy="8" r="8" fill="#FFCFE1" />
      </g>

      {/* 三只气球，先线后球 */}
      <g transform="translate(492 172) rotate(6)">
        <g className="balloon balloon-1">
          <path d="M0 66q-16 44 4 82q16 32-6 58" fill="none" stroke="#341331" strokeWidth="2.5" />
          <ellipse rx="44" ry="52" fill="#D01871" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M-8 52h16l-8 12z" fill="#D01871" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
      <g transform="translate(588 240) rotate(12)">
        <g className="balloon balloon-2">
          <path d="M0 58q14 40-4 74" fill="none" stroke="#341331" strokeWidth="2.5" />
          <ellipse rx="38" ry="46" fill="#B7F04C" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M-7 46h14l-7 11z" fill="#B7F04C" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>
      <g transform="translate(636 330) rotate(-8)">
        <g className="balloon balloon-3">
          <path d="M0 46q10 34-4 60" fill="none" stroke="#341331" strokeWidth="2.5" />
          <ellipse rx="30" ry="36" fill="#9C5BE8" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M-6 36h12l-6 9z" fill="#9C5BE8" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        </g>
      </g>

      {/* 底部两层波浪，白边只描上缘 */}
      <path
        d="M-20 470Q60 420 140 470T300 470T460 470T620 470T780 470V580H-20Z"
        fill="#5CC2FF"
      />
      <path
        d="M-20 470Q60 420 140 470T300 470T460 470T620 470T780 470"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
      />
      <path
        d="M-20 506Q60 458 140 506T300 506T460 506T620 506T780 506V580H-20Z"
        fill="#D01871"
      />
      <path
        d="M-20 506Q60 458 140 506T300 506T460 506T620 506T780 506"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
      />

      {/* 粉色笑脸票根 */}
      <g transform="translate(300 400) rotate(-7)">
        <g className="ticket-sticker">
          <rect x="-105" y="-48" width="210" height="96" rx="14" fill="#FFCFE1" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M48-48V48" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="7 6" />
          <circle cx="48" cy="-48" r="10" fill="#FFEA7D" />
          <circle cx="48" cy="48" r="10" fill="#FFEA7D" />
          <circle cx="-44" cy="-10" r="4" fill="#341331" />
          <circle cx="-16" cy="-10" r="4" fill="#341331" />
          <path d="M-44 8q14 16 28 0" fill="none" stroke="#341331" strokeWidth="4.5" strokeLinecap="round" />
          <Sparkle x={80} y={0} size={30} color="#FFD23F" />
        </g>
      </g>

      {/* 棋盘格贴纸，骑在波浪边上 */}
      <g transform="translate(105 492) rotate(9)">
        <rect x="-44" y="-44" width="88" height="88" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="5" />
        <g fill="#5CC2FF">
          <rect x="-44" y="-44" width="22" height="22" />
          <rect x="0" y="-44" width="22" height="22" />
          <rect x="-22" y="-22" width="22" height="22" />
          <rect x="22" y="-22" width="22" height="22" />
          <rect x="-44" y="0" width="22" height="22" />
          <rect x="0" y="0" width="22" height="22" />
          <rect x="-22" y="22" width="22" height="22" />
          <rect x="22" y="22" width="22" height="22" />
        </g>
      </g>
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <Smile className="brand-mark" />
          快乐补给站
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#mail" small className="nav-cta">
          订周末快报
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#mail" className="menu-cta">
            订周末快报
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">城市周末活动平台</p>
        <h1>
          这周末，
          <br />
          <span className="hero-line2">别宅着。</span>
        </h1>
        <p className="lede">
          快乐补给站收集城里的小快乐：市集、开放麦、草坪瑜伽。
          <br />
          挑一张票根，出门就有事干。
        </p>
        <div className="hero-chips">
          <Chip>12.05 周六</Chip>
          <Chip>12.06 周日</Chip>
          <Chip variant="highlight">免费场不少</Chip>
        </div>
        <Button href="#hot">看看本周有什么</Button>
      </div>
      <figure className="hero-art">
        <HeroCollage />
      </figure>
    </section>
  )
}

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-band">
        {[0, 1].map((copy) => (
          <div className="ticker-track" key={copy}>
            {TICKER.map((text) => (
              <span className="ticker-item" key={text}>
                <Smile className="ticker-smile" />
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

const EVENTS = [
  {
    key: 'sky',
    day: '周六 12.05',
    name: '落日黑胶市集',
    time: '14:00–22:00',
    place: '运河北岸旧仓库',
    tags: ['免费', '可以带狗'],
    price: '免费',
    cta: '去领免费票',
  },
  {
    key: 'sun',
    day: '周日 12.06',
    name: '晨间瑜伽加手冲',
    time: '08:30–10:00',
    place: '城南体育公园草坪',
    tags: ['新手友好', '垫子全包'],
    price: '￥45',
    cta: '占一个位置',
  },
  {
    key: 'tangerine',
    day: '周六 12.05',
    name: '深夜开放麦',
    time: '20:30–22:00',
    place: '巷尾俱乐部二楼',
    tags: ['成人票', '含一杯热可可'],
    price: '￥68',
    cta: '抢今晚的座',
  },
] as const

function Events() {
  return (
    <section className="hot wrap" id="hot">
      <div className="section-head">
        <p className="eyebrow">本周热门</p>
        <h2>先挑一张票根。</h2>
      </div>
      <div className="tickets">
        {EVENTS.map(({ key, day, name, time, place, tags, price, cta }) => (
          <article className={`ticket ticket-${key}`} key={key}>
            <header className="ticket-head">
              <span className="ticket-day">{day}</span>
              <h3 className="ticket-name">{name}</h3>
            </header>
            <div className="ticket-body">
              <p className="ticket-meta">
                {time} · {place}
              </p>
              <div className="ticket-tags">
                {tags.map((tag) => (
                  <Chip key={tag}>{tag}</Chip>
                ))}
              </div>
              <div className="ticket-foot">
                <span className="ticket-price">{price}</span>
                <Button small href="#">
                  {cta}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const STEPS = [
  ['挑一张票根', '按心情挑：想动就上草坪，想笑就进俱乐部。'],
  ['带上朋友', '一人一张，一起出门。一个人来也自在。'],
  ['把票根攒进站里', '玩完顺手存票根，年底翻一翻，全是好日子。'],
] as const

function How() {
  return (
    <section className="how wrap" id="how">
      <div className="how-copy">
        <p className="eyebrow">怎么玩</p>
        <h2>三步，把周末装满。</h2>
        <ol className="steps">
          {STEPS.map(([title, copy], index) => (
            <li className="step" key={title}>
              <span className="step-num">{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Card className="kit-card">
        <div className="kit-head">
          <h3>我的快乐清单</h3>
          <Chip variant="selected">本周</Chip>
        </div>
        <Tabs items={['周六', '周日', '全部']} />
        <ul className="kit-list">
          <li>
            <Check type="checkbox" defaultChecked>
              带一件亮色外套出门
            </Check>
          </li>
          <li>
            <Check type="checkbox" defaultChecked>
              在草坪上躺十分钟
            </Check>
          </li>
          <li>
            <Check type="checkbox">给朋友带一盒橘子</Check>
          </li>
          <li>
            <Check type="checkbox">看一场不看手机的演出</Check>
          </li>
        </ul>
        <div className="kit-toggles">
          <div className="kit-toggle">
            <Switch id="kit-free" defaultChecked />
            <label htmlFor="kit-free">只看免费活动</label>
          </div>
          <div className="kit-toggle">
            <Switch id="kit-rain" />
            <label htmlFor="kit-rain">下雨改期就提醒我</label>
          </div>
        </div>
        <div className="kit-progress">
          <p className="kit-progress-label">这周的快乐进度</p>
          <Progress value={57} />
        </div>
        <Alert tone="info">清单跟着城市走，换到新城市也能接着玩。</Alert>
      </Card>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap" id="say">
      <figure className="quote-card">
        <Smile className="quote-sticker" />
        <blockquote>以前周末睡到中午。现在一到周五就翻票根，攒了半盒，像攒糖纸。</blockquote>
        <figcaption>
          <Avatar>芋</Avatar>
          <span>阿芋 · 攒了半盒票根</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  const [sent, setSent] = useState(false)
  return (
    <section className="cta wrap" id="mail">
      <div className="cta-panel">
        <div className="cta-card">
          <h2>每周五，收一份周末快报。</h2>
          <p className="cta-copy">三条活动，两句话推荐，不卖课不拉群。看完直接出门。</p>
          <form
            className="cta-form"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <Field
              label="邮箱"
              type="email"
              name="email"
              required
              placeholder="you@hello.city"
              helper="只在周五发，随时可以退订。"
            />
            <Button type="submit">订一份</Button>
          </form>
          {sent && <Toast className="cta-toast">订好了，周五见。</Toast>}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div className="footer-brand">
          <a className="brand" href="#">
            <Smile className="brand-mark" />
            快乐补给站
          </a>
          <p>出门吧，快乐都在线下面。</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#mail">订周末快报</a>
          </li>
        </ul>
      </div>
      <p className="colophon wrap">© 2026 快乐补给站 · 把快乐穿在身上</p>
    </footer>
  )
}

export default function Example() {
  return (
    <article data-surface data-style="dopamine-pop">
      <SiteNav />
      <main>
        <Hero />
        <Ticker />
        <Events />
        <How />
        <Quote />
        <Cta />
      </main>
      <Footer />
    </article>
  )
}
