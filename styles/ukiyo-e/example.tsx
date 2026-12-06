import { useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Empty, Field, Menu, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#season', label: '本季' },
  { href: '#booking', label: '预约' },
  { href: '#year', label: '四季' },
]

export default function Example() {
  return (
    <article data-surface data-style="ukiyo-e">
      <SiteNav />
      <main>
        <Hero />
        <div className="wave-band" aria-hidden="true" />
        <SeasonMenu />
        <Booking />
        <Year />
        <Notice />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">青浪 · 滨町的江户前料理与和菓子</p>
    </article>
  )
}

/* 小图案与版画 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 版画《青浪》：赤日从浪头后面升起，富士雪顶远远立在左边，一道大浪占满右侧、泡沫爪翻落。全站的视觉锚点 */
function WaveArt() {
  return (
    <svg
      className="art"
      viewBox="0 0 1160 640"
      role="img"
      aria-label="版画《青浪》：朱赤的日轮从浪头后面升起，富士山靛蓝带雪远远立在左边的海平线上，一道普鲁士蓝的大浪占满右边，白色的泡沫爪翻落在浪面上"
    >
      <defs>
        {/* 全站唯一允许的晕染：浪头蓝色从深到浅过渡一指宽 */}
        <linearGradient id="ukiyo-e-bokashi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#173C60" />
          <stop offset="0.55" stopColor="#1F4E79" />
          <stop offset="1" stopColor="#1F4E79" />
        </linearGradient>
      </defs>

      {/* 赤日（从浪头后面升起）与飞鸟（富士山上方的天际） */}
      <circle cx="1042" cy="66" r="40" fill="#B8402A" />
      <g fill="none" stroke="#332E27" strokeWidth="2.5" strokeLinecap="round">
        <path d="M235 105q8-10 16 0q8-10 16 0" />
        <path d="M285 88q7-9 14 0q7-9 14 0" />
        <path d="M320 125q6-8 12 0q6-8 12 0" />
      </g>

      {/* 霞形云：藤紫横过左上天际，黄土压在富士山脚前 */}
      <g className="cloud cloud-a">
        <path d="M350 98L350 90L402 90L402 78L462 78L462 66L524 66L524 60L580 60L580 98Z" fill="#9A87B5" />
      </g>
      <g className="cloud cloud-b">
        <path d="M190 266L190 258L238 258L238 246L294 246L294 238L350 238L350 266Z" fill="#C0973C" />
      </g>

      {/* 海与富士：地平线高高横过，雪山立在左边远处 */}
      <rect x="0" y="300" width="1160" height="340" fill="#D8E1E9" />
      <path d="M130 300L238 184Q270 162 296 162Q322 162 354 184L430 300Z" fill="#223A70" />
      <path
        d="M210 218L244 180Q286 164 318 180L350 216L336 228L324 218L310 230L296 220L282 232L268 222L254 234L240 224L228 232Z"
        fill="#F8F3E5"
      />

      {/* 大浪：靛色背版先铺，普鲁士蓝前版压上，浪头高过赤日、占满右边 */}
      <path
        d="M1160 640L1160 156C1096 96 996 74 906 84C836 92 780 118 736 152C668 204 620 262 548 306C462 358 366 396 300 464C240 526 200 590 150 640Z"
        fill="#223A70"
      />
      <path
        d="M1160 640L1160 210C1100 156 1014 130 930 140C864 148 812 172 772 204C708 254 662 310 594 352C512 402 420 438 356 502C300 558 268 600 254 640Z"
        fill="url(#ukiyo-e-bokashi)"
      />

      {/* 浪冠泡沫边：一列圆浮沫沿浪脊排开，一直落到浪肩 */}
      <g fill="#F8F3E5" stroke="#332E27" strokeWidth="2.5">
        <circle cx="1150" cy="150" r="15" />
        <circle cx="1112" cy="124" r="14" />
        <circle cx="1074" cy="104" r="14" />
        <circle cx="1034" cy="90" r="13" />
        <circle cx="994" cy="82" r="13" />
        <circle cx="952" cy="78" r="12" />
        <circle cx="910" cy="80" r="12" />
        <circle cx="868" cy="88" r="11" />
        <circle cx="830" cy="96" r="11" />
        <circle cx="794" cy="110" r="10" />
        <circle cx="760" cy="126" r="10" />
        <circle cx="728" cy="146" r="9" />
        <circle cx="698" cy="170" r="9" />
        <circle cx="668" cy="198" r="8" />
      </g>

      {/* 泡沫爪：三只卷头的浪舌从浪脊翻落，一只比一只小，悬在浪面上方 */}
      <g fill="#F8F3E5" stroke="#332E27" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M0 0C10 -32 0 -64 -28 -84C-60 -106 -104 -108 -138 -90C-170 -74 -194 -44 -204 -12C-210 8 -208 26 -198 38C-192 46 -182 48 -174 42C-166 36 -164 26 -170 20C-172 30 -180 36 -188 32C-194 22 -194 10 -188 -2C-176 -28 -154 -48 -126 -58C-98 -68 -66 -64 -44 -48C-22 -34 -8 -18 0 0Z" />
        <path
          d="M0 0C10 -32 0 -64 -28 -84C-60 -106 -104 -108 -138 -90C-170 -74 -194 -44 -204 -12C-210 8 -208 26 -198 38C-192 46 -182 48 -174 42C-166 36 -164 26 -170 20C-172 30 -180 36 -188 32C-194 22 -194 10 -188 -2C-176 -28 -154 -48 -126 -58C-98 -68 -66 -64 -44 -48C-22 -34 -8 -18 0 0Z"
          transform="translate(620 270) scale(0.72)"
        />
        <path
          d="M0 0C10 -32 0 -64 -28 -84C-60 -106 -104 -108 -138 -90C-170 -74 -194 -44 -204 -12C-210 8 -208 26 -198 38C-192 46 -182 48 -174 42C-166 36 -164 26 -170 20C-172 30 -180 36 -188 32C-194 22 -194 10 -188 -2C-176 -28 -154 -48 -126 -58C-98 -68 -66 -64 -44 -48C-22 -34 -8 -18 0 0Z"
          transform="translate(520 360) scale(0.5)"
        />
      </g>

      {/* 散落的小泡沫 */}
      <g fill="#F8F3E5" stroke="#332E27" strokeWidth="2">
        <circle cx="700" cy="240" r="9" />
        <circle cx="640" cy="290" r="8" />
        <circle cx="580" cy="340" r="8" />
        <circle cx="760" cy="190" r="7" />
        <circle cx="520" cy="380" r="7" />
        <circle cx="470" cy="430" r="7" />
      </g>

      {/* 浪面上的余沫线 */}
      <g fill="none" stroke="#F8F3E5" strokeWidth="3" strokeLinecap="round">
        <path d="M900 360C860 380 816 386 780 378" />
        <path d="M700 470C650 490 596 494 552 486" />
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
          <span className="brand-seal" aria-hidden="true">浪</span>
          青浪
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#booking" small className="nav-cta">
          预约
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#booking" className="menu-cta">
            预约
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
        <div className="hero-title">
          <p className="kicker">滨町 · 江户前料理与和菓子</p>
          <h1>浪是旧浪，鲜是当日。</h1>
        </div>
        <div className="hero-side">
          <p className="lede">
            午市一副押卷，晚市三分刺身，临走带一盒落雁。
            <br />
            今天的鱼只卖今天，卖完就收炉。
          </p>
          <div className="hero-actions">
            <Button href="#booking">预约今日座位</Button>
            <Button variant="ghost" href="#season">
              看本季三品
            </Button>
          </div>
        </div>
      </div>

      <figure className="hero-art">
        <WaveArt />
        <aside className="hero-slip">
          <strong>青浪</strong>
          <span>江户前 与 和菓子</span>
        </aside>
      </figure>
    </section>
  )
}

/** 区块头：一枚竖排小签 + 标题 */
function SecHead({ sign, title, note }: { sign: string; title: string; note?: string }) {
  return (
    <header className="sec-head">
      <span className="sec-sign" aria-hidden="true">
        {sign}
      </span>
      <div>
        <h2>{title}</h2>
        {note && <p className="sec-note">{note}</p>}
      </div>
    </header>
  )
}

const DISHES = [
  {
    name: '真鲷昆布渍',
    copy: '鸣门的真鲷用昆布裹上一夜，肉质收紧，蘸一点橘醋就够。',
    price: '¥1,600',
    note: '寒月的鲷最肥',
    chip: { label: '季限定', highlight: true },
  },
  {
    name: '青海波卷',
    copy: '半支押寿司：寒鰆、紫苏与醋饭压成方条，切面正好一道浪。',
    price: '¥700',
    note: '午市限定的半支份',
    chip: { label: '冬', highlight: false },
  },
  {
    name: '浪花落雁',
    copy: '菊花型的落雁十六枚，豆粉与黑糖两味，配一盏焙茶上。',
    price: '¥420',
    note: '与茶同上，可带走',
    chip: { label: '和菓子', highlight: false },
  },
]

function SeasonMenu() {
  return (
    <section className="season wrap" id="season">
      <SecHead sign="季" title="本季的三品" note="一月 · 寒仲" />
      <div className="menu-grid">
        {DISHES.map((dish) => (
          <Card hover className="tanzaku menu-card" key={dish.name}>
            <div className="menu-head">
              <Chip variant={dish.chip.highlight ? 'highlight' : 'default'}>{dish.chip.label}</Chip>
            </div>
            <h3>{dish.name}</h3>
            <p>{dish.copy}</p>
            <div className="menu-foot">
              <span className="menu-price">{dish.price}</span>
              <span className="menu-note">{dish.note}</span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Booking() {
  return (
    <section className="booking wrap" id="booking">
      <SecHead sign="约" title="预约与今日小票" note="午市晚市各一轮，坐满即止" />
      <div className="booking-grid">
        <Card className="tanzaku booking-card">
          <div className="booking-head">
            <p className="kicker">席次预约</p>
            <Tabs items={['午市', '晚市']} />
          </div>
          <div className="booking-fields">
            <Field label="日期" type="date" helper="周一定休" />
            <Field label="人数" type="number" min={1} max={8} defaultValue={2} helper="包间四位起" />
          </div>
          <Check type="checkbox">需要包间（四位起，另收席料）</Check>
          <Alert tone="info">窗边席位需当日现场候位，不进预约。</Alert>
          <Button className="booking-submit">预约座位</Button>
        </Card>

        <Card className="tanzaku ticket-card">
          <div className="ticket-head">
            <p className="kicker">今日小票</p>
            <Chip variant="highlight">腊月</Chip>
          </div>
          <Table
            head={['品目', '数', '金额']}
            body={[
              ['真鲷昆布渍', '一份', '¥1,600'],
              ['青海波卷 半支', '一', '¥700'],
              ['浪花落雁 三入', '一盒', '¥420'],
            ]}
          />
          <p className="ticket-sum">
            <span>合计</span>
            <span className="ticket-amount">¥2,720</span>
          </p>
          <Toast>已收银，票根请收好。</Toast>
        </Card>
      </div>
    </section>
  )
}

/* 四季：各一句菜单话 + 一枚小图案 */

function SakuraMotif() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <g fill="#9A87B5">
        <ellipse cx="22" cy="11" rx="6.5" ry="10" />
        <ellipse cx="22" cy="11" rx="6.5" ry="10" transform="rotate(72 22 22)" />
        <ellipse cx="22" cy="11" rx="6.5" ry="10" transform="rotate(144 22 22)" />
        <ellipse cx="22" cy="11" rx="6.5" ry="10" transform="rotate(216 22 22)" />
        <ellipse cx="22" cy="11" rx="6.5" ry="10" transform="rotate(288 22 22)" />
      </g>
      <circle cx="22" cy="22" r="4" fill="#C0973C" />
    </svg>
  )
}

function SeigaihaMotif() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <g fill="none" stroke="#1F4E79" strokeWidth="2.5">
        <path d="M-2 42A16 16 0 0 1 30 42" />
        <path d="M4 42A10 10 0 0 1 24 42" />
        <path d="M9 42A4.5 4.5 0 0 1 18 42" />
        <path d="M14 36A16 16 0 0 1 46 36" />
        <path d="M20 36A10 10 0 0 1 40 36" />
        <path d="M25 36A4.5 4.5 0 0 1 34 36" />
      </g>
    </svg>
  )
}

function MapleMotif() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <path d="M22 3L26 15L38 13L29 22L36 34L24 29L22 42L20 29L8 34L15 22L6 13L18 15Z" fill="#B8402A" />
      <path d="M22 30v12" fill="none" stroke="#332E27" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SnowMotif() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="14" fill="#F8F3E5" stroke="#332E27" strokeWidth="2.5" />
      <circle cx="22" cy="22" r="7.5" fill="#D8E1E9" stroke="#332E27" strokeWidth="2" />
    </svg>
  )
}

const SEASONS = [
  { name: '春', Motif: SakuraMotif, text: '三月末樱鲷上岸，刺身只卖两个星期。', note: '季语 · 樱鲷' },
  { name: '夏', Motif: SeigaihaMotif, text: '七月起午市添冷麦，甜瓜用井水镇过才上。', note: '季语 · 井镇瓜' },
  { name: '秋', Motif: MapleMotif, text: '九月松茸到，土瓶蒸每日只做十份。', note: '季语 · 初松茸' },
  { name: '冬', Motif: SnowMotif, text: '寒鰆正当时，灶上温着一锅萝卜甘露煮。', note: '季语 · 寒鰆' },
]

function Year() {
  const [season, setSeason] = useState(3)
  const current = SEASONS[season]
  return (
    <section className="year wrap" id="year">
      <SecHead sign="四" title="跟着节气换菜单" note="季替的菜，过了就等来年" />
      <Tabs items={SEASONS.map((item) => item.name)} value={season} onChange={setSeason} />
      {/* key 让切换时重新播一次入场 */}
      <div className="season-view" key={current.name}>
        <current.Motif />
        <div>
          <p className="season-text">{current.text}</p>
          <p className="season-note">{current.note}</p>
        </div>
      </div>
    </section>
  )
}

function Notice() {
  return (
    <section className="notice wrap">
      <Empty>
        <SnowMotif />
        <p className="notice-title">腊月二十七到正月初七，休市。</p>
        <p className="notice-sub">八日开炉，午市照常。</p>
        <Button variant="tonal" small href="#booking">
          预约开市首日
        </Button>
      </Empty>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <span className="quote-seal" aria-hidden="true">浪</span>
        <blockquote>押卷的米还带着温气，落雁甜得刚好。周五下班绕过来买一盒，已经成了习惯。</blockquote>
        <figcaption>
          <Avatar>波</Avatar>
          本所的常客 · 来了三年
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta">
      <div className="cta-inner wrap">
        <h2>明日的鱼，今夜就订好。</h2>
        <p>午市十一时半开席，晚市五时半。周一定休。</p>
        <Button href="#booking">预约座位</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#">
          <span className="brand-seal" aria-hidden="true">浪</span>
          青浪
        </a>
        <p>滨町二丁目，转角闻得到浪音的料理店。</p>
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
      <span className="seal" aria-hidden="true">
        青浪
      </span>
    </footer>
  )
}
