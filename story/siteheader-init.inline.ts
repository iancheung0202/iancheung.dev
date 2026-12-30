// Runs before first paint: theme, nerd mode and music are shared with the rest of iancheung.dev
// (localStorage) and with cloud.iancheung.dev (the ic_prefs cookie).
const KEYS = ["theme", "nerd", "music"]
try {
  const c = document.cookie.match(/(?:^|; )ic_prefs=([^;]*)/)
  if (c)
    decodeURIComponent(c[1])
      .split("&")
      .forEach((kv) => {
        const i = kv.indexOf("=")
        if (i > 0 && KEYS.indexOf(kv.slice(0, i)) >= 0)
          localStorage.setItem(kv.slice(0, i), kv.slice(i + 1))
      })
} catch (e) {}
const theme =
  localStorage.getItem("theme") ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
document.documentElement.setAttribute("saved-theme", theme)
const nerd = localStorage.getItem("nerd")
if (nerd) document.documentElement.setAttribute("data-nerd", nerd)

// the header photo follows the visitor from the rest of the site; a real reload draws a new one (sitefooter.inline)
try {
  const entry = performance.getEntriesByType("navigation")[0]
  const reload = entry && entry.type === "reload"
  const cookie = document.cookie.match(/(?:^|; )ic_photo=([^;]*)/)
  const kept = reload
    ? null
    : sessionStorage.getItem("bg-photo") || (cookie && decodeURIComponent(cookie[1]))
  if (kept) {
    document.documentElement.setAttribute("data-photo", kept)
    const css = document.createElement("style")
    css.textContent =
      'html[data-photo] .ic-photo{background-image:url("/img/bg/' +
      encodeURIComponent(kept) +
      '");opacity:1;transition:none}'
    document.head.append(css)
  }
} catch (e) {}
