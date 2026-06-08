<template>
  <v-container fluid class="pa-2 pa-sm-4">
    <!-- SEO heading -->
    <div class="text-center py-3 d-none d-md-block">
      <h1 class="text-h5 font-weight-bold text-primary">{{ $t('nav.title') }}</h1>
      <p class="text-body-2 text-medium-emphasis mt-1">{{ $t('nav.subtitle') }}</p>
    </div>

    <v-row no-gutters class="ga-sm-4">
      <!-- Left ad sidebar — desktop only -->
      <v-col cols="12" lg="2" class="d-none d-lg-flex flex-column align-center ga-4 pt-2">
        <SimuladorAdBanner size="300x250" ad-slot="LEFT_TOP_SLOT" />
        <div style="position: sticky; top: 76px">
          <SimuladorAdBanner size="300x600" ad-slot="LEFT_BOT_SLOT" />
        </div>
      </v-col>

      <!-- Main content -->
      <v-col cols="12" lg="8">
        <SimuladorSimulatorTabs />
      </v-col>

      <!-- Right ad sidebar — desktop only -->
      <v-col cols="12" lg="2" class="d-none d-lg-flex flex-column align-center ga-4 pt-2">
        <SimuladorAdBanner size="300x250" ad-slot="RIGHT_TOP_SLOT" />
        <div style="position: sticky; top: 76px">
          <SimuladorAdBanner size="300x600" ad-slot="RIGHT_BOT_SLOT" />
        </div>
      </v-col>
    </v-row>

    <!-- Mobile banner -->
    <div class="d-flex d-lg-none justify-center pt-4 pb-2">
      <SimuladorAdBanner size="320x50" ad-slot="MOBILE_SLOT" />
    </div>
  </v-container>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'simulador' })

const { t, locale } = useI18n()

const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))

useSeoMeta({
  title,
  description,
  robots: 'index, follow',
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogLocale: computed(() => locale.value === 'es' ? 'es_ES' : 'en_US'),
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://herramientas-online.vercel.app/simulador-credito' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Simulador de Crédito',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      inLanguage: ['es', 'en'],
    }),
  }],
})
</script>
