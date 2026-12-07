"use client";

function appliedTheme(): "light" | "dark" {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  function toggle() {
    const next = appliedTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* The choice still applies for this visit. */
    }
  }

  return (
    <button type="button" className="theme-toggle" aria-label="Switch between light and dark" onClick={toggle}>
      <span className="when-light">Dark</span>
      <span className="when-dark">Light</span>
    </button>
  );
}
