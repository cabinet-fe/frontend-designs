import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#records', label: '在售唱片' },
  { href: '#room', label: '听音室' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#book', label: '预约听音室' }

const GENRES = ['爵士', '灵魂', '民谣']

const ALBUMS = [
  { genre: '爵士', title: '雨后的巷子', artist: '低音区三重奏', year: '2024', price: '¥ 168', tag: '新到' },
  { genre: '爵士', title: '慢车夜行', artist: '陆青与四重奏', year: '2021', price: '¥ 198', tag: '再版' },
  { genre: '爵士', title: '一楼尽头', artist: '白噪乐团', year: '2019', price: '¥ 220', tag: '限定' },
  { genre: '灵魂', title: '晚风与电路', artist: '南桥合唱团', year: '2023', price: '¥ 178', tag: '新到' },
  { genre: '灵魂', title: '把灯留着', artist: '金葵', year: '2020', price: '¥ 188', tag: '' },
  { genre: '灵魂', title: '半开的窗', artist: '渡口六人组', year: '2022', price: '¥ 168', tag: '再版' },
  { genre: '民谣', title: '北方旅店', artist: '陈默', year: '2018', price: '¥ 148', tag: '' },
  { genre: '民谣', title: '麦子与铁轨', artist: '野桥乐队', year: '2023', price: '¥ 158', tag: '新到' },
  { genre: '民谣', title: '河的第三岸', artist: '林一苇', year: '2021', price: '¥ 168', tag: '限定' },
]

const TRACKS = [
  ['A1', '巷口', '低音区三重奏', '4:12'],
  ['A2', '路灯下', '低音区三重奏', '3:48'],
  ['B1', '屋檐', '低音区三重奏', '5:26'],
  ['B2', '雨停之后', '低音区三重奏', '6:03'],
]

const ROOM = [
  ['唱机', '直驱 · 33⅓ / 45', '可自带唱片'],
  ['唱放', '动圈 / 动铁可切', '—'],
  ['功放', '甲类 · 二十瓦', '—'],
  ['音箱', '书架式 · 两路', '距座位两米'],
]

export default function Example() {
  const [genre, setGenre] = useState(0)
  const shown = ALBUMS.filter((album) => album.genre === GENRES[genre])
  return (
    <article data-surface data-style="midnight-vinyl">
      <header className="nav-wrap">
        <nav className="nav wrap">
          <a className="brand" href="#top">
            <span className="brand-dot" aria-hidden="true" />
            晚风唱片行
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
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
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
          <div className="sleeve">
            <svg className="record" viewBox="0 0 240 240" aria-hidden="true">
              <circle className="disc" cx="120" cy="120" r="116" />
              {Array.from({ length: 16 }, (_, i) => (
                <circle key={i} className="groove" cx="120" cy="120" r={38 + i * 5} />
              ))}
              <circle className="label" cx="120" cy="120" r="34" />
              <path className="label-arc" d="M120 86a34 34 0 0 1 34 34" />
              <circle className="hole" cx="120" cy="120" r="3" />
            </svg>
          </div>

          <div className="hero-copy">
            <p className="eyebrow">Open till midnight</p>
            <h1>关灯以后，再听一面。</h1>
            <p className="t-lede">晚风唱片行只卖自己听过一遍的唱片。店里有一间铺了木地板的听音室，可以把想买的唱片先听完一面。</p>
            <div className="actions">
              <Button href="#records">看在售唱片</Button>
              <Button variant="secondary" href="#book">
                预约听音室
              </Button>
            </div>
            <dl className="facts">
              <div>
                <dt>在售唱片</dt>
                <dd>九张</dd>
              </div>
              <div>
                <dt>听音室</dt>
                <dd>一间</dd>
              </div>
              <div>
                <dt>营业至</dt>
                <dd>00:00</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="wrap block" id="records">
          <div className="sec-head">
            <div>
              <p className="eyebrow">On the shelf</p>
              <h2>本周在售</h2>
            </div>
            <p className="t-caption">都是店主一张张听过再上架的。</p>
          </div>
          <Tabs items={GENRES} value={genre} onChange={setGenre} />
          <div className="albums">
            {shown.map((album) => (
              <Card key={album.title} className="album" hover>
                <div className="cover" aria-hidden="true">
                  <span className="cover-title">{album.title}</span>
                  <span className="cover-artist">{album.artist}</span>
                </div>
                <div className="album-body">
                  <h3>{album.title}</h3>
                  <p className="t-caption">
                    {album.artist} · {album.year}
                  </p>
                  <div className="album-foot">
                    <span className="price">{album.price}</span>
                    {album.tag && (
                      <Chip variant={album.tag === '限定' ? 'highlight' : album.tag === '新到' ? 'selected' : 'default'}>{album.tag}</Chip>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="wrap block" id="room">
          <div className="room">
            <div className="room-copy">
              <p className="eyebrow">Listening room</p>
              <h2>听音室</h2>
              <p>木地板、两把椅子、一组书架箱。每次只接待一组人，一小时，可以把想买的唱片完整听一面。</p>
              <Card className="room-equipment">
                <Table head={['器材', '规格', '备注']} body={ROOM} />
              </Card>
            </div>
            <Card className="now-playing">
              <p className="eyebrow">Now playing</p>
              <h3>雨后的巷子</h3>
              <p className="t-caption">低音区三重奏 · 2024 · 33⅓ rpm</p>
              <Progress value={42} />
              <div className="play-time">
                <span className="t-caption">A1 巷口</span>
                <span className="t-caption">1:44 / 4:12</span>
              </div>
              <Table head={['序号', '曲目', '乐手', '时长']} body={TRACKS} />
              <Alert tone="info">听音室不提供外带饮品，店内可寄存书包。</Alert>
            </Card>
          </div>
        </section>

        <section className="wrap block" id="book">
          <Card className="book">
            <div className="book-copy">
              <p className="eyebrow">Book the room</p>
              <h2>留一个小时给自己。</h2>
              <p>预约不收费，到场消费任意一张唱片即可。每个时段只放一组，最多三个人。</p>
            </div>
            <form className="book-form" onSubmit={(event) => event.preventDefault()}>
              <Field label="称呼" placeholder="怎么称呼你" />
              <Field label="想听的唱片" placeholder="可以写多张，我们会提前备好" />
              <div className="book-options">
                <Check type="radio" name="slot" defaultChecked>
                  周四 20:00
                </Check>
                <Check type="radio" name="slot">
                  周五 21:00
                </Check>
                <Check type="radio" name="slot">
                  周六 22:00
                </Check>
              </div>
              <div className="book-row">
                <Switch defaultChecked aria-label="第一次来，需要讲解" />
                <span>第一次来，需要讲解唱机的用法</span>
              </div>
              <Button type="submit">提交预约</Button>
            </form>
          </Card>
        </section>
      </main>

      <footer className="footer wrap">
        <span className="brand">
          <span className="brand-dot" aria-hidden="true" />
          晚风唱片行
        </span>
        <span className="t-caption">页面示意 · 唱片与器材信息均为虚构</span>
      </footer>
    </article>
  )
}
