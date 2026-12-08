import { useEffect, useState, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Table, Toast, FullscreenExit } from '../../src/ui'

type LightMomentId = 'mist' | 'overcast' | 'bluehour'

interface LightMoment {
  id: LightMomentId
  time: string
  label: string
  kelvin: string
  lux: string
  angle: string
  ev: string
  slitSpec: string
  note: string
}

const LIGHT_MOMENTS: LightMoment[] = [
  {
    id: 'mist',
    time: '06:15',
    label: '晨雾',
    kelvin: '6400 K',
    lux: '180 lx',
    angle: '14° 北偏东',
    ev: 'EV +0.3',
    slitSpec: 'SLIT 30MM · MIST 82%',
    note: '近海平流雾穿过北向天窗窄缝，混凝土墙面呈柔和的冰雾漫射灰阶。',
  },
  {
    id: 'overcast',
    time: '13:40',
    label: '阴昼',
    kelvin: '5600 K',
    lux: '410 lx',
    angle: '38° 天顶漫射',
    ev: 'EV +1.2',
    slitSpec: 'SLIT 30MM · OVERCAST',
    note: '高云遮蔽直射日照，光束垂直切入回廊地面，结构轮廓与缝隙清晰冷峻。',
  },
  {
    id: 'bluehour',
    time: '18:50',
    label: '蓝调时刻',
    kelvin: '8200 K',
    lux: '48 lx',
    angle: '06° 水平暮光',
    ev: 'EV -1.4',
    slitSpec: 'SLIT 30MM · TWILIGHT',
    note: '海面余晖沉入深渊海蓝灰，展厅仅凭天窗缝隙残留微弱的寒铁冷光。',
  },
]

type MediumFilter = '全部' | '银盐摄影' | '空间装置' | '声场建筑'

interface WorkEntry {
  id: string
  plate: string
  title: string
  medium: Exclude<MediumFilter, '全部'>
  dims: string
  gallery: string
  studyVariant: 'is-slit' | 'is-monolith' | 'is-horizon' | 'is-cavity'
  studyLabel: string
  annotation: string
  material: string
  protocol: string
}

const WORKS: WorkEntry[] = [
  {
    id: 'slit-30mm',
    plate: 'PL. 01',
    title: '北向天窗与三十毫米光缝',
    medium: '银盐摄影',
    dims: '110 × 140 cm · 2025',
    gallery: '东翼主厅 E1',
    studyVariant: 'is-slit',
    studyLabel: 'FIG. 01 / APERTURE STUDY',
    annotation:
      '冬季连续四十二日于同一坐标架设大画幅胶片机，记录海雾浓度变化下，天窗光缝在现浇混凝土立面留下的明度迁移。',
    material: 'Baryta 硫酸钡银盐纸基手工放大，铝框无眩光博物馆级压平装裱',
    protocol: '自然天光照明 · 照度上限 150 lx',
  },
  {
    id: 'concrete-vii',
    plate: 'PL. 02',
    title: '现浇灰阶试件 VII',
    medium: '空间装置',
    dims: '240 × 60 × 18 cm · 2026',
    gallery: '沉降中庭 C2',
    studyVariant: 'is-monolith',
    studyLabel: 'FIG. 02 / MONOLITH SECTION',
    annotation:
      '七组按不同海砂含水率浇筑的混凝土墙体试件悬置于中庭，表面保留模板对拉螺栓孔与细微收缩微裂。',
    material: '低碱度波特兰水泥、北海玄武岩骨料、未封闭哑光表面',
    protocol: '禁止触碰试件切面 · 保持 1.2 m 观展距',
  },
  {
    id: 'mist-tide',
    plate: 'PL. 03',
    title: '海雾退潮线 · 06:15',
    medium: '银盐摄影',
    dims: '90 × 120 cm · 2025',
    gallery: '北廊展墙 N4',
    studyVariant: 'is-horizon',
    studyLabel: 'FIG. 03 / HORIZON GRADIENT',
    annotation:
      '退潮后的礁石滩与海岸防波堤在寒雾中消去透视边界，仅余一道极细的水平暗线区分天空与冷水。',
    material: '冷调硒调色银盐印相 · 2 mm 哑光拉丝铝板背托',
    protocol: '沿北廊单向缓行阅读',
  },
  {
    id: 'echo-38db',
    plate: 'PL. 04',
    title: '三十八分贝回声腔',
    medium: '声场建筑',
    dims: '432 Hz · 持续驻波 · 2026',
    gallery: '地下声室 B2',
    studyVariant: 'is-cavity',
    studyLabel: 'FIG. 04 / ACOUSTIC VOID',
    annotation:
      '采集冬季码头长堤与混凝土空廊的夜间环境底噪，经低通滤波后在地下弧形混凝土腔体内形成克制的低频驻波。',
    material: '四通道隐蔽式墙体传感振子、声学吸音缝隙结构',
    protocol: '每次限六人进入 · 停留建议不少于 8 分钟',
  },
]

const FILTER_OPTIONS: MediumFilter[] = ['全部', '银盐摄影', '空间装置', '声场建筑']

interface SessionSlot {
  id: string
  label: string
  date: string
  hall: string
  window: string
  seatsLeft: number
  occupancy: number
}

const SESSIONS: SessionSlot[] = [
  {
    id: 'slot-morning',
    label: '12月19日 · 06:15 晨雾场',
    date: '12月19日',
    hall: '东翼 E1 / C2',
    window: '06:15 — 08:00 · 晨雾',
    seatsLeft: 4,
    occupancy: 78,
  },
  {
    id: 'slot-noon',
    label: '12月20日 · 13:40 阴昼场',
    date: '12月20日',
    hall: '全馆东翼 · 北廊',
    window: '13:40 — 15:30 · 阴昼',
    seatsLeft: 9,
    occupancy: 50,
  },
  {
    id: 'slot-blue',
    label: '12月21日 · 18:50 蓝调场',
    date: '12月21日',
    hall: '东翼 E1 / B2 声室',
    window: '18:50 — 20:20 · 蓝调',
    seatsLeft: 2,
    occupancy: 89,
  },
]

const NAV_LINKS = [
  { href: '#aperture', label: '光缝观测' },
  { href: '#catalogue', label: '展品目录' },
  { href: '#visit', label: '场次与预约' },
]

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true" />
          寂岸美术馆
          <span className="brand-code">EXH. 04 · WINTER</span>
        </a>
        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button variant="ghost" small href="#visit" className="nav-cta">
          预约入场
        </Button>
        <Menu className="menu" label="目录" icon={<Chevron />}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#visit" small className="menu-cta">
            预约入场
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

function HeroSection({
  moment,
  onMomentChange,
}: {
  moment: LightMoment
  onMomentChange: (id: LightMomentId) => void
}) {
  return (
    <section className="hero wrap" id="aperture">
      <div className="hero-copy">
        <p className="kicker">冬季摄影与空间建筑单展 · 2026.11 — 2027.02</p>
        <div className="hero-title-group">
          <h1 className="hero-title">冬雾与混凝土</h1>
          <p className="hero-en">Winter Mist &amp; Raw Concrete</p>
        </div>
        <p className="lede">
          海雾压低了天际。北向天窗切开一道三十毫米的冷光，在现浇混凝土墙面停留二十四分钟，随后沉入蓝调。
        </p>
        <div className="hero-actions">
          <Button variant="primary" href="#catalogue">
            翻阅展品索引
          </Button>
          <span className="mono-index">59°54&apos;N · 寂岸东翼 B2</span>
        </div>
      </div>

      <div className="hero-stage">
        <figure className="aperture-mat">
          <div
            className="aperture-frame"
            data-moment={moment.id}
            role="img"
            aria-label={`纯 CSS 光学建筑构图：${moment.time} ${moment.label}，天窗光缝透入混凝土展厅`}
          >
            <div className="aperture-sky" aria-hidden="true" />
            <div className="aperture-wall-left" aria-hidden="true" />
            <div className="aperture-wall-right" aria-hidden="true" />
            <div className="aperture-plinth" aria-hidden="true" />
            <div className="aperture-beam" aria-hidden="true" />
            <div className="aperture-fog" aria-hidden="true" />
            <div className="aperture-reticle" aria-hidden="true" />
            <div className="aperture-hud-top" aria-hidden="true">
              <span>{moment.slitSpec}</span>
              <span>{moment.ev}</span>
            </div>
            <div className="aperture-hud-bottom" aria-hidden="true">
              <span>NORTH CLERESTORY</span>
              <span>
                {moment.time} · {moment.kelvin}
              </span>
            </div>
          </div>
        </figure>

        <div className="moment-controls" aria-label="展厅光影时刻切换">
          <div className="moment-switcher" role="group" aria-label="选择观测时刻">
            {LIGHT_MOMENTS.map((item) => {
              const active = item.id === moment.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`moment-btn${active ? ' is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => onMomentChange(item.id)}
                >
                  <span>{item.time}</span>
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
          <div className="moment-telemetry">
            <div className="telemetry-cell">
              <span className="mono-index">色温 / KELVIN</span>
              <span className="telemetry-value">{moment.kelvin}</span>
            </div>
            <div className="telemetry-cell">
              <span className="mono-index">光缝照度 / ILLUMINANCE</span>
              <span className="telemetry-value">{moment.lux}</span>
            </div>
            <div className="telemetry-cell">
              <span className="mono-index">入射角度 / AZIMUTH</span>
              <span className="telemetry-value">{moment.angle}</span>
            </div>
          </div>
          <p className="moment-note">{moment.note}</p>
        </div>
      </div>
    </section>
  )
}

function CatalogueSection() {
  const [filter, setFilter] = useState<MediumFilter>('全部')
  const [expandedId, setExpandedId] = useState<string>(WORKS[0].id)

  const visibleWorks = filter === '全部' ? WORKS : WORKS.filter((work) => work.medium === filter)

  useEffect(() => {
    if (!visibleWorks.some((work) => work.id === expandedId) && visibleWorks.length > 0) {
      setExpandedId(visibleWorks[0].id)
    }
  }, [filter, expandedId, visibleWorks])

  return (
    <section className="catalogue-section wrap" id="catalogue">
      <div className="section-header">
        <div className="section-header-rule">
          <div className="rule" aria-hidden="true" />
          <span className="mono-index">01 / CATALOGUE</span>
        </div>
        <div className="section-heading">
          <p className="kicker">展品目录 · EXHIBITION INDEX</p>
          <h2>四组空间摄影与构筑切片。</h2>
        </div>
        <div className="filter-bar" role="group" aria-label="按媒介筛选展品">
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option
            return (
              <button
                key={option}
                type="button"
                className={`filter-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            )
          })}
          <Chip variant="highlight">共 {String(visibleWorks.length).padStart(2, '0')} 件</Chip>
        </div>
      </div>

      <div className="catalog-list">
        {visibleWorks.map((work) => {
          const isOpen = expandedId === work.id
          return (
            <article className="catalog-item" key={work.id}>
              <button
                type="button"
                className="catalog-trigger"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? '' : work.id)}
              >
                <span className="mono-index">{work.plate}</span>
                <span className="catalog-title">{work.title}</span>
                <Chip variant={isOpen ? 'selected' : 'default'}>{work.medium}</Chip>
                <span className="catalog-dims">{work.dims}</span>
                <span className="catalog-toggle-label">{isOpen ? '− 收起档案' : '+ 展开档案'}</span>
              </button>

              {isOpen && (
                <div className="catalog-detail">
                  <div className={`study-plate ${work.studyVariant}`} aria-hidden="true">
                    <span className="study-plate-tag">{work.studyLabel}</span>
                  </div>
                  <div className="catalog-meta">
                    <p className="kicker">{work.gallery}</p>
                    <p className="catalog-annotation">{work.annotation}</p>
                    <div className="catalog-specs">
                      <div className="spec-pair">
                        <span className="mono-index">材质与工艺</span>
                        <span className="spec-val">{work.material}</span>
                      </div>
                      <div className="spec-pair">
                        <span className="mono-index">空间基准</span>
                        <span className="spec-val">{work.protocol}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

function VisitSection() {
  const [selectedSlotId, setSelectedSlotId] = useState<string>(SESSIONS[0].id)
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [quietAgreed, setQuietAgreed] = useState(true)
  const [emailError, setEmailError] = useState<string | undefined>()
  const [nameError, setNameError] = useState<string | undefined>()
  const [toastText, setToastText] = useState<string | null>(null)

  const selectedSlot = SESSIONS.find((item) => item.id === selectedSlotId) ?? SESSIONS[0]

  useEffect(() => {
    if (!toastText) return
    const timer = setTimeout(() => setToastText(null), 3600)
    return () => clearTimeout(timer)
  }, [toastText])

  function handleReserve(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedName = visitorName.trim()
    const trimmedEmail = visitorEmail.trim()

    let invalid = false
    if (!trimmedName) {
      setNameError('请填写姓名，以便核对入场名录。')
      invalid = true
    } else {
      setNameError(undefined)
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('信箱格式未完整。请确认包含 @ 与域名。')
      invalid = true
    } else {
      setEmailError(undefined)
    }

    if (invalid) return

    setToastText(`已留席 · ${trimmedName} · ${selectedSlot.label}`)
  }

  return (
    <section className="visit-section wrap" id="visit">
      <div className="section-header">
        <div className="section-header-rule">
          <div className="rule" aria-hidden="true" />
          <span className="mono-index">02 / SCHEDULE &amp; ENTRY</span>
        </div>
        <div className="section-heading">
          <p className="kicker">观展秩序与静默时段 · QUIET VIEWING</p>
          <h2>冬季自然光入场名录。</h2>
        </div>
      </div>

      <div className="visit-grid">
        <div className="visit-brief">
          <p className="lede">
            每日仅开放三场自然光时段，每场限定十八位访客进入混凝土主厅，以保留长廊内的声学静默与墙面光影。
          </p>
          <Alert tone="info">
            馆内维持 16°C 恒温与 38 dB 静默基准。展厅全程禁用闪光灯与连续快门。
          </Alert>
          <div className="capacity-box">
            <div className="capacity-head">
              <span className="mono-index">当前所选时段余位密度</span>
              <span className="mono-index">
                已登记 {selectedSlot.occupancy}% · 余 {selectedSlot.seatsLeft} 席
              </span>
            </div>
            <Progress value={selectedSlot.occupancy} tone="primary" />
            <p className="moment-note">所选场次：{selectedSlot.label}（{selectedSlot.hall}）</p>
          </div>
        </div>

        <div className="visit-panels">
          <div className="schedule-board">
            <Table
              head={['日期', '展厅动线', '自然光时段', '余席']}
              body={SESSIONS.map((slot) => [slot.date, slot.hall, slot.window, `余 ${slot.seatsLeft} 位`])}
            />
            <div className="slot-selector" role="radiogroup" aria-label="选择预约时段">
              <span className="mono-index">选择入场光影时段</span>
              <div className="slot-radio-group">
                {SESSIONS.map((slot) => (
                  <Check
                    key={slot.id}
                    type="radio"
                    name="viewing-slot"
                    checked={selectedSlotId === slot.id}
                    onChange={() => setSelectedSlotId(slot.id)}
                  >
                    {slot.label}
                  </Check>
                ))}
              </div>
            </div>
          </div>

          <Card className="reserve-card">
            <form className="reserve-form" onSubmit={handleReserve} noValidate>
              <Field
                label="访客姓名"
                placeholder="用于核对入场名录"
                value={visitorName}
                onChange={(event) => {
                  setVisitorName(event.target.value)
                  if (nameError) setNameError(undefined)
                }}
                error={nameError}
              />
              <Field
                label="电子回执信箱"
                type="email"
                placeholder="visitor@silencecoast.org"
                helper="仅发送一次入场凭证与当日海雾观测简报。"
                value={visitorEmail}
                onChange={(event) => {
                  setVisitorEmail(event.target.value)
                  if (emailError) setEmailError(undefined)
                }}
                error={emailError}
              />
              <Check
                type="checkbox"
                checked={quietAgreed}
                onChange={(event) => setQuietAgreed(event.target.checked)}
              >
                已知晓静默观展规约，独自或二人以内入场
              </Check>
              <div className="reserve-actions">
                <Button variant="primary" type="submit" disabled={!quietAgreed}>
                  登记观展时段
                </Button>
                {toastText && <Toast>{toastText}</Toast>}
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="rule" aria-hidden="true" />
      <div className="footer-meta">
        <span>寂岸美术馆 · SILENCE COAST MUSEUM · 冬季单展图录 EXH. 04</span>
        <span>雾散之后，混凝土墙面仍保留光的刻度。</span>
      </div>
    </footer>
  )
}

export default function Example() {
  const [momentId, setMomentId] = useState<LightMomentId>('mist')
  const currentMoment = LIGHT_MOMENTS.find((item) => item.id === momentId) ?? LIGHT_MOMENTS[0]

  return (
    <article data-surface data-style="cold-solitude" id="top">
      <SiteNav />
      <main>
        <HeroSection moment={currentMoment} onMomentChange={setMomentId} />
        <CatalogueSection />
        <VisitSection />
      </main>
      <Footer />
    </article>
  )
}
