<template>
  <div class="ad-banner-slot overflow-hidden rounded-lg flex items-center justify-center" :style="sizeStyle">
    <template v-if="isDev">
      <div class="w-full h-full flex items-center justify-center gap-2 text-xs text-slate-400 border-2 border-dashed border-slate-200 rounded-lg bg-slate-50 select-none">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5" />
          <path d="M3 9h18M9 21V9" stroke-width="1.5" />
        </svg>
        <span class="opacity-60">Ad {{ size }}</span>
      </div>
    </template>
    <template v-else>
      <ins
        ref="insRef"
        class="adsbygoogle"
        style="display:block"
        data-ad-client="ca-pub-3049894195174586"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ size: string }>()

const isDev = import.meta.dev
const insRef = ref<HTMLElement | null>(null)

const sizeStyle = computed(() => {
  const [w, h] = props.size.split('x').map(Number)
  return { width: `${w}px`, height: `${h}px`, maxWidth: '100%' }
})

onMounted(() => {
  if (isDev || !insRef.value) return
  try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch (_) {}
})
</script>
