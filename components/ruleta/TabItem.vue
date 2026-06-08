<template>
  <div
    class="group relative flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all select-none"
    :class="isActive
      ? 'bg-indigo-600 text-white shadow-md'
      : 'bg-white text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200'"
    @click="!editing && $emit('select', roulette.id)"
  >
    <input
      v-if="editing"
      ref="inputRef"
      v-model="value"
      class="bg-transparent outline-none w-28 text-sm font-semibold"
      @blur="commit"
      @keydown="handleKey"
      @click.stop
    />
    <span v-else class="max-w-[120px] truncate" @dblclick="startEditing">
      {{ roulette.name }}
    </span>
    <button
      v-if="!editing"
      class="opacity-0 group-hover:opacity-100 ml-1 rounded-full w-4 h-4 flex items-center justify-center text-xs transition-opacity"
      :class="isActive ? 'hover:bg-white/20' : 'hover:bg-red-100 hover:text-red-500'"
      :title="t('deleteTab')"
      @click.stop="$emit('delete', roulette.id)"
    >×</button>
  </div>
</template>

<script setup>
const props = defineProps({ roulette: Object, isActive: Boolean, t: Function })
const emit = defineEmits(['select', 'rename', 'delete'])
const editing = ref(false)
const value = ref(props.roulette.name)
const inputRef = ref(null)

function startEditing() { editing.value = true; nextTick(() => inputRef.value?.select()) }
function commit() {
  const trimmed = value.value.trim()
  if (trimmed) emit('rename', props.roulette.id, trimmed)
  else value.value = props.roulette.name
  editing.value = false
}
function handleKey(e) {
  if (e.key === 'Enter') commit()
  if (e.key === 'Escape') { value.value = props.roulette.name; editing.value = false }
}
</script>
