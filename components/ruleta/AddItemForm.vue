<template>
  <form class="flex gap-2" @submit.prevent="submit">
    <input
      v-model="value"
      :placeholder="placeholder"
      maxlength="60"
      class="flex-1 px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm bg-white"
    />
    <button
      type="submit"
      :disabled="!value.trim()"
      class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold rounded-xl text-sm transition-colors"
    >{{ label }}</button>
  </form>
</template>

<script setup>
defineProps({ placeholder: String, label: String })
const emit = defineEmits(['add'])
const value = ref('')
function submit() {
  const trimmed = value.value.trim()
  if (!trimmed) return
  emit('add', trimmed)
  value.value = ''
}
</script>
