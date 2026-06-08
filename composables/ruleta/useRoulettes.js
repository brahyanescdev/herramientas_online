import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouletteStore } from '~/stores/roulette'

export function useRoulettes() {
  const store = useRouletteStore()
  const { roulettes, activeId, lang } = storeToRefs(store)

  const active = computed(() =>
    roulettes.value.find(r => r.id === activeId.value) ?? roulettes.value[0]
  )

  return {
    roulettes,
    active,
    activeId,
    lang,
    addRoulette: store.addRoulette,
    deleteRoulette: store.deleteRoulette,
    renameRoulette: store.renameRoulette,
    setActive: store.setActive,
    addItem: store.addItem,
    deleteItem: store.deleteItem,
    updateItem: store.updateItem,
    setPalette: store.setPalette,
    setItemColor: store.setItemColor,
    setLang: store.setLang,
  }
}
