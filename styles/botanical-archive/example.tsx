import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, FullscreenExit, Menu, Progress, Skeleton, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#catalogue', label: '编目' },
  { href: '#sheets', label: '标本卡' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#visit', label: '预约参观' }

const GROUPS = ['全部', '乔木', '草本', '蕨类']

/** 编目数据：cat 是分类页签过滤用的类群 */
const CATALOGUE = [
  { no: 'No. 0412', cn: '银杏', latin: 'Ginkgo biloba', place: '南山北坡', year: '1998', state: '已数字化', cat: '乔木' },
  { no: 'No. 0413', cn: '鹅掌楸', latin: 'Liriodendron chinense', place: '西谷', year: '1999', state: '已数字化', cat: '乔木' },
  { no: 'No. 0418', cn: '紫萁', latin: 'Osmunda japonica', place: '溪畔湿地', year: '2001', state: '编目中', cat: '蕨类' },
  { no: 'No. 0421', cn: '鸢尾', latin: 'Iris tectorum', place: '东台草地', year: '2003', state: '已数字化', cat: '草本' },
  { no: 'No. 0427', cn: '水杉', latin: 'Metasequoia glyptostroboides', place: '河湾', year: '2005', state: '已数字化', cat: '乔木' },
  { no: 'No. 0433', cn: '贯众', latin: 'Cyrtomium fortunei', place: '林下', year: '2008', state: '编目中', cat: '蕨类' },
]

const SHEETS = [
  { no: 'No. 0412', cn: '银杏', latin: 'Ginkgo biloba', part: '叶', draw: 'ginkgo' },
  { no: 'No. 0418', cn: '紫萁', latin: 'Osmunda japonica', part: '羽叶', draw: 'fern' },
  { no: 'No. 0421', cn: '鸢尾', latin: 'Iris tectorum', part: '花', draw: 'iris' },
]

/** 三张标本卡的小线稿 */
function SheetDrawing({ draw }: { draw: string }) {
  return (
    <svg className="drawing" viewBox="0 0 200 150" fill="none" aria-hidden="true">
      {draw === 'ginkgo' && (
        <>
          {/* 短枝带叶痕，三片扇形叶从顶端生出；叶片上缘有缺刻，叶脉二叉 */}
          <path d="M96 144c1-16 1-32 2-46M104 144c-1-16-1-32-2-46" />
          <path d="M97.6 108h4.8M97.1 118h5.8M96.7 128h6.6" />
          <path d="M100 98V78M100 98c-8 0-22-2-34-10M100 98c8 0 22-2 34-10" />
          {['translate(100 78)', 'translate(66 88) rotate(-50) scale(0.8)', 'translate(134 88) rotate(50) scale(0.8)'].map((at, i) => (
            <g key={i} transform={at}>
              <path d="M0 0C-9 -7-21 -15-32 -28C-23 -40-8 -39 0 -27C8 -39 23 -40 32 -28C21 -15 9 -7 0 0Z" />
              <path className="vein" d="M0 0L-26 -27M0 0L-15 -33M0 0V-29M0 0L15 -33M0 0L26 -27" />
            </g>
          ))}
        </>
      )}
      {draw === 'fern' && (
        <>
          <path d="M100 142C96 110 94 70 100 16" />
          {Array.from({ length: 9 }, (_, i) => {
            const y = 28 + i * 12
            const w = 46 - i * 3.4
            return (
              <g key={i}>
                <path d={`M${100 - i * 0.4} ${y}c-${w * 0.5} -6 -${w} -4 -${w} 6`} />
                <path d={`M${100 - i * 0.4} ${y + 4}c${w * 0.5} -6 ${w} -4 ${w} 6`} />
              </g>
            )
          })}
          <path d="M100 142C96 110 94 70 100 16" className="vein" />
        </>
      )}
      {draw === 'iris' && (
        <>
          <path d="M100 140c-2-30 0-58 0-80" />
          <path d="M100 60c-18-22-20-46-8-58 14 10 18 36 8 58z" />
          <path d="M100 60c18-22 20-46 8-58-14 10-18 36-8 58z" />
          <path d="M100 62c-30 4-48 22-52 40 22 4 44-12 52-40z" />
          <path d="M100 62c30 4 48 22 52 40-22 4-44-12-52-40z" />
          <path d="M100 62c-4 20-2 34 0 44" className="vein" />
        </>
      )}
    </svg>
  )
}

export default function Example() {
  const [group, setGroup] = useState(0)
  const shown = group === 0 ? CATALOGUE : CATALOGUE.filter((item) => item.cat === GROUPS[group])
  return (
    <article data-surface data-style="botanical-archive">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            南山植物标本馆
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
          <figure className="plate-frame">
            <svg className="plate" viewBox="0 0 380 460" fill="none" role="img" aria-label="带叶植物线稿，含叶、叶脉与花序的标注引线">
              <path d="M186 444c-6-92-12-186-8-274 2-42 6-84 12-118" />
              <path d="M182 392c-42-6-74-32-88-66 36 2 70 24 88 66z" />
              <path d="M184 338c42-8 72-36 84-70-36 4-68 28-84 70z" />
              <path d="M180 280c-40-4-70-28-84-62 34 2 66 22 84 62z" />
              <path d="M181 228c38-6 66-32 78-64-34 4-64 26-78 64z" />
              <path d="M178 176c-32-4-56-22-68-48 28 2 54 18 68 48z" />
              <path className="vein" d="M182 392c-30-20-56-42-86-64M184 338c30-22 56-44 82-66M180 280c-28-18-52-38-82-58M181 228c28-20 50-40 76-60M178 176c-22-14-42-30-66-46" />
              <path className="flower" d="M190 118c-10-14-8-30 4-40 10 12 10 28-4 40z" />
              <path className="flower" d="M190 118c14-10 30-8 40 4-12 10-28 10-40-4z" />
              <path className="flower" d="M190 118c-14-10-30-8-40 4 12 10 28 10 40-4z" />
              <circle className="flower" cx="190" cy="118" r="3" />
              <g className="leader">
                <path d="M94 326H36M268 268h84M96 248H36M208 96h84" />
              </g>
              <g className="anno">
                <text x="34" y="320">叶 · 互生</text>
                <text x="352" y="262" textAnchor="end">叶脉 · 羽状</text>
                <text x="34" y="242">叶缘 · 全缘</text>
                <text x="292" y="90" textAnchor="end">花序 · 顶生</text>
              </g>
              <text className="anno scale" x="186" y="456" textAnchor="middle">
                1 : 1
              </text>
            </svg>
          </figure>

          <div className="hero-copy">
            <p className="label">No. 0413 · 采集于 1999 · 西谷</p>
            <p className="latin">Herbarium Ser. 04</p>
            <h1>每一片叶子，都有自己的编号。</h1>
            <p className="t-lede">南山植物标本馆收藏着自上世纪中叶以来采集的腊叶标本。每一份都按科属编目，带采集地、年份与学名，可以逐条检索。</p>
            <div className="actions">
              <Button href="#catalogue">检索馆藏</Button>
              <Button variant="secondary" href="#visit">
                预约参观
              </Button>
            </div>
          </div>
        </section>

        <section className="wrap block" id="catalogue">
          <div className="block-head">
            <div>
              <p className="label">Catalogue · 馆藏编目</p>
              <h2>编目表</h2>
            </div>
            <Tabs items={GROUPS} value={group} onChange={setGroup} />
          </div>
          <Card className="catalogue">
            <Table
              head={['编号', '中文名', '学名', '采集地', '年份', '状态']}
              body={shown.map(({ no, cn, latin, place, year, state }) => [no, cn, latin, place, year, state])}
            />
          </Card>
          <div className="chips">
            <Chip variant="selected">已数字化</Chip>
            <Chip>编目中</Chip>
            <Chip variant="highlight">待修补</Chip>
            <span className="t-caption">本页共 {shown.length} 条记录。</span>
          </div>
        </section>

        <section className="wrap block" id="sheets">
          <div className="block-head">
            <div>
              <p className="label">Specimen sheets · 本季整理</p>
              <h2>标本卡</h2>
            </div>
            <p className="t-caption">三份已完成数字化的腊叶标本。</p>
          </div>
          <div className="sheets">
            {SHEETS.map((sheet) => (
              <Card key={sheet.no} className="sheet">
                <span className="stamp">{sheet.no}</span>
                <SheetDrawing draw={sheet.draw} />
                <div className="sheet-label">
                  <div className="row">
                    <span>学名</span>
                    <i />
                    <em>{sheet.latin}</em>
                  </div>
                  <div className="row">
                    <span>中文名</span>
                    <i />
                    <b>{sheet.cn}</b>
                  </div>
                  <div className="row">
                    <span>部位</span>
                    <i />
                    <span>{sheet.part}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="wrap block" id="visit">
          <div className="visit">
            <div className="visit-copy">
              <p className="label">Visit · 参观</p>
              <h2>到标本室来看原件。</h2>
              <p>标本室每周二、四、六开放，每次接待十人。可以带纸笔，不能带饮料与闪光灯。</p>
              <Alert tone="info">十二月起标本室加装恒湿设备，周四场次暂停。</Alert>
              <div className="digitising">
                <span className="t-caption">馆藏数字化</span>
                <Progress value={63} />
                <Skeleton width="40%" />
                <span className="t-caption">其余记录仍在录入。</span>
              </div>
            </div>
            <Card className="visit-form">
              <form onSubmit={(event) => event.preventDefault()}>
                <Field label="称呼" placeholder="怎么称呼你" />
                <Field label="想看的类群" placeholder="例如 蕨类" />
                <div className="visit-row">
                  <Check type="radio" name="day" defaultChecked>
                    周二
                  </Check>
                  <Check type="radio" name="day">
                    周六
                  </Check>
                </div>
                <div className="visit-row">
                  <Switch defaultChecked aria-label="需要讲解" />
                  <span>需要一位讲解员</span>
                </div>
                <Button type="submit">提交预约</Button>
              </form>
            </Card>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>南山植物标本馆 · 编目组</span>
        <span className="t-caption">版式示意 · 记录均为虚构，学名仅作排版示例</span>
      </footer>
    </article>
  )
}
