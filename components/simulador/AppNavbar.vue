<template>
  <v-app-bar elevation="2" color="primary">
    <template #prepend>
      <v-btn
        icon="mdi-arrow-left"
        variant="text"
        color="white"
        title="Menú principal"
        @click="navigateTo('/')"
      />
    </template>
    <v-app-bar-title>
      <div class="d-flex align-center ga-2">
        <v-icon icon="mdi-calculator-variant" size="28" />
        <span class="text-h6 font-weight-bold">{{ $t('nav.title') }}</span>
      </div>
    </v-app-bar-title>

    <template #append>
      <SimuladorLanguageSwitcher class="mr-1" />
      <v-btn
        :icon="theme === 'dark' ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        :title="theme === 'dark' ? $t('theme.light') : $t('theme.dark')"
        variant="text"
        color="white"
        @click="toggleTheme"
      />
    </template>
  </v-app-bar>
</template>

<script setup lang="ts">
const { theme, toggleTheme } = useAppTheme()
</script>
