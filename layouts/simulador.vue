<template>
  <v-app :theme="theme">
    <SimuladorAppNavbar />
    <v-main>
      <slot />
    </v-main>
    <v-footer color="primary" class="py-3">
      <v-container>
        <div class="text-center text-caption text-white opacity-80">
          {{ $t('footer.text', { year: new Date().getFullYear() }) }}
        </div>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup lang="ts">
const { theme, initTheme } = useAppTheme()
onMounted(initTheme)
</script>
