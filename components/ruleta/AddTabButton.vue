<template>
  <button
    :title="label"
    class="flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl border-2 border-dashed border-gray-300 text-gray-400 hover:border-indigo-400 hover:text-indigo-500 text-sm font-semibold transition-colors"
    @click="$emit('click')"
  >
    <span class="text-lg leading-none">+</span>
    <span class="hidden sm:inline">{{ label }}</span>
  </button>
</template>

<script setup>
defineProps({ label: String })
defineEmits(['click'])
</script>
