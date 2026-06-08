import { computed } from 'vue'
import es from './es.js'
import en from './en.js'

const translations = { es, en }

export function useTranslation(lang) {
  return computed(() => (key) => {
    const locale = typeof lang === 'object' && 'value' in lang ? lang.value : lang
    return translations[locale]?.[key] ?? translations.es[key] ?? key
  }).value
}
