"use client";

import { useCallback, useEffect, useState } from "react";
import type { ThemeMode } from "@/types/portfolio";

const THEME_KEY = "usman-theme";
const BRAND_HUE = 34;

export const HUE_PRESETS = [
  { name: "Amber", hue: BRAND_HUE, swatch: "hsl(34, 92%, 54%)" },
] as const;

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setThemeState(isDark ? "dark" : "light");
    document.documentElement.style.setProperty("--hue", String(BRAND_HUE));
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return {
    theme,
    setTheme,
    toggleTheme,
    hue: BRAND_HUE,
    setHue: () => {},
    mounted,
  };
}
