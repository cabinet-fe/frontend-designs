import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Chip, Empty, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#works', label: '作品' },
  { href: '#method', label: '方法' },
  { href: '#archive', label: '档案' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#contact', label: '联络' }

const KINDS = ['全部', '品牌', '界面', '印刷']

const WORKS = [
  { no: '01', title: '留白', kind: '品牌', year: '2025', note: '一家独立出版社的识别与字体系统' },
  { no: '02', title: '夜间阅读', kind: '界面', year: '2024', note: '只在做梦前使用的阅读应用' },
  { no: '03', title: '六把椅子', kind: '印刷', year: '2024', note: '家具工坊的产品目录' },
  { no: '04', title: '室内气候', kind: '品牌', year: '2023', note: '一面会呼吸的墙的图形' },
  { no: '05', title: '折页', kind: '印刷', year: '2023', note: '茶叶品牌的包装结构' },
  { no: '06', title: '静物', kind: '界面', year: '2022', note: '给自己用的工作台' },
]

const ARCHIVE = [
  ['01', '留白', '品牌', '2025', '已完成'],
  ['02', '夜间阅读', '界面', '2024', '已完成'],
  ['03', '六把椅子', '印刷', '2024', '已完成'],
  ['04', '室内气候', '品牌', '2023', '进行中'],
  ['05', '折页', '印刷', '2023', '已完成'],
  ['06', '静物', '界面', '2022', '已完成'],
]

export default function Example() {
  const [kind, setKind] = useState(0)
  const shown = WORKS.filter((work) => kind === 0 || work.kind === KINDS[kind])
  return (
    <article data-surface data-style="noir-atelier">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            静物工作室
          </a>
          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <Button href={CTA.href} variant="ghost" className="nav-cta">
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
          <div className="hero-copy">
            <p className="index">Studio · 自二〇一八</p>
            <h1>少做一点，做准一点。</h1>
            <p className="t-lede">静物工作室是一家三人的独立设计工作室。我们做品牌、界面与印刷品，每季只接两个项目。</p>
            <Button href="#works" variant="secondary">
              查看作品
            </Button>
          </div>
          <svg className="plate" viewBox="0 0 320 320" fill="none" aria-hidden="true">
            <circle cx="160" cy="160" r="120" />
            <path d="M40 160h240" />
            <path d="M160 40v240" />
            <rect x="196" y="196" width="84" height="84" />
            {Array.from({ length: 6 }, (_, row) =>
              Array.from({ length: 6 }, (_, col) => <circle key={`${row}-${col}`} className="dot" cx={52 + col * 12} cy={216 + row * 12} r="1" />),
            )}
          </svg>
        </section>

        <section className="wrap block" id="works">
          <div className="block-head">
            <h2 className="index">Selected works</h2>
            <Tabs items={KINDS} value={kind} onChange={setKind} />
          </div>
          <ol className="works">
            {shown.map((work) => (
              <li key={work.no} className="work">
                <span className="work-no">{work.no}</span>
                <div className="work-main">
                  <h3>{work.title}</h3>
                  <p className="t-caption">{work.note}</p>
                </div>
                <span className="work-kind">{work.kind}</span>
                <span className="work-year">{work.year}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap block" id="method">
          <div className="method">
            <p className="index">Method</p>
            <h2>三件事，按顺序做。</h2>
            <div className="steps">
              <div>
                <span className="step-no">01</span>
                <h3>先看，不动手</h3>
                <p>前两周只读资料、见人、逛现场，不出任何方案。</p>
                <Progress value={100} tone="neutral" />
              </div>
              <div>
                <span className="step-no">02</span>
                <h3>只提一个方向</h3>
                <p>我们会给出一个方向，而不是三个备选；如果你不认同，我们就从头再来。</p>
                <Progress value={64} tone="neutral" />
              </div>
              <div>
                <span className="step-no">03</span>
                <h3>陪到落地</h3>
                <p>印刷在场、上线跟进，直到作品真正被使用。</p>
                <Progress value={32} tone="neutral" />
              </div>
            </div>
          </div>
        </section>

        <section className="wrap block" id="archive">
          <div className="archive">
            <p className="index">Archive</p>
            <h2>档案</h2>
            <Card className="archive-table">
              <Table head={['编号', '项目', '类别', '年份', '状态']} body={ARCHIVE} />
            </Card>
            <div className="archive-side">
              <Chip variant="selected">进行中</Chip>
              <Chip>已完成</Chip>
              <Chip variant="highlight">本季关闭</Chip>
              <Alert tone="info">二〇二六年春季档期已满，秋季起可预约。</Alert>
              <Empty>
                <svg viewBox="0 0 48 48" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                  <rect x="8" y="8" width="32" height="32" />
                  <path d="M8 24h32M24 8v32" />
                </svg>
                <span>更早的档案正在整理。</span>
              </Empty>
            </div>
          </div>
        </section>

        <section className="wrap block" id="contact">
          <div className="contact">
            <div>
              <p className="index">Contact</p>
              <h2>有想做的事，写一封信。</h2>
              <p>请在信里说清楚三件事：这是什么、给谁用、希望什么时候用上。</p>
              <Toast>通常在五个工作日内回复</Toast>
            </div>
            <form onSubmit={(event) => event.preventDefault()}>
              <Field label="称呼" placeholder="怎么称呼你" />
              <Field label="项目" placeholder="一句话说明" />
              <Field label="期望时间" placeholder="例如明年春天" />
              <div className="contact-row">
                <Switch defaultChecked aria-label="可以先见一面" />
                <span>可以先见一面，再决定要不要合作</span>
              </div>
              <Button type="submit">发送</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>静物工作室</span>
        <span className="t-caption">版式示意 · 作品与信息均为虚构</span>
      </footer>
    </article>
  )
}
