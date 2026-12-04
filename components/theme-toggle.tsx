"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const themeStorageKey = "maya-portfolio-theme";

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const transitionTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");

    const applyTheme = () => {
      root.classList.add("theme-transitioning");
      root.classList.toggle("dark", nextIsDark);

      if (transitionTimer.current !== null) {
        window.clearTimeout(transitionTimer.current);
      }
      transitionTimer.current = window.setTimeout(() => {
        root.classList.remove("theme-transitioning");
        transitionTimer.current = null;
      }, 420);

      try {
        window.localStorage.setItem(themeStorageKey, nextIsDark ? "dark" : "light");
      } catch (error) {
        console.error("Could not save the color theme preference.", error);
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && typeof document.startViewTransition === "function") {
      document.startViewTransition(applyTheme).finished.catch((error: unknown) => {
        console.error("The color theme transition did not finish.", error);
      });
      return;
    }

    applyTheme();
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <Sun className="theme-toggle-icon theme-toggle-sun" aria-hidden="true" />
      <Moon className="theme-toggle-icon theme-toggle-moon" aria-hidden="true" />
    </button>
  );
}
