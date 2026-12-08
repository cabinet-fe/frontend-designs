import { useState } from 'react'
import './example.css'
import { Alert, Button, Card, Check, Chip, Field, FullscreenExit, Menu, Progress, Switch, Table, Tabs, Toast } from '../../src/ui'

const LINKS = [
  { href: '#tools', label: '工具' },
  { href: '#log', label: '更新' },
  { href: '#guest', label: '留言' },
]

const TOOLS = [
  { name: '便签.exe', kind: '桌面', icon: 'doc', note: '贴在桌面上的小便签，关机也不会丢。' },
  { name: '番茄钟', kind: '效率', icon: 'clock', note: '二十五分钟一档，到点会响一声。' },
  { name: '磁盘占用', kind: '系统', icon: 'disk', note: '看看哪个文件夹最占地方。' },
  { name: '文件夹整理', kind: '系统', icon: 'folder', note: '按日期把下载目录归档。' },
  { name: '留言板', kind: '桌面', icon: 'mail', note: '给未来的自己留一句话。' },
]

const CHANGELOG = [
  ['1.4', '便签.exe', '修了关机后便签丢失的问题'],
  ['1.3', '番茄钟', '新增长按暂停'],
  ['1.2', '磁盘占用', '扫描速度提高了一倍'],
  ['1.1', '文件夹整理', '支持自定义规则'],
  ['1.0', '全套', '第一个能用的版本'],
]

const PIXELS: Record<string, string[]> = {
  folder: [
    '................',
    '................',
    '..######........',
    '..#....#######..',
    '..#...........#.',
    '..#...........#.',
    '..#...........#.',
    '..#...........#.',
    '..#...........#.',
    '..#...........#.',
    '..#############.',
  ],
  disk: [
    '.##############.',
    '.#......##.....#',
    '.#......##.....#',
    '.#.............#',
    '.#...#######...#',
    '.#...#.....#...#',
    '.#...#.....#...#',
    '.#...#######...#',
    '.#.............#',
    '.##############.',
  ],
  clock: [
    '....########....',
    '...##......##...',
    '..##........##..',
    '..#..........#..',
    '..#.....##...#..',
    '..#.....##...#..',
    '..#.....#####...',
    '..#..........#..',
    '..##........##..',
    '...##......##...',
    '....########....',
  ],
  mail: [
    '.##############.',
    '.#............#.',
    '.##..........##.',
    '.###........###.',
    '.####......####.',
    '.#####....#####.',
    '.######..######.',
    '.##############.',
    '.##############.',
  ],
  doc: [
    '..############..',
    '..#..........#..',
    '..#.########.#..',
    '..#..........#..',
    '..#.########.#..',
    '..#..........#..',
    '..#.########.#..',
    '..#..........#..',
    '..############..',
  ],
  face: [
    '....########....',
    '...##......##...',
    '..##........##..',
    '..#..##..##..#..',
    '..#..........#..',
    '..#....##....#..',
    '..#..........#..',
    '..##........##..',
    '...##......##...',
    '....########....',
  ],
}

function PixelIcon({ name }: { name: string }) {
  const rows = PIXELS[name]
  return (
    <svg className="px-icon" viewBox={`0 0 16 ${rows.length}`} shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      {rows.flatMap((row, y) => [...row].map((cell, x) => (cell === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
    </svg>
  )
}

export default function Example() {
  const [tab, setTab] = useState(0)
  const shown = TOOLS.filter((tool) => tab === 0 || tool.kind === ['桌面', '效率', '系统'][tab - 1])
  return (
    <article data-surface data-style="retro-os">
      <header className="menubar">
        <div className="wrap bar">
          <a className="brand" href="#top">
            阿树的桌面
          </a>
          <ul className="bar-links">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <span className="clock">17:42</span>
          <FullscreenExit />
          <Menu
            className="menu"
            label="菜单"
            icon={
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M2 4h12M2 8h12M2 12h12" />
              </svg>
            }
          >
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </Menu>
        </div>
      </header>

      <main className="desk" id="top">
        <div className="wrap">
          <Card className="win win-main">
            <div className="win-bar">
              <span className="win-title">关于这台电脑</span>
              <span className="win-box" aria-hidden="true" />
            </div>
            <div className="win-body main-body">
              <div>
                <p className="eyebrow">ReadMe · 最后修改 11 月 12 日</p>
                <h1>一个人写的五个小工具。</h1>
                <p className="t-lede">这里是阿树的桌面。所有东西都是一个人在业余时间写的，不大，但每个都自己天天在用。</p>
                <div className="actions">
                  <Button href="#tools">打开工具</Button>
                  <Button variant="secondary" href="#guest">
                    写留言
                  </Button>
                </div>
              </div>
              <div className="self-portrait" aria-hidden="true">
                <PixelIcon name="face" />
                <span className="t-caption">系统自画像 · 16 × 16</span>
              </div>
            </div>
          </Card>

          <div className="win-row">
            <Card className="win" id="tools">
              <div className="win-bar">
                <h2 className="win-title">小工具</h2>
                <span className="win-box" aria-hidden="true" />
              </div>
              <div className="win-body">
                <Tabs items={['全部', '桌面', '效率', '系统']} value={tab} onChange={setTab} />
                <ul className="files">
                  {shown.map((tool) => (
                    <li key={tool.name} className="file">
                      <PixelIcon name={tool.icon} />
                      <span className="file-name">{tool.name}</span>
                      <span className="file-note">{tool.note}</span>
                      <Chip>{tool.kind}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="win" id="log">
              <div className="win-bar">
                <h2 className="win-title">更新日志</h2>
                <span className="win-box" aria-hidden="true" />
              </div>
              <div className="win-body">
                <Table head={['版本', '工具', '改了什么']} body={CHANGELOG} />
                <div className="storage">
                  <span className="t-caption">C: 已用空间</span>
                  <Progress value={64} />
                  <Progress value={31} tone="accent" />
                  <Progress value={88} tone="neutral" />
                </div>
                <Alert tone="info">便签.exe 1.4 可以直接覆盖安装，不需要卸载旧版本。</Alert>
              </div>
            </Card>
          </div>

          <div className="win-row">
            <Card className="win" id="guest">
              <div className="win-bar">
                <h2 className="win-title">留言板</h2>
                <span className="win-box" aria-hidden="true" />
              </div>
              <form className="win-body" onSubmit={(event) => event.preventDefault()}>
                <Field label="昵称" placeholder="给自己起个代号" />
                <Field label="想说的" placeholder="一句话就行" />
                <div className="opts">
                  <Check type="checkbox" defaultChecked>
                    公开显示
                  </Check>
                  <div className="opt">
                    <Switch defaultChecked aria-label="开机自动打开留言板" />
                    <span>开机自动打开</span>
                  </div>
                </div>
                <Button type="submit">写下来</Button>
                <Toast>已保存到桌面</Toast>
              </form>
            </Card>

            <Card className="win win-note">
              <div className="win-bar">
                <h2 className="win-title">系统信息</h2>
                <span className="win-box" aria-hidden="true" />
              </div>
              <div className="win-body">
                <dl className="sys">
                  <div>
                    <dt>系统</dt>
                    <dd>桌面 1.4</dd>
                  </div>
                  <div>
                    <dt>内存</dt>
                    <dd>够用</dd>
                  </div>
                  <div>
                    <dt>工具数量</dt>
                    <dd>5</dd>
                  </div>
                  <div>
                    <dt>下次备份</dt>
                    <dd>周日 22:00</dd>
                  </div>
                </dl>
                <Alert tone="danger">磁盘空间不足 10%，建议运行「磁盘占用」。</Alert>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <footer className="status">
        <div className="wrap status-inner">
          <span>阿树的桌面 · 没有版权，随便用</span>
          <span>版式示意 · 工具均为虚构</span>
        </div>
      </footer>
    </article>
  )
}
