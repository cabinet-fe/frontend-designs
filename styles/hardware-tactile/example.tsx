import { useState, type CSSProperties } from 'react'
import './example.css'
import { Alert, Button, Card, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#panel', label: '面板' },
  { href: '#specs', label: '规格' },
  { href: '#firmware', label: '固件' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#order', label: '预订' }

const SPECS = [
  ['振荡器', '2 × 模拟', '锯齿 / 方波 / 三角'],
  ['滤波器', '24 dB 阶梯型', '共振可调'],
  ['音序器', '64 步', '可链接 4 轨'],
  ['接口', 'MIDI · USB-C', '6.35 mm 耳机输出'],
  ['续航', '约 8 小时', '内置可充电电池'],
  ['尺寸', '260 × 160 mm', '约 1.1 kg'],
]

const MODULES = [
  { name: 'Oscillator', cn: '振荡区', note: '两只旋钮分别调音高与波形，旁边是八度切换。' },
  { name: 'Filter', cn: '滤波区', note: '截止频率与共振各一只推子，扫起来有阻力。' },
  { name: 'Sequencer', cn: '音序区', note: '十六个带灯按键，按住可录入步进。' },
]

export default function Example() {
  const [tab, setTab] = useState(0)
  return (
    <article data-surface data-style="hardware-tactile">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            <span className="screw" aria-hidden="true" />
            Nudge
          </a>
          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <Button href={CTA.href} className="nav-cta">
            {CTA.label}
          </Button>
          <FullscreenExit />
          <Menu
            className="menu"
            label="目录"
            icon={
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M2 4h12M2 8h12M2 12h12" />
              </svg>
            }
          >
            {[...LINKS, CTA].map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </Menu>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="panel" role="img" aria-label="Nudge 01 合成器面板示意">
            <div className="panel-top">
              <span className="model">Nudge 01</span>
              <span className="led" aria-hidden="true" />
              <span className="silk">Desktop Synthesizer</span>
            </div>

            <div className="module">
              <span className="silk">Oscillator</span>
              <div className="knobs">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="knob" style={{ '--angle': `${[-40, 25, 70][i]}deg` } as CSSProperties}>
                    <i />
                  </span>
                ))}
              </div>
            </div>

            <div className="module">
              <span className="silk">Filter</span>
              <div className="faders">
                {[62, 34, 78].map((v, i) => (
                  <span key={i} className="fader" style={{ '--v': `${v}%` } as CSSProperties}>
                    <i />
                  </span>
                ))}
              </div>
            </div>

            <div className="module">
              <span className="silk">Sequencer</span>
              <div className="pads">
                {Array.from({ length: 16 }, (_, i) => (
                  <span key={i} className={`pad${[0, 3, 6, 10, 12].includes(i) ? ' is-lit' : ''}`} />
                ))}
              </div>
            </div>

            <div className="panel-foot">
              <span className="silk">6.35 mm OUT</span>
              <span className="jack" aria-hidden="true" />
              <span className="silk">USB-C</span>
              <span className="port" aria-hidden="true" />
              <span className="silk">9V</span>
            </div>
          </div>

          <div className="hero-copy">
            <p className="silk-lg">Nudge 01 · 桌面合成器</p>
            <h1>按下去，就有声音。</h1>
            <p className="t-lede">Nudge 01 是一台只有 A5 纸大小的模拟合成器。两只振荡器、一面阶梯型滤波、十六步音序，没有屏幕，所有参数都靠手拧。</p>
            <div className="actions">
              <Button href="#order">预订 Nudge 01</Button>
              <Button variant="secondary" href="#specs">
                查看规格
              </Button>
            </div>
            <ul className="dots" aria-label="配色">
              <li className="dot is-signal">信号橙</li>
              <li className="dot">壳灰</li>
              <li className="dot is-mustard">芥末黄</li>
            </ul>
          </div>
        </section>

        <section className="wrap block" id="panel">
          <div className="block-head">
            <span className="silk">Modules</span>
            <h2>三个区，各管一件事。</h2>
          </div>
          <div className="modules">
            {MODULES.map((m) => (
              <Card key={m.name} className="mod">
                <span className="silk">{m.name}</span>
                <h3>{m.cn}</h3>
                <p>{m.note}</p>
                <Progress value={m.name === 'Filter' ? 34 : m.name === 'Oscillator' ? 62 : 78} tone={m.name === 'Filter' ? 'accent' : 'primary'} />
              </Card>
            ))}
          </div>
        </section>

        <section className="wrap block" id="specs">
          <div className="specs">
            <div className="specs-copy">
              <span className="silk">Specifications</span>
              <h2>规格</h2>
              <p>所有参数都以出厂固件为准，固件可通过 USB-C 升级。</p>
              <Tabs items={['简明', '完整']} value={tab} onChange={setTab} />
              <Alert tone={tab === 0 ? 'info' : 'success'}>{tab === 0 ? '当前展示简明规格，切换到「完整」查看接口与电气参数。' : '固件 1.2 已支持四轨链接。'}</Alert>
            </div>
            <Card className="specs-table">
              <Table head={['项目', '参数', '说明']} body={tab === 0 ? SPECS.slice(0, 4) : SPECS} />
            </Card>
          </div>
        </section>

        <section className="wrap block" id="firmware">
          <div className="firmware">
            <div>
              <span className="silk">Firmware</span>
              <h2>固件 1.2</h2>
              <p>新增四轨链接与滑音。下载后放入 U 盘，开机按住 SEQ 即可更新。</p>
              <div className="chips">
                <Chip variant="selected">最新</Chip>
                <Chip>v1.2</Chip>
                <Chip>v1.1</Chip>
              </div>
            </div>
            <div className="release">
              <Progress value={86} />
              <span className="silk">Download · 2.4 MB</span>
            </div>
          </div>
        </section>

        <section className="wrap block" id="order">
          <Card className="order">
            <div>
              <span className="silk">Pre-order</span>
              <h2>预订 Nudge 01</h2>
              <p>首批按下单顺序发货，留邮箱即可，发货前再付款。</p>
            </div>
            <form onSubmit={(event) => event.preventDefault()}>
              <Field label="邮箱" type="email" placeholder="you@example.com" />
              <Field label="数量" placeholder="1" />
              <div className="order-row">
                <Switch defaultChecked aria-label="加购电源适配器" />
                <span>加购电源适配器</span>
              </div>
              <Button type="submit">加入预订名单</Button>
            </form>
          </Card>
        </section>
      </main>

      <footer className="footer wrap">
        <span className="brand">
          <span className="screw" aria-hidden="true" />
          Nudge
        </span>
        <span className="silk">Made for desks · 版式示意</span>
      </footer>
    </article>
  )
}
