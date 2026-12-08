import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#exhibitors', label: '参展' },
  { href: '#sessions', label: '场次' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#tickets', label: '买票' }

const DAYS = ['周五', '周六', '周日']

const EXHIBITORS = [
  { no: 'A-01', name: '慢印社', kind: '手帐与手册', day: '周五', note: '现场用孔版机印封面，可以自己摇一把。' },
  { no: 'A-03', name: '夜航电台', kind: '音乐与声音', day: '周五', note: '把电台节目印成可以翻的杂志。' },
  { no: 'B-02', name: '纸老虎工作室', kind: '海报与版画', day: '周六', note: '只印两种颜色，但每一张都不一样。' },
  { no: 'B-07', name: '半页书店', kind: '独立出版', day: '周六', note: '带来的书都只有半页大，可以拼起来读。' },
  { no: 'C-04', name: '三色印刷所', kind: '印刷演示', day: '周日', note: '把一台旧机器搬到了现场，下午演示走纸。' },
  { no: 'C-09', name: '河边漫画组', kind: '漫画与 zine', day: '周日', note: '四个人画的同一座桥，印在一本册子里。' },
]

const SESSIONS = [
  ['13:00', '现场印刷演示', '中庭', '不限'],
  ['15:00', '装订工作坊', '二楼教室', '12 人'],
  ['17:30', '出版人对谈', '小剧场', '40 人'],
  ['19:00', '夜市与放映', '庭院', '不限'],
]

export default function Example() {
  const [day, setDay] = useState(0)
  const shown = EXHIBITORS.filter((exhibitor) => exhibitor.day === DAYS[day])
  return (
    <article data-surface data-style="risograph">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            纸市
            <span>艺术书展</span>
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
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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
          <div className="poster">
            <div className="overprint" aria-hidden="true">
              <i className="ink ink-pink" />
              <i className="ink ink-blue" />
              <i className="halftone" />
            </div>
            <div className="poster-copy">
              <p className="tag">Paper Fair · No. 07 · 三天</p>
              <h1>
                印出来
                <br />
                的东西
                <br />
                不完美
              </h1>
              <p className="t-lede">纸市艺术书展：三十六个参展单元、一台旧孔版机、三天。所有东西都是印出来的，边缘都有点没对准。</p>
              <div className="actions">
                <Button href="#tickets">买三日票</Button>
                <Button variant="secondary" href="#exhibitors">
                  看参展名单
                </Button>
              </div>
            </div>
            <span className="regmark rm-tl" aria-hidden="true" />
            <span className="regmark rm-br" aria-hidden="true" />
          </div>
        </section>

        <section className="wrap block" id="exhibitors">
          <div className="block-head">
            <div>
              <p className="tag">Exhibitors</p>
              <h2>谁来了</h2>
            </div>
            <Tabs items={DAYS} value={day} onChange={setDay} />
          </div>
          <div className="grid">
            {shown.map((exhibitor) => (
              <Card key={exhibitor.no} className="exhibitor">
                <span className="no">{exhibitor.no}</span>
                <h3>{exhibitor.name}</h3>
                <Chip>{exhibitor.kind}</Chip>
                <p>{exhibitor.note}</p>
                <span className="day">{exhibitor.day} · 全天</span>
              </Card>
            ))}
          </div>
        </section>

        <section className="wrap block" id="sessions">
          <div className="sessions">
            <div className="sessions-copy">
              <p className="tag">Sessions</p>
              <h2>每天都能上手。</h2>
              <p>工作坊名额有限，到现场先取号；对谈与放映不需要另外买票。</p>
              <Alert tone="info">装订工作坊每次十二人，材料用完即止。</Alert>
              <div className="chips">
                <Chip variant="selected">无需预约</Chip>
                <Chip variant="highlight">现场取号</Chip>
                <Chip>已满</Chip>
              </div>
            </div>
            <Card className="sessions-table">
              <Table head={['时间', '活动', '地点', '名额']} body={SESSIONS} />
              <div className="bar">
                <span className="t-caption">早鸟三日票</span>
                <Progress value={72} />
              </div>
              <div className="bar">
                <span className="t-caption">装订工作坊</span>
                <Progress value={100} tone="neutral" />
              </div>
            </Card>
          </div>
        </section>

        <section className="wrap block" id="tickets">
          <div className="tickets">
            <div className="tickets-copy">
              <p className="tag">Tickets</p>
              <h2>三日票，一张纸。</h2>
              <p>票是用孔版机印的，每种票一个颜色。留邮箱，开票那天通知你。</p>
            </div>
            <form onSubmit={(event) => event.preventDefault()}>
              <Field label="邮箱" type="email" placeholder="you@example.com" />
              <Field label="想去的日子" placeholder="周五、周六或周日" />
              <div className="opts">
                <Check type="checkbox" defaultChecked>
                  同时订阅参展名单
                </Check>
                <div className="opt">
                  <Switch defaultChecked aria-label="需要无障碍入场协助" />
                  <span>需要无障碍入场协助</span>
                </div>
              </div>
              <Button type="submit">开票时通知我</Button>
            </form>
          </div>
        </section>

        <section className="wrap colophon">
          <p className="tag">Colophon</p>
          <p>本页由两种专色印成：荧光粉与钴蓝。网点 6pt，纸张为再生米白，套印允许 4px 以内的错位。</p>
          <div className="swatches" aria-hidden="true">
            <i className="sw sw-pink" />
            <i className="sw sw-blue" />
            <i className="sw sw-mix" />
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span className="brand">
          纸市<span>艺术书展</span>
        </span>
        <span className="t-caption">版式示意 · 参展单元与场次均为虚构</span>
      </footer>
    </article>
  )
}
