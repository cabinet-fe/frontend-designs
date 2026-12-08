import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Toast, FullscreenExit } from '../../src/ui'

type FlavorKey = 'raspberry' | 'oat' | 'matcha' | 'custard'

interface FlavorSpec {
  id: FlavorKey
  name: string
  en: string
  short: string
  price: number
  toneClass: string
  tag: string
  temp: string
  aerated: number
  elasticity: number
  sweetness: number
  notes: string
  layers: [string, string, string]
  description: string
}

const FLAVORS: Record<FlavorKey, FlavorSpec> = {
  raspberry: {
    id: 'raspberry',
    name: '覆盆子玫瑰丝绒慕斯',
    en: 'Raspberry Rose Velvet',
    short: '覆盆子玫瑰',
    price: 52,
    toneClass: 'is-raspberry',
    tag: '招牌微酸',
    temp: '6°C 冷藏',
    aerated: 86,
    elasticity: 82,
    sweetness: 38,
    notes: '前调红覆盆子果泥 / 中段大马士革玫瑰 / 尾韵生牛乳',
    layers: ['柔雾玫瑰白巧淋面', '低温打发覆盆子慕斯', '海绵杏仁碎底'],
    description: '入口像融化的云朵泡沫，轻酸果香迅速收口，不留甜腻。',
  },
  oat: {
    id: 'oat',
    name: '焦糖烘烤燕麦布蕾',
    en: 'Roasted Oat Caramel',
    short: '焦糖燕麦',
    price: 48,
    toneClass: 'is-oat',
    tag: '温润谷香',
    temp: '8°C 回温',
    aerated: 72,
    elasticity: 68,
    sweetness: 46,
    notes: '前调烘焙燕麦奶 / 中段琥珀焦糖 / 尾韵马达加斯加香草',
    layers: ['炙烤焦糖薄脆釉', '燕麦奶卡仕达慕斯', '全麦酥饼底'],
    description: '保留燕麦慢熬后的谷物暖香，质感介于布蕾与打发奶油之间。',
  },
  matcha: {
    id: 'matcha',
    name: '宇治初摘抹茶生巧',
    en: 'Uji Matcha Nama',
    short: '宇治抹茶',
    price: 44,
    toneClass: 'is-matcha',
    tag: '清冽微苦',
    temp: '6°C 冷藏',
    aerated: 64,
    elasticity: 58,
    sweetness: 28,
    notes: '前调碾茶海苔香 / 中段淡奶油甘醇 / 尾韵微苦回甘',
    layers: ['京都宇治初摘茶粉', '低糖抹茶白巧奶冻', '黑可可脆底'],
    description: '高浓度茶汤与生牛乳低温乳化，质地绵实柔和、余韵清澈。',
  },
  custard: {
    id: 'custard',
    name: '海盐香草卡仕达',
    en: 'Sea Salt Vanilla Custard',
    short: '海盐香草',
    price: 50,
    toneClass: 'is-custard',
    tag: '季节限定',
    temp: '6°C 冷藏',
    aerated: 78,
    elasticity: 75,
    sweetness: 42,
    notes: '前调布列塔尼海盐 / 中段鲜奶蛋黄 / 尾韵微咸轻甜',
    layers: ['香草籽柔雾奶油', '海盐卡仕达流心', '法式黄油酥底'],
    description: '一抹海盐提起鲜奶与蛋黄的圆润甜度，适合搭配手冲浅烘咖啡。',
  },
}

const STAGE_KEYS: FlavorKey[] = ['raspberry', 'oat', 'matcha']
const DAILY_BENTO_KEYS: FlavorKey[] = ['raspberry', 'oat', 'matcha']
const BOX_FLAVOR_KEYS: FlavorKey[] = ['raspberry', 'oat', 'matcha', 'custard']

const LINKS = [
  { href: '#studio', label: '风味雕塑台' },
  { href: '#daily', label: '今日出炉' },
  { href: '#giftbox', label: '四格礼盒' },
]

export default function Example() {
  const [activeStageFlavor, setActiveStageFlavor] = useState<FlavorKey>('raspberry')
  const [boxCapacity, setBoxCapacity] = useState<2 | 4>(4)
  const [boxSlots, setBoxSlots] = useState<FlavorKey[]>(['raspberry', 'oat'])
  const [withRibbon, setWithRibbon] = useState(true)
  const [withChilledBag, setWithChilledBag] = useState(false)
  const [cardNote, setCardNote] = useState('愿今日有一口微甜的松弛')
  const [submittedNote, setSubmittedNote] = useState<string | null>(null)

  const visibleSlots = boxSlots.slice(0, boxCapacity)

  const addFlavorToBox = (flavor: FlavorKey) => {
    setSubmittedNote(null)
    setBoxSlots((prev) => {
      const trimmed = prev.slice(0, boxCapacity)
      if (trimmed.length >= boxCapacity) {
        return [...trimmed.slice(1), flavor]
      }
      return [...trimmed, flavor]
    })
  }

  const removeSlotAt = (index: number) => {
    setSubmittedNote(null)
    setBoxSlots((prev) => prev.filter((_, i) => i !== index))
  }

  const removeLastOfFlavor = (flavor: FlavorKey) => {
    setSubmittedNote(null)
    setBoxSlots((prev) => {
      const trimmed = prev.slice(0, boxCapacity)
      const idx = trimmed.lastIndexOf(flavor)
      if (idx === -1) return trimmed
      return trimmed.filter((_, i) => i !== idx)
    })
  }

  const handleCapacityChange = (cap: 2 | 4) => {
    setSubmittedNote(null)
    setBoxCapacity(cap)
    setBoxSlots((prev) => prev.slice(0, cap))
  }

  const countInBox = (flavor: FlavorKey) => visibleSlots.filter((item) => item === flavor).length

  const boxSubtotal = visibleSlots.reduce((sum, key) => sum + FLAVORS[key].price, 0)
  const chilledFee = withChilledBag ? 6 : 0
  const totalPrice = boxSubtotal + chilledFee

  return (
    <article data-surface data-style="milky-soft">
      <SiteNav boxCount={visibleSlots.length} boxCapacity={boxCapacity} />
      <main>
        <Hero
          activeFlavor={activeStageFlavor}
          onSelectFlavor={setActiveStageFlavor}
          onAddToBox={addFlavorToBox}
        />
        <DailyBento
          countInBox={countInBox}
          onAddToBox={addFlavorToBox}
        />
        <GiftBoxBuilder
          capacity={boxCapacity}
          slots={visibleSlots}
          withRibbon={withRibbon}
          withChilledBag={withChilledBag}
          cardNote={cardNote}
          totalPrice={totalPrice}
          submittedNote={submittedNote}
          countInBox={countInBox}
          onChangeCapacity={handleCapacityChange}
          onAddFlavor={addFlavorToBox}
          onRemoveFlavor={removeLastOfFlavor}
          onRemoveSlotAt={removeSlotAt}
          onToggleRibbon={setWithRibbon}
          onToggleChilledBag={setWithChilledBag}
          onChangeNote={setCardNote}
          onSubmit={() => {
            if (visibleSlots.length === 0) {
              setSubmittedNote('请先从右侧挑选至少一枚甜点装入陶瓷托盘。')
              return
            }
            const names = visibleSlots.map((k) => FLAVORS[k].short).join('、')
            setSubmittedNote(`已登记今日 14:00 批次手作礼盒（${names}），合计 ¥${totalPrice}。`)
          }}
        />
        <StudioNote />
      </main>
      <Footer />
      <p className="colophon wrap">© 2026 云朵烘培所 · Nuage Patisserie Studio</p>
    </article>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SiteNav({ boxCount, boxCapacity }: { boxCount: number; boxCapacity: number }) {
  return (
    <header className="nav-wrap">
      <div className="wrap">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true" />
            <span>
              云朵烘培所
              <small className="brand-sub">NUAGE STUDIO</small>
            </span>
          </a>
          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <Button href="#giftbox" small className="nav-cta">
            礼盒 ({boxCount}/{boxCapacity})
          </Button>
          <Menu className="menu" label="菜单" icon={<Chevron />}>
            {LINKS.map(({ href, label }) => (
              <a key={href} className="menu-link" href={href}>
                {label}
              </a>
            ))}
            <Button href="#giftbox" small className="menu-cta">
              礼盒 ({boxCount}/{boxCapacity})
            </Button>
          </Menu>
          <FullscreenExit />
        </nav>
      </div>
    </header>
  )
}

function Hero({
  activeFlavor,
  onSelectFlavor,
  onAddToBox,
}: {
  activeFlavor: FlavorKey
  onSelectFlavor: (flavor: FlavorKey) => void
  onAddToBox: (flavor: FlavorKey) => void
}) {
  const current = FLAVORS[activeFlavor]

  return (
    <section className="hero wrap" id="studio">
      <div className="hero-copy">
        <p className="eyebrow">每日小批 · 6°C 低温打发慕斯</p>
        <h1>以柔雾陶瓷之形，盛装刚打发的轻盈。</h1>
        <p className="hero-lede t-lede">
          克制甜度、只用新鲜乳脂与慢熬果泥。在首尔与东京独立烘培坊的节奏里，把一口刚好融化的松弛端上桌面。
        </p>
        <div className="hero-actions">
          <Button href="#daily">浏览今日出炉</Button>
          <span className="batch-stamp t-caption">当日 14:00 出炉 · 手作限量 24 盒</span>
        </div>
      </div>

      <div className={`sculpture-stage ${current.toneClass}`}>
        <div className="stage-header">
          <div>
            <span className="eyebrow">风味雕塑交互台</span>
            <p className="stage-en t-caption">{current.en}</p>
          </div>
          <Chip variant="highlight">{current.temp}</Chip>
        </div>

        <div className="stage-tabs" role="tablist" aria-label="切换慕斯风味标本">
          {STAGE_KEYS.map((key) => {
            const spec = FLAVORS[key]
            const isActive = key === activeFlavor
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`flavor-pill ${spec.toneClass} ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectFlavor(key)}
              >
                <span className="flavor-bead" aria-hidden="true" />
                <span>{spec.short}</span>
              </button>
            )
          })}
        </div>

        <div className="sculpture-viewport" aria-label={`${current.name} 三维柔雾光影标本`}>
          <div className="sculpture-halo" aria-hidden="true" />
          <div className="sculpture-plinth" aria-hidden="true">
            <div className="plinth-rim" />
          </div>
          <div className="sculpture-mousse" aria-hidden="true">
            <div className="mousse-swirl" />
            <div className="mousse-glaze-sheen" />
            <div className="mousse-peak" />
          </div>
          <div className="sculpture-tag">
            <span className="t-label">{current.tag}</span>
          </div>
        </div>

        <div className="stage-telemetry">
          <div className="telemetry-row">
            <div className="telemetry-head">
              <span className="t-label">绵密气孔度</span>
              <span className="telemetry-num t-caption">{current.aerated}%</span>
            </div>
            <Progress value={current.aerated} tone="primary" />
          </div>
          <div className="telemetry-row">
            <div className="telemetry-head">
              <span className="t-label">轻盈回弹指数</span>
              <span className="telemetry-num t-caption">{current.elasticity}%</span>
            </div>
            <Progress value={current.elasticity} tone="accent" />
          </div>
          <div className="telemetry-row">
            <div className="telemetry-head">
              <span className="t-label">甜度平衡</span>
              <span className="telemetry-num t-caption">{current.sweetness}%</span>
            </div>
            <Progress value={current.sweetness} tone="neutral" />
          </div>
        </div>

        <div className="stage-footer">
          <div className="stage-notes">
            <span className="t-label">{current.name}</span>
            <p className="t-caption">{current.notes}</p>
          </div>
          <Button variant="tonal" small onClick={() => onAddToBox(activeFlavor)}>
            + 加入礼盒 ¥{current.price}
          </Button>
        </div>
      </div>
    </section>
  )
}

function DailyBento({
  countInBox,
  onAddToBox,
}: {
  countInBox: (flavor: FlavorKey) => number
  onAddToBox: (flavor: FlavorKey) => void
}) {
  return (
    <section className="bento wrap" id="daily">
      <div className="section-head">
        <p className="eyebrow">今日出炉 · BENTO SELECTION</p>
        <h2>三枚当日现做慕斯与生巧。</h2>
        <p className="section-lede t-lede">
          每一枚都在低温室静置定型六小时。切面色泽直接来自果泥、烘焙燕麦与初摘茶粉本身，不添加香精。
        </p>
      </div>

      <div className="bento-grid">
        {DAILY_BENTO_KEYS.map((key) => {
          const item = FLAVORS[key]
          const count = countInBox(key)
          return (
            <Card key={key} hover className={`bento-card ${item.toneClass}`}>
              <div className="specimen-frame" aria-hidden="true">
                <div className="specimen-plate">
                  <div className="specimen-orb">
                    <span className="specimen-core" />
                  </div>
                </div>
                <span className="specimen-temp t-label">{item.temp}</span>
              </div>

              <div className="bento-body">
                <div className="bento-meta">
                  <Chip variant={key === 'raspberry' ? 'selected' : 'default'}>{item.tag}</Chip>
                  <span className="bento-en t-caption">{item.en}</span>
                </div>
                <h3>{item.name}</h3>
                <p className="bento-desc t-caption">{item.description}</p>

                <ul className="layer-list">
                  {item.layers.map((layer, index) => (
                    <li key={layer} className="t-caption">
                      <span className={`layer-swatch is-l${index}`} aria-hidden="true" />
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>

                <div className="bento-soft">
                  <div className="telemetry-head">
                    <span className="t-label">绵密回弹</span>
                    <span className="telemetry-num t-caption">{item.elasticity}%</span>
                  </div>
                  <Progress value={item.elasticity} />
                </div>

                <div className="bento-buy">
                  <span className="bento-price">¥{item.price}</span>
                  <Button
                    small
                    variant={count > 0 ? 'tonal' : 'primary'}
                    onClick={() => onAddToBox(key)}
                  >
                    {count > 0 ? `再添一枚 (盒内 ${count})` : '装入礼盒'}
                  </Button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

function GiftBoxBuilder({
  capacity,
  slots,
  withRibbon,
  withChilledBag,
  cardNote,
  totalPrice,
  submittedNote,
  countInBox,
  onChangeCapacity,
  onAddFlavor,
  onRemoveFlavor,
  onRemoveSlotAt,
  onToggleRibbon,
  onToggleChilledBag,
  onChangeNote,
  onSubmit,
}: {
  capacity: 2 | 4
  slots: FlavorKey[]
  withRibbon: boolean
  withChilledBag: boolean
  cardNote: string
  totalPrice: number
  submittedNote: string | null
  countInBox: (flavor: FlavorKey) => number
  onChangeCapacity: (cap: 2 | 4) => void
  onAddFlavor: (flavor: FlavorKey) => void
  onRemoveFlavor: (flavor: FlavorKey) => void
  onRemoveSlotAt: (index: number) => void
  onToggleRibbon: (checked: boolean) => void
  onToggleChilledBag: (checked: boolean) => void
  onChangeNote: (val: string) => void
  onSubmit: () => void
}) {
  const fillPercent = Math.round((slots.length / capacity) * 100)

  return (
    <section className="giftbox wrap" id="giftbox">
      <div className="giftbox-tray-col">
        <div className="section-head">
          <p className="eyebrow">四格手作礼盒定制器</p>
          <h2>按心意拼一盒柔雾甜点。</h2>
          <p className="section-lede t-caption">
            点击托盘内已装入的圆胚可单独取出；礼盒采用可重复使用的哑光棉浆衬垫与抽屉盒身。
          </p>
        </div>

        <div className="ceramic-tray">
          <div className="tray-top">
            <span className="t-label">
              当前装填：{slots.length} / {capacity} 枚
            </span>
            <span className="t-caption">{fillPercent === 100 ? '已装满，可随时封盒' : '可继续选味'}</span>
          </div>
          <Progress value={fillPercent} />

          <div className={`tray-slots is-cap-${capacity}`}>
            {Array.from({ length: capacity }).map((_, index) => {
              const flavorKey = slots[index]
              if (!flavorKey) {
                return (
                  <div key={index} className="tray-slot is-empty">
                    <span className="slot-index t-caption">0{index + 1}</span>
                    <span className="t-caption">待装入</span>
                  </div>
                )
              }
              const spec = FLAVORS[flavorKey]
              return (
                <button
                  key={`${flavorKey}-${index}`}
                  type="button"
                  className={`tray-slot is-filled ${spec.toneClass}`}
                  onClick={() => onRemoveSlotAt(index)}
                  aria-label={`取出第 ${index + 1} 格：${spec.short}`}
                >
                  <span className="slot-medallion" aria-hidden="true" />
                  <span className="slot-name t-label">{spec.short}</span>
                  <span className="slot-remove t-caption">轻触移除</span>
                </button>
              )
            })}
          </div>

          {withRibbon && (
            <div className="card-preview">
              <span className="eyebrow">手写风味卡片预览</span>
              <p className="card-preview-text">{cardNote.trim() || '写下一句安静的问候'}</p>
            </div>
          )}
        </div>
      </div>

      <Card className="giftbox-form">
        <div className="form-block">
          <span className="t-label">盒型规格</span>
          <div className="capacity-group">
            <Check
              type="radio"
              name="box-capacity"
              checked={capacity === 4}
              onChange={() => onChangeCapacity(4)}
            >
              <span>四格手作礼盒</span>
            </Check>
            <Check
              type="radio"
              name="box-capacity"
              checked={capacity === 2}
              onChange={() => onChangeCapacity(2)}
            >
              <span>双枚品鉴小盒</span>
            </Check>
          </div>
        </div>

        <div className="form-block">
          <span className="t-label">挑选入盒风味</span>
          <div className="flavor-picker">
            {BOX_FLAVOR_KEYS.map((key) => {
              const spec = FLAVORS[key]
              const count = countInBox(key)
              return (
                <div key={key} className={`picker-row ${spec.toneClass}`}>
                  <span className="picker-swatch" aria-hidden="true" />
                  <div className="picker-info">
                    <span className="t-label">{spec.short}</span>
                    <span className="t-caption">¥{spec.price}</span>
                  </div>
                  <div className="picker-stepper">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => onRemoveFlavor(key)}
                      disabled={count === 0}
                      aria-label={`减少一枚${spec.short}`}
                    >
                      −
                    </button>
                    <span className="stepper-count t-label">{count}</span>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => onAddFlavor(key)}
                      aria-label={`增加一枚${spec.short}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="form-block switch-list">
          <div className="switch-row">
            <div>
              <span className="t-label">定制亚麻丝带与手写风味卡</span>
              <p className="t-caption">随盒附赠低温食用说明与棉纸留言卡</p>
            </div>
            <Switch
              checked={withRibbon}
              onChange={(e) => onToggleRibbon(e.target.checked)}
              aria-label="定制亚麻丝带与手写风味卡"
            />
          </div>

          <div className="switch-row">
            <div>
              <span className="t-label">加配长效冰袋保鲜礼袋 (+¥6)</span>
              <p className="t-caption">可维持盒内 8°C 以下约三小时</p>
            </div>
            <Switch
              checked={withChilledBag}
              onChange={(e) => onToggleChilledBag(e.target.checked)}
              aria-label="加配长效冰袋保鲜礼袋"
            />
          </div>
        </div>

        {withRibbon && (
          <Field
            label="卡片手写短句"
            value={cardNote}
            onChange={(e) => onChangeNote(e.target.value)}
            placeholder="例如：愿今日有一口微甜的松弛"
            helper="控制在 24 字以内，将由工作室主理人手写装袋"
          />
        )}

        <div className="form-summary">
          <div>
            <span className="t-caption">礼盒小计</span>
            <p className="summary-price">¥{totalPrice}</p>
          </div>
          <Button onClick={onSubmit}>
            {slots.length === 0 ? '请先选入甜点' : `确认预订礼盒 · ¥${totalPrice}`}
          </Button>
        </div>

        {submittedNote && (
          <div className="form-feedback">
            <Alert tone={slots.length === 0 ? 'danger' : 'success'}>{submittedNote}</Alert>
            {slots.length > 0 && (
              <Toast>今日 14:00 出炉后将按序封装，可到店自提或同城冷链配送</Toast>
            )}
          </div>
        )}
      </Card>
    </section>
  )
}

function StudioNote() {
  return (
    <section className="studio-note wrap">
      <figure className="note-panel">
        <blockquote>
          「好的甜点不必喧哗，像刚落定的一勺奶油，恰好托住午后的呼吸。」
        </blockquote>
        <figcaption className="t-caption">
          <span className="note-seal" aria-hidden="true" />
          <span>林知微 · 云朵烘培所主理人 / 延南洞与代官山配方研修</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true" />
          <span>云朵烘培所</span>
        </a>
        <p className="t-caption">每日 11:00–19:30 · 手作低温慕斯与柔雾陶瓷礼盒</p>
      </div>
      <ul className="footer-links">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#studio">风味曲线</a>
        </li>
      </ul>
    </footer>
  )
}
