import './example.css'
import {
  Alert,
  Avatar,
  Button,
  Check,
  Chip,
  Empty,
  Field,
  Menu,
  Progress,
  Switch,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

/* 图纸只用这套色板里的颜色，全部列在 DESIGN.md「插画与图像」一节 */
const INK = '#141414'
const PAPER = '#FAFAF7'
const WHITE = '#FFFFFF'
const GRAY_FILL = '#DEDED7'
const GRAY_LINE = '#D8D8D1'
const RED = '#C8120A'

const NAV_LINKS = [
  { href: '#projects', label: '项目' },
  { href: '#featured', label: '精选' },
  { href: '#method', label: '方法' },
  { href: '#site', label: '现场' },
]

export default function Example() {
  return (
    <article data-surface data-style="swiss">
      <SiteNav />
      <main>
        <Hero />
        <ProjectIndex />
        <Featured />
        <Method />
        <SiteReport />
        <Quote />
        <Contact />
      </main>
      <SiteFooter />
    </article>
  )
}

/* 页面区块 */

function SiteNav() {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true" />
          零度建筑
        </a>
        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <Button href="#contact" small className="nav-cta">
          预约参观
        </Button>
        <Menu className="menu" label="菜单" icon={<Chevron />}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#contact" className="menu-cta">
            预约参观
          </Button>
        </Menu>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-top">
          <span className="caps">ATELIER NULL</span>
          <span className="caps">杭州 · 成立于 2009 年</span>
        </div>
        <div className="hero-main">
          <div className="hero-left">
            <h1 className="hero-title">
              我们用网格
              <br />
              思考空间。
            </h1>
            <div className="hero-cta">
              <Button href="#contact">预约参观</Button>
              <Button href="#projects" variant="secondary">
                查看项目
              </Button>
            </div>
          </div>
          <aside className="hero-side">
            <p>建筑、室内与家具。先立网格，再谈形式——柱距、层高、模数定下来之前，不画一张效果图。</p>
            <span className="hero-mark" aria-hidden="true">
              零
            </span>
            <span className="caps hero-note">唯一的强调色</span>
          </aside>
        </div>
        <div className="hero-foot">
          <span className="caps">建筑 · 室内 · 家具</span>
          <span className="caps">网格 12 栏 · 红色一处</span>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ index, title, tag }: { index: string; title: string; tag: string }) {
  return (
    <header className="sec-head">
      <span className="sec-index">{index}</span>
      <h2 className="sec-title">{title}</h2>
      <span className="sec-tag caps">{tag}</span>
    </header>
  )
}

/** 项目索引：编号 + 项目名 + 类型 + 地点 + 年份，hover 整行变红 */
const PROJECTS = [
  { id: '01', name: '垂直庭院', latin: 'Vertical Courtyard', type: '居住', place: '杭州', year: '2024' },
  { id: '02', name: '山脊美术馆', latin: 'Ridge Gallery', type: '文化', place: '松阳', year: '2023' },
  { id: '03', name: '港口办公楼', latin: 'Harbour Offices', type: '办公', place: '宁波', year: '2022' },
  { id: '04', name: '石墙图书馆', latin: 'Stone Wall Library', type: '文化', place: '桐庐', year: '2021' },
  { id: '05', name: '平原小学', latin: 'Plain Primary School', type: '教育', place: '嘉兴', year: '2019' },
  { id: '06', name: '折线住宅', latin: 'Fold House', type: '居住', place: '德清', year: '2018' },
]

function ProjectIndex() {
  return (
    <section className="sec wrap" id="projects">
      <SectionHead index="01" title="项目" tag="INDEX" />
      <ul className="p-list">
        {PROJECTS.map(({ id, name, latin, type, place, year }) => (
          <li className="p-row" key={id}>
            <span className="p-num">{id}</span>
            <span className="p-name">
              {name}
              <span className="p-latin">{latin}</span>
            </span>
            <span className="p-type">{type}</span>
            <span className="p-place">{place}</span>
            <span className="p-year">{year}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Featured() {
  return (
    <section className="sec wrap" id="featured">
      <SectionHead index="02" title="精选" tag="SELECTED WORK" />
      <div className="feat-grid">
        <figure className="feat-main">
          <ElevationDrawing />
          <figcaption className="drawing-cap">
            <span>图 01 · 山脊美术馆立面</span>
            <span>松阳 · 文化 · 2023</span>
          </figcaption>
        </figure>
        <aside className="feat-side">
          <ArchivePanel />
        </aside>
      </div>
      <figure className="feat-wide">
        <PlanDrawing />
        <figcaption className="drawing-cap">
          <span>图 02 · 垂直庭院平面 1:200</span>
          <span>杭州 · 居住 · 2024</span>
        </figcaption>
      </figure>
    </section>
  )
}

/** 项目档案：检索、筛选与空状态，界面卡之一 */
function ArchivePanel() {
  return (
    <div className="archive">
      <p className="panel-title caps">项目档案</p>
      <Field label="检索" placeholder="项目名或地点" helper="六年来全部建成项目" />
      <div className="chip-row">
        <Chip variant="selected">全部</Chip>
        <Chip>居住</Chip>
        <Chip>文化</Chip>
        <Chip>办公</Chip>
      </div>
      <Empty className="archive-empty">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="6" y="6" width="32" height="32" />
          <path d="M6 22h32M22 6v32" />
          <rect x="26" y="10" width="8" height="8" fill="currentColor" stroke="none" />
        </svg>
        <p className="t-body">档案里没有这一页。</p>
        <Button variant="tonal" small>
          重置筛选
        </Button>
      </Empty>
    </div>
  )
}

const STEPS = [
  { num: '01', title: '测绘', text: '先画场地，不画想法。总图比例 1:500，等高线一根不省。' },
  { num: '02', title: '结构', text: '网格先于造型。柱距 8.4 米，层高 3.6 米，改动需要理由。' },
  { num: '03', title: '材料', text: '混凝土、木、白墙。第四种材料需要一整次例会来说服我们。' },
]

function Method() {
  return (
    <section className="sec wrap" id="method">
      <SectionHead index="03" title="方法" tag="METHOD" />
      <div className="method-grid">
        {STEPS.map(({ num, title, text }) => (
          <div className="method-col" key={num}>
            <span className="method-num">{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/** 在建项目进度：标签页、表格、进度与导出，界面卡之二 */
function SiteReport() {
  return (
    <section className="sec wrap" id="site">
      <SectionHead index="04" title="现场" tag="SITE REPORT" />
      <div className="office-panel">
        <header className="panel-head">
          <p className="panel-title caps">在建项目进度</p>
          <label className="panel-filter">
            <Switch defaultChecked aria-label="只看在建项目" />
            <span className="t-caption">只看在建</span>
          </label>
        </header>
        <Tabs className="panel-tabs" items={['全部', '在建', '已建成']} />
        <Table
          head={['项目', '地点', '阶段', '更新']}
          body={[
            ['垂直庭院', '杭州', '内装', '周四'],
            ['山脊美术馆', '松阳', '机电调试', '周一'],
            ['折线住宅', '德清', '结构', '昨天'],
          ]}
        />
        <footer className="panel-foot">
          <div className="panel-progress">
            <span className="t-caption">垂直庭院 · 内装阶段</span>
            <Progress value={72} />
          </div>
          <Button small>导出周报</Button>
          <Toast className="panel-toast">周报已生成</Toast>
        </footer>
      </div>
    </section>
  )
}

function Quote() {
  return (
    <section className="sec wrap" id="voice">
      <SectionHead index="05" title="业主说" tag="CLIENT" />
      <figure className="quote">
        <blockquote>施工到一半想改一扇门，他们先给我看网格，再谈钱。</blockquote>
        <figcaption>
          <Avatar>陈</Avatar>
          <span>垂直庭院业主 · 2024 年交付</span>
        </figcaption>
      </figure>
    </section>
  )
}

/** 预约：提示、输入、复选与主按钮，界面卡之三 */
function Contact() {
  return (
    <section className="sec wrap" id="contact">
      <SectionHead index="06" title="联系" tag="CONTACT" />
      <div className="contact-grid">
        <div className="contact-copy">
          <h2 className="contact-title">预约一次工作室参观。</h2>
          <p>每周五下午开放。带上场地照片和预算区间，其余的我们画在网格上。</p>
          <dl className="contact-facts">
            <div>
              <dt className="caps">地址</dt>
              <dd>杭州市西湖区转塘街道象山艺术公社 3 幢 203</dd>
            </div>
            <div>
              <dt className="caps">邮件</dt>
              <dd>studio@atelier-null.cn</dd>
            </div>
            <div>
              <dt className="caps">开放</dt>
              <dd>每周五 14:00 – 18:00</dd>
            </div>
          </dl>
        </div>
        <div className="booking">
          <Alert tone="info">下次开放日：12 月 19 日（周五）14:00</Alert>
          <Field label="称呼" placeholder="怎么称呼你" />
          <Field label="邮箱" type="email" placeholder="name@example.com" helper="只用于确认这一次预约" />
          <Check type="checkbox">这是我第一次来工作室</Check>
          <Button className="booking-cta">预约参观</Button>
          <p className="t-caption booking-note">预约在两个工作日内确认。</p>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="foot-brand">
          <span className="brand-mark" aria-hidden="true" />
          <p className="foot-name">零度建筑 ATELIER NULL</p>
          <p className="t-caption">网格、无衬线、红黑白。</p>
        </div>
        <div className="foot-col">
          <p className="caps">工作室</p>
          <p className="t-caption">
            杭州市西湖区转塘街道
            <br />
            象山艺术公社 3 幢 203
          </p>
        </div>
        <div className="foot-col">
          <p className="caps">联络</p>
          <ul className="t-caption">
            <li>
              <a href="mailto:studio@atelier-null.cn">studio@atelier-null.cn</a>
            </li>
            <li>
              <a href="#projects">项目档案</a>
            </li>
            <li>
              <a href="#contact">招聘：建筑师一名</a>
            </li>
          </ul>
        </div>
        <div className="foot-col">
          <p className="caps">索引</p>
          <ul className="t-caption">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="colophon wrap t-caption">© 2026 零度建筑 · 本页按 12 栏网格排印</p>
    </footer>
  )
}

/* 小图标 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}

/* 图纸：大幅内联 SVG，本风格的视觉锚点 */

/** 图 01 · 山脊美术馆立面：墨黑塔楼、白色展厅、台阶，塔楼上一扇红色的窗 */
function ElevationDrawing() {
  return (
    <svg
      className="drawing"
      viewBox="0 0 1180 740"
      role="img"
      aria-label="山脊美术馆立面图：墨黑塔楼与白色展厅立在网格底纹上，塔楼高处有一扇红色的窗，台阶通向入口"
    >
      {/* 12 栏网格底纹 */}
      <g stroke={GRAY_FILL} strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={40 + (i * 1100) / 12} y1="40" x2={40 + (i * 1100) / 12} y2="676" />
        ))}
        <line x1="40" y1="80" x2="1140" y2="80" />
        <line x1="40" y1="360" x2="1140" y2="360" />
      </g>

      {/* 地面与地坪阴影线 */}
      <rect x="40" y="676" width="1100" height="5" fill={INK} />
      <g stroke={GRAY_FILL} strokeWidth="2">
        {Array.from({ length: 28 }, (_, i) => (
          <line key={i} x1={64 + i * 40} y1="681" x2={48 + i * 40} y2="700" />
        ))}
      </g>

      {/* 塔楼：墨黑体块 + 悬挑 + 红色高窗 */}
      <rect x="130" y="184" width="190" height="492" fill={INK} />
      <rect x="130" y="120" width="470" height="64" fill={INK} />
      <rect x="196" y="300" width="56" height="56" fill={RED} />

      {/* 展厅：白色长箱，竖向遮阳片 */}
      <rect x="320" y="340" width="560" height="336" fill={WHITE} stroke={INK} strokeWidth="2" />
      <g stroke={GRAY_FILL} strokeWidth="6">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={360 + i * 40} y1="352" x2={360 + i * 40} y2="664" />
        ))}
      </g>
      <rect x="320" y="640" width="560" height="36" fill={GRAY_FILL} />

      {/* 台阶与门房 */}
      <g fill={WHITE} stroke={INK} strokeWidth="2">
        <rect x="896" y="634" width="48" height="42" />
        <rect x="908" y="606" width="36" height="28" />
        <rect x="920" y="578" width="24" height="28" />
        <rect x="952" y="556" width="188" height="120" />
      </g>
      <rect x="1032" y="606" width="30" height="70" fill={INK} />

      {/* 指北针与人 */}
      <circle cx="1102" cy="86" r="18" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M1102 74l7 20-7-5-7 5z" fill={INK} />
      <circle cx="866" cy="640" r="5" fill={INK} />
      <rect x="863" y="648" width="6" height="28" fill={INK} />
    </svg>
  )
}

/** 图 02 · 垂直庭院平面：墨黑墙体、家具与水庭，入口处一扇红色的门 */
function PlanDrawing() {
  return (
    <svg
      className="drawing"
      viewBox="0 0 920 620"
      role="img"
      aria-label="垂直庭院平面图：墨黑墙体围出房间，灰白家具与一方水庭，红色的门扇在入口处开启"
    >
      {/* 尺寸线 */}
      <g stroke={GRAY_LINE} strokeWidth="2">
        <line x1="60" y1="32" x2="860" y2="32" />
        <line x1="60" y1="24" x2="60" y2="40" />
        <line x1="860" y1="24" x2="860" y2="40" />
      </g>

      {/* 外墙 */}
      <rect x="60" y="60" width="800" height="480" fill="none" stroke={INK} strokeWidth="10" />

      {/* 内墙 */}
      <rect x="396" y="55" width="10" height="260" fill={INK} />
      <rect x="55" y="310" width="350" height="10" fill={INK} />
      <rect x="500" y="310" width="365" height="10" fill={INK} />

      {/* 水庭 */}
      <rect x="520" y="120" width="280" height="150" fill={WHITE} stroke={INK} strokeWidth="2" />
      <g stroke={GRAY_FILL} strokeWidth="2">
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1="532" y1={136 + i * 20} x2="788" y2={136 + i * 20} />
        ))}
      </g>

      {/* 家具：床、方桌与座椅 */}
      <g stroke={INK} strokeWidth="2">
        <rect x="110" y="380" width="150" height="90" fill={GRAY_FILL} />
        <rect x="110" y="380" width="40" height="90" fill={WHITE} />
        <rect x="300" y="396" width="70" height="70" fill={GRAY_FILL} />
        <rect x="278" y="404" width="14" height="14" fill={PAPER} />
        <rect x="378" y="404" width="14" height="14" fill={PAPER} />
        <rect x="278" y="444" width="14" height="14" fill={PAPER} />
        <rect x="378" y="444" width="14" height="14" fill={PAPER} />
      </g>

      {/* 庭院中的树：平面图画法，圆加十字 */}
      <g stroke={INK} strokeWidth="2" fill="none">
        <circle cx="660" cy="420" r="48" />
        <path d="M612 420h96M660 372v96" />
      </g>

      {/* 底墙留出门洞，红门扇与开启弧线 */}
      <rect x="55" y="535" width="505" height="10" fill={INK} />
      <rect x="650" y="535" width="215" height="10" fill={INK} />
      <rect x="555" y="450" width="10" height="90" fill={RED} />
      <path d="M560 450 A90 90 0 0 1 650 540" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 6" />
    </svg>
  )
}
