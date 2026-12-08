import { useEffect, useState } from 'react'
import './example.css'
import { Button, Card, Chip, Menu, Progress, Tabs, FullscreenExit } from '../../src/ui'

interface MomentEntry {
  id: 'tea' | 'rain' | 'dusk'
  tabLabel: string
  dateLabel: string
  lightNote: string
  lines: string[]
  defaultMoods: string[]
}

const MOMENTS: MomentEntry[] = [
  {
    id: 'tea',
    tabLabel: '14:20 窗边热茶',
    dateLabel: '12月12日 周五',
    lightNote: '晴 · 南窗斜照 19°C',
    lines: [
      '午饭的蜜橘剥开时，指尖留了一点清苦的皮香。',
      '百叶窗把桌面切出五道光斑，茶杯刚好停在第二道里。',
      '不急着回消息，等这一壶白毫慢慢温下来。',
    ],
    defaultMoods: ['安稳', '屋里亮'],
  },
  {
    id: 'rain',
    tabLabel: '16:05 雨后书页',
    dateLabel: '12月10日 周三',
    lightNote: '阵雨初歇 · 柔散天光 15°C',
    lines: [
      '雨停后巷口飘来一阵湿润的松木与桂花余味。',
      '翻到上周折角的那一页，书脊里夹着半片干银杏。',
      '台灯先不开了，借着灰蓝天光再看十页。',
    ],
    defaultMoods: ['松一口气', '微困'],
  },
  {
    id: 'dusk',
    tabLabel: '17:40 橘色归途',
    dateLabel: '12月08日 周一',
    lightNote: '晚霞 · 暮色斜照 12°C',
    lines: [
      '走过天桥时，整条河面正被日落染成焦柿色。',
      '在街角面包房买了一只还微温的核桃黑麦。',
      '回到家先把包放下，在桌角写两句今天的光线。',
    ],
    defaultMoods: ['想散步', '安稳'],
  },
]

const MOOD_OPTIONS = ['安稳', '屋里亮', '松一口气', '微困', '想散步']

interface DayRecord {
  day: string
  date: string
  kind: 'sun' | 'cloud' | 'rain'
  weather: string
  mood: string
  excerpt: [string, string]
}

const WEEK_LOG: DayRecord[] = [
  {
    day: '一',
    date: '12月08日 周一',
    kind: 'sun',
    weather: '晴转晚霞 · 12°C',
    mood: '想散步',
    excerpt: ['傍晚在天桥上看了一眼焦柿色的河面。', '晚风有点凉，但怀里的黑麦面包还暖着。'],
  },
  {
    day: '二',
    date: '12月09日 周二',
    kind: 'sun',
    weather: '晴朗 · 16°C',
    mood: '清醒',
    excerpt: ['上午把堆了一周的旧邮件全部清完了。', '十一点的太阳照进厨房，煮了一锅红豆汤。'],
  },
  {
    day: '三',
    date: '12月10日 周三',
    kind: 'rain',
    weather: '阵雨初歇 · 15°C',
    mood: '松一口气',
    excerpt: ['雨点敲在铁皮雨棚上，听着反而容易专心。', '午后翻完了一本放了很久的建筑散文集。'],
  },
  {
    day: '四',
    date: '12月11日 周四',
    kind: 'cloud',
    weather: '多云 · 14°C',
    mood: '微困',
    excerpt: ['一整天都是柔和的漫射天光，窗帘没拉。', '两点半泡了陈皮普洱，靠在椅背上发了会儿呆。'],
  },
  {
    day: '五',
    date: '12月12日 周五',
    kind: 'sun',
    weather: '晴 · 南窗见光 19°C',
    mood: '安稳',
    excerpt: ['百叶窗的光斑一点点挪过桌面，像无声的日晷。', '周末就要来了，桌面收拾得只剩一只茶杯。'],
  },
  {
    day: '六',
    date: '12月13日 周六',
    kind: 'sun',
    weather: '晴好 · 18°C',
    mood: '舒展',
    excerpt: ['睡到九点半自然醒，被褥里有晒过的棉布味。', '下午骑车去植物园北门外喝了一杯热美式。'],
  },
  {
    day: '日',
    date: '12月14日 周日',
    kind: 'cloud',
    weather: '薄云 · 15°C',
    mood: '慢下来',
    excerpt: ['把买来的水仙放进素陶浅盘里，添好清水。', '明天又要开始忙了，今晚十点半前关灯。'],
  },
]

const LINKS = [
  { href: '#journal', label: '午后手记' },
  { href: '#chronicle', label: '纸面编年' },
  { href: '#weekly', label: '一周晴雨' },
]

const PAUSE_TOTAL_SECONDS = 15 * 60

function formatClock(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function WeatherGlyph({ kind }: { kind: DayRecord['kind'] }) {
  return <span className={`geo-weather is-${kind}`} aria-hidden="true" />
}

export default function Example() {
  const [momentIndex, setMomentIndex] = useState(0)
  const [selectedMoods, setSelectedMoods] = useState<Record<string, string[]>>({
    tea: MOMENTS[0].defaultMoods,
    rain: MOMENTS[1].defaultMoods,
    dusk: MOMENTS[2].defaultMoods,
  })
  const [secondsLeft, setSecondsLeft] = useState(PAUSE_TOTAL_SECONDS)
  const [isPausedRunning, setIsPausedRunning] = useState(false)
  const [activeDayIndex, setActiveDayIndex] = useState(4)

  const currentMoment = MOMENTS[momentIndex]
  const activeMoods = selectedMoods[currentMoment.id] ?? []
  const activeDay = WEEK_LOG[activeDayIndex]
  const elapsedPercent = Math.round(((PAUSE_TOTAL_SECONDS - secondsLeft) / PAUSE_TOTAL_SECONDS) * 100)

  useEffect(() => {
    if (!isPausedRunning) return
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsPausedRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isPausedRunning])

  const toggleMood = (mood: string) => {
    setSelectedMoods((prev) => {
      const current = prev[currentMoment.id] ?? []
      const exists = current.includes(mood)
      const next = exists ? current.filter((item) => item !== mood) : [...current, mood]
      return { ...prev, [currentMoment.id]: next }
    })
  }

  const handleToggleTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(PAUSE_TOTAL_SECONDS)
      setIsPausedRunning(true)
      return
    }
    setIsPausedRunning((prev) => !prev)
  }

  const handleResetTimer = () => {
    setIsPausedRunning(false)
    setSecondsLeft(PAUSE_TOTAL_SECONDS)
  }

  const handleHeroAction = () => {
    if (!isPausedRunning) {
      if (secondsLeft === 0) setSecondsLeft(PAUSE_TOTAL_SECONDS)
      setIsPausedRunning(true)
    }
    document.getElementById('afternoon-desk')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <article data-surface data-style="healing-warm">
      <header className="nav-wrap">
        <nav className="nav wrap" aria-label="主导航">
          <a className="brand" href="#">
            <span className="brand-seal" aria-hidden="true" />
            <span className="brand-zh">晒台</span>
            <span className="brand-en">Shaitai</span>
          </a>

          <ul className="nav-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          <Button href="#afternoon-desk" small className="nav-cta">
            记下此刻
          </Button>

          <Menu className="menu" label="目录" icon={<Chevron />}>
            {LINKS.map(({ href, label }) => (
              <a key={href} className="menu-link" href={href}>
                {label}
              </a>
            ))}
            <Button href="#afternoon-desk" className="menu-cta">
              记下此刻
            </Button>
          </Menu>
          <FullscreenExit />
        </nav>
      </header>

      <main>
        {/* Hero：5/7 非对称编排，左侧衬线大字与短导语，右侧百叶窗斜光纸面手记台 */}
        <section className="hero wrap" id="journal">
          <div className="hero-copy">
            <p className="eyebrow">冬日午后 · 纸上生活手记</p>
            <h1 className="hero-title">
              慢一点，
              <br />
              下午还很长。
            </h1>
            <p className="lede">
              三两行字，接住今天屋里的一片光。
              <br />
              不打卡，不连续，也不催你。
            </p>
            <div className="hero-actions">
              <Button onClick={handleHeroAction}>
                {isPausedRunning ? '回到十五分钟停顿' : '开始十五分钟停顿'}
              </Button>
              <span className="hero-issue">Volume 14 · 冬至卷</span>
            </div>
          </div>

          <div className="blinds-stage" data-moment={currentMoment.id} id="afternoon-desk">
            <div className="blinds-backdrop" aria-hidden="true" />
            <div className="blinds-slats" aria-hidden="true" />
            <div className="blinds-glow" aria-hidden="true" />

            <Card className="desk-card">
              <div className="desk-top">
                <Tabs
                  className="desk-tabs"
                  items={MOMENTS.map((item) => item.tabLabel)}
                  value={momentIndex}
                  onChange={setMomentIndex}
                  aria-label="切换午后光影时段"
                />
              </div>

              <div className="desk-meta">
                <span className="desk-date">{currentMoment.dateLabel}</span>
                <span className="desk-light">
                  <span className="desk-light-dot" aria-hidden="true" />
                  {currentMoment.lightNote}
                </span>
              </div>

              <div className="desk-lines" key={currentMoment.id}>
                {currentMoment.lines.map((line, index) => (
                  <p key={line} className={index === currentMoment.lines.length - 1 ? 'is-soft' : undefined}>
                    {line}
                  </p>
                ))}
              </div>

              <div className="desk-moods" role="group" aria-label="标记此刻心境">
                {MOOD_OPTIONS.map((mood) => {
                  const selected = activeMoods.includes(mood)
                  return (
                    <button
                      key={mood}
                      type="button"
                      className="mood-btn"
                      aria-pressed={selected}
                      onClick={() => toggleMood(mood)}
                    >
                      <Chip variant={selected ? 'selected' : 'default'}>{mood}</Chip>
                    </button>
                  )
                })}
              </div>

              <div className="pause-box">
                <div className="pause-head">
                  <div className="pause-title-group">
                    <span className="pause-label">十五分钟午后停顿</span>
                    <span className="pause-status">
                      {secondsLeft === 0
                        ? '这一段静息已经收好，茶温刚好'
                        : isPausedRunning
                          ? '窗光慢慢移动，此刻不必回复任何事'
                          : '随时可以停下，也可以随时继续'}
                    </span>
                  </div>
                  <span className="pause-clock" aria-live="polite">
                    {formatClock(secondsLeft)}
                  </span>
                </div>

                <Progress value={elapsedPercent} tone="primary" />

                <div className="pause-controls">
                  <Button variant="tonal" small onClick={handleToggleTimer}>
                    {secondsLeft === 0 ? '再来十五分钟' : isPausedRunning ? '暂歇一下' : '开始停顿'}
                  </Button>
                  <Button variant="ghost" small onClick={handleResetTimer} disabled={secondsLeft === PAUSE_TOTAL_SECONDS && !isPausedRunning}>
                    重置时刻
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* 编辑部非对称双栏：左栏编年长评与装帧引文，右栏一周晴雨索引联动手记 */}
        <section className="editorial wrap">
          <div className="chronicle-col" id="chronicle">
            <p className="eyebrow">纸面编年 · 为什么只留三行</p>
            <h2>纸上的时间，不按秒计算</h2>
            <p className="chronicle-p">
              多数记录工具总想帮你统计效率：连续打卡多少天、字数有没有超过上周、心情曲线是不是足够积极。但在晒台，那些数字都被放回抽屉里。
            </p>
            <p className="chronicle-p">
              你只需要留下一句今天的光线、一碗热汤的温度，或者一段不想被打扰的十五分钟。写不满三行也没关系，留白本来就是纸面的一部分。
            </p>

            <figure className="editorial-quote">
              <blockquote>
                以前写日记，总像在完成一项任务，断掉两天就不想再翻开。现在更像回家先把包放下，趁茶还没凉，在桌角记两句今天的太阳。
              </blockquote>
              <figcaption>
                十二月读者来信 · 杭州南山路邮简
              </figcaption>
            </figure>
          </div>

          <div className="weekly-col" id="weekly">
            <Card className="weekly-card">
              <div className="weekly-head">
                <div>
                  <p className="eyebrow">一周晴雨索引</p>
                  <h3>第 50 周 · 五日见晴</h3>
                </div>
                <span className="weekly-hint">点选日期翻阅</span>
              </div>

              <div className="weekly-strip" role="tablist" aria-label="一周七日心情索引">
                {WEEK_LOG.map((entry, index) => {
                  const active = index === activeDayIndex
                  return (
                    <button
                      key={entry.day}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`weekly-day${active ? ' is-active' : ''}`}
                      onClick={() => setActiveDayIndex(index)}
                    >
                      <WeatherGlyph kind={entry.kind} />
                      <span className="weekly-day-name">周{entry.day}</span>
                      <span className="weekly-day-mood">{entry.mood}</span>
                    </button>
                  )
                })}
              </div>

              <div className="weekly-excerpt" key={activeDay.date} role="tabpanel">
                <div className="weekly-excerpt-head">
                  <span className="weekly-excerpt-date">{activeDay.date}</span>
                  <span className="weekly-excerpt-weather">{activeDay.weather}</span>
                </div>
                <div className="weekly-excerpt-lines">
                  {activeDay.excerpt.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="weekly-excerpt-foot">
                  <Chip variant="highlight">{activeDay.mood}</Chip>
                  <span className="weekly-page-num">No. 0{activeDayIndex + 1} / 07</span>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      {/* 书志式页脚 */}
      <footer className="footer wrap">
        <div className="footer-brand-col">
          <a className="brand" href="#">
            <span className="brand-seal" aria-hidden="true" />
            <span className="brand-zh">晒台</span>
            <span className="brand-en">Shaitai</span>
          </a>
          <p className="footer-note">太阳西斜之前，把今天安放好。</p>
        </div>

        <dl className="colophon-specs">
          <div>
            <dt>刊印字阶</dt>
            <dd>Instrument Serif · 思源宋体</dd>
          </div>
          <div>
            <dt>纸面底色</dt>
            <dd>暖棉纸白 · 焦柿红</dd>
          </div>
          <div>
            <dt>卷期</dt>
            <dd>2026 冬日卷 · 慢慢做，慢慢用</dd>
          </div>
        </dl>

        <ul className="footer-links">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  )
}
