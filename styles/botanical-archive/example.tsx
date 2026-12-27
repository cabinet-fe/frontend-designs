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

/** 三张标本卡的博物蚀刻线稿 */
function SheetDrawing({ draw }: { draw: string }) {
  return (
    <svg className="drawing" viewBox="0 0 220 165" fill="none" aria-hidden="true">
      {draw === 'ginkgo' && (
        <>
          {/* 银杏短枝与鳞片叶痕 */}
          <path d="M106 156c1-18 2-36 3-56M114 156c-1-18-2-36-3-56" />
          <path className="vein" d="M107.2 146h5.6M107.4 138h5.2M107.6 130h4.8M107.8 122h4.4M108 114h4M108.4 106h3.2" />
          {/* 三枚细长叶柄 */}
          <path d="M110 100c0-10-1-18-1-28M110 100c-12-4-26-10-38-18M110 100c12-4 26-10 38-18" />
          {/* 中央主扇叶（双裂凹口 + 二叉放射叶脉） */}
          <g transform="translate(109 72)">
            <path className="tint" d="M0 0C-13-7-28-18-40-36c6-9 17-12 28-8 5 2 9 7 12 13 3-6 7-11 12-13 11-4 22-1 28 8C28-18 13-7 0 0Z" />
            <path d="M0 0C-13-7-28-18-40-36c6-9 17-12 28-8 5 2 9 7 12 13 3-6 7-11 12-13 11-4 22-1 28 8C28-18 13-7 0 0Z" />
            <path className="vein" d="M0 0L-34-34M0 0L-26-40M0 0L-17-43M0 0L-9-41M0 0L-3-33M0 0L3-33M0 0L9-41M0 0L17-43M0 0L26-40M0 0L34-34" />
          </g>
          {/* 左翼扇叶 */}
          <g transform="translate(72 82) rotate(-42) scale(0.76)">
            <path className="tint" d="M0 0C-12-6-26-16-36-33c6-8 16-11 25-7 5 2 8 6 11 12 3-6 6-10 11-12 9-4 19-1 25 7C26-16 12-6 0 0Z" />
            <path d="M0 0C-12-6-26-16-36-33c6-8 16-11 25-7 5 2 8 6 11 12 3-6 6-10 11-12 9-4 19-1 25 7C26-16 12-6 0 0Z" />
            <path className="vein" d="M0 0L-30-31M0 0L-19-39M0 0L-9-38M0 0L9-38M0 0L19-39M0 0L30-31" />
          </g>
          {/* 右翼扇叶 */}
          <g transform="translate(148 82) rotate(42) scale(0.76)">
            <path className="tint" d="M0 0C-12-6-26-16-36-33c6-8 16-11 25-7 5 2 8 6 11 12 3-6 6-10 11-12 9-4 19-1 25 7C26-16 12-6 0 0Z" />
            <path d="M0 0C-12-6-26-16-36-33c6-8 16-11 25-7 5 2 8 6 11 12 3-6 6-10 11-12 9-4 19-1 25 7C26-16 12-6 0 0Z" />
            <path className="vein" d="M0 0L-30-31M0 0L-19-39M0 0L-9-38M0 0L9-38M0 0L19-39M0 0L30-31" />
          </g>
        </>
      )}
      {draw === 'fern' && (
        <>
          {/* 紫萁主叶轴 + 底部拳卷幼叶 */}
          <path d="M110 156c-3-42-4-88 2-142" />
          <path d="M108 152c-16-12-28-24-28-36 0-8 6-13 12-13 5 0 8 4 8 8 0 3-2 5-5 5-2 0-4-1.5-4-3.5" />
          {/* 7 对对生羽片，每枚羽片带锯齿轮廓与主脉 */}
          {[
            { y: 26, len: 22, dy: -6 },
            { y: 42, len: 34, dy: -7 },
            { y: 58, len: 46, dy: -8 },
            { y: 76, len: 56, dy: -8 },
            { y: 94, len: 60, dy: -7 },
            { y: 112, len: 52, dy: -6 },
            { y: 128, len: 38, dy: -4 },
          ].map(({ y, len, dy }, i) => {
            const x = 111 - i * 0.4
            return (
              <g key={i}>
                <path className="tint" d={`M${x} ${y} C${x - len * 0.35} ${y + dy - 4} ${x - len * 0.72} ${y + dy - 3} ${x - len} ${y + dy + 2} C${x - len * 0.72} ${y + dy + 8} ${x - len * 0.35} ${y + 6} ${x} ${y + 3} Z`} />
                <path d={`M${x} ${y} C${x - len * 0.35} ${y + dy - 4} ${x - len * 0.72} ${y + dy - 3} ${x - len} ${y + dy + 2} C${x - len * 0.72} ${y + dy + 8} ${x - len * 0.35} ${y + 6} ${x} ${y + 3}`} />
                <path className="vein" d={`M${x} ${y + 1.5} Q${x - len * 0.5} ${y + dy + 1} ${x - len + 3} ${y + dy + 2}`} />
                <path className="tint" d={`M${x} ${y} C${x + len * 0.35} ${y + dy - 4} ${x + len * 0.72} ${y + dy - 3} ${x + len} ${y + dy + 2} C${x + len * 0.72} ${y + dy + 8} ${x + len * 0.35} ${y + 6} ${x} ${y + 3} Z`} />
                <path d={`M${x} ${y} C${x + len * 0.35} ${y + dy - 4} ${x + len * 0.72} ${y + dy - 3} ${x + len} ${y + dy + 2} C${x + len * 0.72} ${y + dy + 8} ${x + len * 0.35} ${y + 6} ${x} ${y + 3}`} />
                <path className="vein" d={`M${x} ${y + 1.5} Q${x + len * 0.5} ${y + dy + 1} ${x + len - 3} ${y + dy + 2}`} />
              </g>
            )
          })}
        </>
      )}
      {draw === 'iris' && (
        <>
          {/* 根状茎与剑形基生叶 */}
          <path d="M110 156V66" />
          <path className="tint" d="M110 154c-16-24-28-56-34-92 10 22 22 50 34 74z" />
          <path d="M110 154c-16-24-28-56-34-92 10 22 22 50 34 74" />
          <path className="tint" d="M110 154c16-24 28-56 34-92-10 22-22 50-34 74z" />
          <path d="M110 154c16-24 28-56 34-92-10 22-22 50-34 74" />
          {/* 佛焰苞状苞片 */}
          <path d="M110 96c-8-10-10-20-6-28 5 6 7 14 6 24" />
          {/* 上立三枚内花被片（旗瓣） */}
          <path className="flower" d="M110 66c-14-14-18-34-6-48 12 10 14 28 6 48z" />
          <path className="flower" d="M110 66c14-14 18-34 6-48-12 10-14 28-6 48z" />
          <path className="flower" d="M110 64c-8-18-6-36 0-50 6 14 8 32 0 50z" />
          {/* 外展下垂三枚外花被片（垂瓣 + 鸡冠状脉纹） */}
          <path className="flower" d="M110 66c-22-4-42 8-52 24 18 10 40 0 52-24z" />
          <path className="flower" d="M110 66c22-4 42 8 52 24-18 10-40 0-52-24z" />
          <path className="flower" d="M110 68c-12 16-14 34 0 46 14-12 12-30 0-46z" />
          <path className="vein" d="M110 66c-14 4-28 12-40 20M110 66c14 4 28 12 40 20M110 68v34M110 64V26" />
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
            <svg className="plate" viewBox="0 0 380 460" fill="none" role="img" aria-label="鹅掌楸腊叶标本图版，含马褂形裂叶、羽状叶脉与杯状顶生花">
              {/* 标本图版细内框与四角套准线 */}
              <rect className="frame-rule" x="14" y="14" width="352" height="432" />
              <text className="anno plate-id" x="26" y="34">FIG. IV · LIRIODENDRON CHINENSE</text>

              {/* 主枝条与叶柄节痕（居中微收，给两侧标本注记留足干净纸边） */}
              <g transform="translate(190 250) scale(0.84) translate(-190 -250)">
                <path d="M192 414c-6-68-10-142-6-214 2-36 5-66 10-96" />
                <path d="M197 414c-6-68-10-142-6-214 2-36 5-66 10-96" className="vein" />
                <path d="M188 366c-20-8-38-18-52-28M190 314c22-10 42-22 58-34M188 254c-20-8-38-18-52-28M190 198c20-8 38-18 52-28" />
                <path className="vein" d="M185 366h9M186 314h9M184 254h9M187 198h8" />

                {/* 左下主叶：鹅掌楸标志性马褂形四裂叶 + 羽状侧脉 */}
                <g transform="translate(136 338) rotate(-32)">
                  <path className="tint" d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path className="vein" d="M0 0V-90M0-18L-38-30M0-18L38-30M0-40L-28-56M0-40L28-56M0-62L-28-84M0-62L28-84M0-78L-16-92M0-78L16-92" />
                </g>

                {/* 右中主叶：对称马褂形裂叶 */}
                <g transform="translate(248 280) rotate(34) scale(0.92)">
                  <path className="tint" d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path className="vein" d="M0 0V-90M0-18L-38-30M0-18L38-30M0-40L-28-56M0-40L28-56M0-62L-28-84M0-62L28-84" />
                </g>

                {/* 左上嫩叶 */}
                <g transform="translate(136 226) rotate(-26) scale(0.76)">
                  <path className="tint" d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path className="vein" d="M0 0V-90M0-20L-36-30M0-20L36-30M0-46L-26-64M0-46L26-64" />
                </g>

                {/* 右上小叶 */}
                <g transform="translate(242 170) rotate(28) scale(0.64)">
                  <path className="tint" d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path d="M0 0 C-24 2 -46 -12 -52 -32 C-38 -34 -30 -44 -34 -60 C-44 -76 -36 -96 -20 -100 C-8 -88 8 -88 20 -100 C36 -96 44 -76 34 -60 C30 -44 38 -34 52 -32 C46 -12 24 2 0 0 Z" />
                  <path className="vein" d="M0 0V-88M0-24L-34-34M0-24L34-34M0-54L-24-74M0-54L24-74" />
                </g>

                {/* 顶生郁金香状花朵 + 雄蕊群 */}
                <g transform="translate(196 106)">
                  <path className="flower" d="M0 0C-18-8-26-26-20-44c8 4 16 14 20 26 4-12 12-22 20-26 6 18-2 36-20 44z" />
                  <path className="flower" d="M0 0C-12-16-12-36 0-50c12 14 12 34 0 50z" />
                  <path d="M0 0C-18-8-26-26-20-44c8 4 16 14 20 26 4-12 12-22 20-26 6 18-2 36-20 44z" />
                  <path d="M0 0C-12-16-12-36 0-50c12 14 12 34 0 50z" />
                  <path className="vein" d="M0-6V-44M-4-8L-12-32M4-8L12-32" />
                  <circle className="vein" cx="-12" cy="-34" r="1.4" />
                  <circle className="vein" cx="0" cy="-46" r="1.4" />
                  <circle className="vein" cx="12" cy="-34" r="1.4" />
                </g>
              </g>

              {/* 标本馆标注引线与中文注记（全部落于四周留白，不与叶片重叠） */}
              <g className="leader">
                <path d="M214 102h138M124 148L98 124H26M262 292L292 342h60M116 330L94 378H26" />
              </g>
              <g className="anno">
                <text x="352" y="96" textAnchor="end">花 · 顶生杯状</text>
                <text x="26" y="118">先端 · 截形微凹</text>
                <text x="352" y="336" textAnchor="end">叶脉 · 羽状细脉</text>
                <text x="26" y="372">叶 · 互生四裂</text>
              </g>

              {/* 底部档案比例尺 */}
              <g className="scale-bar">
                <path d="M126 432h128M126 428v8M158 429v6M190 428v8M222 429v6M254 428v8" />
              </g>
              <text className="anno scale" x="190" y="423" textAnchor="middle">
                SCALE 1 : 1 · 4 CM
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
