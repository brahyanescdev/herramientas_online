import { PALETTES, DEFAULT_PALETTE } from '~/constants/palettes'
import { getContrastColor } from '~/utils/colorUtils'

export function getSectorColor(item, index, paletteKey) {
  if (item.color) return item.color
  const palette = PALETTES[paletteKey] ?? PALETTES[DEFAULT_PALETTE]
  return palette[index % palette.length]
}

// logicalSize: CSS pixel size of the canvas (independent of devicePixelRatio)
export function drawWheel(ctx, items, angleOffset, paletteKey, logicalSize) {
  const size = logicalSize ?? ctx.canvas.clientWidth ?? ctx.canvas.width
  const cx = size / 2
  const cy = size / 2
  const radius = size / 2 - 4

  ctx.clearRect(0, 0, size, size)

  if (!items || items.length === 0) {
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, Math.PI * 2)
    ctx.fillStyle = '#e5e7eb'
    ctx.fill()
    ctx.strokeStyle = '#d1d5db'
    ctx.lineWidth = 2
    ctx.stroke()
    return
  }

  const n = items.length
  const sliceAngle = (Math.PI * 2) / n

  // Draw sectors
  for (let i = 0; i < n; i++) {
    const start = angleOffset + i * sliceAngle
    const end = start + sliceAngle
    const color = getSectorColor(items[i], i, paletteKey)

    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, radius, start, end)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 2
    ctx.stroke()
  }

  // Draw text labels
  const fontSize = Math.max(10, Math.min(18, radius / n * 1.2))
  ctx.font = `bold ${fontSize}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (let i = 0; i < n; i++) {
    const mid = angleOffset + i * sliceAngle + sliceAngle / 2
    const color = getSectorColor(items[i], i, paletteKey)
    const textColor = getContrastColor(color)
    const textRadius = radius * 0.65

    ctx.save()
    ctx.translate(cx + Math.cos(mid) * textRadius, cy + Math.sin(mid) * textRadius)
    ctx.rotate(mid + Math.PI / 2)

    const maxWidth = radius * 0.45
    let label = items[i].label
    ctx.fillStyle = textColor

    if (ctx.measureText(label).width > maxWidth) {
      while (label.length > 1 && ctx.measureText(label + '…').width > maxWidth) {
        label = label.slice(0, -1)
      }
      label += '…'
    }
    ctx.fillText(label, 0, 0)
    ctx.restore()
  }

  // Center hub
  ctx.beginPath()
  ctx.arc(cx, cy, radius * 0.08, 0, Math.PI * 2)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.strokeStyle = '#d1d5db'
  ctx.lineWidth = 2
  ctx.stroke()

  // Outer ring
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'
  ctx.lineWidth = 3
  ctx.stroke()
}

export function getWinnerIndex(finalAngle, itemCount) {
  if (itemCount === 0) return -1
  const sliceAngle = (Math.PI * 2) / itemCount
  const normalized = ((3 * Math.PI / 2 - finalAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
  return Math.floor(normalized / sliceAngle) % itemCount
}
