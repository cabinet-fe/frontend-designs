import { useState } from 'react'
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
  Skeleton,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#ways', label: '怎么读' },
  { href: '#poem', label: '诗笺' },
  { href: '#bag', label: '诗囊' },
]

export default function Example() {
  return (
    <article data-surface data-style="ink-wash">
      <SiteNav />
      <main>
        <Hero />
        <Ways />
        <Apps />
        <Quote />
        <Cta />
      </main>
      <Footer />
    </article>
  )
}

/* 图标与装饰 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 墨线：一条有粗细起伏的笔触，横在章节之间 */
function InkLine() {
  return (
    <div className="ink-line" aria-hidden="true">
      <svg viewBox="0 0 1200 20" preserveAspectRatio="none">
        <path d="M2 12 C150 5 310 16 490 11 C670 6 850 15 1015 10 C1090 8 1150 11 1198 9 L1198 12 C1080 16 975 8 815 13 C635 18 415 9 255 14 C150 17 60 12 2 15 Z" fill="currentColor" />
      </svg>
    </div>
  )
}

/** 远山淡墨，一叶小舟：整页的视觉锚点 */
function InkLandscape() {
  return (
    <svg
      className="ink-art"
      viewBox="0 0 960 620"
      role="img"
      aria-label="水墨山水：远山层叠淡墨，雾气横在山腰，一叶小舟泊在水面，船头一点渔火，岸边几笔芦苇，右上角一方朱印"
    >
      <defs>
        <filter id="ink-wash-bleed-far" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="ink-wash-bleed-mid" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="ink-wash-bleed-near" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
        <filter id="ink-wash-mist" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        {/* 四边渐隐：让墨色晕进纸里，不留画框硬边 */}
        <mask id="ink-wash-fade" x="-10%" y="-10%" width="120%" height="120%">
          <rect x="0" y="0" width="960" height="620" fill="url(#ink-wash-fade-x)" />
          <rect x="0" y="0" width="960" height="620" fill="url(#ink-wash-fade-y)" />
        </mask>
        <linearGradient id="ink-wash-fade-x" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.15" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.87" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ink-wash-fade-y" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g mask="url(#ink-wash-fade)">
      {/* 远山：最淡的一层，几乎融进纸里 */}
      <g className="m-far">
        <path
          d="M-60 300 C60 250 140 275 230 245 C320 215 400 265 500 250 C600 235 690 185 790 220 C860 245 920 230 1020 240 L1020 620 L-60 620 Z"
          fill="#DDD7C3"
          opacity=".9"
          filter="url(#ink-wash-bleed-far)"
        />
        <path
          d="M-60 335 C90 302 210 322 330 300 C470 276 570 316 710 298 C820 284 910 306 1020 296 L1020 620 L-60 620 Z"
          fill="#DDD7C3"
          opacity=".55"
          filter="url(#ink-wash-bleed-far)"
        />
      </g>

      {/* 雾带：横在山腰，把层次隔开 */}
      <ellipse className="mist-a" cx="430" cy="332" rx="430" ry="58" fill="#F5F1E6" opacity=".85" filter="url(#ink-wash-mist)" />
      <ellipse className="mist-b" cx="720" cy="352" rx="300" ry="48" fill="#F5F1E6" opacity=".7" filter="url(#ink-wash-mist)" />

      {/* 中景：山形渐清晰，左边一座尖峰提出精神 */}
      <g className="m-mid">
        <path
          d="M-60 430 C40 380 120 405 200 365 C260 335 320 395 400 385 C460 378 540 330 620 360 C700 390 780 350 860 385 C920 410 970 395 1020 402 L1020 620 L-60 620 Z"
          fill="#BFB8A2"
          filter="url(#ink-wash-bleed-mid)"
        />
        <path d="M120 430 C150 385 172 348 196 312 C214 348 230 392 252 430 Z" fill="#BFB8A2" filter="url(#ink-wash-bleed-near)" />
        <path
          d="M178 342 C186 322 192 315 196 312 C200 316 206 328 210 340 C200 347 188 347 178 342 Z"
          fill="#28241C"
          opacity=".55"
          filter="url(#ink-wash-bleed-near)"
        />
      </g>
      <ellipse className="mist-b" cx="300" cy="455" rx="380" ry="46" fill="#F5F1E6" opacity=".8" filter="url(#ink-wash-mist)" />

      {/* 清墨雾带：压住中景，托起近坡 */}
      <ellipse cx="470" cy="466" rx="430" ry="26" fill="#8F8875" opacity=".3" filter="url(#ink-wash-mist)" />

      {/* 近坡与水：坡岸用重墨，压住整幅画的重心 */}
      <g className="m-near">
        <path
          d="M-60 520 C60 488 150 505 250 470 C340 440 430 490 540 480 C640 472 730 440 820 478 C890 505 950 492 1020 500 L1020 620 L-60 620 Z"
          fill="#5A5442"
          filter="url(#ink-wash-bleed-near)"
        />
        <path
          d="M-60 520 C60 488 150 505 250 470 C340 440 430 490 540 480 C640 472 730 440 820 478 C890 505 950 492 1020 500"
          fill="none"
          stroke="#28241C"
          strokeWidth="2.5"
          opacity=".3"
        />
      </g>
      <g strokeLinecap="round" fill="none">
        <path d="M150 556 H470" stroke="#BFB8A2" strokeWidth="3" opacity=".55" />
        <path d="M540 566 H790" stroke="#BFB8A2" strokeWidth="2.5" opacity=".4" />
        <path d="M250 588 H520" stroke="#5A5442" strokeWidth="2" opacity=".4" />
        <path d="M600 600 H860" stroke="#BFB8A2" strokeWidth="3" opacity=".3" />
      </g>

      {/* 一叶小舟：船头一点朱砂渔火 */}
      <g className="boat">
        <ellipse cx="630" cy="549" rx="34" ry="2" fill="#28241C" opacity=".12" filter="url(#ink-wash-bleed-near)" />
        <path d="M592 530 C612 523 650 523 668 529 C660 539 648 544 629 544 C612 544 599 538 592 530 Z" fill="#28241C" />
        <path d="M610 527 C616 515 642 515 648 526 C636 521 622 521 610 527 Z" fill="#28241C" opacity=".9" />
        <path d="M652 496 L668 542" stroke="#28241C" strokeWidth="2" opacity=".75" strokeLinecap="round" />
        <circle cx="650" cy="505" r="4" fill="#28241C" />
        <path d="M650 509 C646 514 646 520 649 524 L655 524 C657 518 655 512 650 509 Z" fill="#28241C" />
        <circle cx="585" cy="536" r="5" fill="#A63A28" opacity=".3" />
        <circle cx="585" cy="536" r="2.5" fill="#A63A28" />
      </g>

      {/* 几笔芦苇，从纸边长出来 */}
      <g className="reeds" fill="none" stroke="#28241C" strokeLinecap="round">
        <path d="M84 620 C80 566 92 530 88 498" strokeWidth="2.5" opacity=".6" />
        <path d="M88 498 L74 480" strokeWidth="2" opacity=".55" />
        <path d="M108 620 C112 570 104 540 110 512" strokeWidth="2" opacity=".5" />
        <path d="M110 512 L122 494" strokeWidth="2" opacity=".45" />
        <path d="M132 620 C130 580 140 552 134 524" strokeWidth="2.5" opacity=".55" />
        <path d="M134 524 L120 508" strokeWidth="2" opacity=".5" />
        <path d="M62 620 C60 584 68 556 64 534" strokeWidth="2" opacity=".45" />
        <path d="M120 620 C136 590 132 566 148 546" strokeWidth="3" opacity=".4" />
      </g>

      {/* 两只飞鸟，一点闲笔 */}
      <g fill="none" stroke="#28241C" strokeWidth="2" strokeLinecap="round" opacity=".5">
        <path d="M298 152 q9 -9 18 0" />
        <path d="M326 162 q8 -8 16 0" />
      </g>
      </g>

      {/* 朱印：全画唯一的颜色，不参与渐隐 */}
      <g className="seal-stamp" transform="rotate(-3 872 96)">
        <rect x="844" y="64" width="56" height="62" rx="2" fill="#A63A28" />
        <rect x="850" y="70" width="44" height="50" rx="2" fill="none" stroke="#F9F6EC" strokeWidth="1.5" opacity=".85" />
        <text x="872" y="93" fontFamily="'Ma Shan Zheng', 'Kaiti SC', 'STKaiti', serif" fontSize="21" fill="#F9F6EC" textAnchor="middle">
          一
        </text>
        <text x="872" y="116" fontFamily="'Ma Shan Zheng', 'Kaiti SC', 'STKaiti', serif" fontSize="21" fill="#F9F6EC" textAnchor="middle">
          卷
        </text>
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
          一卷
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#start" className="nav-cta">
          订一页
        </Button>
        <Menu className="menu" label="目录" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#start" className="menu-cta">
            订一页
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

const HERO_TITLE = '一卷诗，半日闲。'

/** 竖排大标题，逐字落笔 */
function InkTitle() {
  return (
    <h1 className="ink-title" aria-label={HERO_TITLE}>
      {[...HERO_TITLE].map((char, index) => (
        <span key={index} aria-hidden="true" style={{ animationDelay: `${220 + index * 100}ms` }}>
          {char}
        </span>
      ))}
    </h1>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">一卷 · 把诗读成一幅画</p>
        <div className="hero-vert">
          <InkTitle />
          <span className="hero-seal" aria-hidden="true">
            一卷
          </span>
        </div>
        <p className="hero-note">不打卡，不推送。睡前翻开读两行，就放下。</p>
        <div className="hero-actions">
          <Button href="#poem">开卷</Button>
          <a className="ink-link" href="#ways">
            先看看怎么读
          </a>
        </div>
      </div>
      <div className="hero-art">
        <InkLandscape />
      </div>
    </section>
  )
}

const WAYS = [
  {
    verse: '不识庐山真面目',
    source: '题西林壁 · 苏轼',
    title: '逐句注释',
    copy: '字有来历，句有去处。拿不准的那一句点开，就有人给你讲明白。',
  },
  {
    verse: '夜来风雨声',
    source: '春晓 · 孟浩然',
    title: '听读',
    copy: '眼睛累了，交给耳朵。一个不紧不慢的声音替你念，适合关了灯。',
  },
  {
    verse: '空山新雨后',
    source: '山居秋暝 · 王维',
    title: '收藏成册',
    copy: '读到会心的，随手抄进诗囊。哪天想起「空山」两个字，一翻就到。',
  },
] as const

function Ways() {
  return (
    <section className="ways wrap" id="ways">
      <InkLine />
      <div className="sec-head">
        <h2 className="sec-title">读诗的三种方式</h2>
        <p className="sec-note">同一首诗，可以慢慢看，可以闭眼听，也可以抄下来带走。</p>
      </div>
      <div className="ways-grid">
        {WAYS.map(({ verse, source, title, copy }) => (
          <div className="way" key={title}>
            <div className="way-body">
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <div className="way-verse">
              <p className="verse-text">{verse}</p>
              <p className="verse-source">{source}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const PANES = ['原文', '注释', '译文']
const POEM_LINES = ['月落乌啼霜满天', '江枫渔火对愁眠', '姑苏城外寒山寺', '夜半钟声到客船']
const POEM_NOTES = [
  ['霜满天', '霜不在地上，在夜里，铺得满天都是。'],
  ['对愁眠', '「对」多解作「伴」：江枫渔火，伴着无眠的人。'],
  ['到客船', '钟声渡水而来，一声一声，落在客船上。'],
] as const
const POEM_PROSE =
  '月亮落下去，乌鸦啼了几声，霜气漫天。江边的枫树与几点渔火，伴着满怀心事的人，怎么也睡不着。姑苏城外的寒山寺，半夜的钟声，一声一声，传到客船上。'

/** 诗笺：原文、注释、译文三个笺面 */
function PoemCard() {
  const [pane, setPane] = useState(0)
  return (
    <Card className="jian fold">
      <header className="jian-head">
        <div>
          <p className="eyebrow">诗笺</p>
          <h3 className="jian-name">枫桥夜泊</h3>
          <p className="jian-author">唐 · 张继</p>
        </div>
        <div className="jian-tags">
          <Chip>七绝</Chip>
          <Chip variant="selected">在读</Chip>
        </div>
      </header>
      <Tabs items={PANES} value={pane} onChange={(index) => setPane(index)} />
      {pane === 0 && (
        <div className="jian-poem">
          {POEM_LINES.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      )}
      {pane === 1 && (
        <dl className="jian-notes">
          {POEM_NOTES.map(([term, note]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
      )}
      {pane === 2 && <p className="jian-prose">{POEM_PROSE}</p>}
      <Alert tone="info">寒山寺的钟声，每晚六点在「听读」里敲。</Alert>
      <footer className="jian-foot">
        <div className="jian-progress">
          <span className="jian-progress-label">今晚第三遍，读了一半</span>
          <Progress value={50} />
        </div>
        <div className="jian-actions">
          <Button>接着诵读</Button>
          <Button variant="ghost">抄入诗囊</Button>
        </div>
      </footer>
    </Card>
  )
}

/** 诵读台：跟着一句一句读 */
function ReciteCard() {
  return (
    <Card className="recite">
      <p className="eyebrow">诵读台</p>
      <h3>跟着读</h3>
      <p className="recite-line">月落乌啼霜满天</p>
      <p className="recite-next">下一句的注解正在研墨</p>
      <div className="recite-skeleton">
        <Skeleton width="86%" />
        <Skeleton width="64%" />
      </div>
      <div className="recite-opts">
        <Check type="checkbox" defaultChecked>
          念到哪，高亮到哪
        </Check>
        <div className="recite-opt">
          <Switch defaultChecked aria-label="慢速诵读" />
          <span>慢一些</span>
        </div>
      </div>
      <Button variant="tonal">从头再读</Button>
    </Card>
  )
}

const BAG_ROWS = [
  ['枫桥夜泊', '唐 · 张继', '在读'],
  ['山居秋暝', '唐 · 王维', '已熟读'],
  ['春晓', '唐 · 孟浩然', '今晚听'],
  ['题西林壁', '宋 · 苏轼', '待开卷'],
]

/** 诗囊：抄进来的册子 */
function BagCard() {
  return (
    <Card className="bag">
      <header className="bag-head">
        <div>
          <p className="eyebrow">诗囊</p>
          <h3>抄进来的，都在这里</h3>
        </div>
        <Toast>《枫桥夜泊》已抄入诗囊</Toast>
      </header>
      <Table head={['篇目', '出处', '状态']} body={BAG_ROWS} />
    </Card>
  )
}

function Apps() {
  return (
    <section className="apps wrap" id="poem">
      <div className="sec-head is-right">
        <h2 className="sec-title">一页在手</h2>
        <p className="sec-note">界面的样子，也照着纸来：诗笺、诵读台、诗囊。</p>
      </div>
      <div className="apps-grid">
        <div className="app-poem">
          <PoemCard />
        </div>
        <div className="app-recite">
          <ReciteCard />
        </div>
        <div className="app-bag" id="bag">
          <BagCard />
        </div>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <InkLine />
      <figure className="quote-body">
        <Avatar className="quote-seal">沅</Avatar>
        <blockquote>睡前听两首，比刷手机睡得快。听到「夜半钟声到客船」，屋里真的安静下来了。</blockquote>
        <figcaption>阿沅，常在夜里听</figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta" id="start">
      <div className="cta-inner wrap">
        <p className="eyebrow">每晚一页</p>
        <h2>明晚的月色，先订一页。</h2>
        <p className="cta-note">十点钟，寄一首诗到邮箱。不长，一页，读完正好睡。</p>
        <form className="cta-form" onSubmit={(event) => event.preventDefault()}>
          <Field label="邮箱" type="email" name="email" placeholder="you@example.com" helper="只寄诗，不寄别的。" />
          <Button type="submit">订一页</Button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid wrap">
        <div className="footer-brand">
          <span className="brand-mark">一卷</span>
          <p>诗无达诂，读到哪算哪。</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#start">订一页诗</a>
          </li>
        </ul>
      </div>
      <p className="colophon wrap">© 2026 一卷 · 纸是新的，墨是老的</p>
    </footer>
  )
}
