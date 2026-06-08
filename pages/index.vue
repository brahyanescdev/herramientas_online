<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
    <!-- Header -->
    <header class="py-12 px-4 text-center">
      <div class="max-w-3xl mx-auto">
        <h1 class="text-4xl sm:text-5xl font-extrabold text-indigo-700 tracking-tight mb-3">
          🛠️ Herramientas Online
        </h1>
        <p class="text-lg text-slate-500 max-w-xl mx-auto">
          Herramientas gratuitas para tu día a día. Sin registro, sin costos.
        </p>
      </div>
    </header>

    <!-- Tool Grid -->
    <main class="max-w-5xl mx-auto px-4 pb-16">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <NuxtLink
          v-for="tool in tools"
          :key="tool.slug"
          :to="tool.route"
          class="group block bg-white rounded-2xl shadow-sm border border-slate-100 p-6 hover:shadow-lg hover:border-indigo-200 transition-all duration-200 hover:-translate-y-1 no-underline"
        >
          <!-- Icon -->
          <div
            class="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
            :class="tool.iconBg"
          >
            {{ tool.icon }}
          </div>

          <!-- Content -->
          <h2 class="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-700 transition-colors">
            {{ tool.name }}
          </h2>
          <p class="text-sm text-slate-500 leading-relaxed">
            {{ tool.description }}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-1.5 mt-4">
            <span
              v-for="tag in tool.tags"
              :key="tag"
              class="text-xs px-2 py-0.5 rounded-full font-medium"
              :class="tool.tagClass"
            >
              {{ tag }}
            </span>
          </div>

          <!-- Arrow -->
          <div class="mt-4 flex items-center text-sm font-semibold text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
            Abrir herramienta →
          </div>
        </NuxtLink>
      </div>
    </main>

    <!-- Footer -->
    <footer class="py-8 text-center text-sm text-slate-400 border-t border-slate-100">
      Herramientas Online · Gratis, sin registro · {{ new Date().getFullYear() }}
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
    description: 'Crea y gira ruletas personalizadas. Agrega tus opciones, personaliza colores y deja que la ruleta decida. Ideal para sorteos y juegos.',
    tags: ['Sorteos', 'Juegos', 'Decisiones'],
    tagClass: 'bg-indigo-50 text-indigo-600',
  },
  {
    slug: 'simulador-credito',
    name: 'Simulador de Crédito',
    route: '/simulador-credito',
    icon: '💰',
    iconBg: 'bg-green-50',
    description: 'Calcula tu cuota mensual, total de intereses y tabla de amortización completa. Exporta a Excel o Google Sheets.',
    tags: ['Finanzas', 'Préstamos', 'Excel'],
    tagClass: 'bg-green-50 text-green-700',
  },
]
</script>
