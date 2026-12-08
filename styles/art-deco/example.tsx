import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#programme', label: '演出季' },
  { href: '#seats', label: '座区' },
  { href: '#lounge', label: '酒廊' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#reserve', label: '预订座席' }

// 日冕：25 道射线沿整座半圆等角展开，从内圈（半径 56）射到外圈（半径 128），圆心在 (240, 130)
const RAYS = Array.from({ length: 25 }, (_, i) => {
  const angle = (Math.PI * (24 - i)) / 24
  return { x1: 240 + Math.cos(angle) * 56, y1: 130 - Math.sin(angle) * 56, x2: 240 + Math.cos(angle) * 128, y2: 130 - Math.sin(angle) * 128 }
})

const PROGRAMME = {
  0: [
    ['11.13 周五', '夜曲与香槟', '大堂厅', '20:00'],
    ['11.20 周五', '四重奏的黄昏', '廊下厅', '19:30'],
    ['11.27 周五', '手风琴之夜', '大堂厅', '20:00'],
    ['12.04 周五', '月桂合唱团', '大堂厅', '19:00'],
  ],
  1: [
    ['11.15 周日', '公开彩排', '大堂厅', '15:00'],
    ['11.22 周日', '乐手对谈', '廊下厅', '16:00'],
    ['11.29 周日', '唱片欣赏会', '地下酒廊', '17:00'],
  ],
}

const TIERS = [
  { name: '大堂座', price: '¥ 280', note: '正对舞台，两层挑高，金线穹顶下最完整的声音。', seats: '余座充足' },
  { name: '廊下座', price: '¥ 180', note: '侧廊二级台阶，俯视全场，适合独自来听。', seats: '余座紧张' },
  { name: '包厢', price: '¥ 680', note: '四座独立包厢，含一瓶香槟与专属侍应。', seats: '仅剩两间' },
]

export default function Example() {
  const [tab, setTab] = useState(0)
  return (
    <article data-surface data-style="art-deco">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            <span className="brand-en">The Laurel</span>
            <span className="brand-cn">月桂酒店</span>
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
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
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
          <div className="hero-frame">
            <svg className="sunburst" viewBox="0 0 480 132" fill="none" aria-hidden="true">
              {RAYS.map((ray, i) => (
                <path key={i} d={`M${ray.x1.toFixed(1)} ${ray.y1.toFixed(1)}L${ray.x2.toFixed(1)} ${ray.y2.toFixed(1)}`} />
              ))}
              <path d="M112 130a128 128 0 0 1 256 0" />
              <path d="M136 130a104 104 0 0 1 208 0" />
              <path d="M184 130a56 56 0 0 1 112 0" />
            </svg>
            <p className="eyebrow">
              <span>Season Programme</span>
              <span>二〇二六冬</span>
            </p>
            <h1>夜曲与香槟</h1>
            <p className="t-lede">每个周末的入夜之后，大堂厅的灯会调暗一档，乐队在金线穹顶下开始第一首曲子。</p>
            <div className="actions">
              <Button href="#programme">查看演出季</Button>
              <Button variant="secondary" href="#reserve">
                预订座席
              </Button>
            </div>
          </div>
        </section>

        <div className="divider wrap" aria-hidden="true">
          <i />
          <span />
          <i />
        </div>

        <section className="wrap block" id="programme">
          <div className="sec-head">
            <p className="eyebrow">Programme</p>
            <h2>本季演出</h2>
            <p className="t-caption">演出时长约九十分钟，含一次中场。</p>
          </div>
          <Tabs items={['音乐会', '彩排与活动']} value={tab} onChange={setTab} />
          <Card className="programme">
            <Table head={['日期', '演出', '厅', '开场']} body={PROGRAMME[tab as 0 | 1]} />
          </Card>
          <div className="chips">
            <Chip variant="selected">周五晚场</Chip>
            <Chip>周日下午</Chip>
            <Chip variant="highlight">会员优先</Chip>
          </div>
        </section>

        <div className="divider wrap" aria-hidden="true">
          <i />
          <span />
          <i />
        </div>

        <section className="wrap block" id="seats">
          <div className="sec-head">
            <p className="eyebrow">Seating</p>
            <h2>三种座区</h2>
            <p className="t-caption">所有座区都含一杯迎宾酒。</p>
          </div>
          <div className="tiers">
            {TIERS.map((tier) => (
              <Card key={tier.name} className="tier">
                <svg className="tier-top" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0.5 21.5v-8h18v-7h18v-6h27v6h18v7h18v8z" vectorEffect="non-scaling-stroke" />
                </svg>
                <h3>{tier.name}</h3>
                <p className="price">{tier.price}</p>
                <p className="t-caption">{tier.note}</p>
                <div className="tier-foot">
                  <Chip variant={tier.seats === '余座充足' ? 'highlight' : 'default'}>{tier.seats}</Chip>
                  <Progress value={tier.name === '包厢' ? 92 : tier.name === '廊下座' ? 72 : 38} tone="accent" />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <div className="divider wrap" aria-hidden="true">
          <i />
          <span />
          <i />
        </div>

        <section className="wrap block" id="lounge">
          <div className="lounge">
            <div className="lounge-copy">
              <p className="eyebrow">Lounge</p>
              <h2>地下酒廊</h2>
              <p>演出结束后，酒廊再营业一小时。酒单只有十二款，每一款都以一段曲子命名。</p>
              <dl className="hours">
                <div>
                  <dt>周二至周四</dt>
                  <dd>18:00 – 24:00</dd>
                </div>
                <div>
                  <dt>周五至周六</dt>
                  <dd>18:00 – 02:00</dd>
                </div>
                <div>
                  <dt>周日</dt>
                  <dd>16:00 – 23:00</dd>
                </div>
              </dl>
            </div>
            <Card className="lounge-card">
              <h3>演出前晚餐</h3>
              <p className="t-caption">在廊下厅用餐，开演前十分钟由侍应引至座位。</p>
              <div className="lounge-row">
                <Switch defaultChecked aria-label="加订演出前晚餐" />
                <span>加订演出前晚餐</span>
              </div>
              <div className="lounge-row">
                <Switch aria-label="需要素食" />
                <span>需要素食</span>
              </div>
              <Alert tone="info">着装建议：晚间请避免运动装与拖鞋。</Alert>
            </Card>
          </div>
        </section>

        <div className="divider wrap" aria-hidden="true">
          <i />
          <span />
          <i />
        </div>

        <section className="wrap block" id="reserve">
          <div className="sec-head">
            <p className="eyebrow">Reservation</p>
            <h2>预订座席</h2>
            <p className="t-caption">留下称呼与场次，礼宾会在当日回复。</p>
          </div>
          <Card className="reserve">
            <form onSubmit={(event) => event.preventDefault()}>
              <Field label="称呼" placeholder="怎么称呼您" />
              <Field label="场次" placeholder="例如 11.13 夜曲与香槟" helper="可写多个场次" />
              <Field label="人数" placeholder="2" />
              <Button type="submit">提交预订</Button>
            </form>
          </Card>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="divider" aria-hidden="true">
          <i />
          <span />
          <i />
        </div>
        <p className="brand-en">The Laurel</p>
        <p className="brand-cn">月桂酒店 · 演出季</p>
        <p className="t-caption">版式示意，演出信息仅作示例</p>
      </footer>
    </article>
  )
}
