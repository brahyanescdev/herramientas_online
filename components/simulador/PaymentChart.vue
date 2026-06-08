<template>
  <ClientOnly>
    <v-card v-if="result" class="mb-4">
      <v-card-title class="text-subtitle-1 font-weight-bold pa-4 pb-2">
        <v-icon icon="mdi-chart-donut" class="mr-2" />
        {{ $t('chart.title') }}
      </v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="12" sm="5" class="d-flex align-center justify-center">
            <div style="max-width: 260px; width: 100%">
              <Doughnut :data="doughnutData" :options="doughnutOptions" />
            </div>
          </v-col>
          <v-col cols="12" sm="7">
            <Line :data="lineData" :options="lineOptions" />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <template #fallback>
      <v-skeleton-loader type="card" class="mb-4" />
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
} from 'chart.js'
import { Doughnut, Line } from 'vue-chartjs'

ChartJS.register(ArcElement, Tooltip, Legend, LineElement, PointElement, LinearScale, CategoryScale, Filler)

const props = defineProps<{ simulationId: string }>()
const { t } = useI18n()
const store = useSimulationsStore()

const sim = computed(() => store.tabs.find(s => s.id === props.simulationId))
const result = computed(() => sim.value?.result ?? null)

const doughnutData = computed(() => ({
  labels: [t('chart.principal'), t('chart.interest')],
  datasets: [{
    data: [sim.value?.amount ?? 0, result.value?.totalInterest ?? 0],
    backgroundColor: ['rgba(27,94,32,0.85)', 'rgba(211,47,47,0.7)'],
    borderColor: ['#1B5E20', '#D32F2F'],
    borderWidth: 2,
  }],
}))

const doughnutOptions = computed(() => ({
  responsive: true,
  plugins: {
    legend: { position: 'bottom' as const },
  },
}))

const lineData = computed(() => {
  const schedule = result.value?.schedule ?? []
  const labels = schedule.map(r => String(r.period))
  return {
    labels,
    datasets: [{
      label: t('chart.balance'),
      data: schedule.map(r => r.balance),
      borderColor: '#1B5E20',
      backgroundColor: 'rgba(27,94,32,0.08)',
      fill: true,
      tension: 0.3,
      pointRadius: schedule.length > 60 ? 0 : 3,
    }],
  }
})

const lineOptions = computed(() => ({
  responsive: true,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: {
      title: { display: true, text: t('chart.period') },
      ticks: { maxTicksLimit: 12 },
    },
    y: {
      title: { display: true, text: '$' },
      ticks: { maxTicksLimit: 6 },
    },
  },
}))
</script>
