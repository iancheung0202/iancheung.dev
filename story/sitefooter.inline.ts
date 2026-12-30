// @ts-nocheck
let build
document.addEventListener("nav", async () => {
  const foot = document.querySelector("footer.ic-foot")
  if (!foot || foot.dataset.done) return
  try {
    build = build || (await (await fetch("/api/build")).json())
  } catch (e) {
    return
  }
  foot.dataset.done = "1"
  ;(function (b, SITE) {
    var abs = function (h) {
      return h.charAt(0) === "/" ? SITE + h : h
    }
    var a = function (name, href) {
      return (
        '<a href="' +
        abs(href) +
        '"' +
        (/^http/.test(href) ? ' target="_blank" rel="noopener"' : "") +
        ">" +
        name +
        "</a>"
      )
    }
    foot.innerHTML =
      '<nav aria-label="More">' +
      b.footer
        .map(function (it) {
          if (!it.links) return a(it.name, it.href)
          return (
            '<button type="button" class="ic-foot-group" data-name="' +
            it.name +
            '" aria-expanded="false">' +
            it.name +
            "</button>" +
            '<span class="ic-foot-open" hidden>' +
            it.links
              .map(function (l) {
                return " / " + a(l[0], l[1])
              })
              .join("") +
            "</span>"
          )
        })
        .join(" / ") +
      '</nav><span class="ic-foot-sep" aria-hidden="true"> / </span><a class="ic-foot-version" href="' +
      b.repo +
      '" target="_blank" rel="noopener" aria-label="Source code">v' +
      b.version +
      (b.commit ? "@" + b.commit : "") +
      (b.date ? " (" + b.date + ")" : "") +
      "</a>"
    // a group opens its links in place and turns into "x"; one group open at a time
    var groups = foot.querySelectorAll(".ic-foot-group")
    var set = function (g, open) {
      g.nextElementSibling.hidden = !open
      g.textContent = open ? "x" : g.dataset.name
      g.setAttribute("aria-expanded", open)
      g.setAttribute("aria-label", open ? "Close " + g.dataset.name : g.dataset.name)
    }
    groups.forEach(function (g) {
      g.addEventListener("click", function () {
        var open = g.nextElementSibling.hidden
        groups.forEach(function (o) {
          set(o, false)
        })
        set(g, open)
      })
    })
  })(build, "")
  showPhoto()
})

// the header photo; picked once, then kept from page to page
let photo = document.documentElement.getAttribute("data-photo")
function showPhoto() {
  const el = document.querySelector(".ic-photo")
  if (!photo) return
  if (el) {
    el.style.backgroundImage = "url('/img/bg/" + encodeURIComponent(photo) + "')"
    el.classList.add("is-visible")
  }
}
document.addEventListener("nav", async () => {
  if (photo) return showPhoto()
  try {
    const list = await (await fetch("/img/bg/manifest.json")).json()
    const pick = list[Math.floor(Math.random() * list.length)]
    const img = new Image()
    img.onload = () => {
      photo = pick
      try {
        sessionStorage.setItem("bg-photo", pick)
        document.cookie =
          "ic_photo=" +
          encodeURIComponent(pick) +
          "; domain=.iancheung.dev; path=/; SameSite=Lax; Secure"
      } catch (e) {}
      showPhoto()
    }
    img.src = "/img/bg/" + encodeURIComponent(pick)
  } catch (e) {}
})
