<template>
  <v-card class="mb-4">
    <v-card-title class="text-subtitle-1 font-weight-bold pa-4 pb-2">
      <v-icon icon="mdi-cash-multiple" class="mr-2" />
      {{ $t('form.title') }}
    </v-card-title>
    <v-card-text class="pa-4">
      <v-form ref="formRef" @submit.prevent="calculate">
        <v-row dense>
          <v-col cols="12" sm="3">
            <v-select
              v-model="currency"
              :label="$t('form.currency')"
              :items="currencyOptions"
              item-title="label"
              item-value="code"
              hide-details="auto"
              @update:model-value="onCurrencyChange"
            />
          </v-col>
          <v-col cols="12" sm="3">
            <v-text-field
              v-model.number="amount"
              :label="$t('form.amount')"
              :hint="$t('form.amountHint')"
              :rules="amountRules"
              type="number"
              min="1"
              step="100"
              :prefix="currencySymbol"
              persistent-hint
              hide-details="auto"
            />
          </v-col>
          <v-col cols="12" sm="3">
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
          <v-col cols="12" sm="3">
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
const currency = ref<string>(sim.value?.currency ?? 'USD')
const computing = ref(false)
const formRef = ref()

const currencyOptions = [
  { code: 'USD', label: 'USD – Dólar estadounidense', symbol: '$' },
  { code: 'EUR', label: 'EUR – Euro (España)', symbol: '€' },
  { code: 'MXN', label: 'MXN – Peso mexicano', symbol: '$' },
  { code: 'COP', label: 'COP – Peso colombiano', symbol: '$' },
  { code: 'ARS', label: 'ARS – Peso argentino', symbol: '$' },
  { code: 'CLP', label: 'CLP – Peso chileno', symbol: '$' },
  { code: 'PEN', label: 'PEN – Sol peruano', symbol: 'S/' },
  { code: 'BRL', label: 'BRL – Real brasileño', symbol: 'R$' },
  { code: 'UYU', label: 'UYU – Peso uruguayo', symbol: '$' },
  { code: 'PYG', label: 'PYG – Guaraní paraguayo', symbol: '₲' },
  { code: 'BOB', label: 'BOB – Boliviano', symbol: 'Bs.' },
  { code: 'VES', label: 'VES – Bolívar venezolano', symbol: 'Bs.S' },
  { code: 'CRC', label: 'CRC – Colón costarricense', symbol: '₡' },
  { code: 'GTQ', label: 'GTQ – Quetzal guatemalteco', symbol: 'Q' },
  { code: 'HNL', label: 'HNL – Lempira hondureño', symbol: 'L' },
  { code: 'NIO', label: 'NIO – Córdoba nicaragüense', symbol: 'C$' },
  { code: 'DOP', label: 'DOP – Peso dominicano', symbol: 'RD$' },
  { code: 'CUP', label: 'CUP – Peso cubano', symbol: '$' },
  { code: 'PAB', label: 'PAB – Balboa panameño', symbol: 'B/.' },
  { code: 'HTG', label: 'HTG – Gourde haitiano', symbol: 'G' },
]

const currencySymbol = computed(
  () => currencyOptions.find(c => c.code === currency.value)?.symbol ?? '$',
)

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

function onCurrencyChange(code: string) {
  store.setCurrency(props.simulationId, code)
}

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
    store.setCurrency(props.simulationId, currency.value)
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
  currency.value = 'USD'
  formRef.value?.reset()
  store.updateInputs(props.simulationId, { amount: null, termMonths: null, annualRate: null })
  store.setCurrency(props.simulationId, 'USD')
}

watch(sim, (s) => {
  if (s) {
    amount.value = s.amount
    termMonths.value = s.termMonths
    annualRate.value = s.annualRate
    currency.value = s.currency ?? 'USD'
  }
}, { immediate: false })
</script>
