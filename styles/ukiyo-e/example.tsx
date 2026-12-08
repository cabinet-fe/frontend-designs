import { useState, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast, FullscreenExit } from '../../src/ui'

type EditionId = 'aizuri' | 'akazuri' | 'sumizuri'

interface PrintEdition {
  id: EditionId
  label: string
  shortName: string
  plateNo: string
  blocks: string
  cartouche: string
  seal: string
  pigmentName: string
  pigmentRatio: number
  paperNote: string
  kentoNote: string
}

const EDITIONS: PrintEdition[] = [
  {
    id: 'aizuri',
    label: '初刷 · 蓝摺版',
    shortName: '初刷蓝摺',
    plateNo: '版次 第壹号',
    blocks: '五版套印 · 贝洛蓝主版',
    cartouche: '青浪帖 · 蓝摺初版',
    seal: '初刷',
    pigmentName: '普鲁士蓝擦色浓度',
    pigmentRatio: 82,
    paperNote: '越前生漉楮纸 · 含水刷印',
    kentoNote: '见当对位 0.2mm · 蓝摺浓淡三阶',
  },
  {
    id: 'akazuri',
    label: '夕照 · 朱赤版',
    shortName: '夕照朱赤',
    plateNo: '版次 第贰号',
    blocks: '四版套印 · 朱赤与暖赭',
    cartouche: '富岳夕照 · 朱赤版',
    seal: '朱印',
    pigmentName: '朱砂与黄土套印饱和',
    pigmentRatio: 74,
    paperNote: '江户胡粉刷底 · 暖赭晕染',
    kentoNote: '见当对位 0.2mm · 朱赤叠印二阶',
  },
  {
    id: 'sumizuri',
    label: '墨摺 · 单色版',
    shortName: '墨摺校本',
    plateNo: '版次 第零号',
    blocks: '主版单刷 · 松烟墨校样',
    cartouche: '主版墨摺 · 原刻线',
    seal: '墨校',
    pigmentName: '松烟墨版压印深度',
    pigmentRatio: 94,
    paperNote: '未漂白楮纸 · 显露刀刻木纹',
    kentoNote: '见当基准线 · 仅印主版墨线',
  },
]

interface DishItem {
  id: string
  name: string
  roman: string
  chip: string
  highlight: boolean
  copy: string
  price: string
  unit: string
  kamon: 'shippo' | 'seigaiha' | 'asanoha'
  craft: string
  tea: string
  vessel: string
  umami: number
  clarity: number
}

const DISHES: DishItem[] = [
  {
    id: 'tai',
    name: '真鲷昆布渍',
    roman: 'MADAI KOMBU-JIME',
    chip: '季限定',
    highlight: true,
    copy: '鸣门寒潮中的真鲷切厚片，以利尻昆布双面包裹一夜，鱼肉紧实透亮，只佐一滴橙醋与山葵。',
    price: '¥1,600',
    unit: '一人前 · 四贯',
    kamon: 'shippo',
    craft: '利尻昆布微湿擦拭后冷藏熟成十二时辰，吸除多余水气并凝缩谷氨酸鲜味。',
    tea: '宇治玉露冷泡 · 低温慢萃以衬托白身鱼清甜',
    vessel: '贝洛蓝釉角皿 · 配七宝纹楮纸怀纸',
    umami: 88,
    clarity: 76,
  },
  {
    id: 'seigaiha',
    name: '青海波押寿司',
    roman: 'SEIGAIHA OSHI-ZUSHI',
    chip: '午市名物',
    highlight: false,
    copy: '取樱木押箱压制寒鰆、醋渍小肌与大叶紫苏，横切面现出蓝白相间的叠浪纹理，米粒粒分明。',
    price: '¥980',
    unit: '半本 · 四切',
    kamon: 'seigaiha',
    craft: '赤醋与越光米趁微温压入桧木押箱，静置二十分钟定形，刀口沾水一刀切落。',
    tea: '京番茶炭火焙 · 烟火微香化解赤醋酸度',
    vessel: '黑漆角托 · 配青海波木版题签',
    umami: 79,
    clarity: 84,
  },
  {
    id: 'rakugan',
    name: '浪花和三盆落雁',
    roman: 'WASANBON RAKUGAN',
    chip: '和菓子',
    highlight: false,
    copy: '赞岐和三盆糖与炒熟赤豆粉入百年樱木雕模敲出，入口即化而不腻，随手礼盒可携归细品。',
    price: '¥560',
    unit: '六枚入 · 可外带',
    kamon: 'asanoha',
    craft: '樱木反雕阴刻模具先扫一层胡粉防粘，填入微润糖粉以木槌轻敲三下脱模。',
    tea: '手打浓抹茶 · 苦甘交织收束席终余味',
    vessel: '楮纸折盒 · 钤朱赤青浪印一枚',
    umami: 64,
    clarity: 92,
  },
]

const LEDGER_TABS = ['四时旬味录', '木版原拓目录']

const SEASONAL_ROWS = [
  ['春 · 清明', '樱鲷昆布渍与竹笋若竹煮', '七宝纹 · 藤紫版', '三月二十日至四月中旬', '¥1,800'],
  ['夏 · 小暑', '井水镇冷麦配青柚胡椒', '青海波 · 贝洛蓝', '七月上旬至八月下旬', '¥1,100'],
  ['秋 · 白露', '初松茸土瓶蒸与银杏盐烤', '麻叶纹 · 暖赭版', '九月中旬至十月下旬', '¥2,200'],
  ['冬 · 大寒', '寒鰆押寿司与萝卜甘露煮', '角格纹 · 松烟墨', '十二月至次年二月', '¥1,600'],
]

const PRINT_ROWS = [
  ['第壹辑 · 凯风构图考', '富岳朱赤擦色与天际渐变研究', '四版套印', '越前生漉楮纸', '展陈中'],
  ['第贰辑 · 贝洛蓝浪考', '进口普鲁士蓝深浅叠印实测', '五版套印', '美浓厚口和纸', '展陈中'],
  ['第叁辑 · 白雨墨线帖', '纯松烟墨主版线刻粗细对比', '墨版单刷', '细川楮纸', '特藏阅览'],
  ['第肆辑 · 青浪帖折本', '江户前料理题签与木版纹样集', '三版套印', '胡粉刷底和纸', '可购藏'],
]

const NAV_LINKS = [
  { href: '#exhibition', label: '版刻特展' },
  { href: '#season', label: '本季三品' },
  { href: '#ledger', label: '四时图录' },
  { href: '#booking', label: '席次预约' },
]

export default function Example() {
  const [editionId, setEditionId] = useState<EditionId>('aizuri')
  const activeEdition = EDITIONS.find((item) => item.id === editionId) ?? EDITIONS[0]

  return (
    <article data-surface data-style="ukiyo-e">
      <Masthead />
      <main>
        <Hero edition={activeEdition} onSelectEdition={setEditionId} />
        <div className="seigaiha-band" aria-hidden="true" />
        <SeasonDishes />
        <SeasonalLedger />
        <BookingSection edition={activeEdition} />
      </main>
      <Footer />
    </article>
  )
}

/* 几何 UI 图标与传统和纹（零具象简笔画） */

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  )
}

function GeometricKamon({ kind }: { kind: DishItem['kamon'] }) {
  if (kind === 'shippo') {
    return (
      <svg className="kamon-icon" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="6" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="16" cy="26" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="6" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="26" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    )
  }
  if (kind === 'seigaiha') {
    return (
      <svg className="kamon-icon" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4 26A12 12 0 0 1 28 26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 26A8 8 0 0 1 24 26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 26A4 4 0 0 1 20 26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 16A14 14 0 0 1 30 16" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    )
  }
  return (
    <svg className="kamon-icon" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="16,4 28,16 16,28 4,16" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="1.2" />
      <line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="1.2" />
      <line x1="8" y1="8" x2="24" y2="24" stroke="currentColor" strokeWidth="1.2" />
      <line x1="24" y1="8" x2="8" y2="24" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

/** 精密 SVG 几何和纹底版（青海波 + 麻叶纹 + 几何同心日轮与见当对位） */
function GeometricWoodblockPlate({ edition }: { edition: PrintEdition }) {
  return (
    <div className="poster-canvas" data-edition={edition.id} role="img" aria-label={`${edition.cartouche}木版套印几何构图`}>
      {/* 四角见当对位记号 */}
      <span className="kento kento-tl" aria-hidden="true" />
      <span className="kento kento-tr" aria-hidden="true" />
      <span className="kento kento-bl" aria-hidden="true" />
      <span className="kento kento-br" aria-hidden="true" />

      {/* 纯 CSS 多层木版擦色晕染 (Bokashi) */}
      <div className="bokashi-sky" aria-hidden="true" />
      <div className="bokashi-horizon" aria-hidden="true" />

      {/* 精密 SVG 几何和纹层（青海波与麻叶纹铺底） */}
      <svg className="wagara-svg" viewBox="0 0 560 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          {/* 麻叶纹几何格栅 */}
          <pattern id="ukiyo-e-asanoha" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M0 20L20 0L40 20L20 40Z M20 0V40 M0 20H40 M0 0L40 40 M40 0L0 40"
              fill="none"
              stroke="var(--poster-lattice)"
              strokeWidth="1"
            />
          </pattern>
          {/* 青海波同心弧几何纹 */}
          <pattern id="ukiyo-e-seigaiha" width="48" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 24A24 24 0 0 1 48 24" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.6" />
            <path d="M6 24A18 18 0 0 1 42 24" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.4" />
            <path d="M12 24A12 12 0 0 1 36 24" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.2" />
            <path d="M18 24A6 6 0 0 1 30 24" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.2" />
            <path d="M-24 12A24 24 0 0 1 24 12" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.4" />
            <path d="M24 12A24 24 0 0 1 72 12" fill="none" stroke="var(--poster-wave-stroke)" strokeWidth="1.4" />
          </pattern>
        </defs>

        {/* 上部几何麻叶纹带 */}
        <rect x="0" y="0" width="560" height="210" fill="url(#ukiyo-e-asanoha)" opacity="0.45" />

        {/* 几何同心日轮与套印基准圆环 */}
        <circle cx="386" cy="136" r="78" fill="none" stroke="var(--poster-ring)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="386" cy="136" r="56" fill="var(--poster-disc)" stroke="var(--color-border)" strokeWidth="2" />
        <circle cx="386" cy="136" r="34" fill="none" stroke="var(--poster-disc-inner)" strokeWidth="1.5" />

        {/* 水平木版分割主线 */}
        <line x1="0" y1="210" x2="560" y2="210" stroke="var(--color-border)" strokeWidth="2.5" />
        <line x1="0" y1="220" x2="560" y2="220" stroke="var(--poster-horizon-line)" strokeWidth="1.5" />

        {/* 下部青海波几何纹版 */}
        <rect x="0" y="220" width="560" height="220" fill="url(#ukiyo-e-seigaiha)" />
      </svg>

      {/* 版面竖排短册题签 */}
      <div className="poster-cartouche">
        <span className="cartouche-sub">{edition.plateNo}</span>
        <strong>{edition.cartouche}</strong>
      </div>

      {/* 右下角方印 */}
      <span className="poster-seal" aria-hidden="true">
        {edition.seal}
      </span>
    </div>
  )
}

/* 页面区块 */

function Masthead() {
  return (
    <header className="masthead-wrap">
      <div className="masthead wrap">
        <a className="brand" href="#exhibition">
          <span className="brand-seal" aria-hidden="true">
            青
          </span>
          <span className="brand-title">青浪帖</span>
          <span className="brand-sub">江户木版画与料理图鉴</span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <Button href="#booking" small className="nav-cta">
          预约席次
        </Button>

        <Menu className="mobile-menu" label="目录" icon={<ChevronIcon />}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="mobile-menu-link" href={link.href}>
              {link.label}
            </a>
          ))}
          <Button href="#booking" className="mobile-menu-cta">
            预约席次
          </Button>
        </Menu>
        <FullscreenExit />
      </div>
    </header>
  )
}

function Hero({
  edition,
  onSelectEdition,
}: {
  edition: PrintEdition
  onSelectEdition: (id: EditionId) => void
}) {
  return (
    <section className="hero wrap" id="exhibition">
      <div className="hero-frame tanzaku">
        <div className="hero-editorial">
          <div className="hero-top-lockup">
            <aside className="hero-tanzaku-tag" aria-label="特展题签">
              富岳三十六景 · 锦绘版刻考
            </aside>
            <div className="hero-kicker-group">
              <p className="kicker">日本桥滨町 · 特展第壹辑</p>
              <p className="hero-edition-badge">{edition.blocks}</p>
            </div>
          </div>

          <h1 className="hero-display">
            青浪帖
            <span className="hero-sub">一版一色，见风骨。</span>
          </h1>

          <p className="lede">
            取北斋「贝洛蓝」与江户木版多色套印法度，以楮纸和纸、松烟墨线与暖赭底色，同呈寒季三品料理与手刷版画图录。
          </p>

          <div className="edition-panel" role="group" aria-label="切换木版套印版面">
            <div className="edition-panel-head">
              <span className="kicker">试刷版次切换</span>
              <span className="edition-kento-note">{edition.kentoNote}</span>
            </div>
            <div className="edition-buttons">
              {EDITIONS.map((item) => {
                const active = item.id === edition.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={active ? 'edition-btn is-active' : 'edition-btn'}
                    aria-pressed={active}
                    onClick={() => onSelectEdition(item.id)}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="hero-actions">
            <Button href="#booking">预约特展席位</Button>
            <Button variant="secondary" href="#season">
              观览本季三品
            </Button>
          </div>
        </div>

        <div className="hero-poster-col">
          <GeometricWoodblockPlate edition={edition} />

          <div className="poster-telemetry">
            <div className="telemetry-row">
              <span className="telemetry-label">{edition.pigmentName}</span>
              <span className="telemetry-value">{edition.pigmentRatio}%</span>
            </div>
            <Progress value={edition.pigmentRatio} tone={edition.id === 'akazuri' ? 'accent' : edition.id === 'sumizuri' ? 'neutral' : 'primary'} />
            <p className="telemetry-meta">{edition.paperNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function SecHead({ sign, title, note }: { sign: string; title: string; note: string }) {
  return (
    <header className="sec-head">
      <span className="sec-sign" aria-hidden="true">
        {sign}
      </span>
      <div className="sec-head-text">
        <h2>{title}</h2>
        <p className="sec-note">{note}</p>
      </div>
    </header>
  )
}

function SeasonDishes() {
  const [selectedId, setSelectedId] = useState<string>(DISHES[0].id)
  const activeDish = DISHES.find((d) => d.id === selectedId) ?? DISHES[0]

  return (
    <section className="season wrap" id="season">
      <SecHead sign="品" title="本季三品 · 寒季料理图鉴" note="五 / 四 / 三 非对称短册排版，可点击任意品目拆解食单注记" />

      <div className="dish-grid">
        {DISHES.map((dish) => {
          const isSelected = dish.id === selectedId
          return (
            <Card hover className={`tanzaku dish-card ${isSelected ? 'is-selected' : ''}`} key={dish.id}>
              <div className="dish-card-top">
                <GeometricKamon kind={dish.kamon} />
                <Chip variant={dish.highlight ? 'highlight' : isSelected ? 'selected' : 'default'}>{dish.chip}</Chip>
              </div>

              <div className="dish-title-group">
                <span className="dish-roman">{dish.roman}</span>
                <h3>{dish.name}</h3>
              </div>

              <p className="dish-copy">{dish.copy}</p>

              <div className="dish-foot">
                <div>
                  <span className="dish-price">{dish.price}</span>
                  <span className="dish-unit">{dish.unit}</span>
                </div>
                <Button
                  small
                  variant={isSelected ? 'primary' : 'secondary'}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(dish.id)}
                >
                  {isSelected ? '正在阅览' : '拆解食单'}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* 联动拆解食单板 */}
      <div className="dish-folio tanzaku" aria-live="polite">
        <div className="dish-folio-head">
          <div>
            <p className="kicker">料理版刻考 · 食材与配茶</p>
            <h3>
              {activeDish.name}
              <span className="folio-unit">（{activeDish.unit}）</span>
            </h3>
          </div>
          <Chip variant="highlight">{activeDish.price}</Chip>
        </div>

        <div className="dish-folio-body">
          <div className="folio-specs">
            <div>
              <span className="folio-label">刀工与渍法</span>
              <p>{activeDish.craft}</p>
            </div>
            <div>
              <span className="folio-label">佐餐茗茶</span>
              <p>{activeDish.tea}</p>
            </div>
            <div>
              <span className="folio-label">盛器与纹样</span>
              <p>{activeDish.vessel}</p>
            </div>
          </div>

          <div className="folio-meters">
            <div className="meter-item">
              <div className="telemetry-row">
                <span className="telemetry-label">旨味浓度</span>
                <span className="telemetry-value">{activeDish.umami}%</span>
              </div>
              <Progress value={activeDish.umami} tone="primary" />
            </div>
            <div className="meter-item">
              <div className="telemetry-row">
                <span className="telemetry-label">余韵清冽</span>
                <span className="telemetry-value">{activeDish.clarity}%</span>
              </div>
              <Progress value={activeDish.clarity} tone="accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SeasonalLedger() {
  const [tabIndex, setTabIndex] = useState(0)

  return (
    <section className="ledger wrap" id="ledger">
      <SecHead sign="录" title="四时品鉴与木版原拓目录" note="按节气更替旬味，亦可在堂内阅览各辑套印原版" />

      <div className="ledger-panel tanzaku">
        <div className="ledger-toolbar">
          <Tabs items={LEDGER_TABS} value={tabIndex} onChange={setTabIndex} />
          <span className="ledger-count">{tabIndex === 0 ? '四时旬味 · 共四席' : '展陈原拓 · 共四辑'}</span>
        </div>

        <div className="ledger-table-wrap">
          {tabIndex === 0 ? (
            <Table
              head={['节气', '旬味品目', '配对和纹版', '供席时段', '单品参考']}
              body={SEASONAL_ROWS}
            />
          ) : (
            <Table
              head={['原拓辑次', '版画题材考据', '套印版数', '纸材基底', '展陈状态']}
              body={PRINT_ROWS}
            />
          )}
        </div>
      </div>
    </section>
  )
}

function BookingSection({ edition }: { edition: PrintEdition }) {
  const [guestName, setGuestName] = useState('')
  const [visitDate, setVisitDate] = useState('2026-12-18')
  const [sessionIndex, setSessionIndex] = useState(0)
  const [seating, setSeating] = useState<'counter' | 'tatami'>('counter')
  const [errorMsg, setErrorMsg] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const sessionLabel = sessionIndex === 0 ? '午市席 · 十一时半' : '晚市席 · 五时半'
  const seatingLabel = seating === 'counter' ? '吧台八席 · 观板前手艺' : '和室包间 · 赏木版原拓'

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!guestName.trim()) {
      setErrorMsg('请填写客人称呼以便留存木札。')
      setConfirmed(false)
      return
    }
    if (!visitDate) {
      setErrorMsg('请选择观展与用餐日期。')
      setConfirmed(false)
      return
    }
    const day = new Date(`${visitDate}T00:00:00`).getDay()
    if (day === 1) {
      setErrorMsg('周一全店休市备料，请改选周二至周日。')
      setConfirmed(false)
      return
    }
    setErrorMsg('')
    setConfirmed(true)
  }

  return (
    <section className="booking wrap" id="booking">
      <SecHead sign="约" title="席次预约与木札回执" note="每日午晚各设一轮，周一定休" />

      <div className="booking-grid">
        <Card className="tanzaku booking-card">
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="booking-head">
              <p className="kicker">席次登记</p>
              <Tabs
                items={['午市席 · 十一时半', '晚市席 · 五时半']}
                value={sessionIndex}
                onChange={(idx) => {
                  setSessionIndex(idx)
                  setConfirmed(false)
                }}
              />
            </div>

            <div className="booking-fields">
              <Field
                label="客人称呼"
                placeholder="如：林先生 / 浅草陈氏"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value)
                  if (errorMsg) setErrorMsg('')
                  if (confirmed) setConfirmed(false)
                }}
                error={errorMsg && !guestName.trim() ? errorMsg : undefined}
              />
              <Field
                label="预约日期"
                type="date"
                value={visitDate}
                onChange={(e) => {
                  setVisitDate(e.target.value)
                  if (errorMsg) setErrorMsg('')
                  if (confirmed) setConfirmed(false)
                }}
                helper="周二至周日开席（周一休市）"
                error={errorMsg && guestName.trim() ? errorMsg : undefined}
              />
            </div>

            <div className="seating-radios" role="radiogroup" aria-label="席位选择">
              <Check
                type="radio"
                name="seating"
                checked={seating === 'counter'}
                onChange={() => {
                  setSeating('counter')
                  setConfirmed(false)
                }}
              >
                吧台八席 · 观板前手艺
              </Check>
              <Check
                type="radio"
                name="seating"
                checked={seating === 'tatami'}
                onChange={() => {
                  setSeating('tatami')
                  setConfirmed(false)
                }}
              >
                和室包间 · 赏木版原拓
              </Check>
            </div>

            <Alert tone="info">特展期间每席随餐附赠当期所选版次（当前：{edition.label}）手工书签一枚。</Alert>

            <Button type="submit" className="booking-submit">
              确认登记席次
            </Button>
          </form>
        </Card>

        <Card className="tanzaku ticket-card">
          <div className="ticket-head">
            <p className="kicker">今日木札小票</p>
            <Chip variant="highlight">附赠 · {edition.shortName}</Chip>
          </div>

          <Table
            head={['项目', '内容']}
            body={[
              ['客人', guestName.trim() || '未落款（待填写）'],
              ['时段', sessionLabel],
              ['日期', visitDate || '待定'],
              ['席位', seatingLabel],
              ['版画书签', `${edition.label} · ${edition.plateNo}`],
            ]}
          />

          <div className="ticket-sum">
            <span>寒季三品全席参考</span>
            <span className="ticket-amount">¥3,140</span>
          </div>

          {confirmed ? (
            <Toast>席次已登记，请于开席前十分钟持木札入座。</Toast>
          ) : (
            <Alert tone="success">填写称呼与日期后提交，即刻生成入席木札。</Alert>
          )}
        </Card>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="footer wrap">
        <div className="footer-brand">
          <a className="brand" href="#exhibition">
            <span className="brand-seal" aria-hidden="true">
              青
            </span>
            <span className="brand-title">青浪帖</span>
          </a>
          <p className="footer-address">东京都中央区日本桥滨町二丁目 · 墨版画廊与江户前料理屋</p>
        </div>

        <ul className="footer-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <span className="footer-seal" aria-hidden="true">
          青浪
        </span>
      </div>
      <p className="colophon wrap">版画套印与季节旬味图录 · 周二至周日开炉 · 周一休市</p>
    </footer>
  )
}
