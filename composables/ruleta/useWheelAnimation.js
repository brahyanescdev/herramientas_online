import { ref } from 'vue'
import { getWinnerIndex } from '~/utils/wheelMath'

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4)
}

export function useWheelAnimation(getItems) {
  const angle = ref(-Math.PI / 2)
  const isSpinning = ref(false)
  const winner = ref(null)

  const rafRef = ref(null)
  const startAngleRef = ref(-Math.PI / 2)
  const targetAngleRef = ref(0)
  const startTimeRef = ref(0)
  const durationRef = ref(5000)
  const currentAngleRef = ref(-Math.PI / 2)

  function spin() {
    const items = typeof getItems === 'function' ? getItems() : getItems.value
    if (isSpinning.value || items.length < 2) return

    winner.value = null

    const n = items.length
    const sliceAngle = (Math.PI * 2) / n
    const winnerIdx = Math.floor(Math.random() * n)

    const landingOffset = winnerIdx * sliceAngle + sliceAngle / 2
    const rotations = 5 + Math.random() * 3
    const target = currentAngleRef.value + rotations * Math.PI * 2 + landingOffset

    startAngleRef.value = currentAngleRef.value
    targetAngleRef.value = target
    startTimeRef.value = performance.now()
    durationRef.value = 5000 + Math.random() * 2000

    isSpinning.value = true

    function frame(now) {
      const elapsed = now - startTimeRef.value
      const t = Math.min(elapsed / durationRef.value, 1)
      const eased = easeOutQuart(t)
      const current = startAngleRef.value + (targetAngleRef.value - startAngleRef.value) * eased

      currentAngleRef.value = current
      angle.value = current

      if (t < 1) {
        rafRef.value = requestAnimationFrame(frame)
      } else {
        isSpinning.value = false
        const currentItems = typeof getItems === 'function' ? getItems() : getItems.value
        const winIdx = getWinnerIndex(current, currentItems.length)
        winner.value = currentItems[winIdx] ?? null
      }
    }

    rafRef.value = requestAnimationFrame(frame)
  }

  function reset() {
    winner.value = null
  }

  return { angle, isSpinning, winner, spin, reset }
}
