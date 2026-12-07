import { useState, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast } from '../../src/ui'

const NAV_LEFT = [
  { href: '#chronicle', label: '编年史' },
  { href: '#astrolabe', label: '星盘仪' },
]

const NAV_RIGHT = [
  { href: '#editions', label: '典藏志' },
  { href: '#reserve', label: '传世录' },
]

const ALL_LINKS = [...NAV_LEFT, ...NAV_RIGHT]

interface EpochEntry {
  id: string
  tabLabel: string
  numeral: string
  latinTitle: string
  title: string
  span: string
  tiltDeg: number
  tiltLabel: string
  readingPct: number
  rubbingPct: number
  inscription: string
  glossLatin: string
  marginalia: string
  sealCode: string
}

const EPOCHS: EpochEntry[] = [
  {
    id: 'recession',
    tabLabel: '第一纪 · 潮退',
    numeral: 'I',
    latinTitle: 'AETAS I · RECESSIO',
    title: '潮退与露碣',
    span: '前 3140 — 前 2680',
    tiltDeg: 23.4,
    tiltLabel: '23° 26′',
    readingPct: 88,
    rubbingPct: 94,
    inscription:
      '东海之壑，岁减百寻。海水初退，玄武岩柱自渊底出，石面无斧凿痕，唯见星象环刻十二辰位，潮汐至此折返。',
    glossLatin: 'Codex Marinvs, Fol. IV — Ad imvm abyssvm mare recedit.',
    marginalia:
      '史官按：此卷据东海黑石残碣拓本释读。碑阴尚存盐蚀凹槽，当为观潮量水之尺，非礼器也。',
    sealCode: '碑号 · GVX-01',
  },
  {
    id: 'bellcast',
    tabLabel: '第二纪 · 铸钟',
    numeral: 'II',
    latinTitle: 'AETAS II · FVSIO',
    title: '沉钟与定鼎',
    span: '前 2679 — 前 1840',
    tiltDeg: 41.8,
    tiltLabel: '41° 48′',
    readingPct: 64,
    rubbingPct: 72,
    inscription:
      '聚九州赤铜，于归墟北岸铸大钟九口。钟成而不悬，沉诸海峡深流，借暗潮撞钟以报四时分至，声闻三百里。',
    glossLatin: 'Annales Aerei, Cap. IX — Campanae svb aqvis tempora signant.',
    marginalia:
      '史官按：水下声学测绘已得三钟残廓，钟耳铭文多已剥蚀，唯“岁寒定分”四字犹可辨识。',
    sealCode: '碑号 · GVX-02',
  },
  {
    id: 'guixu',
    tabLabel: '第三纪 · 归墟',
    numeral: 'III',
    latinTitle: 'AETAS III · GVIXV',
    title: '归墟与悬枢',
    span: '前 1839 — 未定',
    tiltDeg: 67.5,
    tiltLabel: '67° 30′',
    readingPct: 96,
    rubbingPct: 81,
    inscription:
      '八纮九野之水，天汉之流，莫不注之，而无增无减。星盘倾覆至六十七度半，石门阖而天光独存，百川归其所止。',
    glossLatin: 'De Abyssis Orientalibvs — Omnia flvmina in vnvm descendentes.',
    marginalia:
      '史官按：末纪碑文刻于内殿青铜壁，字口鎏金未褪。星仪至此转入极轴，诸纪遂终。',
    sealCode: '碑号 · GVX-03',
  },
]

const CATALOG_TABS = ['全部藏本', '碑铭拓本', '青铜函匣']

const CATALOG_DATA: Record<number, string[][]> = {
  0: [
    ['第一函 · 初拓宣纸卷', '手工乌金拓本 / 题跋笺注', 'GVX-ARC-01', '¥ 320'],
    ['第二函 · 双语校勘精装本', '亚麻布脊 / 烫退火古铜金', 'GVX-ARC-02', '¥ 480'],
    ['第三函 · 青铜星仪典藏匣', '失蜡法青铜星盘 / 线装全三卷', 'GVX-ARC-03', '¥ 960'],
    ['第四函 · 卢浮特展图录', '无酸棉纸 / 折页测绘图谱', 'GVX-ARC-04', '¥ 640'],
  ],
  1: [
    ['第一函 · 初拓宣纸卷', '手工乌金拓本 / 题跋笺注', 'GVX-ARC-01', '¥ 320'],
    ['第四函 · 卢浮特展图录', '无酸棉纸 / 折页测绘图谱', 'GVX-ARC-04', '¥ 640'],
  ],
  2: [
    ['第二函 · 双语校勘精装本', '亚麻布脊 / 烫退火古铜金', 'GVX-ARC-02', '¥ 480'],
    ['第三函 · 青铜星仪典藏匣', '失蜡法青铜星盘 / 线装全三卷', 'GVX-ARC-03', '¥ 960'],
  ],
}

export default function Example() {
  const [activeEpoch, setActiveEpoch] = useState(0)
  const epoch = EPOCHS[activeEpoch]

  return (
    <article data-surface data-style="epic-saga">
      <SiteNav />
      <main>
        <Hero onExplore={() => setActiveEpoch(0)} />
        <Chronicle epoch={epoch} activeIndex={activeEpoch} onSelect={setActiveEpoch} />
        <Editions />
        <Reserve />
      </main>
      <Footer />
    </article>
  )
}

/* 精密几何图标与星盘 */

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

/** 金色符线：两侧渐隐发丝线，中央一枚空心菱形 */
function Rune({ className }: { className?: string }) {
  return (
    <div className={className ? `rune ${className}` : 'rune'} aria-hidden="true">
      <span className="rune-gem" />
    </div>
  )
}

/**
 * 精密几何星盘日晷矢量徽记：
 * 纯几何同心圆刻度、子午线与 45° 菱形指针，禁止任何具象简笔画。
 */
function AstrolabeEmblem({
  tiltDeg = 23.4,
  size = 'hero',
  label,
}: {
  tiltDeg?: number
  size?: 'hero' | 'dial'
  label: string
}) {
  const outerTicks = Array.from({ length: 36 }, (_, i) => i * 10)
  const cardinalTicks = [0, 90, 180, 270]

  return (
    <svg
      className={size === 'hero' ? 'astrolabe-hero' : 'astrolabe-dial'}
      viewBox="0 0 320 320"
      role="img"
      aria-label={label}
    >
      {/* 外环刻度与同心分度圈 */}
      <circle cx="160" cy="160" r="146" className="astro-ring-faint" />
      <circle cx="160" cy="160" r="136" className="astro-ring-primary" />
      <circle cx="160" cy="160" r="108" className="astro-ring-dashed" />
      <circle cx="160" cy="160" r="76" className="astro-ring-faint" />

      {/* 36 枚精密分度线 */}
      <g className="astro-ticks">
        {outerTicks.map((deg) => (
          <line
            key={deg}
            x1="160"
            y1={deg % 30 === 0 ? '14' : '18'}
            x2="160"
            y2="24"
            transform={`rotate(${deg} 160 160)`}
          />
        ))}
      </g>

      {/* 子午线与卯酉线十字准星 */}
      <g className="astro-axes">
        <line x1="160" y1="6" x2="160" y2="314" />
        <line x1="6" y1="160" x2="314" y2="160" />
        {cardinalTicks.map((deg) => (
          <polygon
            key={deg}
            points="160,8 164,14 160,20 156,14"
            transform={`rotate(${deg} 160 160)`}
            className="astro-cardinal-pip"
          />
        ))}
      </g>

      {/* 旋转星环与 45° 菱形日晷指针（随纪年倾角平滑偏转） */}
      <g
        className="astro-gnomon-group"
        style={{ transform: `rotate(${tiltDeg}deg)` }}
      >
        <circle cx="160" cy="160" r="92" className="astro-ecliptic" />
        <line x1="160" y1="36" x2="160" y2="284" className="astro-needle-axis" />
        <line x1="88" y1="160" x2="232" y2="160" className="astro-needle-cross" />
        {/* 45° 菱形指针 */}
        <polygon points="160,34 168,160 160,286 152,160" className="astro-diamond-needle" />
        <polygon points="160,124 196,160 160,196 124,160" className="astro-inner-lozenge" />
      </g>

      {/* 中央天窗圆孔 */}
      <circle cx="160" cy="160" r="10" className="astro-oculus-ring" />
      <circle cx="160" cy="160" r="3.5" className="astro-oculus-core" />
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <ul className="nav-side nav-left">
          {NAV_LEFT.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <a className="brand" href="#top" aria-label="归墟典藏馆首页">
          <span className="brand-pip" aria-hidden="true" />
          <span>归墟 · GUIXU</span>
          <span className="brand-pip" aria-hidden="true" />
        </a>

        <ul className="nav-side nav-right">
          {NAV_RIGHT.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <Menu className="menu" label="目录" icon={<Chevron />}>
          {ALL_LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
        </Menu>
      </nav>
    </header>
  )
}

function Hero({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="hero" id="top">
      {/* 纯 CSS 穹顶垂直逆光与暗角大气层 */}
      <div className="vault-atmosphere" aria-hidden="true">
        <div className="vault-beam" />
        <div className="vault-halo" />
      </div>

      {/* 双层 1px 古铜金碑铭外框 */}
      <div className="hero-stele-frame" aria-hidden="true">
        <span className="miter miter-tl" />
        <span className="miter miter-tr" />
        <span className="miter miter-bl" />
        <span className="miter miter-br" />
      </div>

      <div className="hero-inner wrap">
        <p className="eyebrow hero-eyebrow">ARCHIVVM · GALERIA AENEIS</p>

        <div className="hero-astrolabe-wrap">
          <AstrolabeEmblem
            tiltDeg={23.4}
            size="hero"
            label="精密几何星盘日晷仪，分度圈与子午线标记归墟岁差轴线"
          />
        </div>

        <h1 className="hero-title">归墟</h1>
        <p className="hero-latin">Archivvm Aetatis Deperditae</p>
        <Rune className="hero-rune" />
        <p className="hero-lede">百川所归，无底之壑。三纪青铜碑铭与失落星仪典藏档案。</p>

        <div className="hero-cta">
          <Button href="#chronicle" onClick={onExplore}>
            启封编年
          </Button>
          <Button href="#editions" variant="secondary">
            查阅藏本
          </Button>
        </div>
      </div>
    </section>
  )
}

function Chronicle({
  epoch,
  activeIndex,
  onSelect,
}: {
  epoch: EpochEntry
  activeIndex: number
  onSelect: (index: number) => void
}) {
  return (
    <section className="chronicle wrap" id="chronicle">
      <header className="section-head">
        <p className="eyebrow">CHRONICON · STELE I—III</p>
        <h2 className="section-title">三卷编年史</h2>
        <Rune className="section-rune" />
      </header>

      {/* 核心交互：三枚碑铭卷轴按钮 */}
      <div className="scroll-selector" role="group" aria-label="选择编年史纪元">
        {EPOCHS.map((item, idx) => {
          const isSelected = idx === activeIndex
          return (
            <button
              key={item.id}
              type="button"
              className={`scroll-btn ${isSelected ? 'is-active' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(idx)}
            >
              <span className="scroll-btn-diamond" aria-hidden="true" />
              <span className="scroll-btn-label">{item.tabLabel}</span>
            </button>
          )
        })}
      </div>

      {/* 中央碑文展柜：左侧实时倾角星盘仪 + 右侧碑文正本与旁注 */}
      <Card className="stele-plaque" id="astrolabe">
        <div className="stele-grid">
          {/* 仪器与校勘进度 */}
          <div className="stele-instrument">
            <div className="instrument-head">
              <span className="eyebrow">{epoch.sealCode}</span>
              <Chip variant="selected">{epoch.tiltLabel}</Chip>
            </div>

            <div className="dial-stage">
              <AstrolabeEmblem
                tiltDeg={epoch.tiltDeg}
                size="dial"
                label={`${epoch.tabLabel}星盘仪，当前倾角 ${epoch.tiltLabel}`}
              />
            </div>

            <div className="instrument-metrics">
              <div className="metric-row">
                <span className="metric-label">星盘倾角</span>
                <span className="metric-value">{epoch.tiltLabel}</span>
              </div>
              <div className="metric-progress-block">
                <div className="metric-row">
                  <span className="metric-label">碑铭校勘度</span>
                  <span className="metric-value">{epoch.readingPct}%</span>
                </div>
                <Progress value={epoch.readingPct} />
              </div>
              <div className="metric-progress-block">
                <div className="metric-row">
                  <span className="metric-label">青铜拓印度</span>
                  <span className="metric-value">{epoch.rubbingPct}%</span>
                </div>
                <Progress value={epoch.rubbingPct} tone="accent" />
              </div>
            </div>
          </div>

          {/* 碑文正本与史官旁注 */}
          <div className="stele-inscription" key={epoch.id}>
            <div className="inscription-meta">
              <span className="stele-numeral">{epoch.numeral}</span>
              <div>
                <p className="eyebrow">{epoch.latinTitle}</p>
                <p className="stele-span">纪年跨度 · {epoch.span}</p>
              </div>
            </div>

            <h3 className="stele-title">{epoch.title}</h3>
            <p className="stele-body">{epoch.inscription}</p>

            <aside className="stele-marginalia">
              <div className="marginalia-header">
                <Chip variant="highlight">史官旁注</Chip>
                <span className="marginalia-latin">{epoch.glossLatin}</span>
              </div>
              <p className="marginalia-note">{epoch.marginalia}</p>
            </aside>
          </div>
        </div>
      </Card>
    </section>
  )
}

function Editions() {
  const [tabIndex, setTabIndex] = useState(0)
  const rows = CATALOG_DATA[tabIndex] ?? CATALOG_DATA[0]

  return (
    <section className="editions wrap" id="editions">
      <header className="section-head">
        <p className="eyebrow">CATALOGVS · EDITIONES</p>
        <h2 className="section-title">典藏版式对照</h2>
        <Rune className="section-rune" />
      </header>

      <div className="editions-slab">
        <div className="editions-toolbar">
          <Tabs
            items={CATALOG_TABS}
            value={tabIndex}
            onChange={setTabIndex}
            aria-label="筛选典藏版本形制"
          />
          <Chip variant="default">卢浮铭文馆藏制式</Chip>
        </div>

        <div className="editions-table-wrap">
          <Table
            head={['函次与版式', '装帧材质与附件', '馆藏编目', '典藏定价']}
            body={rows}
          />
        </div>
      </div>

      <p className="editions-note">所有拓本均钤有馆藏朱泥编号印，随函附青铜星盘分度校对卡。</p>
    </section>
  )
}

function Reserve() {
  const [email, setEmail] = useState('')
  const [format, setFormat] = useState<'scroll' | 'coffer' | 'complete'>('coffer')
  const [error, setError] = useState<string | undefined>()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setError('请填写有效的函寄信箱，以便录入档案册籍。')
      setSubmitted(false)
      return
    }
    setError(undefined)
    setSubmitted(true)
  }

  return (
    <section className="reserve wrap" id="reserve">
      <div className="reserve-stele" id="registry">
        <p className="eyebrow">TABVLA · RESERVATIONIS</p>
        <h2 className="section-title">传世预约笺</h2>
        <p className="reserve-lede">留存姓氏与信箱，待下一次潮退启封，谨寄馆藏图录。</p>

        <form className="reserve-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="函寄信箱"
            type="email"
            name="email"
            value={email}
            onChange={(ev) => {
              setEmail(ev.target.value)
              if (error) setError(undefined)
            }}
            placeholder="archivist@guixu.museum"
            helper="仅作典藏启封通知，绝无冗余书简。"
            error={error}
          />

          <fieldset className="reserve-formats">
            <legend>拟定函本形制</legend>
            <div className="reserve-checks">
              <Check
                type="radio"
                name="format"
                checked={format === 'scroll'}
                onChange={() => setFormat('scroll')}
              >
                乌金宣纸拓本
              </Check>
              <Check
                type="radio"
                name="format"
                checked={format === 'coffer'}
                onChange={() => setFormat('coffer')}
              >
                青铜星仪函匣
              </Check>
              <Check
                type="radio"
                name="format"
                checked={format === 'complete'}
                onChange={() => setFormat('complete')}
              >
                三纪全卷档案
              </Check>
            </div>
          </fieldset>

          {error && <Alert tone="danger">{error}</Alert>}

          <Button type="submit" className="reserve-btn">
            钤印登籍
          </Button>
        </form>

        {submitted && (
          <Toast className="reserve-toast">
            已录入传世册籍 · 静候潮退启封
          </Toast>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <Rune className="footer-rune" />
        <p className="footer-brand">归墟 · GUIXU</p>
        <p className="footer-note">文献稽考：《列子·汤问》《山海经·大荒东经》</p>
        <ul className="footer-links">
          {ALL_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#top">重登穹顶</a>
          </li>
        </ul>
        <p className="colophon">© 2026 归墟典藏馆 · ARCHIVVM GVIXV</p>
      </div>
    </footer>
  )
}
