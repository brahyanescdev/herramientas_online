<template>
  <div class="overflow-hidden" :class="$attrs.class">
    <ins
      ref="insRef"
      class="adsbygoogle"
      style="display: block"
      data-ad-client="ca-pub-3049894195174586"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  </div>
</template>

<script setup>
defineOptions({ inheritAttrs: false })
const insRef = ref(null)
const pushed = ref(false)
onMounted(() => {
  if (pushed.value || !insRef.value) return
  try { ;(window.adsbygoogle = window.adsbygoogle || []).push({}); pushed.value = true } catch (_) {}
})
</script>
