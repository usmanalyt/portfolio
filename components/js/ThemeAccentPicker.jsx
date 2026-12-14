"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";

/**
 * Clean React.js (.jsx) Dark/Light Theme Switcher paired with the locked Amber accent.
 */
export function ThemeAccentPicker({ theme, toggleTheme, mounted }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
          : "Toggle color theme"
      }
      title={mounted && theme === "light" ? "Dark Mode" : "Light Mode"}
      className="kai-icon-btn"
    >
      {mounted && theme === "light" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  );
}
