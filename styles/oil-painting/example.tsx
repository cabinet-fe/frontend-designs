import { useState, type FormEvent } from 'react'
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
  Toast,
} from '../../src/ui'

interface PigmentLayer {
  name: string
  origin: string
  ratio: number
  swatch: 'ochre' | 'crimson' | 'ultramarine' | 'verdigris' | 'lead'
}

interface PaintingStudy {
  id: 'rembrandt' | 'caravaggio' | 'titian' | 'vermeer'
  numeral: string
  title: string
  latin: string
  catalogId: string
  era: string
  lightDir: string
  caption: string
  layers: PigmentLayer[]
}

const STUDIES: PaintingStudy[] = [
  {
    id: 'rembrandt',
    numeral: 'I',
    title: '夜巡金盔光影',
    latin: 'Chiaroscuro Study · No. 1642',
    catalogId: 'CAT. 1642-R',
    era: '十七世纪荷兰黄金时代 · 伦勃朗学派',
    lightDir: '42° 侧顶聚光 · 三角受光面',
    caption: '以熟褐亚麻铺暗部，再于受光面堆涂极厚的铅锡黄与生赭笔触，让金属光斑仿佛自己从幽暗背景里燃起。',
    layers: [
      { name: '熟褐亚麻暗底', origin: 'Cyprus Raw Umber', ratio: 52, swatch: 'ochre' },
      { name: '铅锡黄厚涂高光', origin: 'Lead-Tin Yellow', ratio: 28, swatch: 'lead' },
      { name: '茜草深红罩染', origin: 'Madder Lake Glaze', ratio: 20, swatch: 'crimson' },
    ],
  },
  {
    id: 'caravaggio',
    numeral: 'II',
    title: '暗室绛红幕布',
    latin: 'Tenebrismo · No. 1601',
    catalogId: 'CAT. 1601-C',
    era: '意大利早期巴洛克 · 极暗明暗法',
    lightDir: '18° 窄缝强聚光 · 绝对深影',
    caption: '剧场般的极端明暗切分：把人物与织物置入近乎无底的暗幕，仅以茜草赤红和铅白撕开褶皱高光。',
    layers: [
      { name: '骨黑与焦赭暗幕', origin: 'Bone Black & Burnt Umber', ratio: 56, swatch: 'ochre' },
      { name: '天然茜草赤红釉', origin: 'Rubia Tinctorum', ratio: 30, swatch: 'crimson' },
      { name: '冷铅白衣褶高光', origin: 'Cremnitz White', ratio: 14, swatch: 'lead' },
    ],
  },
  {
    id: 'titian',
    numeral: 'III',
    title: '威尼斯深红罩染',
    latin: 'Venetian Glaze · No. 1554',
    catalogId: 'CAT. 1554-T',
    era: '文艺复兴晚期威尼斯画派',
    lightDir: '漫射晚霞暖光 · 多层透明油釉',
    caption: '先用灰绿底稿定形，再叠刷九层核桃油调和的茜草红与铜绿透明釉，光线穿透油层反射出珠宝般的深邃光泽。',
    layers: [
      { name: '茜草深红透明釉', origin: 'Venetian Madder', ratio: 44, swatch: 'crimson' },
      { name: '维罗纳土绿灰底', origin: 'Verdigris & Terre Verte', ratio: 34, swatch: 'verdigris' },
      { name: '金赭暖光罩层', origin: 'Golden Ochre', ratio: 22, swatch: 'ochre' },
    ],
  },
  {
    id: 'vermeer',
    numeral: 'IV',
    title: '群青夜幕窗影',
    latin: 'Lapis Nocturne · No. 1665',
    catalogId: 'CAT. 1665-V',
    era: '代尔夫特室内光影研究',
    lightDir: '北向高窗余晖 · 群青与铅黄',
    caption: '以昂贵的阿富汗天然青金石铺就深沉夜蓝，与窗边一点琥珀黄衣袖形成冷暖互映的静谧平衡。',
    layers: [
      { name: '天然青金石群青', origin: 'Afghan Lapis Lazuli', ratio: 48, swatch: 'ultramarine' },
      { name: '铜绿阴影过渡', origin: 'Aged Verdigris', ratio: 26, swatch: 'verdigris' },
      { name: '黄赭织锦点彩', origin: 'Sienna & Ochre', ratio: 26, swatch: 'ochre' },
    ],
  },
]

const CRAFT_STAGES = [
  {
    step: '01 // GROUND',
    name: '未漂白亚麻与胶矾底料',
    detail: '比利时粗纺亚麻布绷框后刷两遍兔皮胶与熟褐底漆，定出低沉温暖的暗部基调。',
  },
  {
    step: '02 // IMPRIMATURA',
    name: '透明生褐单色素描稿',
    detail: '用松节油稀释生褐起出明暗构图，确立整幅画的聚光路线与人物体块重心。',
  },
  {
    step: '03 // GLAZING',
    name: '核桃油多层透明罩染',
    detail: '待底层干透后，用冷榨核桃油调半透明茜草红、群青与铜绿反复叠染，积蓄深度。',
  },
  {
    step: '04 // IMPASTO & VARNISH',
    name: '画刀厚涂与达玛上光',
    detail: '在受光脊线以画刀堆砌浓稠铅黄厚涂，半年干透后再刷薄层达玛树脂上光油护面。',
  },
]

const RESTORATION_LEDGER = [
  ['CAT. 1642-R', '亚麻布 / 熟褐油底', '核桃油 + 铅锡黄厚涂', '微米级龟裂稳定', '常设暗厅 · 19°C'],
  ['CAT. 1601-C', '双层帆布裱衬', '茜草红九层罩染', '已清陈年黑化光油', '恒湿特展 · 50% RH'],
  ['CAT. 1554-T', '杨木画板', '土绿打底 + 朱砂釉', '待局部填补剥落层', '修复室 02 号台'],
  ['CAT. 1665-V', '细密亚麻布', '阿富汗青金石', '保存状况极佳', '馆藏恒温库'],
]

const NAV_LINKS = [
  { href: '#gallery', label: '明暗展台' },
  { href: '#craft', label: '罩染四阶' },
  { href: '#ledger', label: '修复台账' },
  { href: '#visit', label: '暗室预约' },
]

export default function Example() {
  const [studyIndex, setStudyIndex] = useState(0)
  const [varnishOn, setVarnishOn] = useState(true)
  const [glazeOn, setGlazeOn] = useState(true)
  const [guestName, setGuestName] = useState('')
  const [sessionType, setSessionType] = useState<'night' | 'atelier'>('night')
  const [confirmedNote, setConfirmedNote] = useState(true)
  const [formError, setFormError] = useState('')
  const [reserved, setReserved] = useState(false)

  const current = STUDIES[studyIndex]

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!guestName.trim()) {
      setFormError('请填写观展或研习预约人姓名')
      setReserved(false)
      return
    }
    if (!confirmedNote) {
      setFormError('请勾选确认暗室展厅禁用闪光灯')
      setReserved(false)
      return
    }
    setFormError('')
    setReserved(true)
  }

  return (
    <article data-surface data-style="oil-painting">
      <header className="nav-wrap">
        <nav className="nav wrap" aria-label="主导航">
          <a className="brand" href="#gallery">
            <span className="brand-crest" aria-hidden="true" />
            <span className="brand-name">暗室画坊</span>
            <span className="brand-sub">ATELIER CHIAROSCURO</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <Button href="#visit" small className="nav-cta">
              预约暗室观展
            </Button>
            <Menu className="menu" label="导览" icon={<ChevronIcon />}>
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} className="menu-link" href={href}>
                  {label}
                </a>
              ))}
              <Button href="#visit" small className="menu-cta">
                预约暗室观展
              </Button>
            </Menu>
            <FullscreenExit />
          </div>
        </nav>
      </header>

      <main>
        <section className="hero wrap" id="gallery">
          <div className="frame-showcase" data-study={current.id} data-varnish={varnishOn} data-glaze={glazeOn}>
            <div className="gilt-outer">
              <div className="gilt-mat">
                <div
                  className="canvas-plate"
                  role="img"
                  aria-label={`纯 CSS 古典暗调油画画布：${current.title}，含厚涂笔触与透明罩染层`}
                >
                  <div className="impasto-layer" aria-hidden="true">
                    <span className="stroke stroke-a" />
                    <span className="stroke stroke-b" />
                    <span className="stroke stroke-c" />
                    <span className="stroke stroke-highlight" />
                  </div>
                  <div className="glaze-layer" aria-hidden="true" />
                  <div className="canvas-weave" aria-hidden="true" />
                  <div className="varnish-glare" aria-hidden="true" />
                  <div className="canvas-vignette" aria-hidden="true" />

                  <div className="canvas-caption">
                    <span className="t-label">{current.catalogId}</span>
                    <strong>{current.title}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="brass-plaque">
              <div>
                <p className="eyebrow">{current.latin}</p>
                <p className="t-caption plaque-era">{current.era}</p>
              </div>
              <div className="plaque-switches">
                <label className="layer-toggle">
                  <Switch checked={glazeOn} onChange={(e) => setGlazeOn(e.target.checked)} aria-label="切换透明罩染层" />
                  <span className="t-caption">透明罩染</span>
                </label>
                <label className="layer-toggle">
                  <Switch checked={varnishOn} onChange={(e) => setVarnishOn(e.target.checked)} aria-label="切换达玛上光油" />
                  <span className="t-caption">达玛上光</span>
                </label>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <p className="eyebrow">CHIAROSCURO // 古典暗调油画馆藏</p>
            <h1>以深影托起一束黄金笔触</h1>
            <p className="t-lede hero-lede">{current.caption}</p>

            <div className="study-tabs" role="tablist" aria-label="切换油画罩染研究">
              {STUDIES.map((study, idx) => (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === studyIndex}
                  className={idx === studyIndex ? 'study-btn is-active' : 'study-btn'}
                  onClick={() => setStudyIndex(idx)}
                >
                  <span>{study.numeral}</span>
                  <span>{study.title}</span>
                </button>
              ))}
            </div>

            <Card className="pigment-box">
              <div className="pigment-head">
                <span className="t-label">矿物颜料层叠配方</span>
                <span className="t-caption">{current.lightDir}</span>
              </div>
              <div className="pigment-list">
                {current.layers.map((layer) => (
                  <div key={layer.name} className="pigment-row">
                    <div className="pigment-info">
                      <span className={`pigment-dot is-${layer.swatch}`} aria-hidden="true" />
                      <div>
                        <p className="t-caption pigment-name">{layer.name}</p>
                        <p className="t-caption pigment-origin">{layer.origin}</p>
                      </div>
                      <span className="t-label">{layer.ratio}%</span>
                    </div>
                    <Progress value={layer.ratio} tone={layer.swatch === 'ultramarine' ? 'accent' : 'primary'} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        <section className="section wrap" id="craft">
          <header className="sec-head">
            <div>
              <p className="eyebrow">TECHNIQUE // FOUR LAYERS</p>
              <h2>古典暗调油画的四个物理层</h2>
            </div>
            <p className="t-caption sec-desc">从亚麻底料到最终达玛上光，暗调并非涂黑，而是光线穿过透明油彩的层次反射。</p>
          </header>

          <div className="craft-grid">
            {CRAFT_STAGES.map((stage) => (
              <Card key={stage.step} className="craft-card">
                <span className="eyebrow">{stage.step}</span>
                <h3>{stage.name}</h3>
                <p className="t-caption craft-detail">{stage.detail}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="section wrap" id="ledger">
          <header className="sec-head">
            <div>
              <p className="eyebrow">CONSERVATION // ARCHIVE</p>
              <h2>馆藏修复与颜料保存台账</h2>
            </div>
            <div className="ledger-chips">
              <Chip variant="selected">恒温 19°C</Chip>
              <Chip variant="highlight">天然矿石研磨</Chip>
            </div>
          </header>

          <Card className="ledger-card">
            <div className="table-scroll">
              <Table head={['馆藏编号', '画布基底', '核心罩染与厚涂', '物理状况', '当前展位']} body={RESTORATION_LEDGER} />
            </div>
          </Card>
        </section>

        <section className="section wrap" id="visit">
          <div className="visit-grid">
            <div className="visit-copy">
              <p className="eyebrow">APPOINTMENT // PRIVATE VIEWING</p>
              <h2>预约夜间低照度画室导览</h2>
              <p className="t-lede visit-lede">
                每晚仅开放两场 12 人小团导览，室内照度维持在 50 勒克斯以下，还原古典油画在烛光与侧逆光中的真实呼吸。
              </p>
              <Alert tone="info">修复研习席位含松节油调色盘、熟褐底布样本与天然青金石干粉观摩。</Alert>
            </div>

            <Card className="visit-card">
              <form className="visit-form" onSubmit={handleSubmit} noValidate>
                <Field
                  label="预约人姓名"
                  placeholder="输入中文或英文姓名"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  error={formError && !guestName.trim() ? formError : undefined}
                />

                <div className="session-radios">
                  <Check
                    type="radio"
                    name="session"
                    checked={sessionType === 'night'}
                    onChange={() => setSessionType('night')}
                  >
                    19:30 夜间暗室专场导览
                  </Check>
                  <Check
                    type="radio"
                    name="session"
                    checked={sessionType === 'atelier'}
                    onChange={() => setSessionType('atelier')}
                  >
                    14:00 罩染与修复工坊观摩
                  </Check>
                </div>

                <Check type="checkbox" checked={confirmedNote} onChange={(e) => setConfirmedNote(e.target.checked)}>
                  知悉暗室禁止使用闪光灯并保持静默观展
                </Check>

                {formError && guestName.trim() && <Alert tone="danger">{formError}</Alert>}

                <Button type="submit">签发观展铜牌</Button>

                {reserved && (
                  <Toast className="visit-toast">
                    已登记「{guestName}」· {sessionType === 'night' ? '19:30 夜间暗室专场' : '14:00 修复工坊观摩'}
                  </Toast>
                )}
              </form>
            </Card>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-left">
          <span className="t-label">ATELIER CHIAROSCURO</span>
          <span className="t-caption">古典暗调油画研究与保存画室 · 2026</span>
        </div>
        <div className="footer-right">
          <Chip>DAMMAR VARNISH</Chip>
          <Chip variant="selected">LINEN GROUND</Chip>
        </div>
      </footer>
    </article>
  )
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}
