<template>
  <v-btn-toggle
    :model-value="locale"
    density="compact"
    variant="outlined"
    color="white"
    divided
    @update:model-value="switchLocale"
  >
    <v-btn value="es" size="small" class="text-white px-3">ES</v-btn>
    <v-btn value="en" size="small" class="text-white px-3">EN</v-btn>
  </v-btn-toggle>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

function switchLocale(code: string | undefined) {
  if (code && code !== locale.value) setLocale(code)
}
</script>
