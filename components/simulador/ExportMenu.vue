<template>
  <div>
    <v-menu>
      <template #activator="{ props: menuProps }">
        <v-btn
          v-bind="menuProps"
          :disabled="!hasResult"
          color="primary"
          variant="tonal"
          prepend-icon="mdi-export-variant"
          size="small"
        >
          {{ $t('export.title') }}
          <v-icon end>mdi-chevron-down</v-icon>
        </v-btn>
      </template>
      <v-list density="compact" min-width="220">
        <v-list-item :title="$t('export.excel')" prepend-icon="mdi-microsoft-excel" @click="doExcel" />
        <v-list-item :title="$t('export.googleSheets')" prepend-icon="mdi-google-spreadsheet" @click="doSheets" />
      </v-list>
    </v-menu>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="4000" location="bottom right">
      {{ snackbar.text }}
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ simulationId: string }>()

const { t, locale } = useI18n()
const store = useSimulationsStore()
const { exportToExcel } = useExcel()
const { exportToSheets, loading } = useGoogleSheets()

const sim = computed(() => store.tabs.find(s => s.id === props.simulationId))
const hasResult = computed(() => !!sim.value?.result)

const snackbar = reactive({ show: false, text: '', color: 'success' })

function showSnack(text: string, color = 'success') {
  snackbar.text = text
  snackbar.color = color
  snackbar.show = true
}

async function doExcel() {
  if (!sim.value) return
  try {
    await exportToExcel(sim.value, locale.value)
  }
  catch {
    showSnack(t('export.error'), 'error')
  }
}

async function doSheets() {
  if (!sim.value) return
  try {
    await exportToSheets(sim.value, locale.value)
    showSnack(t('export.success'))
  }
  catch (e: unknown) {
    const msg = e instanceof Error ? e.message : t('export.error')
    showSnack(msg, 'error')
  }
}
</script>
