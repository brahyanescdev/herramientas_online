export const useAppTheme = () => {
  const theme = useState<'light' | 'dark'>('app-theme', () => 'light')

  function initTheme() {
    if (import.meta.client) {
      const saved = localStorage.getItem('app-theme') as 'light' | 'dark' | null
      if (saved) theme.value = saved
    }
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    if (import.meta.client) {
      localStorage.setItem('app-theme', theme.value)
    }
  }

  return { theme, toggleTheme, initTheme }
}
