import { useEffect, useState, type ReactNode } from 'react'
import './example.css'
import {
  Alert,
  Avatar,
  Button,
  Card,
  Chip,
  Field,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#craft', label: '工坊三步' },
  { href: '#choose', label: '选玉' },
  { href: '#meaning', label: '玉色' },
  { href: '#visit', label: '来看料' },
]

export default function Example() {
  return (
    <article data-surface data-style="warm-jade">
      <Defs />
      <SiteNav />
      <main>
        <Hero />
        <Craft />
        <Studio />
        <Meaning />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 璞 · 和田玉手作工作室 · 慢慢做，慢慢戴</p>
    </article>
  )
}

/* 共用渐变、滤镜与裁剪：全页的 SVG 都从这里取，id 以 warm-jade- 开头 */

function Defs() {
  return (
    <svg className="svg-defs" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="warm-jade-body" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#C5D8CD" />
          <stop offset="1" stopColor="#A3C2AD" />
        </linearGradient>
        <radialGradient id="warm-jade-depth" cx="0.32" cy="0.28" r="1">
          <stop offset="0" stopColor="#F9FAF4" stopOpacity="0.8" />
          <stop offset="0.45" stopColor="#F9FAF4" stopOpacity="0.1" />
          <stop offset="1" stopColor="#2E6B4F" stopOpacity="0.3" />
        </radialGradient>
        <radialGradient id="warm-jade-mist">
          <stop offset="0" stopColor="#F9FAF4" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F9FAF4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="warm-jade-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F9FAF4" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F9FAF4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#F9FAF4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="warm-jade-pebble" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#C5D8CD" />
          <stop offset="1" stopColor="#A3C2AD" />
        </linearGradient>
        <filter id="warm-jade-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="warm-jade-blur-lg" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <clipPath id="warm-jade-ring">
          <path
            d="M110 300a240 240 0 1 0 480 0a240 240 0 1 0-480 0Z M258 300a92 92 0 1 0 184 0a92 92 0 1 0-184 0Z"
            clipRule="evenodd"
          />
        </clipPath>
      </defs>
    </svg>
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

/** 大玉璧：半透的青玉圆环，内有云雾、透光边、一弯糖色与一圈极细描金，旁边卧两颗玉卵 */
function JadeBi() {
  return (
    <svg
      className="bi"
      viewBox="0 0 760 620"
      role="img"
      aria-label="一块青白玉璧：玉身半透，里面浮着棉絮状的云雾，下缘带一弯糖色，环身嵌一圈极细的描金；旁边卧着两颗玉卵"
    >
      <ellipse cx="380" cy="540" rx="270" ry="42" fill="#D8DFD0" opacity=".6" />
      <ellipse cx="614" cy="556" rx="88" ry="14" fill="#D8DFD0" opacity=".65" />
      <path
        d="M110 300a240 240 0 1 0 480 0a240 240 0 1 0-480 0Z M258 300a92 92 0 1 0 184 0a92 92 0 1 0-184 0Z"
        fillRule="evenodd"
        fill="url(#warm-jade-body)"
      />
      <g clipPath="url(#warm-jade-ring)">
        <rect x="100" y="50" width="500" height="500" fill="url(#warm-jade-depth)" />
        <g className="bi-mist">
          <ellipse cx="298" cy="212" rx="86" ry="46" fill="url(#warm-jade-mist)" />
          <ellipse cx="430" cy="368" rx="104" ry="56" fill="url(#warm-jade-mist)" opacity=".7" filter="url(#warm-jade-blur-lg)" />
          <ellipse cx="256" cy="392" rx="66" ry="34" fill="#2E6B4F" opacity=".16" filter="url(#warm-jade-blur-lg)" />
          <ellipse cx="398" cy="196" rx="52" ry="26" fill="#F9FAF4" opacity=".5" filter="url(#warm-jade-blur)" />
          <path
            d="M214 448q88 44 196 12"
            fill="none"
            stroke="#F9FAF4"
            strokeWidth="16"
            strokeLinecap="round"
            opacity=".2"
            filter="url(#warm-jade-blur)"
          />
        </g>
        <path
          d="M209 441A200 200 0 0 1 152 286"
          fill="none"
          stroke="#E4C793"
          strokeWidth="34"
          strokeLinecap="round"
          opacity=".42"
          filter="url(#warm-jade-blur)"
        />
        <g className="bi-sheen">
          <rect x="180" y="20" width="130" height="560" fill="url(#warm-jade-sheen)" transform="rotate(20 350 300)" />
        </g>
        <circle cx="350" cy="300" r="166" fill="none" stroke="#B3944B" strokeWidth="1.2" opacity=".85" />
        <circle cx="350" cy="300" r="94" fill="none" stroke="#F9FAF4" strokeWidth="3" />
        <circle cx="350" cy="300" r="237" fill="none" stroke="#F9FAF4" strokeWidth="2" opacity=".7" />
      </g>
      <path
        d="M110 300a240 240 0 1 0 480 0a240 240 0 1 0-480 0Z M258 300a92 92 0 1 0 184 0a92 92 0 1 0-184 0Z"
        fillRule="evenodd"
        fill="none"
        stroke="#2E6B4F"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <g transform="rotate(-12 592 500)">
        <ellipse cx="592" cy="500" rx="66" ry="46" fill="url(#warm-jade-pebble)" stroke="#2E6B4F" strokeOpacity=".22" />
        <ellipse cx="568" cy="480" rx="30" ry="15" fill="#F9FAF4" opacity=".55" filter="url(#warm-jade-blur)" />
        <ellipse cx="622" cy="516" rx="26" ry="12" fill="#E4C793" opacity=".45" filter="url(#warm-jade-blur)" />
        <path d="M538 502a58 42 0 0 0 90 20" fill="none" stroke="#B3944B" strokeWidth="1" opacity=".6" />
      </g>
      <g transform="rotate(14 668 548)">
        <ellipse cx="668" cy="548" rx="36" ry="24" fill="#C5D8CD" stroke="#2E6B4F" strokeOpacity=".2" />
        <ellipse cx="656" cy="538" rx="16" ry="8" fill="#F9FAF4" opacity=".6" />
      </g>
    </svg>
  )
}

/** 选料：案子上几块原石卵石 */
function RoughArt() {
  return (
    <svg viewBox="0 0 360 250" aria-hidden="true" className="craft-svg">
      <ellipse cx="185" cy="216" rx="150" ry="16" fill="#D8DFD0" opacity=".6" />
      <ellipse cx="140" cy="148" rx="95" ry="62" fill="#C5D8CD" stroke="#2E6B4F" strokeOpacity=".25" />
      <ellipse cx="112" cy="116" rx="44" ry="22" fill="#F9FAF4" opacity=".6" filter="url(#warm-jade-blur)" />
      <path d="M74 176a78 50 0 0 0 84 30" fill="none" stroke="#B3944B" strokeWidth="1" opacity=".6" />
      <ellipse cx="258" cy="182" rx="66" ry="44" fill="#A3C2AD" stroke="#2E6B4F" strokeOpacity=".2" />
      <ellipse cx="242" cy="160" rx="28" ry="14" fill="#F9FAF4" opacity=".5" filter="url(#warm-jade-blur)" />
      <ellipse cx="282" cy="198" rx="24" ry="10" fill="#E4C793" opacity=".5" filter="url(#warm-jade-blur)" />
      <ellipse cx="62" cy="202" rx="40" ry="26" fill="#D8DFD0" stroke="#2E6B4F" strokeOpacity=".2" />
      <ellipse cx="52" cy="190" rx="16" ry="8" fill="#F9FAF4" opacity=".5" />
    </svg>
  )
}

/** 画活：一张玉牌的墨线稿，垫着打格子的虚线 */
function SketchArt() {
  return (
    <svg viewBox="0 0 360 250" aria-hidden="true" className="craft-svg">
      <rect x="44" y="26" width="272" height="192" rx="16" fill="#F9FAF4" stroke="#D6DECC" />
      <path d="M180 56v148M104 128h152" stroke="#8A968A" strokeWidth="1" strokeDasharray="4 5" />
      <rect x="128" y="76" width="104" height="100" rx="14" fill="none" stroke="#24312A" strokeWidth="1.5" />
      <circle cx="180" cy="96" r="7" fill="none" stroke="#24312A" strokeWidth="1.5" />
      <path d="M148 152q16-22 32-6t32-4" fill="none" stroke="#5A6A5E" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M180 84v86" stroke="#B3944B" strokeWidth="0.8" opacity=".8" />
      <rect x="151" y="228" width="58" height="12" rx="6" fill="#A3C2AD" stroke="#2E6B4F" strokeOpacity=".2" />
    </svg>
  )
}

/** 抛光：一只镯子，上缘留着油脂光，旁边是磨石 */
function PolishArt() {
  return (
    <svg viewBox="0 0 360 250" aria-hidden="true" className="craft-svg">
      <ellipse cx="168" cy="224" rx="120" ry="14" fill="#D8DFD0" opacity=".6" />
      <circle cx="168" cy="130" r="76" fill="none" stroke="#C5D8CD" strokeWidth="26" />
      <path d="M92 130a76 76 0 0 0 152 0" fill="none" stroke="#A3C2AD" strokeWidth="26" />
      <circle cx="168" cy="130" r="63" fill="none" stroke="#F9FAF4" strokeWidth="2.5" opacity=".9" />
      <circle cx="168" cy="130" r="88" fill="none" stroke="#F9FAF4" strokeWidth="2" opacity=".7" />
      <g className="polish-sheen" fill="none" stroke="#F9FAF4" strokeWidth="6" strokeLinecap="round">
        <path d="M112 84a76 76 0 0 1 40-26" />
        <path d="M100 116a76 76 0 0 1 8-22" />
      </g>
      <rect x="214" y="192" width="72" height="22" rx="11" fill="#C5D8CD" stroke="#2E6B4F" strokeOpacity=".22" />
      <rect x="226" y="198" width="34" height="5" rx="2.5" fill="#E4C793" opacity=".7" />
    </svg>
  )
}

/* 页面区块 */

function Wordmark() {
  return (
    <a className="brand" href="#" aria-label="璞 · 和田玉手作工作室，回到页首">
      <span className="brand-kai" aria-hidden="true">
        璞
      </span>
      <span className="brand-sub">和田玉手作</span>
    </a>
  )
}

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <Wordmark />
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#visit" className="nav-cta">
          预约看料
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#visit" className="menu-cta">
            预约看料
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
        <p className="eyebrow">和田玉 · 手作工作室</p>
        <h1>
          玉养人，
          <br />
          人亦养玉。
        </h1>
        <p className="lede">我们在平江路的巷子里切料、画活、抛光。您来，慢慢看；不来，玉也等得起。</p>
        <Button href="#visit">预约看料</Button>
      </div>
      <figure className="hero-art">
        <JadeBi />
      </figure>
    </section>
  )
}

const STEPS = [
  {
    id: 'rough',
    eyebrow: '第一步 · 选料',
    title: '先看料，再谈工。',
    copy: '一快手料在案子上放三个月，是常事。看棉、看裂、看糖色走到哪。性子急了，料就看粗了。',
    Art: RoughArt,
  },
  {
    id: 'design',
    eyebrow: '第二步 · 画活',
    title: '画稿照着玉走。',
    copy: '棉多就留作云，浅裂就借作水。画稿改到第三稿，不算讲究，是不忍心下刀。',
    Art: SketchArt,
  },
  {
    id: 'polish',
    eyebrow: '第三步 · 抛光',
    title: '光从里面回来。',
    copy: '从粗砂到皮子，十几道，一道都省不得。磨好的玉不反光，握一会儿，光会自己回来。',
    Art: PolishArt,
  },
]

function Craft() {
  return (
    <section className="craft wrap" id="craft">
      <header className="craft-head">
        <p className="eyebrow">工坊</p>
        <h2>一枚玉的三步</h2>
      </header>
      {STEPS.map(({ Art, ...step }) => (
        <Feature key={step.id} {...step} art={<Art />} />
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
        <h3>{title}</h3>
        <p>{copy}</p>
      </div>
      <div className="feature-art">{art}</div>
    </section>
  )
}

/* 选玉：一张真的能换着看的界面卡 */

const FORM_NOTES = [
  '一颗吊坠的料不用大，细度好、棉少就成。',
  '镯子最吃料，一块料只出得了一只，先看裂。',
  '牌要一面画一面素，料得方正，宁整勿碎。',
]

function ChooseCard() {
  const [form, setForm] = useState(0)
  return (
    <Card hover className="app-card" id="choose">
      <div className="card-head">
        <h2>今日案上的料</h2>
        <span className="card-note">看中哪块，说一声就给您留着</span>
      </div>
      <Tabs items={['吊坠', '手镯', '玉牌']} value={form} onChange={setForm} />
      <p className="choose-note">{FORM_NOTES[form]}</p>
      <div className="jade-colors" role="group" aria-label="玉色">
        <Chip variant="selected">
          <i className="jade-dot is-mutton" aria-hidden="true" />
          羊脂
        </Chip>
        <Chip>
          <i className="jade-dot is-qingbai" aria-hidden="true" />
          青白
        </Chip>
        <Chip>
          <i className="jade-dot is-honey" aria-hidden="true" />
          糖色
        </Chip>
        <Chip>
          <i className="jade-dot is-bi" aria-hidden="true" />
          碧玉
        </Chip>
        <Chip>
          <i className="jade-dot is-mo" aria-hidden="true" />
          墨玉
        </Chip>
      </div>
      <Field label="刻字" placeholder="一个名字，或一个字" helper="手工錾刻，要多等七天" maxLength={4} />
      <Alert tone="info">刻字不能赶。赶出来的字，十年后您自己会嫌。</Alert>
      <Button href="#visit">预约看这块</Button>
    </Card>
  )
}

/* 工坊今日：坊里的活计与进度 */

function AtelierCard() {
  const [remind, setRemind] = useState(true)
  const [called, setCalled] = useState(false)

  useEffect(() => {
    if (!called) return
    const timer = setTimeout(() => setCalled(false), 3400)
    return () => clearTimeout(timer)
  }, [called])

  return (
    <Card hover className="app-card atelier-card">
      <div className="card-head">
        <h2>工坊今日</h2>
        <span className="card-note">周三上午</span>
      </div>
      <div className="atelier-makers">
        <Avatar>沈</Avatar>
        <Avatar>周</Avatar>
        <span className="atelier-line">沈师傅这只青白镯，出细到七成了。</span>
      </div>
      <Progress value={70} />
      <div className="atelier-row">
        <span id="atelier-remind">出细了叫您一声</span>
        <Switch checked={remind} onChange={(event) => setRemind(event.target.checked)} aria-labelledby="atelier-remind" />
      </div>
      {called && <Toast>记下了。好了给您去电话，不催您回。</Toast>}
      <Button variant="secondary" onClick={() => setCalled(true)}>
        留个电话
      </Button>
      <p className="atelier-foot">只报进度，不打扰。</p>
    </Card>
  )
}

function Studio() {
  return (
    <section className="studio wrap">
      <ChooseCard />
      <AtelierCard />
    </section>
  )
}

/* 玉色与寓意 */

const JADE_MEANINGS = [
  ['羊脂', '透闪石极纯，白得像凝住的脂', '贴身戴，适合留给家里人'],
  ['青白', '白里透一点青，最多见的一路', '头一回请玉的人，从这里看起'],
  ['糖色', '铁质顺着裂浸进来，像化开的糖', '喜欢暖色调、常戴手串的人'],
  ['碧玉', '含一点铬，绿得沉稳', '常出门的人，耐看也耐戴'],
  ['墨玉', '石墨浸得深，黑里藏青', '话少的人，素净，不抢衣服'],
]

function Meaning() {
  return (
    <section className="meaning wrap" id="meaning">
      <div className="meaning-copy">
        <p className="eyebrow">
          玉色与寓意 · <i lang="en">Nephrite</i>
        </p>
        <h2>一块玉的颜色，是它自己的经历。</h2>
      </div>
      <Card className="app-card meaning-card">
        <Table head={['玉色', '怎么来的', '适合谁']} body={JADE_MEANINGS} />
      </Card>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <blockquote>挑了三个月，最后拿走的是一块青白。沈师傅没催我，说玉等得起，人也可以等等自己。</blockquote>
        <figcaption>
          <Avatar>澄</Avatar>
          阿澄 · 上个月来提的镯子
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="visit">
      <div className="cta-card">
        <h2>好料不多，不用急，慢慢看。</h2>
        <p>周六下午工坊开门。带上您想配的绳子，问题也一起带来。</p>
        <Button variant="secondary" href="#choose">
          先看看案上的料
        </Button>
        <span className="cta-note">工坊在平江路，进门先洗手，再看玉。</span>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div>
        <Wordmark />
        <p>玉等得起，我们也等得起。</p>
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
