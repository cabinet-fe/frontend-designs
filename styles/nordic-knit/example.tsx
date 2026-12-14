import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Button, FullscreenExit } from '../../src/ui'
import { chart, columns, knit, motifs, rows } from './knit'
import './example.css'

const yarns = [
  { name: '蔓越莓红', token: 'primary' },
  { name: '松针绿', token: 'pine' },
  { name: '靛青蓝', token: 'indigo' },
]

export default function Example() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [yarn, setYarn] = useState(yarns[0])
  const [motif, setMotif] = useState(motifs[0])
  const cells = useMemo(() => chart(motif), [motif])

  useLayoutEffect(() => {
    knit(canvas.current!, cells, yarn.token)
  }, [cells, yarn])

  return (
    <article data-surface data-style="nordic-knit" style={{ '--thread': `var(--color-${yarn.token})` } as CSSProperties}>
      <nav className="wrap">
        <a className="wordmark" href="#">Selbu</a>
        <span className="t-label">针织配色簿</span>
        <a className="t-label" href="#chart">花样图解</a>
        <FullscreenExit />
      </nav>
      <section aria-label="配色预览">
        <canvas ref={canvas} role="img" aria-label={`${yarn.name}与燕麦白交织的${motif.name}花带`} />
        <div className="wrap choice">
          <div>
            <h1>冬日提花</h1>
            <p aria-live="polite">{motif.name} · {yarn.name}与燕麦白</p>
          </div>
          <div className="yarns" role="group" aria-label="选毛线">
            {yarns.map((item) => (
              <button type="button" key={item.token} aria-label={item.name} aria-pressed={yarn === item}
                style={{ color: `var(--color-${item.token})` }} onClick={() => setYarn(item)}>
                <span />
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap pattern" id="chart">
        <div>
          <h2>花样图解</h2>
          <div className="motifs" role="group" aria-label="选花型">
            {motifs.map((item) => (
              <Button key={item.name} variant={motif === item ? 'primary' : 'secondary'}
                aria-pressed={motif === item} onClick={() => setMotif(item)}>{item.name}</Button>
            ))}
          </div>
          <p aria-live="polite">{motif.description}</p>
          <a className="return t-label" href="#">回看整幅织样</a>
        </div>
        <figure>
          <svg viewBox={`0 0 ${columns} ${rows}`} role="img" aria-label={motif.name + '单元配色图'}>
            {cells.map((line, row) => (
              <g key={row} transform={`translate(0 ${row})`}>
                {line.map((pale, col) => (
                  <rect key={col} x={col} width=".94" height=".94" fill={pale ? 'var(--color-oat)' : 'var(--thread)'} />
                ))}
              </g>
            ))}
          </svg>
          <figcaption className="t-caption">一个循环 · {columns} 针 × {rows} 行</figcaption>
        </figure>
      </section>
    </article>
  )
}
