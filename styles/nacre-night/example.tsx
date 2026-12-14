import { useId, useState } from 'react'
import { Button, FullscreenExit } from '../../src/ui'
import './example.css'

const lights = ['青辉', '绛霞', '月白']
const fragments = [
  {
    name: '翅脉', view: '282 75 150 100',
    text: '长贝片顺着翅脉放射。越接近翅尖，片与片之间的漆线越细。转动光源时，相邻两片会先后从青绿转向粉紫。',
  },
  {
    name: '眼斑', view: '286 157 132 88',
    text: '用窄窄的金环收住一粒亮贝，四周让出一圈黑漆。眼斑的明暗分界比翅脉更清楚，远看也能找到它。',
  },
  {
    name: '尾突', view: '236 271 144 96',
    text: '翅尾先收细，再舒展成水滴。最后一片贝壳独自悬在金线里，和触须末端的小亮点遥遥相对。',
  },
]

const shards = [
  'M8 -17 Q70 -127 204 -132 Q114 -115 73 -78 Q36 -53 8 -17',
  'M12 -15 Q85 -95 148 -104 C130 -85 90 -64 83 -55 Q34 -28 12 -15',
  'M9 -8 Q75 -47 87 -52 Q103 -50 123 -40 Q97 -17 9 -8',
  'M12 -4 Q65 -10 79 -13 Q59 2 12 0',
  'M94 -57 Q112 -73 147 -97 Q140 -72 130 -50 Q105 -58 94 -57',
  'M135 -43 Q154 -77 157 -103 Q174 -112 185 -112 Q172 -81 135 -43',
  'M146 -42 Q180 -81 194 -113 Q176 -59 146 -42',
  'M86 -14 Q112 -26 129 -38 L149 -39 Q98 -7 86 -14',
  'M12 4 Q74 4 99 -5 C148 10 140 37 119 54 Q96 17 12 4',
  'M14 10 Q81 17 104 52 Q69 44 14 10',
  'M13 15 Q45 38 67 46 Q55 65 56 82 Q25 60 13 15',
  'M10 18 Q24 64 48 87 Q70 104 56 139 Q53 110 39 98 Q12 78 10 18',
  'M79 48 Q89 57 109 60 Q69 89 66 107 Q55 79 79 48',
  'M59 132 C71 154 64 156 66 164 Q64 179 55 163 Q51 151 59 132',
  'M40 -103 Q48 -117 58 -111 Q58 -105 40 -103',
  'M124 58 Q135 46 144 28 Q143 55 107 74Z',
  'M101 7 Q77 1 68 4 Q83 6 105 14Z',
]
const shell = ['pink', 'iris', 'deep', 'azure', 'green', 'light', 'iris', 'azure', 'green']

function Butterfly({ light, detail }: { light: number; detail?: typeof fragments[number] }) {
  const id = useId()
  return (
    <svg viewBox={detail?.view ?? '0 0 480 386'} role="img" aria-label={detail?.name ?? '金线环绕的螺钿凤蝶'}>
      <defs>
        {[0, 1, 2, 3].map((phase) => (
          <linearGradient key={phase} id={id + phase} x2="100%" y2={phase % 2 ? '50%' : '90%'}>
            {shell.map((_, index) => (
              <stop key={index} offset={index / (shell.length - 1)}
                stopColor={`var(--color-shell-${shell[(index + phase * 2 + light * 3) % shell.length]})`} />
            ))}
          </linearGradient>
        ))}
        <pattern id={id + 'lines'} width="7" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)">
          <path d="M0 0V20 M2 0V20 M5 0V20" stroke="var(--color-bg)" strokeWidth=".4" opacity=".26" />
          <path d="M1 0V20 M4 0V20" stroke="var(--color-text)" strokeWidth=".7" opacity=".25" />
        </pattern>
        <g id={id + 'wing'}>
          <path stroke="currentColor" strokeWidth=".85" fill="none"
            d="M2 -35 Q16 -97 53 -108 M8 -11 C86 -145 184 -126 214 -137 Q197 -41 110 -6 C188 25 132 88 100 91 Q67 97 71 166 Q62 194 48 161 C45 133 60 124 34 99 Q8 75 8 -11Z" />
          {shards.map((d, index) => <path key={d} d={d} fill={`url(#${id}${index % 4})`} />)}
          <path d={shards.join(' ')} fill={`url(#${id}lines)`} />
          {Array.from({ length: 15 }, (_, i) => {
            const t = i / 14
            return (
              <g key={i} fill="currentColor">
                <circle cx={151 + 53 * t} cy={-105 - 20 * t} r="1.45" />
                <circle cx={106 + 92 * t} cy={-9 - 58 * t - 50 * t * t} r="1.85" />
                <circle cx={140 - 69 * t + 8 * Math.sin(t * Math.PI * 2)} cy={14 + 79 * t} r="2" />
              </g>
            )
          })}
          {[[111, 20, 12], [79, 64, 8], [124, -75, 8], [26, 62, 3.5]].map(([x, y, r]) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r={r} fill="var(--color-bg)" />
              <circle r={r * .73} fill="none" stroke="currentColor" strokeWidth="1" />
              <circle r={r * .4} fill="var(--color-primary)" />
            </g>
          ))}
        </g>
      </defs>
      <g transform="translate(240 183)">
        {!detail && (
          <g fill="currentColor">
            <circle cy="9" r="165" stroke="currentColor" opacity=".65" strokeWidth=".4" fill="none" />
            {Array.from({ length: 236 }, (_, i) => {
              const a = i * 2.4
              const r = 165 + Math.sin(i * 42) * (i % 42)
              return <circle key={i} cx={Math.cos(a) * r} cy={9 + Math.sin(a) * r} r={.26 + (i % 7) * .1} />
            })}
          </g>
        )}
        <use href={`#${id}wing`} />
        <use href={`#${id}wing`} transform="scale(-1 1)" />
        <path d="M0 -31 C-13 -22 -5 22 0 58 C5 22 13 -22 0 -31" fill={`url(#${id}1)`} />
        <circle cy="-35" r="5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default function Example() {
  const [light, setLight] = useState(0)
  const [detail, setDetail] = useState(fragments[0])
  return (
    <article data-surface data-style="nacre-night">
      <nav className="frame">
        <a className="museum t-h3" href="#"><span aria-hidden="true" />漆物馆</a>
        <span className="en t-label">Nacre</span>
        <a className="t-label" href="#study">纹样细读</a>
        <FullscreenExit />
      </nav>
      <section className="frame exhibit">
        <div className="title">
          <h1>蝶影</h1>
          <p>螺钿纹样展</p>
        </div>
        <figure><Butterfly light={light} /></figure>
        <div className="light">
          <Button variant="ghost" onClick={() => setLight((light + 1) % lights.length)}>
            转动光源
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M20 10a8.3 8.3 0 1 0 -.5 6M20 4v6h-6" />
            </svg>
          </Button>
          <span className="t-caption" aria-live="polite">{lights[light]}</span>
        </div>
      </section>
      <section className="frame study" id="study">
        <figure><Butterfly light={light} detail={detail} /></figure>
        <div>
          <h2>纹样细读</h2>
          <div className="parts" role="group" aria-label="放大局部">
            {fragments.map((part) => (
              <Button key={part.name} variant={part === detail ? 'tonal' : 'ghost'}
                aria-pressed={part === detail} onClick={() => setDetail(part)}>{part.name}</Button>
            ))}
          </div>
          <p aria-live="polite">{detail.text}</p>
        </div>
      </section>
      <footer className="frame t-label"><span>漆物馆 · 蝶影</span><a href="#">回到展首</a></footer>
    </article>
  )
}
