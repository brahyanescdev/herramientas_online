import { defineStore } from 'pinia'
import type { Simulation, SimulationResult } from '~/types'

export const useSimulationsStore = defineStore('simulations', () => {
  const tabs = ref<Simulation[]>([])
  const activeTabId = ref<string | null>(null)

  const activeSimulation = computed(
    () => tabs.value.find(t => t.id === activeTabId.value) ?? null,
  )

  function _newId(): string {
    return typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2, 11)
  }

  function addTab(name?: string) {
    const n = tabs.value.length + 1
    const sim: Simulation = {
      id: _newId(),
      name: name ?? `Tab ${n}`,
      amount: null,
      termMonths: null,
      annualRate: null,
      currency: 'USD',
      result: null,
      calculatedAt: null,
    }
    tabs.value.push(sim)
    activeTabId.value = sim.id
  }

  function removeTab(id: string) {
    if (tabs.value.length <= 1) return
    const idx = tabs.value.findIndex(t => t.id === id)
    if (idx === -1) return
    tabs.value.splice(idx, 1)
    if (activeTabId.value === id) {
      activeTabId.value = tabs.value[Math.min(idx, tabs.value.length - 1)].id
    }
  }

  function renameTab(id: string, name: string) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab && name.trim()) tab.name = name.trim()
  }

  function setActiveTab(id: string) {
    activeTabId.value = id
  }

  function updateInputs(
    id: string,
    inputs: Partial<Pick<Simulation, 'amount' | 'termMonths' | 'annualRate'>>,
  ) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) {
      Object.assign(tab, inputs)
      tab.result = null
      tab.calculatedAt = null
    }
  }

  function setCurrency(id: string, currency: string) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) tab.currency = currency
  }

  function setResult(id: string, result: SimulationResult) {
    const tab = tabs.value.find(t => t.id === id)
    if (tab) {
      tab.result = result
      tab.calculatedAt = new Date().toISOString()
    }
  }

  function init(defaultName = 'Simulation 1') {
    if (tabs.value.length === 0) {
      addTab(defaultName)
    }
  }

  return {
    tabs,
    activeTabId,
    activeSimulation,
    addTab,
    removeTab,
    renameTab,
    setActiveTab,
    updateInputs,
    setCurrency,
    setResult,
    init,
  }
}, {
  persist: true,
})
