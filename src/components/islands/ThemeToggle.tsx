import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  applyThemeToDocument,
  resolveTheme,
  useThemeStore,
} from "@/stores/theme"

export function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme)
  const setPreference = useThemeStore((state) => state.setPreference)
  const syncSystem = useThemeStore((state) => state.syncSystem)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    useThemeStore.persist.rehydrate()

    const state = useThemeStore.getState()
    const nextTheme = resolveTheme(state.preference)
    applyThemeToDocument(nextTheme, state.preference)
    useThemeStore.setState({ theme: nextTheme })
    setMounted(true)

    const media = window.matchMedia("(prefers-color-scheme: dark)")

    const handleSystemChange = () => {
      if (useThemeStore.getState().preference === "system") {
        syncSystem()
      }
    }

    media.addEventListener("change", handleSystemChange)

    return () => {
      media.removeEventListener("change", handleSystemChange)
    }
  }, [syncSystem])

  return (
    <div className="shrink-0 rounded-full border border-border/70 bg-muted/50 p-1">
      <ToggleGroup
        aria-label="Color theme"
        className="gap-0.5"
        value={mounted ? [theme] : []}
        onValueChange={(value) => {
          const next = value.at(-1)
          if (next === "light" || next === "dark") {
            setPreference(next)
          }
        }}
      >
        <ToggleGroupItem
          value="light"
          aria-label="Light theme"
          title="Light theme"
          size="sm"
          className="size-7 rounded-full p-0 text-muted-foreground transition-colors hover:text-foreground data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm sm:size-8"
        >
          <Sun aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem
          value="dark"
          aria-label="Dark theme"
          title="Dark theme"
          size="sm"
          className="size-7 rounded-full p-0 text-muted-foreground transition-colors hover:text-foreground data-pressed:bg-background data-pressed:text-foreground data-pressed:shadow-sm sm:size-8"
        >
          <Moon aria-hidden="true" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

export default ThemeToggle
