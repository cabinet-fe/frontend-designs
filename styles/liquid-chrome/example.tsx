import { useLayoutEffect, useRef, useState } from 'react'
import { Button, FullscreenExit } from '../../src/ui'
import { forms, sculpt } from './sculpture'
import './example.css'

export default function Example() {
  const [index, setIndex] = useState(0)
  const form = forms[index]
  const canvas = useRef<HTMLCanvasElement>(null)

  useLayoutEffect(() => {
    sculpt(canvas.current!, form)
  }, [form])

  function download() {
    const link = document.createElement('a')
    link.download = form.name.toLowerCase() + '.png'
    link.href = canvas.current!.toDataURL()
    link.click()
  }

  return (
    <article data-surface data-style="liquid-chrome">
      <div className="studio">
        <nav className="wrap">
          <a className="mark" href="#">FORM FM</a>
          <span className="t-label">金属形态实验室</span>
          <a className="index-link t-label" href="#forms">形态索引</a>
          <FullscreenExit />
        </nav>
        <section className="wrap stage" aria-label="铬银雕塑">
          <div className="copy">
            <p className="t-label">SHAPE STUDIES</p>
            <h1 aria-live="polite">{form.name}</h1>
            <Button onClick={() => setIndex((index + 1) % forms.length)}>
              变换形态
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <ellipse cx="12" cy="12" rx="10.5" ry="5" transform="rotate(-40 12 12)" />
                <circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="1" />
              </svg>
            </Button>
          </div>
          <figure>
            <canvas ref={canvas} key={form.name} width="1200" height="990" role="img" aria-label={`镜面铬银雕塑 · ${form.title}`} />
          </figure>
        </section>
        <div className="wrap caption t-label">
          <span>{String(index + 1).padStart(2, '0')} &nbsp; / &nbsp; {String(forms.length).padStart(2, '0')}</span>
          <span>LIQUID CHROME</span>
        </div>
      </div>
      <section id="forms" className="wrap index">
        <header>
          <h2>形态索引</h2>
          <Button variant="secondary" onClick={download}>下载 {form.name} PNG</Button>
        </header>
        {forms.map((item, i) => (
          <a href="#" key={item.name} aria-current={index === i ? 'true' : undefined} onClick={() => setIndex(i)}>
            <span className="t-label">{String(i + 1).padStart(2, '0')}</span>
            <strong className="t-h1">{item.name}</strong>
            <span>{item.title}</span>
            <span className="note">{item.note}</span>
            <span className="status t-label">{index === i ? '展示中' : '查看'}</span>
          </a>
        ))}
      </section>
    </article>
  )
}
