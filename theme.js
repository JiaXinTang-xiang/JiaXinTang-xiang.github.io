const site = document.getElementById("jiaxin-indigo");
// Preserve bookmarks made before the portfolio moved to its own page.
if (site.classList.contains("landing")) {
  function redirectBookmark() {
    if (/^#jiaxin-(projects|articles|timeline|stack)$/.test(location.hash)) {
      location.replace("projects.html" + location.hash);
    }
  }
  window.addEventListener("hashchange", redirectBookmark);
  redirectBookmark();
}
const toggle = site.querySelector(".mode");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const storageKey = "jiaxin-home-theme";
let preference = null;

try {
  preference = localStorage.getItem(storageKey);
} catch {
  // The theme still works when browser storage is unavailable.
}

function applyTheme() {
  const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
  site.toggleAttribute("data-dark", dark);
  toggle.setAttribute("aria-pressed", String(dark));
}

toggle.addEventListener("click", () => {
  preference = site.hasAttribute("data-dark") ? "light" : "dark";
  applyTheme();
  try {
    localStorage.setItem(storageKey, preference);
  } catch {
    // Keep the selection for the current visit.
  }
});

systemTheme.addEventListener("change", applyTheme);
applyTheme();
