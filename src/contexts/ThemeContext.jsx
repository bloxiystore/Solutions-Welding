import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'solutions-welding-view'

const ThemeContext = createContext({
  mode: 'modern',
  setMode: () => {},
})

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    if (typeof window === 'undefined') return 'modern'
    return (window.localStorage.getItem(STORAGE_KEY) || 'modern')
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, mode)
  }, [mode])

  const setMode = (next) => {
    setModeState((prev) => (next === 'modern' || next === 'professional' ? next : prev))
  }

  return (
    <ThemeContext.Provider value={{ mode, setMode }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
