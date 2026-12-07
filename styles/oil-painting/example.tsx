import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Button, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast } from '../../src/ui'

interface PigmentPart {
  name: string
  origin: string
  ratio: number
  swatch: 'primary' | 'umber' | 'surface' | 'ochre' | 'sienna' | 'carmine' | 'gold' | 'verdigris'
}

interface StudyPreset {
  id: 'lapis' | 'vermeer' | 'titian' | 'rembrandt'
  numeral: string
  title: string
  latin: string
  catalogId: string
  period: string
  technique: string
  lightAzimuth: string
  note: string
  formula: PigmentPart[]
}

const STUDIES: StudyPreset[] = [
  {
    id: 'lapis',
    numeral: 'I',
    title: '青金石夜空',
    latin: 'Lapis Nocturne',
    catalogId: 'CAT. 1472-A',
    period: '十五世纪尼德兰画派研究',
    technique: '核桃油调和天然青金石 · 七层透明罩染',
    lightAzimuth: '318° · 北向高窗漫射',
    note: '以熟褐与土黄铺就温润底漆，再逐层叠加研细的天然青金石微粒，使暗部保留深邃呼吸感而非死黑。',
    formula: [
      { name: '天然阿富汗青金石', origin: 'Badakhshan 矿脉', ratio: 48, swatch: 'primary' },
      { name: '熟褐与生赭底漆', origin: 'Cyprus Umber', ratio: 30, swatch: 'umber' },
      { name: '核桃油铅白高光', origin: 'Cremnitz White', ratio: 22, swatch: 'surface' },
    ],
  },
  {
    id: 'vermeer',
    numeral: 'II',
    title: '维米尔窗光',
    latin: 'Delft Window',
    catalogId: 'CAT. 1664-B',
    period: '十七世纪代尔夫特光影研究',
    technique: '铅锡黄厚涂高光 · 冷群青阴影衬底',
    lightAzimuth: '285° · 左侧百叶天光',
    note: '受光面以厚实的铅锡黄与黄土赭石扫出空气折射，背光边缘则潜入一层极薄的群青，制造空气透视。',
    formula: [
      { name: '铅锡黄与黄土赭石', origin: 'Giallolino Type I', ratio: 44, swatch: 'ochre' },
      { name: '冷群青阴影衬底', origin: 'Ultramarine Ash', ratio: 32, swatch: 'primary' },
      { name: '亚麻油铅白反光', origin: 'Flake White', ratio: 24, swatch: 'surface' },
    ],
  },
  {
    id: 'titian',
    numeral: 'III',
    title: '提香朱红',
    latin: 'Venetian Glaze',
    catalogId: 'CAT. 1538-C',
    period: '十六世纪威尼斯画派研究',
    technique: '朱砂底层 · 茜草胭脂红多次罩染',
    lightAzimuth: '042° · 右上暖烛斜照',
    note: '底层先以不透明熟赭朱砂塑形，待半干后反复涂刷半透明茜草红与琥珀树脂油，令红光自画芯深处透出。',
    formula: [
      { name: '威尼斯朱砂与熟赭', origin: 'Cinnabar & Sienna', ratio: 52, swatch: 'sienna' },
      { name: '茜草根深胭脂釉', origin: 'Madder Lake', ratio: 28, swatch: 'carmine' },
      { name: '琥珀金油光层', origin: 'Amber Varnish', ratio: 20, swatch: 'gold' },
    ],
  },
  {
    id: 'rembrandt',
    numeral: 'IV',
    title: '伦勃朗暗金',
    latin: 'Chiaroscuro Gold',
    catalogId: 'CAT. 1642-D',
    period: '十七世纪阿姆斯特丹明暗研究',
    technique: '大面积深褐底影 · 点状黄土厚涂堆塑',
    lightAzimuth: '330° · 顶聚光局部明暗',
    note: '用熟褐、骨黑与铜绿灰沉住四周空间，仅在视觉焦点处以画刀堆塑厚重的黄土赭石，形成强烈的戏剧纵深。',
    formula: [
      { name: '熟褐骨黑深影层', origin: 'Burnt Umber', ratio: 54, swatch: 'umber' },
      { name: '黄土赭石聚光厚涂', origin: 'Roman Ochre', ratio: 28, swatch: 'ochre' },
      { name: '铜绿灰冷调过渡', origin: 'Verdigris Glaze', ratio: 18, swatch: 'verdigris' },
    ],
  },
]

const LINKS = [
  { href: '#studies', label: '色域研究' },
  { href: '#glazing', label: '罩染工艺' },
  { href: '#catalog', label: '馆藏目录' },
  { href: '#booking', label: '观览预约' },
]

const CATALOG_HEAD = ['馆藏编号', '作品与研究主题', '核心矿物颜料', '展厅位置', '保存状态']
const CATALOG_BODY = [
  ['CAT. 1472-A', '青金石夜空 · 罩染层次标本', '天然青金石 / 核桃油铅白', '二号厅 · 北墙', '恒湿展出'],
  ['CAT. 1538-C', '提香朱红 · 威尼斯红釉剖面', '辰砂朱红 / 茜草胭脂湖红', '二号厅 · 西墙', '恒湿展出'],
  ['CAT. 1642-D', '伦勃朗暗金 · 厚涂与聚光习作', '熟褐碳黑 / 罗马黄土赭石', '三号厅 · 暗室', '低照度展出'],
  ['CAT. 1664-B', '维米尔窗光 · 冷暖折射研究', '铅锡黄 I 型 / 群青灰底漆', '一号厅 · 天窗侧', '恒湿展出'],
  ['CAT. 1789-E', '未漂白亚麻 · 底胶与底漆对比板', '兔皮胶 / 塞浦路斯生赭', '三号厅 · 材料台', '开放近观'],
]

const CONSERVATION_HEAD = ['检测日期', '档案对象', '光学与理化检视', '处理结论', '责任修复师']
const CONSERVATION_BODY = [
  ['2026.11.08', 'CAT. 1472-A 青金石夜空', '紫外荧光检验达玛树脂光油均匀度', '保留原光油层，照度限定 120 lux', '林致远'],
  ['2026.11.14', 'CAT. 1538-C 提香朱红', 'X 射线荧光光谱测定汞硫辰砂分布', '底漆层稳固，微裂纹无需加固', '顾清岚'],
  ['2026.11.21', 'CAT. 1642-D 伦勃朗暗金', '斜射光记录铅白厚涂笔峰立体阴影', '已完成高精度漫反射弧光校准', '周衍之'],
  ['2026.11.29', 'CAT. 1664-B 维米尔窗光', '拉曼光谱核验铅锡黄结晶相', '恒湿柜设定 48% RH，准备启封', '林致远'],
]

export default function Example() {
  const [activeId, setActiveId] = useState<StudyPreset['id']>('lapis')
  const activeStudy = STUDIES.find((item) => item.id === activeId) ?? STUDIES[0]

  return (
    <article data-surface data-style="oil-painting">
      <SiteNav />
      <main>
        <Hero activeStudy={activeStudy} onSelectStudy={setActiveId} />
        <GlazingProcess />
        <ExhibitionCatalog />
        <Booking activeStudy={activeStudy} />
      </main>
      <Footer />
    </article>
  )
}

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
      <div className="nav-topline wrap">
        <span>TRIAD NATIONAL GALLERY · SPECIAL MONOGRAPH 08</span>
        <span>EXHIBITION HOURS · TUE–SUN 10:00–18:00</span>
      </div>
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#studies">
          <span className="brand-seal" aria-hidden="true" />
          <span className="brand-text">
            <strong>三棱美术馆</strong>
            <em>Triad Gallery</em>
          </span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#booking" small className="nav-cta">
          预约特展
        </Button>
        <Menu className="menu" label="目录" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#booking" small className="menu-cta">
            预约特展
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero({
  activeStudy,
  onSelectStudy,
}: {
  activeStudy: StudyPreset
  onSelectStudy: (id: StudyPreset['id']) => void
}) {
  return (
    <section className="hero wrap" id="studies">
      <div className="hero-copy">
        <p className="eyebrow">EXHIBITION 08 · LIGHT &amp; MINERAL PIGMENT</p>
        <h1 className="hero-title">光与矿物颜料</h1>
        <p className="lede">
          在未漂白的亚麻画布上，每一道色彩并非平涂，而是由底漆、透明罩染与核桃油高光逐层沉淀而成。
          切换下方馆藏研究色板，观察不同光源与矿物配比如何改变画芯的明暗纵深。
        </p>

        <div className="study-switcher" role="group" aria-label="矿物颜料与明暗研究切换">
          <span className="switcher-caption t-label">馆藏明暗研究标本（点击切换）</span>
          <div className="study-grid">
            {STUDIES.map((study) => {
              const isSelected = study.id === activeStudy.id
              return (
                <button
                  key={study.id}
                  type="button"
                  className={`study-btn ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectStudy(study.id)}
                >
                  <span className={`study-swatch is-${study.id}`} aria-hidden="true" />
                  <span className="study-btn-meta">
                    <span className="study-btn-name">
                      {study.numeral} · {study.title}
                    </span>
                    <span className="study-btn-code">{study.catalogId}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="hero-actions">
          <Button href="#booking">预约特展席位</Button>
          <p className="hero-dates t-caption">
            <span>2026.12.12 — 2027.03.28</span>
            <span>三棱艺术园 E 座 · 一至三号厅</span>
          </p>
        </div>
      </div>

      <figure className="hero-stage" data-study={activeStudy.id}>
        <div className="frame">
          <div className="mat">
            <div
              className="glaze-canvas"
              role="img"
              aria-label={`古典油画色域研究：${activeStudy.title}（${activeStudy.latin}），${activeStudy.technique}`}
            >
              <div className="glaze-imprimatura" />
              <div className="glaze-field-upper" />
              <div className="glaze-field-lower" />
              <div className="glaze-impasto" />
              <div className="glaze-light-beam" />
              <div className="glaze-surface-textures" />
              <div className="glaze-stamp">
                <span>{activeStudy.catalogId}</span>
                <span>{activeStudy.lightAzimuth}</span>
              </div>
            </div>
          </div>
        </div>

        <figcaption className="brass-plaque">
          <div className="plaque-head">
            <div>
              <p className="plaque-kicker">
                {activeStudy.catalogId} · {activeStudy.period}
              </p>
              <h2 className="plaque-title">
                {activeStudy.numeral} · {activeStudy.title}
                <em>{activeStudy.latin}</em>
              </h2>
            </div>
            <Chip variant="highlight">{activeStudy.lightAzimuth}</Chip>
          </div>

          <p className="plaque-note t-caption">{activeStudy.note}</p>

          <div className="formula-panel">
            <div className="formula-header">
              <span className="t-label">矿物颜料配方与配比</span>
              <span className="formula-tech t-caption">{activeStudy.technique}</span>
            </div>
            <ul className="formula-list">
              {activeStudy.formula.map((part) => (
                <li key={part.name} className="formula-item">
                  <div className="formula-label-row">
                    <span className="formula-name-group">
                      <span className={`pigment-dot is-${part.swatch}`} aria-hidden="true" />
                      <strong>{part.name}</strong>
                      <span className="formula-origin">{part.origin}</span>
                    </span>
                    <span className="formula-ratio">{part.ratio}%</span>
                  </div>
                  <div className="formula-bar" aria-hidden="true">
                    <span className={`formula-fill is-${part.swatch}`} style={{ width: `${part.ratio}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </figcaption>
      </figure>
    </section>
  )
}

function GlazingProcess() {
  const steps = [
    {
      index: '01',
      title: '亚麻与底漆 · Imprimatura',
      chip: '生赭与兔皮胶',
      body: '在未漂白亚麻布上刷涂两道温兔皮胶隔离油脂，再扫一层半透明塞浦路斯生赭底漆，使画布在未落笔前便具备统一的中间暖调。',
    },
    {
      index: '02',
      title: '透明罩染 · Glazing',
      chip: '亚麻籽油与达玛树脂',
      body: '将天然青金石、茜草红或铜绿研磨至微米级颗粒，调以熟化亚麻油薄涂四至七遍。光线穿透釉层后自底漆反射而出，产生光学混合深度。',
    },
    {
      index: '03',
      title: '厚涂高光 · Impasto',
      chip: '铅白与铅锡黄',
      body: '受光面绝不依靠稀薄稀释，而是保留铅白与铅锡黄的膏体厚度与画刀脊线，使展厅斜侧投下的自然光在颜料微坡上留下真实物理投影。',
    },
  ]

  return (
    <section className="glazing wrap" id="glazing">
      <div className="glazing-intro">
        <p className="eyebrow">TECHNIQUE &amp; MATERIALITY</p>
        <h2>一层画布，七道时间。</h2>
        <p className="glazing-lede">
          古典油画的厚度不止在画面表层，而在每一道底层颜料等待氧化结膜的时间里。本次特展将修复室的剖面切片与调色配方一同呈现于展厅。
        </p>
        <div className="glazing-quote">
          <blockquote>「油彩从不急于覆盖底色；它留出通道，让光线在层与层之间折返。」</blockquote>
          <cite>—— 沈一苇 · 三棱美术馆首席策展人</cite>
        </div>
      </div>

      <div className="glazing-plates">
        {steps.map((step) => (
          <article key={step.index} className="glazing-plate">
            <div className="plate-index">{step.index}</div>
            <div className="plate-body">
              <div className="plate-top">
                <h3>{step.title}</h3>
                <Chip variant="default">{step.chip}</Chip>
              </div>
              <p>{step.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ExhibitionCatalog() {
  const [tab, setTab] = useState(0)

  return (
    <section className="catalog wrap" id="catalog">
      <div className="catalog-head">
        <div>
          <p className="eyebrow">ARCHIVE &amp; CONSERVATION</p>
          <h2>展厅目录与光检档案</h2>
        </div>
        <div className="catalog-status">
          <div className="status-meter">
            <div className="status-meter-top">
              <span className="t-label">一号至三号厅恒湿环境（目标 48% RH）</span>
              <span className="status-value">48% · 稳定</span>
            </div>
            <Progress value={48} tone="accent" />
          </div>
        </div>
      </div>

      <div className="catalog-ledger">
        <div className="ledger-toolbar">
          <Tabs items={['常设馆藏目录', '修复与光检日志']} value={tab} onChange={setTab} className="ledger-tabs" />
          <Alert tone="info">逢周一闭馆进行恒湿与光油巡检；三号厅暗室仅限低照度分批入场。</Alert>
        </div>

        <div className="table-scroll">
          {tab === 0 ? <Table head={CATALOG_HEAD} body={CATALOG_BODY} /> : <Table head={CONSERVATION_HEAD} body={CONSERVATION_BODY} />}
        </div>
      </div>
    </section>
  )
}

function Booking({ activeStudy }: { activeStudy: StudyPreset }) {
  const [visitorName, setVisitorName] = useState('')
  const [contact, setContact] = useState('')
  const [slot, setSlot] = useState<'afternoon' | 'evening'>('afternoon')
  const [includeBooklet, setIncludeBooklet] = useState(true)
  const [error, setError] = useState('')
  const [toastMsg, setToastMsg] = useState('')

  useEffect(() => {
    if (!toastMsg) return
    const timer = setTimeout(() => setToastMsg(''), 3800)
    return () => clearTimeout(timer)
  }, [toastMsg])

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!visitorName.trim() || !contact.trim()) {
      setError('请完整填写参观人姓名与联络方式，以便寄送电子观览券。')
      return
    }
    setError('')
    const slotText = slot === 'afternoon' ? '午后自然天光场 (14:00)' : '暮色降照导览场 (19:00)'
    setToastMsg(`已登记 ${visitorName.trim()} 的观览预约 · ${slotText} · 附「${activeStudy.title}」研究折页`)
  }

  return (
    <section className="booking wrap" id="booking">
      <div className="booking-wall">
        <div className="booking-copy">
          <p className="eyebrow">PRIVATE VIEWING &amp; CATALOGUE</p>
          <h2>预约特展与颜料手记</h2>
          <p className="booking-desc">
            每日下午场随自然天光变化开放公共讲解；每周五、六晚间另设限额暮色场，以接近古典画室的局部聚光观看厚涂肌理与罩染深部。
          </p>
          <dl className="booking-facts">
            <div>
              <dt>当前选定研究折页</dt>
              <dd>
                {activeStudy.catalogId} · {activeStudy.title}
              </dd>
            </div>
            <div>
              <dt>展馆地址</dt>
              <dd>三棱艺术园 E 座 · 沿江展馆一至三号厅</dd>
            </div>
            <div>
              <dt>观览票务</dt>
              <dd>特展正票 80 元 · 学生及学者优惠 40 元</dd>
            </div>
          </dl>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="参观人姓名"
            name="visitorName"
            placeholder="例如：林静姝"
            value={visitorName}
            onChange={(e) => {
              setVisitorName(e.target.value)
              if (error) setError('')
            }}
          />
          <Field
            label="手机号或电子信箱"
            name="contact"
            placeholder="仅用于发送入场编号与导览时段"
            helper="不发送商业推广信息"
            error={error || undefined}
            value={contact}
            onChange={(e) => {
              setContact(e.target.value)
              if (error) setError('')
            }}
          />

          <fieldset className="slot-fieldset">
            <legend className="t-label">选择观览时段</legend>
            <div className="slot-options">
              <Check
                type="radio"
                name="slot"
                checked={slot === 'afternoon'}
                onChange={() => setSlot('afternoon')}
              >
                午后自然天光场 · 14:00
              </Check>
              <Check
                type="radio"
                name="slot"
                checked={slot === 'evening'}
                onChange={() => setSlot('evening')}
              >
                暮色降照导览场 · 19:00（周五、周六）
              </Check>
            </div>
          </fieldset>

          <Check
            type="checkbox"
            name="booklet"
            checked={includeBooklet}
            onChange={(e) => setIncludeBooklet(e.target.checked)}
          >
            入场领取《{activeStudy.title} · 矿物颜料手记》折页
          </Check>

          <div className="booking-submit">
            <Button type="submit" variant="primary">
              登记观览席位
            </Button>
          </div>
        </form>
      </div>

      {toastMsg && (
        <Toast className="booking-toast">
          <span className="toast-dot" aria-hidden="true" />
          <span>{toastMsg}</span>
        </Toast>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#studies">
          <span className="brand-seal" aria-hidden="true" />
          <span className="brand-text">
            <strong>三棱美术馆</strong>
            <em>Triad National Gallery</em>
          </span>
        </a>
        <p>「光与矿物颜料」古典油画及修复材料特展 · 2026.12.12 — 2027.03.28</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      <p className="footer-colophon t-caption">
        <span>三棱艺术园 E 座 · 周二至周日 10:00–18:00（周五、周六延至 21:00）· 周一闭馆巡检</span>
        <span>CAT. 08 · OIL PAINTING DESIGN SYSTEM</span>
      </p>
    </footer>
  )
}
