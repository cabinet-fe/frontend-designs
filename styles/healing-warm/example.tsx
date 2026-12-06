import type { ReactNode } from 'react'
import './example.css'
import { Avatar, Button, Card, Chip, Menu } from '../../src/ui'

const LINKS = [
  { href: '#write', label: '写手记' },
  { href: '#timer', label: '小计时' },
  { href: '#weekly', label: '一周晴天' },
]

export default function Example() {
  return (
    <article data-surface data-style="healing-warm">
      <SiteNav />
      <main>
        <Hero />
        <Features />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 晒台 · 慢慢做，慢慢用</p>
    </article>
  )
}

/* 图标与插画 */

/** 太阳点缀：字标、引言、行动区各用一次，core 是圆心的颜色 */
function Sun({ className, core = '#F8E3B5' }: { className?: string; core?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.5" fill={core} />
      <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M4.8 4.8l1.8 1.8M17.4 17.4l1.8 1.8M4.8 19.2l1.8-1.8M17.4 6.6l1.8-1.8" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const CLOUD = 'M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 12.2 3.2 3.2 0 0 0 7 18z'
/** 下雨时云抬高一点，给雨丝留位置 */
const RAIN_CLOUD = 'M7 16.5h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.2 10.7 3.2 3.2 0 0 0 7 16.5z'

/** 天气图标：晴天、多云、小雨 */
function Weather({ kind }: { kind: 'sun' | 'cloud' | 'rain' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {kind === 'sun' ? (
        <>
          <circle cx="12" cy="12" r="4.5" fill="#F2B596" />
          <path
            d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.4 5.4l1.6 1.6M17 17l1.6 1.6M5.4 18.6L7 17M17 7l1.6-1.6"
            fill="none"
            stroke="#C96A43"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <path
            d={kind === 'rain' ? RAIN_CLOUD : CLOUD}
            fill="#EDE3D2"
            stroke="#9C8B7D"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {kind === 'rain' && (
            <path
              d="M9.5 19l-.8 1.8M14 19l-.8 1.8"
              fill="none"
              stroke="#726254"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          )}
        </>
      )}
    </svg>
  )
}

/** 窗边的午后：一盏茶、一盆绿植和一只睡着的猫 */
function WindowScene() {
  return (
    <svg
      className="art"
      viewBox="0 0 720 600"
      role="img"
      aria-label="冬日午后的窗边：窗台上一杯冒着热气的茶、一盆绿植和一只睡着的猫"
    >
      <defs>
        <linearGradient id="hw-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FAEBC9" />
          <stop offset="1" stopColor="#F3DAAD" />
        </linearGradient>
        <linearGradient id="hw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#F8E3B5" />
        </linearGradient>
        <clipPath id="hw-pane">
          <rect x="166" y="72" width="388" height="348" rx="18" />
        </clipPath>
        <clipPath id="hw-cup">
          <path d="M328 372h68v24a34 32 0 0 1-68 0z" />
        </clipPath>
      </defs>
      <g transform="translate(-50 -22) scale(1.14)">
        {/* 墙与斜进来的光 */}
        <rect x="-50" y="-22" width="820" height="690" fill="url(#hw-wall)" />
        <polygon points="150,56 570,56 720,250 720,600 330,600" fill="#FFFDF8" opacity=".22" />

        {/* 窗 */}
        <rect x="150" y="56" width="420" height="380" rx="26" fill="#FFFDF8" />
        <g clipPath="url(#hw-pane)">
          <rect x="166" y="72" width="388" height="348" fill="url(#hw-sky)" />
          <circle cx="466" cy="150" r="66" fill="#F9E0D0" opacity=".7" />
          <circle cx="466" cy="150" r="44" fill="#F2B596" />
          <g fill="#FFFDF8">
            <ellipse cx="256" cy="128" rx="44" ry="13" />
            <ellipse cx="284" cy="118" rx="28" ry="11" />
            <ellipse cx="410" cy="92" rx="30" ry="9" opacity=".9" />
          </g>
          <path
            d="M330 172q8-8 16 0q8-8 16 0M372 156q6-6 12 0q6-6 12 0"
            fill="none"
            stroke="#726254"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M166 336Q250 272 344 322T554 308V420H166Z" fill="#B9C7AC" />
          <path d="M166 376Q300 326 420 370T554 356V420H166Z" fill="#9DB294" />
        </g>
        <rect x="355" y="72" width="10" height="348" rx="5" fill="#FFFDF8" />
        <rect x="166" y="212" width="388" height="10" rx="5" fill="#FFFDF8" />

        {/* 窗台 */}
        <rect x="130" y="456" width="460" height="10" rx="5" fill="#E0D2B8" />
        <rect x="118" y="436" width="484" height="20" rx="10" fill="#EDE3D2" />

        {/* 绿植 */}
        <g className="plant">
          <g fill="none" stroke="#55744E" strokeWidth="3" strokeLinecap="round">
            <path d="M218 384q-2-44-30-70" />
            <path d="M218 384q6-50 34-78" />
            <path d="M218 384q-10-34 2-84" />
          </g>
          <g fill="#6F8C66">
            <ellipse cx="184" cy="312" rx="9" ry="20" transform="rotate(-40 184 312)" />
            <ellipse cx="254" cy="304" rx="9" ry="20" transform="rotate(34 254 304)" />
            <ellipse cx="220" cy="296" rx="9" ry="21" transform="rotate(-4 220 296)" />
            <ellipse cx="196" cy="344" rx="8" ry="16" transform="rotate(-58 196 344)" />
            <ellipse cx="244" cy="348" rx="8" ry="16" transform="rotate(56 244 348)" />
          </g>
          <path d="M192 392h50l-6 44h-38z" fill="#C96A43" />
          <rect x="187" y="382" width="60" height="13" rx="6.5" fill="#B5532B" />
        </g>

        {/* 茶 */}
        <g className="cup">
          <ellipse cx="362" cy="432" rx="54" ry="9" fill="#E5D9C3" />
          <ellipse cx="362" cy="429" rx="54" ry="9" fill="#FFFDF8" />
          <path d="M396 382q26 0 26 19t-26 19" fill="none" stroke="#FFFDF8" strokeWidth="8" strokeLinecap="round" />
          <path d="M328 372h68v24a34 32 0 0 1-68 0z" fill="#FFFDF8" />
          <path d="M328 392h68v12h-68z" fill="#B5532B" clipPath="url(#hw-cup)" />
          <ellipse cx="362" cy="372" rx="34" ry="8" fill="#D9A441" />
        </g>
        <g className="steam" fill="none" stroke="#FFFDF8" strokeWidth="5" strokeLinecap="round">
          <path d="M344 358q-9-14 0-26t0-26" />
          <path d="M362 354q9-14 0-26t0-28" />
          <path d="M380 358q-9-14 0-26t0-24" />
        </g>

        {/* 猫 */}
        <g className="cat">
          <ellipse cx="512" cy="430" rx="86" ry="16" fill="#F2B596" />
          <ellipse cx="512" cy="424" rx="86" ry="16" fill="#F9E0D0" />
          <g className="cat-body">
            <path d="M452 424Q450 376 498 368Q546 360 572 392Q586 410 580 424Z" fill="#9C8B7D" />
            <g fill="none" stroke="#726254" strokeWidth="4" strokeLinecap="round" opacity=".5">
              <path d="M492 376q4 14 0 26" />
              <path d="M512 372q5 16 0 32" />
              <path d="M532 376q5 14 1 26" />
            </g>
            <path d="M474 427q34 12 74 4" fill="none" stroke="#9C8B7D" strokeWidth="12" strokeLinecap="round" />
            <path d="M540 392l-8-22l22 8z" fill="#9C8B7D" />
            <path d="M572 390l12-20l4 24z" fill="#9C8B7D" />
            <circle cx="560" cy="406" r="25" fill="#9C8B7D" />
            <path d="M540 384l-3-8l9 3z" fill="#F2B596" />
            <path d="M575 380l6-10l2 12z" fill="#F2B596" />
            <path
              d="M549 408q4 4 8 0M563 408q4 4 8 0"
              fill="none"
              stroke="#3D2E26"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M558 416h6l-3 4z" fill="#B5532B" />
          </g>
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
          <Sun />
          晒台
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#start" small className="nav-cta">
          开始记录
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#start" className="menu-cta">
            开始记录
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
        <p className="eyebrow">给日常的心情手记</p>
        <h1>
          慢一点，
          <br />
          <span className="chip" aria-hidden="true">
            <svg viewBox="0 0 40 26">
              <rect width="40" height="26" fill="#F8E3B5" />
              <path
                d="M17 8.5c0-1.5 1.5-1.5 1.5-3M22 8.5c0-1.5 1.5-1.5 1.5-3"
                fill="none"
                stroke="#B5532B"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path d="M28 12h2.5a3.5 3.5 0 0 1 0 7H28" fill="none" stroke="#FFFDF8" strokeWidth="2.5" />
              <path d="M11 11h16v6a8 7 0 0 1-16 0z" fill="#FFFDF8" />
              <path d="M11 13.5h16v3H11z" fill="#B5532B" />
            </svg>
          </span>{' '}
          下午还很长。
        </h1>
        <p className="lede">
          三行字，记下今天的一小片好天气。
          <br />
          不打卡，不连续，也不催你。
        </p>
        <Button href="#start">开始记录</Button>
      </div>

      <figure className="hero-art">
        <WindowScene />
      </figure>
    </section>
  )
}

const FEATURES = [
  {
    id: 'write',
    eyebrow: '写手记',
    title: '三行就够。',
    copy: '今天天气怎么样，午饭吃了什么，有没有看到好看的云。写不完也没关系，一行也算数。',
    Art: JournalCard,
  },
  {
    id: 'timer',
    eyebrow: '小计时',
    title: '泡一壶茶的时间。',
    copy: '选一款茶，剩下的交给计时。水开之前，什么都不用做。',
    Art: TimerCard,
  },
  {
    id: 'weekly',
    eyebrow: '一周晴天',
    title: '周末，翻翻晴天。',
    copy: '把一周的心情铺在一张纸上。晴天、多云、小雨，都值得被看见。',
    Art: WeeklyCard,
  },
]

function Features() {
  return (
    <section className="features wrap">
      {FEATURES.map(({ Art, ...feature }) => (
        <Feature key={feature.id} {...feature} art={<Art />} />
      ))}
    </section>
  )
}

function Feature({
  id,
  eyebrow,
  title,
  copy,
  art,
}: {
  id: string
  eyebrow: string
  title: string
  copy: string
  art: ReactNode
}) {
  return (
    <section className="feature" id={id}>
      <div className="feature-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="feature-art">{art}</div>
    </section>
  )
}

function JournalCard() {
  return (
    <Card hover className="app-card">
      <div className="app-head">
        <span className="app-date">12月5日 周五</span>
        <span className="app-weather">
          <Weather kind="sun" />
          晴，屋里有太阳
        </span>
      </div>
      <p className="journal-line">午饭的番茄是甜的。</p>
      <p className="journal-line">楼下的猫晒了一下午。</p>
      <p className="journal-line is-faint">风把窗帘吹起来两次。</p>
      <div className="app-tags">
        <Chip>安稳</Chip>
        <Chip>有点困</Chip>
      </div>
    </Card>
  )
}

function TimerCard() {
  return (
    <Card hover className="app-card timer">
      <div className="timer-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle className="timer-track" cx="60" cy="60" r="52" />
          <circle className="timer-fill" cx="60" cy="60" r="52" />
        </svg>
        <div className="timer-center">
          <span className="timer-name">正山小种</span>
          <span className="timer-time">1:24</span>
        </div>
      </div>
      <div className="app-tags">
        <Chip variant="selected">正山小种 3:00</Chip>
        <Chip>龙井 2:30</Chip>
        <Chip>陈皮 5:00</Chip>
      </div>
      <Button variant="tonal">暂停一下</Button>
    </Card>
  )
}

/** 一周的心情：天气、星期、当时的状态；周五是今天 */
const WEEK = [
  ['sun', '一', '安稳'],
  ['sun', '二', '有精神'],
  ['cloud', '三', '想睡觉'],
  ['rain', '四', '有点闷'],
  ['sun', '五', '屋里亮'],
  ['sun', '六', '出门了'],
  ['cloud', '日', '慢慢来'],
] as const

function WeeklyCard() {
  return (
    <Card hover className="app-card">
      <div className="app-head">
        <span className="app-date">这一周</span>
        <span className="app-weather">五天有太阳</span>
      </div>
      <ul className="weekly-grid">
        {WEEK.map(([weather, day, mood], index) => (
          <li key={day} className={index === 4 ? 'is-today' : undefined}>
            <Weather kind={weather} />
            <span>{day}</span>
            <em>{mood}</em>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <Sun className="quote-mark" />
        <blockquote>以前写日记，总坚持不下来。现在像回家先把包放下，顺手写两句。</blockquote>
        <figcaption>
          <Avatar>岚</Avatar>
          阿岚 · 用了四个月
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="start">
      <div className="cta-card">
        <Sun className="cta-sun" core="#FFFDF8" />
        <h2>今天的太阳还没下山。</h2>
        <p>写三行，就把这一小片好天气留下来了。</p>
        <Button href="#">开始记录</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div>
        <a className="brand" href="#">
          <Sun />
          晒台
        </a>
        <p>茶要凉了，下次再来。</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#">写信给我们</a>
        </li>
      </ul>
    </footer>
  )
}
