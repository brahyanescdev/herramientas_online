function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const n = parseInt(clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function linearize(c) {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(linearize)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function getContrastColor(hex) {
  try {
    return relativeLuminance(hex) > 0.179 ? '#000000' : '#ffffff'
  } catch {
    return '#000000'
  }
}
