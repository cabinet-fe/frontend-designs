import { useEffect, useRef, useState } from 'react'
import './example.css'
import {
  Alert,
  Button,
  Card,
  Chip,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
} from '../../src/ui'

type EngineId = 'sub' | 'fm' | 'noise'

interface EngineConfig {
  id: EngineId
  label: string
  code: string
  param: string
  freq: number
  wave: 'sine' | 'square' | 'sawtooth'
}

const ENGINES: EngineConfig[] = [
  { id: 'sub', label: 'SUB-BASS', code: 'ENG-01', param: 'LPF 420Hz', freq: 92, wave: 'sine' },
  { id: 'fm', label: 'FM-BELL', code: 'ENG-02', param: 'IDX 3.40', freq: 330, wave: 'square' },
  { id: 'noise', label: 'TAPE-NOISE', code: 'ENG-03', param: 'SAT -6dB', freq: 185, wave: 'sawtooth' },
]

const LINKS = [
  { href: '#hardware', label: '硬件机身' },
  { href: '#specs', label: '工程规格' },
  { href: '#editions', label: '版本矩阵' },
]

const INITIAL_STEPS = [true, false, true, false, true, true, false, true]

const BARS: [number, number][] = [
  [0, 3], [5, 1], [8, 2], [12, 1], [15, 3], [20, 1], [23, 2], [27, 1],
  [30, 1], [33, 3], [38, 1], [41, 2], [45, 1], [48, 1], [51, 3], [56, 1],
  [59, 2], [63, 1], [66, 3], [71, 1], [74, 1], [77, 2], [81, 1], [84, 3],
  [89, 1], [92, 2], [96, 1], [99, 1], [102, 3], [107, 1], [110, 2], [114, 1],
  [117, 3], [122, 1], [125, 2], [129, 3],
]

/** 轻量 Web Audio 触发器，仅在用户操作时发声 */
function triggerSynthTick(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  engine: EngineConfig,
  stepIndex: number,
) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    if (!ctxRef.current) ctxRef.current = new AudioCtx()
    const ctx = ctxRef.current
    if (ctx.state === 'suspended') void ctx.resume()

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const ratio = [1, 1.125, 1.25, 1, 1.5, 1.25, 1.33, 1.125][stepIndex] ?? 1
    osc.type = engine.wave
    osc.frequency.setValueAtTime(engine.freq * ratio, now)
    if (engine.id === 'sub') {
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.14)
    }

    gain.gain.setValueAtTime(0.08, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.17)
  } catch {
    // 静默回退，无音频上下文时不阻断交互
  }
}

export default function Example() {
  return (
    <article data-surface data-style="tech-toy">
      <SiteNav />
      <main>
        <Hero />
        <SpecsBento />
        <Editions />
      </main>
      <Footer />
    </article>
  )
}

/* 精密几何矢量：极简 UI 图标、OLED 数学波形与条形码 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

function Barcode() {
  return (
    <svg className="barcode" viewBox="0 0 132 36" aria-hidden="true">
      <g fill="currentColor">
        {BARS.map(([x, w]) => (
          <rect key={x} x={x} y={0} width={w} height={36} />
        ))}
      </g>
    </svg>
  )
}

function OledWaveform({
  engine,
  playing,
  playhead,
}: {
  engine: EngineId
  playing: boolean
  playhead: number
}) {
  const phase = playing ? (playhead % 4) * 14 : 0
  let path = ''

  if (engine === 'sub') {
    const pts: string[] = []
    for (let x = 0; x <= 280; x += 7) {
      const y = 34 + Math.sin(((x + phase * 3) / 280) * Math.PI * 4) * 20
      pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`)
    }
    path = pts.join(' ')
  } else if (engine === 'fm') {
    const pts: string[] = []
    for (let x = 0; x <= 280; x += 20) {
      const high = ((x / 20 + Math.floor(phase / 14)) % 2 === 0) ? 14 : 54
      const prev = ((x / 20 + Math.floor(phase / 14)) % 2 === 0) ? 54 : 14
      if (x === 0) pts.push(`M0 ${high}`)
      else pts.push(`L${x} ${prev} L${x} ${high}`)
    }
    pts.push('L280 34')
    path = pts.join(' ')
  } else {
    const pts: string[] = []
    for (let x = 0; x <= 280; x += 14) {
      const mod = ((x / 14 + playhead) % 5)
      const amp = mod === 0 ? 22 : mod === 2 ? 16 : 9
      const dir = (x / 14) % 2 === 0 ? -1 : 1
      const y = 34 + dir * amp
      pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y}`)
    }
    path = pts.join(' ')
  }

  return (
    <svg className="oled-scope" viewBox="0 0 280 68" aria-hidden="true">
      <line x1="0" y1="34" x2="280" y2="34" className="oled-axis" />
      <line x1="70" y1="0" x2="70" y2="68" className="oled-grid" />
      <line x1="140" y1="0" x2="140" y2="68" className="oled-grid" />
      <line x1="210" y1="0" x2="210" y2="68" className="oled-grid" />
      <path d={path} className="oled-wave" />
    </svg>
  )
}

/* 顶栏 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#hardware">
          <span className="brand-plate">
            <span className="brand-dot" aria-hidden="true" />
            MOD-07
          </span>
          <span className="brand-sub">FIELD SYNTH</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#editions" small className="nav-cta">
          选购机体
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#editions" small className="menu-cta">
            选购机体
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

/* Hero：左侧硬核工业排版 + 右侧真实可交互 MOD-07 合成器机身 */

function Hero() {
  const [engineId, setEngineId] = useState<EngineId>('sub')
  const [steps, setSteps] = useState<boolean[]>(INITIAL_STEPS)
  const [playing, setPlaying] = useState(false)
  const [playhead, setPlayhead] = useState(0)
  const [bpm, setBpm] = useState(124)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const engine = ENGINES.find((e) => e.id === engineId) ?? ENGINES[0]
  const activeCount = steps.filter(Boolean).length

  useEffect(() => {
    if (!playing) return
    const intervalMs = Math.round(60000 / bpm / 2)
    const timer = setInterval(() => {
      setPlayhead((prev) => {
        const next = (prev + 1) % 8
        if (steps[next]) {
          triggerSynthTick(audioCtxRef, engine, next)
        }
        return next
      })
    }, intervalMs)
    return () => clearInterval(timer)
  }, [playing, bpm, steps, engine])

  const handleToggleStep = (idx: number) => {
    setSteps((prev) => {
      const next = prev.map((on, i) => (i === idx ? !on : on))
      if (next[idx]) triggerSynthTick(audioCtxRef, engine, idx)
      return next
    })
  }

  const handleTogglePlay = () => {
    setPlaying((prev) => {
      const next = !prev
      if (next && steps[playhead]) {
        triggerSynthTick(audioCtxRef, engine, playhead)
      }
      return next
    })
  }

  return (
    <section className="hero wrap" id="hardware">
      <div className="hero-copy">
        <p className="eyebrow">CNC ANODIZED CHASSIS · 6061-T6 航空铝</p>
        <h1>
          MOD-07
          <span className="hero-subhead">掌上模块化声音仪器。</span>
        </h1>
        <p className="lede">
          整块阳极氧化铝 CNC 铣削成形，整机仅重 340 克。双引擎合成器、8 步进实时音序与 24-bit 音频链路，全部收进随身尺寸。
        </p>
        <div className="hero-specs">
          <Chip variant="highlight">340G 整机重</Chip>
          <Chip>48KHZ / 24-BIT</Chip>
          <Chip>18H 续航</Chip>
          <Chip>USB-C AUDIO</Chip>
        </div>
        <div className="hero-actions">
          <Button onClick={handleTogglePlay}>
            {playing ? '停止试听序列' : '启动机身试听'}
          </Button>
          <Button variant="secondary" href="#editions">
            版本与接口矩阵
          </Button>
        </div>
      </div>

      {/* 右侧：纯 CSS + 精密几何构建的 MOD-07 合成器机身 */}
      <div className="synth-chassis" role="region" aria-label="MOD-07 掌上合成器交互面板">
        <span className="screw screw-tl" aria-hidden="true" />
        <span className="screw screw-tr" aria-hidden="true" />
        <span className="screw screw-bl" aria-hidden="true" />
        <span className="screw screw-br" aria-hidden="true" />

        {/* 丝印刻度标尺头 */}
        <div className="chassis-ruler">
          <span className="mono">MOD-07 // REV.B</span>
          <div className="ruler-ticks" aria-hidden="true">
            <span>00</span>
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
          </div>
        </div>

        {/* 嵌入式深黑 OLED 显示屏 */}
        <div className="oled-bezel">
          <div className="oled-screen">
            <div className="oled-top">
              <span className="oled-tag">{engine.code} · {engine.label}</span>
              <span className={`oled-state ${playing ? 'is-running' : ''}`}>
                <i className="oled-dot" aria-hidden="true" />
                {playing ? 'RUN' : 'HOLD'}
              </span>
            </div>

            <OledWaveform engine={engineId} playing={playing} playhead={playhead} />

            <div className="oled-bottom">
              <span className="oled-param">{engine.param}</span>
              <div className="oled-mini-seq" aria-hidden="true">
                {steps.map((on, i) => (
                  <span
                    key={i}
                    className={`mini-bar ${on ? 'is-on' : ''} ${playing && playhead === i ? 'is-head' : ''}`}
                  />
                ))}
              </div>
              <span className="oled-readout">
                ACT {activeCount}/8 · {bpm} BPM
              </span>
            </div>
          </div>
        </div>

        {/* 中部控制排：3 枚音色模式机械键 + PLAY/STOP + BPM 步进 */}
        <div className="synth-controls">
          <div className="mode-bank" role="group" aria-label="音色引擎切换">
            {ENGINES.map((item) => {
              const selected = item.id === engineId
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`hw-key ${selected ? 'is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => {
                    setEngineId(item.id)
                    triggerSynthTick(audioCtxRef, item, playhead)
                  }}
                >
                  <span className="hw-led" aria-hidden="true" />
                  <span className="hw-key-label">{item.label}</span>
                </button>
              )
            })}
          </div>

          <div className="transport-bank">
            <button
              type="button"
              className={`hw-play ${playing ? 'is-playing' : ''}`}
              aria-pressed={playing}
              onClick={handleTogglePlay}
            >
              <span className="hw-play-dot" aria-hidden="true" />
              <span>{playing ? 'STOP' : 'PLAY'}</span>
            </button>

            <div className="bpm-stepper" role="group" aria-label="BPM 速度调节">
              <button
                type="button"
                className="bpm-btn"
                aria-label="降低 BPM"
                onClick={() => setBpm((v) => Math.max(70, v - 4))}
              >
                -
              </button>
              <span className="bpm-val">{bpm}</span>
              <button
                type="button"
                className="bpm-btn"
                aria-label="提高 BPM"
                onClick={() => setBpm((v) => Math.min(160, v + 4))}
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* 下部：左下角点阵扬声器孔阵 + 8 步进音序器鼓垫矩阵 */}
        <div className="synth-deck">
          <div className="speaker-bay" aria-hidden="true">
            <div className="speaker-grille" />
            <div className="speaker-meta">
              <span className="mono">SPK 1.5W</span>
              <span className="mono">8Ω MONO</span>
            </div>
          </div>

          <div className="step-matrix" role="group" aria-label="8 步进音序器鼓垫">
            {steps.map((on, i) => {
              const isHead = playing && playhead === i
              return (
                <button
                  key={i}
                  type="button"
                  className={`step-pad ${on ? 'is-active' : ''} ${isHead ? 'is-head' : ''}`}
                  aria-pressed={on}
                  aria-label={`步进 0${i + 1} ${on ? '已开启' : '已关闭'}`}
                  onClick={() => handleToggleStep(i)}
                >
                  <span className="step-led" aria-hidden="true" />
                  <span className="step-num">0{i + 1}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* 第二部分：工程规格非对称 Bento 矩阵 */

function SpecsBento() {
  const [quantize, setQuantize] = useState(true)
  const [clockOut, setClockOut] = useState(false)

  return (
    <section className="sec wrap" id="specs">
      <div className="sec-head">
        <p className="eyebrow">ARCHITECTURE · 硬件架构</p>
        <h2>为随身编曲校准每一克重量。</h2>
        <p className="lede">
          取消易损旋钮与外露排线，全部操作集中在低行程机械微动与抗刮 OLED 玻璃盖板内。
        </p>
      </div>

      <div className="bento-grid">
        {/* 7 栏：壳体与按键工程 */}
        <Card hover className="bento-card bento-chassis">
          <div className="bento-head">
            <span className="mono">01 / CHASSIS &amp; KEYBED</span>
            <Chip>±0.05MM CNC</Chip>
          </div>
          <h3>6061-T6 航空铝一体铣削壳体</h3>
          <p className="bento-desc">
            整块铝锭经五轴 CNC 掏空后做微珠喷砂阳极氧化，键床采用低行程 POM 轴心微动，提供干脆明确的段落回弹，避免口袋误触。
          </p>
          <div className="bento-metrics">
            <div className="metric-row">
              <div className="metric-label mono">
                <span>铝合金结构件质量配比</span>
                <span>64%</span>
              </div>
              <Progress value={64} tone="primary" />
            </div>
            <div className="metric-row">
              <div className="metric-label mono">
                <span>高密度电芯与声学腔占比</span>
                <span>36%</span>
              </div>
              <Progress value={36} tone="neutral" />
            </div>
          </div>
        </Card>

        {/* 5 栏：反色深舱信号链路 */}
        <Card className="bento-card bento-signal">
          <div className="bento-head">
            <span className="mono signal-code">02 / SIGNAL PATH</span>
            <span className="signal-badge mono">24-BIT</span>
          </div>
          <h3>无损数字音频链路</h3>
          <dl className="spec-list">
            <div>
              <dt>采样规格</dt>
              <dd>48 kHz / 24-bit</dd>
            </div>
            <div>
              <dt>动态范围</dt>
              <dd>112 dB (A-Weighted)</dd>
            </div>
            <div>
              <dt>耳机推力</dt>
              <dd>32 Ω / 85 mW</dd>
            </div>
            <div>
              <dt>内置存储</dt>
              <dd>128 MB 闪存采样库</dd>
            </div>
          </dl>
        </Card>

        {/* 5 栏：实时步进与同步开关 */}
        <Card hover className="bento-card bento-sync">
          <div className="bento-head">
            <span className="mono">03 / CLOCK &amp; SYNC</span>
          </div>
          <h3>步进量化与硬件时钟</h3>
          <div className="switch-stack">
            <div className="switch-item">
              <div>
                <span className="switch-title">1/16 实时步进量化</span>
                <span className="switch-sub mono">QUANTIZE GRID LOCK</span>
              </div>
              <Switch
                checked={quantize}
                onChange={(e) => setQuantize(e.target.checked)}
                aria-label="1/16 实时步进量化"
              />
            </div>
            <div className="switch-item">
              <div>
                <span className="switch-title">TRS 脉冲时钟输出</span>
                <span className="switch-sub mono">2 PPQN SYNC OUT</span>
              </div>
              <Switch
                checked={clockOut}
                onChange={(e) => setClockOut(e.target.checked)}
                aria-label="TRS 脉冲时钟输出"
              />
            </div>
          </div>
          <Alert tone={clockOut ? 'success' : 'info'}>
            {quantize ? '步进吸附已开启，' : '自由录制模式（未量化），'}
            {clockOut ? 'TRS 同步端口正在输出主时钟脉冲。' : '同步端口处于高阻监听待命。'}
          </Alert>
        </Card>

        {/* 7 栏：示警黄工程铭牌卡 */}
        <Card className="bento-card bento-power">
          <div className="bento-head">
            <span className="mono">04 / FIELD POWER &amp; I/O</span>
            <span className="power-tag mono">18H BATTERY</span>
          </div>
          <h3>全天候离线续航与物理接口</h3>
          <p className="bento-desc">
            内置 2100mAh 锂聚合物电芯，支持 USB-C 一线直连供电、固件刷写与双向数字音频传输，摆脱外置声卡束缚。
          </p>
          <div className="power-bars">
            <div className="metric-row">
              <div className="metric-label mono">
                <span>连续离电演奏续航</span>
                <span>18 HRS</span>
              </div>
              <Progress value={88} tone="accent" />
            </div>
            <div className="metric-row">
              <div className="metric-label mono">
                <span>USB-C PD 30 分钟快充</span>
                <span>75%</span>
              </div>
              <Progress value={75} tone="primary" />
            </div>
          </div>
          <div className="io-chips">
            <Chip>3.5MM LINE OUT</Chip>
            <Chip>SYNC IN / OUT</Chip>
            <Chip>MIDI TRS-A</Chip>
            <Chip>USB-C AUDIO</Chip>
          </div>
        </Card>
      </div>
    </section>
  )
}

/* 第三部分：Tabs 联动版本与附件对比表 */

const VERSION_HEAD = ['工程指标', 'MOD-07 CORE', 'MOD-07 FIELD', 'MOD-07 STUDIO']
const VERSION_BODY = [
  ['壳体工艺', '微珠阳极铝灰', '原色拉丝航空铝', '阳极铝灰 + 碳黑双机'],
  ['合成引擎', '双引擎 + 8 步进', '双引擎 + 16 步进', '双机同步 32 步进'],
  ['内置采样容量', '64 MB', '128 MB', '128 MB × 2'],
  ['出厂预置库', '4 组原厂音色包', '8 组定制工业采样', '12 组全套母带音色'],
  ['机身尺寸 / 重量', '142 × 98 × 14 mm / 340 g', '142 × 98 × 14 mm / 340 g', '双机联控含硬壳收纳'],
  ['建议零售价', '¥1,499', '¥1,899', '¥3,299'],
]

const ACCESSORY_HEAD = ['接口 / 附件', '规格定义', 'CORE 标配', 'FIELD / STUDIO']
const ACCESSORY_BODY = [
  ['USB-C 编织线', '480Mbps 音频直传 / PD 供电', '标配 ×1', '标配 ×2（含弯头）'],
  ['TRS 3.5mm 音频线', '镀金三段式立体声屏蔽线', '选配', '标配 ×1'],
  ['SYNC 同步分线器', '1 分 2 脉冲时钟分配线', '选配', 'STUDIO 标配'],
  ['EVA 压模保护壳', '防震防水拉链便携箱', '选配', 'FIELD / STUDIO 标配'],
  ['出厂校准卡', '序列号独立声学频响实测单', '标配 ×1', '标配 ×1'],
]

function Editions() {
  const [tab, setTab] = useState(0)

  return (
    <section className="sec wrap" id="editions">
      <div className="editions-header">
        <div className="sec-head">
          <p className="eyebrow">SPECIFICATIONS · 版本矩阵</p>
          <h2>按编制选择你的桌面或随身单元。</h2>
        </div>
        <Tabs items={['机型版本对比', '物理接口与附件清单']} value={tab} onChange={setTab} />
      </div>

      <div className="table-scroll">
        {tab === 0 ? (
          <Table head={VERSION_HEAD} body={VERSION_BODY} />
        ) : (
          <Table head={ACCESSORY_HEAD} body={ACCESSORY_BODY} />
        )}
      </div>
    </section>
  )
}

/* 页脚：精密条形码与出厂批号 */

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="foot-brand">
        <div className="foot-mark-row">
          <span className="brand-plate">
            <span className="brand-dot" aria-hidden="true" />
            MOD-07
          </span>
          <span className="mono foot-sn">SN: MOD07-2026-B04</span>
        </div>
        <Barcode />
        <p className="mono foot-spec">
          DESIGNED IN LAB-07 · 6061-T6 ALUMINUM · CE / FCC / ROHS COMPLIANT
        </p>
      </div>

      <div className="foot-side">
        <ul className="foot-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="foot-copy">© 2026 LAB-07 音频仪器实验室 · 物理旋钮之外的另一种精度。</p>
      </div>
    </footer>
  )
}
