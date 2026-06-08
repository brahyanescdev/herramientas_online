export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'en',
  numberFormats: {
    en: {
      currency: { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 },
      decimal: { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 },
      percent: { style: 'percent', minimumFractionDigits: 2 },
    },
    es: {
      currency: { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 },
      decimal: { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 },
      percent: { style: 'percent', minimumFractionDigits: 2 },
    },
  },
}))
