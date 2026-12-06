import { useState } from 'react'
import './example.css'
import { Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#chapters', label: '篇章' },
  { href: '#heroes', label: '角色' },
  { href: '#editions', label: '版本' },
  { href: '#reserve', label: '预约' },
]

export default function Example() {
  return (
    <article data-surface data-style="epic-saga">
      <SiteNav />
      <main>
        <Hero />
        <Chapters />
        <Heroes />
        <Verdict />
        <Editions />
        <Reserve />
      </main>
      <Footer />
    </article>
  )
}

/* 图标与饰件 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 金色符线：两侧渐隐金线，中央一枚空心菱形 */
function Rune({ className }: { className?: string }) {
  return (
    <div className={className ? `rune ${className}` : 'rune'} aria-hidden="true">
      <span className="rune-gem" />
    </div>
  )
}

/** 角色徽记：潮纹、执炬、山岳 */
function Sigil({ kind }: { kind: 'tide' | 'flame' | 'peak' }) {
  return (
    <svg
      className="char-sigil"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === 'tide' && <path d="M6 28q6-9 12 0t12 0t12 0M6 38q6-9 12 0t12 0t12 0" />}
      {kind === 'flame' && (
        <path d="M24 5c9 9 13 15 13 23a13 13 0 0 1-26 0c0-8 4-14 13-23zM24 27c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10z" />
      )}
      {kind === 'peak' && <path d="M4 40L19 12l11 20 5-8 9 16z" />}
    </svg>
  )
}

/** 巨门与初升的巨日：巨日藏在门后，光从门的两侧透出；山脊起伏、云海、飞鸟剪影，铺满 Hero */
function GateScene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="巨门矗立在层叠起伏的山脊之上，金色的巨日正从门后升起，光从门的两侧透出，云海之下远山如浪，飞鸟掠过"
    >
      <defs>
        <linearGradient id="epic-saga-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F0C08" />
          <stop offset="0.68" stopColor="#272017" />
          <stop offset="1" stopColor="#2A2013" />
        </linearGradient>
        <radialGradient id="epic-saga-sun">
          <stop offset="0" stopColor="#E6C673" />
          <stop offset="0.55" stopColor="#D9B560" />
          <stop offset="1" stopColor="#C2A05E" />
        </radialGradient>
        <radialGradient id="epic-saga-glow">
          <stop offset="0" stopColor="#E6C673" stopOpacity="0.32" />
          <stop offset="0.6" stopColor="#E6C673" stopOpacity="0.1" />
          <stop offset="1" stopColor="#E6C673" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="epic-saga-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F0C08" stopOpacity="0" />
          <stop offset="1" stopColor="#0F0C08" />
        </linearGradient>
      </defs>

      {/* 夜空与金尘 */}
      <rect width="1440" height="810" fill="url(#epic-saga-sky)" />
      <g className="dust" fill="#E6C673">
        <circle cx="150" cy="120" r="1.2" opacity="0.5" />
        <circle cx="260" cy="200" r="1" opacity="0.35" />
        <circle cx="420" cy="90" r="1.4" opacity="0.6" />
        <circle cx="520" cy="170" r="1" opacity="0.3" />
        <circle cx="705" cy="80" r="1.6" opacity="0.7" />
        <circle cx="905" cy="130" r="1.2" opacity="0.55" />
        <circle cx="1020" cy="210" r="1" opacity="0.4" />
        <circle cx="1170" cy="110" r="1.5" opacity="0.6" />
        <circle cx="1290" cy="230" r="1" opacity="0.3" />
        <circle cx="1350" cy="90" r="1.2" opacity="0.45" />
        <circle cx="350" cy="300" r="1" opacity="0.25" />
        <circle cx="1100" cy="320" r="1" opacity="0.3" />
      </g>

      {/* 巨日：日晕与日轮沉在门后，亮部只留在门的两侧 */}
      <circle className="torch" cx="720" cy="620" r="360" fill="url(#epic-saga-glow)" />
      <circle cx="720" cy="620" r="300" fill="url(#epic-saga-sun)" />

      {/* 飞鸟剪影，掠过门两侧的亮部 */}
      <g className="birds" stroke="#14110C" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d="M472 448q7-7 14 0q7-7 14 0" />
        <path d="M512 494q6-6 12 0q6-6 12 0" />
        <path d="M444 510q5-5 10 0q5-5 10 0" />
        <path d="M928 462q7-7 14 0q7-7 14 0" />
        <path d="M890 420q6-6 12 0q6-6 12 0" />
        <path d="M962 508q5-5 10 0q5-5 10 0" />
      </g>

      {/* 远山：起伏平缓，融进天色 */}
      <path
        d="M0 546C110 512 230 524 340 545C450 566 540 528 660 512C780 497 880 530 990 546C1100 562 1210 528 1310 534C1360 537 1400 543 1440 547V810H0Z"
        fill="#2A2013"
      />

      {/* 巨门：门额、楣石、镶铜的门扇与双柱，边缘金勾边；门身高过日轮，穹顶藏于门后 */}
      <g fill="#14110C">
        <rect x="580" y="312" width="280" height="16" />
        <rect x="556" y="328" width="328" height="40" />
        <rect x="620" y="368" width="200" height="300" />
        <path d="M566 668L578 368h42l12 300z" />
        <path d="M808 668l12-300h42l12 300z" />
      </g>
      <rect x="714" y="342" width="12" height="12" transform="rotate(45 720 348)" fill="#C2A05E" />
      <g stroke="#54472F" strokeWidth="2">
        <line x1="720" y1="374" x2="720" y2="662" />
        <line x1="632" y1="388" x2="808" y2="388" />
        <line x1="632" y1="636" x2="808" y2="636" />
      </g>
      <g stroke="#C2A05E" strokeWidth="1">
        <line x1="558" y1="368" x2="882" y2="368" opacity="0.45" />
        <line x1="622" y1="372" x2="630" y2="664" opacity="0.35" />
        <line x1="818" y1="372" x2="810" y2="664" opacity="0.35" />
        <line x1="582" y1="312" x2="858" y2="312" opacity="0.3" />
      </g>

      {/* 中山 */}
      <path
        d="M0 626C95 594 200 606 300 624C400 642 500 604 620 592C740 581 830 622 940 634C1050 646 1150 610 1250 602C1330 596 1395 614 1440 622V810H0Z"
        fill="#1D1812"
      />

      {/* 云海与云顶高光 */}
      <g className="clouds">
        <ellipse cx="200" cy="672" rx="180" ry="26" fill="#272017" opacity="0.92" />
        <ellipse cx="520" cy="694" rx="220" ry="30" fill="#272017" opacity="0.9" />
        <ellipse cx="860" cy="676" rx="200" ry="28" fill="#272017" opacity="0.92" />
        <ellipse cx="1180" cy="698" rx="230" ry="30" fill="#272017" opacity="0.9" />
        <ellipse cx="720" cy="716" rx="320" ry="34" fill="#272017" />
        <ellipse cx="240" cy="658" rx="150" ry="6" fill="#C2A05E" opacity="0.14" />
        <ellipse cx="600" cy="676" rx="170" ry="6" fill="#C2A05E" opacity="0.12" />
        <ellipse cx="940" cy="660" rx="160" ry="6" fill="#C2A05E" opacity="0.14" />
        <ellipse cx="1240" cy="682" rx="170" ry="6" fill="#C2A05E" opacity="0.12" />
      </g>

      {/* 近山与画脚渐隐 */}
      <path
        d="M0 706C130 676 250 696 370 706C510 718 630 678 770 670C910 662 1030 704 1160 712C1270 718 1370 700 1440 705V810H0Z"
        fill="#14110C"
      />
      <rect y="732" width="1440" height="78" fill="url(#epic-saga-fade)" />
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <ul className="nav-side nav-left">
          {LINKS.slice(0, 2).map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <a className="brand" href="#top">
          归墟
        </a>
        <div className="nav-side nav-right">
          {LINKS.slice(2).map(({ href, label }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" small className="nav-cta">
            立即预约
          </Button>
        </div>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" className="menu-cta">
            立即预约
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <GateScene />
      <div className="hero-inner wrap">
        <p className="eyebrow hero-eyebrow">Mythic Action RPG</p>
        <h1 className="hero-title">归墟</h1>
        <p className="hero-latin">Guixu</p>
        <Rune className="hero-rune" />
        <p className="hero-lede">百川所归，无底之壑。</p>
        <div className="hero-cta">
          <Button href="#reserve">立即预约</Button>
          <Button href="#chapters" variant="secondary">
            先观其门
          </Button>
        </div>
      </div>
    </section>
  )
}

const CHAPTERS = [
  { numeral: 'I', title: '岱舆之沉', line: '山根折断，巨岛一夜没入无底之壑。' },
  { numeral: 'II', title: '员峤之流', line: '无锚之山，至今仍在海上漂移。' },
  { numeral: 'III', title: '蓬莱之门', line: '潮声尽头，那扇门从未关上。' },
]

function Chapters() {
  return (
    <section className="chapters wrap" id="chapters">
      <header className="section-head">
        <p className="eyebrow">Chapters</p>
        <h2 className="section-title">三大篇章</h2>
        <Rune className="section-rune" />
      </header>
      <ol className="chapter-list">
        {CHAPTERS.map(({ numeral, title, line }) => (
          <li className="chapter" key={numeral}>
            <span className="chapter-numeral">{numeral}</span>
            <h3>{title}</h3>
            <p>{line}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const HEROES = [
  {
    name: '玄夷',
    role: '潮行者',
    sigil: 'tide',
    tags: ['近战', '双刃'],
    stats: [
      ['膂力', 82],
      ['术法', 54],
      ['根骨', 71],
    ],
  },
  {
    name: '烛阴',
    role: '司焰者',
    sigil: 'flame',
    tags: ['远程', '执炬'],
    stats: [
      ['膂力', 48],
      ['术法', 93],
      ['根骨', 52],
    ],
  },
  {
    name: '武罗',
    role: '巡山者',
    sigil: 'peak',
    tags: ['中程', '重锏'],
    stats: [
      ['膂力', 67],
      ['术法', 76],
      ['根骨', 84],
    ],
  },
] as const

function Heroes() {
  const [active, setActive] = useState(0)
  const hero = HEROES[active]
  return (
    <section className="heroes wrap" id="heroes">
      <header className="section-head">
        <p className="eyebrow">Heroes</p>
        <h2 className="section-title">入海者</h2>
        <Rune className="section-rune" />
      </header>
      <Card hover className="char-card">
        <Tabs className="char-tabs" items={HEROES.map((h) => h.name)} value={active} onChange={setActive} />
        <div className="char-body">
          <div className="char-id">
            <Sigil kind={hero.sigil} />
            <p className="char-name">{hero.name}</p>
            <p className="char-role">{hero.role}</p>
            <div className="char-tags">
              {hero.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </div>
          <div className="char-stats">
            {hero.stats.map(([label, value]) => (
              <div className="char-stat" key={label}>
                <span className="char-stat-label">{label}</span>
                <Progress value={value} className="char-bar" />
                <span className="char-stat-value">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  )
}

function Verdict() {
  return (
    <section className="verdict">
      <figure className="verdict-inner wrap">
        <Rune className="verdict-rune" />
        <blockquote>先导片里，编钟沉进水里的那一声，我屏住了呼吸。</blockquote>
        <figcaption>
          <Avatar>墟</Avatar>
          一位先导试玩的玩家
        </figcaption>
      </figure>
    </section>
  )
}

function Editions() {
  return (
    <section className="editions wrap" id="editions">
      <header className="section-head">
        <p className="eyebrow">Editions</p>
        <h2 className="section-title">入世三档</h2>
        <Rune className="section-rune" />
      </header>
      <div className="editions-slab">
        <Table
          head={['版本', '内容', '定价']}
          body={[
            ['标准版', '游戏本体', '¥ 268'],
            ['豪华版', '本体、美术画集与原声带', '¥ 448'],
            ['典藏版', '再附线装设定集与青铜书签', '¥ 798'],
          ]}
        />
      </div>
      <p className="editions-note">发售之前，定价或有微调。</p>
    </section>
  )
}

function Reserve() {
  return (
    <section className="reserve wrap" id="reserve">
      <div className="reserve-stele">
        <p className="eyebrow">Reserve</p>
        <h2 className="section-title">执此一诺</h2>
        <p className="reserve-lede">留下名姓，潮起之时，唤你入海。</p>
        <div className="reserve-form">
          <Field label="邮箱" type="email" name="email" placeholder="name@example.com" helper="只寄一封，潮起即达。" />
          <fieldset className="reserve-platforms">
            <legend>降临之地</legend>
            <div className="reserve-checks">
              <Check type="checkbox" name="platform" defaultChecked>
                PC
              </Check>
              <Check type="checkbox" name="platform">
                主机
              </Check>
              <Check type="checkbox" name="platform">
                掌机
              </Check>
            </div>
          </fieldset>
          <Button className="reserve-btn">立即预约</Button>
        </div>
        <p className="reserve-note">内测之时，以信为凭。</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <Rune className="footer-rune" />
        <p className="footer-brand">归墟</p>
        <p className="footer-note">世界设定，取自《列子·汤问》与《山海经》。</p>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#top">回到门顶</a>
          </li>
        </ul>
        <p className="colophon">© 2026 归墟 · 百川归处，无底之壑</p>
      </div>
    </footer>
  )
}
