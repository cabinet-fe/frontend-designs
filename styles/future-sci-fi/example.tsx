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
  Tabs,
  Toast,
} from '../../src/ui'

interface HoloMode {
  id: 'topology' | 'packet' | 'kernel'
  tab: string
  sector: string
  protocol: string
  cipher: string
  latency: string
  progress: number
  summary: string
  hexCode: string
}

const HOLO_MODES: HoloMode[] = [
  {
    id: 'topology',
    tab: '01 // 全息拓扑',
    sector: 'MESH-SECTOR // 07-A',
    protocol: 'QUIC-STEALTH v4',
    cipher: 'KYBER-1024 + AES-GCM',
    latency: '3.4 ms',
    progress: 84,
    summary: '在三层反向光环内映射 142 个分布式跳板节点，实时绕过主动探针并保持亚毫秒级路径重路由。',
    hexCode: '0x7F4E · VECTOR LOCKED',
  },
  {
    id: 'packet',
    tab: '02 // 流量截获',
    sector: 'DPI-MIRROR // 19-C',
    protocol: 'RAW-SOCKET TAP',
    cipher: 'CHACHA20-POLY1305',
    latency: '1.8 ms',
    progress: 67,
    summary: '从骨干光纤旁路镜像抽取加密帧头，在内存沙箱内剥离伪装包络并重构会话指纹序列。',
    hexCode: '0xA92C · STREAM DECODING',
  },
  {
    id: 'kernel',
    tab: '03 // 内核渗透',
    sector: 'RING-0 // PHANTOM',
    protocol: 'EBPF-GHOST-HOOK',
    cipher: 'ZERO-TRACE MEMORY',
    latency: '0.6 ms',
    progress: 93,
    summary: '驻留于只读内核态边界的隐身探针，零磁盘落盘、零日志痕迹，支持瞬时密钥熔断自毁。',
    hexCode: '0xFF01 · ROOT ACCESS OK',
  },
]

const COMMAND_PRESETS = [
  { cmd: 'inject --holo-mesh --silent', out: '[OK] 14 跳洋葱全息链路已完成相位对齐 (3.4ms)' },
  { cmd: 'scan --ports 443,8443 --stealth', out: '[TRACE] 发现 3 个未签名加密出口 · TLS 指纹已克隆' },
  { cmd: 'decrypt --stream 0xA92C --gpu', out: '[DONE] 量子抗性密钥分片重组 100% · 校验和通过' },
]

const INITIAL_LOGS = [
  '16:40:02.118 [HOLO-CORE] 三维蓝绿投影场同步 · 相位误差 0.002°',
  '16:40:03.409 [NET-PROXY] 跳板节点 NEO-TOKYO-04 已接管上行路由',
  '16:40:04.882 [CIPHER] 密钥轮换完成 -> HASH 9F4A...82C1',
]

const NODE_MATRIX = [
  ['NODE-TYO-04', '203.0.113.42:8443', '全息镜像中继', '3.4 ms', '99.98%'],
  ['NODE-ZRH-11', '198.51.100.19:443', '零知识密钥库', '8.1 ms', 'ACTIVE'],
  ['NODE-SGP-07', '192.0.2.88:9001', '量子混淆网关', '5.2 ms', 'STEALTH'],
  ['NODE-FRA-02', '198.51.100.77:6443', '蜜罐反制探针', '11.6 ms', 'SHIELD'],
]

const NAV_LINKS = [
  { href: '#holo', label: '全息投影' },
  { href: '#terminal', label: '渗透终端' },
  { href: '#nodes', label: '节点矩阵' },
  { href: '#handshake', label: '密钥握手' },
]

export default function Example() {
  const [modeIndex, setModeIndex] = useState(0)
  const [logs, setLogs] = useState<string[]>(INITIAL_LOGS)
  const [stealthOn, setStealthOn] = useState(true)
  const [scrambleOn, setScrambleOn] = useState(true)
  const [decryptionPct, setDecryptionPct] = useState(76)
  const [operatorId, setOperatorId] = useState('')
  const [clearance, setClearance] = useState<'shadow' | 'root'>('shadow')
  const [ackKillSwitch, setAckKillSwitch] = useState(true)
  const [error, setError] = useState('')
  const [authed, setAuthed] = useState(false)

  const currentMode = HOLO_MODES[modeIndex]

  const runCommand = (cmd: string, out: string) => {
    const stamp = new Date().toTimeString().slice(0, 8)
    setLogs((prev) => [...prev.slice(-4), `${stamp} > ${cmd}`, `${stamp} ${out}`])
    setDecryptionPct((prev) => (prev >= 98 ? 64 : prev + 7))
  }

  const handleAuth = (event: FormEvent) => {
    event.preventDefault()
    if (!operatorId.trim()) {
      setError('请输入操作员公钥指纹或终端代号')
      setAuthed(false)
      return
    }
    if (!ackKillSwitch) {
      setError('需勾选启用 30 秒断线自动内存擦除协议')
      setAuthed(false)
      return
    }
    setError('')
    setAuthed(true)
  }

  return (
    <article data-surface data-style="future-sci-fi">
      <header className="nav-wrap">
        <nav className="nav wrap" aria-label="主导航">
          <a className="brand" href="#holo">
            <span className="brand-beacon" aria-hidden="true" />
            <span className="brand-title">PHANTOM // HOLO-NET</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <Button href="#handshake" small className="nav-cta">
              密钥握手
            </Button>
            <Menu className="menu" label="终端" icon={<ChevronIcon />}>
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} className="menu-link" href={href}>
                  {label}
                </a>
              ))}
              <Button href="#handshake" small className="menu-cta">
                密钥握手
              </Button>
            </Menu>
            <FullscreenExit />
          </div>
        </nav>
      </header>

      <main>
        {/* 科幻蓝绿全息投影 Hero */}
        <section className="hero wrap" id="holo">
          <div className="hero-copy">
            <div className="hero-badges">
              <Chip variant="selected">HOLO-PROJECTOR v4.8</Chip>
              <Chip variant="highlight">{stealthOn ? '隐匿通道 · ONLINE' : '明文直连'}</Chip>
            </div>
            <h1>蓝绿全息视界中的零痕渗透终端</h1>
            <p className="t-lede hero-lede">{currentMode.summary}</p>

            <Tabs items={HOLO_MODES.map((m) => m.tab)} value={modeIndex} onChange={setModeIndex} className="mode-tabs" />

            <dl className="hero-telemetry">
              <div>
                <dt>协议栈</dt>
                <dd>{currentMode.protocol}</dd>
              </div>
              <div>
                <dt>加密套件</dt>
                <dd>{currentMode.cipher}</dd>
              </div>
              <div>
                <dt>链路延迟</dt>
                <dd>{currentMode.latency}</dd>
              </div>
            </dl>

            <div className="hero-actions">
              <Button href="#terminal">进入黑客终端</Button>
              <Button variant="secondary" href="#nodes">
                检视节点矩阵
              </Button>
            </div>
          </div>

          <div className="holo-stage" data-mode={currentMode.id}>
            <div className="corner-bracket is-tl" aria-hidden="true" />
            <div className="corner-bracket is-tr" aria-hidden="true" />
            <div className="corner-bracket is-bl" aria-hidden="true" />
            <div className="corner-bracket is-br" aria-hidden="true" />

            <div className="holo-hud-top">
              <span className="t-label">{currentMode.sector}</span>
              <span className="holo-hex">{currentMode.hexCode}</span>
            </div>

            <div className="holo-chamber" role="img" aria-label={`三维蓝绿全息投影台：${currentMode.tab}`}>
              <div className="holo-floor" aria-hidden="true" />
              <div className="holo-cone" aria-hidden="true" />
              <div className="holo-scanline" aria-hidden="true" />

              <div className="holo-rings" aria-hidden="true">
                <span className="ring-a" />
                <span className="ring-b" />
                <span className="ring-c" />
                <span className="cross-x" />
                <span className="cross-y" />
                <span className="core-node" />
              </div>

              <div className="holo-emitter" aria-hidden="true">
                <span className="emitter-lens" />
              </div>
            </div>

            <div className="holo-hud-bottom">
              <div className="holo-meter">
                <span className="t-caption">全息同步率</span>
                <span className="t-label">{currentMode.progress}%</span>
              </div>
              <Progress value={currentMode.progress} tone="accent" />
            </div>
          </div>
        </section>

        {/* 黑客交互渗透终端 */}
        <section className="section wrap" id="terminal">
          <header className="sec-head">
            <div>
              <p className="eyebrow">INTRUSION CONSOLE // LIVE SHELL</p>
              <h2>黑客协议注入与流式日志</h2>
            </div>
            <p className="t-caption sec-desc">点击下方预设指令向虚拟内核注入探针，或切换底层隐匿保护开关。</p>
          </header>

          <div className="terminal-grid">
            <Card className="shell-card">
              <div className="shell-bar">
                <span className="t-label">ROOT@PHANTOM-HUD:~#</span>
                <Chip variant="highlight">AES-256-GCM</Chip>
              </div>

              <div className="shell-log" aria-live="polite">
                {logs.map((line, i) => (
                  <p key={`${i}-${line}`} className="log-line">
                    {line}
                  </p>
                ))}
              </div>

              <div className="cmd-row">
                {COMMAND_PRESETS.map((preset) => (
                  <Button key={preset.cmd} small variant="tonal" onClick={() => runCommand(preset.cmd, preset.out)}>
                    {preset.cmd.split(' ')[0].toUpperCase()}
                  </Button>
                ))}
              </div>
            </Card>

            <Card className="control-card">
              <div className="switch-item">
                <div>
                  <h3>全息流量隐匿模式</h3>
                  <p className="t-caption">自动伪装数据包长度分布，阻断深度包检测</p>
                </div>
                <Switch checked={stealthOn} onChange={(e) => setStealthOn(e.target.checked)} aria-label="全息流量隐匿模式" />
              </div>

              <div className="switch-item">
                <div>
                  <h3>量子随机盐混淆</h3>
                  <p className="t-caption">每 4 秒刷新一次临时公钥与相位偏移</p>
                </div>
                <Switch checked={scrambleOn} onChange={(e) => setScrambleOn(e.target.checked)} aria-label="量子随机盐混淆" />
              </div>

              <div className="decrypt-box">
                <div className="decrypt-head">
                  <span className="t-label">信道握手解密度</span>
                  <span className="t-label">{decryptionPct}%</span>
                </div>
                <Progress value={decryptionPct} />
                <p className="t-caption decrypt-note">
                  当前投影掩码：{stealthOn ? 'ACTIVE-STEALTH' : 'STANDARD'} · {scrambleOn ? 'SALT-ROTATING' : 'STATIC'}
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* 暗网节点矩阵 */}
        <section className="section wrap" id="nodes">
          <header className="sec-head">
            <div>
              <p className="eyebrow">MESH TELEMETRY // NODES</p>
              <h2>分布式全息中继节点矩阵</h2>
            </div>
            <div className="node-chips">
              <Chip variant="selected">4 节点在线</Chip>
              <Chip variant="highlight">零丢包</Chip>
            </div>
          </header>

          <Card className="nodes-card">
            <div className="table-scroll">
              <Table head={['节点代号', '全息入口', '承载任务', '往返延迟', '运行态']} body={NODE_MATRIX} />
            </div>
          </Card>
        </section>

        {/* 神经接入密钥握手 */}
        <section className="section wrap" id="handshake">
          <div className="handshake-grid">
            <div className="handshake-copy">
              <p className="eyebrow">ACCESS HANDSHAKE // KEYPAIR</p>
              <h2>签发一次性全息终端通行令</h2>
              <p className="t-lede handshake-lede">
                接入全息骨干网络前需验证操作员公钥指纹。凭证仅保存在易失性内存页中，断开后即时销毁。
              </p>
              <Alert tone="info">全息蓝绿 HUD 通道支持硬件 YubiKey 与 Ed25519 临时会话密钥签名。</Alert>
            </div>

            <Card className="handshake-card">
              <form className="handshake-form" onSubmit={handleAuth} noValidate>
                <Field
                  label="操作员代号 / 公钥指纹"
                  placeholder="例如：GHOST-09 // ED25519-4F9A"
                  value={operatorId}
                  onChange={(e) => setOperatorId(e.target.value)}
                  error={error && !operatorId.trim() ? error : undefined}
                />

                <div className="clearance-row">
                  <Check
                    type="radio"
                    name="clearance"
                    checked={clearance === 'shadow'}
                    onChange={() => setClearance('shadow')}
                  >
                    SHADOW 只读全息观测权限
                  </Check>
                  <Check
                    type="radio"
                    name="clearance"
                    checked={clearance === 'root'}
                    onChange={() => setClearance('root')}
                  >
                    RING-0 内核态渗透控制权限
                  </Check>
                </div>

                <Check type="checkbox" checked={ackKillSwitch} onChange={(e) => setAckKillSwitch(e.target.checked)}>
                  启用 30 秒链路失联自动擦除内存缓冲区保护
                </Check>

                {error && operatorId.trim() && <Alert tone="danger">{error}</Alert>}

                <Button type="submit">执行密钥握手</Button>

                {authed && (
                  <Toast className="handshake-toast">
                    握手成功：{operatorId.toUpperCase()} · {clearance === 'shadow' ? 'SHADOW 观测通道' : 'RING-0 控制通道'} 已激活
                  </Toast>
                )}
              </form>
            </Card>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-left">
          <span className="t-label">PHANTOM // HOLO-NET PROTOCOL</span>
          <span className="t-caption">三维蓝绿全息投影与分布式渗透控制台</span>
        </div>
        <div className="footer-tags">
          <Chip>EBPF GHOST</Chip>
          <Chip variant="selected">HOLO-CYAN</Chip>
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
