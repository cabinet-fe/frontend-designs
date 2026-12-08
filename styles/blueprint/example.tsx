import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#drawings', label: '图纸' },
  { href: '#index', label: '项目索引' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#inquiry', label: '预约看图' }

const SHEETS = [
  { no: 'A-101', name: '临水书房', scale: '1:100', stage: '施工图' },
  { no: 'A-102', name: '北坡茶室', scale: '1:50', stage: '施工图' },
  { no: 'A-103', name: '半山工坊', scale: '1:200', stage: '已校核' },
]

const SETS = [
  { name: '方案图', note: '总平面、体量推演与场地剖面。', progress: 100 },
  { name: '施工图', note: '平面、立面、剖面与门窗表。', progress: 72 },
  { name: '节点大样', note: '檐口、扶手与基础做法。', progress: 38 },
]

const PROJECTS = [
  ['A-01', '临水书房', '湖岸北坡', '1:100', '施工图'],
  ['A-02', '北坡茶室', '旧城巷内', '1:50', '施工图'],
  ['A-03', '半山工坊', '山麓林地', '1:200', '已校核'],
  ['A-04', '折墙住宅', '河湾台地', '1:100', '方案图'],
  ['A-05', '廊下亭', '社区公园', '1:20', '节点大样'],
]

export default function Example() {
  const [set, setSet] = useState(1)
  return (
    <article data-surface data-style="blueprint">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true" />
            衡川建筑事务所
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
          <div className="titleblock">
            <div>
              <span className="tb-key">Project</span>
              <span className="tb-val">衡川建筑事务所 · 项目档案</span>
            </div>
            <div>
              <span className="tb-key">Drawing No.</span>
              <span className="tb-val">HC-2026-004</span>
            </div>
            <div>
              <span className="tb-key">Scale</span>
              <span className="tb-val">1:100</span>
            </div>
            <div>
              <span className="tb-key">Stage</span>
              <span className="tb-val">施工图</span>
            </div>
          </div>

          <figure className="sheet">
            <svg className="plan" viewBox="0 0 700 440" fill="none" role="img" aria-label="临水书房平面图线稿，带轴号与尺寸标注">
              {/* 轴网 */}
              <g className="aux">
                <path d="M80 40v360M360 40v360M660 40v360" strokeDasharray="6 6" />
                <path d="M60 60h620M60 240h620M60 400h620" strokeDasharray="6 6" />
              </g>
              <g className="axis">
                {['1', '2', '3'].map((n, i) => (
                  <g key={n}>
                    <circle cx={[80, 360, 660][i]} cy="22" r="12" />
                    <text x={[80, 360, 660][i]} y="26" textAnchor="middle">{n}</text>
                  </g>
                ))}
                {['A', 'B', 'C'].map((n, i) => (
                  <g key={n}>
                    <circle cx="30" cy={[60, 240, 400][i]} r="12" />
                    <text x="30" y={[64, 244, 404][i]} textAnchor="middle">{n}</text>
                  </g>
                ))}
              </g>
              {/* 墙体 */}
              <g className="wall">
                <path d="M80 60h280M380 60h280" />
                <path d="M80 60v180M80 270v130" />
                <path d="M660 60v170M660 230v170" />
                <path d="M80 400h280M380 400h280" />
                <path d="M360 60v130M360 210v-20" />
                <path d="M360 240h120M500 240h160" />
              </g>
              {/* 门扇与开启线 */}
              <g className="aux">
                <path d="M360 190a30 30 0 0 1 30 30" />
                <path d="M360 190h30" />
                <path d="M480 240a30 30 0 0 1 30-30" />
                <path d="M480 240v-30" />
              </g>
              {/* 窗 */}
              <g className="window">
                <path d="M150 56h80M150 64h80" />
                <path d="M450 396h120M450 404h120" />
              </g>
              {/* 房间名 */}
              <g className="room">
                <text x="200" y="160">工作室</text>
                <text x="200" y="330">茶室</text>
                <text x="470" y="140">书房</text>
                <text x="520" y="330">庭院</text>
              </g>
              {/* 尺寸标注 */}
              <g className="dim">
                <path d="M80 424h580M80 418v12M360 418v12M660 418v12" />
                <text x="220" y="418" textAnchor="middle">14 000</text>
                <text x="510" y="418" textAnchor="middle">15 000</text>
                <path d="M684 60v340M678 60h12M678 240h12M678 400h12" />
                <text x="690" y="150" textAnchor="middle" transform="rotate(90 690 150)">9 000</text>
                <text x="690" y="320" textAnchor="middle" transform="rotate(90 690 320)">8 000</text>
              </g>
            </svg>
            <figcaption className="sheet-foot">
              <span className="scalebar" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>0</span>
              <span>2</span>
              <span>4 m</span>
              <span className="north" aria-hidden="true">
                N
                <svg viewBox="0 0 12 16" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M6 14V2M6 2L2 7M6 2l4 5" />
                </svg>
              </span>
            </figcaption>
          </figure>

          <div className="hero-copy">
            <p className="eyebrow">Project Archive / 项目档案</p>
            <h1>把每一根线，画在它该在的位置上。</h1>
            <p className="t-lede">这是衡川建筑事务所的图纸档案：每一个项目都按图号归档，带比例、轴号与尺寸，随时可以摊开复核。</p>
            <div className="actions">
              <Button href="#drawings">查看图纸</Button>
              <Button variant="secondary" href="#index">
                项目索引
              </Button>
            </div>
            <dl className="facts">
              <div>
                <dt>归档项目</dt>
                <dd>5</dd>
              </div>
              <div>
                <dt>图纸阶段</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt>比例范围</dt>
                <dd>1:20–1:200</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="wrap block" id="drawings">
          <div className="sec-head">
            <h2>图纸集</h2>
            <span className="sec-no">Sheet Set · HC-2026-004</span>
          </div>
          <Tabs items={SETS.map(({ name }) => name)} value={set} onChange={setSet} />
          <p className="set-note">{SETS[set].note}</p>
          <div className="set-bar">
            <span className="t-caption">出图进度</span>
            <Progress value={SETS[set].progress} />
            <span className="t-caption">{SETS[set].progress}%</span>
          </div>

          <div className="drawings">
            {SHEETS.map((sheet, i) => (
              <Card key={sheet.no} className="dwg">
                <svg viewBox="0 0 200 120" fill="none" aria-hidden="true">
                  <path d="M12 12h176v96H12z" />
                  {i === 0 && <path d="M12 60h176M100 12v96M100 60h88" />}
                  {i === 1 && <path d="M12 100l44-60 44 60M100 100l40-48 48 48" />}
                  {i === 2 && <path d="M12 96h176M40 96V52h48v44M120 96V36h44v60" />}
                  <path className="accent" d="M12 110h60M12 106v8M72 106v8" />
                </svg>
                <div className="dwg-title">
                  <span>
                    {sheet.no} · {sheet.name}
                  </span>
                  <span>
                    {sheet.scale} / {sheet.stage}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="wrap block" id="index">
          <div className="sec-head">
            <h2>项目索引</h2>
            <span className="sec-no">Index · Rev. C</span>
          </div>
          <div className="index-grid">
            <Card className="index-table">
              <Table head={['图号', '项目', '地点', '比例', '阶段']} body={PROJECTS} />
            </Card>
            <aside className="index-aside">
              <h3>修订记录</h3>
              <Alert tone="info">A-03 半山工坊已于本周完成校核，可对外提供 PDF。</Alert>
              <Alert tone="danger">A-05 廊下亭的节点大样仍待结构专业会签，暂勿用于施工。</Alert>
              <div className="chips">
                <Chip variant="selected">已校核</Chip>
                <Chip>施工图</Chip>
                <Chip variant="highlight">待会签</Chip>
              </div>
            </aside>
          </div>
        </section>

        <section className="wrap block" id="inquiry">
          <Card className="inquiry">
            <div className="inquiry-copy">
              <p className="eyebrow">Visit / 预约看图</p>
              <h2>到图室来，摊开看。</h2>
              <p>图纸只在图室内提供纸质版本。留下联系方式与想看的项目，我们会回复可到访的时段。</p>
            </div>
            <form className="inquiry-form" onSubmit={(event) => event.preventDefault()}>
              <Field label="称呼" placeholder="怎么称呼你" helper="只用于到访登记" />
              <Field label="想看的项目" placeholder="例如 A-01 临水书房" />
              <Switch defaultChecked aria-label="需要纸质图册" />
              <span className="switch-note">同时准备纸质图册</span>
              <Button type="submit">提交预约</Button>
            </form>
          </Card>
        </section>
      </main>

      <footer className="footer wrap">
        <span>衡川建筑事务所 · 图室</span>
        <span className="t-caption">图号 HC-2026-004 · 比例 1:100 · 仅作版式示意</span>
      </footer>
    </article>
  )
}
