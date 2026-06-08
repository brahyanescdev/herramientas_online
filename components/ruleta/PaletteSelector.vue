<template>
  <div v-if="active" class="flex flex-col gap-2">
    <h3 class="text-xs font-bold uppercase tracking-widest text-gray-400">
      {{ t('paletteTitle') }}
    </h3>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="[key, colors] in Object.entries(PALETTES)"
        :key="key"
        class="flex rounded-lg overflow-hidden h-8 w-20 border-2 transition-all"
        :class="active.palette === key
          ? 'border-indigo-500 shadow-md scale-105'
          : 'border-transparent hover:border-gray-300'"
        :title="PALETTE_NAMES[lang]?.[key] ?? key"
        @click="setPalette(active.id, key)"
      >
        <div v-for="(c, i) in colors.slice(0, 4)" :key="i" class="flex-1 h-full" :style="{ background: c }" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { PALETTES, PALETTE_NAMES } from '~/constants/palettes'
import { useRoulettes } from '~/composables/ruleta/useRoulettes'
import { useTranslation } from '~/i18n/useTranslation'

const { active, lang, setPalette } = useRoulettes()
const t = useTranslation(lang)
</script>
