"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const storageKey = "portfolio-theme";

function PixelSun() {
  return (
    <svg aria-hidden="true" className="theme-icon" viewBox="0 0 24 24">
      <rect x="11" y="1" width="2" height="4" />
      <rect x="11" y="19" width="2" height="4" />
      <rect x="1" y="11" width="4" height="2" />
      <rect x="19" y="11" width="4" height="2" />
      <rect x="4" y="4" width="3" height="3" />
      <rect x="17" y="4" width="3" height="3" />
      <rect x="4" y="17" width="3" height="3" />
      <rect x="17" y="17" width="3" height="3" />
      <rect x="8" y="8" width="8" height="8" />
    </svg>
  );
}

function PixelMoon() {
  return (
    <svg aria-hidden="true" className="theme-icon" viewBox="0 0 24 24">
      <rect x="9" y="2" width="7" height="3" />
      <rect x="6" y="5" width="8" height="3" />
      <rect x="4" y="8" width="8" height="8" />
      <rect x="6" y="16" width="8" height="3" />
      <rect x="9" y="19" width="7" height="3" />
      <rect x="14" y="6" width="3" height="3" className="theme-icon-cutout" />
      <rect x="16" y="9" width="3" height="6" className="theme-icon-cutout" />
      <rect x="14" y="15" width="3" height="3" className="theme-icon-cutout" />
    </svg>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(storageKey);
    const initialTheme = storedTheme === "light" ? "light" : "dark";

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(storageKey, nextTheme);
  }

  return (
    <button
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-pressed={theme === "light"}
      className="theme-toggle"
      onClick={toggleTheme}
      type="button"
    >
      {theme === "dark" ? <PixelSun /> : <PixelMoon />}
    </button>
  );
}
