import { useEffect, useState } from 'react'
import './example.css'
import { Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast, FullscreenExit } from '../../src/ui'

type JadeId = 'mutton' | 'spinach' | 'caramel' | 'ink'

interface JadeSpecimen {
  id: JadeId
  name: string
  latin: string
  origin: string
  oiliness: number
  translucency: number
  density: string
  hardness: string
  inscription: string
  note: string
}

const SPECIMENS: JadeSpecimen[] = [
  {
    id: 'mutton',
    name: '羊脂白玉',
    latin: 'Nephrite · White Mutton-Fat',
    origin: '和田玉龙喀什河 · 原生籽料',
    oiliness: 94,
    translucency: 78,
    density: '2.95 g/cm³',
    hardness: '6.3',
    inscription: '白而不僵，似凝脂初化，光入三分而温。',
    note: '透闪石含量逾九成九，纤维交织极细，背光可见均匀云絮。',
  },
  {
    id: 'spinach',
    name: '碧玉老青',
    latin: 'Nephrite · Old Spinach Green',
    origin: '天山北麓玛纳斯 · 老坑山流水',
    oiliness: 86,
    translucency: 62,
    density: '3.01 g/cm³',
    hardness: '6.5',
    inscription: '压着灰度的深碧，阴天如苔，晴日似松烟。',
    note: '含微量铬与二价铁，色沉而不艳，强光下边缘泛出一线青绿。',
  },
  {
    id: 'caramel',
    name: '糖色沁玉',
    latin: 'Nephrite · Caramel Cortex',
    origin: '昆仑北坡且末 · 红糖沁山料',
    oiliness: 88,
    translucency: 68,
    density: '2.97 g/cm³',
    hardness: '6.2',
    inscription: '铁质顺着微隙慢慢沁入，像秋后化开的老红糖。',
    note: '外缘糖皮向内渐淡为青白玉肉，暖褐与青意在同一块料里并行。',
  },
  {
    id: 'ink',
    name: '青花墨玉',
    latin: 'Nephrite · Ink & Mist',
    origin: '喀拉喀什河 · 聚墨籽料',
    oiliness: 91,
    translucency: 48,
    density: '2.92 g/cm³',
    hardness: '6.1',
    inscription: '墨色不是漆，是石墨微粒散在青白里的烟波。',
    note: '强光贴边透看可见青底游墨，远观素净，近看方见层次。',
  },
]

const NAV_LINKS = [
  { href: '#specimen', label: '透玉展台' },
  { href: '#craft', label: '四道工序' },
  { href: '#catalogue', label: '馆藏图谱' },
  { href: '#appointment', label: '看料预约' },
]

const CRAFT_STEPS = [
  {
    num: '01',
    id: 'select',
    title: '选料 · 辨棉听音',
    subtitle: 'Raw Selection & Transillumination',
    copy: '原石先在案上静置过季，待表面水汽散尽，再以弱光贴皮打照。不追一眼白亮，专看内部纤维是否交织成毡、棉点是否散而不聚。',
    metric: '静置观皮 90 日 · 弱光侧照辨絮',
    plateType: 'light' as const,
  },
  {
    num: '02',
    id: 'cut',
    title: '开料 · 随形规制',
    subtitle: 'Proportioning Along the Grain',
    copy: '下刀前先顺着糖皮与暗绺走向落墨。大料取璧，方正取牌，余下边角留作手串珠胚；料有脾气，工匠的线锯只顺着它走。',
    metric: '好肉比例 1 : 3 · 顺绺避裂取正',
    plateType: 'grid' as const,
  },
  {
    num: '03',
    id: 'polish',
    title: '慢磨 · 退去镜面',
    subtitle: 'Matte Satin & Hide Buffing',
    copy: '从八百目油石一路细到三千目水砂，最后以生牛皮蘸细粉慢擦。我们故意退掉高抛光的玻璃贼光，让玉面留下柔哑的油脂感。',
    metric: '十二道渐细水砂 · 生皮手擦收尾',
    plateType: 'grit' as const,
  },
  {
    num: '04',
    id: 'nurture',
    title: '盘养 · 手泽回光',
    subtitle: 'Patina & Warmth Returned',
    copy: '新出工坊的玉尚有几分生涩，需借净手微温与布袋长久摩挲。数月之后，原先压住的光会自己从玉肉深处缓缓返上来。',
    metric: '净手温盘 · 布囊静养',
    plateType: 'patina' as const,
  },
]

const JADE_TABLE = {
  head: ['玉料名录', '主产矿脉', '光学特征', '适制器型'],
  body: [
    ['羊脂白玉', '玉龙喀什河', '极低散射，通体微透似凝脂', '素面平安扣、手镯、礼璧'],
    ['碧玉老青', '玛纳斯老坑', '色沉含蓄，迎光边缘呈青翠', '文房镇纸、扳指、素牌'],
    ['糖色沁玉', '且末深山脉', '糖皮与青白肉自然过渡', '巧色把件、茶则、随形佩'],
    ['青花墨玉', '喀拉喀什河', '石墨微粒悬浮，浓淡如烟波', '印章、香插、山水素牌'],
  ],
}

const CELADON_TABLE = {
  head: ['宋瓷釉色', '窑口参考', '釉质光感', '伴生玉料搭配'],
  body: [
    ['粉青釉', '南宋郊坛下官窑', '乳浊厚釉，酥光内蕴不刺眼', '配羊脂白玉，相映生暖'],
    ['梅子青', '龙泉大窑巅峰期', '半透青碧，釉层如青玉叠翠', '配碧玉老青，沉稳成对'],
    ['米黄开片', '哥窑金丝铁线', '釉面细碎开片，茶汤养出金丝', '配糖色沁玉，暖意同调'],
    ['天青微蓝', '北宋汝窑清凉寺', '玛瑙入釉，雨过天晴薄雾感', '配青花墨玉，一青一墨'],
  ],
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BrandMark() {
  return (
    <a className="brand" href="#specimen" aria-label="璞 · 宋瓷与和田玉器物馆，回到展台">
      <span className="brand-seal" aria-hidden="true">
        璞
      </span>
      <span className="brand-text">
        <span className="brand-title">宋瓷与和田玉器物馆</span>
        <span className="brand-latin" lang="en">
          PU ARCHIVE · SUZHOU
        </span>
      </span>
    </a>
  )
}

function TopBar() {
  return (
    <header className="topbar-wrap">
      <nav className="topbar wrap" aria-label="馆藏导航">
        <BrandMark />
        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <Button href="#appointment" small className="nav-cta">
          预约看料
        </Button>
        <Menu className="nav-menu" label="目录" icon={<ChevronIcon />}>
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="menu-item" href={link.href}>
              {link.label}
            </a>
          ))}
          <Button href="#appointment" small className="menu-cta">
            预约看料
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

function OpticalSpecimenStage({ activeJade }: { activeJade: JadeSpecimen }) {
  return (
    <div className="specimen-stage" aria-live="polite">
      <div className="specimen-frame-gold">
        <div className="specimen-header">
          <span className="specimen-serial">藏馆第 04 案 · 透光实测</span>
          <span className="specimen-index" lang="en">
            RI 1.61 · {activeJade.density}
          </span>
        </div>

        {/* 纯 CSS 光学透玉标本：无任何 SVG，完全由多层渐变、遮罩、内透光晕与描金框线构筑 */}
        <div className="jade-optics-chamber">
          <div className="jade-specimen" data-jade={activeJade.id}>
            <div className="jade-backlight" aria-hidden="true" />
            <div className="jade-bi-disc" role="img" aria-label={`${activeJade.name}光学透玉标本`}>
              <div className="jade-bi-mist" />
              <div className="jade-bi-stain" />
              <div className="jade-bi-sheen" />
              <div className="jade-bi-gold-wire" />
              <div className="jade-bi-aperture" />
            </div>
          </div>
        </div>

        {/* 鉴赏铭牌：随选中玉料同步更新 */}
        <div className="specimen-plaque">
          <div className="plaque-head">
            <div>
              <h2 className="plaque-name">{activeJade.name}</h2>
              <p className="plaque-latin" lang="en">
                {activeJade.latin}
              </p>
            </div>
            <Chip variant="highlight">{activeJade.origin}</Chip>
          </div>

          <p className="plaque-inscription">“{activeJade.inscription}”</p>

          <div className="plaque-metrics">
            <div className="metric-item">
              <div className="metric-label">
                <span>表面油脂感</span>
                <span className="metric-value">{activeJade.oiliness}%</span>
              </div>
              <Progress value={activeJade.oiliness} tone="primary" />
            </div>
            <div className="metric-item">
              <div className="metric-label">
                <span>迎光内透度</span>
                <span className="metric-value">{activeJade.translucency}%</span>
              </div>
              <Progress value={activeJade.translucency} tone="accent" />
            </div>
          </div>

          <dl className="plaque-specs">
            <div>
              <dt>矿石比重</dt>
              <dd>{activeJade.density}</dd>
            </div>
            <div>
              <dt>莫氏硬度</dt>
              <dd>{activeJade.hardness}</dd>
            </div>
            <div>
              <dt>馆藏备忘</dt>
              <dd>{activeJade.note}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}

function HeroSection({
  activeId,
  onSelect,
}: {
  activeId: JadeId
  onSelect: (id: JadeId) => void
}) {
  const activeJade = SPECIMENS.find((item) => item.id === activeId) ?? SPECIMENS[0]

  return (
    <section className="hero wrap" id="specimen">
      <div className="hero-copy">
        <p className="eyebrow">
          平江路南段 · 宋瓷与和田玉常设展 · <i lang="en">Nephrite</i>
        </p>
        <h1>
          光被吃进去，
          <br />
          再温和地透出来。
        </h1>
        <p className="lede">
          新石浮亮而微凉，老玉却能敛光。点选下方四路藏品矿脉，借案前自然光细察玉肉里的云絮、沁缘与油脂回光。
        </p>

        <div className="specimen-selector" role="group" aria-label="切换玉料光学标本">
          {SPECIMENS.map((item) => {
            const isSelected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                className={`jade-switch-btn ${isSelected ? 'is-selected' : ''}`}
                aria-pressed={isSelected}
                onClick={() => onSelect(item.id)}
              >
                <span className={`jade-mineral-dot is-${item.id}`} aria-hidden="true" />
                <span className="jade-switch-label">{item.name}</span>
              </button>
            )
          })}
        </div>

        <div className="hero-actions">
          <Button href="#appointment">预约看这块料</Button>
          <span className="hero-quiet-note">每日天光最佳时分：上午十时至午后三时</span>
        </div>
      </div>

      <OpticalSpecimenStage activeJade={activeJade} />
    </section>
  )
}

function CraftPlate({ type }: { type: 'light' | 'grid' | 'grit' | 'patina' }) {
  return (
    <div className={`craft-plate is-${type}`} aria-hidden="true">
      <div className="craft-plate-inner">
        {type === 'light' && (
          <>
            <div className="plate-stone" />
            <div className="plate-beam" />
            <div className="plate-callout">侧光透照 · 云絮交织度 94%</div>
            <div className="plate-ruler">
              <span>0 mm</span>
              <span>15 mm</span>
              <span>30 mm</span>
            </div>
          </>
        )}
        {type === 'grid' && (
          <>
            <div className="plate-proportion-outer">
              <div className="plate-proportion-inner" />
            </div>
          </>
        )}
        {type === 'grit' && (
          <div className="plate-grit-bands">
            <span className="grit-band is-800">800# 油石</span>
            <span className="grit-band is-3000">3000# 水砂</span>
            <span className="grit-band is-hide">生牛皮细擦</span>
            <span className="grit-band is-oil">油脂回光</span>
          </div>
        )}
        {type === 'patina' && (
          <>
            <div className="plate-patina-halo" />
            <div className="plate-patina-core" />
          </>
        )}
      </div>
    </div>
  )
}

function CraftSection() {
  return (
    <section className="craft wrap" id="craft">
      <header className="section-head">
        <p className="eyebrow">制器四事 · 慢工长卷</p>
        <h2>一枚玉从原石到手泽</h2>
      </header>

      <div className="craft-scroll">
        {CRAFT_STEPS.map((step, index) => (
          <article key={step.id} className={`craft-row ${index % 2 === 1 ? 'is-reversed' : ''}`}>
            <div className="craft-text">
              <div className="craft-num-line">
                <span className="craft-num" lang="en">
                  {step.num}
                </span>
                <span className="craft-sub" lang="en">
                  {step.subtitle}
                </span>
              </div>
              <h3>{step.title}</h3>
              <p className="craft-copy">{step.copy}</p>
              <p className="craft-metric">{step.metric}</p>
            </div>
            <CraftPlate type={step.plateType} />
          </article>
        ))}
      </div>
    </section>
  )
}

function CatalogueSection() {
  const [tab, setTab] = useState(0)
  const currentTable = tab === 0 ? JADE_TABLE : CELADON_TABLE

  return (
    <section className="catalogue wrap" id="catalogue">
      <div className="catalogue-head">
        <div className="section-head">
          <p className="eyebrow">
            馆藏图谱 · <i lang="en">Material Index</i>
          </p>
          <h2>玉与宋瓷，同出一脉青白</h2>
        </div>
        <Tabs items={['和田玉四路标本', '宋瓷伴生釉色']} value={tab} onChange={setTab} />
      </div>

      <Card className="catalogue-card">
        <Table head={currentTable.head} body={currentTable.body} />
      </Card>
    </section>
  )
}

function AppointmentSection({ selectedJade }: { selectedJade: JadeSpecimen }) {
  const [visitorName, setVisitorName] = useState('')
  const [needDarkroom, setNeedDarkroom] = useState(true)
  const [nameError, setNameError] = useState('')
  const [receiptCode, setReceiptCode] = useState<string | null>(null)

  useEffect(() => {
    if (!receiptCode) return
    const timer = window.setTimeout(() => setReceiptCode(null), 5200)
    return () => window.clearTimeout(timer)
  }, [receiptCode])

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = visitorName.trim()
    if (!trimmed) {
      setNameError('请留个称呼，好在案前为您备茶。')
      return
    }
    setNameError('')
    const suffix = selectedJade.id === 'mutton' ? '01' : selectedJade.id === 'spinach' ? '02' : selectedJade.id === 'caramel' ? '03' : '04'
    setReceiptCode(`WJ-${suffix}-${trimmed.slice(0, 2)}`)
  }

  return (
    <section className="appointment wrap" id="appointment">
      <div className="appointment-copy">
        <p className="eyebrow">平江路看料 · 一日三席</p>
        <h2>不赶时间，带眼力来就好。</h2>
        <p className="lede">
          馆里不设陈列柜隔着玻璃看。预约落定后，掌眼师傅会把对应的标样与对照宋瓷瓷片一并请出锦盒，放在自然窗光下任您拿在手里细盘。
        </p>
        <p className="appointment-ritual">进门先净手，再对天光看结构；不催决定，也不留推销电话。</p>
      </div>

      <Card hover className="appointment-card">
        <form className="appointment-form" onSubmit={handleSubmit} noValidate>
          <div className="form-selected-banner">
            <span className="banner-label">当前预留标样</span>
            <Chip variant="selected">
              <span className={`jade-mineral-dot is-${selectedJade.id}`} aria-hidden="true" />
              {selectedJade.name}
            </Chip>
          </div>

          <Field
            label="您的称呼"
            placeholder="例如：林先生 / 沈女士"
            value={visitorName}
            error={nameError}
            helper={!nameError ? '仅作当日茶席登记，不对外发送消息' : undefined}
            onChange={(event) => {
              setVisitorName(event.target.value)
              if (nameError) setNameError('')
            }}
          />

          <Check
            type="checkbox"
            checked={needDarkroom}
            onChange={(event) => setNeedDarkroom(event.target.checked)}
          >
            <span className="check-text">请同时准备弱光手电，查看玉肉内部交织棉絮</span>
          </Check>

          <div className="form-actions">
            <Button type="submit">登记看料席位</Button>
          </div>

          {receiptCode && (
            <Toast className="appointment-toast">
              <span>
                已为「{visitorName.trim()}」留出{selectedJade.name}席位（回执 {receiptCode}），周六窗光静候。
              </span>
            </Toast>
          )}
        </form>
      </Card>
    </section>
  )
}

function ClosingColophon() {
  return (
    <section className="closing wrap">
      <div className="closing-slab">
        <div className="closing-arc" aria-hidden="true" />
        <p className="closing-eyebrow" lang="en">
          ARCHIVAL EDITION · SUZHOU
        </p>
        <h2>好料不多，玉等得起人。</h2>
        <p>周三至周日十时开馆 · 姑苏区平江路南端竹堂巷四号 · 逢雨天闭灯改借天光</p>
        <Button variant="secondary" href="#specimen">
          回到透玉展台
        </Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <BrandMark />
        <p className="footer-note">一块握久了的玉，光被吃进去，再温和地透出来。</p>
      </div>
      <ul className="footer-links">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      <p className="colophon">© 2026 璞 · 宋瓷与和田玉器物馆</p>
    </footer>
  )
}

export default function Example() {
  const [activeId, setActiveId] = useState<JadeId>('mutton')
  const activeJade = SPECIMENS.find((item) => item.id === activeId) ?? SPECIMENS[0]

  return (
    <article data-surface data-style="warm-jade">
      <TopBar />
      <main>
        <HeroSection activeId={activeId} onSelect={setActiveId} />
        <CraftSection />
        <CatalogueSection />
        <AppointmentSection selectedJade={activeJade} />
        <ClosingColophon />
      </main>
      <Footer />
    </article>
  )
}
