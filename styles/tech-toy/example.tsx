import { useEffect, useState } from 'react'
import './example.css'
import {
  Alert,
  Avatar,
  Button,
  Card,
  Check,
  Chip,
  Field,
  Menu,
  Progress,
  Skeleton,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

const LINKS = [
  { href: '#parts', label: '零件与可动' },
  { href: '#controller', label: '控制器' },
  { href: '#versions', label: '版本对比' },
]

export default function Example() {
  return (
    <article data-surface data-style="tech-toy">
      <SiteNav />
      <main>
        <Hero />
        <Parts />
        <Controller />
        <Versions />
        <Quote />
        <Cta />
      </main>
      <Footer />
    </article>
  )
}

/* 图标与装饰 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const BARS: [number, number][] = [
  [0, 3], [5, 1], [8, 2], [12, 1], [15, 3], [20, 1], [23, 2], [27, 1],
  [30, 1], [33, 3], [38, 1], [41, 2], [45, 1], [48, 1], [51, 3], [56, 1],
  [59, 2], [63, 1], [66, 3], [71, 1], [74, 1], [77, 2], [81, 1], [84, 3],
  [89, 1], [92, 2], [96, 1], [99, 1], [102, 3], [107, 1], [110, 2], [114, 1],
  [117, 3], [122, 1], [125, 2], [129, 3],
]

/** 条形码：页脚的丝印装饰，跟随文字色 */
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

/* 机甲立绘：白装甲 + 合金关节 + 玩具色细节，规格引线是这套风格的签名 */

function MechaScene() {
  return (
    <svg
      viewBox="0 0 680 620"
      role="img"
      aria-label="UNIT-07 机甲正面立绘：白装甲、合金关节、安全橙核心与电光青目镜，右侧引线标注头部单元、合金骨架与 26 处可动关节，左侧标注全高 17 厘米"
    >
      <defs>
        <linearGradient id="tech-toy-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EDEFF2" />
          <stop offset=".34" stopColor="#C6CBCF" />
          <stop offset=".52" stopColor="#F6F7F8" />
          <stop offset=".78" stopColor="#9FA6AC" />
          <stop offset="1" stopColor="#D8DBDE" />
        </linearGradient>
      </defs>

      {/* 地面阴影 */}
      <ellipse cx="330" cy="576" rx="190" ry="16" fill="#181B1E" opacity=".1" />

      {/* 下肢 */}
      <g stroke="#181B1E" strokeWidth="3">
        <rect x="282" y="398" width="116" height="46" rx="10" fill="#181B1E" stroke="none" />
        <rect x="258" y="434" width="60" height="76" rx="12" fill="#FFFFFF" />
        <rect x="362" y="434" width="60" height="76" rx="12" fill="#FFFFFF" />
        <circle cx="288" cy="514" r="15" fill="#181B1E" stroke="none" />
        <circle cx="392" cy="514" r="15" fill="#181B1E" stroke="none" />
        <rect x="262" y="518" width="52" height="40" rx="8" fill="#E9EBEE" />
        <rect x="366" y="518" width="52" height="40" rx="8" fill="#E9EBEE" />
        <rect x="246" y="548" width="84" height="26" rx="9" fill="url(#tech-toy-metal)" />
        <rect x="350" y="548" width="84" height="26" rx="9" fill="url(#tech-toy-metal)" />
      </g>

      {/* 手臂 */}
      <g stroke="#181B1E" strokeWidth="3">
        <rect x="200" y="318" width="44" height="84" rx="12" fill="#FFFFFF" />
        <rect x="416" y="318" width="44" height="84" rx="12" fill="#FFFFFF" />
        <circle cx="222" cy="408" r="11" fill="#181B1E" stroke="none" />
        <circle cx="438" cy="408" r="11" fill="#181B1E" stroke="none" />
        <rect x="202" y="414" width="40" height="44" rx="9" fill="#E9EBEE" />
        <rect x="418" y="414" width="40" height="44" rx="9" fill="#E9EBEE" />
        <rect x="200" y="458" width="44" height="34" rx="9" fill="url(#tech-toy-metal)" />
        <rect x="416" y="458" width="44" height="34" rx="9" fill="url(#tech-toy-metal)" />
      </g>

      {/* 躯干 */}
      <rect x="250" y="246" width="160" height="164" rx="18" fill="#FFFFFF" stroke="#181B1E" strokeWidth="3" />
      <rect x="266" y="262" width="128" height="86" rx="10" fill="url(#tech-toy-metal)" stroke="#181B1E" strokeWidth="2" />
      <g fill="#181B1E" opacity=".55">
        <circle cx="280" cy="276" r="2.5" />
        <circle cx="380" cy="276" r="2.5" />
        <circle cx="280" cy="334" r="2.5" />
        <circle cx="380" cy="334" r="2.5" />
      </g>
      <rect x="300" y="352" width="60" height="46" rx="10" fill="#E85D0F" stroke="#181B1E" strokeWidth="3" />
      <rect x="307" y="359" width="18" height="8" rx="4" fill="#FFFFFF" className="mech-core-shine" />

      {/* 肩甲 */}
      <g stroke="#181B1E" strokeWidth="3">
        <rect x="188" y="250" width="66" height="66" rx="16" fill="url(#tech-toy-metal)" />
        <rect x="406" y="250" width="66" height="66" rx="16" fill="url(#tech-toy-metal)" />
      </g>
      <text x="439" y="296" textAnchor="middle" fontSize="24" className="decal">
        07
      </text>

      {/* 头部 */}
      <rect x="326" y="126" width="8" height="24" rx="3" fill="#181B1E" />
      <circle cx="330" cy="122" r="7" fill="#E85D0F" stroke="#181B1E" strokeWidth="2" className="mech-tip" />
      <rect x="314" y="228" width="32" height="22" fill="#181B1E" />
      <rect x="280" y="150" width="100" height="82" rx="18" fill="#FFFFFF" stroke="#181B1E" strokeWidth="3" />
      <g stroke="#181B1E" strokeWidth="2">
        <rect x="268" y="180" width="12" height="26" rx="5" fill="#FFD21E" />
        <rect x="380" y="180" width="12" height="26" rx="5" fill="#FFD21E" />
        <rect x="294" y="176" width="72" height="28" rx="9" fill="#00B7CD" />
      </g>
      <rect x="308" y="185" width="12" height="10" rx="2" fill="#181B1E" className="mech-eye" />
      <rect x="340" y="185" width="12" height="10" rx="2" fill="#181B1E" className="mech-eye" />
      <rect x="312" y="214" width="36" height="6" rx="3" fill="#DCE0E4" />

      {/* 规格引线：入场时从零件端展开 */}
      <g className="cal cal-1">
        <line className="cal-line" x1="380" y1="164" x2="492" y2="122" />
        <circle cx="380" cy="164" r="4.5" fill="#E85D0F" stroke="#181B1E" strokeWidth="2" />
        <text className="cal-zh" x="500" y="118">头部单元</text>
        <text className="cal-en" x="500" y="134">HEAD UNIT</text>
      </g>
      <g className="cal cal-2">
        <line className="cal-line" x1="394" y1="286" x2="492" y2="258" />
        <circle cx="394" cy="286" r="4.5" fill="#00B7CD" stroke="#181B1E" strokeWidth="2" />
        <text className="cal-zh" x="500" y="252">合金骨架</text>
        <text className="cal-en" x="500" y="268">ALLOY FRAME</text>
      </g>
      <g className="cal cal-3">
        <line className="cal-line" x1="444" y1="418" x2="492" y2="446" />
        <circle cx="444" cy="418" r="4.5" fill="#D7263D" stroke="#181B1E" strokeWidth="2" />
        <text className="cal-zh" x="500" y="440">可动关节 ×26</text>
        <text className="cal-en" x="500" y="456">26 JOINTS</text>
      </g>
      <g className="cal cal-4">
        <line className="cal-line-y" x1="120" y1="150" x2="120" y2="574" />
        <line className="cal-tick" x1="112" y1="150" x2="128" y2="150" />
        <line className="cal-tick" x1="112" y1="574" x2="128" y2="574" />
        <text className="cal-zh" x="112" y="346" textAnchor="end">全高 17 CM</text>
        <text className="cal-en" x="112" y="362" textAnchor="end">HEIGHT 17 CM</text>
      </g>
    </svg>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true">07</span>
          七号机
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#reserve" small className="nav-cta">
          立即预约
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#reserve" className="menu-cta">
            立即预约
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <p className="eyebrow">首批预约开放中 PRE-ORDER OPEN</p>
        <h1>
          组装你的
          <br />
          第一台机甲。
        </h1>
        <p className="lede">1/12 合金可动骨架，出厂 26 处可动关节。动作在手机上写，按一下发送，它就照做。</p>
        <div className="hero-chips">
          <Chip variant="highlight">1/12 SCALE</Chip>
          <Chip>全高 17 CM</Chip>
          <Chip>锌合金骨架</Chip>
        </div>
        <div className="hero-actions">
          <Button href="#reserve">立即预约</Button>
          <Button href="#parts" className="btn-pop">
            看零件清单
          </Button>
        </div>
      </div>
      <figure className="hero-art">
        <span className="sticker sticker-a">NEW</span>
        <span className="sticker sticker-b">NO.007</span>
        <MechaScene />
      </figure>
    </section>
  )
}

const PARTS = [
  {
    code: 'PRT-01 · FRAME',
    name: '骨架',
    copy: '锌合金压铸的可动骨架，POM 衬套关节，出厂阻尼已调好，摆什么姿势都撑得住。',
    tags: ['锌合金', 'POM 关节', '26 处可动'],
    difficulty: 30,
    price: '¥189',
  },
  {
    code: 'PRT-02 · ARMOR',
    name: '装甲',
    copy: '三套涂装预分色，卡扣对位，不用胶水不用补漆，扣上就完事。',
    tags: ['ABS 预分色', '电镀件'],
    difficulty: 55,
    price: '¥239',
  },
  {
    code: 'PRT-03 · CORE',
    name: '控制器',
    copy: '装进胸腔的主控板：舵机驱动、动作存储、蓝牙直连，写完动作当场演。',
    tags: ['蓝牙直连', '陀螺仪', '舵机驱动'],
    difficulty: 75,
    price: '¥279',
  },
]

function PartCard({ code, name, copy, tags, difficulty, price }: {
  code: string
  name: string
  copy: string
  tags: string[]
  difficulty: number
  price: string
}) {
  return (
    <Card hover className="part">
      <div className="part-top">
        <span className="mono">{code}</span>
        <span className="part-price">{price}</span>
      </div>
      <h3>{name}</h3>
      <p>{copy}</p>
      <div className="part-tags">
        {tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}
      </div>
      <div className="part-progress">
        <div className="mono part-diff">
          <span>组装难度</span>
          <span>{difficulty}%</span>
        </div>
        <Progress value={difficulty} />
      </div>
    </Card>
  )
}

function Parts() {
  return (
    <section className="sec wrap" id="parts">
      <div className="sec-head">
        <p className="eyebrow">PARTS &amp; JOINTS · 零件与可动</p>
        <h2>拆开就拼，拼完就能动。</h2>
        <p className="lede">三种套件各管各的：骨架管动，装甲管帅，控制器管脑子。单买也行，整盒拿走也行。</p>
      </div>
      <div className="parts-grid">
        {PARTS.map((part) => (
          <PartCard key={part.code} {...part} />
        ))}
        <aside className="parts-note">
          <p className="mono note-title">整盒清单 IN THE BOX</p>
          <ul>
            <li>骨架套件 ×1</li>
            <li>装甲套件 ×1</li>
            <li>控制器 ×1</li>
            <li>备用关节销 ×4</li>
            <li>六角扳手 ×1</li>
            <li>说明手册 ×1</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}

const ACTIONS = [
  { index: '01', name: '挥手', code: 'HELLO' },
  { index: '02', name: '踏步', code: 'STEP' },
  { index: '03', name: '起立', code: 'STAND' },
]

function Controller() {
  const [tab, setTab] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <section className="sec wrap" id="controller">
      <div className="ctrl">
        <div className="ctrl-copy">
          <p className="eyebrow">CONTROLLER APP · 控制器</p>
          <h2>动作，写在手机上。</h2>
          <p className="lede">连上蓝牙，拖两下滑块就是一个新动作。固件更新走 App，不用拆甲。</p>
          <div className="ctrl-chips">
            <Chip>蓝牙直连</Chip>
            <Chip>动作库</Chip>
            <Chip>固件更新</Chip>
          </div>
        </div>
        <Card className="device-card">
          <div className="device-top">
            <span className="mono">UNIT-07 OS</span>
            <span className="battery">
              <span className="mono">电量</span>
              <Progress value={78} />
              <span className="mono">78%</span>
            </span>
          </div>
          <Alert tone="info">固件 v1.2.6 已发布，连上控制器即可更新。</Alert>
          <Tabs items={['动作', '编程']} value={tab} onChange={setTab} />
          {tab === 0 ? (
            <div className="tab-body">
              <ul className="act-list">
                {ACTIONS.map((action) => (
                  <li key={action.code} className="act-row">
                    <span className="mono act-idx">{action.index}</span>
                    <span className="act-name">
                      {action.name}
                      <i className="mono act-code">{action.code}</i>
                    </span>
                    <Button variant="secondary" small onClick={() => setToast(`已发送「${action.name}」`)}>
                      发送
                    </Button>
                  </li>
                ))}
              </ul>
              <div className="switch-row">
                <span>舵机助力</span>
                <Switch defaultChecked aria-label="舵机助力" />
              </div>
              <div className="switch-row">
                <span>动作完成提示音</span>
                <Switch aria-label="动作完成提示音" />
              </div>
            </div>
          ) : (
            <div className="tab-body">
              <p className="mono list-title">出厂脚本 FACTORY SCRIPTS</p>
              <div className="prog-checks">
                <Check type="checkbox" defaultChecked>开机自检</Check>
                <Check type="checkbox" defaultChecked>低电量报警</Check>
                <Check type="checkbox">跌倒保护</Check>
              </div>
              <div className="load-note">
                <p className="mono">正在读取自定义动作…</p>
                <Skeleton width="82%" />
                <Skeleton width="58%" />
              </div>
            </div>
          )}
          {toast && <Toast className="app-toast">{toast}</Toast>}
        </Card>
      </div>
    </section>
  )
}

function Versions() {
  return (
    <section className="sec wrap" id="versions">
      <div className="sec-head">
        <p className="eyebrow">VERSIONS · 三个版本</p>
        <h2>选一盒，带回家。</h2>
        <p className="lede">三个版本共用同一套骨架与控制器，差别在装甲、配件和动作存储。</p>
      </div>
      <div className="table-scroll">
        <Table
          head={['规格', '标准版', '豪华版', '典藏版']}
          body={[
            ['零件数', '138 件', '217 件', '286 件'],
            ['可动关节', '26 处', '26 处', '31 处'],
            ['骨架', '锌合金压铸', '锌合金压铸', '锌合金压铸'],
            ['装甲', 'ABS 预分色', 'ABS + 电镀件', 'ABS + 电镀 + 金属色贴'],
            ['动作存储', '20 组', '60 组', '120 组'],
            ['价格', '¥499', '¥699', '¥1099'],
          ]}
        />
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="sec wrap">
      <figure className="quote">
        <blockquote>「关节的阻尼感调得真妙，摆个起手式，真站得住。」</blockquote>
        <figcaption>
          <Avatar>铁</Avatar>
          阿铁 · 首批拼完的玩家
        </figcaption>
      </figure>
    </section>
  )
}

function Cta() {
  return (
    <section className="sec wrap" id="reserve">
      <div className="cta-card">
        <h2>把第一台机甲开回家。</h2>
        <p className="lede">留个邮箱，开放预约和出货那天，第一个通知你。</p>
        <div className="cta-form">
          <Field label="邮箱" type="email" placeholder="name@mail.com" helper="只用来发预约与出货通知" />
          <Check type="checkbox" defaultChecked>同意接收 UNIT-07 的出货与固件通知</Check>
          <Button>提交预约</Button>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer wrap">
      <div className="foot-brand">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true">07</span>
          七号机
        </a>
        <Barcode />
        <p className="mono foot-code">UNIT-07 · 1/12 SCALE PROGRAMMABLE MECHA KIT</p>
        <p className="foot-warn">本模型为收藏展示用途，不适合十四岁以下儿童。</p>
      </div>
      <div className="foot-side">
        <ul className="foot-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#reserve">预约</a>
          </li>
        </ul>
        <p className="foot-copy">© 2026 七号机工坊 · 慢慢拼，别丢件。</p>
      </div>
    </footer>
  )
}
