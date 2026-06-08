<template>
  <div class="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-gray-50 group transition-colors">
    <div class="relative flex-shrink-0 group/color">
      <label class="block cursor-pointer">
        <div
          class="w-7 h-7 rounded-full border-2 border-white shadow-md ring-1 ring-gray-200 hover:scale-110 transition-transform"
          :style="{ background: displayColor }"
          :title="t('customColor')"
        />
        <input
          type="color"
          :value="displayColor"
          class="sr-only"
          @change="$emit('color-change', { id: item.id, color: $event.target.value })"
        />
      </label>
      <button
        v-if="item.color"
        class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white border border-gray-200 text-gray-400 hover:text-red-500 flex items-center justify-center text-xs opacity-0 group-hover/color:opacity-100 transition-opacity"
        title="reset"
        @click.stop="$emit('color-change', { id: item.id, color: null })"
      >↺</button>
    </div>
    <input
      v-if="editing"
      ref="inputRef"
      v-model="value"
      maxlength="60"
      class="flex-1 bg-transparent outline-none border-b border-indigo-400 text-sm py-0.5"
      @blur="commitEdit"
      @keydown="handleKey"
    />
    <span
      v-else
      class="flex-1 text-sm text-gray-700 cursor-text truncate"
      :title="item.label"
      @dblclick="startEditing"
    >{{ item.label }}</span>
    <button
      class="opacity-0 group-hover:opacity-100 flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-100 hover:text-red-500 text-gray-300 transition-all text-lg leading-none"
      :title="t('deleteItem')"
      @click="$emit('delete', item.id)"
    >×</button>
  </div>
</template>

<script setup>
import { PALETTES } from '~/constants/palettes'

const props = defineProps({ item: Object, index: Number, paletteKey: String, t: Function })
const emit = defineEmits(['delete', 'update', 'color-change'])

const editing = ref(false)
const value = ref(props.item.label)
const inputRef = ref(null)

const displayColor = computed(() => {
  if (props.item.color) return props.item.color
  const palette = PALETTES[props.paletteKey] ?? PALETTES.classic
  return palette[props.index % palette.length]
})

function startEditing() { editing.value = true; nextTick(() => inputRef.value?.select()) }
function commitEdit() {
  const trimmed = value.value.trim()
  if (trimmed) emit('update', { id: props.item.id, label: trimmed })
  else value.value = props.item.label
  editing.value = false
}
function handleKey(e) {
  if (e.key === 'Enter') commitEdit()
  if (e.key === 'Escape') { value.value = props.item.label; editing.value = false }
}
watch(() => props.item.label, (newLabel) => { if (!editing.value) value.value = newLabel })
</script>
