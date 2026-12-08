import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, Menu, FullscreenExit } from '../../src/ui'

type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter'

interface SeasonFolio {
  id: SeasonId
  term: string
  phenology: string
  title: string
  author: string
  form: string
  lines: string[]
  prose: string
  annotation: string
  qinTitle: string
  qinNote: string
  sealText: string
  editionMark: string
}

const SEASONS: SeasonFolio[] = [
  {
    id: 'spring',
    term: '春分',
    phenology: '玄鸟至，雷乃发声',
    title: '春游湖',
    author: '北宋 · 徐俯',
    form: '七言绝句',
    lines: ['双飞燕子几时回，', '夹岸桃花蘸水开。', '春雨断桥人不渡，', '小舟撑出柳阴来。'],
    prose:
      '春分前后，宿雨初晴，湖水涨过石桥半寸。岸边桃枝垂得极低，花瓣几乎贴着水面生发。正愁无路可渡，深柳暗处却缓缓撑出一叶小舟，惊散半湖轻烟。',
    annotation: '「蘸水开」三字最见宋人笔意：花枝低拂水波，如笔锋轻点熟宣，润泽而不腻。',
    qinTitle: '鸥鹭忘机',
    qinNote: '徽音清越，多用泛音模拟春水初生、鸥鸟相亲之态。',
    sealText: '藏春',
    editionMark: '淡石青晕 · 建本行款',
  },
  {
    id: 'summer',
    term: '夏至',
    phenology: '鹿角解，蝉始鸣',
    title: '小池',
    author: '南宋 · 杨万里',
    form: '七言绝句',
    lines: ['泉眼无声惜细流，', '树阴照水爱晴柔。', '小荷才露尖尖角，', '早有蜻蜓立上头。'],
    prose:
      '昼晷已极，日影正中时反而最宜静观。林下石隙间泉水细细渗出，不作喧响；浓绿树影浮在浅池上，半明半暗。初生的荷苞刚破开水面，便迎来一只停翼的蜻蜓。',
    annotation: '「惜」与「爱」皆作无心之拟，把夏至正午的暑气收束成半池清凉静气。',
    qinTitle: '潇湘水云',
    qinNote: '取水光云影交错之韵，吟猱缓急有度，宜午后听读。',
    sealText: '清夏',
    editionMark: '松烟青晕 · 临安刊本',
  },
  {
    id: 'autumn',
    term: '秋分',
    phenology: '雷始收声，水始涸',
    title: '赠刘景文',
    author: '北宋 · 苏轼',
    form: '七言绝句',
    lines: ['荷尽已无擎雨盖，', '菊残犹有傲霜枝。', '一年好景君须记，', '最是橙黄橘绿时。'],
    prose:
      '秋分之后，暑退露寒，池中残荷早已敛去翠盖，唯篱边野菊仍撑着疏瘦枝干。东坡却不作悲秋语，偏指林间初熟的青橘与黄橙，言天地清冽丰盈正自此时始。',
    annotation: '全诗前二句笔力劲削如焦墨枯枝，后二句转入橙橘暖赭，清刚而不萧瑟。',
    qinTitle: '平沙落雁',
    qinNote: '曲意疏阔淡远，长音悠扬，正合秋水长天之境。',
    sealText: '留秋',
    editionMark: '暖赭淡烟 · 眉山校本',
  },
  {
    id: 'winter',
    term: '冬至',
    phenology: '蚯蚓结，麋角解',
    title: '梅花',
    author: '北宋 · 王安石',
    form: '五言绝句',
    lines: ['墙角数枝梅，', '凌寒独自开。', '遥知不是雪，', '为有暗香来。'],
    prose:
      '冬至一阳初生，寒气却愈重。院墙转角处几枝疏梅静静吐萼，色泽与积雪几乎难辨。隔窗不必走近，只因风里送来一丝清冷幽香，才知寒枝已先春而醒。',
    annotation: '二十字极简，如熟宣上仅着三五点焦墨苔点与一点朱砂，留白处皆是雪意。',
    qinTitle: '梅花三弄',
    qinNote: '三段泛音清冽晶莹，最衬冬夜围炉读诗之静。',
    sealText: '凌寒',
    editionMark: '冷靛松烟 · 金陵刻本',
  },
]

const NAV_LINKS = [
  { href: '#scroll', label: '卷首' },
  { href: '#seasons', label: '四时诗笺' },
  { href: '#editions', label: '宋刻凡例' },
]

const RULES = [
  {
    num: '壹',
    title: '熟宣留白',
    detail: '取微暖熟宣底色，七成留白以养目力，不设喧哗框线，让墨晕自行铺展。',
  },
  {
    num: '贰',
    title: '宋明清骨',
    detail: '舍弃连绵草书标题，改以挺拔宋明体刻画诗行与眉题，行楷仅守方寸印章。',
  },
  {
    num: '叁',
    title: '界栏行款',
    detail: '诗笺可于横排书版与竖排行款间从容切换，竖排自右向左展读，模拟宋刻单栏。',
  },
  {
    num: '肆',
    title: '墨分五色',
    detail: '焦、浓、重、淡、清五层墨阶托起画框与按钮，朱砂仅作方寸闲章钤印压角，不喧宾夺主。',
  },
]

export default function Example() {
  const [seasonIndex, setSeasonIndex] = useState(0)
  const [verticalMode, setVerticalMode] = useState(true)
  const [sealedIds, setSealedIds] = useState<SeasonId[]>(['spring'])
  const [studioName, setStudioName] = useState('松烟山房')
  const [showQin, setShowQin] = useState(true)

  const current = SEASONS[seasonIndex]
  const isSealed = sealedIds.includes(current.id)

  const handleToggleSeal = () => {
    setSealedIds((prev) =>
      prev.includes(current.id) ? prev.filter((id) => id !== current.id) : [...prev, current.id],
    )
  }

  const handleDrawFolio = () => {
    const nextUnsealed = SEASONS.findIndex((s) => !sealedIds.includes(s.id))
    const nextIndex = nextUnsealed !== -1 ? nextUnsealed : (seasonIndex + 1) % SEASONS.length
    setSeasonIndex(nextIndex)
    document.getElementById('seasons')?.scrollIntoView({ behavior: 'smooth' })
  }

  const cleanStudio = studioName.trim() || '松烟山房'

  return (
    <article data-surface data-style="ink-wash">
      <SiteNav onDrawFolio={handleDrawFolio} />

      <main>
        <Hero season={current} sealedCount={sealedIds.length} />

        <SeasonalFolio
          seasons={SEASONS}
          current={current}
          seasonIndex={seasonIndex}
          onSelectSeason={setSeasonIndex}
          verticalMode={verticalMode}
          onToggleMode={() => setVerticalMode((v) => !v)}
          isSealed={isSealed}
          onToggleSeal={handleToggleSeal}
          sealedCount={sealedIds.length}
          studioName={cleanStudio}
          showQin={showQin}
        />

        <Editions
          studioName={studioName}
          onStudioChange={setStudioName}
          showQin={showQin}
          onToggleQin={() => setShowQin((v) => !v)}
          cleanStudio={cleanStudio}
          sealedCount={sealedIds.length}
          current={current}
        />
      </main>

      <Footer studioName={cleanStudio} sealedCount={sealedIds.length} />
    </article>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SiteNav({ onDrawFolio }: { onDrawFolio: () => void }) {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#scroll">
          <span className="brand-seal" aria-hidden="true">
            山
          </span>
          <span className="brand-text">山居诗笺</span>
        </a>

        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-action">
          <Button small onClick={onDrawFolio}>
            取一笺
          </Button>
        </div>

        <Menu className="nav-menu" label="目录" icon={<Chevron />}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button small className="menu-cta" onClick={onDrawFolio}>
            取一笺
          </Button>
        </Menu>

        <FullscreenExit />
      </nav>
    </header>
  )
}

function Hero({ season, sealedCount }: { season: SeasonFolio; sealedCount: number }) {
  return (
    <section className="hero wrap" id="scroll">
      <div className="hero-copy">
        <p className="eyebrow">宋刻校本 · 四时手卷</p>
        <h1 className="hero-title">一室松烟，四时诗笺</h1>
        <p className="hero-lede t-lede">
          选宋人四时名咏与山居短札，依宋版刻本行款校订。不设晨昏打卡，不催促翻页；案头烹茶时展卷一观，墨淡而气清。
        </p>

        <div className="hero-actions">
          <Button href="#seasons">展读今笺</Button>
          <a className="ink-link" href="#editions">
            观宋刻凡例
          </a>
        </div>

        <dl className="hero-meta">
          <div>
            <dt>行款</dt>
            <dd>宋刻单鱼尾界栏</dd>
          </div>
          <div>
            <dt>纸本</dt>
            <dd>熟宣冷金笺</dd>
          </div>
          <div>
            <dt>藏笺</dt>
            <dd>案头已藏 {sealedCount} / 4 笺</dd>
          </div>
        </dl>
      </div>

      <div className="hero-art" data-season={season.id}>
        <div className="folio-frame" role="img" aria-label="纯 CSS 宣纸水墨画框：层叠焦墨远山、烟岚晕染与方寸朱砂闲章">
          <div className="wash-canvas" aria-hidden="true">
            <span className="wash-blob wash-far" />
            <span className="wash-mountain wash-ridge-back" />
            <span className="wash-mountain wash-ridge-front" />
            <span className="wash-blob wash-mid" />
            <span className="wash-blob wash-tone" />
            <span className="wash-watermark">山</span>
          </div>

          <div className="frame-rule" aria-hidden="true" />

          <div className="frame-colophon">
            <span className="frame-tag">{season.term}手卷</span>
            <p className="frame-verse">{season.lines[0].replace(/[，。]/g, '')}</p>
            <p className="frame-sub">{season.editionMark}</p>
          </div>

          <div className="frame-seal" aria-hidden="true">
            <span>山居</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function SeasonalFolio({
  seasons,
  current,
  seasonIndex,
  onSelectSeason,
  verticalMode,
  onToggleMode,
  isSealed,
  onToggleSeal,
  sealedCount,
  studioName,
  showQin,
}: {
  seasons: SeasonFolio[]
  current: SeasonFolio
  seasonIndex: number
  onSelectSeason: (index: number) => void
  verticalMode: boolean
  onToggleMode: () => void
  isSealed: boolean
  onToggleSeal: () => void
  sealedCount: number
  studioName: string
  showQin: boolean
}) {
  return (
    <section className="seasons wrap" id="seasons">
      <div className="sec-head">
        <div>
          <p className="eyebrow">四时读本</p>
          <h2>四时诗笺</h2>
        </div>
        <p className="sec-note t-caption">
          点选春分、夏至、秋分、冬至四枚牌记，可切换宋诗、宣纸底晕与随诗琴曲；点按「钤印藏笺」，可将朱砂印记落入卷中。
        </p>
      </div>

      <div className="season-toolbar">
        <div className="season-tabs" role="tablist" aria-label="四时节气切换">
          {seasons.map((s, idx) => {
            const active = idx === seasonIndex
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`season-btn${active ? ' is-active' : ''}`}
                onClick={() => onSelectSeason(idx)}
              >
                <span className="season-btn-term">{s.term}</span>
                <span className="season-btn-title">{s.title}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="mode-toggle"
          aria-pressed={verticalMode}
          onClick={onToggleMode}
        >
          排式：{verticalMode ? '竖排行款' : '横排书版'}
        </button>
      </div>

      <Card className="folio-sheet fold" data-season={current.id}>
        <div className="folio-wash" aria-hidden="true" />

        <div className="folio-inner">
          <header className="folio-head">
            <div className="folio-title-block">
              <p className="eyebrow">
                {current.term} · {current.phenology}
              </p>
              <h3 className="folio-poem-title">{current.title}</h3>
              <p className="folio-author t-caption">{current.author}</p>
            </div>
            <div className="folio-chips">
              <Chip>{current.form}</Chip>
              {showQin && <Chip variant="highlight">琴曲 · 《{current.qinTitle}》</Chip>}
            </div>
          </header>

          <div className={`folio-poem-stage${verticalMode ? ' is-vertical' : ' is-horizontal'}`}>
            <div className="folio-poem-lines" lang="zh-Hans">
              {current.lines.map((line) => (
                <p key={line} className="folio-line">
                  {line}
                </p>
              ))}
            </div>
            <p className="folio-edition-stamp t-caption">{current.editionMark}</p>
          </div>

          <div className="folio-notes">
            <div className="folio-prose-block">
              <p className="folio-label t-label">山居散记</p>
              <p className="folio-prose">{current.prose}</p>
            </div>

            <dl className="folio-gloss">
              <div>
                <dt>校注</dt>
                <dd>{current.annotation}</dd>
              </div>
              {showQin && (
                <div>
                  <dt>随诗雅乐</dt>
                  <dd>
                    《{current.qinTitle}》— {current.qinNote}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <footer className="folio-foot">
            <div className="folio-tally">
              <span className="t-label">藏笺录 · 已藏 {sealedCount} / 4 笺</span>
              <span className="t-caption">
                {isSealed ? `此笺已钤「${current.sealText}」朱印` : '展卷未钤印，可落款收藏'}
              </span>
            </div>

            <div className="folio-actions">
              <Button variant={isSealed ? 'tonal' : 'primary'} onClick={onToggleSeal}>
                {isSealed ? '卸印重览' : '钤印藏笺'}
              </Button>
            </div>
          </footer>

          {isSealed && (
            <div className="folio-seal" aria-label={`朱砂印记：${current.sealText}`}>
              <span>{current.sealText}</span>
            </div>
          )}
        </div>
      </Card>

      <div className="folio-feedback" aria-live="polite">
        {isSealed ? (
          <Alert tone="success">
            已于《{current.title}》右下钤印「{current.sealText}」，收入「{studioName}」四时诗册（共藏 {sealedCount} 笺）。
          </Alert>
        ) : (
          <Alert tone="info">
            当前展读《{current.title}》尚未钤印；点按「钤印藏笺」，可将本节气收入「{studioName}」诗册。
          </Alert>
        )}
      </div>
    </section>
  )
}

function Editions({
  studioName,
  onStudioChange,
  showQin,
  onToggleQin,
  cleanStudio,
  sealedCount,
  current,
}: {
  studioName: string
  onStudioChange: (value: string) => void
  showQin: boolean
  onToggleQin: () => void
  cleanStudio: string
  sealedCount: number
  current: SeasonFolio
}) {
  return (
    <section className="editions wrap" id="editions">
      <div className="editions-grid">
        <div className="editions-rules">
          <p className="eyebrow">宋刻凡例</p>
          <h2>刊本四法</h2>
          <p className="editions-intro t-caption">
            效仿宋代浙本、建本版式理路，以比例、行距与纸墨克制取胜，不作多余雕饰。
          </p>

          <ol className="rule-list">
            {RULES.map((rule) => (
              <li key={rule.num} className="rule-item">
                <span className="rule-num">{rule.num}</span>
                <div className="rule-body">
                  <h3>{rule.title}</h3>
                  <p>{rule.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="editions-colophon">
          <Card className="colophon-card fold">
            <p className="eyebrow">案头题签</p>
            <h3>自题藏书斋号</h3>
            <p className="t-caption colophon-desc">
              改写斋号或书屋之名，诗笺落款与卷末牌记将同步印成。
            </p>

            <Field
              label="斋号落款"
              name="studio"
              value={studioName}
              maxLength={14}
              placeholder="松烟山房"
              helper="不作他传，仅存于当前案头展卷。"
              onChange={(e) => onStudioChange(e.target.value)}
            />

            <div className="colophon-check">
              <Check type="checkbox" checked={showQin} onChange={onToggleQin}>
                随笺附载古琴曲目引
              </Check>
            </div>

            <div className="bookplate">
              <div className="bookplate-inner">
                <span className="bookplate-mark" aria-hidden="true">
                  藏
                </span>
                <div>
                  <p className="bookplate-title">{cleanStudio}藏本</p>
                  <p className="bookplate-sub t-caption">
                    今览《{current.title}》· 已藏 {sealedCount} / 4 笺
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </section>
  )
}

function Footer({ studioName, sealedCount }: { studioName: string; sealedCount: number }) {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div className="footer-cartouche">
          <div className="cartouche-box">
            <span className="cartouche-title">山居诗笺</span>
            <span className="cartouche-sub">宋刻清骨 · 四时节气手卷</span>
          </div>
          <p className="footer-note t-caption">
            {studioName}案头展读本 · 已藏 {sealedCount} / 4 笺
          </p>
        </div>

        <div className="footer-right">
          <ul className="footer-links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <p className="colophon t-caption">丙午岁校 · 熟宣冷金笺 · 宋明体排印</p>
        </div>
      </div>
    </footer>
  )
}
