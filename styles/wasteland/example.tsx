import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Empty, Field, Menu, Progress, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#gear', label: '装备库' },
  { href: '#terminal', label: '幸存者终端' },
  { href: '#specs', label: '规格对比' },
  { href: '#restock', label: '补货预约' },
]

export default function Example() {
  return (
    <article data-surface data-style="wasteland">
      <SiteNav />
      <main>
        <Hero />
        <Gear />
        <Terminal />
        <Specs />
        <Voice />
        <Restock />
      </main>
      <Footer />
      <p className="colophon wrap">锈火 RUSTFIRE · 手艺比文明耐用</p>
    </article>
  )
}

/* 图标与插画 */

/** 下拉箭头，窄屏菜单用 */
function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}

/** 字标：一块切了角的铁牌，喷一把锈火 */
function Mark() {
  return (
    <svg className="brand-mark" viewBox="0 0 26 26" aria-hidden="true">
      <path d="M3.5 3.5h19v19h-19z" fill="none" stroke="#D97C2E" strokeWidth="2" />
      <path d="M13 6.5c3.2 2.8 4.2 5.3 2.5 7.6-1.1 1.5-3.6 1.6-4.7.2-1.5-2-.4-5 2.2-7.8z" fill="#F2B638" />
      <path d="M7.5 19.5h7" stroke="#7C4517" strokeWidth="2" />
    </svg>
  )
}

/* 三件装备的硬线条图标，2px 描边、直角端点 */
const glyphProps = {
  className: 'gear-glyph',
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'butt' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
}

function ShovelGlyph() {
  return (
    <svg {...glyphProps}>
      <path d="M18 5h12M24 5v14" />
      <path d="M24 19c-7 0-11 6-11 13 0 6 4 9 11 9s11-3 11-9c0-7-4-13-11-13z" />
      <circle cx="24" cy="19" r="2.5" />
    </svg>
  )
}

function FilterGlyph() {
  return (
    <svg {...glyphProps}>
      <rect x="6" y="18" width="24" height="12" />
      <path d="M12 18l6 12M20 18l6 12" strokeWidth="2" />
      <path d="M30 24c6 0 8 4 8 10v4" />
      <rect x="34" y="38" width="8" height="6" />
    </svg>
  )
}

function MaskGlyph() {
  return (
    <svg {...glyphProps}>
      <circle cx="24" cy="22" r="13" />
      <circle cx="19" cy="19" r="4" />
      <circle cx="29" cy="19" r="4" />
      <circle cx="24" cy="28" r="4.5" />
      <path d="M11 16l-5-3M37 16l5-3" />
    </svg>
  )
}

/** 防毒面具 FM-9：挂在一块切角的铁板上。本风格的视觉锚点 */
function MaskScene() {
  return (
    <svg
      className="mask-art"
      viewBox="0 0 720 620"
      role="img"
      aria-label="挂在铁板上的 FM-9 防毒面具：双镜片、锈橙滤罐、黄黑警示条纹和辐射标志"
    >
      <defs>
        <linearGradient id="wasteland-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2D21" />
          <stop offset="1" stopColor="#2E241B" />
        </linearGradient>
        <pattern id="wasteland-stripes" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="36" height="36" fill="#1A1410" />
          <rect width="18" height="36" fill="#F2B638" />
        </pattern>
      </defs>

      {/* 背板：右下角被砸掉一角的铁板 */}
      <polygon points="40,28 680,28 680,592 64,592 40,568" fill="#2E241B" stroke="#4A3A2A" strokeWidth="2" />
      <g fill="#8C7961">
        <circle cx="58" cy="46" r="4" />
        <circle cx="662" cy="46" r="4" />
        <circle cx="662" cy="574" r="4" />
        <circle cx="86" cy="566" r="4" />
      </g>

      {/* 警示条纹带 */}
      <rect x="40" y="76" width="640" height="30" fill="url(#wasteland-stripes)" />
      <rect x="40" y="74" width="640" height="2" fill="#4A3A2A" />
      <rect x="40" y="106" width="640" height="2" fill="#4A3A2A" />

      {/* 喷漆模板字与规格刻线 */}
      <text x="84" y="172" fontFamily="'Black Ops One', sans-serif" fontSize="46" letterSpacing="6" fill="#C79A2A" opacity="0.9">
        FM-9
      </text>
      <g fill="#C0AC8E" opacity="0.55">
        <rect x="84" y="188" width="120" height="8" />
        <rect x="212" y="188" width="84" height="8" />
        <rect x="304" y="188" width="100" height="8" />
      </g>
      <text
        x="84"
        y="240"
        fontFamily="'Share Tech Mono', 'PingFang SC', 'Microsoft YaHei', monospace"
        fontSize="15"
        letterSpacing="3"
        fill="#8C7961"
      >
        滤罐式防毒面具
      </text>

      {/* 背带与扣具 */}
      <polygon points="232,300 88,258 88,318 236,352" fill="#2E241B" stroke="#4A3A2A" strokeWidth="3" />
      <polygon points="488,300 632,258 632,318 484,352" fill="#2E241B" stroke="#4A3A2A" strokeWidth="3" />
      <g fill="#3A2D21" stroke="#4A3A2A" strokeWidth="3">
        <rect x="100" y="270" width="34" height="36" />
        <rect x="586" y="270" width="34" height="36" />
      </g>
      <g fill="#8C7961">
        <rect x="106" y="278" width="22" height="4" />
        <rect x="106" y="290" width="22" height="4" />
        <rect x="592" y="278" width="22" height="4" />
        <rect x="592" y="290" width="22" height="4" />
      </g>
      <rect x="176" y="282" width="16" height="46" fill="#6E7842" stroke="#4A3A2A" strokeWidth="2" />
      <rect x="528" y="282" width="16" height="46" fill="#6E7842" stroke="#4A3A2A" strokeWidth="2" />

      {/* 面具壳体 */}
      <path
        d="M360 215C456 215 525 288 525 380C525 472 456 545 360 545C264 545 195 472 195 380C195 288 264 215 360 215Z"
        fill="url(#wasteland-shell)"
        stroke="#4A3A2A"
        strokeWidth="4"
      />
      <path d="M262 288a128 128 0 0 1 52-46" fill="none" stroke="#E68D3F" strokeWidth="2" opacity="0.6" />
      <path d="M472 500a128 128 0 0 1-40 26" fill="none" stroke="#E68D3F" strokeWidth="2" opacity="0.4" />

      {/* 镜片 */}
      <g>
        <circle cx="296" cy="352" r="60" fill="#1A1410" stroke="#7C4517" strokeWidth="10" />
        <circle cx="424" cy="352" r="60" fill="#1A1410" stroke="#7C4517" strokeWidth="10" />
        <circle cx="296" cy="352" r="44" fill="none" stroke="#4A3A2A" strokeWidth="3" />
        <circle cx="424" cy="352" r="44" fill="none" stroke="#4A3A2A" strokeWidth="3" />
        <path d="M258 330a44 44 0 0 1 24-18" fill="none" stroke="#C0AC8E" strokeWidth="5" opacity="0.55" />
        <path d="M386 330a44 44 0 0 1 24-18" fill="none" stroke="#C0AC8E" strokeWidth="5" opacity="0.55" />
        <g fill="#C0AC8E">
          <circle cx="296" cy="288" r="2.5" />
          <circle cx="240" cy="376" r="2.5" />
          <circle cx="424" cy="288" r="2.5" />
          <circle cx="480" cy="376" r="2.5" />
        </g>
      </g>

      {/* 鼻板 */}
      <path d="M344 316h32v40q0 10-16 10t-16-10z" fill="#2E241B" stroke="#4A3A2A" strokeWidth="3" />

      {/* 滤罐：锈橙漆面磨掉一半 */}
      <circle cx="360" cy="470" r="58" fill="#D97C2E" stroke="#7C4517" strokeWidth="6" />
      <path d="M322 438a56 56 0 0 1 76 0" fill="none" stroke="#E68D3F" strokeWidth="5" opacity="0.7" />
      <rect x="330" y="440" width="60" height="9" rx="4.5" fill="#7C4517" />
      <rect x="330" y="486" width="60" height="9" rx="4.5" fill="#7C4517" />
      <circle cx="360" cy="468" r="8" fill="#1A1410" stroke="#7C4517" strokeWidth="3" />
      <g fill="#7C4517">
        <circle cx="360" cy="418" r="3" />
        <circle cx="318" cy="490" r="3" />
        <circle cx="402" cy="490" r="3" />
      </g>

      {/* 侧接口与发声阀 */}
      <circle cx="478" cy="452" r="24" fill="#3A2D21" stroke="#4A3A2A" strokeWidth="4" />
      <circle cx="478" cy="452" r="9" fill="#6E7842" stroke="#4A3A2A" strokeWidth="2" />
      <circle cx="242" cy="452" r="20" fill="#1A1410" stroke="#4A3A2A" strokeWidth="4" />
      <g stroke="#8C7961" strokeWidth="2">
        <path d="M232 444h20M230 452h24M232 460h20" />
      </g>

      {/* 辐射标志牌 */}
      <g transform="rotate(-5 560 160)">
        <rect x="518" y="118" width="84" height="84" fill="#F2B638" stroke="#4A3A2A" strokeWidth="2.5" />
        <g transform="translate(560 162)" fill="#1A1410">
          <path d="M-10 -17.32A20 20 0 0 1 10 -17.32L3.5 -6.06A7 7 0 0 0 -3.5 -6.06Z" />
          <path d="M-10 -17.32A20 20 0 0 1 10 -17.32L3.5 -6.06A7 7 0 0 0 -3.5 -6.06Z" transform="rotate(120)" />
          <path d="M-10 -17.32A20 20 0 0 1 10 -17.32L3.5 -6.06A7 7 0 0 0 -3.5 -6.06Z" transform="rotate(240)" />
          <circle r="5" />
        </g>
      </g>

      {/* 吊牌：质检通过，绳挂在左下铆钉上 */}
      <path d="M112 510L78 560" stroke="#8C7961" strokeWidth="2" />
      <g transform="rotate(-7 150 524)">
        <rect x="96" y="492" width="112" height="64" fill="#EFE6D4" stroke="#4A3A2A" strokeWidth="2" />
        <circle cx="112" cy="510" r="5" fill="#1A1410" />
        <text x="126" y="524" fontFamily="'Share Tech Mono', monospace" fontSize="17" letterSpacing="2" fill="#1A1410">
          QC PASS
        </text>
        <text
          x="126"
          y="544"
          fontFamily="'Share Tech Mono', 'PingFang SC', 'Microsoft YaHei', monospace"
          fontSize="13"
          fill="#1A1410"
          opacity="0.7"
        >
          七号避难所 检
        </text>
      </g>

      {/* 划痕与锈斑 */}
      <g stroke="#C0AC8E" strokeWidth="1.5" opacity="0.4">
        <path d="M606 318l44-22M96 420l44-22" />
      </g>
      <path d="M598 538q10-14 24-8 16 6 8 20-8 12-22 6-14-6-10-18z" fill="#7C4517" opacity="0.45" />
      <ellipse cx="80" cy="252" rx="14" ry="9" fill="#7C4517" opacity="0.4" />
      <text
        x="470"
        y="578"
        fontFamily="'Share Tech Mono', monospace"
        fontSize="13"
        letterSpacing="2"
        fill="#8C7961"
        opacity="0.8"
      >
        RUSTFIRE SUPPLY
      </text>
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <Mark />
          <span className="brand-cn">锈火</span>
          <span className="brand-en">RUSTFIRE</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#gear" small className="nav-cta">
          进入商店
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#gear" className="menu-cta">
            进入商店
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
        <p className="eyebrow">
          <span className="eyebrow-flag" aria-hidden="true" />
          RUSTFIRE · 求生装备与防护
        </p>
        <h1>活过下一个冬天。</h1>
        <p className="lede">铲、净水、面具。出厂前砸过、泡过、冻过——到你手里，就是能用的家伙。</p>
        <Button href="#gear">看看家伙</Button>
        <p className="hero-spec">批次 011 · 件件通过砸、泡、冻三关</p>
      </div>
      <figure className="crate-wrap hero-art">
        <div className="crate hero-plate">
          <MaskScene />
        </div>
      </figure>
    </section>
  )
}

function Gear() {
  return (
    <section className="gear wrap" id="gear">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-flag" aria-hidden="true" />
          01 · 装备库
        </p>
        <h2>挑趁手的。</h2>
        <p className="section-note">件件能修，件件有编号。修不了的，说明你该再备一把。</p>
      </header>
      <div className="gear-grid">
        <div className="crate-wrap gear-a">
          <Card hover className="crate gear-card">
            <div className="gear-top">
              <ShovelGlyph />
              <span className="gear-code">M-2</span>
            </div>
            <h3>工兵铲 · 折叠式</h3>
            <p className="gear-note">锰钢铲刃，砍、撬、剁都行。柄是整根山核桃木，断了能换，别将就。</p>
            <div className="gear-chips">
              <Chip>锰钢铲刃</Chip>
              <Chip>740 g</Chip>
              <Chip variant="highlight">可换件</Chip>
            </div>
            <div className="gear-dur">
              <span className="gear-dur-label">耐久</span>
              <Progress value={86} className="gear-bar" />
              <span className="gear-num">86</span>
            </div>
            <div className="gear-buy">
              <span className="gear-price">¥268</span>
              <Button variant="tonal" small>
                加入装备清单
              </Button>
            </div>
          </Card>
        </div>

        <div className="crate-wrap gear-b">
          <Card hover className="crate gear-card">
            <div className="gear-top">
              <FilterGlyph />
              <span className="gear-code">FP-2</span>
            </div>
            <h3>净水杆 · 手压式</h3>
            <p className="gear-note">陶芯滤到 0.1 微米，泥水进去，能喝的水出来。不用电源，手劲就够。</p>
            <div className="gear-chips">
              <Chip>陶芯滤芯</Chip>
              <Chip>咬嘴可换</Chip>
              <Chip variant="highlight">无需电源</Chip>
            </div>
            <div className="gear-dur">
              <span className="gear-dur-label">耐久</span>
              <Progress value={72} className="gear-bar" />
              <span className="gear-num">72</span>
            </div>
            <div className="gear-buy">
              <span className="gear-price">¥189</span>
              <Button variant="tonal" small>
                加入装备清单
              </Button>
            </div>
          </Card>
        </div>

        <div className="crate-wrap gear-c">
          <Card hover className="crate gear-card gear-wide">
            <div className="gear-glyph-box">
              <MaskGlyph />
            </div>
            <div className="gear-wide-body">
              <div className="gear-top">
                <h3>防毒面具 · 滤罐式</h3>
                <span className="gear-code">FM-9</span>
              </div>
              <p className="gear-note">全景镜片，单向气阀。滤罐全店通用，上地面之前，先试密合。</p>
              <div className="gear-chips">
                <Chip>全景镜片</Chip>
                <Chip>气阀单向</Chip>
                <Chip variant="highlight">滤罐通用</Chip>
              </div>
              <div className="gear-buy">
                <div className="gear-dur">
                  <span className="gear-dur-label">耐久</span>
                  <Progress value={91} className="gear-bar" />
                  <span className="gear-num">91</span>
                </div>
                <span className="gear-price">¥345</span>
                <Button variant="tonal" small>
                  加入装备清单
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Terminal() {
  const [tab, setTab] = useState(0)
  const [synced, setSynced] = useState(false)

  useEffect(() => {
    if (!synced) return
    const timer = setTimeout(() => setSynced(false), 2600)
    return () => clearTimeout(timer)
  }, [synced])

  return (
    <section className="terminal wrap" id="terminal">
      <header className="section-head">
        <p className="eyebrow">
          <span className="eyebrow-flag" aria-hidden="true" />
          02 · 幸存者终端
        </p>
        <h2>七号避难所，实时。</h2>
      </header>
      <div className="crate-wrap term-wrap">
        <Card className="crate term-card">
          <div className="term-head">
            <span className="term-title">SHELTER-07 终端</span>
            <span className="term-lamp" aria-hidden="true" />
          </div>
          <Tabs items={['补给', '装备', '日志']} value={tab} onChange={setTab} className="term-tabs" />
          <div className="term-screen">
            <span className="term-scan" aria-hidden="true" />
            {tab === 0 && (
              <div className="term-panel">
                <div className="term-readout">
                  <span className="term-readout-num">-11°C</span>
                  <span className="term-readout-label">地面 · 实时</span>
                </div>
                <div className="term-supply">
                  <div className="term-row">
                    <span>饮用水</span>
                    <Progress value={64} />
                    <span className="term-num">64%</span>
                  </div>
                  <div className="term-row">
                    <span>罐头</span>
                    <Progress value={41} />
                    <span className="term-num">41%</span>
                  </div>
                  <div className="term-row">
                    <span>药品</span>
                    <Progress value={77} />
                    <span className="term-num">77%</span>
                  </div>
                </div>
                <Alert tone="danger">辐射水平升高。非必要，别上地面。</Alert>
              </div>
            )}
            {tab === 1 && (
              <div className="term-panel term-checks">
                <Check type="checkbox" defaultChecked>
                  铲刃已磨，木柄上过油
                </Check>
                <Check type="checkbox" defaultChecked>
                  滤罐余量够撑两周
                </Check>
                <Check type="checkbox">手摇发电机的电容鼓包了，等下一批货</Check>
              </div>
            )}
            {tab === 2 && (
              <Empty className="term-empty">
                <p className="t-body">日志烧掉取暖了。</p>
                <p className="t-caption">天冷，优先级就是这么定的。</p>
              </Empty>
            )}
          </div>
          <div className="term-foot">
            {synced && <Toast>&gt;&gt; 卫星连上了。带宽留给更急的人，日志下次一起发。</Toast>}
            <Button variant="secondary" small onClick={() => setSynced(true)}>
              同步日志
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}

function Specs() {
  return (
    <section className="specs wrap" id="specs">
      <div className="specs-grid">
        <div className="specs-copy">
          <p className="eyebrow">
            <span className="eyebrow-flag" aria-hidden="true" />
            03 · 规格对比
          </p>
          <h2>数字说话，别的免谈。</h2>
          <p>三件主力装备的重量、耐久、可换件，全写在明面上。表里看中的，店里都有。</p>
          <span className="specs-flag" aria-hidden="true" />
        </div>
        <div className="crate-wrap">
          <Card className="crate specs-card">
            <div className="table-scroll">
              <Table
                head={['装备', '自重', '耐久评级', '可换件']}
                body={[
                  ['M-2 工兵铲', '740 g', 'A', '铲刃、木柄'],
                  ['FP-2 净水杆', '310 g', 'B', '滤芯、咬嘴'],
                  ['FM-9 防毒面具', '560 g', 'A', '滤罐、镜片'],
                ]}
              />
            </div>
            <p className="specs-footnote">耐久评级：A 按五年硬用测的，B 按两年。评级都是砸出来的，不是填的。</p>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Voice() {
  return (
    <section className="voice wrap">
      <figure className="voice-card">
        <span className="voice-flag" aria-hidden="true" />
        <blockquote>去年雪把门堵了三天，是这把铲开的路。铲到现在没散架，人也是。</blockquote>
        <figcaption>
          <Avatar>魏</Avatar>
          <span>老魏 · 七号避难所值夜的人</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Restock() {
  return (
    <section className="restock wrap" id="restock">
      <div className="crate-wrap">
        <div className="crate restock-card">
          <div className="restock-copy">
            <p className="eyebrow">04 · 补货预约</p>
            <h2>下一批货，在路上。</h2>
            <p>滤罐、碘片、防潮火柴。到了就发一次通告，不发广告。</p>
          </div>
          <form className="restock-form" onSubmit={(event) => event.preventDefault()}>
            <Field label="通讯邮箱" type="email" placeholder="you@shelter-07.dz" helper="只发补货通告。弹药广告也没有。" />
            <Button type="submit">留个信箱</Button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#">
          <Mark />
          <span className="brand-cn">锈火</span>
          <span className="brand-en">RUSTFIRE</span>
        </a>
        <p>出厂就带划痕。</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#">写信给七号避难所</a>
        </li>
      </ul>
    </footer>
  )
}
