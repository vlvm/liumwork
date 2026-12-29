import { useCallback, useState } from 'react'

const STORAGE_KEY = 'fb-theme'
const DEFAULT_THEME = 'dark' // 深色科技感为默认主题

function readInitialTheme() {
  const current = document.documentElement.dataset.theme
  if (current === 'dark' || current === 'light') return current
  return DEFAULT_THEME
}

export default function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch (e) {
        // 隐私模式下写入会失败，忽略即可
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
