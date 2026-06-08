<template>
  <v-card v-if="schedule.length > 0" class="mb-4">
    <v-card-title class="text-subtitle-1 font-weight-bold pa-4 pb-2">
      <v-icon icon="mdi-table" class="mr-2" />
      {{ $t('table.title') }}
    </v-card-title>
    <v-card-text class="pa-0">
      <v-data-table
        :headers="headers"
        :items="schedule"
        :items-per-page="12"
        density="compact"
        item-value="period"
        class="amortization-table"
        :no-data-text="$t('table.noData')"
      >
        <template #item.payment="{ item }">{{ fmt(item.payment) }}</template>
        <template #item.principal="{ item }">{{ fmt(item.principal) }}</template>
        <template #item.interest="{ item }">
          <span class="text-error">{{ fmt(item.interest) }}</span>
        </template>
        <template #item.balance="{ item }">{{ fmt(item.balance) }}</template>

        <template #bottom="{ pageCount, page, itemsPerPage, updateItemsPerPage, updatePage }">
          <div class="d-flex align-center justify-end pa-2 ga-2 flex-wrap">
            <span class="text-caption text-medium-emphasis">{{ $t('table.rowsPerPage') }}:</span>
            <v-select
              :model-value="itemsPerPage"
              :items="[12, 24, 48, -1]"
              density="compact"
              variant="outlined"
              hide-details
              style="max-width: 90px"
              @update:model-value="updateItemsPerPage"
            />
            <v-pagination
              :model-value="page"
              :length="pageCount"
              density="compact"
              total-visible="5"
              @update:model-value="updatePage"
            />
          </div>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
const props = defineProps<{ simulationId: string }>()
const { t, locale } = useI18n()
const store = useSimulationsStore()

const sim = computed(() => store.tabs.find(s => s.id === props.simulationId))
const schedule = computed(() => sim.value?.result?.schedule ?? [])

const headers = computed(() => [
  { title: t('table.period'), key: 'period', align: 'end' as const, sortable: false, width: '60px' },
  { title: t('table.payment'), key: 'payment', align: 'end' as const, sortable: false },
  { title: t('table.principal'), key: 'principal', align: 'end' as const, sortable: false },
  { title: t('table.interest'), key: 'interest', align: 'end' as const, sortable: false },
  { title: t('table.balance'), key: 'balance', align: 'end' as const, sortable: false },
])

function fmt(value: number): string {
  return new Intl.NumberFormat(locale.value === 'es' ? 'es-419' : 'en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value)
}
</script>

<style scoped>
.amortization-table :deep(thead th) {
  font-weight: 700 !important;
  background-color: rgba(var(--v-theme-primary), 0.08) !important;
}
</style>
