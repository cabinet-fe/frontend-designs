import { useState, type FormEvent } from 'react'
import './example.css'
import { Alert, Button, Check, Field, Menu, Switch, Tabs, FullscreenExit } from '../../src/ui'

interface RectSpec {
  x: number
  y: number
  w: number
  h: number
}

interface LineSpec {
  x1: number
  y1: number
  x2: number
  y2: number
}

interface ProjectSpec {
  id: string
  name: string
  latin: string
  type: string
  place: string
  year: string
  span: string
  area: string
  levels: string
  structure: string
  note: string
  xAxes: { label: string; pos: number }[]
  yAxes: { label: string; pos: number }[]
  plan: {
    zones: RectSpec[]
    walls: RectSpec[]
    columns: [number, number][]
    core: RectSpec
    coreLabel: string
    dimensions: { x1: number; x2: number; y: number; text: string }[]
  }
  elevation: {
    datums: { y: number; label: string }[]
    masses: RectSpec[]
    slabs: RectSpec[]
    fins: LineSpec[]
    core: RectSpec
    coreLabel: string
  }
}

const NAV_LINKS = [
  { href: '#yearbook', label: '01 年鉴' },
  { href: '#blueprint', label: '02 图谱' },
  { href: '#method', label: '03 方法' },
  { href: '#visit', label: '04 预约' },
]

const PROJECTS: ProjectSpec[] = [
  {
    id: '01',
    name: '垂直庭院',
    latin: 'VERTICAL COURTYARD',
    type: '居住',
    place: '杭州',
    year: '2024',
    span: '8.4 × 8.4 m',
    area: '1,420 m²',
    levels: '4F',
    structure: '现浇清水混凝土框剪',
    note: '三跨正方形平面围绕中央偏置天井展开，垂直交通核心筒压实西侧轴线。',
    xAxes: [
      { label: '1', pos: 130 },
      { label: '2', pos: 295 },
      { label: '3', pos: 460 },
      { label: '4', pos: 625 },
    ],
    yAxes: [
      { label: 'A', pos: 92 },
      { label: 'B', pos: 224 },
      { label: 'C', pos: 356 },
    ],
    plan: {
      zones: [
        { x: 130, y: 92, w: 495, h: 264 },
        { x: 315, y: 120, w: 145, h: 120 },
      ],
      walls: [
        { x: 126, y: 88, w: 503, h: 8 },
        { x: 126, y: 352, w: 503, h: 8 },
        { x: 126, y: 88, w: 8, h: 272 },
        { x: 621, y: 88, w: 8, h: 272 },
        { x: 291, y: 88, w: 6, h: 164 },
        { x: 457, y: 170, w: 6, h: 190 },
        { x: 130, y: 221, w: 165, h: 6 },
      ],
      columns: [
        [130, 92], [295, 92], [460, 92], [625, 92],
        [130, 224], [295, 224], [460, 224], [625, 224],
        [130, 356], [295, 356], [460, 356], [625, 356],
      ],
      core: { x: 295, y: 224, w: 96, h: 72 },
      coreLabel: 'CORE / ATRIUM',
      dimensions: [{ x1: 130, x2: 295, y: 392, text: '8,400' }],
    },
    elevation: {
      datums: [
        { y: 104, label: '+14.400' },
        { y: 170, label: '+10.800' },
        { y: 236, label: '+7.200' },
        { y: 302, label: '+3.600' },
        { y: 368, label: '±0.000' },
      ],
      masses: [
        { x: 130, y: 104, w: 495, h: 264 },
        { x: 295, y: 170, w: 165, h: 132 },
      ],
      slabs: [
        { x: 124, y: 104, w: 507, h: 7 },
        { x: 124, y: 170, w: 507, h: 6 },
        { x: 124, y: 236, w: 507, h: 6 },
        { x: 124, y: 302, w: 507, h: 6 },
      ],
      fins: [
        { x1: 185, y1: 111, x2: 185, y2: 368 },
        { x1: 240, y1: 111, x2: 240, y2: 368 },
        { x1: 515, y1: 111, x2: 515, y2: 368 },
        { x1: 570, y1: 111, x2: 570, y2: 368 },
      ],
      core: { x: 295, y: 104, w: 64, h: 264 },
      coreLabel: 'CORE SHAFT',
    },
  },
  {
    id: '02',
    name: '山脊美术馆',
    latin: 'RIDGE GALLERY',
    type: '文化',
    place: '松阳',
    year: '2023',
    span: '9.6 × 6.0 m',
    area: '3,860 m²',
    levels: '2F + B1',
    structure: '悬挑钢桁架 + 毛石基座',
    note: '长条形展厅顺山势悬挑 11 米，西端观景塔与红色楼梯核形成唯一竖向锚点。',
    xAxes: [
      { label: '1', pos: 120 },
      { label: '2', pos: 250 },
      { label: '3', pos: 450 },
      { label: '4', pos: 640 },
    ],
    yAxes: [
      { label: 'A', pos: 110 },
      { label: 'B', pos: 220 },
      { label: 'C', pos: 330 },
    ],
    plan: {
      zones: [
        { x: 120, y: 110, w: 520, h: 110 },
        { x: 120, y: 220, w: 330, h: 110 },
      ],
      walls: [
        { x: 116, y: 106, w: 528, h: 8 },
        { x: 116, y: 217, w: 528, h: 6 },
        { x: 116, y: 326, w: 338, h: 8 },
        { x: 116, y: 106, w: 8, h: 228 },
        { x: 446, y: 217, w: 8, h: 117 },
        { x: 636, y: 106, w: 8, h: 117 },
      ],
      columns: [
        [120, 110], [250, 110], [450, 110], [640, 110],
        [120, 220], [250, 220], [450, 220], [640, 220],
        [120, 330], [250, 330], [450, 330],
      ],
      core: { x: 132, y: 122, w: 72, h: 84 },
      coreLabel: 'TOWER CORE',
      dimensions: [{ x1: 250, x2: 450, y: 392, text: '9,600' }],
    },
    elevation: {
      datums: [
        { y: 92, label: '+16.200' },
        { y: 184, label: '+9.600' },
        { y: 276, label: '+4.800' },
        { y: 368, label: '±0.000' },
      ],
      masses: [
        { x: 120, y: 92, w: 130, h: 276 },
        { x: 250, y: 184, w: 390, h: 92 },
        { x: 250, y: 276, w: 200, h: 92 },
      ],
      slabs: [
        { x: 116, y: 92, w: 138, h: 7 },
        { x: 250, y: 184, w: 396, h: 7 },
        { x: 250, y: 276, w: 396, h: 6 },
      ],
      fins: [
        { x1: 300, y1: 191, x2: 300, y2: 276 },
        { x1: 350, y1: 191, x2: 350, y2: 276 },
        { x1: 400, y1: 191, x2: 400, y2: 276 },
        { x1: 450, y1: 191, x2: 450, y2: 276 },
        { x1: 500, y1: 191, x2: 500, y2: 276 },
        { x1: 550, y1: 191, x2: 550, y2: 276 },
        { x1: 600, y1: 191, x2: 600, y2: 276 },
      ],
      core: { x: 148, y: 120, w: 54, h: 54 },
      coreLabel: 'LIGHT WELL',
    },
  },
  {
    id: '03',
    name: '港口办公楼',
    latin: 'HARBOUR OFFICES',
    type: '办公',
    place: '宁波',
    year: '2022',
    span: '8.4 × 8.4 m',
    area: '6,240 m²',
    levels: '6F',
    structure: '预应力平板柱网',
    note: '标准无梁楼盖释放全开敞北向海景办公面，南侧偏置红色设备核收纳全部管井。',
    xAxes: [
      { label: '1', pos: 120 },
      { label: '2', pos: 293 },
      { label: '3', pos: 466 },
      { label: '4', pos: 640 },
    ],
    yAxes: [
      { label: 'A', pos: 88 },
      { label: 'B', pos: 180 },
      { label: 'C', pos: 272 },
      { label: 'D', pos: 364 },
    ],
    plan: {
      zones: [{ x: 120, y: 88, w: 520, h: 276 }],
      walls: [
        { x: 117, y: 85, w: 526, h: 6 },
        { x: 117, y: 361, w: 526, h: 6 },
        { x: 117, y: 85, w: 6, h: 282 },
        { x: 637, y: 85, w: 6, h: 282 },
        { x: 463, y: 272, w: 6, h: 92 },
      ],
      columns: [
        [120, 88], [293, 88], [466, 88], [640, 88],
        [120, 180], [293, 180], [466, 180], [640, 180],
        [120, 272], [293, 272], [466, 272], [640, 272],
        [120, 364], [293, 364], [466, 364], [640, 364],
      ],
      core: { x: 482, y: 282, w: 142, h: 68 },
      coreLabel: 'SERVICE CORE',
      dimensions: [{ x1: 120, x2: 293, y: 396, text: '8,400' }],
    },
    elevation: {
      datums: [
        { y: 80, label: '+21.600' },
        { y: 128, label: '+18.000' },
        { y: 176, label: '+14.400' },
        { y: 224, label: '+10.800' },
        { y: 272, label: '+7.200' },
        { y: 320, label: '+3.600' },
        { y: 368, label: '±0.000' },
      ],
      masses: [{ x: 120, y: 80, w: 520, h: 288 }],
      slabs: [
        { x: 116, y: 80, w: 528, h: 6 },
        { x: 116, y: 128, w: 528, h: 5 },
        { x: 116, y: 176, w: 528, h: 5 },
        { x: 116, y: 224, w: 528, h: 5 },
        { x: 116, y: 272, w: 528, h: 5 },
        { x: 116, y: 320, w: 528, h: 5 },
      ],
      fins: [
        { x1: 293, y1: 86, x2: 293, y2: 368 },
        { x1: 466, y1: 86, x2: 466, y2: 368 },
      ],
      core: { x: 466, y: 80, w: 174, h: 288 },
      coreLabel: 'CORE BAY',
    },
  },
  {
    id: '04',
    name: '石墙图书馆',
    latin: 'STONE WALL LIBRARY',
    type: '文化',
    place: '桐庐',
    year: '2021',
    span: '7.2 × 7.2 m',
    area: '2,180 m²',
    levels: '3F',
    structure: '片麻岩承重墙 + 木屋架',
    note: '五道平行厚重石墙切分出静默阅览带，唯一横向穿插的红色书库核串联全部楼层。',
    xAxes: [
      { label: '1', pos: 140 },
      { label: '2', pos: 265 },
      { label: '3', pos: 390 },
      { label: '4', pos: 515 },
      { label: '5', pos: 640 },
    ],
    yAxes: [
      { label: 'A', pos: 96 },
      { label: 'B', pos: 226 },
      { label: 'C', pos: 356 },
    ],
    plan: {
      zones: [
        { x: 140, y: 96, w: 500, h: 260 },
      ],
      walls: [
        { x: 136, y: 96, w: 10, h: 260 },
        { x: 260, y: 96, w: 10, h: 210 },
        { x: 385, y: 146, w: 10, h: 210 },
        { x: 510, y: 96, w: 10, h: 210 },
        { x: 635, y: 96, w: 10, h: 260 },
        { x: 136, y: 92, w: 509, h: 6 },
        { x: 136, y: 354, w: 509, h: 6 },
      ],
      columns: [
        [140, 96], [265, 96], [390, 96], [515, 96], [640, 96],
        [140, 356], [265, 356], [390, 356], [515, 356], [640, 356],
      ],
      core: { x: 270, y: 188, w: 240, h: 48 },
      coreLabel: 'STACK CORE',
      dimensions: [{ x1: 140, x2: 265, y: 392, text: '7,200' }],
    },
    elevation: {
      datums: [
        { y: 120, label: '+11.400' },
        { y: 204, label: '+7.600' },
        { y: 286, label: '+3.800' },
        { y: 368, label: '±0.000' },
      ],
      masses: [
        { x: 140, y: 120, w: 500, h: 248 },
      ],
      slabs: [
        { x: 132, y: 120, w: 516, h: 9 },
        { x: 136, y: 204, w: 508, h: 6 },
        { x: 136, y: 286, w: 508, h: 6 },
      ],
      fins: [
        { x1: 265, y1: 129, x2: 265, y2: 368 },
        { x1: 390, y1: 129, x2: 390, y2: 368 },
        { x1: 515, y1: 129, x2: 515, y2: 368 },
      ],
      core: { x: 265, y: 204, w: 125, h: 82 },
      coreLabel: 'READING HALL',
    },
  },
  {
    id: '05',
    name: '平原小学',
    latin: 'PLAIN PRIMARY SCHOOL',
    type: '教育',
    place: '嘉兴',
    year: '2019',
    span: '7.8 × 7.8 m',
    area: '5,400 m²',
    levels: '3F',
    structure: '装配式混凝土框架',
    note: '南北双教学条块平行展开，中间跨度由红色共享连廊与阶梯报告厅锁定。',
    xAxes: [
      { label: '1', pos: 120 },
      { label: '2', pos: 290 },
      { label: '3', pos: 460 },
      { label: '4', pos: 630 },
    ],
    yAxes: [
      { label: 'A', pos: 96 },
      { label: 'B', pos: 186 },
      { label: 'C', pos: 266 },
      { label: 'D', pos: 356 },
    ],
    plan: {
      zones: [
        { x: 120, y: 96, w: 510, h: 90 },
        { x: 120, y: 266, w: 510, h: 90 },
        { x: 290, y: 186, w: 170, h: 80 },
      ],
      walls: [
        { x: 116, y: 92, w: 518, h: 6 },
        { x: 116, y: 184, w: 518, h: 6 },
        { x: 116, y: 264, w: 518, h: 6 },
        { x: 116, y: 354, w: 518, h: 6 },
        { x: 116, y: 92, w: 6, h: 98 },
        { x: 628, y: 92, w: 6, h: 98 },
        { x: 116, y: 264, w: 6, h: 96 },
        { x: 628, y: 264, w: 6, h: 96 },
      ],
      columns: [
        [120, 96], [290, 96], [460, 96], [630, 96],
        [120, 186], [290, 186], [460, 186], [630, 186],
        [120, 266], [290, 266], [460, 266], [630, 266],
        [120, 356], [290, 356], [460, 356], [630, 356],
      ],
      core: { x: 290, y: 190, w: 170, h: 72 },
      coreLabel: 'LINK BRIDGE',
      dimensions: [{ x1: 290, x2: 460, y: 392, text: '7,800' }],
    },
    elevation: {
      datums: [
        { y: 140, label: '+10.800' },
        { y: 216, label: '+7.200' },
        { y: 292, label: '+3.600' },
        { y: 368, label: '±0.000' },
      ],
      masses: [
        { x: 120, y: 140, w: 170, h: 228 },
        { x: 460, y: 140, w: 170, h: 228 },
        { x: 290, y: 216, w: 170, h: 76 },
      ],
      slabs: [
        { x: 116, y: 140, w: 178, h: 6 },
        { x: 456, y: 140, w: 178, h: 6 },
        { x: 116, y: 216, w: 518, h: 6 },
        { x: 116, y: 292, w: 518, h: 6 },
      ],
      fins: [
        { x1: 176, y1: 146, x2: 176, y2: 368 },
        { x1: 232, y1: 146, x2: 232, y2: 368 },
        { x1: 516, y1: 146, x2: 516, y2: 368 },
        { x1: 572, y1: 146, x2: 572, y2: 368 },
      ],
      core: { x: 290, y: 216, w: 170, h: 76 },
      coreLabel: 'SKY BRIDGE',
    },
  },
  {
    id: '06',
    name: '折线住宅',
    latin: 'FOLD HOUSE',
    type: '居住',
    place: '德清',
    year: '2018',
    span: '6.0 × 6.0 m',
    area: '680 m²',
    levels: '2F',
    structure: '轻钢框架 + 砖砌体',
    note: 'L 形折转体量切出向南竹林院落，折角交汇处的红色玄关盒固定双轴流线。',
    xAxes: [
      { label: '1', pos: 140 },
      { label: '2', pos: 300 },
      { label: '3', pos: 460 },
      { label: '4', pos: 620 },
    ],
    yAxes: [
      { label: 'A', pos: 100 },
      { label: 'B', pos: 228 },
      { label: 'C', pos: 356 },
    ],
    plan: {
      zones: [
        { x: 140, y: 100, w: 480, h: 128 },
        { x: 140, y: 228, w: 160, h: 128 },
      ],
      walls: [
        { x: 136, y: 96, w: 488, h: 8 },
        { x: 300, y: 224, w: 324, h: 8 },
        { x: 136, y: 352, w: 168, h: 8 },
        { x: 136, y: 96, w: 8, h: 264 },
        { x: 296, y: 224, w: 8, h: 136 },
        { x: 616, y: 96, w: 8, h: 136 },
      ],
      columns: [
        [140, 100], [300, 100], [460, 100], [620, 100],
        [140, 228], [300, 228], [460, 228], [620, 228],
        [140, 356], [300, 356],
      ],
      core: { x: 148, y: 170, w: 84, h: 58 },
      coreLabel: 'HINGE CORE',
      dimensions: [{ x1: 140, x2: 300, y: 392, text: '6,000' }],
    },
    elevation: {
      datums: [
        { y: 176, label: '+7.200' },
        { y: 272, label: '+3.600' },
        { y: 368, label: '±0.000' },
      ],
      masses: [
        { x: 140, y: 176, w: 480, h: 192 },
        { x: 300, y: 272, w: 320, h: 96 },
      ],
      slabs: [
        { x: 136, y: 176, w: 488, h: 6 },
        { x: 136, y: 272, w: 488, h: 6 },
      ],
      fins: [
        { x1: 300, y1: 182, x2: 300, y2: 368 },
        { x1: 460, y1: 182, x2: 460, y2: 272 },
      ],
      core: { x: 140, y: 272, w: 80, h: 96 },
      coreLabel: 'ENTRY HINGE',
    },
  },
]

const METHOD_STEPS = [
  {
    num: '01',
    title: '测绘先于构想',
    code: 'SCALE 1:500',
    text: '先画场地边界与等高线，后谈空间体量。在基线坐标与标高网落定之前，工作室不画任何透视效果图。',
  },
  {
    num: '02',
    title: '模数约束结构',
    code: 'GRID 8.4M × 3.6M',
    text: '标准柱距 8.4 米，层高 3.6 米。所有开窗、楼梯、设备管井与墙体转折必须落于整数模数交点之上。',
  },
  {
    num: '03',
    title: '材料止于三种',
    code: 'MAT MAX = 3',
    text: '清水混凝土、原木与白墙构成空间基调。若需引入第四种材料，必须以结构逻辑而非装饰理由通过例会论证。',
  },
]

export default function Example() {
  const [gridVisible, setGridVisible] = useState(false)
  const [activeId, setActiveId] = useState(PROJECTS[0].id)
  const [drawingMode, setDrawingMode] = useState<number>(0)

  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0]

  return (
    <article data-surface data-style="swiss" className={gridVisible ? 'is-grid-on' : undefined}>
      {gridVisible && <GridOverlay />}
      <SiteNav gridVisible={gridVisible} onToggleGrid={setGridVisible} />
      <main>
        <Hero />
        <YearbookSection
          activeProject={activeProject}
          onSelectProject={setActiveId}
          drawingMode={drawingMode}
          onChangeMode={setDrawingMode}
        />
        <MethodSection />
        <AppointmentSection />
      </main>
      <SiteFooter />
    </article>
  )
}

/* 12 栏教学参考网格叠层 */
function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden="true">
      <div className="wrap grid-overlay-cols">
        {Array.from({ length: 12 }, (_, idx) => (
          <div className="grid-overlay-col" key={idx}>
            <span>{String(idx + 1).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 顶栏：精密比例标尺导航 + 12 栏网格叠层开关 */
function SiteNav({ gridVisible, onToggleGrid }: { gridVisible: boolean; onToggleGrid: (next: boolean) => void }) {
  return (
    <header className="nav-wrap">
      <div className="nav-ruler" aria-hidden="true" />
      <nav className="nav wrap" aria-label="主导航">
        <a className="brand" href="#">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">零度建筑</span>
          <span className="brand-sub caps">ATELIER NULL</span>
        </a>
        <ul className="nav-links">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <label className="grid-toggle">
            <Switch
              checked={gridVisible}
              onChange={(event) => onToggleGrid(event.target.checked)}
              aria-label="12 栏网格叠层"
            />
            <span className="grid-toggle-text">12 栏网格</span>
            <span className={`grid-toggle-state ${gridVisible ? 'is-on' : ''}`}>
              {gridVisible ? 'ON' : 'OFF'}
            </span>
          </label>
          <Menu className="menu" label="菜单" icon={<Chevron />}>
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} className="menu-link" href={href}>
                {label}
              </a>
            ))}
          </Menu>
          <FullscreenExit />
        </div>
      </nav>
    </header>
  )
}

/* 苏黎世海报式 Hero：左上大字阶负字距标题，右侧纯几何精密建筑模数网格构图 */
function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-meta">
          <span className="caps">ARCHIV 2009 — 2026</span>
          <span className="caps">MODULAR SYSTEM 8.4M × 3.6M</span>
          <span className="caps">HANGZHOU / ZURICH</span>
        </div>

        <div className="hero-main">
          <div className="hero-left">
            <p className="hero-kicker caps">00 · ARCHITECTURAL MONOGRAPH</p>
            <h1 className="hero-title">
              网格先于
              <br />
              一切形式。
            </h1>
            <p className="hero-lede">
              零度建筑年鉴与结构图谱。柱距 8.4 米、层高 3.6 米落定之前，不画一张透视效果图。
            </p>
            <div className="hero-cta">
              <Button href="#yearbook">浏览项目年鉴</Button>
              <Button href="#visit" variant="secondary">
                预约档案阅览
              </Button>
            </div>
          </div>

          <aside className="hero-matrix" aria-label="建筑模数切分矩阵图谱">
            <div className="matrix-head">
              <span className="caps">MODUL 1:200</span>
              <span className="caps">BAY 8.40M × 3.60M</span>
            </div>
            <div className="matrix-grid">
              <div className="m-cell m-span-2">
                <span className="m-code">AXIS A–B</span>
                <span className="m-val">8,400 MM</span>
              </div>
              <div className="m-cell">
                <span className="m-code">EL +10.800</span>
                <span className="m-val">3M</span>
              </div>
              <div className="m-cell m-core">
                <span className="m-code">CORE</span>
                <span className="m-val">1M × 1M</span>
              </div>
              <div className="m-cell">
                <span className="m-code">EL +7.200</span>
                <span className="m-val">2M</span>
              </div>
              <div className="m-cell m-span-3 m-datum">
                <span className="m-code">DATUM ±0.000</span>
                <span className="m-val">CLEAR SPAN 16.80M</span>
              </div>
              <div className="m-cell m-span-2 m-fill-muted">
                <span className="m-code">VOID / COURT</span>
                <span className="m-val">6.00M</span>
              </div>
              <div className="m-cell m-span-2">
                <span className="m-code">WALL THK</span>
                <span className="m-val">240 MM</span>
              </div>
            </div>
            <div className="matrix-foot">
              <span className="caps">12-COLUMN ALIGNED</span>
              <span className="caps">RED OCCUPIES ONE CELL</span>
            </div>
          </aside>
        </div>

        <div className="hero-foot">
          <span className="caps">RATIO 8.4 : 3.6</span>
          <span className="caps">RADIUS 0 · SHADOW NONE</span>
          <span className="caps">INK #111111 / #D41910</span>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ index, title, tag, id }: { index: string; title: string; tag: string; id?: string }) {
  return (
    <header className="sec-head" id={id}>
      <span className="sec-index">{index}</span>
      <h2 className="sec-title">{title}</h2>
      <span className="sec-tag caps">{tag}</span>
    </header>
  )
}

/* 交互式项目年鉴与精密平面/立面图纸联动 */
function YearbookSection({
  activeProject,
  onSelectProject,
  drawingMode,
  onChangeMode,
}: {
  activeProject: ProjectSpec
  onSelectProject: (id: string) => void
  drawingMode: number
  onChangeMode: (mode: number) => void
}) {
  return (
    <section className="sec wrap" id="yearbook">
      <SectionHead index="01" title="项目年鉴与结构图谱" tag="YEARBOOK & DRAWINGS" />

      <div className="yearbook-layout">
        <div className="yearbook-index" role="region" aria-label="建筑项目索引">
          <div className="index-header caps">
            <span>NO.</span>
            <span>PROJECT</span>
            <span>META</span>
          </div>
          <ul className="p-list">
            {PROJECTS.map((project) => {
              const isActive = project.id === activeProject.id
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    className={`p-row ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => onSelectProject(project.id)}
                  >
                    <span className="p-num">{project.id}</span>
                    <span className="p-name">
                      <span className="p-cn">{project.name}</span>
                      <span className="p-latin">{project.latin}</span>
                    </span>
                    <span className="p-meta">
                      <span>{project.type}</span>
                      <span>{project.place}</span>
                      <span className="p-year">{project.year}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="blueprint-pane" id="blueprint">
          <div className="blueprint-head">
            <div className="blueprint-title">
              <span className="bp-fig caps">FIG. {activeProject.id}</span>
              <h3 className="bp-name">
                {activeProject.name}
                <span className="bp-latin">{activeProject.latin}</span>
              </h3>
            </div>
            <Tabs
              className="bp-tabs"
              items={['平面结构 PLAN', '立面剖切 ELEV']}
              value={drawingMode}
              onChange={onChangeMode}
            />
          </div>

          <figure className="blueprint-canvas">
            <StructuralBlueprint project={activeProject} mode={drawingMode === 0 ? 'plan' : 'elevation'} />
            <figcaption className="bp-note">
              <span className="caps">{drawingMode === 0 ? 'PLAN 1:200' : 'ELEVATION 1:200'}</span>
              <span>{activeProject.note}</span>
            </figcaption>
          </figure>

          <dl className="spec-strip">
            <div className="spec-cell">
              <dt className="caps">柱网跨度 SPAN</dt>
              <dd>{activeProject.span}</dd>
            </div>
            <div className="spec-cell">
              <dt className="caps">建筑面积 AREA</dt>
              <dd>{activeProject.area}</dd>
            </div>
            <div className="spec-cell">
              <dt className="caps">完工年份 YEAR</dt>
              <dd>{activeProject.year}</dd>
            </div>
            <div className="spec-cell">
              <dt className="caps">结构体系 SYSTEM</dt>
              <dd>{activeProject.structure}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

/* 纯几何正交结构矢量图：轴网、轴号圆圈、结构柱网、墙体与唯一信号红核心筒 */
function StructuralBlueprint({ project, mode }: { project: ProjectSpec; mode: 'plan' | 'elevation' }) {
  const { xAxes, yAxes, plan, elevation } = project

  return (
    <svg
      className="blueprint-svg"
      viewBox="0 0 760 460"
      role="img"
      aria-label={`${project.name}${mode === 'plan' ? '平面结构图' : '立面剖切图'}：柱网跨度 ${project.span}，建筑面积 ${project.area}`}
    >
      {/* 精细背景辅助方格网 */}
      <g stroke="var(--color-surface-muted)" strokeWidth="1">
        {Array.from({ length: 17 }, (_, i) => (
          <line key={`vx-${i}`} x1={80 + i * 40} y1="64" x2={80 + i * 40} y2="388" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`hy-${i}`} x1="80" y1={64 + i * 40} x2="720" y2={64 + i * 40} />
        ))}
      </g>

      {/* X 轴线与顶部轴号圆圈 */}
      <g>
        {xAxes.map((axis) => (
          <g key={`x-${axis.label}`}>
            <line
              x1={axis.pos}
              y1="50"
              x2={axis.pos}
              y2="398"
              stroke="var(--color-border)"
              strokeWidth="1"
              strokeDasharray="6 4"
            />
            <circle
              cx={axis.pos}
              cy="34"
              r="13"
              fill="var(--color-surface)"
              stroke="var(--color-ink-line)"
              strokeWidth="1.25"
            />
            <text
              x={axis.pos}
              y="38"
              textAnchor="middle"
              fill="var(--color-text)"
              fontSize="11"
              fontFamily="var(--font-label)"
              fontWeight="600"
            >
              {axis.label}
            </text>
          </g>
        ))}
      </g>

      {mode === 'plan' ? (
        <g>
          {/* Y 轴线与左侧轴号圆圈 */}
          {yAxes.map((axis) => (
            <g key={`y-${axis.label}`}>
              <line
                x1="60"
                y1={axis.pos}
                x2="696"
                y2={axis.pos}
                stroke="var(--color-border)"
                strokeWidth="1"
                strokeDasharray="6 4"
              />
              <circle
                cx="42"
                cy={axis.pos}
                r="13"
                fill="var(--color-surface)"
                stroke="var(--color-ink-line)"
                strokeWidth="1.25"
              />
              <text
                x="42"
                y={axis.pos + 4}
                textAnchor="middle"
                fill="var(--color-text)"
                fontSize="11"
                fontFamily="var(--font-label)"
                fontWeight="600"
              >
                {axis.label}
              </text>
            </g>
          ))}

          {/* 结构平面空间体块底色 */}
          {plan.zones.map((z, i) => (
            <rect
              key={`z-${i}`}
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              fill={i === 0 ? 'var(--color-bg)' : 'var(--color-surface-strong)'}
              stroke="var(--color-border)"
              strokeWidth="1"
            />
          ))}

          {/* 红色核心筒（唯一信号红几何体块） */}
          <rect
            x={plan.core.x}
            y={plan.core.y}
            width={plan.core.w}
            height={plan.core.h}
            fill="var(--color-primary)"
          />
          <text
            x={plan.core.x + plan.core.w / 2}
            y={plan.core.y + plan.core.h / 2 + 4}
            textAnchor="middle"
            fill="var(--color-on-primary)"
            fontSize="10"
            fontFamily="var(--font-label)"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            {plan.coreLabel}
          </text>

          {/* 结构剪力墙与承重墙实线 */}
          {plan.walls.map((w, i) => (
            <rect key={`w-${i}`} x={w.x} y={w.y} width={w.w} height={w.h} fill="var(--color-ink-line)" />
          ))}

          {/* 柱网交点实心方柱 */}
          {plan.columns.map(([cx, cy], i) => (
            <rect
              key={`col-${i}`}
              x={cx - 6}
              y={cy - 6}
              width="12"
              height="12"
              fill="var(--color-ink-line)"
            />
          ))}

          {/* 尺寸标注线 */}
          {plan.dimensions.map((d, i) => (
            <g key={`dim-${i}`} stroke="var(--color-ink-line)" strokeWidth="1">
              <line x1={d.x1} y1={d.y} x2={d.x2} y2={d.y} />
              <line x1={d.x1} y1={d.y - 6} x2={d.x1} y2={d.y + 6} />
              <line x1={d.x2} y1={d.y - 6} x2={d.x2} y2={d.y + 6} />
              <text
                x={(d.x1 + d.x2) / 2}
                y={d.y - 6}
                textAnchor="middle"
                stroke="none"
                fill="var(--color-text)"
                fontSize="11"
                fontFamily="var(--font-label)"
                fontWeight="500"
              >
                {d.text}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <g>
          {/* 标高基准线与数值 */}
          {elevation.datums.map((d) => (
            <g key={d.label}>
              <line
                x1="78"
                y1={d.y}
                x2="690"
                y2={d.y}
                stroke={d.label === '±0.000' ? 'var(--color-ink-line)' : 'var(--color-border)'}
                strokeWidth={d.label === '±0.000' ? '2' : '1'}
                strokeDasharray={d.label === '±0.000' ? undefined : '4 4'}
              />
              <text
                x="70"
                y={d.y + 4}
                textAnchor="end"
                fill="var(--color-text-muted)"
                fontSize="10"
                fontFamily="var(--font-label)"
                fontWeight="500"
              >
                {d.label}
              </text>
            </g>
          ))}

          {/* 立面体量轮廓 */}
          {elevation.masses.map((m, i) => (
            <rect
              key={`mass-${i}`}
              x={m.x}
              y={m.y}
              width={m.w}
              height={m.h}
              fill={i === 0 ? 'var(--color-bg)' : 'var(--color-surface-muted)'}
              stroke="var(--color-ink-line)"
              strokeWidth="1.5"
            />
          ))}

          {/* 立面红色核心筒区块 */}
          <rect
            x={elevation.core.x}
            y={elevation.core.y}
            width={elevation.core.w}
            height={elevation.core.h}
            fill="var(--color-primary)"
          />
          <text
            x={elevation.core.x + elevation.core.w / 2}
            y={elevation.core.y + elevation.core.h / 2 + 4}
            textAnchor="middle"
            fill="var(--color-on-primary)"
            fontSize="10"
            fontFamily="var(--font-label)"
            fontWeight="600"
            letterSpacing="0.08em"
          >
            {elevation.coreLabel}
          </text>

          {/* 垂直结构分格线 */}
          {elevation.fins.map((f, i) => (
            <line
              key={`fin-${i}`}
              x1={f.x1}
              y1={f.y1}
              x2={f.x2}
              y2={f.y2}
              stroke="var(--color-ink-line)"
              strokeWidth="1"
            />
          ))}

          {/* 水平楼板黑带 */}
          {elevation.slabs.map((s, i) => (
            <rect key={`slab-${i}`} x={s.x} y={s.y} width={s.w} height={s.h} fill="var(--color-ink-line)" />
          ))}
        </g>
      )}

      {/* 底部比例尺与图纸档案编号 */}
      <g transform="translate(0, 426)">
        <text
          x="96"
          y="4"
          fill="var(--color-text-muted)"
          fontSize="10"
          fontFamily="var(--font-label)"
          letterSpacing="0.12em"
        >
          ATELIER NULL · DWG-{project.id}-{mode === 'plan' ? 'PLN' : 'ELV'}
        </text>
        <g transform="translate(520, -4)">
          <rect x="0" y="0" width="40" height="4" fill="var(--color-ink-line)" />
          <rect x="40" y="0" width="40" height="4" fill="var(--color-surface)" stroke="var(--color-ink-line)" strokeWidth="1" />
          <rect x="80" y="0" width="80" height="4" fill="var(--color-ink-line)" />
          <text x="0" y="16" fontSize="9" fontFamily="var(--font-label)" fill="var(--color-text-muted)">0</text>
          <text x="40" y="16" fontSize="9" fontFamily="var(--font-label)" fill="var(--color-text-muted)" textAnchor="middle">2</text>
          <text x="80" y="16" fontSize="9" fontFamily="var(--font-label)" fill="var(--color-text-muted)" textAnchor="middle">4</text>
          <text x="160" y="16" fontSize="9" fontFamily="var(--font-label)" fill="var(--color-text-muted)" textAnchor="end">8M</text>
        </g>
      </g>
    </svg>
  )
}

/* 三栏顶线切割方法论：无卡片，2px 顶线 + 大号等宽编号 */
function MethodSection() {
  return (
    <section className="sec wrap" id="method">
      <SectionHead index="02" title="三栏网格方法论" tag="METHODOLOGY" />
      <div className="method-grid">
        {METHOD_STEPS.map(({ num, title, code, text }) => (
          <div className="method-col" key={num}>
            <div className="method-top">
              <span className="method-num">{num}</span>
              <span className="caps">{code}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 克制的档案室阅览预约区 */
function AppointmentSection() {
  const [visitor, setVisitor] = useState('')
  const [email, setEmail] = useState('')
  const [projectRef, setProjectRef] = useState('01')
  const [confirmed, setConfirmed] = useState(true)
  const [status, setStatus] = useState<{ tone: 'success' | 'danger'; message: string } | null>(null)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!visitor.trim() || !email.trim()) {
      setStatus({ tone: 'danger', message: '请填写称呼与联系邮箱后再提交档案调阅申请。' })
      return
    }
    setStatus({
      tone: 'success',
      message: `已登记 ${visitor.trim()} 的纸本图档调阅申请（编号 ${projectRef || '01'}），两个工作日内邮件确认时段。`,
    })
  }

  return (
    <section className="sec wrap" id="visit">
      <SectionHead index="03" title="档案室阅览预约" tag="ARCHIVE APPOINTMENT" />
      <div className="visit-grid">
        <div className="visit-info">
          <h3 className="visit-heading">调阅 1:200 原版图纸与材料样块。</h3>
          <p className="visit-copy">
            工作室每周五下午开放实体图档室。携带场地测绘图与建造周期要求，我们在模数桌面上展开讨论。
          </p>
          <dl className="visit-facts">
            <div>
              <dt className="caps">地址</dt>
              <dd>杭州市西湖区转塘街道象山艺术公社 3 幢 203</dd>
            </div>
            <div>
              <dt className="caps">开放</dt>
              <dd>每周五 14:00 – 18:00</dd>
            </div>
            <div>
              <dt className="caps">联络</dt>
              <dd>studio@atelier-null.cn</dd>
            </div>
          </dl>
        </div>

        <form className="visit-form" onSubmit={handleSubmit} noValidate>
          <div className="visit-form-head">
            <span className="caps">ARCHIVE REQUEST FORM</span>
            <span className="caps">MAX 4 PERSONS</span>
          </div>
          {status && <Alert tone={status.tone}>{status.message}</Alert>}
          <Field
            label="称呼 / 机构"
            placeholder="例如：林致远 / 某建设方"
            value={visitor}
            onChange={(event) => setVisitor(event.target.value)}
          />
          <div className="visit-row-2">
            <Field
              label="联系邮箱"
              type="email"
              placeholder="name@domain.cn"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Field
              label="调阅编号"
              placeholder="01–06"
              value={projectRef}
              onChange={(event) => setProjectRef(event.target.value)}
            />
          </div>
          <Check type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)}>
            仅申请现场纸本档案阅览（不提供远程文件传真）
          </Check>
          <Button type="submit" className="visit-submit">
            提交阅览预约
          </Button>
        </form>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="foot-brand">
          <span className="brand-mark" aria-hidden="true" />
          <p className="foot-name">零度建筑 ATELIER NULL</p>
          <p className="t-caption">网格、无衬线、信号红。</p>
        </div>
        <div className="foot-col">
          <p className="caps">工作室</p>
          <p className="t-caption">
            杭州市西湖区转塘街道
            <br />
            象山艺术公社 3 幢 203
          </p>
        </div>
        <div className="foot-col">
          <p className="caps">联络</p>
          <ul className="t-caption">
            <li>
              <a href="mailto:studio@atelier-null.cn">studio@atelier-null.cn</a>
            </li>
            <li>
              <a href="#yearbook">年鉴目录 01–06</a>
            </li>
            <li>
              <a href="#visit">档案室预约</a>
            </li>
          </ul>
        </div>
        <div className="foot-col">
          <p className="caps">索引</p>
          <ul className="t-caption">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="colophon wrap">
        <span className="caps">© 2026 ATELIER NULL</span>
        <span className="caps">GRID: 12 COLS · TYPE: ARCHIVO / IBM PLEX MONO / NOTO SANS SC</span>
      </div>
    </footer>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}
