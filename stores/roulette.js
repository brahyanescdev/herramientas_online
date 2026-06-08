import { defineStore } from 'pinia'
import { DEFAULT_PALETTE } from '~/constants/palettes'
import { DEFAULT_STATE } from '~/constants/defaults'
import { loadState, saveState } from '~/utils/storage'
import { useDebounceFn } from '@vueuse/core'

const uid = () => crypto.randomUUID()

export const useRouletteStore = defineStore('roulette', {
  state: () => {
    const saved = import.meta.client ? loadState() : null
    return saved ?? structuredClone(DEFAULT_STATE)
  },

  actions: {
    addRoulette(name) {
      const id = uid()
      this.roulettes.push({ id, name, createdAt: Date.now(), palette: DEFAULT_PALETTE, items: [] })
      this.activeId = id
    },

    deleteRoulette(id) {
      const remaining = this.roulettes.filter(r => r.id !== id)
      if (remaining.length === 0) return
      this.roulettes = remaining
      if (this.activeId === id) this.activeId = remaining[remaining.length - 1].id
    },

    renameRoulette(id, name) {
      const r = this.roulettes.find(r => r.id === id)
      if (r) r.name = name
    },

    setActive(id) {
      this.activeId = id
    },

    addItem(rouletteId, label) {
      const r = this.roulettes.find(r => r.id === rouletteId)
      if (r) r.items.push({ id: uid(), label, color: null })
    },

    deleteItem(rouletteId, itemId) {
      const r = this.roulettes.find(r => r.id === rouletteId)
      if (r) r.items = r.items.filter(i => i.id !== itemId)
    },

    updateItem(rouletteId, itemId, label) {
      const r = this.roulettes.find(r => r.id === rouletteId)
      if (r) {
        const item = r.items.find(i => i.id === itemId)
        if (item) item.label = label
      }
    },

    setPalette(rouletteId, palette) {
      const r = this.roulettes.find(r => r.id === rouletteId)
      if (r) r.palette = palette
    },

    setItemColor(rouletteId, itemId, color) {
      const r = this.roulettes.find(r => r.id === rouletteId)
      if (r) {
        const item = r.items.find(i => i.id === itemId)
        if (item) item.color = color
      }
    },

    setLang(lang) {
      this.lang = lang
    },

    _setupPersistence() {
      const debouncedSave = useDebounceFn(() => saveState(this.$state), 200)
      this.$subscribe(() => debouncedSave())
    },
  },
})
