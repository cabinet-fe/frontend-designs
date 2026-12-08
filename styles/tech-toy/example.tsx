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

interface ColorwaySpec {
  id: 'signal' | 'stealth' | 'volt'
  name: string
  code: string
  finish: string
  stockLeft: number
  totalStock: number
  fabricSpec: string
  hardwareSpec: string
}

const COLORWAYS: ColorwaySpec[] = [
  {
    id: 'signal',
    name: '信号绿 // SIGNAL',
    code: 'KL-09-SIG',
    finish: 'Cordura 500D 抗撕裂尼龙 + 阳极绿铝扣',
    stockLeft: 38,
    totalStock: 120,
    fabricSpec: '28,000 mm 防水压',
    hardwareSpec: 'Fidlock V-Buckle 磁吸快拆',
  },
  {
    id: 'stealth',
    name: '隐匿碳黑 // STEALTH',
    code: 'KL-09-BLK',
    finish: 'Dyneema 复合压胶层 + 哑光碳纤维壳',
    stockLeft: 14,
    totalStock: 80,
    fabricSpec: '32,000 mm 全压胶密封',
    hardwareSpec: 'CNC 7075 钛黑插扣',
  },
  {
    id: 'volt',
    name: '伏特黄绿 // VOLT',
    code: 'KL-09-VLT',
    finish: 'X-Pac VX21 菱形格层压布 + 高反光织带',
    stockLeft: 64,
    totalStock: 150,
    fabricSpec: '22,000 mm 轻量防泼水',
    hardwareSpec: '高可视夜光丝印编织带',
  },
]

interface GearDrop {
  sku: string
  title: string
  category: string
  price: string
  spec: string
  sizes: string[]
  featured?: boolean
}

const DROPS: GearDrop[] = [
  {
    sku: 'DROP-09 // 01',
    title: 'M-01 机能胸挂便携合成器包',
    category: 'CARRY SYSTEM',
    price: '¥1,480',
    spec: '三点式快拆织带 · 内置 EVA 抗震仪舱 · YKK AquaGuard 拉链',
    sizes: ['OS', 'PRO-XL'],
    featured: true,
  },
  {
    sku: 'DROP-09 // 02',
    title: 'SHELL-04 三层压胶城市突击冲锋壳',
    category: 'OUTERWEAR',
    price: '¥2,890',
    spec: '腋下双开散热拉链 · 内置背负肩带 · 全接缝压胶封条',
    sizes: ['M', 'L', 'XL'],
  },
  {
    sku: 'DROP-09 // 03',
    title: 'UNIT-07 铝壳口袋音频采样器',
    category: 'HARDWARE',
    price: '¥2,150',
    spec: '6061 阳极黑铝外壳 · 16 阶机械微动按键 · 18h 续航',
    sizes: ['64GB', '128GB'],
  },
  {
    sku: 'DROP-09 // 04',
    title: 'STRAP-02 磁吸快拆织带机能腰带',
    category: 'ACCESSORY',
    price: '¥560',
    spec: '38mm 高密度尼龙织带 · 单手盲操磁吸锁扣',
    sizes: ['S/M', 'L/XL'],
  },
]

const LAB_METRICS_NORMAL = [
  ['X-Pac VX21 层压层', '210D 防撕裂尼龙', '22,000 mm', '通过 40,000 次', 'IN-STOCK'],
  ['Cordura 500D 军规底布', '高韧聚酰胺纤维', '28,000 mm', '通过 85,000 次', 'IN-STOCK'],
  ['Dyneema 复合装甲层', 'UHMWPE 聚乙烯膜', '32,000 mm', '通过 120,000 次', 'LIMITED'],
  ['Fidlock V-Buckle 锁扣', '玻璃纤维增强 PA66', '抗拉 95 kg', '盐雾 500h 无锈', 'VERIFIED'],
]

const LAB_METRICS_EXTREME = [
  ['X-Pac VX21 (-20°C 冷折)', '零下弯折 10,000 次', '无脱层裂纹', '保留率 96%', 'PASS'],
  ['Cordura 500D (强磨损)', '粗砾岩石摩擦测试', '抗撕裂 180 N', '保留率 99%', 'PASS'],
  ['Dyneema (暴雨浸水)', '100 mm/h 连续淋雨 6h', '零渗水压痕', '干重增重 <1%', 'PASS'],
  ['Fidlock (泥沙负载)', '细沙浸润后盲操扣合', '锁止力 88 kg', '自清沙槽正常', 'PASS'],
]

const NAV_LINKS = [
  { href: '#rig', label: '涂装检视' },
  { href: '#drops', label: '限量发售' },
  { href: '#lab', label: '面料矩阵' },
  { href: '#raffle', label: '抽签登记' },
]

export default function Example() {
  const [colorwayIndex, setColorwayIndex] = useState(0)
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'DROP-09 // 01': 'OS',
    'DROP-09 // 02': 'L',
    'DROP-09 // 03': '128GB',
    'DROP-09 // 04': 'L/XL',
  })
  const [bag, setBag] = useState<string[]>(['DROP-09 // 01'])
  const [extremeLab, setExtremeLab] = useState(false)
  const [codename, setCodename] = useState('')
  const [channel, setChannel] = useState<'app' | 'pickup'>('app')
  const [agreeTerms, setAgreeTerms] = useState(true)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const activeColor = COLORWAYS[colorwayIndex]
  const stockRatio = Math.round((activeColor.stockLeft / activeColor.totalStock) * 100)

  const toggleBag = (sku: string) => {
    setBag((prev) => (prev.includes(sku) ? prev.filter((item) => item !== sku) : [...prev, sku]))
  }

  const handleRaffleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!codename.trim()) {
      setError('请输入你的通行代号或会员 ID（例如 KL-8842）')
      setSubmitted(false)
      return
    }
    if (!agreeTerms) {
      setError('需勾选确认每人每批号限购一件规则')
      setSubmitted(false)
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <article data-surface data-style="tech-toy">
      <div className="spec-tape" aria-hidden="true">
        <div className="wrap spec-tape-inner">
          <span>KINETIC LAB // DIVISION 09</span>
          <span>RIPSTOP ARCHIVE · BATCH 2026-W49</span>
          <span>SIGNAL GREEN EDITION</span>
        </div>
      </div>

      <header className="nav-wrap">
        <nav className="nav wrap" aria-label="主导航">
          <a className="brand" href="#rig">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-title">黑匣机能局</span>
            <span className="brand-code">KL-09</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <Button href="#raffle" small className="nav-cta">
              清单 ({bag.length})
            </Button>
            <Menu className="menu" label="菜单" icon={<ChevronIcon />}>
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} className="menu-link" href={href}>
                  {label}
                </a>
              ))}
              <Button href="#raffle" small className="menu-cta">
                清单 ({bag.length})
              </Button>
            </Menu>
            <FullscreenExit />
          </div>
        </nav>
      </header>

      <main>
        <section className="hero wrap" id="rig">
          <div className="hero-copy">
            <div className="hero-tags">
              <Chip variant="selected">DROP 09 · NIGHT OPS</Chip>
              <Chip variant="highlight">水压 28,000 MM</Chip>
            </div>
            <h1>
              黑夜机能
              <br />
              硬体武装
            </h1>
            <p className="t-lede hero-lede">
              把防撕裂军规面料、磁吸快拆织带与便携音频硬体装进同一套暗黑系统。没有多余花哨装饰，只有经得起街头与山野撕扯的实体参数。
            </p>
            <div className="hero-actions">
              <Button href="#drops">检视本季单品</Button>
              <Button variant="secondary" href="#raffle">
                提交限量抽签
              </Button>
            </div>
            <dl className="hero-kpis">
              <div>
                <dt>批号编码</dt>
                <dd>{activeColor.code}</dd>
              </div>
              <div>
                <dt>锁扣规格</dt>
                <dd>{activeColor.hardwareSpec}</dd>
              </div>
              <div>
                <dt>余量状态</dt>
                <dd>
                  {activeColor.stockLeft} / {activeColor.totalStock} PCS
                </dd>
              </div>
            </dl>
          </div>

          <div className="rig-stage" data-finish={activeColor.id}>
            <div className="rig-head">
              <span className="t-label">HARDWARE RIG // 交互式涂装检视</span>
              <span className="rig-live">
                <i aria-hidden="true" />
                LIVE SPEC
              </span>
            </div>

            <div className="rig-body">
              <div className="rig-straps" aria-hidden="true">
                <span className="strap-buckle">FIDLOCK // 95KG</span>
              </div>
              <div className="rig-chassis">
                <div className="chassis-top">
                  <span className="chassis-serial">{activeColor.code}</span>
                  <span className="chassis-leds" aria-hidden="true">
                    <i className="is-on" />
                    <i className="is-on" />
                    <i />
                  </span>
                </div>
                <div className="chassis-screen">
                  <div className="waveform" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="screen-readout">
                    <span>{activeColor.fabricSpec}</span>
                    <span>BATCH 09</span>
                  </div>
                </div>
                <div className="chassis-pad">
                  <span>SYNC</span>
                  <span>ARM</span>
                  <span>MOD-A</span>
                  <span>MOD-B</span>
                </div>
              </div>
              <div className="wash-label">
                <div className="barcode" aria-hidden="true" />
                <span>{activeColor.finish}</span>
              </div>
            </div>

            <div className="rig-controls">
              <div className="finish-tabs" role="group" aria-label="切换机能涂装">
                {COLORWAYS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={idx === colorwayIndex ? 'finish-btn is-active' : 'finish-btn'}
                    onClick={() => setColorwayIndex(idx)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="rig-stock">
                <div className="rig-stock-head">
                  <span className="t-caption">当前配额余量</span>
                  <span className="t-label">{stockRatio}%</span>
                </div>
                <Progress value={stockRatio} />
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="drops">
          <header className="sec-head">
            <div>
              <p className="eyebrow">CATALOG // DROP 09</p>
              <h2>本季机能单品矩阵</h2>
            </div>
            <p className="t-caption sec-desc">选择规格尺码并锁入你的抽签清单，每个批号均附带独立镭射洗水标。</p>
          </header>

          <div className="bento-grid">
            {DROPS.map((drop) => {
              const inBag = bag.includes(drop.sku)
              const activeSize = selectedSizes[drop.sku]
              return (
                <Card key={drop.sku} className={drop.featured ? 'drop-card is-featured' : 'drop-card'}>
                  <div className="drop-meta">
                    <span className="t-label">{drop.sku}</span>
                    <Chip variant={inBag ? 'selected' : 'default'}>{drop.category}</Chip>
                  </div>
                  <div className="drop-title-row">
                    <h3>{drop.title}</h3>
                    <span className="drop-price">{drop.price}</span>
                  </div>
                  <p className="t-caption drop-spec">{drop.spec}</p>
                  <div className="drop-footer">
                    <div className="size-row" role="group" aria-label={`${drop.title} 规格`}>
                      {drop.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          className={activeSize === size ? 'size-btn is-active' : 'size-btn'}
                          onClick={() => setSelectedSizes((prev) => ({ ...prev, [drop.sku]: size }))}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    <Button small variant={inBag ? 'tonal' : 'primary'} onClick={() => toggleBag(drop.sku)}>
                      {inBag ? '已锁入清单' : '加入清单'}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        </section>

        <section className="section wrap" id="lab">
          <header className="sec-head">
            <div>
              <p className="eyebrow">MATERIAL LAB // TELEMETRY</p>
              <h2>面料与五金实验室参数</h2>
            </div>
            <label className="lab-toggle">
              <Switch checked={extremeLab} onChange={(e) => setExtremeLab(e.target.checked)} aria-label="切换极端工况数据" />
              <span className="t-label">{extremeLab ? '极端恶劣工况测试中' : '标准出厂耐候指标'}</span>
            </label>
          </header>

          <Card className="lab-card">
            <div className="table-scroll">
              <Table
                head={
                  extremeLab
                    ? ['测试样本', '模拟极限环境', '破坏阈值', '性能留存', '评级']
                    : ['材质名称', '纤维结构', '静水压 / 承重', '耐磨循环', '状态']
                }
                body={extremeLab ? LAB_METRICS_EXTREME : LAB_METRICS_NORMAL}
              />
            </div>
          </Card>
        </section>

        <section className="section wrap" id="raffle">
          <div className="raffle-grid">
            <div className="raffle-info">
              <p className="eyebrow">REGISTRATION // ACCESS</p>
              <h2>锁定 DROP 09 抽签席位</h2>
              <p className="t-lede raffle-lede">
                已选择 {bag.length} 件单品进入待抽签队列。系统将在 12 月 14 日 20:00 同步发放中签序列码。
              </p>
              <div className="bag-pills">
                {bag.length === 0 ? (
                  <Chip>清单暂空 · 请先从上方单品加入</Chip>
                ) : (
                  bag.map((sku) => (
                    <Chip key={sku} variant="highlight">
                      {sku} · {selectedSizes[sku]}
                    </Chip>
                  ))
                )}
              </div>
              <Alert tone="info">所有单品均带独立序列铜牌，中签后 24 小时内未核销将顺延至候补队列。</Alert>
            </div>

            <Card className="raffle-card">
              <form className="raffle-form" onSubmit={handleRaffleSubmit} noValidate>
                <Field
                  label="通行代号 / 会员 ID"
                  placeholder="例如：KL-8842 或个人代号"
                  value={codename}
                  onChange={(e) => setCodename(e.target.value)}
                  error={error && !codename.trim() ? error : undefined}
                  helper="仅用于生成防重复抽签凭证"
                />

                <div className="channel-row">
                  <Check
                    type="radio"
                    name="channel"
                    checked={channel === 'app'}
                    onChange={() => setChannel('app')}
                  >
                    线上密匙核销直邮
                  </Check>
                  <Check
                    type="radio"
                    name="channel"
                    checked={channel === 'pickup'}
                    onChange={() => setChannel('pickup')}
                  >
                    上海巨鹿路黑匣自提
                  </Check>
                </div>

                <Check type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)}>
                  确认每人每批号限申购一件，禁止脚本批量刷单
                </Check>

                {error && codename.trim() && <Alert tone="danger">{error}</Alert>}

                <Button type="submit">生成抽签凭证 ({bag.length})</Button>

                {submitted && (
                  <Toast className="raffle-toast">
                    凭证已签发：{codename.toUpperCase()} · 通道 {channel === 'app' ? '线上核销' : '线下自提'} · 已锁定 {bag.length} 件装备
                  </Toast>
                )}
              </form>
            </Card>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-left">
          <span className="t-label">KINETIC LAB // DIVISION 09</span>
          <span className="t-caption">暗夜防撕裂机能装备与便携硬体实验所 · 2026</span>
        </div>
        <div className="footer-tags">
          <Chip>CORDURA 500D</Chip>
          <Chip variant="selected">SIGNAL GREEN</Chip>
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
