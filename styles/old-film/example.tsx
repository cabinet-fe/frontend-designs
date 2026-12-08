import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Table, Tabs, Toast, FullscreenExit } from '../../src/ui'

interface RestoredFilm {
  id: string
  catalogNo: string
  title: string
  year: string
  director: string
  tone: 'mist' | 'tungsten' | 'platinum'
  aspect: string
  lens: string
  runtime: string
  timecode: string
  stock: string
  preservation: number
  hall: string
  showtime: string
  seatCode: string
  note: string
  tags: string[]
}

const FILMS: RestoredFilm[] = [
  {
    id: 'mist-harbor',
    catalogNo: 'NO.014',
    title: '雾港钟声',
    year: '1968',
    director: '沈砚青',
    tone: 'mist',
    aspect: '1.85:1',
    lens: '50MM COOKE SPEED PANCHRO',
    runtime: '108 MIN',
    timecode: '00:42:18:09',
    stock: 'EASTMAN DOUBLE-X 5222',
    preservation: 94,
    hall: '一号暗房厅',
    showtime: '周五 19:30',
    seatCode: 'ROW 07 · SEAT 09',
    note: '依据上海馆藏硝酸盐原始底片完成 4K 湿门扫描，保留雾夜港口的银盐阶调与自然颗粒。',
    tags: ['35MM 原底片', '4K 湿门扫描', '单拷贝放映'],
  },
  {
    id: 'summer-alley',
    catalogNo: 'NO.029',
    title: '长街夏夜',
    year: '1974',
    director: '周秉言',
    tone: 'tungsten',
    aspect: '1.85:1',
    lens: '35MM ZEISS PLANAR',
    runtime: '96 MIN',
    timecode: '01:14:03:21',
    stock: 'KODAK 5254 TUNGSTEN',
    preservation: 88,
    hall: '二号显影厅',
    showtime: '周六 21:00',
    seatCode: 'ROW 05 · SEAT 12',
    note: '采自钨丝灯室内片源的染印拷贝，暗房光学配光逐场校对夏夜路灯与暖红暗影层次。',
    tags: ['35MM 染印拷贝', '钨丝灯配光', '光学声轨'],
  },
  {
    id: 'snow-station',
    catalogNo: 'NO.041',
    title: '雪站归人',
    year: '1981',
    director: '许明澄',
    tone: 'platinum',
    aspect: '1.66:1',
    lens: '85MM LEITZ SUMMILUX',
    runtime: '122 MIN',
    timecode: '00:19:51:14',
    stock: 'ILFORD FP4 ARCHIVE PRINT',
    preservation: 91,
    hall: '一号暗房厅',
    showtime: '周日 14:30',
    seatCode: 'ROW 06 · SEAT 04',
    note: '欧洲遮幅 1.66:1 原始画幅完整还原，雪地高光经过银盐反差抑制，重现月台静默长镜头。',
    tags: ['1.66:1 遮幅', '银盐新印拷贝', '原声修复'],
  },
]

const SCHEDULE_TABS = ['本周首轮', '周末夜场', '修复讲堂'] as const

const SCHEDULE_ROWS: Record<(typeof SCHEDULE_TABS)[number], string[][]> = {
  本周首轮: [
    ['周五 19:30', '一号暗房厅', 'NO.014 《雾港钟声 1968》', '35mm · 1.85:1', '余 14 席'],
    ['周六 14:30', '二号显影厅', 'NO.029 《长街夏夜 1974》', '35mm · 1.85:1', '余 28 席'],
    ['周日 14:30', '一号暗房厅', 'NO.041 《雪站归人 1981》', '35mm · 1.66:1', '余 19 席'],
  ],
  周末夜场: [
    ['周六 21:00', '二号显影厅', 'NO.029 《长街夏夜 1974》', '35mm 钨丝灯配光', '余 09 席'],
    ['周六 23:15', '一号暗房厅', 'NO.014 《雾港钟声 1968》', '35mm 双机换片', '余 22 席'],
    ['周日 20:45', '一号暗房厅', 'NO.041 《雪站归人 1981》', '35mm 光学声轨', '余 16 席'],
  ],
  修复讲堂: [
    ['周六 10:30', '银盐阅片室', '湿门扫描与划痕光学消隐演示', '技术示范卷 · 22 分钟', '余 08 席'],
    ['周日 10:30', '银盐阅片室', '柯达 5222 黑白片基洗印笔记', '资料馆映前导赏', '余 11 席'],
  ],
}

const LINKS = [
  { href: '#archive-hero', label: '修复片目' },
  { href: '#archive-schedule', label: '排片索引' },
  { href: '#ticket-studio', label: '纪念票根' },
]

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function FilmstripEdge({ bottom = false }: { bottom?: boolean }) {
  return (
    <div className={`filmstrip-edge${bottom ? ' is-bottom' : ''}`} aria-hidden="true">
      <div className="sprocket-band" />
      <div className="wrap filmstrip-inner">
        <span className="filmstrip-code">KODAK EASTMAN 5222 · DOUBLE-X · 35MM ARCHIVE PRINT</span>
        <span className="filmstrip-fps">FRAME 01A — 24 FPS</span>
      </div>
      {!bottom && <div className="sprocket-band" />}
    </div>
  )
}

export default function Example() {
  const [selectedFilmId, setSelectedFilmId] = useState(FILMS[0].id)
  const [scheduleTab, setScheduleTab] = useState(0)

  const [guestName, setGuestName] = useState('林疏月')
  const [nameError, setNameError] = useState('')
  const [ticketFilmId, setTicketFilmId] = useState(FILMS[0].id)
  const [withSeal, setWithSeal] = useState(true)
  const [keepSeatCode, setKeepSeatCode] = useState(true)
  const [serialNumber, setSerialNumber] = useState('35MM-0148')
  const [issuedReceipt, setIssuedReceipt] = useState<string | null>(null)

  const activeFilm = FILMS.find((item) => item.id === selectedFilmId) ?? FILMS[0]
  const ticketFilm = FILMS.find((item) => item.id === ticketFilmId) ?? FILMS[0]
  const activeTabLabel = SCHEDULE_TABS[scheduleTab] ?? SCHEDULE_TABS[0]

  function handleSelectFilm(filmId: string) {
    setSelectedFilmId(filmId)
    setTicketFilmId(filmId)
  }

  function handleIssueTicket() {
    const trimmed = guestName.trim()
    if (!trimmed) {
      setNameError('请填写观影人姓名，以便印制纪念票根。')
      setIssuedReceipt(null)
      return
    }
    setNameError('')
    const nextCode = `35MM-${String(149 + trimmed.length * 7 + ticketFilm.preservation).slice(-4)}`
    setSerialNumber(nextCode)
    setIssuedReceipt(`已出票 · NO. ${nextCode} · ${trimmed}（${ticketFilm.title}）`)
  }

  function handleResetTicket() {
    setGuestName('林疏月')
    setNameError('')
    setTicketFilmId(FILMS[0].id)
    setWithSeal(true)
    setKeepSeatCode(true)
    setSerialNumber('35MM-0148')
    setIssuedReceipt(null)
  }

  return (
    <article data-surface data-style="old-film">
      <FilmstripEdge />

      <header className="masthead">
        <nav className="wrap masthead-nav" aria-label="主导航">
          <a className="brand" href="#archive-hero">
            <span className="brand-stamp">NO.07</span>
            <span className="brand-titles">
              <span className="brand-en">ARCHIVE 35MM</span>
              <span className="brand-zh">银盐资料馆 · 修复影展</span>
            </span>
          </a>

          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <Button href="#ticket-studio" small className="nav-cta">
            领取票根
          </Button>

          <Menu className="menu" label="目录" icon={<Chevron />}>
            {LINKS.map(({ href, label }) => (
              <a key={href} className="menu-link" href={href}>
                {label}
              </a>
            ))}
            <Button href="#ticket-studio" className="menu-cta">
              领取票根
            </Button>
          </Menu>
        <FullscreenExit />
      </nav>
      </header>

      <main>
        {/* Hero 双栏出版物构图 + 1.85:1 银盐暗房显影幕布 */}
        <section className="hero-publication wrap" id="archive-hero">
          <div className="hero-grid">
            <div className="hero-editorial">
              <p className="eyebrow">CRITERION RESTORATION ARCHIVE · VOL. IV</p>
              <h1 className="hero-title">
                <span>银盐未冷。</span>
                <span className="hero-title-italic">35mm Archival Prints</span>
              </h1>
              <p className="lede">
                以原始底片 4K 湿门扫描与暗房光学配光，重映三部二十世纪馆藏孤本。每场仅凭 35 毫米单拷贝双机放映，完整保留片基颗粒与呼吸。
              </p>

              <div className="film-index" role="group" aria-label="4K 修复影展片目切换">
                {FILMS.map((film) => {
                  const isActive = film.id === activeFilm.id
                  return (
                    <button
                      key={film.id}
                      type="button"
                      className={`film-index-item${isActive ? ' is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => handleSelectFilm(film.id)}
                    >
                      <span className="film-index-no">{film.catalogNo}</span>
                      <span className="film-index-title">
                        <span className="film-index-name">
                          《{film.title}》 {film.year}
                        </span>
                        <span className="film-index-spec">
                          {film.aspect} · {film.runtime} · TC {film.timecode}
                        </span>
                      </span>
                      <span className="film-index-arrow" aria-hidden="true">
                        {isActive ? '显影中' : '检视'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="hero-screening">
              <div className="screen-mount">
                <div className="darkroom-screen" data-tone={activeFilm.tone} aria-live="polite">
                  <div className="screen-halation" aria-hidden="true" />
                  <div className="screen-vignette" aria-hidden="true" />
                  <div className="screen-gate-marks" aria-hidden="true" />

                  <div className="screen-hud-top">
                    <span>
                      ARCHIVE PRINT · {activeFilm.catalogNo}
                    </span>
                    <span>
                      {activeFilm.aspect} · {activeFilm.stock}
                    </span>
                  </div>

                  <div className="screen-center">
                    <p className="screen-film-director">
                      {activeFilm.director} 作品 · {activeFilm.year}
                    </p>
                    <h2 className="screen-film-title">《{activeFilm.title}》</h2>
                  </div>

                  <div className="screen-hud-bottom">
                    <span>{activeFilm.lens}</span>
                    <span className="screen-timecode">TC {activeFilm.timecode}</span>
                  </div>
                </div>
              </div>

              <div className="screen-folio">
                <div className="screen-folio-top">
                  <div className="screen-tags">
                    {activeFilm.tags.map((tag, index) => (
                      <Chip key={tag} variant={index === 0 ? 'selected' : 'highlight'}>
                        {tag}
                      </Chip>
                    ))}
                  </div>
                  <Button href="#ticket-studio" variant="secondary" small>
                    预约本片票根
                  </Button>
                </div>

                <p className="screen-note">{activeFilm.note}</p>

                <div className="preservation-row">
                  <div className="preservation-meta">
                    <span>原底片银盐保存完好度</span>
                    <span>{activeFilm.preservation}% · 湿门校验通过</span>
                  </div>
                  <Progress value={activeFilm.preservation} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 双栏报纸排片索引 */}
        <section className="archive-schedule wrap" id="archive-schedule">
          <header className="section-head">
            <p className="eyebrow">ARCHIVE SCHEDULE · 24FPS</p>
            <h2>排片索引与馆藏章程</h2>
            <p className="lede">按放映档期检索 35 毫米单拷贝场次，开映前十五分钟停止入场。</p>
          </header>

          <div className="schedule-grid">
            <div className="schedule-board">
              <Tabs items={[...SCHEDULE_TABS]} value={scheduleTab} onChange={setScheduleTab} />
              <div className="table-wrap">
                <Table
                  head={['开映时间', '影厅', '修复片目', '介质与画幅', '席位']}
                  body={SCHEDULE_ROWS[activeTabLabel]}
                />
              </div>
            </div>

            <aside className="schedule-aside">
              <h3>暗房放映守则</h3>
              <ul className="aside-rules">
                <li>一号、二号厅均采用双机碳弧交替放映，片尾请待幕布完全暗下后离席。</li>
                <li>银盐拷贝对环境光敏感，场内严禁开启手机屏幕或任何测光设备。</li>
                <li>修复讲堂提供胶片片基标本显微检视，需持当场纪念票根入内。</li>
              </ul>
              <Alert tone="info">
                本季三部修复片目均为馆内孤本拷贝，每场开放席位不超过四十二座。
              </Alert>
              <Button href="#ticket-studio" variant="tonal">
                前往票根制作台
              </Button>
            </aside>
          </div>
        </section>

        {/* 实体打孔票根预约卡 */}
        <section className="ticket-studio wrap" id="ticket-studio">
          <header className="section-head">
            <p className="eyebrow">ADMISSION STUB · LETTERPRESS</p>
            <h2>实体打孔纪念票根</h2>
            <p className="lede">选择观影场次与钢印偏好，即刻印制带防伪撕口与条码存根的档案票面。</p>
          </header>

          <div className="studio-grid">
            <Card className="ticket-console">
              <Field
                label="观影人姓名"
                value={guestName}
                onChange={(event) => {
                  setGuestName(event.target.value)
                  if (nameError) setNameError('')
                }}
                placeholder="请输入姓名"
                helper="姓名将直接印制于主券档案栏。"
                error={nameError || undefined}
              />

              <div className="console-radios" role="radiogroup" aria-label="选择预约片目">
                <span className="t-label">选择修复片目</span>
                {FILMS.map((film) => (
                  <Check
                    key={film.id}
                    type="radio"
                    name="ticket-film"
                    checked={ticketFilmId === film.id}
                    onChange={() => setTicketFilmId(film.id)}
                  >
                    <span>
                      {film.catalogNo} 《{film.title}》 · {film.showtime}
                    </span>
                  </Check>
                ))}
              </div>

              <div className="console-options">
                <Check
                  type="checkbox"
                  checked={withSeal}
                  onChange={(event) => setWithSeal(event.target.checked)}
                >
                  <span>加盖银盐资料馆纪念钢印</span>
                </Check>

                <label className="switch-row">
                  <Switch
                    checked={keepSeatCode}
                    onChange={(event) => setKeepSeatCode(event.target.checked)}
                    aria-label="保留副券手写座位号"
                  />
                  <span>副券附印席位编号</span>
                </label>
              </div>

              <div className="console-actions">
                <Button onClick={handleIssueTicket}>确认出票</Button>
                <Button variant="secondary" onClick={handleResetTicket}>
                  重置票面
                </Button>
              </div>
            </Card>

            <div className="ticket-preview-stage">
              <Card className="perforated-ticket">
                <div className="ticket-main">
                  <div className="ticket-header">
                    <Chip variant="highlight">
                      {ticketFilm.catalogNo} · 35MM PRINT
                    </Chip>
                    <span className="ticket-hall">{ticketFilm.hall}</span>
                  </div>

                  <h3 className="ticket-film-title">《{ticketFilm.title}》</h3>

                  <dl className="ticket-meta-list">
                    <div>
                      <dt>观影人</dt>
                      <dd>{guestName.trim() || '待填写'}</dd>
                    </div>
                    <div>
                      <dt>开映时间</dt>
                      <dd>{ticketFilm.showtime}</dd>
                    </div>
                    <div>
                      <dt>放映画幅</dt>
                      <dd>
                        {ticketFilm.aspect} · {ticketFilm.runtime}
                      </dd>
                    </div>
                    <div>
                      <dt>片基规格</dt>
                      <dd>{ticketFilm.stock}</dd>
                    </div>
                  </dl>

                  {withSeal && (
                    <div className="archival-seal" aria-label="银盐资料馆纪念钢印">
                      <span>
                        ARCHIVE
                        <br />
                        银盐印
                      </span>
                    </div>
                  )}
                </div>

                <div className="ticket-stub">
                  <span className="ticket-serial">NO. {serialNumber}</span>
                  <span className="ticket-barcode" aria-hidden="true" />
                  {keepSeatCode && <span className="ticket-seat-tag">{ticketFilm.seatCode}</span>}
                  <span className="t-caption">副券 · 验票留存</span>
                </div>
              </Card>

              <div className="ticket-toast-wrap" aria-live="polite">
                {issuedReceipt ? (
                  <Toast>{issuedReceipt}</Toast>
                ) : (
                  <Alert tone="success">
                    票面已就绪：点击「确认出票」生成编号并记录入档案册。
                  </Alert>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="archive-footer">
        <div className="wrap footer-main">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="brand-en">ARCHIVE 35MM · 银盐资料馆</span>
              <p className="footer-copy">
                致力保存与重映二十世纪胶片孤本。周三至周日 10:00 — 23:30 开放阅片室与暗房放映厅。
              </p>
            </div>

            <ul className="footer-links">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <p className="colophon">
            COLOPHON · TYPESET IN BODONI MODA, INSTRUMENT SERIF, NEWSREADER & IBM PLEX MONO · ARCHIVE 35MM
          </p>
        </div>
        <FilmstripEdge bottom />
      </footer>
    </article>
  )
}
