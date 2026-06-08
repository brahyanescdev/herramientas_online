import { DEFAULT_PALETTE } from './palettes'

const uid = () => crypto.randomUUID()

function makeDefaultRoulette() {
  const id = uid()
  return {
    id,
    name: 'Ruleta 1',
    createdAt: Date.now(),
    palette: DEFAULT_PALETTE,
    items: [
      { id: uid(), label: 'Opción 1', color: null },
      { id: uid(), label: 'Opción 2', color: null },
      { id: uid(), label: 'Opción 3', color: null },
    ],
  }
}

const defaultRoulette = makeDefaultRoulette()

export const DEFAULT_STATE = {
  lang: 'es',
  activeId: defaultRoulette.id,
  roulettes: [defaultRoulette],
}

export const STORAGE_KEY = 'ruleta-gratis-v1'
