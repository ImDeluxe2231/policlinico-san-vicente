import { useEffect, useState } from "react"

export type ThemeMode = "light" | "dark"

const THEME_STORAGE_KEY = "psv-theme"
const THEME_CHANGE_EVENT = "psv-theme-change"

function readTheme(): ThemeMode {
  if (typeof window === "undefined") return "light"
  try {return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
    ? "dark"
    : "light"}catch{return 'light'}
}

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

export function initializeTheme() {
  applyTheme(readTheme())
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => readTheme())

  useEffect(() => {
    applyTheme(theme)
    try{window.localStorage.setItem(THEME_STORAGE_KEY, theme)}catch{/* La selección sigue funcionando sin almacenamiento. */}
    window.dispatchEvent(
      new CustomEvent<ThemeMode>(THEME_CHANGE_EVENT, { detail: theme }),
    )
  }, [theme])

  useEffect(() => {
    const syncTheme = (event: Event) => {
      const nextTheme = (event as CustomEvent<ThemeMode>).detail
      if (nextTheme === "light" || nextTheme === "dark") {
        setTheme(nextTheme)
      }
    }
    const syncStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) setTheme(readTheme())
    }

    window.addEventListener(THEME_CHANGE_EVENT, syncTheme)
    window.addEventListener("storage", syncStorage)
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, syncTheme)
      window.removeEventListener("storage", syncStorage)
    }
  }, [])

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"))
  }

  return { theme, toggleTheme }
}
