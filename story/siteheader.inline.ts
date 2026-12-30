// @ts-nocheck
// Behaviour of the site header: fold-out menu, nav tones, dark mode, nerd mode, music and confetti.
// Same behaviour as static/js/extensions.js on the main site.
const root = document.documentElement
const btnCode = document.getElementById("ic-code")
const btnPlay = document.getElementById("ic-play")
const btnTheme = document.getElementById("ic-theme")
const nav = document.querySelector(".ic-nav")
const burger = document.querySelector(".ic-burger")

function savePrefs() {
  try {
    const out = []
    ;["theme", "nerd", "music"].forEach((k) => {
      const v = localStorage.getItem(k)
      if (v) out.push(k + "=" + v)
    })
    document.cookie =
      "ic_prefs=" + encodeURIComponent(out.join("&")) +
      "; domain=.iancheung.dev; path=/; max-age=31536000; SameSite=Lax; Secure"
  } catch (e) {}
}
function setPref(k, v) {
  try { localStorage.setItem(k, v) } catch (e) {}
  savePrefs()
}

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("ic-open")
  burger.setAttribute("aria-expanded", open ? "true" : "false")
})
// widened past the menu's breakpoint with the menu open: close it, the links are back in the bar
window.matchMedia("(min-width: 992px)").addEventListener("change", (e) => {
  if (!e.matches) return
  nav.classList.remove("ic-open")
  burger.setAttribute("aria-expanded", "false")
})
// Quartz leaves the page list open over the note when a wide window is narrowed, and folded
// when a narrow one is widened: fold it going narrow, open it going wide.
window.matchMedia("(max-width: 800px)").addEventListener("change", (e) => {
  document.querySelectorAll(".explorer").forEach((ex) => {
    ex.classList.toggle("collapsed", e.matches)
    ex.setAttribute("aria-expanded", e.matches ? "false" : "true")
  })
  document.documentElement.classList.remove("mobile-no-scroll")
})

// sound: the site's synth, loaded on first use
let synth = null
let toneLoading = null
function loadTone() {
  if (!toneLoading)
    toneLoading = new Promise((resolve) => {
      const s = document.createElement("script")
      s.src = "/vendor/tone/tone.js"
      s.onload = () => {
        try {
          window.Tone.start()
          synth = new window.Tone.PolySynth(window.Tone.Synth).toDestination()
          synth.volume.value = -12
        } catch (e) {}
        resolve()
      }
      s.onerror = () => resolve()
      document.head.appendChild(s)
    })
  return toneLoading
}
const unlock = () => {
  loadTone()
  ;["click", "keydown", "touchstart"].forEach((e) => document.removeEventListener(e, unlock))
}
;["click", "keydown", "touchstart"].forEach((e) => document.addEventListener(e, unlock))
const isDark = () => root.getAttribute("saved-theme") === "dark"
nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("mouseenter", () => {
    if (!synth) return
    try { synth.triggerAttackRelease(isDark() ? a.dataset.dark : a.dataset.light, "16n") } catch (e) {}
  })
})

// dark mode
function applyTheme(dark, chord) {
  root.setAttribute("saved-theme", dark ? "dark" : "light")
  btnTheme.setAttribute("data-tip", dark ? "Enable Light Mode" : "Enable Dark Mode")
  document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: dark ? "dark" : "light" } }))
  if (chord)
    loadTone().then(() => {
      if (!synth) return
      try {
        const now = window.Tone.now()
        ;(dark ? ["Bb2", "F3", "Bb3"] : ["C3", "G3", "C4"]).forEach((n, i) =>
          synth.triggerAttackRelease(n, "8n", now + i * 0.2),
        )
      } catch (e) {}
    })
}
applyTheme(isDark(), false)
btnTheme.addEventListener("click", () => {
  const dark = !isDark()
  applyTheme(dark, true)
  setPref("theme", dark ? "dark" : "light")
})

// nerd mode
btnCode.classList.toggle("ic-active", root.getAttribute("data-nerd") === "on")
btnCode.addEventListener("click", () => {
  const on = root.getAttribute("data-nerd") !== "on"
  root.setAttribute("data-nerd", on ? "on" : "off")
  btnCode.classList.toggle("ic-active", on)
  setPref("nerd", on ? "on" : "off")
})

// music and confetti (the confetti is the site's own, copied as is)
const isChristmas = new Date().getMonth() === 11
const audio = new Audio(
  isChristmas ? "/audio/Jingle Bells.mp3" : "/audio/The Circadian Rhythm - Ian Cheung.m4a",
)
audio.preload = "none"
let isOut
function musicOn() {
  btnPlay.classList.add("ic-active")
  loadConfetti()
}
btnPlay.addEventListener("click", () => {
  if (btnPlay.classList.contains("ic-active")) {
    audio.pause()
    btnPlay.classList.remove("ic-active")
    setPref("music", "off")
    const c = document.getElementById("confetti")
    if (c) c.remove()
  } else {
    audio.play()
    setPref("music", "on")
    musicOn()
  }
})
if (localStorage.getItem("music") === "on") audio.play().then(musicOn).catch(() => {})

    function loadConfetti() {
        var random = Math.random
        , cos = Math.cos
        , sin = Math.sin
        , PI = Math.PI
        , PI2 = PI * 2
        , timer = undefined
        , frame = undefined
        , confetti = [];

        var particles = 10
        , spread = 40
        , sizeMin = 3
        , sizeMax = 12 - sizeMin
        , eccentricity = 10
        , deviation = 100
        , dxThetaMin = -.1
        , dxThetaMax = -dxThetaMin - dxThetaMin
        , dyMin = .13
        , dyMax = .18
        , dThetaMin = .4
        , dThetaMax = .7 - dThetaMin;

        var colorThemes = [
        function() {
            return color(200 * random()|0, 200 * random()|0, 200 * random()|0);
        }, function() {
            var black = 200 * random()|0; return color(200, black, black);
        }, function() {
            var black = 200 * random()|0; return color(black, 200, black);
        }, function() {
            var black = 200 * random()|0; return color(black, black, 200);
        }, function() {
            return color(200, 100, 200 * random()|0);
        }, function() {
            return color(200 * random()|0, 200, 200);
        }, function() {
            var black = 256 * random()|0; return color(black, black, black);
        }, function() {
            return colorThemes[random() < .5 ? 1 : 2]();
        }, function() {
            return colorThemes[random() < .5 ? 3 : 5]();
        }, function() {
            return colorThemes[random() < .5 ? 2 : 4]();
        }
        ];
        function color(r, g, b) {return 'rgb(' + r + ',' + g + ',' + b + ')';}

        function interpolation(a, b, t) {return (1-cos(PI*t))/2 * (b-a) + a;}

        var radius = 1/eccentricity, radius2 = radius+radius;
        function createPoisson() {
        var domain = [radius, 1-radius], measure = 1-radius2, spline = [0, 1];
        while (measure) {
            var dart = measure * random(), i, l, interval, a, b, c, d;

            for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
            a = domain[i], b = domain[i+1], interval = b-a;
            if (dart < measure+interval) {
                spline.push(dart += a-measure);
                break;
            }
            measure += interval;
            }
            c = dart-radius, d = dart+radius;

            for (i = domain.length-1; i > 0; i -= 2) {
            l = i-1, a = domain[l], b = domain[i];
            if (a >= c && a < d)
                if (b > d) domain[l] = d;
                else domain.splice(l, 2);
            else if (a < c && b > c)
                if (b <= d) domain[i] = c;
                else domain.splice(i, 0, c, d);
            }

            for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
            measure += domain[i+1]-domain[i];
        }

        return spline.sort();
        }

        var container = document.createElement('div');
        container.id = "confetti";
        container.style.position = 'fixed';
        container.style.top      = '0';
        container.style.left     = '0';
        container.style.width    = '100%';
        container.style.height   = '0';
        container.style.overflow = 'visible';
        container.style.zIndex   = '9999';

        function Confetto(theme) {
            this.frame = 0;
            this.outer = document.createElement('div');
            this.inner = document.createElement('div');
            this.outer.appendChild(this.inner);

            var outerStyle = this.outer.style, innerStyle = this.inner.style;
            outerStyle.position = 'absolute';
            outerStyle.width  = (sizeMin + sizeMax * random()) + 'px';
            outerStyle.height = (sizeMin + sizeMax * random()) + 'px';
            innerStyle.width  = '100%';
            innerStyle.height = '100%';
            if (isChristmas) {
                innerStyle.backgroundImage = "url('https://avatars.githubusercontent.com/u/6453780?s=280&v=4')";
                innerStyle.backgroundSize = "contain";
                innerStyle.backgroundRepeat = "no-repeat";
                innerStyle.backgroundColor = "transparent";
            } else {
                innerStyle.backgroundColor = theme();
            }

            outerStyle.perspective = '50px';
            outerStyle.transform = 'rotate(' + (360 * random()) + 'deg)';
            this.axis = 'rotate3D(' +
                cos(360 * random()) + ',' +
                cos(360 * random()) + ',0,';
            this.theta = 360 * random();
            this.dTheta = dThetaMin + dThetaMax * random();
            innerStyle.transform = this.axis + this.theta + 'deg)';

            this.x = window.innerWidth * random();
            this.y = -deviation;
            this.dx = sin(dxThetaMin + dxThetaMax * random());
            this.dy = dyMin + dyMax * random();
            outerStyle.left = this.x + 'px';
            outerStyle.top  = this.y + 'px';

            this.splineX = createPoisson();
            this.splineY = [];
            for (var i = 1, l = this.splineX.length-1; i < l; ++i)
                this.splineY[i] = deviation * random();
            this.splineY[0] = this.splineY[l] = deviation * random();

            this.update = function(height, delta) {
                this.frame += delta;
                this.x += this.dx * delta;
                this.y += this.dy * delta;
                this.theta += this.dTheta * delta;

                var phi = this.frame % 7777 / 7777, i = 0, j = 1;
                while (phi >= this.splineX[j]) i = j++;
                var rho = interpolation(
                this.splineY[i],
                this.splineY[j],
                (phi-this.splineX[i]) / (this.splineX[j]-this.splineX[i])
                );
                phi *= PI2;

                outerStyle.left = this.x + rho * cos(phi) + 'px';
                outerStyle.top  = this.y + rho * sin(phi) + 'px';
                innerStyle.transform = this.axis + this.theta + 'deg)';
                return this.y > height+deviation;
            };
        }

        function poof() {
            if (!frame) {
                document.body.appendChild(container);
                var theme = colorThemes[0]
                , count = 0;

                (function addConfetto() {
                var confetto = new Confetto(theme);
                confetti.push(confetto);
                container.appendChild(confetto.outer);
                timer = setTimeout(addConfetto, spread * random());
                })(0);

                var prev = undefined;
                requestAnimationFrame(function loop(timestamp) {
                var delta = prev ? timestamp - prev : 0;
                prev = timestamp;
                var height = window.innerHeight;

                for (var i = confetti.length-1; i >= 0; --i) {
                    if (confetti[i].update(height, delta)) {
                    container.removeChild(confetti[i].outer);
                    confetti.splice(i, 1);
                    }
                }

                if (timer || confetti.length)
                    return frame = requestAnimationFrame(loop);

                document.body.removeChild(container);
                frame = undefined;
                });
            }
        }
        if (isOut == true) {return 0;} else {poof();}
    };
