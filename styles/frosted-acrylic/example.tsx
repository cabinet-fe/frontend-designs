import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#scenes', label: '三个场景' },
  { href: '#automation', label: '自动化' },
  { href: '#download', label: '下载' },
]

export default function Example() {
  return (
    <article data-surface data-style="frosted-acrylic">
      <SiteNav />
      <main>
        <Hero />
        <Scenes />
        <LightDiagram />
        <Automation />
        <Quote />
        <Cta />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 柔光 Lumo · 灯是家里最安静的一件家具</p>
    </article>
  )
}

/* 小零件 */

/** 字标：一块小板，板心一团光 */
function Logo() {
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" fill="currentColor" opacity=".35" />
      <circle cx="12" cy="12" r="2.25" fill="currentColor" />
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

/** 四颗螺柱：面板「被架起来」的证明，位置交给 CSS */
function Studs() {
  return (
    <span className="studs" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

/** 插画里四颗螺柱的坐标，对着面板四角内缩 30px */
const STUDS = [
  [330, 126],
  [630, 126],
  [330, 446],
  [630, 446],
] as const

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <Logo />
          柔光 Lumo
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#download" small className="nav-cta">
          申请内测
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#download" className="menu-cta">
            申请内测
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="glow-field" aria-hidden="true">
        <i className="glow glow-mint" />
        <i className="glow glow-peach" />
        <i className="glow glow-sky" />
      </div>
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="eyebrow">智能氛围灯 · 内测中</p>
          <h1>光，可以更柔一点。</h1>
          <p className="lede">
            柔光 Lumo 把家里的灯当作一层面板：
            <br />
            亮度、色温、场景，一格一格，调到刚刚好。
          </p>
          <Button href="#download">申请内测</Button>
        </div>
        <div className="hero-stack">
          <AppCard />
          <TempPanel />
        </div>
      </div>
    </section>
  )
}

/** 后面的面板：App 的控制界面 */
function AppCard() {
  return (
    <Card hover className="app-card">
      <Studs />
      <div className="app-head">
        <span className="app-title">客厅</span>
        <span className="app-room">三盏灯都在线</span>
      </div>
      <Tabs items={['客厅', '卧室', '书房']} aria-label="房间" />
      <div className="app-slider">
        <div className="slider-row">
          <span className="slider-name">亮度</span>
          <span className="slider-value">68%</span>
        </div>
        <Progress value={68} />
      </div>
      <div className="app-slider">
        <div className="slider-row">
          <span className="slider-name">色温</span>
          <span className="slider-value">暖白</span>
        </div>
        <Progress value={45} />
      </div>
      <div className="app-scenes">
        <Chip variant="selected">阅读</Chip>
        <Chip>晚餐</Chip>
        <Chip>影院</Chip>
      </div>
      <div className="app-foot">
        <span className="app-auto">随日落自动调暖</span>
        <Switch defaultChecked aria-label="随日落自动调暖" />
        <Button variant="secondary">全部关灯</Button>
      </div>
    </Card>
  )
}

/** 前面的小面板：只露一个当前读数 */
function TempPanel() {
  return (
    <div className="temp-panel">
      <Studs />
      <span className="temp-label">客厅 · 色温</span>
      <span className="temp-value">3400K</span>
      <span className="temp-note">暖白，读起来不费眼</span>
    </div>
  )
}

const SCENES = [
  {
    name: '阅读',
    glow: 'mint',
    value: 35,
    title: '光落在纸页上，不落在眼睛里。',
    copy: '读书的半小时，把亮度压到三成，色温落到最暖的一档。纸页是亮的，房间是暗的，就差这一点。',
  },
  {
    name: '晚餐',
    glow: 'peach',
    value: 60,
    title: '饭菜上桌，光往暖里退一档。',
    copy: '蜜桃色的光从板后透出来，菜色好看，人也坐得住。一顿饭吃完，没人想起去开大灯。',
  },
  {
    name: '影院',
    glow: 'sky',
    value: 12,
    title: '电影开场，灯沉到椅背后面。',
    copy: '只留一线天蓝色的微光，够看清遥控器，不够打断画面。散场之后，光会自己慢慢回来。',
  },
] as const

function Scenes() {
  return (
    <section className="scenes wrap" id="scenes">
      {SCENES.map((scene) => (
        <div className="scene" key={scene.name}>
          <div className="scene-copy">
            <p className="eyebrow">场景 · {scene.name}</p>
            <h2>{scene.title}</h2>
            <p>{scene.copy}</p>
          </div>
          <ScenePanel name={scene.name} glow={scene.glow} value={scene.value} />
        </div>
      ))}
    </section>
  )
}

function ScenePanel({ name, glow, value }: { name: string; glow: 'mint' | 'peach' | 'sky'; value: number }) {
  return (
    <div className={`scene-art scene-art--${glow}`}>
      <Card className="scene-card">
        <Studs />
        <div className="scene-head">
          <Chip variant="selected">{name}</Chip>
          <span className="scene-mode">场景进行中</span>
        </div>
        <div className="scene-slider">
          <div className="slider-row">
            <span className="slider-name">亮度</span>
            <span className="slider-value">{value}%</span>
          </div>
          <Progress value={value} />
        </div>
      </Card>
    </div>
  )
}

/** 视觉锚点：一块磨砂板的剖面，光从板后来，散成一团柔雾 */
function LightDiagram() {
  return (
    <figure className="diagram wrap">
      <svg
        className="diagram-art"
        viewBox="0 0 960 600"
        role="img"
        aria-label="磨砂亚克力面板的剖面：薄荷、蜜桃与天蓝三团光在板后亮着，透过半透明的板面散成柔雾；面板由四颗螺柱架起，下方铺开一池浅光。"
      >
        <defs>
          <radialGradient id="frosted-acrylic-glow-mint">
            <stop offset="0" stopColor="#C7EFE0" stopOpacity=".9" />
            <stop offset="1" stopColor="#C7EFE0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-acrylic-glow-peach">
            <stop offset="0" stopColor="#FFDCC3" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFDCC3" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-acrylic-glow-sky">
            <stop offset="0" stopColor="#C9E3F8" stopOpacity=".95" />
            <stop offset="1" stopColor="#C9E3F8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-acrylic-pool">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".75" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="frosted-acrylic-shade">
            <stop offset="0" stopColor="#233036" stopOpacity=".16" />
            <stop offset="1" stopColor="#233036" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="frosted-acrylic-plate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity=".74" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity=".42" />
          </linearGradient>
          <clipPath id="frosted-acrylic-window">
            <rect x="300" y="96" width="360" height="380" rx="36" />
          </clipPath>
          <filter id="frosted-acrylic-soften" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="36" />
          </filter>
        </defs>

        {/* 板后的三团光源 */}
        <circle className="drift drift-a" cx="332" cy="248" r="185" fill="url(#frosted-acrylic-glow-mint)" />
        <circle className="drift drift-b" cx="648" cy="182" r="165" fill="url(#frosted-acrylic-glow-peach)" />
        <circle className="drift drift-c" cx="578" cy="428" r="175" fill="url(#frosted-acrylic-glow-sky)" />

        {/* 透过板面的光：模糊后裁进板窗 */}
        <g clipPath="url(#frosted-acrylic-window)">
          <g filter="url(#frosted-acrylic-soften)">
            <circle cx="332" cy="248" r="150" fill="url(#frosted-acrylic-glow-mint)" />
            <circle cx="648" cy="182" r="135" fill="url(#frosted-acrylic-glow-peach)" />
            <circle cx="578" cy="428" r="140" fill="url(#frosted-acrylic-glow-sky)" />
          </g>
        </g>

        {/* 桌面的光池与板底的接触影 */}
        <ellipse cx="480" cy="530" rx="310" ry="48" fill="url(#frosted-acrylic-pool)" />
        <ellipse cx="480" cy="498" rx="205" ry="22" fill="url(#frosted-acrylic-shade)" />

        {/* 板面：半透明的白，顶缘接住一线亮边 */}
        <rect x="300" y="96" width="360" height="380" rx="36" fill="url(#frosted-acrylic-plate)" />
        <rect
          x="300.75"
          y="96.75"
          width="358.5"
          height="378.5"
          rx="35.25"
          fill="none"
          stroke="rgb(255 255 255 / 0.55)"
          strokeWidth="1.5"
        />
        <path d="M340 98.5h280" stroke="rgb(255 255 255 / 0.9)" strokeWidth="2" strokeLinecap="round" />

        {/* 四颗螺柱 */}
        {STUDS.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="8" fill="rgb(255 255 255 / 0.65)" stroke="rgb(255 255 255 / 0.9)" strokeWidth="1" />
            <circle cx={x} cy={y} r="3.5" fill="#8E9FA8" />
          </g>
        ))}

        {/* 悬浮的微粒 */}
        <g className="drift drift-b" fill="rgb(255 255 255 / 0.8)">
          <circle cx="228" cy="150" r="3" />
          <circle cx="716" cy="322" r="4" />
          <circle cx="214" cy="418" r="2.5" />
          <circle cx="742" cy="452" r="2.5" />
        </g>
      </svg>
      <figcaption>板后是三团光，板前是一屋子柔雾。</figcaption>
    </figure>
  )
}

function Automation() {
  return (
    <section className="automation wrap" id="automation">
      <div className="automation-copy">
        <p className="eyebrow">自动化</p>
        <h2>让光自己变化。</h2>
        <p>设一次就够了。每条自动化都会先提醒、再执行，不合适随时改回来。</p>
      </div>
      <Card className="auto-card">
        <Studs />
        <h3>日常自动化</h3>
        <div className="auto-list">
          <Check type="checkbox" defaultChecked>
            日落后，光慢慢变暖
          </Check>
          <Check type="checkbox">最后一个人离开，灯自己歇下</Check>
          <Check type="checkbox" defaultChecked>
            睡前一键落到夜灯档
          </Check>
        </div>
        <Alert tone="info">改动会先提醒一次，不会立刻生效。</Alert>
        <Button variant="tonal">新建一条自动化</Button>
      </Card>
    </section>
  )
}

function Quote() {
  return (
    <section className="quote wrap">
      <figure className="quote-card">
        <blockquote>把客厅调到 2700K 那天起，晚上十点就自然想睡了。</blockquote>
        <figcaption>
          <Avatar>遥</Avatar>
          之遥 · 柔光内测用户
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta wrap" id="download">
      <div className="cta-card">
        <Studs />
        <div className="cta-copy">
          <p className="eyebrow">内测</p>
          <h2>把第一盏灯交给柔光。</h2>
          <p>邮箱留下就好，邀请按顺序发出，一周两批。不发广告。</p>
        </div>
        <form className="cta-form" onSubmit={(event) => event.preventDefault()}>
          <Field label="邮箱" type="email" placeholder="name@example.com" helper="只用来发邀请和更新。" />
          <Button type="submit">申请内测</Button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div>
        <a className="brand" href="#">
          <Logo />
          柔光 Lumo
        </a>
        <p>把家里的光，调成想要的样子。</p>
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
