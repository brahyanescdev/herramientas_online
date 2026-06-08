<template>
  <div :class="['ad-slot', `ad-slot--${size}`]" aria-label="Advertisement">
    <template v-if="isDev">
      <div class="ad-placeholder d-flex align-center justify-center text-caption text-medium-emphasis rounded">
        <v-icon icon="mdi-rectangle-outline" size="20" class="mr-1 opacity-40" />
        <span class="opacity-40">Ad {{ size }}</span>
      </div>
    </template>
    <template v-else>
      <ins
        class="adsbygoogle"
        style="display:block"
        :data-ad-client="adsenseClientId"
        :data-ad-slot="adSlot"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  size: '300x250' | '300x600' | '320x50'
  adSlot: string
}>()

const isDev = import.meta.dev
const config = useRuntimeConfig()
const adsenseClientId = config.public.adsenseClientId
</script>

<style scoped>
.ad-slot--300x250 { width: 300px; height: 250px; }
.ad-slot--300x600 { width: 300px; height: 600px; }
.ad-slot--320x50  { width: 320px; height: 50px; }

.ad-placeholder {
  width: 100%;
  height: 100%;
  border: 2px dashed currentColor;
  background: rgba(128, 128, 128, 0.05);
}
</style>
