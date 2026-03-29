import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const THEMES = ['light', 'dark', 'gold', 'earthy']

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'light',

      setTheme: (theme) => {
        if (!THEMES.includes(theme)) return
        document.documentElement.setAttribute('data-theme', theme)
        if (theme === 'dark' || theme === 'gold') {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
        set({ theme })
      },

      toggleDark: () => {
        const { theme, setTheme } = get()
        setTheme(theme === 'dark' ? 'light' : 'dark')
      },

      nextTheme: () => {
        const { theme, setTheme } = get()
        const idx = THEMES.indexOf(theme)
        setTheme(THEMES[(idx + 1) % THEMES.length])
      },
    }),
    {
      name: 'mbpure-theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          document.documentElement.setAttribute('data-theme', state.theme)
          if (state.theme === 'dark' || state.theme === 'gold') {
            document.documentElement.classList.add('dark')
          }
        }
      },
    }
  )
)
