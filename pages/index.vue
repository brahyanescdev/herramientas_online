<template>
  <div class="min-h-screen bg-white">

    <!-- Top leaderboard banner (desktop) -->
    <div class="hidden sm:flex justify-center pt-4 px-6">
      <AdBannerSlot size="728x90" />
    </div>
    <!-- Top banner (mobile) -->
    <div class="flex sm:hidden justify-center pt-4 px-4">
      <AdBannerSlot size="320x50" />
    </div>

    <!-- Header -->
    <header class="pt-10 pb-10 px-6 text-center">
      <div class="max-w-2xl mx-auto">
        <p class="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-6">
          Gratis · Sin registro · Sin costos
        </p>
        <h1 class="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
          Herramientas Online
        </h1>
        <p class="text-base text-slate-500 leading-relaxed">
          Una colección de herramientas gratuitas para simplificar tu día a día.
        </p>
      </div>
    </header>

    <!-- Divider -->
    <div class="max-w-4xl mx-auto px-6">
      <div class="border-t border-slate-100" />
    </div>

    <!-- Main content with optional sidebars -->
    <div class="flex gap-6 max-w-screen-xl mx-auto px-6 py-12">

      <!-- Left sidebar ad (desktop) -->
      <aside class="hidden lg:flex flex-col items-center gap-4 pt-2 flex-shrink-0">
        <AdBannerSlot size="160x600" />
      </aside>

      <!-- Tool Grid -->
      <main class="flex-1 min-w-0">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <NuxtLink
            v-for="tool in tools"
            :key="tool.slug"
            :to="tool.route"
            class="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 no-underline transition-all duration-200 hover:border-slate-300 hover:shadow-md"
          >
            <div
              class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              :class="tool.iconBg"
            >
              {{ tool.icon }}
            </div>
            <div class="flex-1">
              <h2 class="text-base font-semibold text-slate-800 mb-1 group-hover:text-slate-900">
                {{ tool.name }}
              </h2>
              <p class="text-sm text-slate-500 leading-relaxed">
                {{ tool.description }}
              </p>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in tool.tags"
                  :key="tag"
                  class="text-xs px-2 py-0.5 rounded-md font-medium bg-slate-100 text-slate-500"
                >
                  {{ tag }}
                </span>
              </div>
              <span class="text-slate-300 group-hover:text-slate-600 transition-colors text-lg">→</span>
            </div>
          </NuxtLink>
        </div>

        <!-- Mid-content banner (below cards) -->
        <div class="flex justify-center mt-10">
          <AdBannerSlot size="728x90" class="hidden sm:block" />
          <AdBannerSlot size="320x50" class="block sm:hidden" />
        </div>
      </main>

      <!-- Right sidebar ad (desktop) -->
      <aside class="hidden lg:flex flex-col items-center gap-4 pt-2 flex-shrink-0">
        <AdBannerSlot size="160x600" />
      </aside>
    </div>

    <!-- Footer -->
    <footer class="max-w-screen-xl mx-auto px-6 pb-12">
      <div class="border-t border-slate-100 pt-8 text-center text-sm text-slate-400">
        Herramientas Online · {{ new Date().getFullYear() }}
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

useHead({
  title: 'Herramientas Online Gratis | Ruleta, Simulador de Crédito y más',
  meta: [
    { name: 'description', content: 'Colección de herramientas gratuitas online: ruleta aleatoria, simulador de crédito y calculadora de préstamos. Sin registro, sin costo.' },
  ],
})

const tools = [
  {
    slug: 'ruleta',
    name: 'Ruleta Gratis',
    route: '/ruleta',
    icon: '🎡',
    iconBg: 'bg-indigo-50',
    description: 'Crea y gira ruletas personalizadas. Agrega tus opciones, personaliza colores y deja que la ruleta decida.',
    tags: ['Sorteos', 'Juegos', 'Decisiones'],
  },
  {
    slug: 'simulador-credito',
    name: 'Simulador de Crédito',
    route: '/simulador-credito',
    icon: '💰',
    iconBg: 'bg-green-50',
    description: 'Calcula tu cuota mensual, total de intereses y tabla de amortización. Exporta a Excel o Google Sheets.',
    tags: ['Finanzas', 'Préstamos', 'Excel'],
  },
]
</script>
