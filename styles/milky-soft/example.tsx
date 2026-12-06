import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Switch } from '../../src/ui'

const LINKS = [
  { href: '#hot', label: '人气捏捏' },
  { href: '#how', label: '怎么做软' },
  { href: '#custom', label: '定制奶团' },
]

export default function Example() {
  return (
    <article data-surface data-style="milky-soft">
      <SiteNav />
      <main>
        <Hero />
        <Products />
        <Craft />
        <CustomOrder />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 奶团 · 慢慢捏，好好过</p>
    </article>
  )
}

/* 小图标 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 奶滴：字标和行动区用 */
function Drop({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5C15 7 19 10.5 19 14.5A7 7 0 0 1 5 14.5C5 10.5 9 7 12 2.5Z" fill="currentColor" />
    </svg>
  )
}

/* 插画 */

/** 圆团子：产品卡里的小插画，口味不同换不同颜色 */
function Dumpling({ body, blush, drip }: { body: string; blush: string; drip: string }) {
  return (
    <svg className="dumpling" viewBox="0 0 140 110" role="img" aria-label="一只圆滚滚的奶团子">
      <ellipse cx="70" cy="100" rx="44" ry="7" fill="#F6B7C3" opacity=".5" />
      <path d="M24 72C24 44 44 28 70 28C96 28 116 44 116 72C116 88 96 96 70 96C44 96 24 88 24 72Z" fill={body} />
      <ellipse cx="52" cy="42" rx="16" ry="8" fill="#FFF9F5" opacity=".8" transform="rotate(-16 52 42)" />
      <path d="M64 28C64 22 68 20 70 15C72 20 76 22 76 28A6 6 0 0 1 64 28Z" fill={drip} />
      <g fill="none" stroke="#4A2E2B" strokeWidth="3" strokeLinecap="round">
        <path d="M56 62q5 6 10 0" />
        <path d="M78 62q5 6 10 0" />
        <path d="M66 72q5 5 10 0" />
      </g>
      <ellipse cx="46" cy="70" rx="7" ry="4.5" fill={blush} />
      <ellipse cx="94" cy="70" rx="7" ry="4.5" fill={blush} />
    </svg>
  )
}

/** 窝里的三只：草莓牛奶、焦糖布丁、抹茶奶绿 */
const PRODUCTS = [
  {
    tone: 'is-strawberry',
    name: '云朵团 · 草莓牛奶',
    note: '最软的一只，捏下去像按进枕头。',
    chips: [{ label: '草莓牛奶', variant: 'selected' as const }, { label: '限量' }],
    soft: 80,
    softLabel: '八分软 · 一捏就瘪',
    price: '¥46',
    buy: '加入购物车',
    buySmall: false,
    dumpling: { body: '#FBD3DA', blush: '#F29AAC', drip: '#FFF9F5' },
  },
  {
    tone: 'is-custard',
    name: '团子枕 · 焦糖布丁',
    note: '大了两圈，午睡抱着正好。',
    chips: [{ label: '焦糖布丁', variant: 'selected' as const }, { label: '加大' }],
    soft: 60,
    softLabel: '六分软 · 回弹慢半拍',
    price: '¥68',
    buy: '加入购物车',
    buySmall: false,
    dumpling: { body: '#FAECC9', blush: '#F29AAC', drip: '#B23A55' },
  },
  {
    tone: 'is-matcha',
    name: '麻薯捏捏 · 抹茶奶绿',
    note: '小小一只，塞进口袋刚好。',
    chips: [{ label: '抹茶奶绿', variant: 'selected' as const }],
    soft: 50,
    softLabel: '五分软 · 越捏越软',
    price: '¥29',
    buy: '带回家',
    buySmall: true,
    dumpling: { body: '#C4E7D2', blush: '#F29AAC', drip: '#8FBFA3' },
  },
]

function Products() {
  return (
    <section className="products wrap" id="hot">
      <div className="products-head">
        <p className="eyebrow">人气捏捏</p>
        <h2>这一窝最抢手。</h2>
        <p className="products-lede t-lede">
          每一只都是手作的，胖法不一样。看中哪只就带哪只，捏之前先捏捏它的小脸。
        </p>
      </div>
      <div className="products-grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  )
}

type Product = (typeof PRODUCTS)[number]

function ProductCard({ product }: { product: Product }) {
  const { dumpling } = product
  return (
    <Card hover className={`product ${product.tone}`}>
      <div className="product-media">
        <Dumpling body={dumpling.body} blush={dumpling.blush} drip={dumpling.drip} />
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-note t-caption">{product.note}</p>
        <div className="product-chips">
          {product.chips.map((chip) => (
            <Chip key={chip.label} variant={chip.variant}>{chip.label}</Chip>
          ))}
        </div>
        <div className="product-soft">
          <span className="t-label">软硬度</span>
          <Progress value={product.soft} />
          <span className="t-caption">{product.softLabel}</span>
        </div>
        <div className="product-buy">
          <span className="product-price">{product.price}</span>
          <Button small={product.buySmall}>{product.buy}</Button>
        </div>
      </div>
    </Card>
  )
}

/** 被捏扁的那只： Hero 主插画，旁边是抹茶味的小团子、奶滴和星星 */
function HeroScene() {
  return (
    <svg
      className="art"
      viewBox="0 0 720 600"
      role="img"
      aria-label="一只带腮红的奶团子被捏扁了一半，旁边站着抹茶味的小团子，天上飘着奶滴和星星"
    >
      <defs>
        <radialGradient id="milky-soft-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#FFF9F5" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFF9F5" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 奶油色的柔光与地面 */}
      <circle cx="360" cy="290" r="265" fill="url(#milky-soft-glow)" />
      <ellipse cx="360" cy="524" rx="252" ry="26" fill="#F6B7C3" opacity=".45" />

      {/* 云朵 */}
      <g fill="#FFF9F5">
        <ellipse cx="150" cy="98" rx="52" ry="18" />
        <ellipse cx="188" cy="84" rx="34" ry="14" />
        <ellipse cx="118" cy="84" rx="30" ry="12" />
        <ellipse cx="562" cy="88" rx="44" ry="15" />
        <ellipse cx="590" cy="78" rx="28" ry="12" />
      </g>

      {/* 奶滴与星星 */}
      <g transform="translate(150 286)">
        <g className="milky-drop">
          <path d="M0 -16C9 -3 13 4 13 9A13 13 0 0 1 -13 9C-13 4 -9 -3 0 -16Z" fill="#FFF9F5" />
        </g>
      </g>
      <g transform="translate(636 240)">
        <g className="milky-drop is-d1">
          <path d="M0 -16C9 -3 13 4 13 9A13 13 0 0 1 -13 9C-13 4 -9 -3 0 -16Z" fill="#FFF9F5" />
        </g>
      </g>
      <g transform="translate(524 122)">
        <g className="milky-drop is-d2">
          <path d="M0 -13C7.5 -2.5 10.5 3 10.5 7A10.5 10.5 0 0 1 -10.5 7C-10.5 3 -7.5 -2.5 0 -13Z" fill="#FFF9F5" />
        </g>
      </g>
      <g transform="translate(110 182)">
        <g className="milky-star">
          <path d="M0 -15C1.7 -6 6 -1.7 15 0C6 1.7 1.7 6 0 15C-1.7 6 -6 1.7 -15 0C-6 -1.7 -1.7 -6 0 -15Z" fill="#FFE9AE" />
        </g>
      </g>
      <g transform="translate(612 130) scale(.8)">
        <g className="milky-star is-d1">
          <path d="M0 -15C1.7 -6 6 -1.7 15 0C6 1.7 1.7 6 0 15C-1.7 6 -6 1.7 -15 0C-6 -1.7 -1.7 -6 0 -15Z" fill="#E96A92" />
        </g>
      </g>
      <g transform="translate(92 390) scale(.9)">
        <g className="milky-star is-d2">
          <path d="M0 -15C1.7 -6 6 -1.7 15 0C6 1.7 1.7 6 0 15C-1.7 6 -6 1.7 -15 0C-6 -1.7 -1.7 -6 0 -15Z" fill="#FFE9AE" />
        </g>
      </g>

      {/* 被捏扁的大团子 */}
      <g className="milky-bun">
        <path
          d="M190 470C186 400 240 344 300 344C318 344 326 362 342 362C358 362 366 344 384 344C444 344 498 400 494 470C490 506 430 518 342 518C254 518 194 506 190 470Z"
          fill="#FBD3DA"
        />
        <ellipse cx="342" cy="500" rx="150" ry="16" fill="#F6B7C3" opacity=".45" />
        <ellipse cx="292" cy="384" rx="50" ry="13" fill="#FFF9F5" opacity=".8" transform="rotate(-8 292 384)" />
        <ellipse cx="388" cy="378" rx="24" ry="8" fill="#FFF9F5" opacity=".7" />
        <g fill="none" stroke="#F29AAC" strokeWidth="3" strokeLinecap="round">
          <path d="M330 360q6 8 12 0" />
          <path d="M262 472q6 6 12 0" />
          <path d="M410 472q6 6 12 0" />
        </g>
        <g fill="none" stroke="#4A2E2B" strokeWidth="5" strokeLinecap="round">
          <path d="M300 424q11 13 22 0" />
          <path d="M366 424q11 13 22 0" />
        </g>
        <path d="M334 448q9 9 18 0" fill="none" stroke="#4A2E2B" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="276" cy="446" rx="15" ry="9" fill="#F29AAC" opacity=".9" />
        <ellipse cx="412" cy="446" rx="15" ry="9" fill="#F29AAC" opacity=".9" />
      </g>

      {/* 抹茶味的小团子 */}
      <g className="milky-mini">
        <ellipse cx="566" cy="514" rx="62" ry="10" fill="#F6B7C3" opacity=".5" />
        <circle cx="566" cy="452" r="58" fill="#C4E7D2" />
        <circle cx="536" cy="404" r="20" fill="#C4E7D2" />
        <circle cx="596" cy="404" r="20" fill="#C4E7D2" />
        <ellipse cx="566" cy="490" rx="44" ry="12" fill="#8FBFA3" opacity=".5" />
        <ellipse cx="546" cy="424" rx="18" ry="8" fill="#FFF9F5" opacity=".8" transform="rotate(-14 546 424)" />
        <circle cx="548" cy="448" r="4.5" fill="#4A2E2B" />
        <circle cx="584" cy="448" r="4.5" fill="#4A2E2B" />
        <path d="M558 462q8 8 16 0" fill="none" stroke="#4A2E2B" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="532" cy="462" rx="8" ry="5" fill="#F29AAC" />
        <ellipse cx="600" cy="462" rx="8" ry="5" fill="#F29AAC" />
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
          <Drop className="brand-drop" />
          奶团
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#book" small className="nav-cta">
          预约下单
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#book" className="menu-cta">
            预约下单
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
        <p className="eyebrow">手作慢回弹 · 捏捏与毛绒</p>
        <h1>
          捏一下，
          <span className="chip" aria-hidden="true">
            <svg viewBox="0 0 44 28">
              <rect width="44" height="28" fill="#FADDE1" />
              <path
                d="M11 20C11 14 16 10 21 10C23 10 24 12 26 12C28 12 29 10 31 10C36 10 40 14 40 20C40 23 34 24 26 24C18 24 11 23 11 20Z"
                fill="#FBD3DA"
              />
              <path d="M24 10q2 -4 4 -3" fill="none" stroke="#F29AAC" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="20" cy="17" r="1.3" fill="#4A2E2B" />
              <circle cx="28" cy="17" r="1.3" fill="#4A2E2B" />
              <circle cx="16.5" cy="18.5" r="2" fill="#F29AAC" />
              <circle cx="31.5" cy="18.5" r="2" fill="#F29AAC" />
            </svg>
          </span>{' '}
          烦恼就扁了。
        </h1>
        <p className="hero-lede t-lede">
          奶团是一窝手作的慢回弹团子，软软胖胖，
          <br />
          捏下去会慢慢鼓回来。放在桌边，深呼吸都多一点甜。
        </p>
        <Button href="#hot">去挑一只</Button>
      </div>
      <figure className="hero-art">
        <HeroScene />
      </figure>
    </section>
  )
}

/** 分层示意：奶皮、奶霜和一颗果酱心 */
function LayerScene() {
  return (
    <svg
      className="art"
      viewBox="0 0 480 360"
      role="img"
      aria-label="一只奶团子的分层剖面：外层是奶皮，里面是奶霜，最中间藏着一颗果酱心"
    >
      <ellipse cx="240" cy="300" rx="190" ry="34" fill="#F6B7C3" opacity=".4" />

      {/* 奶皮：大团子带一点软凸起 */}
      <g fill="#FFFBFA">
        <circle cx="240" cy="172" r="112" />
        <circle cx="160" cy="106" r="17" />
        <circle cx="326" cy="102" r="16" />
        <circle cx="350" cy="206" r="15" />
        <circle cx="158" cy="238" r="15" />
        <circle cx="252" cy="62" r="14" />
      </g>

      {/* 奶霜 */}
      <circle cx="240" cy="176" r="74" fill="#FADDE1" />

      {/* 果酱心，一滴果酱慢慢往下走 */}
      <g fill="#B23A55">
        <circle cx="240" cy="178" r="40" />
        <circle cx="208" cy="150" r="10" />
        <circle cx="270" cy="152" r="10" />
        <circle cx="262" cy="208" r="9" />
        <circle cx="216" cy="206" r="9" />
        <path d="M228 210C228 238 222 250 226 260A12 12 0 0 1 250 258C254 248 250 236 252 210Z" />
      </g>
      <g fill="none" stroke="#FFF4F2" strokeWidth="3" strokeLinecap="round">
        <path d="M222 172q5 6 10 0" />
        <path d="M252 172q5 6 10 0" />
        <path d="M232 186q7 7 14 0" />
      </g>

      {/* 撒在桌上的糖星 */}
      <g transform="translate(76 66)">
        <path d="M0 -13C1.5 -5 5 -1.5 13 0C5 1.5 1.5 5 0 13C-1.5 5 -5 1.5 -13 0C-5 -1.5 -1.5 -5 0 -13Z" fill="#FFE9AE" />
      </g>
      <g transform="translate(404 96) scale(.8)">
        <path d="M0 -13C1.5 -5 5 -1.5 13 0C5 1.5 1.5 5 0 13C-1.5 5 -5 1.5 -13 0C-5 -1.5 -1.5 -5 0 -13Z" fill="#E96A92" />
      </g>
      <g transform="translate(84 282) scale(.7)">
        <path d="M0 -13C1.5 -5 5 -1.5 13 0C5 1.5 1.5 5 0 13C-1.5 5 -5 1.5 -13 0C-5 -1.5 -1.5 -5 0 -13Z" fill="#FFE9AE" />
      </g>
    </svg>
  )
}

function Craft() {
  return (
    <section className="craft wrap" id="how">
      <figure className="craft-art">
        <LayerScene />
        <figcaption className="craft-legend">
          <span>
            <i className="dot is-skin" aria-hidden="true" />
            奶皮 · 哑光软胶的外皮
          </span>
          <span>
            <i className="dot is-cream" aria-hidden="true" />
            奶霜 · 慢回弹的内芯
          </span>
          <span>
            <i className="dot is-jam" aria-hidden="true" />
            果酱心 · 香味藏在这里
          </span>
        </figcaption>
      </figure>
      <div className="craft-copy">
        <p className="eyebrow">怎么做软</p>
        <h2>软，是等出来的。</h2>
        <p className="craft-lede">
          一只奶团从调色到出炉，要安安静静待上好几天。急不得，一急就硬了。
        </p>
        <ul className="craft-steps">
          <Check type="checkbox" defaultChecked>
            颜色一只一只手调，同一窝里也会有胖得不一样的伙伴
          </Check>
          <Check type="checkbox" defaultChecked>
            慢慢等它定型，气泡排匀了，捏下去才回得来
          </Check>
          <Check type="checkbox">出炉前试捏三次，太硬的那只回炉重做</Check>
        </ul>
        <Alert tone="info">软度会随季节轻轻变，冬天结实一点点，捏两下就软回来了。</Alert>
      </div>
    </section>
  )
}

function CustomOrder() {
  return (
    <section className="custom wrap" id="custom">
      <div className="custom-copy">
        <p className="eyebrow">定制奶团</p>
        <h2>捏一只照着你心意的。</h2>
        <p className="custom-lede">
          取个名字，挑个口味，剩下的交给我们。出炉那天，它会挂着奶牌来找你。
        </p>
      </div>
      <Card className="custom-card">
        <h3>这一只怎么捏</h3>
        <Field
          label="这只团子叫什么"
          placeholder="比如：汤圆、糯米、雪球"
          helper="名字会写在随行的奶牌上"
        />
        <div className="custom-flavors">
          <span className="t-label">口味</span>
          <div className="product-chips">
            <Chip variant="selected">草莓牛奶</Chip>
            <Chip>焦糖布丁</Chip>
            <Chip>抹茶奶绿</Chip>
            <Chip variant="highlight">海盐奶盖 · 新</Chip>
          </div>
        </div>
        <div className="custom-scent">
          <span>加一点奶香</span>
          <span className="custom-scent-note t-caption">放在枕边也有奶味</span>
          <Switch defaultChecked aria-label="加一点奶香" />
        </div>
        <Alert tone="info">手工定制要排一窝，出炉了先用奶牌喊你。</Alert>
        <Button>预约这一只</Button>
      </Card>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <blockquote>开会前捏三下，好像真的没那么想吵人了。它鼓回来的时候，我也跟着顺了一口气。</blockquote>
        <figcaption>
          <Avatar>桃</Avatar>
          桃桃 · 捏空了三只
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="book">
      <div className="cta-card">
        <Drop className="cta-drop" />
        <h2>下一窝正在慢慢发。</h2>
        <p>留下称呼，出炉先用奶牌喊你。捏着，比看图开心多了。</p>
        <Button>预订下一窝</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div>
        <a className="brand" href="#">
          <Drop className="brand-drop" />
          奶团
        </a>
        <p>捏一下，烦恼就扁了。</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#">来工作室坐坐</a>
        </li>
      </ul>
    </footer>
  )
}
