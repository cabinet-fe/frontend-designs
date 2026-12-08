import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, FullscreenExit, Menu, Skeleton, Table, Tabs } from '../../src/ui'

const LINKS = [
  { href: '#story', label: '专题' },
  { href: '#notes', label: '手记' },
]

// 行动入口：桌面是导航右侧的按钮，窄屏按钮收起后进菜单
const CTA = { href: '#subscribe', label: '订阅' }

const CONTENTS = [
  ['一', '河的入口', '第 2 页'],
  ['二', '桥下的人', '第 5 页'],
  ['三', '清淤队', '第 8 页'],
  ['四', '河的出口', '第 11 页'],
]

const NOTES = [
  ['关于采访', '所有采访均在白天进行，经受访者同意刊出。'],
  ['关于图片', '图版为编辑部绘制的示意线稿。'],
  ['关于更正', '如有错漏，请致信编辑部，下期更正。'],
]

export default function Example() {
  const [tab, setTab] = useState(0)
  return (
    <article data-surface data-style="editorial-broadsheet">
      <header className="masthead wrap">
        <div className="dateline">
          <span>二〇二六年十一月 · 第四十二期</span>
          <span>纸面观察 · 周末版</span>
        </div>
        <p className="pub-name">纸面观察</p>
        <div className="dateline">
          <span>本期十二页</span>
          <span>专题：一条河穿过城</span>
        </div>
      </header>

      <div className="nav-wrap">
        <nav className="nav wrap">
          <a className="nav-brand" href="#top">
            纸面观察
          </a>
          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <Button href={CTA.href} variant="inverse" className="nav-cta">
            {CTA.label}
          </Button>
          <FullscreenExit />
          <Menu
            className="menu"
            label="栏目"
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
      </div>

      <main id="top">
        <section className="head wrap" id="story">
          <p className="kicker">城市专题</p>
          <h1 className="headline">一条河穿过城，然后呢</h1>
          <p className="deck">它从北边的山脚下来，穿过菜市场、三座桥和一片旧厂房，最后在城南看不见了。我们沿着它走了一个月。</p>
          <div className="byline">
            <span>文 · 沈青 图 · 周野</span>
            <span>二〇二六年十一月十四日</span>
          </div>
        </section>

        <div className="layout wrap">
          <article className="story">
            <div className="cols">
              <p className="drop">菜市场凌晨四点开灯的时候，河是最先醒的。它贴着市场的后墙流过，墙根有一排水泥台阶，卖鱼的妇人蹲在最下面一级洗拖把。水不深，也不急，能看见底下的塑料袋和一枚生了锈的钥匙。</p>
              <p>我们问她在不在这里洗菜。她笑，说上游有人倒泔水，谁敢。然后她指了指桥洞下面，说以前不是这样的，以前夏天有人在这里游泳，孩子们从桥上往下跳。</p>
              <p>这件事没有人写过。地方志里关于这条河只有三行字，说它「发源于北山，城南入渠」。至于它什么时候开始变浅、什么时候不再有人游泳，没有记载。</p>
              <p>沿河往南走一公里，是旧厂房区。红砖墙上还留着七十年代的标语，字被雨水冲得只剩一半。守门的老人在河边种了一畦葱，他说河水不能浇地，「浇了葱要黄」，所以他从家里提水。</p>
              <blockquote className="pull">
                清总比不清好。
                <cite>清淤队领队</cite>
              </blockquote>
              <p>三座桥里，只有中间那座还能走人。另外两座封了，桥头砌着矮墙，墙上贴着迁拆通知，落款的日期已经被太阳晒白。桥下的河在这里拐了一个弯，弯口堆着建筑垃圾，水泥板斜插进水里，像一叠没洗的盘子。</p>
              <p>清淤队的人是下午到的。三个人，一台柴油机，一根管子。他们说这段每年清一次，清出来的淤泥运到城外，「也没人管运到哪儿」。问清淤有没有用，领头的那个人想了想，说「清总比不清好」。</p>
              <p>我们在河边坐到天黑。灯一盏一盏亮起来，河面上浮着一层橘色的光。有人下班从桥上经过，停了一会儿，又走了。</p>
            </div>

            <figure className="figure">
              <svg viewBox="0 0 720 220" fill="none" role="img" aria-label="河道走向示意图，黑白线稿与网点">
                <defs>
                  <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="1.2" cy="1.2" r="1.1" fill="currentColor" />
                  </pattern>
                </defs>
                <path d="M0 30c120 0 160 150 300 150s180-120 420-120" stroke="currentColor" strokeWidth="2" />
                <path d="M0 44c120 0 160 150 300 150s180-120 420-120" stroke="currentColor" strokeWidth="1" />
                <path d="M0 16c120 0 160 150 300 150s180-120 420-120" stroke="currentColor" strokeWidth="1" />
                <path d="M0 58c120 0 160 150 300 150s180-120 420-120v70H0z" fill="url(#dots)" opacity="0.35" />
                <path d="M150 96h60M150 90v12M210 90v12" stroke="currentColor" strokeWidth="1" />
                <path d="M520 92h70M520 86v12M590 86v12" stroke="currentColor" strokeWidth="1" />
              </svg>
              <figcaption>
                <span className="fig-no">图一</span>
                河道走向示意。编辑部据实地走访绘制，比例非实测。
              </figcaption>
            </figure>

            <h2>河的出口</h2>
            <div className="cols">
              <p>河在城南入渠，渠口有一道铁栅，栅上挂着塑料袋和几根枯枝。栅这边是河，栅那边是一个新建的住宅区，售楼处的广告牌上画着一条蓝色的河，河边有人钓鱼。</p>
              <p>我们没能走到渠的另一头。守栅的人说那边是泵站，不让进。他在此地看守了十一年，「河一年比一年浅，垃圾一年比一年多」。问他河还能不能恢复，他摇头，「得看上游」。</p>
              <p>这份专题没有结论。我们只是沿着河走了一遍，把看见的记下来：一个洗拖把的妇人、一畦不能用河水浇的葱、三座封了两座的桥、一支每年清一次淤的队伍，和一道挂着塑料袋的铁栅。</p>
              <p>河还在流。它从北边的山脚下来，穿过城，然后在一个我们进不去的地方，拐进了地下。</p>
            </div>
          </article>

          <aside className="side">
            <section>
              <h3>本期刊目</h3>
              <Tabs items={['目录', '编务']} value={tab} onChange={setTab} />
              <Card className={tab === 0 ? 'side-table' : 'side-table is-notes'}>
                <Table head={tab === 0 ? ['序', '栏目', '页码'] : ['事项', '说明']} body={tab === 0 ? CONTENTS : NOTES} />
              </Card>
            </section>

            <section>
              <h3>图版进度</h3>
              <div className="fig-list">
                <Skeleton width="100%" />
                <Skeleton width="80%" />
                <Skeleton width="92%" />
              </div>
              <p className="t-caption">图二至图四正在制版，下期补齐。</p>
            </section>

            <section>
              <h3>标签</h3>
              <div className="chips">
                <Chip variant="highlight">更正</Chip>
                <Chip>城市</Chip>
                <Chip variant="selected">长篇</Chip>
              </div>
              <Alert tone="info">本期专题全文约一万字，建议配合纸版阅读。</Alert>
            </section>
          </aside>
        </div>

        <section className="notes wrap" id="notes">
          <div className="notes-head">
            <h2>采访手记</h2>
            <span className="t-caption">记者 · 沈青</span>
          </div>
          <div className="notes-cols">
            <p>出发之前，我以为这是一篇关于污染的稿子。走完才发现，它更像一篇关于「习惯」的稿子：住在这里的人已经习惯了河是浅的，习惯了桥是封的，习惯了不在这里洗菜。</p>
            <p>最难的采访是那个洗拖把的妇人。她说了很多，但大部分不能写。她最后说的一句话我一直记着：「你们写了，会有人来管吗？」我答不上来。</p>
            <p>图版的周野在桥洞下蹲了两个下午，画了十几张速写。他回来的时候说，河水的颜色在一天里变了四次。我们把这句话写进了图注，又在截稿前删掉了。</p>
          </div>
        </section>

        <section className="subscribe" id="subscribe">
          <div className="wrap subscribe-inner">
            <div>
              <p className="kicker">订阅</p>
              <h2>每周一份，寄到信箱</h2>
              <p>纸版每期十二页，不含广告。电子版在纸版寄出后一周上线。</p>
            </div>
            <form onSubmit={(event) => event.preventDefault()}>
              <Field label="邮箱" type="email" placeholder="you@example.com" />
              <Check type="checkbox" defaultChecked>
                同时接收电子版
              </Check>
              <Button type="submit">订阅纸版</Button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="colophon">
          <span>纸面观察 · 周末版 · 第四十二期</span>
          <span>本页为版式示意，文中人物与地点均为虚构</span>
        </div>
      </footer>
    </article>
  )
}
