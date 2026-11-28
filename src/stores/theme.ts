import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import { siteConfig } from "@/site.config"
import type { Theme, ThemePreference } from "@/types/theme"

const themeColors: Record<Theme, string> = {
  light: "#faf9f6",
  dark: "#161a1d",
}

export function getSystemTheme(): Theme {
  if (typeof window === "undefined") {
    return "light"
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

export function resolveTheme(preference: ThemePreference): Theme {
  return preference === "system" ? getSystemTheme() : preference
}

export function applyThemeToDocument(
  theme: Theme,
  preference: ThemePreference,
) {
  if (typeof document === "undefined") {
    return
  }

  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.classList.toggle("light", theme === "light")
  root.dataset.theme = theme
  root.style.colorScheme = theme

  document
    .querySelector('meta[name="color-scheme"]')
    ?.setAttribute("content", preference === "system" ? "light dark" : theme)

  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", themeColors[theme]))
}

interface ThemeState {
  preference: ThemePreference
  theme: Theme
  setPreference: (preference: ThemePreference) => void
  syncSystem: () => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      preference: "system",
      theme: "light",
      setPreference: (preference) => {
        const theme = resolveTheme(preference)
        applyThemeToDocument(theme, preference)
        set({ preference, theme })
      },
      syncSystem: () => {
        const { preference } = get()
        const theme = resolveTheme(preference)
        applyThemeToDocument(theme, preference)
        set({ theme })
      },
    }),
    {
      name: siteConfig.themeStorageKey,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ preference: state.preference }),
      skipHydration: true,
    },
  ),
)
