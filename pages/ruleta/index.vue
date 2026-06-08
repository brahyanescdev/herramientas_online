<template>
  <RuletaPageLayout>
    <!-- Header -->
    <header class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-all no-underline"
        >
          ← Menú
        </NuxtLink>
        <h1 class="text-2xl font-extrabold text-indigo-700 tracking-tight">
          🎡 {{ t('appTitle') }}
        </h1>
      </div>
      <button
        class="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:bg-indigo-50 hover:border-indigo-300 transition-colors"
        @click="setLang(lang === 'es' ? 'en' : 'es')"
      >
        {{ lang === 'es' ? '🇬🇧 EN' : '🇪🇸 ES' }}
      </button>
    </header>

    <!-- Tabs -->
    <RuletaTabBar />

    <!-- Wheel -->
    <div class="flex justify-center">
      <RuletaWheelCanvas
        :items="active?.items ?? []"
        :palette-key="active?.palette"
        :angle="angle"
        :is-spinning="isSpinning"
        :hint="t('spinHint')"
        :need-items="t('needItems')"
        @spin="spin"
      />
    </div>

    <!-- Items + palette -->
    <div class="flex flex-col gap-6 max-w-lg mx-auto w-full">
      <RuletaItemList />
      <RuletaPaletteSelector />
    </div>
  </RuletaPageLayout>

  <RuletaWinnerModal :winner="winner" :t="t" @close="reset" />
</template>

<script setup lang="ts">
import { useRoulettes } from '~/composables/ruleta/useRoulettes'
import { useWheelAnimation } from '~/composables/ruleta/useWheelAnimation'
import { useTranslation } from '~/i18n/useTranslation'

definePageMeta({ layout: false })

useHead({
  title: 'Ruleta Gratis — Girar la Ruleta Online | Wheel Spinner',
  meta: [
    { name: 'description', content: 'Crea y gira ruletas personalizadas gratis online. Agrega tus opciones, personaliza colores y deja que la ruleta decida.' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Ruleta Gratis',
        url: 'https://herramientas-online.vercel.app/ruleta',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        inLanguage: ['es', 'en'],
        isAccessibleForFree: true,
      }),
    },
  ],
})

const { active, lang, setLang } = useRoulettes()
const t = useTranslation(lang)
const { angle, isSpinning, winner, spin, reset } = useWheelAnimation(() => active.value?.items ?? [])
</script>
