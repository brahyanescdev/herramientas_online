<template>
  <v-card class="mb-4">
    <v-card-title class="text-subtitle-1 font-weight-bold pa-4 pb-2">
      <v-icon icon="mdi-cash-multiple" class="mr-2" />
      {{ $t('form.title') }}
    </v-card-title>
    <v-card-text class="pa-4">
      <v-form ref="formRef" @submit.prevent="calculate">
        <v-row dense>
          <v-col cols="12" sm="4">
            <v-text-field
              v-model.number="amount"
              :label="$t('form.amount')"
              :hint="$t('form.amountHint')"
              :rules="amountRules"
              type="number"
              min="1"
              step="100"
              prefix="$"
              persistent-hint
              hide-details="auto"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field
              v-model.number="termMonths"
              :label="$t('form.termMonths')"
              :hint="$t('form.termHint')"
              :rules="termRules"
              type="number"
              min="1"
              max="600"
              step="1"
              :suffix="$t('results.months')"
              persistent-hint
              hide-details="auto"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field
              v-model.number="annualRate"
              :label="$t('form.annualRate')"
              :hint="$t('form.rateHint')"
              :rules="rateRules"
              type="number"
              min="0"
              max="100"
              step="0.1"
              suffix="%"
              persistent-hint
              hide-details="auto"
            />
          </v-col>
        </v-row>

        <div class="d-flex ga-2 mt-4">
          <v-btn
            type="submit"
            color="primary"
            prepend-icon="mdi-calculator"
            :loading="computing"
          >
            {{ $t('form.calculate') }}
          </v-btn>
          <v-btn
            variant="outlined"
            color="primary"
            prepend-icon="mdi-refresh"
            @click="clearForm"
          >
            {{ $t('form.clear') }}
          </v-btn>
        </div>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
const props = defineProps<{ simulationId: string }>()

const { t } = useI18n()
const store = useSimulationsStore()

const sim = computed(() => store.tabs.find(s => s.id === props.simulationId))

const amount = ref<number | null>(sim.value?.amount ?? null)
const termMonths = ref<number | null>(sim.value?.termMonths ?? null)
const annualRate = ref<number | null>(sim.value?.annualRate ?? null)
const computing = ref(false)
const formRef = ref()

const amountRules = [
  (v: number | null) => (v !== null && v !== undefined && String(v) !== '') || t('form.validation.required'),
  (v: number) => v > 0 || t('form.validation.positive'),
]
const termRules = [
  (v: number | null) => (v !== null && v !== undefined && String(v) !== '') || t('form.validation.required'),
  (v: number) => v > 0 || t('form.validation.positive'),
  (v: number) => v <= 600 || t('form.validation.termMax'),
]
const rateRules = [
  (v: number | null) => (v !== null && v !== undefined && String(v) !== '') || t('form.validation.required'),
  (v: number) => v >= 0 || t('form.validation.positive'),
  (v: number) => v <= 100 || t('form.validation.rateMax'),
]

async function calculate() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  computing.value = true
  await nextTick()

  try {
    const result = calculateSimulation(
      Number(amount.value),
      Number(termMonths.value),
      Number(annualRate.value),
    )
    store.updateInputs(props.simulationId, {
      amount: Number(amount.value),
      termMonths: Number(termMonths.value),
      annualRate: Number(annualRate.value),
    })
    store.setResult(props.simulationId, result)
  }
  finally {
    computing.value = false
  }
}

function clearForm() {
  amount.value = null
  termMonths.value = null
  annualRate.value = null
  formRef.value?.reset()
  store.updateInputs(props.simulationId, { amount: null, termMonths: null, annualRate: null })
}

watch(sim, (s) => {
  if (s) {
    amount.value = s.amount
    termMonths.value = s.termMonths
    annualRate.value = s.annualRate
  }
}, { immediate: false })
</script>
