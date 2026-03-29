import { useThemeStore } from '../store/themeStore'

export const useTheme = () => {
  const { theme, setTheme, toggleDark, nextTheme } = useThemeStore()

  const isDark = theme === 'dark' || theme === 'gold'
  const isLight = theme === 'light'
  const isGold = theme === 'gold'
  const isEarthy = theme === 'earthy'

  const themeConfig = {
    light: { label: 'Light', icon: '☀️', description: 'Clean & Fresh' },
    dark: { label: 'Dark', icon: '🌙', description: 'Night Mode' },
    gold: { label: 'Gold', icon: '✨', description: 'Premium Gold' },
    earthy: { label: 'Earthy', icon: '🌿', description: 'Natural & Warm' },
  }

  return {
    theme,
    setTheme,
    toggleDark,
    nextTheme,
    isDark,
    isLight,
    isGold,
    isEarthy,
    themeConfig,
    currentConfig: themeConfig[theme],
  }
}
