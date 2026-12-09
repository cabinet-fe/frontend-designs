import { useEffect, useState } from 'react'
import './example.css'
import {
  Alert,
  Button,
  Card,
  Check,
  Chip,
  Field,
  FullscreenExit,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#program', label: '今夜片目' },
  { href: '#schedule', label: '一周排片' },
  { href: '#box-office', label: '映厅订座' },
  { href: '#house', label: '放映说明' },
]

interface FilmSpec {
  id: 'harbor' | 'highway' | 'darkroom'
  index: string
  tab: string
  title: string
  en: string
  year: string
  runtime: string
  format: string
  stock: string
  showtime: string
  director: string
  cinematographer: string
  hall: string
  code: string
  seatsLeft: string
  warmth: number
  tealDepth: number
  synopsis: string
  quote: string
}

const FILMS: FilmSpec[] = [
  {
    id: 'harbor',
    index: 'REEL 01',
    tab: '01 雾港回声',
    title: '雾港回声',
    en: 'Echoes of the Fog Harbor',
    year: '2026',
    runtime: '118 MIN',
    format: '70MM 5-PERF',
    stock: 'KODAK VISION3 500T',
    showtime: '今晚 19:30',
    director: '周明远',
    cinematographer: '陆承泽',
    hall: 'SALLE 07 · 七号巨幕厅',
    code: 'S07-1209-1930',
    seatsLeft: '余 19 席',
    warmth: 68,
    tealDepth: 74,
    synopsis:
      '冬汛封航前的最后四十八小时，一名夜班领航员沿着防波堤寻找失踪的旧声呐记录。全片以变形宽银幕实景夜拍，仅留码头钨丝探照灯与海面冷雾两重光源。',
    quote: '「海雾没有边界，只有光束落下的地方才算岸。」',
  },
  {
    id: 'highway',
    index: 'REEL 02',
    tab: '02 钠灯公路',
    title: '钠灯公路',
    en: 'Sodium Highway',
    year: '2025',
    runtime: '134 MIN',
    format: '2.39:1 ANAMORPHIC',
    stock: 'KODAK 2383 PRINT',
    showtime: '今晚 21:45',
    director: '林栖梧',
    cinematographer: '许静安',
    hall: 'SALLE 07 · 七号巨幕厅',
    code: 'S07-1209-2145',
    seatsLeft: '余 11 席',
    warmth: 84,
    tealDepth: 52,
    synopsis:
      '两辆夜班长途货运车穿过盐湖与跨海高架，无线电频段里断续传来二十年前一场气象播报。高压钠灯在挡风玻璃上拉出漫长炽橙轨迹。',
    quote: '「只要仪表盘还亮着，夜路就还没有尽头。」',
  },
  {
    id: 'darkroom',
    index: 'REEL 03',
    tab: '03 冬日暗室',
    title: '冬日暗室',
    en: 'Winter Darkroom',
    year: '2024',
    runtime: '102 MIN',
    format: '35MM SCOPE',
    stock: 'DOUBLE-X / 500T',
    showtime: '今晚 23:55',
    director: '顾南乔',
    cinematographer: '方知白',
    hall: 'SALLE 03 · 三号胶片厅',
    code: 'S03-1209-2355',
    seatsLeft: '余 27 席',
    warmth: 44,
    tealDepth: 88,
    synopsis:
      '老电影资料馆搬迁前夕，修复师在未编目的铁盒里发现一段没有声音的冬季外景残片。他在冰冷显影液与暗房红灯之间，拼出城市消失的旧剧场。',
    quote: '「胶片记下的不是时间，而是光线停留的重量。」',
  },
]

const SCHEDULE_HEAD = ['映期', '片名', '拷贝制式', '映厅', '状态']
const SCHEDULE_BODY = [
  ['周三 19:30', '雾港回声 · Echoes of the Fog Harbor', '70MM 5-PERF', 'SALLE 07', '余 19 席'],
  ['周三 21:45', '钠灯公路 · Sodium Highway', '2.39:1 SCOPE', 'SALLE 07', '余 11 席'],
  ['周四 20:00', '冬日暗室 · Winter Darkroom', '35MM SCOPE', 'SALLE 03', '余 27 席'],
  ['周五 19:30', '雾港回声（主创映后谈）', '70MM 5-PERF', 'SALLE 07', '少量余席'],
  ['周六 22:30', '午夜宽幕联映：钠灯公路 + 映前短片', '2.39:1 SCOPE', 'SALLE 07', '开放预订'],
]

const ZONES = [
  { name: '中轴声场区', seat: 'G 排 14 座' },
  { name: '全景后排区', seat: 'K 排 09 座' },
  { name: '前排宽幕区', seat: 'D 排 12 座' },
]

const BARCODE_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 1, 3, 2, 1, 3, 1, 2, 2, 1]

export default function Example() {
  const [selectedFilm, setSelectedFilm] = useState(0)

  return (
    <article data-surface data-style="cinema-scope">
      <SiteNav />
      <main>
        <Hero onSelectPremiere={() => setSelectedFilm(0)} />
        <ProgramSection filmIndex={selectedFilm} onSelectFilm={setSelectedFilm} />
        <ScheduleSection />
        <BoxOfficeSection filmIndex={selectedFilm} onSelectFilm={setSelectedFilm} />
      </main>
      <Footer />
    </article>
  )
}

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
      <nav className="nav wrap" aria-label="影院导航">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-zh">第七映厅</span>
          <span className="brand-en">SALLE 07</span>
        </a>

        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <Button href="#box-office" small className="nav-cta">
            预订席位
          </Button>
          <Menu className="menu" label="菜单" icon={<Chevron />}>
            {LINKS.map(({ href, label }) => (
              <a key={href} className="menu-link" href={href}>
                {label}
              </a>
            ))}
            <Button href="#box-office" className="menu-cta">
              预订席位
            </Button>
          </Menu>
          <FullscreenExit />
        </div>
      </nav>
    </header>
  )
}

function Hero({ onSelectPremiere }: { onSelectPremiere: () => void }) {
  return (
    <section className="hero wrap" aria-label="第七映厅冬季宽幕季开幕首映">
      <div className="hero-strip">
        <span>WINTER 70MM SEASON · 2026</span>
        <span>2.39:1 ANAMORPHIC · 24.00 FPS · DOLBY ATMOS</span>
      </div>

      <div className="hero-grid">
        <div className="hero-editorial">
          <p className="eyebrow">开幕胶片首映 · SALLE 07</p>
          <h1 className="hero-title">雾港回声</h1>
          <p className="hero-en">Echoes of the Fog Harbor</p>
          <p className="hero-lede">
            场灯渐熄，深黑绒幕退至视野之外。第七映厅冬季 70mm 宽银幕季以三部实景胶片夜戏启幕，在钨丝炽橙与冰青寒影之间重逢影院暗场。
          </p>

          <dl className="hero-specs">
            <div>
              <dt>拷贝制式</dt>
              <dd>70MM 5-PERF</dd>
            </div>
            <div>
              <dt>画幅比例</dt>
              <dd>2.39 : 1</dd>
            </div>
            <div>
              <dt>今夜开映</dt>
              <dd className="is-accent">19:30</dd>
            </div>
          </dl>

          <div className="hero-actions">
            <Button href="#box-office" onClick={onSelectPremiere}>
              预订今夜席位
            </Button>
            <Button variant="ghost" href="#program">
              浏览三场片目
            </Button>
          </div>
        </div>

        <figure className="hero-stage" aria-label="2.39:1 宽银幕光学意象画框">
          <div className="stage-frame is-hero">
            <div className="optical-field" aria-hidden="true">
              <div className="field-backdrop" />
              <div className="field-cool-wash" />
              <div className="field-warm-slit" />
              <div className="field-horizon-line" />
              <div className="field-anamorphic-streak" />
              <div className="field-vignette" />
            </div>
            <div className="aperture-marks" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="stage-edge-top" aria-hidden="true">
              <span>KODAK VISION3 500T</span>
              <span>GATE 2.39:1</span>
            </div>
            <div className="stage-edge-bottom" aria-hidden="true">
              <span>SALLE 07 · REEL A</span>
              <span>TC 00:42:18:09</span>
            </div>
          </div>
          <figcaption className="hero-caption">
            <span>开场前光圈测试帧 · 钨丝 3200K / 变形镜头冷镀膜</span>
            <span>NO. 07-W26</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function ProgramSection({
  filmIndex,
  onSelectFilm,
}: {
  filmIndex: number
  onSelectFilm: (index: number) => void
}) {
  const [scopeMatte, setScopeMatte] = useState(true)
  const [frameGuides, setFrameGuides] = useState(true)
  const film = FILMS[filmIndex]

  return (
    <section className="wrap section" id="program">
      <header className="section-head">
        <div>
          <p className="eyebrow">TONIGHT IN SCOPE · 今夜片目</p>
          <h2>三卷胶片，三种夜色的光比。</h2>
        </div>
        <Tabs
          items={FILMS.map((item) => item.tab)}
          value={filmIndex}
          onChange={onSelectFilm}
          className="program-tabs"
        />
      </header>

      <div className="program-grid">
        <div className="screening-box">
          <div
            className="screening-frame"
            data-film={film.id}
            data-matte={scopeMatte ? 'on' : 'off'}
            data-guides={frameGuides ? 'on' : 'off'}
          >
            <div className="screening-optical" aria-hidden="true">
              <div className="opt-base" />
              <div className="opt-cool" />
              <div className="opt-warm" />
              <div className="opt-shutter" />
              <div className="opt-streak" />
              <div className="opt-vignette" />
            </div>

            <div className="screening-matte is-top" aria-hidden="true" />
            <div className="screening-matte is-bottom" aria-hidden="true" />

            <div className="screening-guides" aria-hidden="true">
              <span className="guide-frame" />
              <span className="guide-center" />
              <span className="guide-tag is-left">{film.index}</span>
              <span className="guide-tag is-right">{film.stock}</span>
            </div>
          </div>

          <div className="screening-bar">
            <p className="screening-quote">{film.quote}</p>
            <div className="screening-toggles">
              <label className="inline-toggle">
                <Switch
                  checked={scopeMatte}
                  onChange={(e) => setScopeMatte(e.target.checked)}
                  aria-label="2.39:1 遮幅"
                />
                <span>2.39:1 遮幅</span>
              </label>
              <label className="inline-toggle">
                <Switch
                  checked={frameGuides}
                  onChange={(e) => setFrameGuides(e.target.checked)}
                  aria-label="片门安全框"
                />
                <span>安全框线</span>
              </label>
            </div>
          </div>
        </div>

        <div className="dossier">
          <div className="dossier-head">
            <div className="dossier-chips">
              <Chip variant="highlight">{film.format}</Chip>
              <Chip>{film.runtime}</Chip>
              <Chip variant="selected">{film.seatsLeft}</Chip>
            </div>
            <h3 className="dossier-title">{film.title}</h3>
            <p className="dossier-en">{film.en}</p>
          </div>

          <p className="dossier-synopsis">{film.synopsis}</p>

          <dl className="dossier-meta">
            <div>
              <dt>导演</dt>
              <dd>{film.director}</dd>
            </div>
            <div>
              <dt>摄影指导</dt>
              <dd>{film.cinematographer}</dd>
            </div>
            <div>
              <dt>放映影厅</dt>
              <dd>{film.hall}</dd>
            </div>
            <div>
              <dt>放映时刻</dt>
              <dd>{film.showtime}</dd>
            </div>
          </dl>

          <div className="dossier-balance">
            <div className="balance-item">
              <div className="balance-head">
                <span>钨丝暖光密度</span>
                <span>{film.warmth}%</span>
              </div>
              <Progress value={film.warmth} tone="primary" />
            </div>
            <div className="balance-item">
              <div className="balance-head">
                <span>暗部镜青占比</span>
                <span>{film.tealDepth}%</span>
              </div>
              <Progress value={film.tealDepth} tone="accent" />
            </div>
          </div>

          <div className="dossier-foot">
            <Button variant="secondary" href="#box-office">
              预订本场席位
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ScheduleSection() {
  return (
    <section className="wrap section" id="schedule">
      <div className="schedule-grid">
        <div className="essay-col">
          <p className="eyebrow">CURATORIAL NOTE · 策展手记</p>
          <h2>暗下来之后，银幕才开始呼吸。</h2>
          <p className="essay-body">
            宽银幕从来不是为了堆叠信息。当画幅向两侧延展到 2.39:1，人物被退回夜色深处，影院的黑暗便成了画面的一部分。
          </p>
          <p className="essay-body">
            本季全部拷贝均由片库直调放映，七号厅保持恒定色温与杜比全景声场，不插播映前贴片广告，保留完整的三分钟静默入座时间。
          </p>
          <blockquote className="pull-quote">
            <p>「真正的电影感不来自滤镜，来自一束准确落在暗部里的光。」</p>
            <cite>策展人 · 沈观止</cite>
          </blockquote>
        </div>

        <div className="table-col">
          <div className="table-head">
            <p className="eyebrow">WEEKLY SCHEDULE · 一周排片表</p>
            <span className="table-note">2026.12.09 — 12.15</span>
          </div>
          <div className="table-scroll">
            <Table head={SCHEDULE_HEAD} body={SCHEDULE_BODY} />
          </div>
        </div>
      </div>
    </section>
  )
}

function TicketStub({ film, zone }: { film: FilmSpec; zone: { name: string; seat: string } }) {
  let cursor = 0
  const bars = BARCODE_WIDTHS.map((width) => {
    const x = cursor
    cursor += width + 2.2
    return { x, width }
  })

  return (
    <Card className="stub">
      <div className="stub-head">
        <div>
          <p className="stub-house">SALLE 07 · 第七映厅</p>
          <h3 className="stub-title">{film.title}</h3>
          <p className="stub-en">{film.en}</p>
        </div>
        <Chip variant="highlight">{film.format}</Chip>
      </div>

      <dl className="stub-details">
        <div>
          <dt>放映场次</dt>
          <dd>{film.showtime}</dd>
        </div>
        <div>
          <dt>观影区域</dt>
          <dd>{zone.name}</dd>
        </div>
        <div>
          <dt>指定席位</dt>
          <dd className="is-accent">{zone.seat}</dd>
        </div>
        <div>
          <dt>电子票号</dt>
          <dd className="is-mono">{film.code}</dd>
        </div>
      </dl>

      <div className="stub-tear" aria-hidden="true" />

      <div className="stub-bottom">
        <svg className="stub-barcode" viewBox="0 0 162 40" aria-hidden="true">
          <g fill="currentColor" opacity="0.86">
            {bars.map(({ x, width }) => (
              <rect key={x} x={x} width={width} height="40" />
            ))}
          </g>
        </svg>
        <p className="stub-foot">ADMIT ONE · 请保留副券作为本季观影档案</p>
      </div>
    </Card>
  )
}

function BoxOfficeSection({
  filmIndex,
  onSelectFilm,
}: {
  filmIndex: number
  onSelectFilm: (index: number) => void
}) {
  const [zoneIndex, setZoneIndex] = useState(0)
  const [phone, setPhone] = useState('13809124407')
  const [phoneError, setPhoneError] = useState('')
  const [silentRule, setSilentRule] = useState(true)
  const [remind, setRemind] = useState(true)
  const [toastOpen, setToastOpen] = useState(false)

  const film = FILMS[filmIndex]
  const zone = ZONES[zoneIndex]

  useEffect(() => {
    if (!toastOpen) return
    const timer = setTimeout(() => setToastOpen(false), 3600)
    return () => clearTimeout(timer)
  }, [toastOpen])

  const handleSubmit = () => {
    const cleaned = phone.replace(/\s+/g, '')
    if (!/^1\d{10}$/.test(cleaned)) {
      setPhoneError('请输入 11 位有效手机号以接收电子入场码。')
      setToastOpen(false)
      return
    }
    setPhoneError('')
    setToastOpen(true)
  }

  return (
    <section className="wrap section" id="box-office">
      <header className="section-head">
        <div>
          <p className="eyebrow">BOX OFFICE · 映厅订座</p>
          <h2>选定席位，准时入场。</h2>
        </div>
      </header>

      <div className="booking-grid">
        <Card className="booking-panel">
          <Alert tone="info">70mm 与 35mm 胶片拷贝均准点启映，开场 10 分钟后关闭门禁，不设中途补入。</Alert>

          <div className="booking-block">
            <p className="booking-label">01 · 选择今夜片目</p>
            <Tabs
              items={FILMS.map((item) => item.title)}
              value={filmIndex}
              onChange={onSelectFilm}
              className="booking-tabs"
            />
          </div>

          <div className="booking-block">
            <p className="booking-label">02 · 选择声场座区</p>
            <div className="zone-grid" role="group" aria-label="选择声场座区">
              {ZONES.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  className={idx === zoneIndex ? 'zone-btn is-selected' : 'zone-btn'}
                  onClick={() => setZoneIndex(idx)}
                >
                  <strong>{item.name}</strong>
                  <span>{item.seat}</span>
                </button>
              ))}
            </div>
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
            helper="仅用于发送电子票号与开映前提醒"
            error={phoneError || undefined}
            maxLength={11}
          />

          <div className="booking-checks">
            <Check type="checkbox" checked={silentRule} onChange={(e) => setSilentRule(e.target.checked)}>
              同意映厅无屏静音与禁止屏摄公约
            </Check>
            <label className="inline-toggle">
              <Switch checked={remind} onChange={(e) => setRemind(e.target.checked)} aria-label="映前 30 分钟提醒" />
              <span>映前 30 分钟短信提示</span>
            </label>
          </div>

          <div className="booking-submit">
            <Button disabled={!silentRule} onClick={handleSubmit}>
              确认锁定席位
            </Button>
            {toastOpen && (
              <Toast>
                已锁定：{film.title} · {zone.name}（{zone.seat}）
              </Toast>
            )}
          </div>
        </Card>

        <TicketStub film={film} zone={zone} />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="house">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true" />
            <span className="brand-zh">第七映厅</span>
            <span className="brand-en">SALLE 07</span>
          </a>
          <p className="footer-desc">
            独立胶片艺术影院。常设 70mm 五孔放映机与 35mm 变形宽银幕片门，全年不插播映前商业广告。
          </p>
        </div>

        <dl className="footer-info">
          <div>
            <dt>放映地址</dt>
            <dd>南滨艺术中心西翼 B1 · 七号厅</dd>
          </div>
          <div>
            <dt>放映制式</dt>
            <dd>70MM 5-PERF / 35MM ANAMORPHIC / DOLBY ATMOS</dd>
          </div>
        </dl>

        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>

      <p className="colophon wrap">© 2026 SALLE 07 第七映厅 · 冬季宽幕季 WINTER SCOPE ARCHIVE</p>
    </footer>
  )
}
