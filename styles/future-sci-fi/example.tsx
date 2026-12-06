import { useEffect, useState } from 'react'
import './example.css'
import {
  Alert,
  Avatar,
  Button,
  Card,
  Check,
  Chip,
  Empty,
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
  { href: '#modules', label: '舱段' },
  { href: '#telemetry', label: '遥测' },
  { href: '#specs', label: '规格' },
]

export default function Example() {
  return (
    <article data-surface data-style="future-sci-fi">
      <SiteNav />
      <main>
        <Hero />
        <Modules />
        <Telemetry />
        <Specs />
        <Quote />
        <Reserve />
      </main>
      <Footer />
    </article>
  )
}

/* 图标与装饰 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/** 品牌字标：一圈轨道 + 舱体 + 琥珀信标 */
function OrbitMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      <circle className="brand-beacon" cx="18.4" cy="6.2" r="2.2" />
    </svg>
  )
}

/* 轨道图：行星弧 + 流动的虚线轨道 + 舱段立绘 + 引线标注 */

const STARS: [number, number, number][] = [
  [48, 62, 1.1], [118, 34, 0.8], [176, 96, 1.2], [236, 48, 0.9], [300, 84, 0.7], [372, 30, 1.1],
  [438, 70, 0.8], [506, 40, 1.3], [574, 92, 0.9], [612, 150, 0.8], [36, 148, 0.9], [96, 200, 0.7],
  [560, 208, 1], [204, 152, 0.8], [468, 148, 0.7], [140, 330, 0.8], [600, 300, 0.9], [70, 268, 0.7],
]

const PANEL_LINES = [124, 158, 192]
const PANEL_LINES_R = [448, 482, 516]

function OrbitScene() {
  return (
    <svg
      viewBox="0 0 640 560"
      role="img"
      aria-label="朔望一号轨道示意图：下方是行星弧，一条倾斜的虚线轨道环绕着带两片太阳翼的舱段，标注核心舱、太阳翼与轨道高度 408 公里"
    >
      <defs>
        <linearGradient id="future-sci-fi-limb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E2A36" />
          <stop offset="0.3" stopColor="#0C1320" />
          <stop offset="1" stopColor="#060A12" />
        </linearGradient>
      </defs>

      <g fill="#9DB0CF">
        {STARS.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} opacity={r > 1 ? 0.7 : 0.4} />
        ))}
      </g>

      {/* 行星弧：一圈发丝线加一圈很淡的大气辉光 */}
      <circle cx="320" cy="1090" r="640" fill="url(#future-sci-fi-limb)" />
      <circle cx="320" cy="1090" r="640" fill="none" stroke="#3FE0E8" strokeOpacity="0.12" strokeWidth="10" />
      <circle cx="320" cy="1090" r="640" fill="none" stroke="#3FE0E8" strokeOpacity="0.6" strokeWidth="1.25" />

      {/* 轨道：外圈发丝线 + 匀速流动的青色虚线，内圈更淡 */}
      <g transform="rotate(-14 320 250)">
        <ellipse cx="320" cy="250" rx="280" ry="88" fill="none" stroke="#26354F" strokeWidth="1" />
        <ellipse
          className="orbit-flow"
          cx="320"
          cy="250"
          rx="280"
          ry="88"
          fill="none"
          stroke="#3FE0E8"
          strokeOpacity="0.55"
          strokeWidth="1.25"
          strokeDasharray="2 10"
        />
        <ellipse cx="320" cy="250" rx="214" ry="62" fill="none" stroke="#26354F" strokeWidth="1" strokeDasharray="1 7" />
      </g>

      {/* 轨道上的信标：琥珀点 + 向外呼吸的一圈 */}
      <g transform="translate(48 318)">
        <circle className="beacon-halo" r="11" fill="none" stroke="#FFB454" strokeWidth="1" />
        <circle r="3.5" fill="#FFB454" />
      </g>

      {/* 舱段立绘 */}
      <g>
        <g fill="#0E2A36" stroke="#3FE0E8" strokeOpacity="0.55" strokeWidth="1">
          <rect x="92" y="232" width="132" height="36" />
          <rect x="416" y="232" width="132" height="36" />
        </g>
        <g stroke="#3FE0E8" strokeOpacity="0.28" strokeWidth="1">
          {PANEL_LINES.map((x) => (
            <line key={x} x1={x} y1="232" x2={x} y2="268" />
          ))}
          {PANEL_LINES_R.map((x) => (
            <line key={x} x1={x} y1="232" x2={x} y2="268" />
          ))}
          <line x1="92" y1="250" x2="224" y2="250" />
          <line x1="416" y1="250" x2="548" y2="250" />
        </g>
        <g stroke="#9DB0CF" strokeOpacity="0.7" strokeWidth="1.5">
          <line x1="224" y1="250" x2="250" y2="250" />
          <line x1="390" y1="250" x2="416" y2="250" />
        </g>
        <rect x="250" y="216" width="140" height="68" rx="34" fill="#111A2B" stroke="#E6EEFB" strokeOpacity="0.85" strokeWidth="1.5" />
        <g stroke="#26354F" strokeWidth="1">
          <line x1="286" y1="218" x2="286" y2="282" />
          <line x1="354" y1="218" x2="354" y2="282" />
        </g>
        <rect x="238" y="240" width="12" height="20" rx="2" fill="#18243A" stroke="#9DB0CF" strokeWidth="1" />
        <rect x="390" y="240" width="12" height="20" rx="2" fill="#18243A" stroke="#9DB0CF" strokeWidth="1" />
        <circle cx="320" cy="250" r="16" fill="#060A12" stroke="#3FE0E8" strokeWidth="1.5" />
        <circle className="hatch-core" cx="320" cy="250" r="6" fill="#3FE0E8" />
        <line x1="340" y1="216" x2="340" y2="198" stroke="#9DB0CF" strokeWidth="1.5" />
        <circle className="antenna-dot" cx="340" cy="194" r="3" fill="#FFB454" />
      </g>

      {/* 引线标注：1px 青色细线 + 等宽小字 */}
      <g className="callout">
        <line x1="334" y1="238" x2="440" y2="150" />
        <line x1="440" y1="150" x2="496" y2="150" />
        <circle cx="334" cy="238" r="3" />
        <text className="callout-zh" x="502" y="146">核心舱</text>
        <text className="callout-en" x="502" y="164">24 m³ · 6 机位</text>
      </g>
      <g className="callout">
        <line x1="158" y1="232" x2="158" y2="190" />
        <circle cx="158" cy="232" r="3" />
        <text className="callout-zh" x="158" y="164" textAnchor="middle">太阳翼</text>
        <text className="callout-en" x="158" y="180" textAnchor="middle">2 × 18 m</text>
      </g>
      <g className="callout">
        <line x1="470" y1="470" x2="470" y2="498" />
        <text className="callout-en" x="470" y="514" textAnchor="middle">LEO · 408 KM</text>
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
          <OrbitMark />
          朔望
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#reserve" small className="nav-cta">
          预订舱位
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" className="menu-cta">
            预订舱位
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
        <p className="eyebrow">ORBITAL LAB MODULE · 轨道实验舱</p>
        <h1>
          把实验室搬到
          <br />
          408 公里之上。
        </h1>
        <p className="lede">朔望一号是一间 24 立方米的常压实验舱：6 个实验机位，92.7 分钟绕地球一圈，每天 16 次日出。</p>
        <div className="hero-chips">
          <Chip variant="selected">408 KM 轨道</Chip>
          <Chip>92.7 分钟一圈</Chip>
          <Chip>6 个实验机位</Chip>
        </div>
        <div className="hero-actions">
          <Button href="#reserve">预订舱位</Button>
          <Button href="#modules" variant="secondary">
            查看舱段
          </Button>
        </div>
      </div>
      <figure className="hero-art bracket">
        <i className="grid-layer" aria-hidden="true" />
        <OrbitScene />
      </figure>
    </section>
  )
}

const MODULES = [
  {
    code: 'CORE-01',
    name: '核心舱',
    copy: '常压实验区，24 立方米，6 个标准机位。机位自带供电与数据接口，样品箱推进去就能跑。',
    tags: ['24 m³', '6 机位', '常压'],
    load: 72,
  },
  {
    code: 'AIRLOCK-02',
    name: '气闸舱',
    copy: '1.2 米方形舱门，出舱活动与外部载荷投放都从这里走。从常压泄到真空 6 分钟。',
    tags: ['1.2 m 舱门', '6 分钟泄压'],
    load: 38,
  },
  {
    code: 'POWER-03',
    name: '能源舱',
    copy: '两片 18 米太阳翼，日照区输出 12 千瓦。进阴影区后靠电池组顶 35 分钟。',
    tags: ['2 × 18 m 太阳翼', '12 kW'],
    load: 54,
  },
]

const WINDOWS = [
  ['2027 Q1', '核心舱首飞'],
  ['2027 Q3', '货运补给'],
  ['2028 Q2', '居住舱对接'],
  ['2028 Q4', '载人常驻'],
]

function Modules() {
  return (
    <section className="sec wrap" id="modules">
      <div className="sec-head">
        <p className="eyebrow">MODULES · 三个舱段</p>
        <h2>三个舱段，一列对接。</h2>
        <p className="lede">核心舱做实验，气闸舱管出舱，能源舱供电。三段首尾对接后是一列 36 米长的舱体。</p>
      </div>
      <div className="mods-grid">
        {MODULES.map(({ code, name, copy, tags, load }) => (
          <Card key={code} hover className="mod">
            <div className="mod-top">
              <span className="mono mod-code">{code}</span>
            </div>
            <h3>{name}</h3>
            <p>{copy}</p>
            <div className="mod-tags">
              {tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
            <div className="meter">
              <div className="meter-head mono">
                <span>系统负载</span>
                <span>{load}%</span>
              </div>
              <Progress value={load} />
            </div>
          </Card>
        ))}
        <aside className="mods-note bracket">
          <p className="mono note-title">发射窗口 LAUNCH WINDOWS</p>
          <ul>
            {WINDOWS.map(([when, what]) => (
              <li key={when}>
                <span className="mono">{when}</span>
                {what}
              </li>
            ))}
          </ul>
          <p className="note-foot">窗口以每次发射通告为准，排期可能顺延。</p>
        </aside>
      </div>
    </section>
  )
}

const ORBIT_READOUTS = [
  { label: '轨道高度', value: '408', unit: 'KM' },
  { label: '周期', value: '92.7', unit: 'MIN' },
  { label: '倾角', value: '51.6', unit: '°' },
  { label: '日出', value: '16', unit: '次/日' },
]

const POWER = [
  { label: '太阳翼输出', value: 78 },
  { label: '储能', value: 64 },
  { label: '舱内负载', value: 41 },
]

function Telemetry() {
  const [tab, setTab] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <section className="sec wrap" id="telemetry">
      <div className="tele">
        <div className="tele-copy">
          <p className="eyebrow">TELEMETRY · 遥测</p>
          <h2>每个读数，都能追到源头。</h2>
          <p className="lede">舱内 400 多个测点每 10 秒上报一次。原始数据、告警阈值和处置记录放在同一屏里，导出就是原始帧。</p>
          <div className="tele-chips">
            <Chip>10 秒上报</Chip>
            <Chip>400+ 测点</Chip>
            <Chip>原始帧可导出</Chip>
          </div>
        </div>
        <Card className="tele-card bracket">
          <div className="tele-top">
            <span className="mono">SHUOWANG-1 · 遥测面板</span>
            <span className="tele-status">
              <i aria-hidden="true" />
              链路正常
            </span>
          </div>
          <Alert tone="info">下次过境窗口 T+00:12:40，数据将在窗口内同步。</Alert>
          <Tabs items={['轨道', '能源', '日志']} value={tab} onChange={setTab} />
          {tab === 0 && (
            <div className="tab-body">
              <dl className="readouts">
                {ORBIT_READOUTS.map(({ label, value, unit }) => (
                  <div key={label}>
                    <dt className="mono">{label}</dt>
                    <dd>
                      <b className="readout-num">{value}</b>
                      <span className="readout-unit">{unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="meter">
                <div className="meter-head mono">
                  <span>轨道维持余量</span>
                  <span>86%</span>
                </div>
                <Progress value={86} />
              </div>
              <div className="switch-row">
                <span>自动轨道维持</span>
                <Switch defaultChecked aria-label="自动轨道维持" />
              </div>
            </div>
          )}
          {tab === 1 && (
            <div className="tab-body">
              {POWER.map(({ label, value }) => (
                <div key={label} className="meter">
                  <div className="meter-head mono">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <Progress value={value} />
                </div>
              ))}
              <div className="prog-checks">
                <Check type="checkbox" defaultChecked>主母线 A 供电</Check>
                <Check type="checkbox" defaultChecked>主母线 B 供电</Check>
                <Check type="checkbox">省电模式</Check>
              </div>
            </div>
          )}
          {tab === 2 && (
            <div className="tab-body">
              <Empty className="log-empty">过去 24 小时没有告警。</Empty>
              <div className="load-note">
                <p className="mono">正在同步下一批遥测…</p>
                <Skeleton width="82%" />
                <Skeleton width="58%" />
              </div>
            </div>
          )}
          <div className="tele-foot">
            <Button small variant="secondary" onClick={() => setToast('遥测已同步 · T+00:00:12')}>
              同步遥测
            </Button>
            <span className="mono">上次同步 T-00:04:10</span>
          </div>
          {toast && <Toast className="app-toast">{toast}</Toast>}
        </Card>
      </div>
    </section>
  )
}

function Specs() {
  return (
    <section className="sec wrap" id="specs">
      <div className="sec-head">
        <p className="eyebrow">SPECS · 规格对比</p>
        <h2>三种舱型，同一套对接机构。</h2>
        <p className="lede">实验舱做短周期任务，居住舱支持长期驻留，货运舱只带货不带人。</p>
      </div>
      <div className="table-scroll bracket">
        <Table
          head={['规格', '实验舱', '居住舱', '货运舱']}
          body={[
            ['舱内体积', '24 m³', '56 m³', '18 m³'],
            ['常压', '是', '是', '否'],
            ['实验机位', '6', '4', '0'],
            ['乘员', '2', '6', '0'],
            ['太阳翼', '2 × 18 m', '4 × 18 m', '2 × 12 m'],
            ['任务时长', '30 天', '180 天', '90 天'],
            ['首飞窗口', '2027 Q1', '2028 Q2', '2027 Q3'],
          ]}
        />
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="sec wrap">
      <figure className="quote">
        <blockquote>
          「在轨 96 天，样品一次没有污染。
          <br />
          舱里的灯，让我分得清哪一次是日出。」
        </blockquote>
        <figcaption>
          <Avatar>汐</Avatar>
          闻汐 · 载荷专家，朔望一号首批用户
        </figcaption>
      </figure>
    </section>
  )
}

function Reserve() {
  return (
    <section className="sec wrap" id="reserve">
      <div className="cta-card bracket">
        <p className="eyebrow">NEXT WINDOW · 下一个发射窗口</p>
        <h2>2027 年 3 月，还剩 4 个舱位。</h2>
        <p className="lede">留下邮箱，我们把任务手册、载荷接口和费用清单发给你。</p>
        <form className="cta-form" onSubmit={(event) => event.preventDefault()}>
          <Field label="邮箱" type="email" placeholder="name@lab.org" helper="只用来发任务手册与窗口通知" />
          <Check type="checkbox" defaultChecked>我已阅读发射与在轨安全须知</Check>
          <Button type="submit">提交预订</Button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="foot-brand">
        <a className="brand" href="#">
          <OrbitMark />
          朔望
        </a>
        <p className="mono foot-code">SHUOWANG-1 · LEO 408 KM · 51.6° · 92.7 MIN</p>
        <p className="foot-note">本页为设计风格示例，轨道与舱段参数均为虚构设定。</p>
      </div>
      <div className="foot-side">
        <ul className="foot-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#reserve">预订</a>
          </li>
        </ul>
        <p className="foot-copy">© 2026 朔望轨道 · 轨道高度以实际发射为准。</p>
      </div>
    </footer>
  )
}
