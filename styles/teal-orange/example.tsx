import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Tabs, Toast, FullscreenExit } from '../../src/ui'

const LINKS = [
  { href: '#color-suite', label: '调色台' },
  { href: '#synopsis', label: '场记梗概' },
  { href: '#roles', label: '人物档案' },
  { href: '#ticket', label: '映前购票' },
  { href: '#credits', label: '演职员' },
]

interface SequenceSpec {
  id: 'seq04' | 'seq11' | 'seq19'
  code: string
  title: string
  location: string
  timecode: string
  lens: string
  line: string
  baseTeal: number
  baseAmber: number
  baseContrast: number
}

const SEQUENCES: SequenceSpec[] = [
  {
    id: 'seq04',
    code: 'SEQ 04',
    title: '雨夜渡口',
    location: '七号码头引桥 · 23:47',
    timecode: '01:14:22:08',
    lens: 'ANAMORPHIC 40MM T2.0',
    line: '「船号还在调度单上，可江面上连盏锚灯都没有。」',
    baseTeal: 68,
    baseAmber: 34,
    baseContrast: 62,
  },
  {
    id: 'seq11',
    code: 'SEQ 11',
    title: '高架隧道',
    location: '东江过江沉管段 · 01:18',
    timecode: '01:42:09:16',
    lens: 'ANAMORPHIC 50MM T2.4',
    line: '「钠灯每隔三十米亮一盏，足够看清前车何时熄火。」',
    baseTeal: 54,
    baseAmber: 62,
    baseContrast: 74,
  },
  {
    id: 'seq19',
    code: 'SEQ 19',
    title: '凌晨天台',
    location: '港务调度楼顶层 · 04:55',
    timecode: '02:08:51:03',
    lens: 'ANAMORPHIC 35MM T2.8',
    line: '「潮位表在五点零三分停住了，远岸亮起第一列货轮。」',
    baseTeal: 76,
    baseAmber: 46,
    baseContrast: 58,
  },
]

interface LutSpec {
  id: 'rec709' | 'kodak2383' | 'sodium'
  label: string
  short: string
  note: string
  tealDelta: number
  amberDelta: number
  contrastDelta: number
  matrix: string
}

const LUTS: LutSpec[] = [
  {
    id: 'rec709',
    label: 'REC.709 原片',
    short: 'REC.709 LOG-C',
    note: '保留 ARRI LogC3 原始动态范围，阴影呈中性潮湿冷灰，供前期监看曝光。',
    tealDelta: -14,
    amberDelta: -10,
    contrastDelta: -18,
    matrix: 'GAMMA 2.4 · 5600K',
  },
  {
    id: 'kodak2383',
    label: 'KODAK 2383 青橙',
    short: 'KODAK 2383 D65',
    note: '经典洗印胶片曲线：暗部下沉至石油深青，高光钠灯推向暖琥珀，中间调干净分离。',
    tealDelta: 12,
    amberDelta: 16,
    contrastDelta: 14,
    matrix: 'SPLIT-TONE · 2383 PRINT',
  },
  {
    id: 'sodium',
    label: '钠灯高反差',
    short: 'SODIUM PUSH +1',
    note: '迫冲一档反差，压缩低照度青影密度，强化高压钠灯光束与雨雾高光边缘。',
    tealDelta: 4,
    amberDelta: 26,
    contrastDelta: 24,
    matrix: 'HIGH-CONTRAST · 3200K',
  },
]

const ROLES = [
  {
    name: '林晚',
    title: '夜班轮渡调度员 · 工号 0419',
    tags: ['目击者', '夜班值守', '档案清白'],
    bio: '调度室里最年轻的一双手。三天前她按规程放行了一班空船；如今那班船的编号，出现在一份未曾归档的离港清单里。',
  },
  {
    name: '陈国栋',
    title: '港务局退休调度 · 返聘顾问',
    tags: ['老江城', '四十年潮表'],
    bio: '在江边看了四十年潮水。他知道哪段堤岸从来淹不了，也知道哪一年的水位记录被人悄悄换过纸。',
  },
  {
    name: '小满',
    title: '气象线实习记者 · 外来者',
    tags: ['录音笔', '台风追踪'],
    bio: '原本只为台风登陆前的现场连线而来，却在失物招领柜里认出一把属于陌生船员的黑色长柄伞。',
  },
  {
    name: '阿洪',
    title: '夜班轮机长 · 名单首行',
    tags: ['失联船员', '六号泊位'],
    bio: '港务档案注明他已在周二随货轮南下。可码头尽头的宵夜摊主记得，前晚两点他还来借过打火机。',
  },
]

const SESSIONS = [
  { short: '周五 20:30 IMAX', full: '12.18 周五 20:30 · IMAX 一号厅', code: 'NC-1218-047' },
  { short: '周五 22:40 激光巨幕', full: '12.18 周五 22:40 · 激光巨幕厅', code: 'NC-1218-119' },
  { short: '周六 19:10 杜比视界', full: '12.19 周六 19:10 · 杜比视界厅', code: 'NC-1219-083' },
]

const ZONES = ['A 区 · 中轴皇帝位', 'B 区 · 巨幕后排', 'C 区 · 边排走廊位']

const BARS = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 4, 1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 3, 1, 1, 2]

export default function Example() {
  return (
    <article data-surface data-style="teal-orange">
      <SiteNav />
      <main>
        <Hero />
        <ColorGradingSuite />
        <SynopsisAndCast />
        <Ticketing />
        <QuoteSection />
        <BillingBlock />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 潮汐影业 · 《夜潮 NIGHT TIDE》12.18 IMAX 2.39:1 全线公映</p>
    </article>
  )
}

/* 16px 极简 UI 箭头 */
function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="站点导航">
        <a className="brand" href="#">
          <span className="brand-zh">夜潮</span>
          <span className="brand-en">NIGHT TIDE · 2.39:1</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#ticket" small className="nav-cta">
          预订影票
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#ticket" className="menu-cta">
            预订影票
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

/* 2.39:1 变形宽银幕电影 Hero（纯 CSS 多层光学与遮幅构图，零简笔画 SVG） */
function Hero() {
  return (
    <section className="hero" id="screening" aria-label="夜潮 2.39:1 宽银幕首映宣发">
      <div className="letterbox-band is-top" aria-hidden="true">
        <span className="wrap letterbox-meta">
          <span>IMAX 2.39:1 ANAMORPHIC SCOPE</span>
          <span>ARRI ALEXA 65 · 40MM T2.0</span>
        </span>
      </div>

      <div className="screen wrap">
        <div className="screen-atmosphere" aria-hidden="true">
          <div className="screen-sky" />
          <div className="screen-beam" />
          <div className="screen-horizon" />
          <div className="screen-water-glint" />
          <div className="screen-flare" />
          <div className="screen-flare-core" />
          <div className="screen-scrim" />
          <div className="gate-corners">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">潮汐国际电影节 · 开幕影片</p>
          <h1 className="hero-title">夜潮</h1>
          <p className="hero-en">NIGHT TIDE</p>
          <p className="hero-tagline">潮起之前，江城无眠。台风登陆前七十二小时的港务夜班调度实录。</p>
          <p className="hero-date">
            <span className="hero-date-num">12.18</span>
            <span>全线公映 · 2.39:1 变形宽银幕 · DOLBY ATMOS</span>
          </p>
          <div className="hero-actions">
            <Button href="#ticket">预订首映席位</Button>
            <Button variant="ghost" href="#color-suite">
              进入调色监视器
            </Button>
          </div>
        </div>
      </div>

      <div className="letterbox-band is-bottom" aria-hidden="true">
        <span className="wrap letterbox-meta">
          <span>KODAK 2383 PRINT EMULATION</span>
          <span>TC 00:00:00:00 · 24.00 FPS</span>
        </span>
      </div>
    </section>
  )
}

/* 核心交互：DaVinci 场记与实时调色监视器 */
function ColorGradingSuite() {
  const [seqIndex, setSeqIndex] = useState(0)
  const [lutIndex, setLutIndex] = useState(1)
  const [flareEnabled, setFlareEnabled] = useState(true)
  const [scopeMask, setScopeMask] = useState(true)

  const seq = SEQUENCES[seqIndex]
  const lut = LUTS[lutIndex]

  const clampPct = (val: number) => Math.max(12, Math.min(96, val))
  const tealPct = clampPct(seq.baseTeal + lut.tealDelta)
  const amberPct = clampPct(seq.baseAmber + lut.amberDelta)
  const contrastPct = clampPct(seq.baseContrast + lut.contrastDelta)

  return (
    <section className="wrap section" id="color-suite">
      <header className="section-head">
        <p className="eyebrow">DI COLOR SUITE · 场记与调色监视器</p>
        <h2>在青影与钠灯之间校准一帧夜色。</h2>
      </header>

      <div className="suite-grid">
        <div className="monitor-shell">
          <div className="monitor-topbar">
            <span className="monitor-readout">
              <b>{seq.code}</b> · {seq.title}
            </span>
            <span className="monitor-readout is-teal">{seq.timecode}</span>
            <span className="monitor-readout is-muted">{seq.lens}</span>
          </div>

          <div
            className="monitor-frame"
            data-seq={seq.id}
            data-lut={lut.id}
            data-flare={flareEnabled ? 'on' : 'off'}
            data-scope={scopeMask ? 'on' : 'off'}
          >
            {/* 纯 CSS 多层光影场景层 */}
            <div className="monitor-stage" aria-hidden="true">
              <div className="stage-sky" />
              <div className="stage-primary-light" />
              <div className="stage-secondary-light" />
              <div className="stage-horizon-reflection" />
              <div className="stage-vignette" />
              <div className="stage-flare" />
            </div>

            {/* 精密光学框线与安全线 */}
            <div className="monitor-guides" aria-hidden="true">
              <span className="guide-cross" />
              <span className="guide-pill">{lut.short}</span>
              <span className="guide-pill is-right">{lut.matrix}</span>
            </div>

            {scopeMask && (
              <>
                <div className="scope-bar is-top" aria-hidden="true" />
                <div className="scope-bar is-bottom" aria-hidden="true" />
              </>
            )}

            <div className="monitor-slate">
              <p className="slate-location">{seq.location}</p>
              <p className="slate-line">{seq.line}</p>
            </div>
          </div>
        </div>

        <Card className="suite-console">
          <div className="console-block">
            <p className="console-label">01 · 选择场景帧 (SEQUENCE)</p>
            <div className="seq-list" role="group" aria-label="选择场景帧">
              {SEQUENCES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={idx === seqIndex ? 'seq-btn is-active' : 'seq-btn'}
                  onClick={() => setSeqIndex(idx)}
                >
                  <span className="seq-btn-code">{item.code}</span>
                  <span className="seq-btn-title">{item.title}</span>
                  <span className="seq-btn-tc">{item.timecode}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="console-block">
            <p className="console-label">02 · 青橙调色预设 (LUT)</p>
            <Tabs
              items={LUTS.map((item) => item.label)}
              value={lutIndex}
              onChange={setLutIndex}
              className="lut-tabs"
            />
            <p className="lut-note">{lut.note}</p>
          </div>

          <div className="console-block console-toggles">
            <label className="toggle-row">
              <span>
                <strong>变形眩光叠层</strong>
                <small>ANAMORPHIC CYAN FLARE</small>
              </span>
              <Switch
                checked={flareEnabled}
                onChange={(e) => setFlareEnabled(e.target.checked)}
                aria-label="变形眩光叠层"
              />
            </label>
            <label className="toggle-row">
              <span>
                <strong>2.39:1 宽银幕遮幅</strong>
                <small>SCOPE GATE MATTE</small>
              </span>
              <Switch
                checked={scopeMask}
                onChange={(e) => setScopeMask(e.target.checked)}
                aria-label="2.39:1 宽银幕遮幅"
              />
            </label>
          </div>

          <div className="console-block console-meters">
            <p className="console-label">03 · 色度直方分布</p>
            <div className="meter-row">
              <div className="meter-head">
                <span>石油青暗部密度</span>
                <span>{tealPct}%</span>
              </div>
              <Progress value={tealPct} tone="accent" />
            </div>
            <div className="meter-row">
              <div className="meter-head">
                <span>钠灯琥珀高光</span>
                <span>{amberPct}%</span>
              </div>
              <Progress value={amberPct} tone="primary" />
            </div>
            <div className="meter-row">
              <div className="meter-head">
                <span>胶片洗印反差</span>
                <span>{contrastPct}%</span>
              </div>
              <Progress value={contrastPct} tone="neutral" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

/* 梗概与人物档案 */
function SynopsisAndCast() {
  const [role, setRole] = useState(0)
  const current = ROLES[role]

  return (
    <section className="wrap section" id="synopsis">
      <div className="dossier-grid">
        <div className="synopsis-col">
          <header className="section-head">
            <p className="eyebrow">SYNOPSIS · 场记梗概</p>
            <h2>台风登陆前七十二小时。</h2>
          </header>
          <p className="synopsis-lede">
            轮渡调度员林晚在夜班监控里，看见了一个三天前就该随货轮离港的人。她调出泊位录像，却发现那夜的江面上没有任何船只进出。
          </p>
          <p className="synopsis-body">
            周五凌晨，天文大潮叠加台风外围风浪，水位涨至全年最高点。全片在实景码头与过江隧道完成夜拍，摄影指导仅保留钠灯路灯与港口冷青航标两支实景光源，让所有隐瞒与回答都在青橙明暗交界处显影。
          </p>
          <blockquote className="director-note">
            <p>「水本身不说话，它只是把每一束路灯拉长成证据。」</p>
            <cite>导演手记 · 陈临水</cite>
          </blockquote>
        </div>

        <div className="cast-col" id="roles">
          <header className="section-head">
            <p className="eyebrow">CAST DOSSIER · 人物档案</p>
            <h2>潮水边上的人。</h2>
          </header>
          <Card className="roles-card">
            <Tabs items={ROLES.map(({ name }) => name)} value={role} onChange={setRole} />
            <div className="roles-body">
              <Avatar className="roles-avatar">{current.name[0]}</Avatar>
              <div className="roles-info">
                <h3 className="roles-name">{current.name}</h3>
                <p className="roles-title">{current.title}</p>
                <div className="roles-tags">
                  {current.tags.map((tag) => (
                    <Chip key={tag} variant="highlight">
                      {tag}
                    </Chip>
                  ))}
                </div>
                <p className="roles-bio">{current.bio}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

/* 映前购票与实时票根 */
function StubCard({ session, zone, code }: { session: string; zone: string; code: string }) {
  let cursor = 0
  const bars = BARS.map((width) => {
    const x = cursor
    cursor += width + 2.2
    return { x, width }
  })

  return (
    <Card className="stub">
      <div className="stub-top">
        <p className="stub-name">
          夜潮 <span>NIGHT TIDE</span>
        </p>
        <Chip variant="highlight">IMAX 2.39:1</Chip>
      </div>
      <dl className="stub-rows">
        <div>
          <dt>场次</dt>
          <dd>{session}</dd>
        </div>
        <div>
          <dt>座区</dt>
          <dd>{zone}</dd>
        </div>
        <div>
          <dt>席位</dt>
          <dd>7 排 13 座</dd>
        </div>
        <div>
          <dt>电子票号</dt>
          <dd className="stub-code">{code}</dd>
        </div>
      </dl>
      <svg className="stub-barcode" viewBox="0 0 168 44" aria-hidden="true">
        <g fill="currentColor" opacity="0.82">
          {bars.map(({ x, width }) => (
            <rect key={x} x={x} width={width} height="44" />
          ))}
        </g>
      </svg>
      <p className="stub-foot">ADMIT ONE · 映前十五分钟检票入场</p>
    </Card>
  )
}

function Ticketing() {
  const [session, setSession] = useState(0)
  const [zone, setZone] = useState(0)
  const [phone, setPhone] = useState('13904128816')
  const [phoneError, setPhoneError] = useState('')
  const [agreed, setAgreed] = useState(true)
  const [remind, setRemind] = useState(true)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(false), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const handleReserve = () => {
    const cleaned = phone.replace(/\s+/g, '')
    if (!/^1\d{10}$/.test(cleaned)) {
      setPhoneError('请输入 11 位有效手机号以接收电子取票码。')
      setToast(false)
      return
    }
    setPhoneError('')
    setToast(true)
  }

  return (
    <section className="wrap section" id="ticket">
      <header className="section-head">
        <p className="eyebrow">BOX OFFICE · 映前购票</p>
        <h2>选一场，坐进暗场里。</h2>
      </header>

      <div className="ticket-grid">
        <Card className="buy-card">
          <div className="buy-head">
            <p className="buy-hall">临江影城 IMAX · 首映周排期</p>
            <Alert tone="info">一人限锁四席，开场前 30 分钟支持同城改签。</Alert>
          </div>

          <Tabs items={SESSIONS.map(({ short }) => short)} value={session} onChange={setSession} className="buy-tabs" />

          <div className="zone-row" role="group" aria-label="选择观影座区">
            <span className="zone-label">座区</span>
            {ZONES.map((name, index) => (
              <button
                key={name}
                type="button"
                className={index === zone ? 'zone-btn is-selected' : 'zone-btn'}
                onClick={() => setZone(index)}
              >
                {name}
              </button>
            ))}
          </div>

          <Field
            label="取票手机号"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              if (phoneError) setPhoneError('')
            }}
            placeholder="输入 11 位手机号"
            helper="仅用于发送电子入场码与改签提醒"
            error={phoneError || undefined}
            maxLength={11}
          />

          <div className="agree-row">
            <Check type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}>
              已阅读 IMAX 厅观影与退改须知
            </Check>
            <label className="remind">
              <Switch checked={remind} onChange={(e) => setRemind(e.target.checked)} aria-label="开场前提醒" />
              <span>开场前 45 分钟短信提醒</span>
            </label>
          </div>

          <Button disabled={!agreed} onClick={handleReserve}>
            锁定放映席位
          </Button>

          {toast && (
            <Toast className="buy-toast">
              已锁座：{SESSIONS[session].short} · {ZONES[zone]} · 7 排 13 座
            </Toast>
          )}
        </Card>

        <StubCard session={SESSIONS[session].full} zone={ZONES[zone]} code={SESSIONS[session].code} />
      </div>
    </section>
  )
}

function QuoteSection() {
  return (
    <section className="wrap section">
      <figure className="quote">
        <blockquote className="quote-text">这不是一部关于水的电影。水只是替人记住了每个人说过的谎。</blockquote>
        <figcaption className="quote-cite">《江声影评》 · 潮汐国际电影节首映场刊</figcaption>
      </figure>
    </section>
  )
}

function BillingBlock() {
  return (
    <section className="wrap section" id="credits">
      <p className="eyebrow billing-eyebrow">BILLING BLOCK · 演职员压缩竖体墙</p>
      <div className="billing" aria-label="电影演职员表">
        <p className="billing-line">
          <i>联合出品</i>
          <b>潮汐影业</b>
          <b>临江电影制片厂</b>
          <i>IMAX 制式呈现</i>
          <b>2.39:1 ANAMORPHIC</b>
        </p>
        <p className="billing-line">
          <i>导演</i>
          <b>陈临水</b>
          <i>编剧</i>
          <b>沈渔</b>
          <i>摄影指导</i>
          <b>高远</b>
          <i>调色指导</i>
          <b>严冬</b>
          <i>剪辑</i>
          <b>何朗</b>
        </p>
        <p className="billing-line">
          <i>原创配乐</i>
          <b>穆青</b>
          <i>美术指导</i>
          <b>白樨</b>
          <i>声音设计</i>
          <b>程一苇</b>
          <i>灯光指导</i>
          <b>韩江</b>
        </p>
        <p className="billing-line">
          <i>领衔主演</i>
          <b>周野</b>
          <b>宋见秋</b>
          <i>联合主演</i>
          <b>陆岸</b>
          <b>顾星然</b>
          <b>唐临</b>
        </p>
        <div className="billing-badges">
          <span>潮汐国际电影节开幕片</span>
          <span>DOLBY ATMOS</span>
          <span>KODAK 2383 DI</span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brandcol">
          <a className="brand" href="#">
            <span className="brand-zh">夜潮</span>
            <span className="brand-en">NIGHT TIDE</span>
          </a>
          <p className="footer-meta">潮汐影业 · 临江电影制片厂 · IMAX 2.39:1 变形宽银幕</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
