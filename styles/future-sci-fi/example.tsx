import { useEffect, useState, type FormEvent } from 'react'
import './example.css'
import {
  Alert,
  Button,
  Check,
  Chip,
  Field,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#console', label: '飞控总览' },
  { href: '#specs', label: '规格矩阵' },
  { href: '#reserve', label: '载荷预约' },
]

interface CabinNode {
  id: string
  code: string
  name: string
  sectorAngle: number
  pressure: string
  pitch: string
  thermalLoad: number
  thermalNote: string
  thermalTone: 'primary' | 'accent'
  bitrate: string
  summary: string
}

const CABIN_NODES: CabinNode[] = [
  {
    id: 'node-01',
    code: 'NODE-01',
    name: '核心实验舱',
    sectorAngle: 32,
    pressure: '101.3 kPa',
    pitch: '+0.14°',
    thermalLoad: 58,
    thermalNote: '双回路液冷稳定',
    thermalTone: 'primary',
    bitrate: '4.8 Mbps',
    summary: '常压实验主区，配置 6 个标准载荷机位与 1.5 kW 主动热控支路。',
  },
  {
    id: 'node-02',
    code: 'NODE-02',
    name: '光学观测舱',
    sectorAngle: 148,
    pressure: '100.9 kPa',
    pitch: '-0.06°',
    thermalLoad: 76,
    thermalNote: '冷板高负荷散热',
    thermalTone: 'accent',
    bitrate: '9.6 Mbps',
    summary: '配备对地光学窗口与高精度三轴隔振平台，指向稳定度 ±0.01°。',
  },
  {
    id: 'node-03',
    code: 'NODE-03',
    name: '能源对接舱',
    sectorAngle: 256,
    pressure: '101.1 kPa',
    pitch: '+0.22°',
    thermalLoad: 44,
    thermalNote: '辐射器被动平衡',
    thermalTone: 'primary',
    bitrate: '2.4 Mbps',
    summary: '负责双母线 120 VDC 配电调节与 IDSS 标准对接端口压力维持。',
  },
]

const SPEC_TABS = ['舱段结构规格', '载荷接口标准']

const SPEC_TABLES: { head: string[]; body: string[][] }[] = [
  {
    head: ['参数项', 'NODE-01 核心实验舱', 'NODE-02 光学观测舱', 'NODE-03 能源对接舱'],
    body: [
      ['舱内有效容积', '24.0 m³', '16.5 m³', '11.2 m³'],
      ['标准载荷配置', '6 个常压机位', '4 个光学窗口位', '2 套 IDSS 对接端口'],
      ['额定运行气压', '101.3 kPa', '100.9 kPa', '常压 / 真空可切换'],
      ['持续热控能力', '4.2 kW 液冷', '3.6 kW 冷板', '12.0 kW 配电管理'],
      ['姿态稳定精度', '±0.05°', '±0.01°', '±0.10°'],
      ['计划发射窗口', '2027 Q1', '2027 Q2', '2027 Q1'],
    ],
  },
  {
    head: ['接口维度', 'EXPRESS 标准机位', '光学外挂平台', '气闸出舱接口'],
    body: [
      ['机械包络尺寸', '482 × 440 × 600 mm', '600 × 600 × 450 mm', '320 × 320 × 280 mm'],
      ['直流供电总线', '28 VDC / 120 VDC', '28 VDC 稳压输出', '28 VDC 脉冲母线'],
      ['数据总线协议', '10 Gbps 光纤 + 1553B', '10 Gbps 光纤 + SpaceWire', 'SpaceWire + CAN'],
      ['热控接口方式', '主动液冷 / 1.5 kW', '冷板传导 / 0.8 kW', '辐射器被动散热'],
      ['质心安装公差', '±12 mm', '±8 mm', '±15 mm'],
      ['电磁兼容基准', 'MIL-STD-461G', 'MIL-STD-461G', 'ECSS-E-ST-20-07C'],
    ],
  },
]

export default function Example() {
  return (
    <article data-surface data-style="future-sci-fi">
      <SiteNav />
      <main>
        <HeroConsole />
        <SpecsMatrix />
        <ReserveTerminal />
      </main>
      <Footer />
    </article>
  )
}

/* 精密几何图标（≤ 24px UI 标与指示器） */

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

function OrbitReticle() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <line x1="12" y1="2" x2="12" y2="6" stroke="currentColor" strokeWidth="1.25" />
      <line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" strokeWidth="1.25" />
      <line x1="2" y1="12" x2="6" y2="12" stroke="currentColor" strokeWidth="1.25" />
      <line x1="18" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.25" />
      <circle className="brand-beacon" cx="17.8" cy="6.2" r="2" />
    </svg>
  )
}

/* 纯精密几何轨道雷达投影图：同心轨道环、经纬十字坐标、行星地平线弧、45° 方位刻度、动态扇区与琥珀信标 */

const AZIMUTH_TICKS = [0, 45, 90, 135, 180, 225, 270, 315]

function OrbitRadarProjection({
  node,
  downlink,
}: {
  node: CabinNode
  downlink: boolean
}) {
  const cx = 280
  const cy = 160

  return (
    <div className={`radar-viewport ${downlink ? 'is-live' : 'is-standby'}`}>
      <i className="grid-layer" aria-hidden="true" />
      <svg
        className="radar-svg"
        viewBox="0 0 560 320"
        role="img"
        aria-label={`轨道雷达投影：当前选定 ${node.code} ${node.name}，方位角 ${node.sectorAngle} 度`}
      >
        <defs>
          <linearGradient id="future-sci-fi-horizon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="radar-horizon-top" />
            <stop offset="100%" className="radar-horizon-bottom" />
          </linearGradient>
          <clipPath id="future-sci-fi-radar-clip">
            <rect x="0" y="0" width="560" height="320" />
          </clipPath>
        </defs>

        <g clipPath="url(#future-sci-fi-radar-clip)">
          {/* 行星地平线几何弧 */}
          <circle cx={cx} cy={628} r={420} className="radar-horizon-fill" fill="url(#future-sci-fi-horizon)" />
          <circle cx={cx} cy={628} r={420} fill="none" className="radar-horizon-arc" />

          {/* 正交十字坐标轴 */}
          <line x1="88" y1={cy} x2="472" y2={cy} className="radar-axis" />
          <line x1={cx} y1="20" x2={cx} y2="300" className="radar-axis" />

          {/* 三层同心圆轨道环 */}
          <circle cx={cx} cy={cy} r="126" fill="none" className="radar-ring-outer" />
          <circle cx={cx} cy={cy} r="86" fill="none" className="radar-ring-mid" />
          <circle cx={cx} cy={cy} r="44" fill="none" className="radar-ring-inner" />

          {/* 45° 方位刻度线 */}
          {AZIMUTH_TICKS.map((deg) => (
            <line
              key={deg}
              x1={cx}
              y1={cy - 126}
              x2={cx}
              y2={cy - 135}
              className="radar-tick"
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}

          {/* 方位角数字标记 */}
          <text x={cx} y="19" textAnchor="middle" className="radar-deg">000°</text>
          <text x="424" y={cy + 4} textAnchor="start" className="radar-deg">090°</text>
          <text x={cx} y="309" textAnchor="middle" className="radar-deg">180°</text>
          <text x="136" y={cy + 4} textAnchor="end" className="radar-deg">270°</text>

          {/* 动态高亮扫描扇区与琥珀信标（随舱段切换平滑旋转） */}
          <g
            className="radar-sector-group"
            style={{ transform: `rotate(${node.sectorAngle}deg)`, transformOrigin: `${cx}px ${cy}px` }}
          >
            {/* -24° 至 +24° 精密扇区填充 */}
            <path
              d={`M ${cx} ${cy} L ${cx - 51.2} ${cy - 115.1} A 126 126 0 0 1 ${cx + 51.2} ${cy - 115.1} Z`}
              className="radar-sector-wedge"
            />
            {/* 扇区边界向量线 */}
            <line x1={cx} y1={cy} x2={cx - 51.2} y2={cy - 115.1} className="radar-sector-edge" />
            <line x1={cx} y1={cy} x2={cx + 51.2} y2={cy - 115.1} className="radar-sector-edge" />
            {/* 主方位指示向量 */}
            <line x1={cx} y1={cy} x2={cx} y2={cy - 126} className="radar-vector" />
            {/* 轨道环琥珀目标信标 */}
            <circle cx={cx} cy={cy - 126} r="10" fill="none" className="radar-beacon-ring" />
            <circle cx={cx} cy={cy - 126} r="3.5" className="radar-beacon-dot" />
          </g>

          {/* 中心参考原点 */}
          <circle cx={cx} cy={cy} r="3.5" className="radar-origin" />

          {/* 四角工程标定读数 */}
          <text x="16" y="24" className="radar-meta">
            AZM {String(node.sectorAngle).padStart(3, '0')}°
          </text>
          <text x="544" y="24" textAnchor="end" className="radar-meta">
            ALT 408 KM · INC 51.6°
          </text>
          <text x="16" y="304" className="radar-meta">
            {downlink ? 'FRAME LIVE · 10S' : 'BUFFER HOLD · 00S'}
          </text>
          <text x="544" y="304" textAnchor="end" className="radar-meta">
            {node.code}
          </text>
        </g>
      </svg>
    </div>
  )
}

/* 顶部飞控导航 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <OrbitReticle />
          <span className="brand-title">朔望一号</span>
          <span className="brand-tag mono">LEO-408 · 51.6°</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#reserve" small className="nav-cta">
          预约载荷舱位
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" className="menu-cta">
            预约载荷舱位
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

/* Hero 左文右控：几何轨道雷达投影与实时舱段遥测面板 */

function HeroConsole() {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [downlink, setDownlink] = useState(true)
  const activeNode = CABIN_NODES[selectedIdx]

  return (
    <section className="hero wrap" id="console">
      <div className="hero-copy">
        <p className="eyebrow">ORBITAL FLIGHT CONSOLE · LEO-408</p>
        <h1>
          朔望一号
          <br />
          轨道实验舱飞控总览。
        </h1>
        <p className="lede">
          常压实验舱体运行于 408 公里近地轨道，配备 6 个标准载荷机位与全向对地光学平台，每 92.7 分钟完成一次地球绕飞。
        </p>
        <div className="hero-chips">
          <Chip variant="selected">408 KM 轨道高度</Chip>
          <Chip>51.6° 轨道倾角</Chip>
          <Chip>92.7 MIN 绕飞周期</Chip>
        </div>
        <div className="hero-actions">
          <Button href="#specs">查看规格矩阵</Button>
          <Button href="#reserve" variant="secondary">
            预约载荷舱位
          </Button>
        </div>
      </div>

      <section className="console-panel bracket" aria-label="轨道雷达投影与实时舱段遥测面板">
        <header className="console-head">
          <div className="console-id">
            <span className="mono console-title">SHUOWANG-1 · TELEMETRY DECK</span>
            <span className="console-sub">{activeNode.summary}</span>
          </div>
          <span className={`link-badge mono ${downlink ? 'is-locked' : 'is-standby'}`}>
            <i aria-hidden="true" />
            {downlink ? '下行链路锁定' : '链路静默待机'}
          </span>
        </header>

        <OrbitRadarProjection node={activeNode} downlink={downlink} />

        {/* 3 个舱段实时切换按钮（触控目标 >= 44px） */}
        <div className="node-switcher" role="group" aria-label="选择舱段节点">
          {CABIN_NODES.map((node, index) => {
            const active = index === selectedIdx
            return (
              <button
                key={node.id}
                type="button"
                className={`node-btn ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setSelectedIdx(index)}
              >
                <span className="node-btn-top">
                  <span className="mono node-code">{node.code}</span>
                  <span className="mono node-deg">{String(node.sectorAngle).padStart(3, '0')}°</span>
                </span>
                <span className="node-name">{node.name}</span>
              </button>
            )
          })}
        </div>

        {/* 实时遥测读数矩阵 */}
        <dl className="tele-readouts">
          <div>
            <dt className="mono">舱内气压</dt>
            <dd className="mono">{activeNode.pressure}</dd>
          </div>
          <div>
            <dt className="mono">姿态俯仰角</dt>
            <dd className="mono">{activeNode.pitch}</dd>
          </div>
          <div>
            <dt className="mono">扇区方位角</dt>
            <dd className="mono">{String(activeNode.sectorAngle).padStart(3, '0')}°</dd>
          </div>
          <div>
            <dt className="mono">下行帧速率</dt>
            <dd className="mono">{downlink ? activeNode.bitrate : 'LOCAL BUFFER'}</dd>
          </div>
        </dl>

        {/* 热控负载进度与下行开关 */}
        <div className="console-footer">
          <div className="thermal-meter">
            <div className="meter-head">
              <span className="mono">热控回路负载 · {activeNode.thermalNote}</span>
              <span className="mono meter-val">{activeNode.thermalLoad}%</span>
            </div>
            <Progress
              value={activeNode.thermalLoad}
              tone={downlink ? activeNode.thermalTone : 'neutral'}
            />
          </div>

          <div className="downlink-row">
            <div className="downlink-copy">
              <span className="mono">遥测下行链路</span>
              <span className="downlink-hint">
                {downlink ? 'S-BAND 实时遥测下传中' : '已切换至星上本地缓存模式'}
              </span>
            </div>
            <div className="downlink-control">
              <span className="mono downlink-state">{downlink ? 'ACTIVE' : 'HOLD'}</span>
              <Switch
                checked={downlink}
                onChange={(event) => setDownlink(event.target.checked)}
                aria-label="遥测下行链路"
              />
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}

/* 发丝线规格矩阵：Tabs + Table */

function SpecsMatrix() {
  const [tab, setTab] = useState(0)
  const current = SPEC_TABLES[tab]

  return (
    <section className="sec wrap" id="specs">
      <div className="sec-head">
        <p className="eyebrow">SPECIFICATION MATRIX · 系统规格矩阵</p>
        <h2>舱段结构与载荷接口基准。</h2>
        <p className="lede">
          所有舱段共享统一的配电总线、主动热控冷却回路与机械包络公差，通过下方标签切换查看结构参数或载荷接口标准。
        </p>
      </div>

      <div className="specs-controls">
        <Tabs items={SPEC_TABS} value={tab} onChange={setTab} />
      </div>

      <div className="table-scroll bracket">
        <Table head={current.head} body={current.body} />
      </div>

      <div className="specs-alert">
        <Alert tone="info">
          所有在轨舱段均遵循 IDSS 国际对接标准与 MIL-STD-461G 电磁兼容基准，实验载荷需于发射窗口前 45 日完成热真空联试。
        </Alert>
      </div>
    </section>
  )
}

/* 载荷舱位预约终端 */

function ReserveTerminal() {
  const [email, setEmail] = useState('')
  const [payloadCode, setPayloadCode] = useState('')
  const [agreed, setAgreed] = useState(true)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('请输入有效的科研机构或载荷团队联系邮箱。')
      setSubmittedCode(null)
      return
    }
    if (!agreed) {
      setErrorMsg('请先确认载荷符合近地轨道出气与电磁兼容规范。')
      setSubmittedCode(null)
      return
    }

    setErrorMsg(null)
    const refId = payloadCode.trim() ? payloadCode.trim().toUpperCase() : 'SW-2027-048'
    setSubmittedCode(refId)
    setToast(`载荷申报已登记 · 预审编号 ${refId}`)
  }

  return (
    <section className="sec wrap" id="reserve">
      <div className="reserve-panel bracket">
        <div className="reserve-copy">
          <p className="eyebrow">PAYLOAD MANIFEST · 载荷申报终端</p>
          <h2>2027 Q1 发射窗口开放申报。</h2>
          <p className="lede">
            当前批次开放 4 个常压实验机位与 1 个光学外挂窗口。提交科研机构邮箱后，工程组将回传接口控制文档（ICD）与质量配额表。
          </p>
          <dl className="manifest-specs">
            <div>
              <dt className="mono">目标运行轨道</dt>
              <dd className="mono">LEO 408 KM · 51.6°</dd>
            </div>
            <div>
              <dt className="mono">常规任务周期</dt>
              <dd className="mono">30 日 / 90 日可选</dd>
            </div>
            <div>
              <dt className="mono">标准机位包络</dt>
              <dd className="mono">482 × 440 × 600 mm</dd>
            </div>
          </dl>
        </div>

        <form className="reserve-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="科研机构联系邮箱"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="payload@orbital-lab.org"
            error={errorMsg && errorMsg.includes('邮箱') ? errorMsg : undefined}
            helper="仅用于下发接口控制文档与发射窗口排期通知"
          />
          <Field
            label="载荷代号与意向舱段"
            type="text"
            value={payloadCode}
            onChange={(event) => setPayloadCode(event.target.value)}
            placeholder="SW-EXP-04 · NODE-01 核心实验舱"
            helper="选填，留空则由飞控系统自动生成预审编号"
          />
          <Check
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
          >
            我已确认实验载荷符合 408 KM 轨道出气与电磁兼容规范
          </Check>

          {errorMsg && !errorMsg.includes('邮箱') && (
            <Alert tone="danger">{errorMsg}</Alert>
          )}

          {submittedCode && (
            <Alert tone="success">
              申报已进入预审队列（编号 {submittedCode}），接口控制文档将发送至 {email.trim()}。
            </Alert>
          )}

          <div className="reserve-actions">
            <Button type="submit">提交载荷申报</Button>
            <span className="mono doc-rev">ICD-REV-4.2 · 2027 Q1</span>
          </div>
        </form>

        {toast && <Toast className="app-toast">{toast}</Toast>}
      </div>
    </section>
  )
}

/* 飞控页脚 */

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="foot-brand">
        <a className="brand" href="#">
          <OrbitReticle />
          <span className="brand-title">朔望一号</span>
        </a>
        <p className="mono foot-code">SHUOWANG-1 · LEO 408 KM · 51.6° · 92.7 MIN</p>
        <p className="foot-note">本页为航天飞控终端风格示例，轨道与舱段参数均为设定值。</p>
      </div>
      <div className="foot-side">
        <ul className="foot-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="foot-copy">© 2026 朔望轨道实验系统</p>
      </div>
    </footer>
  )
}
