import { useMemo, useState, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Table, Tabs, Toast, FullscreenExit } from '../../src/ui'

const NAV_LINKS = [
  { href: '#terminal', label: '自检终端' },
  { href: '#gear', label: '装备铭牌' },
  { href: '#specs', label: '抗毁规格' },
  { href: '#airdrop', label: '空投登记' },
]

interface GearSpec {
  id: string
  code: string
  name: string
  category: string
  span: 'span-7' | 'span-5'
  materialClass: 'mat-knurl' | 'mat-ceramic' | 'mat-fins' | 'mat-louver'
  materialLabel: string
  summary: string
  chips: string[]
  durability: number
  mass: string
  tempRange: string
  tolerance: string
  serviceCycle: string
  spares: string
  clearance: string
}

const GEAR_ITEMS: GearSpec[] = [
  {
    id: 'rf-m2',
    code: 'RF-M2',
    name: '折叠破拆工兵铲',
    category: 'BREACHING · 破拆工具',
    span: 'span-7',
    materialClass: 'mat-knurl',
    materialLabel: '65Mn 滚花淬火钢刃 · 52 HRC',
    summary: '三段棘轮锁死机构，可作铲、镐与撬棍。山核桃木手柄与铲刃采用双销快拆，野外无焊接工具即可更换。',
    chips: ['65Mn 锰钢', '740 g', '双销快拆'],
    durability: 92,
    mass: '740 g',
    tempRange: '-40°C ~ +60°C',
    tolerance: '轴向撬压载荷 2.4 kN',
    serviceCycle: '每 180 次硬土作业后复紧销钉',
    spares: 'SP-M2-BLADE / SP-M2-HICKORY',
    clearance: 'BATCH-09 · 物理抗冲击合格',
  },
  {
    id: 'rf-fp2',
    code: 'RF-FP2',
    name: '手压陶瓷净水杆',
    category: 'HYDRATION · 单兵净水',
    span: 'span-5',
    materialClass: 'mat-ceramic',
    materialLabel: '0.1 µm 烧结硅藻陶芯',
    summary: '纯机械活塞加压，无需电池。混浊地表水经双级陶芯与活性碳柱直出可饮用水，可反冲洗复用。',
    chips: ['0.1 µm 陶芯', '310 g', '无源加压'],
    durability: 78,
    mass: '310 g',
    tempRange: '+2°C ~ +45°C',
    tolerance: '累计额定滤水量 1,500 L',
    serviceCycle: '每过滤 40 L 反冲洗一次',
    spares: 'SP-FP2-CORE / SP-FP2-SEAL',
    clearance: 'BATCH-09 · 生化微孔检定通过',
  },
  {
    id: 'rf-bp4',
    code: 'RF-BP4',
    name: '阳极氧化野战蓄电箱',
    category: 'POWER · 低温能源',
    span: 'span-5',
    materialClass: 'mat-fins',
    materialLabel: '6061-T6 铝合金散热肋板',
    summary: '48V 磷酸铁锂电芯配自加热保温套，支持折叠光伏阵列直充与短波电台直供，外壳抗踩踏。',
    chips: ['48V 18Ah', '3.8 kg', 'IP68 密封'],
    durability: 88,
    mass: '3,800 g',
    tempRange: '-35°C ~ +55°C',
    tolerance: '1.5 m 跌落与 2.4 m 浸水防护',
    serviceCycle: '每 30 天均衡充放校验一次',
    spares: 'SP-BP4-BMS / SP-BP4-PORT',
    clearance: 'BATCH-09 · 低温放电测试通过',
  },
  {
    id: 'rf-fm9',
    code: 'RF-FM9',
    name: '双阀全视野防毒面具',
    category: 'RESPIRATION · 呼吸防护',
    span: 'span-7',
    materialClass: 'mat-louver',
    materialLabel: '丁基橡胶面罩 · 聚碳酸酯视窗',
    summary: '左右对称 RD40 标准螺纹接口与低阻单向呼气阀，防雾涂层面窗在强沙尘与酸雾区保持清晰视野。',
    chips: ['RD40 接口', '560 g', '单向气阀'],
    durability: 94,
    mass: '560 g',
    tempRange: '-35°C ~ +55°C',
    tolerance: '静态气密压差维持 > 98.5 kPa',
    serviceCycle: '每次地面行动前做负压密合自检',
    spares: 'SP-FM9-CANISTER / SP-FM9-VISOR',
    clearance: 'BATCH-09 · 气密闭锁检定通过',
  },
]

const SPEC_TABS: {
  label: string
  head: string[]
  rows: string[][]
  footnote: string
}[] = [
  {
    label: '防护与呼吸系统',
    head: ['型号', '自重', '工作温域', '核心防护指标', '标准备件码'],
    rows: [
      ['RF-FM9 防毒面具', '560 g', '-35°C ~ +55°C', 'RD40 双接口 · 静态气密 > 98.5 kPa', 'SP-FM9-CANISTER'],
      ['RF-S4 密封滤罐', '290 g', '-35°C ~ +50°C', '0.1 µm HEPA + 浸渍活性炭层', 'SP-S4-RING'],
      ['RF-G2 护目防尘罩', '185 g', '-40°C ~ +60°C', '3.2 mm 聚碳酸酯 · 抗风沙冲击', 'SP-G2-STRAP'],
    ],
    footnote: '所有密封橡胶件均采用耐寒丁基配方，出厂前经过 72 小时低温冷箱闭锁复测。',
  },
  {
    label: '供电与信标链路',
    head: ['型号', '自重', '工作温域', '电气与链路指标', '标准备件码'],
    rows: [
      ['RF-BP4 野战蓄电箱', '3,800 g', '-35°C ~ +55°C', '48V 18Ah LiFePO4 · IP68 防护', 'SP-BP4-BMS'],
      ['RF-PV60 折叠光伏板', '1,420 g', '-30°C ~ +65°C', '60 W 单晶硅 · ETFE 防刮层压', 'SP-PV60-CABLE'],
      ['RF-TX433 短波信标', '410 g', '-35°C ~ +55°C', '433.92 MHz · 12 W 脉冲定位发射', 'SP-TX-ANTENNA'],
    ],
    footnote: '短波信标在低电量状态下自动切换至 180 秒间隔脉冲模式，优先保障定位识别码发送。',
  },
  {
    label: '破拆与净水工兵具',
    head: ['型号', '自重', '工作温域', '力学与通量指标', '标准备件码'],
    rows: [
      ['RF-M2 折叠工兵铲', '740 g', '-40°C ~ +60°C', '65Mn 52 HRC · 轴向载荷 2.4 kN', 'SP-M2-BLADE'],
      ['RF-FP2 手压净水杆', '310 g', '+2°C ~ +45°C', '0.1 µm 烧结陶芯 · 额定通量 1,500 L', 'SP-FP2-CORE'],
      ['RF-PK3 钛合金锚桩', '220 g', '-50°C ~ +70°C', 'Ti-6Al-4V · 抗拔拉力 3.1 kN', 'SP-PK3-CLIP'],
    ],
    footnote: '金属结构件均取消涂装装饰层，仅作磷酸盐防锈钝化，保留冷轧金属本色与刻蚀编号。',
  },
]

export default function Example() {
  const [selectedGearId, setSelectedGearId] = useState<string>(GEAR_ITEMS[0].id)
  const [airdropTarget, setAirdropTarget] = useState<string>('')

  const handleRequestAirdrop = (gearCode: string) => {
    setAirdropTarget(gearCode)
    const el = document.getElementById('airdrop')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <article data-surface data-style="wasteland">
      <TelemetryBar />
      <SiteNav />
      <main>
        <HeroTerminal />
        <EquipmentMatrix selectedId={selectedGearId} onSelect={setSelectedGearId} onOrderGear={handleRequestAirdrop} />
        <SpecsSection />
        <AirdropSection prefilledGear={airdropTarget} />
      </main>
      <Footer />
    </article>
  )
}

/* 精密几何标识（24px 以下极简矢量，无任何具象简笔画） */

function StencilMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path d="M2 8h4M18 8h4M12 2v4M12 18v4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="8" width="8" height="8" fill="none" stroke="var(--color-primary)" strokeWidth="2" />
      <path d="M7 17L17 7" stroke="var(--color-hazard)" strokeWidth="1.5" />
    </svg>
  )
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  )
}

function Rivets() {
  return (
    <span className="rivets" aria-hidden="true">
      <i className="rivet is-tl" />
      <i className="rivet is-tr" />
      <i className="rivet is-bl" />
      <i className="rivet is-br" />
    </span>
  )
}

/* 顶部遥测条与铆钉导航 */

function TelemetryBar() {
  return (
    <div className="telemetry-bar">
      <div className="wrap telemetry-inner">
        <span className="telemetry-item">
          <i className="telemetry-led" aria-hidden="true" />
          CH-09 · 433.92 MHz
        </span>
        <span className="telemetry-item">BARO 98.4 kPa · AMBIENT -14°C</span>
        <span className="telemetry-item">PM10 412 µg/m³ · OUTPOST 09</span>
      </div>
    </div>
  )
}

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <StencilMark />
          <span className="brand-word">RUSTFIRE 09</span>
          <span className="brand-sub">FIELD MANUAL</span>
        </a>
        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#airdrop" small className="nav-cta">
          空投申报
        </Button>
        <Menu className="menu" label="导航菜单" icon={<ChevronIcon />}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#airdrop" small className="menu-cta">
            空投申报
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

/* Hero：粗野工业双栏 + 野外生存自检终端 */

function HeroTerminal() {
  const [sealValve, setSealValve] = useState(true)
  const [solarArray, setSolarArray] = useState(true)
  const [beacon433, setBeacon433] = useState(false)
  const [logSeq, setLogSeq] = useState(4)
  const [lastAction, setLastAction] = useState('INITIAL BOOT · BATCH 09 SELF-CHECK READY')

  const onlineCount = Number(sealValve) + Number(solarArray) + Number(beacon433)
  const readiness = (sealValve ? 38 : 0) + (solarArray ? 34 : 0) + (beacon433 ? 28 : 0)

  const sealReading = sealValve ? 96 : 18
  const powerReading = solarArray ? 88 : 14
  const beaconReading = beacon433 ? 92 : 8

  const alertState = useMemo(() => {
    if (onlineCount === 3) {
      return {
        tone: 'success' as const,
        code: 'CLEARANCE GREEN',
        text: '全链路自检通过，气密、供电与短波信标均已锁定，具备地面长距勘测条件。',
      }
    }
    if (onlineCount === 0) {
      return {
        tone: 'danger' as const,
        code: 'LOCKDOWN RED',
        text: '核心防护、供电与短波信标全部离线。严禁开启气闸舱门或离开掩体。',
      }
    }
    return {
      tone: 'info' as const,
      code: 'DEGRADED AMBER',
      text: `当前 ${onlineCount}/3 子系统在线，建议仅限掩体周边 800 米内短距巡检。`,
    }
  }, [onlineCount])

  const consoleLogs = [
    `[${String(logSeq - 2).padStart(2, '0')}] SEAL-VALVE : ${sealValve ? '闭锁正常 · 压差 99.2 kPa' : '旁通开启 · HEPA 过滤降级'}`,
    `[${String(logSeq - 1).padStart(2, '0')}] SOLAR-ARRAY: ${solarArray ? '48.2V 稳压输出 · 负载正常' : '阵列断开 · 仅余备用电容'}`,
    `[${String(logSeq).padStart(2, '0')}] BEACON-433 : ${beacon433 ? '12W 脉冲载波发射中' : '射频静默 · 处于待机接收'}`,
    `[SYS] ${lastAction}`,
  ]

  const toggleSubsystem = (label: string, nextValue: boolean, setter: (value: boolean) => void) => {
    setter(nextValue)
    setLogSeq((prev) => prev + 1)
    setLastAction(`${label} -> ${nextValue ? 'ENGAGED (ONLINE)' : 'ISOLATED (STANDBY)'}`)
  }

  return (
    <section className="hero wrap" id="terminal">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="hazard-chip" aria-hidden="true" />
          RUSTFIRE 09 · 荒原勘测工兵手册 · REV.09
        </p>
        <h1 className="hero-title">
          <span className="hero-title-en">RUSTFIRE 09</span>
          <span className="hero-title-cn">寒铁铸甲，信号穿透荒原。</span>
        </h1>
        <p className="lede">
          第四勘测工兵队制式装备图鉴与野外硬件自检台。每一块冷轧钢板与机械阀体均在低温沙暴箱完成闭锁测试，支持前线无焊拆换。
        </p>
        <div className="hero-actions">
          <Button href="#gear">查阅装备铭牌</Button>
          <Button href="#specs" variant="secondary">
            抗毁规格表
          </Button>
        </div>
        <dl className="hero-meta">
          <div>
            <dt>编队代号</dt>
            <dd>CORPS RF-09-ENG</dd>
          </div>
          <div>
            <dt>作业温域</dt>
            <dd>-35°C TO +55°C</dd>
          </div>
          <div>
            <dt>信标频段</dt>
            <dd>433.92 MHz TX</dd>
          </div>
        </dl>
      </div>

      {/* 右侧：纯 CSS 铆钉冷轧钢板「野外生存自检终端」 */}
      <aside className="steel-terminal" aria-label="野外生存自检终端">
        <Rivets />
        <div className="hazard-bar" aria-hidden="true" />

        <div className="term-header">
          <div>
            <span className="term-kicker">RF-09 SELF-DIAGNOSTIC UNIT</span>
            <h2 className="term-heading">野外生存自检终端</h2>
          </div>
          <div className={`term-status is-${alertState.tone}`}>
            <span className="term-lamp" aria-hidden="true" />
            <span>{alertState.code}</span>
          </div>
        </div>

        {/* 3 路真实可交互硬件 Switch */}
        <div className="term-switches" role="group" aria-label="硬件子系统自检开关">
          <div className={`switch-row ${sealValve ? 'is-on' : ''}`}>
            <div className="switch-info">
              <span className="switch-title">主滤芯密封阀</span>
              <span className="switch-code">SEAL-VALVE · 0.1µm HEPA (+38%)</span>
            </div>
            <div className="switch-ctrl">
              <span className="switch-state">{sealValve ? 'ONLINE' : 'BYPASS'}</span>
              <Switch
                aria-label="主滤芯密封阀"
                checked={sealValve}
                onChange={(e) => toggleSubsystem('SEAL-VALVE', e.target.checked, setSealValve)}
              />
            </div>
          </div>

          <div className={`switch-row ${solarArray ? 'is-on' : ''}`}>
            <div className="switch-info">
              <span className="switch-title">太阳能蓄电阵列</span>
              <span className="switch-code">SOLAR-ARRAY · 48V LiFePO4 (+34%)</span>
            </div>
            <div className="switch-ctrl">
              <span className="switch-state">{solarArray ? 'ONLINE' : 'OFFLINE'}</span>
              <Switch
                aria-label="太阳能蓄电阵列"
                checked={solarArray}
                onChange={(e) => toggleSubsystem('SOLAR-ARRAY', e.target.checked, setSolarArray)}
              />
            </div>
          </div>

          <div className={`switch-row ${beacon433 ? 'is-on' : ''}`}>
            <div className="switch-info">
              <span className="switch-title">433MHz 短波信标</span>
              <span className="switch-code">BEACON-433 · 12W TX (+28%)</span>
            </div>
            <div className="switch-ctrl">
              <span className="switch-state">{beacon433 ? 'ONLINE' : 'SILENT'}</span>
              <Switch
                aria-label="433MHz 短波信标"
                checked={beacon433}
                onChange={(e) => toggleSubsystem('BEACON-433', e.target.checked, setBeacon433)}
              />
            </div>
          </div>
        </div>

        {/* 综合耐久度与多段 Progress */}
        <div className="term-telemetry">
          <div className="term-readout-block">
            <span className="term-readout-label">综合就绪耐久度 · COMPOSITE READINESS</span>
            <div className="term-readout-row">
              <span className="term-readout-num">{readiness}%</span>
              <span className="term-readout-sub">{onlineCount} / 3 链路激活</span>
            </div>
          </div>

          <div className="term-meters">
            <div className="meter-row">
              <span>气密压差</span>
              <Progress value={sealReading} tone="accent" />
              <span className="meter-val">{sealReading}%</span>
            </div>
            <div className="meter-row">
              <span>供电余量</span>
              <Progress value={powerReading} tone="primary" />
              <span className="meter-val">{powerReading}%</span>
            </div>
            <div className="meter-row">
              <span>信标增益</span>
              <Progress value={beaconReading} tone="neutral" />
              <span className="meter-val">{beaconReading}%</span>
            </div>
          </div>
        </div>

        {/* 实时控制台自检日志流 */}
        <div className="term-console" aria-live="polite">
          {consoleLogs.map((line, index) => (
            <p key={index} className="console-line">
              {line}
            </p>
          ))}
        </div>

        <Alert tone={alertState.tone}>{alertState.text}</Alert>
        <div className="hazard-bar is-slim" aria-hidden="true" />
      </aside>
    </section>
  )
}

/* 01 · 非对称工业铭牌装备矩阵 + 铭牌详规检验台 */

function EquipmentMatrix({
  selectedId,
  onSelect,
  onOrderGear,
}: {
  selectedId: string
  onSelect: (id: string) => void
  onOrderGear: (code: string) => void
}) {
  const activeItem = GEAR_ITEMS.find((item) => item.id === selectedId) ?? GEAR_ITEMS[0]

  return (
    <section className="gear wrap" id="gear">
      <header className="section-head">
        <p className="eyebrow">
          <span className="hazard-chip" aria-hidden="true" />
          01 · 工业铭牌装备矩阵
        </p>
        <h2>冷轧定型，模块化配发。</h2>
        <p className="section-note">
          放弃涂装与虚饰，以钢板压印材质识别纹路区分工种。点击任意装备铭牌，下方检验台同步调出其出厂公差与备件编码。
        </p>
      </header>

      <div className="gear-matrix">
        {GEAR_ITEMS.map((item) => {
          const isSelected = item.id === selectedId
          return (
            <Card
              key={item.id}
              hover
              className={`nameplate ${item.span} ${isSelected ? 'is-selected' : ''}`}
            >
              <Rivets />
              <div className={`plate-texture ${item.materialClass}`}>
                <span className="plate-mat-label">{item.materialLabel}</span>
                <span className="plate-serial">{item.code}</span>
              </div>

              <div className="plate-body">
                <div className="plate-head">
                  <span className="plate-cat">{item.category}</span>
                  <h3>{item.name}</h3>
                </div>
                <p className="plate-desc">{item.summary}</p>
                <div className="plate-chips">
                  {item.chips.map((chip, idx) => (
                    <Chip key={chip} variant={idx === 2 ? 'highlight' : isSelected ? 'selected' : 'default'}>
                      {chip}
                    </Chip>
                  ))}
                </div>
                <div className="plate-foot">
                  <div className="plate-dur">
                    <span className="dur-label">结构耐久</span>
                    <Progress value={item.durability} tone={isSelected ? 'primary' : 'accent'} />
                    <span className="dur-val">{item.durability}</span>
                  </div>
                  <Button
                    small
                    variant={isSelected ? 'primary' : 'tonal'}
                    onClick={() => onSelect(item.id)}
                  >
                    {isSelected ? '已锁定详规' : '调取铭牌详规'}
                  </Button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* 铭牌详规检验台 */}
      <div className="specimen-bench" aria-live="polite">
        <Rivets />
        <div className="bench-top">
          <div>
            <span className="bench-kicker">INSPECTION BENCH · 铭牌详规检验台</span>
            <h3 className="bench-title">
              {activeItem.code} · {activeItem.name}
            </h3>
          </div>
          <Chip variant="selected">{activeItem.clearance}</Chip>
        </div>

        <dl className="bench-grid">
          <div className="bench-cell">
            <dt>整备自重</dt>
            <dd>{activeItem.mass}</dd>
          </div>
          <div className="bench-cell">
            <dt>作业温域</dt>
            <dd>{activeItem.tempRange}</dd>
          </div>
          <div className="bench-cell">
            <dt>极限公差</dt>
            <dd>{activeItem.tolerance}</dd>
          </div>
          <div className="bench-cell">
            <dt>维护周期</dt>
            <dd>{activeItem.serviceCycle}</dd>
          </div>
          <div className="bench-cell">
            <dt>前线备件码</dt>
            <dd>{activeItem.spares}</dd>
          </div>
        </dl>

        <div className="bench-actions">
          <span className="bench-note">支持批次 09 伞降或低空掠投直配至前哨扇区</span>
          <Button small variant="secondary" onClick={() => onOrderGear(activeItem.code)}>
            将该型号写入空投清单
          </Button>
        </div>
      </div>
    </section>
  )
}

/* 02 · 抗毁规格对照表 */

function SpecsSection() {
  const [activeTab, setActiveTab] = useState(0)
  const current = SPEC_TABS[activeTab]

  return (
    <section className="specs wrap" id="specs">
      <div className="specs-layout">
        <div className="specs-copy">
          <p className="eyebrow">
            <span className="hazard-chip" aria-hidden="true" />
            02 · 抗毁规格对照
          </p>
          <h2>物理参数公开，拒绝口头承诺。</h2>
          <p>
            按子系统切换工程台账。表中每一项载荷、通量与温域数值均可溯源至第七号环境实验舱的破坏性抽检记录。
          </p>
          <div className="specs-ruler" aria-hidden="true">
            <span>00</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100 kN</span>
          </div>
        </div>

        <Card className="specs-panel">
          <Rivets />
          <Tabs
            items={SPEC_TABS.map((t) => t.label)}
            value={activeTab}
            onChange={setActiveTab}
            className="specs-tabs"
          />
          <div className="table-scroll">
            <Table head={current.head} body={current.rows} />
          </div>
          <p className="specs-footnote">{current.footnote}</p>
        </Card>
      </div>
    </section>
  )
}

/* 03 · 补给空投坐标登记单 */

function AirdropSection({ prefilledGear }: { prefilledGear: string }) {
  const [callsign, setCallsign] = useState('')
  const [sector, setSector] = useState('')
  const [dropMode, setDropMode] = useState<'parachute' | 'lowpass'>('parachute')
  const [confirmed, setConfirmed] = useState(false)
  const [errors, setErrors] = useState<{ callsign?: string; sector?: string; confirmed?: string }>({})
  const [dispatchToast, setDispatchToast] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: { callsign?: string; sector?: string; confirmed?: string } = {}

    if (!callsign.trim()) nextErrors.callsign = '必须填写前哨或工兵分队呼号'
    if (!sector.trim()) nextErrors.sector = '必须输入有效网格坐标（如 N34-E108 · B4）'
    if (!confirmed) nextErrors.confirmed = '请确认已完成地面风速与信标频段核对'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const modeText = dropMode === 'parachute' ? '高空降落伞空投' : '固定翼低空掠投'
    const gearTag = prefilledGear ? ` · 指定器材 ${prefilledGear}` : ''
    setDispatchToast(
      `>> 空投指令已写入批次 09 队列 · 呼号 ${callsign.trim().toUpperCase()} · 坐标 ${sector.trim().toUpperCase()} · ${modeText}${gearTag}`
    )
  }

  return (
    <section className="airdrop wrap" id="airdrop">
      <div className="airdrop-panel">
        <Rivets />
        <div className="airdrop-copy">
          <p className="eyebrow">
            <span className="hazard-chip" aria-hidden="true" />
            03 · 补给空投坐标登记
          </p>
          <h2>前线物资直投队列。</h2>
          <p>
            登记外勤小队呼号与扇区坐标，运输机将在下一个气象窗口完成盲投。仅接收纯文本遥测指令，不作冗余回执。
          </p>
          {prefilledGear && (
            <div className="prefill-badge">
              <span>已挂载器材编号：</span>
              <Chip variant="selected">{prefilledGear}</Chip>
            </div>
          )}
        </div>

        <form className="airdrop-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="勘测分队呼号 · CALLSIGN"
            placeholder="RF-09-KESTREL"
            value={callsign}
            onChange={(e) => setCallsign(e.target.value)}
            error={errors.callsign}
            helper={!errors.callsign ? '格式示例：RF-09-KESTREL 或 OUTPOST-04' : undefined}
          />
          <Field
            label="空投扇区坐标 · SECTOR GRID"
            placeholder="N34-E108 · B4"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            error={errors.sector}
            helper={!errors.sector ? '请确保着陆区半径 80 m 内无高压输电残骸' : undefined}
          />

          <div className="drop-modes" role="radiogroup" aria-label="空投投放方式">
            <Check
              type="radio"
              name="dropMode"
              checked={dropMode === 'parachute'}
              onChange={() => setDropMode('parachute')}
            >
              高空降落伞空投（适用重型蓄电箱）
            </Check>
            <Check
              type="radio"
              name="dropMode"
              checked={dropMode === 'lowpass'}
              onChange={() => setDropMode('lowpass')}
            >
              固定翼低空掠投（适用单兵工具组）
            </Check>
          </div>

          <div className="confirm-wrap">
            <Check
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            >
              已核对地面风速低于 14 m/s 并开启 433.92 MHz 引导信标
            </Check>
            {errors.confirmed && <p className="confirm-error t-caption">{errors.confirmed}</p>}
          </div>

          <Button type="submit">确认登记空投坐标</Button>

          {dispatchToast && <Toast className="airdrop-toast">{dispatchToast}</Toast>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <a className="brand" href="#">
          <StencilMark />
          <span className="brand-word">RUSTFIRE 09</span>
        </a>
        <p className="footer-note">COLD-ROLLED FIELD SYSTEMS · 批次 09 制式装备档案</p>
      </div>
      <ul className="footer-links">
        {NAV_LINKS.map(({ href, label }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
