import { useEffect, useState } from 'react'
import './example.css'
import { Alert, Avatar, Button, Card, Check, Chip, Field, Menu, Progress, Table, Tabs, Toast, FullscreenExit } from '../../src/ui'

type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter'

interface SeasonItem {
  code: string
  swatch: 'sky' | 'meadow' | 'wheat' | 'hearth'
  tag: string
  time: string
  title: string
  copy: string
}

interface SeasonData {
  key: SeasonKey
  label: string
  solarTerm: string
  skyNote: string
  headline: string
  lede: string
  windDir: string
  windDeg: number
  windSpeed: string
  visibility: string
  daylight: string
  humidityPct: number
  windPct: number
  sunPct: number
  journalTitle: string
  journalLead: string
  quoteText: string
  quoteAuthor: string
  quoteInitial: string
  transitNote: string
  bookAlert: string
  items: [SeasonItem, SeasonItem, SeasonItem]
}

const SEASONS: Record<SeasonKey, SeasonData> = {
  spring: {
    key: 'spring',
    label: '春雨',
    solarTerm: '谷雨',
    skyNote: '水雾淡青 · 细雨润田',
    headline: '青竹落雨时，听见稻田醒来。',
    lede: '薄雾贴着远山慢慢走，秧苗刚在水田里立住。坐在木廊下听一上午雨声，午后天光透出来，空气里有湿润的草木香。',
    windDir: '东偏南风',
    windDeg: 118,
    windSpeed: '1.8 m/s',
    visibility: '14 km',
    daylight: '12.6 h',
    humidityPct: 82,
    windPct: 38,
    sunPct: 54,
    journalTitle: '水田初注，廊下听雨煮新茶。',
    journalLead: '春天的院子不用赶早，雨点把瓦片敲得叮咚响时，厨房正把去年存下的梅子拿出来温汤。',
    quoteText: '雨停在傍晚五点半，推开木窗看见远山浮在淡绿雾气里，整片秧田像一面会呼吸的镜子。',
    quoteAuthor: '林川 · 四月住过三晚',
    quoteInitial: '川',
    transitNote: '谷雨多细雨，下车后沿青石水渠走八分钟即到小院，门廊备有油纸伞与干毛巾。',
    bookAlert: '四月春雨绵密，周末南窗房很早被画友留走，建议提前两周询问。',
    items: [
      {
        code: '物候 · 壹',
        swatch: 'meadow',
        tag: '春茶与竹笋',
        time: '08:00 · 灶台',
        title: '炭钵温梅茶，配新剥春笋。',
        copy: '山坡背阴处刚冒头的嫩笋清炒一碟，配粗陶壶里泡开的谷雨新绿，唇齿间全是清润的甘甜。',
      },
      {
        code: '物候 · 贰',
        swatch: 'sky',
        tag: '檐廊听雨',
        time: '14:20 · 西檐',
        title: '竹帘垂半尺，看雨丝斜织过水田。',
        copy: '檐角铜铃只在起风时响一声。木桌上摊着几本植物图鉴与水彩纸，发呆一下午也很充实。',
      },
      {
        code: '物候 · 叁',
        swatch: 'wheat',
        tag: '初霁微光',
        time: '17:50 · 田埂',
        title: '云隙漏下淡金光，蛙声刚开场。',
        copy: '雨歇后的田埂最好走，水渠满得几乎平岸，远处白鹭掠过浅灰色的云底。',
      },
    ],
  },
  summer: {
    key: 'summer',
    label: '盛夏',
    solarTerm: '大暑',
    skyNote: '晴空澄蓝 · 低云积聚',
    headline: '夏风穿稻田，云低光亦柔。',
    lede: '大朵积云压在山脊上方，阳光把稻叶照得发亮。早晨七点半喝一碗柴火白粥，晚上在没路灯的院子里等萤火虫自己飞过来。',
    windDir: '正南熏风',
    windDeg: 184,
    windSpeed: '2.6 m/s',
    visibility: '24 km',
    daylight: '14.2 h',
    humidityPct: 68,
    windPct: 62,
    sunPct: 88,
    journalTitle: '不安排行程，盛夏自己就满了。',
    journalLead: '夏天的日子跟着风与日头走：上午晾晒被单，午后听蝉声连成一片，天黑后把躺椅搬到田边。',
    quoteText: '半夜下起一场急雨，听见稻子喝水的声音。第二天的白粥和腌黄瓜好像都更清甜了。',
    quoteAuthor: '阿禾 · 八月住过四晚',
    quoteInitial: '禾',
    transitNote: '正午日照充足，稻香前站台旁有老樟树遮阴，沿着水渠木栈道步行八分钟进院。',
    bookAlert: '七至八月晴朗夜空最多，周五与周六常提前满房，可顺便看看周中空档。',
    items: [
      {
        code: '物候 · 壹',
        swatch: 'wheat',
        tag: '晨间灶火',
        time: '07:30 · 木桌',
        title: '柴火滚白粥，井水冰镇一牙西瓜。',
        copy: '黄瓜是院边架上现摘的，腌萝卜留了整整一年。吃完把碗一推，坐在门廊上看高高的积云。',
      },
      {
        code: '物候 · 贰',
        swatch: 'meadow',
        tag: '稻浪散步',
        time: '16:40 · 东埂',
        title: '沿着水渠走到溪边，风把热气全带走。',
        copy: '往东二十分钟到石桥溪水处，红蜻蜓总比人先出发。回来时裤脚沾着清香的草籽。',
      },
      {
        code: '物候 · 叁',
        swatch: 'sky',
        tag: '星夜微凉',
        time: '20:30 · 稻旁',
        title: '关掉走廊灯，银河与田间微光一起亮起来。',
        copy: '院里只留门前一小盏纸灯笼。躺椅摆在稻田旁，风凉下来的时候，能看见银河正横过屋顶。',
      },
    ],
  },
  autumn: {
    key: 'autumn',
    label: '秋收',
    solarTerm: '秋分',
    skyNote: '高天朗爽 · 麦金漫野',
    headline: '金穗压田埂，晚风带栗香。',
    lede: '天空退得更高更远，云变成细细的卷絮。整片谷地换上温润的琥珀色，晒场上刚脱粒的新稻被阳光晒出暖烘烘的气味。',
    windDir: '西偏北风',
    windDeg: 304,
    windSpeed: '3.1 m/s',
    visibility: '28 km',
    daylight: '12.0 h',
    humidityPct: 54,
    windPct: 70,
    sunPct: 76,
    journalTitle: '谷仓满盈，晒场与山林皆有回响。',
    journalLead: '秋分前后天高云淡，院子里晒着红柿与桂花，傍晚的炊烟笔直地往蓝紫色远山飘。',
    quoteText: '清晨推门闻到新米饭和晒稻草的香味，风里有一点点桂花甜，连走路都舍不得走快。',
    quoteAuthor: '知夏 · 十月住过五晚',
    quoteInitial: '夏',
    transitNote: '秋收期间田间偶有晒谷，小火车经过金色稻海时速度很慢，下车后沿土路直行即可。',
    bookAlert: '九月底至十月中旬是稻田最金黄的半个月，观云阁楼尤其抢手。',
    items: [
      {
        code: '物候 · 壹',
        swatch: 'wheat',
        tag: '新米开釜',
        time: '12:00 · 堂屋',
        title: '头茬新稻釜饭，配糖炒山栗与秋梨汤。',
        copy: '刚碾出来的新米油润发亮，不用过多调味，揭开木锅盖的瞬间整个堂屋都是暖香。',
      },
      {
        code: '物候 · 贰',
        swatch: 'hearth',
        tag: '晒场午后',
        time: '15:10 · 院前',
        title: '竹匾摊满赤红山柿，风把稻香吹进窗格。',
        copy: '阳光斜照在泥墙与木柱上，影子拉得很长。猫在晒谷场边的草垛上睡着了，一整个下午无人打扰。',
      },
      {
        code: '物候 · 叁',
        swatch: 'sky',
        tag: '暮色登高',
        time: '17:30 · 后坡',
        title: '晚霞染透高空卷云，山谷亮起零星炊火。',
        copy: '秋天的日落利落又温柔，十分钟内天空从浅蓝转成淡杏色，晚风开始带一点凉意。',
      },
    ],
  },
  winter: {
    key: 'winter',
    label: '冬炉',
    solarTerm: '大雪',
    skyNote: '静灰高天 · 炉火融暖',
    headline: '炭火温一壶，雪落静无声。',
    lede: '稻田收割后露出开阔的土垄与白霜，远山覆上一层极薄的雪线。屋里烧着白炭地炉，和纸窗透进柔软的冬日暖阳。',
    windDir: '北偏西风',
    windDeg: 342,
    windSpeed: '2.1 m/s',
    visibility: '20 km',
    daylight: '9.8 h',
    humidityPct: 48,
    windPct: 45,
    sunPct: 46,
    journalTitle: '四壁温厚，在冬日光影里慢慢读书。',
    journalLead: '冬天的稻香小院安静得能听见炭火轻爆，上午晒着南窗的太阳看书，傍晚浸一池热柚子汤。',
    quoteText: '外面飘着细雪，屋里铁壶咕嘟咕嘟响。端着热麦茶坐在窗边，觉得一年里的疲惫都化开了。',
    quoteAuthor: '南生 · 十二月住过三晚',
    quoteInitial: '南',
    transitNote: '冬日天黑较早，末班小火车到站后小院会亮起门口风灯，建议携带轻便保暖外套。',
    bookAlert: '冬炉季仅开放南窗与西檐两间带地暖与炭炉的暖房，适合长住写稿或静养。',
    items: [
      {
        code: '物候 · 壹',
        swatch: 'hearth',
        tag: '地炉铁壶',
        time: '10:15 · 暖阁',
        title: '白炭火温烤橘皮红茶，顺便煨两颗年糕。',
        copy: '南部铁壶在炭火上发出细密的水沸声，烤得微焦的橘子香气铺满整间木屋。',
      },
      {
        code: '物候 · 贰',
        swatch: 'wheat',
        tag: '南窗日影',
        time: '13:40 · 榻前',
        title: '斜阳透进樟子门，把棉被晒出晴朗气味。',
        copy: '冬天最好的消遣是把蒲团挪到光斑里，听屋檐冰凌融化滴落的声音。',
      },
      {
        code: '物候 · 叁',
        swatch: 'sky',
        tag: '柚子汤夜',
        time: '20:00 · 汤屋',
        title: '桧木浴桶浮满金黄香柚，热气散进冷夜。',
        copy: '院子东侧的小汤屋引来山泉水，泡完喝一杯温热的甜酒酿，睡前整个人都是轻的。',
      },
    ],
  },
}

const SEASON_ORDER: SeasonKey[] = ['spring', 'summer', 'autumn', 'winter']

const LINKS = [
  { href: '#journal', label: '小院手账' },
  { href: '#transit', label: '支线列车' },
  { href: '#book', label: '挑一间房' },
]

const TRAIN_HEAD = ['班次', '镇上发车', '稻香前站', '沿途风物']
const TRAIN_BODY = [
  ['早安一班', '07:42', '08:08', '晨雾未散，水田倒映天光'],
  ['午后二班', '11:50', '12:16', '过铁桥与樟树林，日光透窗'],
  ['暮归三班', '15:35', '16:01', '斜阳平铺田埂，最适合拍照'],
  ['星夜末班', '19:15', '19:41', '远村灯火初上，小院留风灯'],
]

interface RoomInfo {
  name: string
  chips: { text: string; variant: 'highlight' | 'selected' | 'default' }[]
  note: string
}

const ROOMS: RoomInfo[] = [
  {
    name: '南窗稻田房',
    chips: [
      { text: '正南向大木窗', variant: 'highlight' },
      { text: '32 平方米 · 双人床', variant: 'selected' },
      { text: '独立观景木廊', variant: 'default' },
    ],
    note: '推窗即见无遮挡稻田与远山，清晨第一缕光会落在床尾木桌上。',
  },
  {
    name: '西檐竹影房',
    chips: [
      { text: '临竹篱水渠', variant: 'highlight' },
      { text: '28 平方米 · 双床', variant: 'selected' },
      { text: '配茶席与地炉', variant: 'default' },
    ],
    note: '午后竹叶婆娑的影子映在和纸窗上，听水声与风声最清楚的一间。',
  },
  {
    name: '阁楼观云房',
    chips: [
      { text: '挑高木桁架天窗', variant: 'highlight' },
      { text: '40 平方米 · 家庭房', variant: 'selected' },
      { text: '可添一张榻榻米', variant: 'default' },
    ],
    note: '抬眼便能看见整片低云流动的天空，晴朗夜晚开窗可看星河。',
  },
]

export default function Example() {
  const [seasonKey, setSeasonKey] = useState<SeasonKey>('summer')
  const season = SEASONS[seasonKey]

  return (
    <article data-surface data-style="ghibli" data-season={seasonKey}>
      <SiteNav season={season} />
      <main>
        <Hero season={season} onSelectSeason={setSeasonKey} />
        <SeasonJournal season={season} />
        <TransitAndBook season={season} />
      </main>
      <Footer season={season} />
    </article>
  )
}

/* 24px 以下极简几何 UI 图标与印记 */

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BrandSeal() {
  return (
    <svg className="brand-seal" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

/** 精密几何风向罗盘：唯一矢量装置，细线刻度、方位线与随季节旋转的风向针 */
function WindCompass({ season }: { season: SeasonData }) {
  const ticks = Array.from({ length: 24 }, (_, idx) => idx * 15)

  return (
    <aside className="hero-compass" aria-label={`当季风向罗盘：${season.windDir}，风速 ${season.windSpeed}`}>
      <div className="compass-header">
        <span className="eyebrow">田野气象观测盘</span>
        <span className="compass-term">{season.solarTerm}</span>
      </div>

      <div className="compass-dial">
        <svg className="compass-svg" viewBox="0 0 240 240" role="img" aria-label={`风向指针指向 ${season.windDeg} 度 ${season.windDir}`}>
          <circle cx="120" cy="120" r="106" fill="none" stroke="var(--color-border)" strokeWidth="1.25" />
          <circle cx="120" cy="120" r="88" fill="none" stroke="var(--color-text-faint)" strokeWidth="0.9" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="56" fill="none" stroke="var(--color-border)" strokeWidth="1" />

          {/* 360 度精密分度 */}
          <g>
            {ticks.map((deg) => {
              const major = deg % 90 === 0
              const r1 = major ? 96 : 101
              const r2 = 106
              const rad = ((deg - 90) * Math.PI) / 180
              const x1 = 120 + r1 * Math.cos(rad)
              const y1 = 120 + r1 * Math.sin(rad)
              const x2 = 120 + r2 * Math.cos(rad)
              const y2 = 120 + r2 * Math.sin(rad)
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={major ? 'var(--color-text)' : 'var(--color-text-faint)'}
                  strokeWidth={major ? '1.5' : '0.9'}
                />
              )
            })}
          </g>

          {/* 十字坐标基线 */}
          <line x1="120" y1="30" x2="120" y2="210" stroke="var(--color-border)" strokeWidth="0.8" />
          <line x1="30" y1="120" x2="210" y2="120" stroke="var(--color-border)" strokeWidth="0.8" />

          {/* 四方位记号 */}
          <text x="120" y="21" textAnchor="middle" className="compass-cardinal">北</text>
          <text x="223" y="124" textAnchor="middle" className="compass-cardinal">东</text>
          <text x="120" y="228" textAnchor="middle" className="compass-cardinal">南</text>
          <text x="17" y="124" textAnchor="middle" className="compass-cardinal">西</text>

          {/* 旋转风向指针 */}
          <g
            className="compass-needle"
            style={{ transform: `rotate(${season.windDeg}deg)`, transformOrigin: '120px 120px' }}
          >
            <polygon points="120,38 124.5,120 120,132 115.5,120" fill="var(--color-primary)" />
            <line x1="120" y1="132" x2="120" y2="188" stroke="var(--color-text-muted)" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="120" cy="188" r="3" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.2" />
          </g>

          <circle cx="120" cy="120" r="5" fill="var(--color-surface)" stroke="var(--color-text)" strokeWidth="1.5" />
        </svg>
      </div>

      <dl className="compass-metrics">
        <div>
          <dt>主风向</dt>
          <dd>{season.windDir}</dd>
        </div>
        <div>
          <dt>风速</dt>
          <dd>{season.windSpeed}</dd>
        </div>
        <div>
          <dt>能见度</dt>
          <dd>{season.visibility}</dd>
        </div>
        <div>
          <dt>昼长</dt>
          <dd>{season.daylight}</dd>
        </div>
      </dl>
    </aside>
  )
}

function SiteNav({ season }: { season: SeasonData }) {
  return (
    <header className="nav-wrap">
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <BrandSeal />
          <span>稻香小院</span>
          <span className="brand-sub">四季风物志</span>
        </a>
        <ul className="nav-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <span className="nav-season-pill" aria-live="polite">
            <i className="season-dot" aria-hidden="true" />
            {season.label} · {season.solarTerm}
          </span>
          <Button href="#book" small className="nav-cta">
            留一间房
          </Button>
        </div>
        <Menu className="menu" label="目录" icon={<Chevron />}>
          {LINKS.map(({ href, label }) => (
            <a key={href} className="menu-link" href={href}>
              {label}
            </a>
          ))}
          <Button href="#book" className="menu-cta">
            留一间房
          </Button>
        </Menu>
        <FullscreenExit />
      </nav>
    </header>
  )
}

function Hero({
  season,
  onSelectSeason,
}: {
  season: SeasonData
  onSelectSeason: (key: SeasonKey) => void
}) {
  return (
    <section className="hero wrap">
      <div className="hero-frame">
        {/* 纯 CSS 多层水彩天空与远山晕染层 */}
        <div className="hero-watercolor" aria-hidden="true">
          <div className="wash-sky" />
          <div className="wash-cloud-1" />
          <div className="wash-cloud-2" />
          <div className="wash-meadow" />
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">三鹰田野辑 · {season.skyNote}</p>
            <h1 key={season.key} className="hero-title">
              {season.headline}
            </h1>
            <p className="lede hero-lede">{season.lede}</p>

            {/* 核心交互：四季风物实时切换 */}
            <div className="season-switcher" role="group" aria-label="切换小院四季风物">
              {SEASON_ORDER.map((key) => {
                const item = SEASONS[key]
                const active = key === season.key
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    className={active ? 'season-btn is-active' : 'season-btn'}
                    onClick={() => onSelectSeason(key)}
                  >
                    <span className="season-btn-top">
                      <i className={`swatch-dot is-${key}`} aria-hidden="true" />
                      <span className="season-btn-name">{item.label}</span>
                    </span>
                    <span className="season-btn-term">{item.solarTerm}</span>
                  </button>
                )
              })}
            </div>

            <div className="hero-actions">
              <Button href="#book">看看当季空房</Button>
              <a className="hero-link" href="#journal">
                翻开{season.label}手账
              </a>
            </div>
          </div>

          <WindCompass season={season} />
        </div>
      </div>
    </section>
  )
}

function SeasonJournal({ season }: { season: SeasonData }) {
  const [leadItem, ...pairItems] = season.items

  return (
    <section className="journal wrap" id="journal">
      <div className="journal-grid">
        <div className="journal-sidebar">
          <header className="journal-head">
            <p className="eyebrow">小院手账 · {season.solarTerm}</p>
            <h2>{season.journalTitle}</h2>
            <p className="journal-lead">{season.journalLead}</p>
          </header>

          <div className="weather-panel" aria-label="当季田野气象">
            <p className="eyebrow">田野气象读数</p>
            <div className="weather-row">
              <div className="weather-meta">
                <span>空气湿度</span>
                <strong>{season.humidityPct}%</strong>
              </div>
              <Progress value={season.humidityPct} tone="primary" />
            </div>
            <div className="weather-row">
              <div className="weather-meta">
                <span>田野风力</span>
                <strong>{season.windSpeed}</strong>
              </div>
              <Progress value={season.windPct} tone="neutral" />
            </div>
            <div className="weather-row">
              <div className="weather-meta">
                <span>晴空日照</span>
                <strong>{season.daylight}</strong>
              </div>
              <Progress value={season.sunPct} tone="accent" />
            </div>
          </div>

          <figure className="quote-note">
            <blockquote>{season.quoteText}</blockquote>
            <figcaption>
              <Avatar>{season.quoteInitial}</Avatar>
              <span>{season.quoteAuthor}</span>
            </figcaption>
          </figure>
        </div>

        <div className="journal-cards" key={season.key}>
          <JournalCard item={leadItem} isLead />
          <div className="journal-pair">
            {pairItems.map((item) => (
              <JournalCard key={item.code} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function JournalCard({ item, isLead }: { item: SeasonItem; isLead?: boolean }) {
  return (
    <Card hover className={isLead ? 'journal-card is-lead' : 'journal-card'}>
      <div className={`swatch-head is-${item.swatch}`} aria-hidden="true">
        <span className="swatch-code">{item.code}</span>
        <span className="swatch-time">{item.time}</span>
      </div>
      <div className="journal-card-body">
        <div className="journal-card-tags">
          <Chip variant={isLead ? 'highlight' : 'selected'}>{item.tag}</Chip>
        </div>
        <h3>{item.title}</h3>
        <p>{item.copy}</p>
      </div>
    </Card>
  )
}

function TransitAndBook({ season }: { season: SeasonData }) {
  const [roomIndex, setRoomIndex] = useState(0)
  const [dateInput, setDateInput] = useState('')
  const [guestsInput, setGuestsInput] = useState('两位大人')
  const [withBreakfast, setWithBreakfast] = useState(true)
  const [dateError, setDateError] = useState<string | undefined>()
  const [toastMsg, setToastMsg] = useState<string | null>(null)

  const currentRoom = ROOMS[roomIndex]

  useEffect(() => {
    if (!toastMsg) return
    const timer = setTimeout(() => setToastMsg(null), 3200)
    return () => clearTimeout(timer)
  }, [toastMsg])

  const handleSubmit = () => {
    const trimmedDate = dateInput.trim()
    if (!trimmedDate) {
      setDateError('请先写下想住进来的日期，方便为您留灯。')
      return
    }
    setDateError(undefined)
    const mealNote = withBreakfast ? '含七点半早饭' : '不含早饭'
    setToastMsg(`字条已记下：${season.label}「${currentRoom.name}」· ${trimmedDate}（${mealNote}）。`)
  }

  return (
    <section className="stay wrap" id="transit">
      <div className="stay-grid">
        <div className="transit-panel">
          <header className="transit-head">
            <p className="eyebrow">支线列车 · 稻香前站</p>
            <h2>四班慢车穿过田野，下车走八分钟就闻到饭香。</h2>
          </header>

          <div className="table-scroll">
            <Table head={TRAIN_HEAD} body={TRAIN_BODY} />
          </div>

          <Alert tone="info">{season.transitNote}</Alert>
        </div>

        <div className="book-panel" id="book">
          <Card className="book-card">
            <div className="book-head">
              <p className="eyebrow">挑一间房</p>
              <h3>给小院留一张预约字条</h3>
            </div>

            <Tabs
              items={ROOMS.map((r) => r.name)}
              value={roomIndex}
              onChange={(idx) => setRoomIndex(idx)}
              aria-label="选房型"
              className="book-tabs"
            />

            <div className="book-room-meta">
              <div className="book-chips">
                {currentRoom.chips.map((c) => (
                  <Chip key={c.text} variant={c.variant}>
                    {c.text}
                  </Chip>
                ))}
              </div>
              <p className="book-room-note">{currentRoom.note}</p>
            </div>

            <div className="book-fields">
              <Field
                label="入住日期"
                placeholder="例如 8 月 12 日住两晚"
                value={dateInput}
                error={dateError}
                helper="周五、周六通常较早订满"
                onChange={(e) => {
                  setDateInput(e.target.value)
                  if (dateError) setDateError(undefined)
                }}
              />
              <Field
                label="同行人数"
                placeholder="两位大人一位小孩"
                value={guestsInput}
                onChange={(e) => setGuestsInput(e.target.value)}
              />
            </div>

            <Check
              type="checkbox"
              checked={withBreakfast}
              onChange={(e) => setWithBreakfast(e.target.checked)}
              className="book-check"
            >
              含七点半柴火早饭（当季时蔬与新米粥）
            </Check>

            <Alert tone="success">{season.bookAlert}</Alert>

            <div className="book-actions">
              <Button onClick={handleSubmit}>寄出预约字条</Button>
              <p className="book-note">不收订金，到了院子再结算。</p>
            </div>

            {toastMsg && <Toast className="book-toast">{toastMsg}</Toast>}
          </Card>
        </div>
      </div>
    </section>
  )
}

function Footer({ season }: { season: SeasonData }) {
  return (
    <footer className="footer wrap">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#">
            <BrandSeal />
            <span>稻香小院</span>
          </a>
          <p>
            当前正展：{season.label}卷（{season.solarTerm}）。顺着水渠走八分钟就能看见屋檐上的风向标。
          </p>
        </div>
        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="colophon">© 2026 稻香小院 · 乡间风物四季志</p>
    </footer>
  )
}
