// Resolve the palette before the stylesheet paints, even on a direct policy visit.
(() => {
  const root = document.documentElement;
  const key = "promptchord.theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem(key);
  } catch { /* Storage may be blocked. The toggle still works in this document. */ }

  function apply() {
    const dark = preference === "dark" || (preference !== "light" && system.matches);
    root.dataset.theme = dark ? "dark" : "light";
    const button = document.getElementById("theme");
    if (!button) return;
    button.setAttribute("aria-pressed", String(dark));
    button.title = dark ? "Switch to light mode" : "Switch to dark mode";
  }

  apply();
  system.addEventListener("change", apply);
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue;
    apply();
  });
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    apply();
    button.hidden = false;
    button.onclick = () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      apply();
      try { localStorage.setItem(key, preference); } catch { /* Use session-only UI. */ }
    };
  });
})();
