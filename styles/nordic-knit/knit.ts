// 每个花型在同一个 18 针、27 行的单元里重复，两侧和上下沿无缝衔接。
export const columns = 18
export const rows = 27
const petal = [
  '0111111100',
  '1011010000',
  '1110011000',
  '1101100000',
  '1001100010',
  '1110000101',
  '1010000010',
  '1000000000',
]
export const motifs = [
  {
    name: '雪花', description: '从中心向四周数出花瓣。相邻两朵雪花之间，用一颗小菱形接起来。',
    stitch(x: number, y: number) {
      const dy = Math.abs(y)
      return 9 - x + dy === 2 || (x === 9 && dy === 0) || petal[dy][x] === '1'
    },
  },
  {
    name: '松林', description: '从树梢往下，三层松枝依次加宽。两棵树的空隙里，隔行点几片雪。',
    stitch(x: number, y: number) {
      if (x > 5) return (x + y) % 4 === 0 && x % 2 === 1
      if (y > 4) return x <= 1
      if (y > 0) return x <= y + 1
      return x <= (y > -4 ? y + 4 : y + 7)
    },
  },
  {
    name: '菱格', description: '两股斜线相遇后向外折返。在大菱格里面留出一道底色，围住中心的小菱格。',
    stitch(x: number, y: number) {
      const distance = x + Math.abs(y)
      return distance === 7 || distance === 6 || distance === 3 || distance === 0 || (x === 9 && y % 4 === 0)
    },
  },
]

export function chart(motif: typeof motifs[number]) {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, col) => {
      const y = row - 13
      const edge = Math.abs(y)
      if (edge >= 11) return edge === 13
      if (edge >= 8) return edge !== 8 && (col + edge) % 2 === 0
      return motif.stitch(Math.abs(col - 9), y)
    }),
  )
}

const width = 28
const height = 24
const repeats = 5

export function knit(canvas: HTMLCanvasElement, cells: boolean[][], yarn: string) {
  canvas.width = columns * width * repeats
  canvas.height = rows * height
  const ctx = canvas.getContext('2d')!
  const css = getComputedStyle(canvas)
  const main = css.getPropertyValue('--color-' + yarn)
  const oat = css.getPropertyValue('--color-oat')
  ctx.fillStyle = main
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // 固定纤维纹理，换色时每一针的位置不动。
  let seed = 71
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const shade = ctx.createLinearGradient(-8, 0, 8, 0)
  shade.addColorStop(0, 'rgb(0 0 0 / 35%)')
  shade.addColorStop(.35, 'rgb(255 255 255 / 12%)')
  shade.addColorStop(.67, 'transparent')
  shade.addColorStop(1, 'rgb(0 0 0 / 35%)')
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns * repeats; x++) {
      const col = x % columns
      const color = cells[y][col] ? oat : main
      for (const side of [-1, 1]) {
        ctx.save()
        ctx.translate(x * width + 6 * side + random() - .5, (y + .5) * height + random() - .5)
        ctx.rotate(side * .41)
        ctx.beginPath()
        ctx.ellipse(0, 0, 7.7, 17, 0, 0, 2 * Math.PI)
        ctx.fillStyle = color
        ctx.fill()
        ctx.fillStyle = shade
        ctx.fill()
        ctx.globalAlpha = .27
        ctx.strokeStyle = oat
        for (let i = -6; i <= 6; i += 3) {
          ctx.beginPath()
          ctx.moveTo(i + 2, -13)
          ctx.quadraticCurveTo(i - 4, random() * 6, i + 1, 13)
          ctx.stroke()
        }
        ctx.restore()
      }
    }
  }
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height)
  for (let i = 0; i < image.data.length; i += 4) {
    const fuzz = (random() - .5) * 54
    image.data[i] += fuzz
    image.data[i + 1] += fuzz
    image.data[i + 2] += fuzz
  }
  ctx.putImageData(image, 0, 0)
}
