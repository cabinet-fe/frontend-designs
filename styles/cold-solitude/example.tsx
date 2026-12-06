import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Empty, Field, Menu, Skeleton, Table, Toast } from '../../src/ui'

const LINKS = [
  { href: '#works', label: '作品' },
  { href: '#notes', label: '自述' },
  { href: '#visit', label: '观展' },
]

/* 图标与插画。SVG 里的色值全部出自色板，见 DESIGN.md「插画与图像」。 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 一条很长的细箭头 */
function Arrow() {
  return (
    <svg viewBox="0 0 48 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <path d="M0 6h44" />
      <path d="M38 1.5L45.5 6 38 10.5" />
    </svg>
  )
}

/** 空画框：墙上只有一个挂钉 */
function FrameIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M22 4v4" />
      <rect x="10" y="8" width="24" height="28" />
    </svg>
  )
}

/** 空房间的主视觉：窗、床、一把椅，被切成三块错位的矩形 */
function RoomScene() {
  return (
    <svg viewBox="0 0 880 640" role="img" aria-label="空房间：一扇窗、一张床、一把椅子，细线勾成的冷灰房间，画面碎成三块错位的矩形">
      <defs>
        <radialGradient id="cold-solitude-fog" cx="0.64" cy="0.22" r="0.8">
          <stop offset="0" stopColor="#FAFBFB" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FAFBFB" stopOpacity="0" />
        </radialGradient>
        <clipPath id="cold-solitude-frag-a">
          <rect x="0" y="0" width="31.6%" height="100%" />
        </clipPath>
        <clipPath id="cold-solitude-frag-b">
          <rect x="33%" y="0" width="33.6%" height="100%" />
        </clipPath>
        <clipPath id="cold-solitude-frag-c">
          <rect x="68%" y="0" width="32%" height="100%" />
        </clipPath>
        {/* 整间房间只画一次，三块碎片各取所需 */}
        <g id="cold-solitude-room">
          {/* 墙 */}
          <rect width="880" height="640" fill="#F1F4F5" />
          {/* 地面线，画到一半就停 */}
          <path d="M24 472H368M404 472H700M744 472H856" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          {/* 门，虚掩着，有一条边没画完 */}
          <path d="M52 472V180H124V472" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <polygon points="52,180 88,198 88,468 52,472" fill="#FAFBFB" />
          <path d="M52 180L88 198M88 198V468" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <circle cx="82" cy="330" r="2.5" fill="#5A6A72" />
          {/* 窗，左上那一格最冷 */}
          <rect x="132" y="88" width="216" height="256" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.5" />
          <rect x="133" y="89" width="107" height="127" fill="#DCE5EA" />
          <path d="M240 88V344M132 216H348" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M116 344H364" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M124 352H356" stroke="#D3DADD" fill="none" />
          {/* 从窗里进来的光 */}
          <path d="M186 366L296 468M242 366L352 468" stroke="#D3DADD" fill="none" />
          {/* 一把椅 */}
          <path d="M492 318V404M480 318V404M480 318H492" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M412 404H500" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M416 404V472M492 404V472" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M416 448H492" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          {/* 地上唯一一本暗红的书 */}
          <rect x="398" y="462" width="38" height="9" fill="#8A3B3E" />
          {/* 床，被子掀开一半 */}
          <rect x="568" y="402" width="252" height="26" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.25" />
          <rect x="652" y="402" width="168" height="26" fill="#E8ECEE" />
          <path d="M652 402V428" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <rect x="586" y="384" width="56" height="18" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.25" />
          <rect x="560" y="428" width="268" height="8" fill="#DCE1E4" />
          <path d="M576 436V472M812 436V472" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          {/* 一根吊线，灯泡没有亮 */}
          <path d="M536 0V96" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <circle cx="536" cy="104" r="7" fill="none" stroke="#5A6A72" strokeWidth="1.5" />
          {/* 雾 */}
          <rect width="880" height="640" fill="url(#cold-solitude-fog)" />
        </g>
      </defs>
      <g clipPath="url(#cold-solitude-frag-a)">
        <use href="#cold-solitude-room" transform="translate(0 -16)" />
      </g>
      <g clipPath="url(#cold-solitude-frag-b)">
        <use href="#cold-solitude-room" transform="translate(0 12)" />
      </g>
      <g clipPath="url(#cold-solitude-frag-c)">
        <use href="#cold-solitude-room" transform="translate(0 -7)" />
      </g>
    </svg>
  )
}

/** 作品一：六点的窗，碎成两块 */
function WindowSketch() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="清晨的窗：窗帘缝里漏进一条灰蓝的光，画面碎成两块错位的矩形">
      <defs>
        <clipPath id="cold-solitude-w1-a">
          <rect x="0" y="0" width="50%" height="100%" />
        </clipPath>
        <clipPath id="cold-solitude-w1-b">
          <rect x="52.5%" y="0" width="47.5%" height="100%" />
        </clipPath>
        <g id="cold-solitude-w1-room">
          <rect width="480" height="360" fill="#F1F4F5" />
          <rect x="150" y="70" width="180" height="210" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.5" />
          <rect x="151" y="71" width="89" height="104" fill="#DCE5EA" />
          <path d="M240 70V280M150 175H330" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M346 62C340 128 352 208 344 296" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M132 280H348" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M40 320H210M246 320H440" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
        </g>
      </defs>
      <g clipPath="url(#cold-solitude-w1-a)">
        <use href="#cold-solitude-w1-room" transform="translate(0 -10)" />
      </g>
      <g clipPath="url(#cold-solitude-w1-b)">
        <use href="#cold-solitude-w1-room" transform="translate(0 8)" />
      </g>
    </svg>
  )
}

/** 作品二：一个人吃饭，碎成两块 */
function TableSketch() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="傍晚的餐桌：一副碗筷、一只杯子，旁边的椅子空着，画面碎成两块错位的矩形">
      <defs>
        <clipPath id="cold-solitude-w2-a">
          <rect x="0" y="0" width="53%" height="100%" />
        </clipPath>
        <clipPath id="cold-solitude-w2-b">
          <rect x="55.5%" y="0" width="44.5%" height="100%" />
        </clipPath>
        <g id="cold-solitude-w2-room">
          <rect width="480" height="360" fill="#F1F4F5" />
          {/* 一盏没有点亮的灯 */}
          <path d="M258 0V96" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M238 96H278L268 114H248Z" fill="#E8ECEE" stroke="#5A6A72" strokeWidth="1.5" />
          {/* 一张桌 */}
          <path d="M120 194H360" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M136 194V298M344 194V298" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M136 248H344" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          {/* 一只碗，一只杯 */}
          <path d="M198 178h40c0 9-9 16-20 16s-20-7-20-16z" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.25" />
          <rect x="298" y="168" width="16" height="26" fill="none" stroke="#5A6A72" strokeWidth="1.25" />
          {/* 旁边空着的椅 */}
          <path d="M392 298V172" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M392 222H436M430 222V298" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M398 266H428" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M60 298H240M276 298H420" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
        </g>
      </defs>
      <g clipPath="url(#cold-solitude-w2-a)">
        <use href="#cold-solitude-w2-room" transform="translate(0 8)" />
      </g>
      <g clipPath="url(#cold-solitude-w2-b)">
        <use href="#cold-solitude-w2-room" transform="translate(0 -10)" />
      </g>
    </svg>
  )
}

/** 作品三：走廊尽头的光，碎成两块 */
function CorridorSketch() {
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="夜晚的走廊：灯关到只剩尽头一扇亮着的门，画面碎成两块错位的矩形">
      <defs>
        <clipPath id="cold-solitude-w3-a">
          <rect x="0" y="0" width="55.8%" height="100%" />
        </clipPath>
        <clipPath id="cold-solitude-w3-b">
          <rect x="60.8%" y="0" width="39.2%" height="100%" />
        </clipPath>
        <g id="cold-solitude-w3-room">
          <rect width="480" height="360" fill="#F1F4F5" />
          <path d="M20 44V316M460 44V316" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
          <path d="M20 44L292 120M460 44L364 120" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <path d="M20 316L292 260M460 316L364 260" stroke="#8E9EA5" strokeWidth="1.25" fill="none" />
          <rect x="292" y="120" width="72" height="140" fill="#E8ECEE" stroke="#5A6A72" strokeWidth="1.25" />
          <rect x="316" y="150" width="24" height="110" fill="#FAFBFB" stroke="#5A6A72" strokeWidth="1.5" />
          <polygon points="316,260 340,260 368,316 300,316" fill="#E4EAEC" />
          <path d="M20 316H200M236 316H460" stroke="#5A6A72" strokeWidth="1.5" fill="none" />
        </g>
      </defs>
      <g clipPath="url(#cold-solitude-w3-a)">
        <use href="#cold-solitude-w3-room" transform="translate(0 -8)" />
      </g>
      <g clipPath="url(#cold-solitude-w3-b)">
        <use href="#cold-solitude-w3-room" transform="translate(0 6)" />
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
          <span className="brand-mark" aria-hidden="true" />
          空房间
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button variant="ghost" small href="#reserve" className="nav-cta">
          预约看展
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" className="menu-cta">
            预约看展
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
        <p className="kicker">独居影像志 · Online Exhibition</p>
        <h1>一个人住的第七年。</h1>
        <p className="lede">
          七个房间，七段独处的时辰。
          <br />
          照片不说话。它们只是待在那里。
        </p>
        <a className="drift-link" href="#works">
          去看作品
          <Arrow />
        </a>
      </div>
      <figure className="hero-art">
        <RoomScene />
        <span className="mist" aria-hidden="true" />
      </figure>
    </section>
  )
}

const WORKS = [
  {
    id: 'window',
    no: '01',
    title: '六点的窗',
    note: '天没亮透，窗帘缝里先漏进来一条灰蓝。',
    tags: ['清晨', '卧室'],
    Art: WindowSketch,
  },
  {
    id: 'table',
    no: '02',
    title: '一个人吃饭',
    note: '一副碗筷。灶台上还剩半顿的动静。',
    tags: ['厨房', '傍晚'],
    Art: TableSketch,
  },
  {
    id: 'corridor',
    no: '03',
    title: '走廊尽头的光',
    note: '灯关到只剩一盏。路反而看清楚了。',
    tags: ['夜晚', '走廊'],
    Art: CorridorSketch,
  },
]

function Works() {
  return (
    <section className="works wrap" id="works">
      <div className="rule" aria-hidden="true" />
      {WORKS.map(({ Art, ...work }) => (
        <article className="work" key={work.id}>
          <div className="work-head">
            <h2>{work.title}</h2>
            <span className="no">{work.no}</span>
          </div>
          <figure className="work-art">
            <Art />
          </figure>
          <p className="work-note">{work.note}</p>
          <div className="work-tags">
            {work.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </div>
        </article>
      ))}
    </section>
  )
}

function Notes() {
  return (
    <section className="notes wrap" id="notes">
      <div className="rule" aria-hidden="true" />
      <div className="notes-body">
        <p className="kicker">自述 · Notes</p>
        <p>拍照第七年，家里还是一把椅子，一张床，一扇窗。东西少，不是穷干净。是留给回声用的。</p>
        <p className="is-faint">下一张还没拍。窗台上那杯水凉了又添，添了又凉。光走了一圈，又回到六点——</p>
      </div>
    </section>
  )
}

const SHOWS = [
  ['12月14日', '线上 · 东厅', '早场'],
  ['12月15日', '线上 · 西厅', '午场'],
  ['12月21日', '线上 · 东厅', '晚场'],
]

function Schedule() {
  return (
    <section className="schedule wrap" id="visit">
      <div className="section-bar">
        <p className="kicker">观展信息 · Visit</p>
        <span className="no">04</span>
      </div>
      <h2 className="section-title">三个场次，都在线上。</h2>
      <div className="schedule-body">
        <div className="board">
          <Table head={['日期', '地点', '场次']} body={SHOWS} />
        </div>
        <Card className="printing">
          <p className="kicker">03 号房间</p>
          <Empty>
            <FrameIcon />
            <p className="t-body">还在冲洗。</p>
          </Empty>
          <Skeleton width="82%" />
          <Skeleton width="58%" />
          <p className="printing-note">印出来之前，先在这里等一会儿。</p>
        </Card>
      </div>
    </section>
  )
}

function Reserve() {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!sent) return
    const timer = setTimeout(() => setSent(false), 3200)
    return () => clearTimeout(timer)
  }, [sent])

  return (
    <section className="reserve wrap" id="reserve">
      <div className="section-bar">
        <p className="kicker">预约 · Reservation</p>
        <span className="no">05</span>
      </div>
      <h2 className="section-title">留一位。</h2>
      <Card className="reserve-card">
        <form className="reserve-form" onSubmit={(event) => event.preventDefault()}>
          <Field label="姓名" placeholder="怎么称呼都可以" />
          <Field label="邮箱" type="email" placeholder="name@example.com" helper="确认信会寄到这里。只寄这一封。" />
          <Check type="checkbox">我独自前来</Check>
          <Alert tone="info">看展不聊天。灯很暗，请慢慢走。</Alert>
          <div className="reserve-actions">
            <Button variant="secondary" onClick={() => setSent(true)}>
              提交预约
            </Button>
            {sent && <Toast>已收到。房间给你留着。</Toast>}
          </div>
        </form>
      </Card>
    </section>
  )
}

function Voice() {
  return (
    <section className="voice wrap">
      <div className="rule" aria-hidden="true" />
      <figure className="voice-body">
        <blockquote>看完出门，我在门口站了一会儿。说不清为什么。</blockquote>
        <figcaption>一位看完上一期的人</figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap">
      <div className="rule" aria-hidden="true" />
      <div className="cta-body">
        <h2>一个人来看，也没关系。</h2>
        <p className="lede">预约不需要理由。来了，就给你留一盏灯。</p>
        <Button href="#reserve">预约看展</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="rule" aria-hidden="true" />
      <p className="colophon">© 2026 空房间 · 独居影像志 —— 灯留着，人随意。</p>
    </footer>
  )
}

export default function Example() {
  return (
    <article data-surface data-style="cold-solitude">
      <SiteNav />
      <main>
        <Hero />
        <Works />
        <Notes />
        <Schedule />
        <Reserve />
        <Voice />
        <Cta />
      </main>
      <Footer />
    </article>
  )
}
