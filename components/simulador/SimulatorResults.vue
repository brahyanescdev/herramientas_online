<template>
  <v-card v-if="result" class="mb-4">
    <v-card-title class="text-subtitle-1 font-weight-bold pa-4 pb-2 d-flex align-center justify-space-between">
      <span>
        <v-icon icon="mdi-chart-bar" class="mr-2" />
        {{ $t('results.title') }}
      </span>
      <SimuladorExportMenu :simulation-id="simulationId" />
    </v-card-title>

    <v-card-text class="pa-4 pt-2">
      <v-row dense>
        <v-col cols="12" sm="4">
          <v-card color="primary" variant="tonal" class="text-center pa-4">
            <div class="text-caption text-medium-emphasis mb-1">{{ $t('results.monthlyPayment') }}</div>
            <div class="text-h5 font-weight-bold text-primary">
              {{ formatCurrency(result.monthlyPayment) }}
            </div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="4">
          <v-card color="error" variant="tonal" class="text-center pa-4">
            <div class="text-caption text-medium-emphasis mb-1">{{ $t('results.totalInterest') }}</div>
            <div class="text-h5 font-weight-bold text-error">
              {{ formatCurrency(result.totalInterest) }}
            </div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="4">
          <v-card color="success" variant="tonal" class="text-center pa-4">
            <div class="text-caption text-medium-emphasis mb-1">{{ $t('results.totalPayment') }}</div>
            <div class="text-h5 font-weight-bold text-success">
              {{ formatCurrency(result.totalPayment) }}
            </div>
          </v-card>
        </v-col>
      </v-row>

      <v-row dense class="mt-3">
        <v-col cols="6" sm="3">
          <div class="text-caption text-medium-emphasis">{{ $t('results.loanAmount') }}</div>
          <div class="text-body-2 font-weight-medium">{{ formatCurrency(sim?.amount ?? 0) }}</div>
        </v-col>
        <v-col cols="6" sm="3">
          <div class="text-caption text-medium-emphasis">{{ $t('results.termMonths') }}</div>
          <div class="text-body-2 font-weight-medium">{{ sim?.termMonths }} {{ $t('results.months') }}</div>
        </v-col>
        <v-col cols="6" sm="3">
          <div class="text-caption text-medium-emphasis">{{ $t('results.annualRate') }}</div>
          <div class="text-body-2 font-weight-medium">{{ sim?.annualRate }}%</div>
        </v-col>
        <v-col v-if="sim?.calculatedAt" cols="6" sm="3">
          <div class="text-caption text-medium-emphasis">{{ $t('results.calculatedAt') }}</div>
          <div class="text-body-2 font-weight-medium">{{ formatDate(sim.calculatedAt) }}</div>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
const props = defineProps<{ simulationId: string }>()
const { locale } = useI18n()
const store = useSimulationsStore()

const sim = computed(() => store.tabs.find(s => s.id === props.simulationId))
const result = computed(() => sim.value?.result ?? null)

function formatCurrency(value: number): string {
  return new Intl.NumberFormat(locale.value === 'es' ? 'es-419' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value)
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(locale.value === 'es' ? 'es-419' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}
</script>
