<template>
  <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
    <RuletaTabItem
      v-for="r in roulettes"
      :key="r.id"
      :roulette="r"
      :is-active="r.id === activeId"
      :t="t"
      @select="setActive"
      @rename="renameRoulette"
      @delete="handleDelete"
    />
    <RuletaAddTabButton :label="t('addTab')" @click="handleAdd" />
  </div>
</template>

<script setup>
import { useRoulettes } from '~/composables/ruleta/useRoulettes'
import { useTranslation } from '~/i18n/useTranslation'

const { roulettes, activeId, lang, addRoulette, deleteRoulette, renameRoulette, setActive } = useRoulettes()
const t = useTranslation(lang)

function handleAdd() {
  addRoulette(`${t('newRouletteName')} ${roulettes.value.length + 1}`)
}

function handleDelete(id) {
  if (roulettes.value.length <= 1) return
  if (window.confirm(t('confirmDelete'))) deleteRoulette(id)
}
</script>
