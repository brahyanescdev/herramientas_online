<template>
  <div v-if="active" class="flex flex-col gap-3">
    <h3 class="text-xs font-bold uppercase tracking-widest text-gray-400">
      {{ t('itemsTitle') }} ({{ active.items.length }})
    </h3>
    <p v-if="active.items.length === 0" class="text-sm text-gray-400 text-center py-6">
      {{ t('emptyItems') }}
    </p>
    <div v-else class="flex flex-col divide-y divide-gray-100 max-h-72 overflow-y-auto rounded-xl border border-gray-100 bg-white">
      <RuletaItemRow
        v-for="(item, i) in active.items"
        :key="item.id"
        :item="item"
        :index="i"
        :palette-key="active.palette"
        :t="t"
        @delete="deleteItem(active.id, $event)"
        @update="updateItem(active.id, $event.id, $event.label)"
        @color-change="setItemColor(active.id, $event.id, $event.color)"
      />
    </div>
    <RuletaAddItemForm
      :placeholder="t('addItemPlaceholder')"
      :label="t('addItem')"
      @add="addItem(active.id, $event)"
    />
  </div>
</template>

<script setup>
import { useRoulettes } from '~/composables/ruleta/useRoulettes'
import { useTranslation } from '~/i18n/useTranslation'

const { active, lang, addItem, deleteItem, updateItem, setItemColor } = useRoulettes()
const t = useTranslation(lang)
</script>
