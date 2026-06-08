<template>
  <div class="flex flex-col items-center gap-3">
    <div class="relative" :style="{ width: size + 'px', height: size + 'px' }">
      <RuletaWheelPointer />
      <canvas
        ref="canvasRef"
        :style="{ width: size + 'px', height: size + 'px' }"
        class="rounded-full shadow-2xl transition-shadow"
        :class="canSpin
          ? 'cursor-pointer hover:shadow-[0_0_40px_rgba(99,102,241,0.4)]'
          : 'cursor-not-allowed'"
        @click="canSpin && $emit('spin')"
      />
      <div
        v-if="isSpinning"
        class="absolute inset-0 rounded-full pointer-events-none ring-4 ring-indigo-400 ring-opacity-60 animate-pulse"
      />
    </div>
    <p class="text-sm text-gray-500 font-medium tracking-wide">
      {{ items.length < 2 ? needItems : hint }}
    </p>
  </div>
</template>

<script setup>
import { drawWheel } from '~/utils/wheelMath'

const props = defineProps({
  items: Array,
  paletteKey: String,
  angle: Number,
  isSpinning: Boolean,
  hint: String,
  needItems: String,
})

defineEmits(['spin'])

const canvasRef = ref(null)
const size = 420
let dprApplied = false

const canSpin = computed(() => props.items.length >= 2 && !props.isSpinning)

watchEffect(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')

  if (!dprApplied) {
    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    ctx.scale(dpr, dpr)
    dprApplied = true
  }

  drawWheel(ctx, props.items, props.angle, props.paletteKey, size)
}, { flush: 'post' })
</script>
