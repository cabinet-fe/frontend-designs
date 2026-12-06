import './example.css'
import { Alert, Avatar, Button, Card, Chip, Field, Menu, Progress, Switch, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#rerun', label: '本周重映' },
  { href: '#ticket', label: '票根' },
  { href: '#schedule', label: '排片' },
  { href: '#subscribe', label: '订阅' },
]

export default function Example() {
  return (
    <article data-surface data-style="old-film">
      <SiteNav />
      <main>
        <Hero />
        <ReRun />
        <Ticketing />
        <Schedule />
        <Quote />
        <Cta />
      </main>
      <Footer />
    </article>
  )
}

/* 图标与插画 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 幕帘：两侧各挂一幅，右幅是左幅的镜像 */
const DRAPE = (
  <g>
    <path d="M402 112q-26 170 -4 344l56 0q-20 -172 -8 -344z" fill="#8C3A22" />
    <path d="M414 120q-12 165 -3 330" fill="none" stroke="#6E2C1A" strokeWidth="5" />
    <path d="M434 118q-8 165 -2 332" fill="none" stroke="#A3492A" strokeWidth="4" />
    <path d="M448 120q-4 165 -1 334" fill="none" stroke="#6E2C1A" strokeWidth="3" />
  </g>
)

/** 座椅：三排，越靠前越暗，最后两排只剩剪影 */
const SEAT_ROWS = [
  { y: 498, fill: '#A3492A', count: 10, pitch: 96 },
  { y: 550, fill: '#8C3A22', count: 9, pitch: 100 },
  { y: 602, fill: '#5A2416', count: 8, pitch: 104 },
]

/** 尘埃光点：在光柱里上浮、消散 */
const MOTES: [number, number, number][] = [
  [210, 160, 2.4],
  [268, 236, 2],
  [330, 198, 3],
  [412, 296, 2],
  [516, 258, 2.4],
  [604, 326, 2],
  [700, 276, 2.6],
  [762, 214, 2],
  [482, 178, 1.8],
  [646, 148, 2],
]

/** 放映厅：光锥、幕布、丝绒座椅、出口灯牌 */
function Auditorium() {
  return (
    <svg
      className="hall"
      viewBox="0 0 1200 660"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="放映厅：一束光从放映窗打在幕布上，成排的铁锈红座椅坐在暗处，墙角亮着出口灯牌"
    >
      <defs>
        <linearGradient id="old-film-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F1E0" />
          <stop offset="1" stopColor="#E2D3AC" />
        </linearGradient>
        <linearGradient id="old-film-beam" gradientUnits="userSpaceOnUse" x1="130" y1="105" x2="820" y2="420">
          <stop offset="0" stopColor="#E4CB80" stopOpacity="0.5" />
          <stop offset="1" stopColor="#E4CB80" stopOpacity="0.07" />
        </linearGradient>
        <clipPath id="old-film-screenclip">
          <rect x="450" y="184" width="420" height="252" rx="3" />
        </clipPath>
      </defs>

      {/* 厅壁与壁面装饰线 */}
      <rect width="1200" height="660" fill="#282115" />
      <rect width="330" height="660" fill="#221A10" />
      <rect x="870" width="330" height="660" fill="#221A10" />
      <g stroke="#EFE5CD" opacity=".07" strokeWidth="2" fill="none">
        <path d="M64 60V600M104 60V600M144 60V600" />
        <path d="M1056 60V600M1096 60V600M1136 60V600" />
      </g>

      {/* 幕布 */}
      <rect x="436" y="170" width="448" height="280" rx="6" fill="#1E170D" />
      <rect x="450" y="184" width="420" height="252" rx="3" fill="url(#old-film-screen)" />
      <g clipPath="url(#old-film-screenclip)">
        <ellipse cx="660" cy="300" rx="200" ry="118" fill="#E4CB80" opacity=".22" />
      </g>

      {/* 幕帘与檐口 */}
      {DRAPE}
      <g transform="translate(1200 0) scale(-1 1)">{DRAPE}</g>
      <rect x="386" y="110" width="548" height="24" rx="5" fill="#B65B31" />

      {/* 光锥 */}
      <polygon className="beam" points="106,96 138,104 852,416 470,430" fill="url(#old-film-beam)" />

      {/* 放映窗 */}
      <rect x="84" y="74" width="64" height="34" rx="4" fill="#1E170D" />
      <rect x="94" y="84" width="44" height="14" rx="2" fill="#E4CB80" />

      {/* 台口与地面 */}
      <rect x="360" y="450" width="600" height="36" fill="#1E170D" />
      <rect y="486" width="1200" height="174" fill="#221A10" />

      {/* 座椅：一排一块的丝绒靠背，越靠前越暗 */}
      {SEAT_ROWS.map((row) => (
        <g key={row.y}>
          {Array.from({ length: row.count }, (_, i) => {
            const x = Math.round((1200 - ((row.count - 1) * row.pitch + 68)) / 2) + i * row.pitch
            return <rect key={i} x={x} y={row.y} width="68" height="44" rx="10" fill={row.fill} />
          })}
        </g>
      ))}

      {/* 尘埃光点 */}
      <g>
        {MOTES.map(([cx, cy, r], i) => (
          <circle key={i} className="mote" cx={cx} cy={cy} r={r} fill="#EFE5CD" />
        ))}
      </g>

      {/* 出口灯牌 */}
      <g className="exit">
        <rect x="1008" y="120" width="104" height="50" rx="9" fill="none" stroke="#3A7266" opacity=".35" />
        <rect x="1016" y="128" width="88" height="36" rx="4" fill="#2F6459" stroke="#3A7266" strokeWidth="2" />
        <text x="1060" y="154" textAnchor="middle" fill="#EFE5CD" fontSize="19">出口</text>
      </g>
    </svg>
  )
}

/** 画格剪景：春园 */
function GardenMotif() {
  return (
    <svg viewBox="0 0 200 120" role="img" aria-label="剪景：废园的断墙上探出一枝春花">
      <circle cx="34" cy="24" r="9" fill="#E4CB80" />
      <path d="M18 104V44l22-8 14 6 18-10 20 8 14-4 16 6 18-6v68z" fill="#DCCCA6" />
      <path d="M52 104l8-22-6-14M96 104l6-18" fill="none" stroke="#6C5840" strokeWidth="2" />
      <path d="M120 44q26-18 48-16m-30 8q10 6 22 4" fill="none" stroke="#5E6C30" strokeWidth="3" strokeLinecap="round" />
      <g fill="#A3492A">
        <circle cx="152" cy="26" r="4.5" />
        <circle cx="168" cy="24" r="4" />
        <circle cx="160" cy="34" r="3.5" />
      </g>
      <path d="M8 104h184" stroke="#6C5840" strokeWidth="2" />
    </svg>
  )
}

/** 画格剪景：喇叭与音符 */
function HornMotif() {
  return (
    <svg viewBox="0 0 200 120" role="img" aria-label="剪景：老喇叭与飘出的音符">
      <path d="M28 42q10 14 0 28M42 34q14 20 0 40" fill="none" stroke="#6C5840" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="57" r="5" fill="#8C3A22" />
      <rect x="60" y="52" width="60" height="10" rx="5" fill="#B65B31" />
      <g fill="#8C3A22">
        <rect x="78" y="42" width="5" height="10" rx="2" />
        <rect x="89" y="42" width="5" height="10" rx="2" />
        <rect x="100" y="42" width="5" height="10" rx="2" />
      </g>
      <path d="M118 46c18-10 32-14 46-14-3 16-3 32 0 48-14 0-28-4-46-14z" fill="#B65B31" />
      <g fill="#2C2214">
        <circle cx="88" cy="28" r="4" />
        <rect x="90.5" y="10" width="2.5" height="18" />
        <circle cx="106" cy="20" r="4" />
        <rect x="108.5" y="2" width="2.5" height="18" />
      </g>
    </svg>
  )
}

/** 画格剪景：渔火 */
function BoatMotif() {
  return (
    <svg viewBox="0 0 200 120" role="img" aria-label="剪景：雾里的渔船与水面渔火">
      <circle cx="44" cy="30" r="10" fill="#E4CB80" />
      <path d="M96 34q22 10 20 26H98z" fill="#8C3A22" />
      <path d="M96 34V66" stroke="#5A2416" strokeWidth="3" />
      <path d="M74 66h44l-8 16h-28z" fill="#5A2416" />
      <path d="M14 94q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#2F6459" strokeWidth="3" strokeLinecap="round" />
      <path d="M36 104h16M146 104h12" stroke="#E4CB80" strokeWidth="2" opacity=".6" />
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <span className="plaque">大光明</span>
          <span className="brand-sub">大光明电影院</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#ticket" small className="nav-cta">
          购票
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#ticket" className="menu-cta">
            购票
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="stage">
        <Auditorium />
        <div className="stage-copy">
          <p className="eyebrow">今夜放映</p>
          <h1>回到放映厅。</h1>
          <Button href="#schedule">看排片</Button>
        </div>
      </div>
    </section>
  )
}

const FILMS = [
  {
    title: '小城之春',
    meta: '一九四八 · 费穆',
    note: '一座废园，两个人，五天的春风。',
    tags: ['修复版', '胶片放映'],
    art: <GardenMotif />,
  },
  {
    title: '马路天使',
    meta: '一九三七 · 袁牧之',
    note: '喇叭声里的上海街头。',
    tags: ['修复版'],
    art: <HornMotif />,
  },
  {
    title: '渔光曲',
    meta: '一九三四 · 蔡楚生',
    note: '雾里的渔歌，中国电影的幼年。',
    tags: ['胶片放映'],
    art: <BoatMotif />,
  },
]

function ReRun() {
  return (
    <section className="rerun wrap" id="rerun">
      <header className="section-head">
        <p className="eyebrow">本周重映</p>
        <h2>胶片会旧，故事不会。</h2>
        <p className="lede">三部修复经典，原声原幅，本厅只放胶片。</p>
      </header>
      <div className="strip">
        {FILMS.map((film) => (
          <Card key={film.title} hover className="frame">
            <figure className="frame-art">{film.art}</figure>
            <h3 className="frame-title">{film.title}</h3>
            <p className="frame-meta">{film.meta}</p>
            <p className="frame-note">{film.note}</p>
            <div className="frame-tags">
              {film.tags.map((tag) => (
                <Chip key={tag} variant={tag === '修复版' ? 'highlight' : 'default'}>
                  {tag}
                </Chip>
              ))}
            </div>
            <Button href="#ticket" variant="secondary" small>
              购票
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}

function TicketCard() {
  return (
    <Card className="ticket">
      <div className="ticket-main">
        <div className="ticket-head">
          <Chip variant="highlight">今晚 19:30</Chip>
          <span className="ticket-hall">一号厅</span>
        </div>
        <p className="ticket-title">小城之春</p>
        <dl className="ticket-info">
          <div>
            <dt>座位</dt>
            <dd>7 排 9 座</dd>
          </div>
          <div>
            <dt>场次</dt>
            <dd>今晚 19:30</dd>
          </div>
          <div>
            <dt>票类</dt>
            <dd>全票 · 胶片场</dd>
          </div>
        </dl>
        <div className="ticket-remind">
          <Switch defaultChecked aria-label="开场前提醒我" />
          <span>开场前一刻钟提醒我</span>
        </div>
      </div>
      <div className="ticket-stub">
        <span className="ticket-no">NO. 1933-0842</span>
        <span className="ticket-barcode" aria-hidden="true" />
        <span className="ticket-keep">存根 · 请留好</span>
      </div>
    </Card>
  )
}

function Ticketing() {
  return (
    <section className="ticketing wrap" id="ticket">
      <header className="section-head">
        <p className="eyebrow">今夜的票</p>
        <h2>座位留好了。</h2>
        <p className="lede">取一张票根，开场前在门房核对。</p>
      </header>
      <div className="duo">
        <TicketCard />
        <aside className="notes">
          <h3>观影须知</h3>
          <ul className="notes-list">
            <li>请提早十五分钟入场</li>
            <li>放映期间请勿使用闪光灯</li>
            <li>本厅为胶片放映，中途不设暂停</li>
            <li>散场请自观众出口慢行离场</li>
          </ul>
          <Alert tone="info">胶片场次座位有限，建议提早购票。</Alert>
          <Toast>已出票 · NO. 1933-0842</Toast>
        </aside>
      </div>
    </section>
  )
}

const SHOWS = [
  ['14:00', '一号厅', '小城之春', '余座充足'],
  ['16:30', '二号厅', '马路天使', '余座不多'],
  ['19:30', '一号厅', '小城之春', '余座无多'],
  ['21:15', '二号厅', '渔光曲', '有余座'],
]

function Schedule() {
  return (
    <section className="schedule wrap" id="schedule">
      <header className="section-head">
        <p className="eyebrow">排片表</p>
        <h2>今日四场。</h2>
      </header>
      <Tabs items={['今日', '明日', '周末']} className="schedule-tabs" />
      <Table head={['时间', '影厅', '片名', '余座']} body={SHOWS} />
      <div className="schedule-note">
        <Progress value={30} className="schedule-progress" />
        <p className="t-caption">今晚 19:30 场余座约三成，建议提早购票。</p>
      </div>
      <Alert tone="success">明日重映《马路天使》，排片已上墙。</Alert>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <blockquote>「三十多年了，我还是爱坐第七排。幕布一亮，整条街都安静了。」</blockquote>
        <figcaption>
          <Avatar>陈</Avatar>
          <span>陈伯 · 老观众</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="subscribe">
      <div className="cta-panel">
        <p className="eyebrow">排片通信</p>
        <h2>下周的排片，先寄给你。</h2>
        <p className="cta-copy">每周一封，只写排片与修复的消息，不催不扰。</p>
        <div className="cta-form">
          <Field label="邮箱" type="email" placeholder="you@example.com" helper="只谈电影，随时可退订。" />
          <Button>订阅排片</Button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <span className="plaque">大光明</span>
          <p>自一九三三年，灯亮了又暗，幕布一直都在。</p>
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
      </div>
      <p className="colophon wrap">散场慢走，欢迎下次光临。© 2026 大光明电影院</p>
    </footer>
  )
}
