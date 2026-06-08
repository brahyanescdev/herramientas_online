import { useRouletteStore } from '~/stores/roulette'

export default defineNuxtPlugin(() => {
  const store = useRouletteStore()
  store._setupPersistence()
})
