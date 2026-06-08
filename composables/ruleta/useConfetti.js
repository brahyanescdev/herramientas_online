import confetti from 'canvas-confetti'

export function useConfetti() {
  function fire() {
    confetti({
      particleCount: 180,
      spread: 80,
      origin: { y: 0.45 },
      colors: ['#ff6b6b', '#ffd700', '#4ecdc4', '#a29bfe', '#fd79a8', '#55efc4', '#fdcb6e'],
    })
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { x: 0.1, y: 0.6 },
        angle: 60,
        colors: ['#ff6b6b', '#ffd700', '#4ecdc4'],
      })
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { x: 0.9, y: 0.6 },
        angle: 120,
        colors: ['#a29bfe', '#fd79a8', '#55efc4'],
      })
    }, 200)
  }

  return { fire }
}
