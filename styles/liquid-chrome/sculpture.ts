const { cos, sin, sqrt } = Math

// 曲线按 800 × 660 的工作面定义。第四个分量控制管径。
export const forms = [
  {
    name: 'Knot', title: '三叶结', note: '三次交叉，闭合成结。',
    point: (t: number) => [
      94 * (sin(t) + 2 * sin(2 * t)), 80 * (cos(t) - 2 * cos(2 * t)), -117 * sin(3 * t), 67 + 11 * cos(3 * t + .3),
    ],
  },
  {
    name: 'Loop', title: '双环', note: '两侧展开，中间交叠。',
    point: (t: number) => [284 * cos(t), 148 * sin(2 * t), 104 * sin(t), 62 + 19 * sin(3 * t + .9)],
  },
  {
    name: 'Fold', title: '折面', note: '一圈曲面，宽窄起伏。',
    point: (t: number) => [255 * cos(t), 151 * sin(t) + 51 * sin(3 * t), 101 * cos(3 * t), 77 + 30 * cos(3 * t + .4)],
  },
]

// 按摄影棚各块反光板在视野中所占的宽度，生成一条可采样的反射带。
function reflection(canvas: HTMLCanvasElement) {
  const css = getComputedStyle(canvas)
  const ink = (name: string) => css.getPropertyValue('--color-chrome-' + name).trim()
  const ctx = document.createElement('canvas').getContext('2d')!
  ctx.canvas.width = 2048
  ctx.canvas.height = 1
  const strip = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0)
  const stops: [number, string][] = [
    [0, 'low'], [.08, 'high'], [.16, 'glint'], [.22, 'mid'], [.31, 'low'], [.34, 'glint'],
    [.43, 'mid'], [.48, 'high'], [.5, 'glint'], [.506, 'low'], [.54, 'low'], [.59, 'mid'],
    [.67, 'glint'], [.77, 'high'], [.84, 'mid'], [.92, 'low'], [.96, 'haze'], [1, 'glint'],
  ]
  for (const [position, role] of stops) strip.addColorStop(position, ink(role))
  ctx.fillStyle = strip
  ctx.fillRect(0, 0, ctx.canvas.width, 1)
  return ctx.getImageData(0, 0, ctx.canvas.width, 1).data
}

export function sculpt(canvas: HTMLCanvasElement, form: typeof forms[number]) {
  const ctx = canvas.getContext('2d')!
  const { width, height } = canvas
  const scale = width / 800
  const depth = new Float32Array(width * height).fill(-Infinity)
  const pixels = ctx.createImageData(width, height)
  const strip = reflection(canvas)

  // 沿曲线扫过变径球体，每个像素只留下最靠近观者的表面。
  for (let i = 0; i < width; i++) {
    const [a, b, z, radius] = form.point(i * Math.PI * 2 / width)
    const cx = (400 + .952 * a + .306 * b) * scale
    const cy = (315 + .306 * a - .952 * b) * scale
    const r = radius * scale
    for (let y = Math.max(0, Math.ceil(cy - r)); y <= Math.min(height - 1, cy + r); y++) {
      const span = r * r - (y - cy) ** 2
      const half = sqrt(span)
      const right = Math.min(width - 1, cx + half)
      for (let x = Math.max(0, Math.ceil(cx - half)); x <= right; x++) {
        const pos = y * width + x
        depth[pos] = Math.max(depth[pos], z * scale + sqrt(Math.max(0, span - (x - cx) ** 2)))
      }
    }
  }

  // 深度差给出法线。反射方向决定取样位置，后方管体适当压暗。
  for (let p = width; p < depth.length - width; p++) {
    if (depth[p] === -Infinity) continue
    const dx = depth[p - 1] - depth[p + 1]
    const dy = depth[p - width] - depth[p + width]
    const factor = 4 / (4 + dx * dx + dy * dy)
    const u = factor ? dx * factor : 0
    const v = factor ? dy * factor : 0
    const f = 2 * factor - 1
    const position = .5 + v * .4 + u * .11 + sin(5 * u + f * 3) * .091 + .1 * f
    const sample = 4 * Math.round(Math.max(0, Math.min(1, position)) * (strip.length / 4 - 1))
    const shine = Math.max(0, Math.abs(.79 * u - .38 * v + .48 * f) - .93) * 1750
    const shade = .89 + .09 * cos(u * 6 + f * 3) + Math.min(0, depth[p] / (650 * scale))
    for (let i = 0; i < 3; i++) pixels.data[p * 4 + i] = strip[sample + i] * shade + shine
    pixels.data[p * 4 + 3] = 255
  }
  ctx.putImageData(pixels, 0, 0)
}
