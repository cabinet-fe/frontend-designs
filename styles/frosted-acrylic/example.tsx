import { useState, type CSSProperties, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, Progress, Switch, Tabs, Toast, FullscreenExit } from '../../src/ui'

type RoomKey = 'living' | 'bedroom' | 'study'
type BrightnessLevel = 30 | 68 | 95
type KelvinPreset = 2700 | 4000 | 6500

interface RoomState {
  key: RoomKey
  name: string
  fixtures: string
  brightness: BrightnessLevel
  kelvin: KelvinPreset
  sunsetWarm: boolean
}

const INITIAL_ROOMS: RoomState[] = [
  {
    key: 'living',
    name: '客厅',
    fixtures: '三组光学面板在线',
    brightness: 68,
    kelvin: 4000,
    sunsetWarm: true,
  },
  {
    key: 'bedroom',
    name: '卧室',
    fixtures: '两组漫射灯槽在线',
    brightness: 30,
    kelvin: 2700,
    sunsetWarm: true,
  },
  {
    key: 'study',
    name: '书房',
    fixtures: '桌面主面板在线',
    brightness: 95,
    kelvin: 6500,
    sunsetWarm: false,
  },
]

const BRIGHTNESS_OPTIONS: { value: BrightnessLevel; label: string }[] = [
  { value: 30, label: '30% 微光' },
  { value: 68, label: '68% 舒适' },
  { value: 95, label: '95% 明亮' },
]

const KELVIN_OPTIONS: { value: KelvinPreset; label: string; tag: string; spectrum: string }[] = [
  { value: 2700, label: '2700K 暖烛', tag: '暖琥珀光谱 · 褪黑素友好', spectrum: 'warm' },
  { value: 4000, label: '4000K 阅览', tag: '柔白自然光 · 显色指数 Ra 97', spectrum: 'neutral' },
  { value: 6500, label: '6500K 晴昼', tag: '冷雾天光 · 高清专注时段', spectrum: 'cool' },
]

const SPECIMEN_LAYERS = [
  {
    id: 'l1',
    code: 'LAYER 01',
    title: '底层微棱镜均光膜',
    blur: '10px',
    thickness: '1.2 mm',
    detail: '将侧入式点光源散射为连续面光源，消除颗粒感与明暗边界。',
  },
  {
    id: 'l2',
    code: 'LAYER 02',
    title: '光学级导光 PMMA 芯材',
    blur: '20px',
    thickness: '6.0 mm',
    detail: '92% 透光率浇铸亚克力板材，在板体内部完成全反射均匀导光。',
  },
  {
    id: 'l3',
    code: 'LAYER 03',
    title: '表层微雾抗眩切片',
    blur: '32px',
    thickness: '1.8 mm',
    detail: '精细哑光蚀刻表面与顶缘倒角切边，仅在边缘留下一线光学高光。',
  },
] as const

const INITIAL_RULES = [
  {
    id: 'sunset',
    label: '日落前 20 分钟自动向 2700K 平滑过渡',
    enabled: true,
  },
  {
    id: 'away',
    label: '空间连续 45 分钟无活动后渐隐进入休眠',
    enabled: false,
  },
  {
    id: 'night',
    label: '深夜走廊唤醒仅保留 12% 低照度微光',
    enabled: true,
  },
]

const LINKS = [
  { href: '#console', label: '空间光控' },
  { href: '#optics', label: '光学层片' },
  { href: '#automation', label: '节律规则' },
  { href: '#invite', label: '内测' },
]

export default function Example() {
  const [rooms, setRooms] = useState<RoomState[]>(INITIAL_ROOMS)
  const [activeRoomIndex, setActiveRoomIndex] = useState(0)
  const [masterPower, setMasterPower] = useState(true)
  const [focusedLayer, setFocusedLayer] = useState<(typeof SPECIMEN_LAYERS)[number]['id']>('l3')
  const [rules, setRules] = useState(INITIAL_RULES)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')

  const currentRoom = rooms[activeRoomIndex]

  const updateCurrentRoom = (patch: Partial<RoomState>) => {
    setRooms((prev) =>
      prev.map((room, index) => (index === activeRoomIndex ? { ...room, ...patch } : room)),
    )
  }

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) => (rule.id === id ? { ...rule, enabled: !rule.enabled } : rule)),
    )
  }

  const handleInviteSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('请输入有效的电子邮箱地址。')
      setSubmittedEmail('')
      return
    }
    setEmailError('')
    setSubmittedEmail(trimmed)
    setEmail('')
  }

  /* 计算实时环境光球参数：色温与亮度直接映射到整页背景折射光 */
  const effectiveKelvin =
    currentRoom.sunsetWarm && currentRoom.kelvin > 2700
      ? currentRoom.kelvin - 300
      : currentRoom.kelvin

  const activePreset = KELVIN_OPTIONS.find((item) => item.value === currentRoom.kelvin) ?? KELVIN_OPTIONS[1]
  const lumenOutput = masterPower ? Math.round(currentRoom.brightness * 11.2) : 0

  const intensityScale = masterPower ? 0.45 + (currentRoom.brightness / 100) * 0.55 : 0.16
  const warmWeight =
    currentRoom.kelvin === 2700 ? 1 : currentRoom.kelvin === 4000 ? 0.52 : 0.22
  const cobaltWeight =
    currentRoom.kelvin === 6500 ? 1 : currentRoom.kelvin === 4000 ? 0.68 : 0.28
  const mintWeight =
    currentRoom.kelvin === 4000 ? 0.85 : currentRoom.kelvin === 6500 ? 0.6 : 0.32

  const warmBias = currentRoom.sunsetWarm ? 0.18 : 0

  const ambientStyle = {
    '--lumo-warm-opacity': (Math.min(1, warmWeight + warmBias) * intensityScale).toFixed(2),
    '--lumo-cobalt-opacity': (cobaltWeight * intensityScale).toFixed(2),
    '--lumo-mint-opacity': (mintWeight * intensityScale).toFixed(2),
    '--lumo-glow-scale': masterPower ? (0.9 + (currentRoom.brightness / 100) * 0.18).toFixed(2) : '0.82',
  } as CSSProperties

  const activeRuleCount = rules.filter((r) => r.enabled).length

  return (
    <article data-surface data-style="frosted-acrylic" style={ambientStyle}>
      {/* 全页共享动态光学折射环境底 */}
      <div className="ambient-stage" aria-hidden="true">
        <div className="ambient-orb ambient-orb--cobalt" />
        <div className="ambient-orb ambient-orb--warm" />
        <div className="ambient-orb ambient-orb--mint" />
      </div>

      <SiteNav />

      <main>
        <section className="hero" id="console">
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <p className="eyebrow">OPTICAL SPATIAL SYSTEM · LUMO 02</p>
              <h1>
                让光退到
                <br />
                玻璃后面。
              </h1>
              <p className="lede">
                柔光 Lumo 将空间照明收束为一块安静的光学亚克力切片。没有裸露灯珠，只有经过三层漫射的均匀柔雾与精准色温。
              </p>
              <div className="hero-actions">
                <Button href="#invite">申请内测</Button>
                <Button href="#optics" variant="secondary">
                  查看光学结构
                </Button>
              </div>
              <div className="hero-status" aria-live="polite">
                <span className={`status-dot ${masterPower ? 'is-online' : ''}`} aria-hidden="true" />
                <span className="status-text">
                  {masterPower
                    ? `${currentRoom.name}实时响应 · ${effectiveKelvin}K · ${currentRoom.brightness}% 照度`
                    : '全屋光学系统已休眠'}
                </span>
              </div>
            </div>

            {/* 双层悬浮毛玻璃空间灯控台 */}
            <div className="hero-console">
              <Card hover className="console-main">
                <div className="console-head">
                  <div className="console-room-meta">
                    <span className="console-title">{currentRoom.name}</span>
                    <span className="console-sub">{masterPower ? currentRoom.fixtures : '休眠待机中'}</span>
                  </div>
                  <div className="master-power">
                    <span className="master-label">全屋开关</span>
                    <Switch
                      checked={masterPower}
                      onChange={(event) => setMasterPower(event.target.checked)}
                      aria-label="全屋开关"
                    />
                  </div>
                </div>

                <Tabs
                  items={rooms.map((r) => r.name)}
                  value={activeRoomIndex}
                  onChange={setActiveRoomIndex}
                  aria-label="空间切换"
                />

                <div className="control-block">
                  <div className="control-row">
                    <span className="control-label">亮度档位</span>
                    <span className="control-reading">
                      {masterPower ? `${currentRoom.brightness}%` : '0%'}
                    </span>
                  </div>
                  <Progress value={masterPower ? currentRoom.brightness : 0} />
                  <div className="preset-grid" role="group" aria-label="亮度档位预设">
                    {BRIGHTNESS_OPTIONS.map((option) => {
                      const selected = currentRoom.brightness === option.value
                      return (
                        <button
                          key={option.value}
                          type="button"
                          className={`preset-pill ${selected ? 'is-active' : ''}`}
                          aria-pressed={selected}
                          disabled={!masterPower}
                          onClick={() => updateCurrentRoom({ brightness: option.value })}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="control-block">
                  <div className="control-row">
                    <span className="control-label">色温光谱</span>
                    <span className="control-reading">{effectiveKelvin}K</span>
                  </div>
                  <div className="kelvin-row" role="group" aria-label="色温档位预设">
                    {KELVIN_OPTIONS.map((option) => {
                      const selected = currentRoom.kelvin === option.value
                      const chipVariant = !selected
                        ? 'default'
                        : option.value === 2700
                          ? 'highlight'
                          : 'selected'
                      return (
                        <button
                          key={option.value}
                          type="button"
                          className="chip-trigger"
                          aria-pressed={selected}
                          disabled={!masterPower}
                          onClick={() => updateCurrentRoom({ kelvin: option.value })}
                        >
                          <Chip variant={chipVariant}>{option.label}</Chip>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="console-foot">
                  <div className="sunset-row">
                    <span className="sunset-label">随日落自动调暖</span>
                    <Switch
                      checked={currentRoom.sunsetWarm}
                      disabled={!masterPower}
                      onChange={(event) => updateCurrentRoom({ sunsetWarm: event.target.checked })}
                      aria-label="随日落自动调暖"
                    />
                  </div>
                  <Button
                    variant="secondary"
                    small
                    onClick={() => {
                      setRooms(INITIAL_ROOMS)
                      setMasterPower(true)
                    }}
                  >
                    恢复预设
                  </Button>
                </div>
              </Card>

              {/* 前方错落悬浮读数切片 */}
              <div className="console-readout" aria-live="polite">
                <div className="readout-top">
                  <span className="readout-eyebrow">{currentRoom.name} · 光谱读数</span>
                  <span className={`readout-badge ${currentRoom.sunsetWarm && masterPower ? 'is-warm' : ''}`}>
                    {masterPower ? (currentRoom.sunsetWarm ? '日落暖偏 -300K' : '标准色温') : '待机'}
                  </span>
                </div>
                <div className="readout-figures">
                  <span className="readout-kelvin">{masterPower ? `${effectiveKelvin}K` : 'OFF'}</span>
                  <span className="readout-lumen">{lumenOutput} lm</span>
                </div>
                <div className={`spectrum-bar is-${activePreset.spectrum} ${!masterPower ? 'is-off' : ''}`} aria-hidden="true">
                  <i />
                </div>
                <p className="readout-note">
                  {masterPower ? activePreset.tag : '打开全屋开关以恢复空间环境光折射。'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 纯 CSS 三层亚克力折射标本 */}
        <section className="optics-section wrap" id="optics">
          <div className="optics-copy">
            <p className="eyebrow">OPTICAL LAMINATION</p>
            <h2>三层导光亚克力，只留柔雾，不留眩光。</h2>
            <p className="lede">
              通过不同雾度与折射率的光学板材错位叠合，将高亮度侧发光转化为均匀通透的空间介质。点击右侧或下方层片，检视每一层的模糊扩散参数。
            </p>
            <div className="layer-specs" role="tablist" aria-label="光学层片结构">
              {SPECIMEN_LAYERS.map((layer) => {
                const isSelected = focusedLayer === layer.id
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`layer-spec-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setFocusedLayer(layer.id)}
                  >
                    <div className="layer-spec-head">
                      <span className="layer-code">{layer.code}</span>
                      <span className="layer-meta">
                        {layer.thickness} · blur {layer.blur}
                      </span>
                    </div>
                    <strong className="layer-title">{layer.title}</strong>
                    <span className="layer-detail">{layer.detail}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="specimen-stage" aria-label="三层磨砂亚克力折射物理标本">
            <div className="specimen-emitter" aria-hidden="true" />
            <div className="specimen-stack">
              {SPECIMEN_LAYERS.map((layer, index) => {
                const isActive = focusedLayer === layer.id
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setFocusedLayer(layer.id)}
                    className={`specimen-slice specimen-slice--${index + 1} ${isActive ? 'is-focused' : ''}`}
                    aria-label={`${layer.title}，模糊半径 ${layer.blur}`}
                  >
                    <span className="slice-bar">
                      <span className="slice-code">{layer.code}</span>
                      <span className="slice-blur">backdrop {layer.blur}</span>
                    </span>
                    <span className="slice-name">{layer.title}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        {/* 节律自动化规则 */}
        <section className="automation-section wrap" id="automation">
          <div className="automation-copy">
            <p className="eyebrow">CIRCADIAN RHYTHM</p>
            <h2>光随日照迁移，无需反复起身。</h2>
            <p className="lede">
              节律引擎在本地完成运算，每次色温过渡保持两分钟缓变，让视觉适应先于意识察觉。
            </p>
          </div>

          <Card className="automation-card">
            <div className="automation-head">
              <h3>空间节律规则</h3>
              <Chip variant="selected">已启用 {activeRuleCount} 项</Chip>
            </div>
            <div className="automation-list">
              {rules.map((rule) => (
                <div key={rule.id} className="automation-row">
                  <Check
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => toggleRule(rule.id)}
                  >
                    {rule.label}
                  </Check>
                </div>
              ))}
            </div>
            <Alert tone="info">
              {activeRuleCount > 0
                ? `当前共有 ${activeRuleCount} 条规则生效，色温切换前 10 分钟会写入面板待命队列。`
                : '当前未启用自动规则，所有空间维持手动调光模式。'}
            </Alert>
          </Card>
        </section>

        {/* 克制的内测申请 */}
        <section className="invite-section wrap" id="invite">
          <Card className="invite-card">
            <div className="invite-copy">
              <p className="eyebrow">EARLY ACCESS</p>
              <h2>把第一块光学面板挂进家里。</h2>
              <p className="lede">留下邮箱即可登记首批试用名额，按登记次序发出邀请。</p>
            </div>
            <form className="invite-form" onSubmit={handleInviteSubmit} noValidate>
              <Field
                label="电子邮箱"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (emailError) setEmailError('')
                }}
                placeholder="hello@lumo-optics.cn"
                helper="仅用于发送内测固件与安装手册。"
                error={emailError}
              />
              <Button type="submit">申请内测</Button>
            </form>
            {submittedEmail && (
              <div className="invite-toast-wrap">
                <Toast>已记录 {submittedEmail} 的试用登记，首批光学面板将于下月按序发出。</Toast>
              </div>
            )}
          </Card>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-brand">
          <a className="brand" href="#">
            <Logo />
            柔光 Lumo
          </a>
          <p className="footer-note">光学空间照明系统 · 少而精确的设计。</p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  )
}

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <Logo />
          柔光 Lumo
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#invite" small className="nav-cta">
          申请内测
        </Button>
        <Menu className="menu" label="导航" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#invite" className="menu-cta">
            申请内测
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

/** 24px 极简几何光学环标 */
function Logo() {
  return (
    <svg className="logo" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.75" fill="currentColor" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
