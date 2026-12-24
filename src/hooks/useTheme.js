import { useCallback, useState } from 'react'

const STORAGE_KEY = 'fb-theme'

function readInitialTheme() {
  const current = document.documentElement.dataset.theme
  if (current === 'dark' || current === 'light') return current
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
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
