import { useState, type FormEvent } from 'react'
import './example.css'
import {
  Alert,
  Button,
  Card,
  Check,
  Chip,
  Field,
  FullscreenExit,
  Menu,
  Progress,
  Table,
  Tabs,
  Toast,
} from '../../src/ui'

interface EraChronicle {
  id: 'dawn' | 'eclipse' | 'reclaim'
  tab: string
  numeral: string
  latin: string
  title: string
  years: string
  decree: string
  campaignPct: number
  alliancePct: number
  citadel: string
  banner: string
  tone: 'gold' | 'crimson' | 'steel'
}

const ERAS: EraChronicle[] = [
  {
    id: 'dawn',
    tab: '第一纪 · 铁冠初铸',
    numeral: 'ERA I',
    latin: 'ANNUS I · CORONA FERREA',
    title: '北方铁砧与七城盟约',
    years: '纪元前 412 — 纪元元年',
    decree: '七座玄铁孤城于极夜风雪中熔铸同一枚王冠，以星辰坐标刻入黑石界碑，约定永不背盟。',
    campaignPct: 92,
    alliancePct: 86,
    citadel: '寒砧堡 · 北纬 64°',
    banner: '黑曜双鹰金旗',
    tone: 'gold',
  },
  {
    id: 'eclipse',
    tab: '第二纪 · 烈日陨落',
    numeral: 'ERA II',
    latin: 'ANNUS CDXL · ECLIPSE SOLIS',
    title: '黑门日蚀与赤血长墙',
    years: '纪元 440 — 纪元 518',
    decree: '天穹烈日骤然熄灭七十昼夜，绯红战旗沿断崖长墙连绵四十里，守军以火炬接力抵住深渊潮汐。',
    campaignPct: 64,
    alliancePct: 48,
    citadel: '赤壁长墙 · 裂谷关',
    banner: '赤绯焦阳战旗',
    tone: 'crimson',
  },
  {
    id: 'reclaim',
    tab: '第三纪 · 苍穹重光',
    numeral: 'ERA III',
    latin: 'ANNUS DCCC · LUX AETERNA',
    title: '诸王归位与金穹再燃',
    years: '纪元 800 — 纪元 842',
    decree: '散落各邦的青铜号角于同一黎明吹响，破碎圣坛重新引燃熔金天火，开启千年盛世之门。',
    campaignPct: 100,
    alliancePct: 96,
    citadel: '圣光大殿 · 中央穹顶',
    banner: '金环旭日旗',
    tone: 'steel',
  },
]

const HERO_LEGENDS = [
  {
    rank: 'LEGEND // 01',
    title: '不熄誓剑 · 洛萨安',
    faction: '铁冠守望者',
    deed: '于裂谷关独守石桥三日三夜，剑刃折断仍以断铁旗杆钉死北境门闸，保住三万平民撤入地宫。',
    relic: '断锋玄铁重剑',
  },
  {
    rank: 'LEGEND // 02',
    title: '星穹女祭 · 瑟蕾娜',
    faction: '日蚀观星塔',
    deed: '在日蚀最暗的冬至之夜校准十二座青铜日晷，以天火信号指引散失海上的远征舰队返航。',
    relic: '黄金星盘冠冕',
  },
  {
    rank: 'LEGEND // 03',
    title: '熔炉统帅 · 巴尔多',
    faction: '赤壁火炮营',
    deed: '征集全境废铁与陨星铜，在七日内铸就九尊巨型守城火炮，击碎围城百日的黑石攻城塔。',
    relic: '红莲火漆战徽',
  },
]

const BATTLE_CHRONICLE = [
  ['纪元前 412', '寒砧誓约', '七城议长', '九万守军联防成型', '胜 · 定鼎北境'],
  ['纪元 440', '长夜初降', '瑟蕾娜祭司', '点亮四十二座烽燧', '持平 · 固守关隘'],
  ['纪元 492', '血门决战', '统帅巴尔多', '焚毁攻城巨塔九座', '惨胜 · 夺回南门'],
  ['纪元 842', '金穹凯旋', '联军诸王', '日蚀消散 · 长墙解禁', '史诗终章'],
]

const NAV_LINKS = [
  { href: '#chronicle', label: '纪元沙盘' },
  { href: '#heroes', label: '英雄长廊' },
  { href: '#battles', label: '战史编年' },
  { href: '#premiere', label: '首映立誓' },
]

export default function Example() {
  const [eraIndex, setEraIndex] = useState(0)
  const [oathName, setOathName] = useState('')
  const [edition, setEdition] = useState<'imax' | 'collector'>('imax')
  const [confirmedOath, setConfirmedOath] = useState(true)
  const [error, setError] = useState('')
  const [sealed, setSealed] = useState(false)

  const currentEra = ERAS[eraIndex]

  const handleSealSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!oathName.trim()) {
      setError('请刻下你的姓名或家族徽号以签发火漆观礼令')
      setSealed(false)
      return
    }
    if (!confirmedOath) {
      setError('需勾选确认遵从七城首映仪轨')
      setSealed(false)
      return
    }
    setError('')
    setSealed(true)
  }

  return (
    <article data-surface data-style="epic-saga">
      <header className="nav-wrap">
        <nav className="nav wrap" aria-label="主导航">
          <a className="brand" href="#top">
            <span className="brand-sigil" aria-hidden="true" />
            <span className="brand-title">苍穹纪元</span>
            <span className="brand-en">AETERNUM</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-right">
            <Button href="#premiere" small className="nav-cta">
              观礼预约
            </Button>
            <Menu className="menu" label="典章" icon={<ChevronIcon />}>
              {NAV_LINKS.map(({ href, label }) => (
                <a key={href} className="menu-link" href={href}>
                  {label}
                </a>
              ))}
              <Button href="#premiere" small className="menu-cta">
                观礼预约
              </Button>
            </Menu>
            <FullscreenExit />
          </div>
        </nav>
      </header>

      <main id="top">
        {/* 全宽电影巨幕 Hero */}
        <section className="hero">
          <div className="hero-stage" aria-hidden="true">
            <div className="sky-beam" />
            <div className="eclipse-ring" />
            <div className="eclipse-core" />
            <div className="embers">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="ridge ridge-far" />
            <div className="ridge ridge-citadel" />
            <div className="ridge ridge-front" />
          </div>

          <div className="hero-content wrap">
            <p className="eyebrow">AETERNUM SAGA · 三部曲终章巨献</p>
            <h1 className="hero-title">日蚀之下，诸王铸冠</h1>
            <p className="t-lede hero-lede">
              跨越八百年的寒铁风雪与赤壁烽烟。当最后一束天光照穿黑门石穹，凡人举起的铁剑将决定苍穹是彻底坠落，还是重燃千年。
            </p>
            <div className="hero-actions">
              <Button href="#chronicle">展开三大纪元沙盘</Button>
              <Button variant="secondary" href="#premiere">
                申领首映火漆令
              </Button>
            </div>
            <div className="hero-seals">
              <Chip variant="highlight">70MM IMAX 胶片巨制</Chip>
              <Chip variant="selected">杜比全景声原声交响</Chip>
              <Chip>片长 196 分钟</Chip>
            </div>
          </div>
        </section>

        {/* 三大纪元疆域沙盘 */}
        <section className="section wrap" id="chronicle">
          <header className="sec-head">
            <div>
              <p className="eyebrow">WAR TABLE // THREE ERAS</p>
              <h2>三大纪元疆域沙盘</h2>
            </div>
            <p className="t-caption sec-desc">切换历史纪元，查验对应时代的战旗号令、孤城坐标与盟约集结进程。</p>
          </header>

          <Tabs items={ERAS.map((e) => e.tab)} value={eraIndex} onChange={setEraIndex} className="era-tabs" />

          <div className="sandbox-grid" data-era={currentEra.tone}>
            <div className="citadel-visor" role="img" aria-label={`纪元星象沙盘：${currentEra.title}`}>
              <div className="visor-rings" aria-hidden="true">
                <span className="ring-outer" />
                <span className="ring-inner" />
                <span className="ring-cross" />
              </div>
              <div className="visor-caption">
                <span className="eyebrow">{currentEra.numeral}</span>
                <strong>{currentEra.citadel}</strong>
                <span className="t-caption">{currentEra.banner}</span>
              </div>
            </div>

            <Card className="era-dossier">
              <div className="era-meta">
                <span className="eyebrow">{currentEra.latin}</span>
                <Chip variant={currentEra.tone === 'crimson' ? 'highlight' : 'selected'}>{currentEra.years}</Chip>
              </div>
              <h3>{currentEra.title}</h3>
              <p className="t-lede era-decree">{currentEra.decree}</p>

              <div className="era-meters">
                <div className="meter-item">
                  <div className="meter-head">
                    <span className="t-label">战线推进与防线固守</span>
                    <span className="t-label">{currentEra.campaignPct}%</span>
                  </div>
                  <Progress value={currentEra.campaignPct} />
                </div>
                <div className="meter-item">
                  <div className="meter-head">
                    <span className="t-label">七城同盟集结度</span>
                    <span className="t-label">{currentEra.alliancePct}%</span>
                  </div>
                  <Progress value={currentEra.alliancePct} tone="accent" />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* 英雄谱与圣物长廊 */}
        <section className="section wrap" id="heroes">
          <header className="sec-head">
            <div>
              <p className="eyebrow">HALL OF VALOR // LEGENDS</p>
              <h2>铁石英雄谱与传世圣物</h2>
            </div>
            <p className="t-caption sec-desc">凡于长夜中挺身而出者，其名与所持圣物皆铭刻于圣殿黑石柱廊。</p>
          </header>

          <div className="heroes-grid">
            {HERO_LEGENDS.map((hero) => (
              <Card key={hero.rank} className="hero-card">
                <span className="corner-diamond is-tl" aria-hidden="true" />
                <span className="corner-diamond is-br" aria-hidden="true" />
                <div className="hero-card-top">
                  <span className="eyebrow">{hero.rank}</span>
                  <Chip variant="highlight">{hero.faction}</Chip>
                </div>
                <h3>{hero.title}</h3>
                <p className="t-caption hero-deed">{hero.deed}</p>
                <div className="hero-relic">
                  <span className="t-label">圣物</span>
                  <span className="t-caption">{hero.relic}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 王国战史编年表 */}
        <section className="section wrap" id="battles">
          <header className="sec-head">
            <div>
              <p className="eyebrow">CHRONICLES // ARCHIVE</p>
              <h2>诸王战役编年简表</h2>
            </div>
            <p className="t-caption sec-desc">记录决定北境与圣殿命运的四次关键会战。</p>
          </header>

          <Card className="battles-card">
            <div className="table-scroll">
              <Table head={['纪年', '战役名称', '统帅 / 祭司', '兵力与格局', '战果记录']} body={BATTLE_CHRONICLE} />
            </div>
          </Card>
        </section>

        {/* 首映礼立誓入卷 */}
        <section className="section wrap" id="premiere">
          <div className="premiere-grid">
            <div className="premiere-copy">
              <p className="eyebrow">IMPERIAL PREMIERE // INVITATION</p>
              <h2>签发你的午夜首映火漆令</h2>
              <p className="t-lede premiere-lede">
                全球同步点映仅于零点钟声敲响时开启。输入受邀人名讳，即刻铸造编号烫金火漆观影凭证。
              </p>
              <Alert tone="info">所有 IMAX 首映场次均随票附赠铜质《苍穹纪元》纪年星盘书签一枚。</Alert>
            </div>

            <Card className="premiere-card">
              <form className="premiere-form" onSubmit={handleSealSubmit} noValidate>
                <Field
                  label="受邀人名讳 / 家族徽号"
                  placeholder="例如：北境守望者 · 顾明远"
                  value={oathName}
                  onChange={(e) => setOathName(e.target.value)}
                  error={error && !oathName.trim() ? error : undefined}
                />

                <div className="edition-radios">
                  <Check
                    type="radio"
                    name="edition"
                    checked={edition === 'imax'}
                    onChange={() => setEdition('imax')}
                  >
                    70mm IMAX 零点交响首映场
                  </Check>
                  <Check
                    type="radio"
                    name="edition"
                    checked={edition === 'collector'}
                    onChange={() => setEdition('collector')}
                  >
                    导演导赏 + 精装设定集礼盒场
                  </Check>
                </div>

                <Check type="checkbox" checked={confirmedOath} onChange={(e) => setConfirmedOath(e.target.checked)}>
                  遵从剧场静默仪轨，正片落幕前不开启任何发光源
                </Check>

                {error && oathName.trim() && <Alert tone="danger">{error}</Alert>}

                <Button type="submit">铸造火漆观礼令</Button>

                {sealed && (
                  <Toast className="premiere-toast">
                    火漆已钤：「{oathName}」· {edition === 'imax' ? '70mm IMAX 零点场' : '导演导赏典藏场'} · 席位已锁定
                  </Toast>
                )}
              </form>
            </Card>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <div className="footer-left">
          <span className="t-label">AETERNUM CHRONICLES · MMXXVI</span>
          <span className="t-caption">苍穹纪元史诗影业与交响制片室</span>
        </div>
        <div className="footer-tags">
          <Chip>70MM FILM</Chip>
          <Chip variant="selected">DOLBY ATMOS</Chip>
        </div>
      </footer>
    </article>
  )
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}
