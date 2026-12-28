import { useState } from 'react'
import '../../src/ui'
import './example.css'
import {
  Alert,
  Button,
  Check,
  Chip,
  Empty,
  Field,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
  Toast,
  FullscreenExit,
} from '../../src/ui'

type StageId = 'magenta' | 'cobalt' | 'lime'

interface StageTicket {
  id: StageId
  label: string
  code: string
  title: string
  subtitle: string
  time: string
  venue: string
  soundSystem: string
  capacityLabel: string
  load: number
  serial: string
  bars: number[]
}

const STAGES: StageTicket[] = [
  {
    id: 'magenta',
    label: '洋红主舞台',
    code: 'STG-01',
    title: '洋红主舞台 · 穹顶脉冲',
    subtitle: 'MAIN DOME / 视听现场',
    time: '10.16 — 10.18 · 19:30–23:00',
    venue: '西岸穹顶主仓库',
    soundSystem: '四声道线阵低音 · 104 dB 校准',
    capacityLabel: '当前席位占用',
    load: 84,
    serial: 'PLS-26-M01-884',
    bars: [3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 2],
  },
  {
    id: 'cobalt',
    label: '钴蓝黑胶屋',
    code: 'STG-02',
    title: '钴蓝黑胶屋 · 地下模拟',
    subtitle: 'VINYL VAULT / 全模拟声场',
    time: '10.16 — 10.18 · 15:00–21:30',
    venue: '油罐 4 号地下室',
    soundSystem: '号角全频双声道 · 纯模拟直驱',
    capacityLabel: '当前席位占用',
    load: 62,
    serial: 'PLS-26-C02-419',
    bars: [2, 3, 1, 4, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 1, 3, 4, 1, 2],
  },
  {
    id: 'lime',
    label: '柠檬市集',
    code: 'STG-03',
    title: '柠檬市集 · 声学与纸本',
    subtitle: 'OPEN YARD / 独立出版与合成器',
    time: '10.16 — 10.18 · 12:00–20:00',
    venue: '滨江露天广场',
    soundSystem: '开放式模块化工作台 · 16 组摊位',
    capacityLabel: '日间入场热度',
    load: 71,
    serial: 'PLS-26-L03-702',
    bars: [4, 2, 1, 3, 2, 4, 1, 2, 1, 3, 4, 2, 3, 1, 2, 4, 1, 3, 2, 1],
  },
]

const DAYS = ['全部日程', '10.16 周五', '10.17 周六', '10.18 周日'] as const

interface LineupSession {
  id: string
  day: (typeof DAYS)[number]
  time: string
  stage: StageId
  stageName: string
  artist: string
  setTitle: string
  format: string
  accent: 'magenta' | 'cobalt' | 'lime' | 'yellow' | 'tangerine'
  available: boolean
  span: 'wide' | 'narrow'
}

const LINEUP: LineupSession[] = [
  {
    id: 's1',
    day: '10.16 周五',
    time: '20:30–22:00',
    stage: 'magenta',
    stageName: '洋红主舞台',
    artist: '林屿与脉冲弦乐组',
    setTitle: '高饱和波形切片（首演）',
    format: '模块化合成器 × 八人弦乐四声道',
    accent: 'magenta',
    available: true,
    span: 'wide',
  },
  {
    id: 's2',
    day: '10.16 周五',
    time: '18:00–19:30',
    stage: 'cobalt',
    stageName: '钴蓝黑胶屋',
    artist: 'Kuroda Modular',
    setTitle: '1978 东京磁带环路重构',
    format: '双黑胶唱机 × 盘式磁带延时',
    accent: 'cobalt',
    available: true,
    span: 'narrow',
  },
  {
    id: 's3',
    day: '10.17 周六',
    time: '14:30–16:30',
    stage: 'lime',
    stageName: '柠檬市集',
    artist: '南岸印物社 × 声波出版局',
    setTitle: '丝网印黑胶封套即时工作坊',
    format: '现场套色压印 · 可带走限定海报',
    accent: 'lime',
    available: true,
    span: 'narrow',
  },
  {
    id: 's4',
    day: '10.17 周六',
    time: '21:00–22:45',
    stage: 'magenta',
    stageName: '洋红主舞台',
    artist: 'Mona Vance',
    setTitle: '霓虹频闪与低频建筑学',
    format: 'Live A/V · 激光投影联动阵列',
    accent: 'yellow',
    available: false,
    span: 'wide',
  },
  {
    id: 's5',
    day: '10.18 周日',
    time: '16:30–18:00',
    stage: 'cobalt',
    stageName: '钴蓝黑胶屋',
    artist: '陈昼 / 模拟振荡器',
    setTitle: '落日之前的三十分贝缓拍',
    format: 'Buchla 200e 现场即兴',
    accent: 'tangerine',
    available: true,
    span: 'wide',
  },
  {
    id: 's6',
    day: '10.18 周日',
    time: '19:30–21:00',
    stage: 'lime',
    stageName: '柠檬市集',
    artist: 'Sora & 磁带回环',
    setTitle: '闭幕声景 · 黄浦江面采样',
    format: '环境田野采样 × 露天合唱',
    accent: 'cobalt',
    available: true,
    span: 'narrow',
  },
]

const STAGE_SPECS = [
  ['洋红主舞台 / STG-01', '西岸穹顶主仓库', '18.5 m', '四声道线阵低音', '余票约 16%'],
  ['钴蓝黑胶屋 / STG-02', '油罐 4 号地下室', '6.2 m', '号角全频双声道', '余票充足'],
  ['柠檬市集 / STG-03', '滨江露天广场', '露天', '分布式模块化监听', '自由核验入场'],
]

const MARQUEE_ITEMS = [
  'PULSE 2026',
  '10.16—10.18 上海西岸',
  '三座声场仓库',
  '高饱和视觉现场',
  '全模拟黑胶地下室',
  '丝网印票根压印',
]

const LINKS = [
  { href: '#lineup', label: '现场排期' },
  { href: '#stages', label: '舞台声场' },
  { href: '#pass', label: '通票预约' },
]

/* 精密几何符号（仅限 UI 图标、品牌四格标、条形码与同心圆印章） */

function PulseMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="9" height="9" rx="2" className="mark-a" />
      <rect x="13" y="2" width="9" height="9" rx="4.5" className="mark-b" />
      <rect x="2" y="13" width="9" height="9" rx="4.5" className="mark-c" />
      <rect x="13" y="13" width="9" height="9" rx="2" className="mark-d" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StageSeal({ code }: { code: string }) {
  return (
    <svg className="ticket-seal" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="32" x2="16" y2="32" stroke="currentColor" strokeWidth="1.5" />
      <line x1="48" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="32"
        y="35"
        textAnchor="middle"
        fill="currentColor"
        fontSize="9"
        fontWeight="700"
        fontFamily="var(--font-label)"
      >
        {code}
      </text>
    </svg>
  )
}

function Barcode({ bars, serial }: { bars: number[]; serial: string }) {
  let cursor = 0
  const rects = bars.map((widthUnit, index) => {
    const w = widthUnit * 3
    const x = cursor
    cursor += w + 4
    return <rect key={`${serial}-${index}`} x={x} y="0" width={w} height="34" fill="currentColor" />
  })

  return (
    <div className="barcode-wrap">
      <svg
        className="barcode-svg"
        viewBox={`0 0 ${Math.max(cursor - 4, 100)} 34`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`票根条形码 ${serial}`}
      >
        {rects}
      </svg>
      <span className="barcode-serial">{serial}</span>
    </div>
  )
}

/* 顶部胶囊导航 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <PulseMark />
          <span>PULSE 2026</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#pass" small className="nav-cta">
          预约入场
        </Button>
        <Menu className="menu" label="导航菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#pass" className="menu-cta">
            预约入场
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

/* Hero：当代平面海报排印 × 实体交互演出票根生成器 */

function Hero() {
  const [stageId, setStageId] = useState<StageId>('magenta')
  const [issuedList, setIssuedList] = useState<Record<StageId, number>>({
    magenta: 0,
    cobalt: 0,
    lime: 0,
  })
  const [lastIssued, setLastIssued] = useState<string | null>(null)

  const activeStage = STAGES.find((stage) => stage.id === stageId) ?? STAGES[0]
  const issueCount = issuedList[activeStage.id]

  const handleIssue = () => {
    const nextCount = issueCount + 1
    setIssuedList((prev) => ({ ...prev, [activeStage.id]: nextCount }))
    setLastIssued(`${activeStage.label} · 票号 ${activeStage.serial}（第 ${nextCount} 张已压印）`)
  }

  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="hero-meta-row">
          <span className="eyebrow-pill">10.16 — 10.18 · SHANGHAI WEST BUND</span>
          <Chip variant="highlight">三日声色艺术节</Chip>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-en">PULSE</span>
          <span className="hero-title-zh">热烈脉冲。</span>
        </h1>

        <p className="lede">
          三天、三座工业声场仓库、十二组合成器与视听现场。在右侧切换舞台，实时压印属于你的实体入场票根。
        </p>

        {/* 纯 CSS 几何棋盘格高反差丝带 */}
        <div className="checker-ribbon" aria-hidden="true">
          <div className="checker-band" />
          <span className="checker-code">EDITION 05 · WEST BUND</span>
        </div>

        <div className="hero-actions">
          <Button href="#lineup">浏览现场排期</Button>
          <Button href="#pass" variant="secondary">
            锁定三日通票
          </Button>
        </div>
      </div>

      {/* 交互实体票根生成器 */}
      <div className="stub-studio" aria-label="PULSE 实体演出票根生成器">
        <div className="stage-switcher" role="group" aria-label="选择主舞台配色">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className={`stage-btn stage-btn-${stage.id} ${stageId === stage.id ? 'is-active' : ''}`}
              aria-pressed={stageId === stage.id}
              onClick={() => setStageId(stage.id)}
            >
              <span className="stage-dot" aria-hidden="true" />
              <span>{stage.label}</span>
            </button>
          ))}
        </div>

        <article key={activeStage.id} className={`ticket-stub is-${activeStage.id}`}>
          <header className="ticket-stub-head">
            <div className="ticket-stub-top">
              <span className="ticket-code-badge">{activeStage.code}</span>
              <span className="ticket-sub">{activeStage.subtitle}</span>
              <StageSeal code={activeStage.code} />
            </div>
            <h2 className="ticket-stub-title">{activeStage.title}</h2>
            <p className="ticket-stub-venue">
              {activeStage.time} · {activeStage.venue}
            </p>
          </header>

          <div className="ticket-stub-body">
            <div className="ticket-spec-row">
              <div>
                <span className="ticket-spec-label">声场规格</span>
                <p className="ticket-spec-val">{activeStage.soundSystem}</p>
              </div>
              <span className={`ticket-status-tag ${issueCount > 0 ? 'is-issued' : ''}`}>
                {issueCount > 0 ? `已压印 ×${issueCount}` : '待签发'}
              </span>
            </div>

            <div className="ticket-meter">
              <div className="ticket-meter-head">
                <span>{activeStage.capacityLabel}</span>
                <span className="tabular-num">{activeStage.load}%</span>
              </div>
              <Progress value={activeStage.load} tone={activeStage.id === 'lime' ? 'accent' : 'primary'} />
            </div>

            <Barcode bars={activeStage.bars} serial={activeStage.serial} />

            <div className="ticket-stub-foot">
              <span className="ticket-admit">ADMIT ONE · 凭证入场</span>
              <Button small variant="inverse" onClick={handleIssue}>
                {issueCount > 0 ? '再签发一张' : '签发这张票根'}
              </Button>
            </div>
          </div>
        </article>

        {lastIssued && (
          <Toast className="stub-toast">
            <span className="toast-dot" aria-hidden="true" />
            <span>{lastIssued}</span>
          </Toast>
        )}
      </div>
    </section>
  )
}

/* 倾斜撞色跑马灯带 */

function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-band">
        {[0, 1].map((copy) => (
          <div className="ticker-track" key={copy}>
            {MARQUEE_ITEMS.map((item) => (
              <span className="ticker-item" key={`${copy}-${item}`}>
                <span className="ticker-diamond" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* 非对称 Bento 节目单（Tabs + 舞台 Chip 筛选 + 收藏排期计数器） */

function LineupSection() {
  const [dayIndex, setDayIndex] = useState(0)
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [savedIds, setSavedIds] = useState<string[]>(['s1'])

  const activeDay = DAYS[dayIndex]
  const filtered = LINEUP.filter((item) => {
    if (activeDay !== '全部日程' && item.day !== activeDay) return false
    if (stageFilter !== 'all' && item.stage !== stageFilter) return false
    if (onlyAvailable && !item.available) return false
    return true
  })

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  return (
    <section className="lineup wrap" id="lineup">
      <div className="section-head lineup-head">
        <div>
          <p className="eyebrow">LINEUP &amp; SCHEDULE</p>
          <h2>非对称现场排期。</h2>
        </div>
        <div className="saved-counter" aria-live="polite">
          <span className="saved-dot" aria-hidden="true" />
          <span>已加入我的排期：</span>
          <strong className="tabular-num">{savedIds.length} 场</strong>
        </div>
      </div>

      <div className="lineup-controls">
        <Tabs items={[...DAYS]} value={dayIndex} onChange={setDayIndex} />
        <div className="lineup-filters">
          <div className="stage-chips" role="group" aria-label="按舞台筛选">
            <button
              type="button"
              className={`filter-pill ${stageFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setStageFilter('all')}
            >
              全部舞台
            </button>
            {STAGES.map((stage) => (
              <button
                key={stage.id}
                type="button"
                className={`filter-pill ${stageFilter === stage.id ? 'is-active' : ''}`}
                onClick={() => setStageFilter(stage.id)}
              >
                {stage.label}
              </button>
            ))}
          </div>
          <label className="avail-switch">
            <Switch checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} />
            <span>仅看可预约场次</span>
          </label>
        </div>
      </div>

      <div className="bento-grid">
        {filtered.length === 0 ? (
          <Empty className="bento-empty">
            <p className="t-h3">当前筛选条件暂无可预约场次</p>
            <Button
              small
              variant="secondary"
              onClick={() => {
                setDayIndex(0)
                setStageFilter('all')
                setOnlyAvailable(false)
              }}
            >
              重置排期筛选
            </Button>
          </Empty>
        ) : (
          filtered.map((session) => {
            const isSaved = savedIds.includes(session.id)
            return (
              <article
                key={session.id}
                className={`bento-card span-${session.span} accent-${session.accent}`}
              >
                <header className="bento-top">
                  <div className="bento-meta">
                    <span className="bento-day">{session.day}</span>
                    <span className="bento-time tabular-num">{session.time}</span>
                  </div>
                  <Chip variant={session.available ? 'highlight' : 'default'}>
                    {session.available ? session.stageName : `${session.stageName} · 候补`}
                  </Chip>
                </header>

                <div className="bento-body">
                  <h3 className="bento-artist">{session.artist}</h3>
                  <p className="bento-set">{session.setTitle}</p>
                  <p className="bento-format">{session.format}</p>
                </div>

                <footer className="bento-foot">
                  <button
                    type="button"
                    className={`save-btn ${isSaved ? 'is-saved' : ''}`}
                    aria-pressed={isSaved}
                    onClick={() => toggleSave(session.id)}
                  >
                    {isSaved ? '已入我的排期' : '加入我的排期'}
                  </button>
                </footer>
              </article>
            )
          })
        )}
      </div>
    </section>
  )
}

/* 三座仓库声场规格表 */

function StageTelemetry() {
  return (
    <section className="stages wrap" id="stages">
      <div className="stages-panel">
        <div className="section-head">
          <p className="eyebrow">ACOUSTIC ARCHITECTURE</p>
          <h2>三座仓库的声压与建筑参数。</h2>
        </div>

        <div className="table-scroll">
          <Table
            head={['舞台编号', '所在空间', '建筑净高', '扩声制式', '现场余票']}
            body={STAGE_SPECS}
          />
        </div>

        <Alert tone="info">
          所有室内仓库均配备免费降噪耳塞取用站与无障碍声学导览通道，凭压印票根即可领取。
        </Alert>
      </div>
    </section>
  )
}

/* 通票预约：高反差棋盘格画框 + 白色实体卡表单 */

function PassReservation() {
  const [tier, setTier] = useState<'single' | 'full'>('full')
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setError('请填写有效邮箱，用于接收压印票根编号。')
      setSubmitted(null)
      return
    }
    setError(null)
    const tierText = tier === 'full' ? '三日全通手环（￥420）' : '单日入场通票（￥180）'
    setSubmitted(`已为 ${trimmed} 锁定 ${tierText}，确认函已备妥。`)
  }

  return (
    <section className="pass wrap" id="pass">
      <div className="pass-poster-frame">
        <div className="pass-card">
          <div className="pass-card-head">
            <p className="eyebrow">FESTIVAL PASS</p>
            <h2>预约 PULSE 2026 入场通票。</h2>
            <p className="pass-copy">
              选择通票档位并登记邮箱，现场凭数字压印编码换取限定丝网印实体票根。
            </p>
          </div>

          <form className="pass-form" onSubmit={handleSubmit} noValidate>
            <div className="tier-group" role="radiogroup" aria-label="通票档位">
              <Check
                type="radio"
                name="pass-tier"
                checked={tier === 'single'}
                onChange={() => setTier('single')}
              >
                <span className="tier-text">
                  <strong>单日场次通票</strong>
                  <span className="tabular-num">￥180</span>
                </span>
              </Check>
              <Check
                type="radio"
                name="pass-tier"
                checked={tier === 'full'}
                onChange={() => setTier('full')}
              >
                <span className="tier-text">
                  <strong>三日全通手环</strong>
                  <span className="tabular-num">￥420</span>
                </span>
              </Check>
            </div>

            <div className="pass-input-row">
              <Field
                label="接收票根编码的邮箱"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="listener@pulse.city"
                helper="仅发送开场核验码与天气调度通知。"
                error={error ?? undefined}
              />
              <Button type="submit">锁定席位</Button>
            </div>
          </form>

          {submitted && <Toast className="pass-toast">{submitted}</Toast>}
        </div>
      </div>
    </section>
  )
}

/* 页脚 */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div className="footer-brand">
          <a className="brand" href="#">
            <PulseMark />
            <span>PULSE 2026</span>
          </a>
          <p>城市声音与色彩艺术节 · 上海西岸油罐与穹顶群落</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="colophon wrap">© 2026 PULSE · 当代波普（Contemporary Pop）</p>
    </footer>
  )
}

export default function Example() {
  return (
    <article data-surface data-style="dopamine-pop">
      <SiteNav />
      <main>
        <Hero />
        <Ticker />
        <LineupSection />
        <StageTelemetry />
        <PassReservation />
      </main>
      <Footer />
    </article>
  )
}
