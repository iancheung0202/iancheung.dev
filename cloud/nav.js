// Public share pages on cloud.iancheung.dev/s/...
// Adds the site's header, toggles and footer. On the class share it also
// lists only what is tagged Public. Nextcloud's JSLoader app loads this file.
(function () {
  if (document.body.id !== 'body-public') return;

  var SITE = 'https://iancheung.dev';
  var ASSETS = '/themes/ic/';
  var m = location.pathname.match(/\/s\/([^/]+)/);
  var token = m && m[1];
  var isClass = token === 'class';
  var root = document.documentElement,
    body = document.body;
  if (isClass) body.classList.add('ic-class');

  // Tab title, as "Ian Cheung - Page". Nextcloud rewrites it on every folder change.
  if (isClass) {
    var titleEl = document.querySelector('title');
    var fixTitle = function () {
      if (document.title.indexOf('Ian Cheung - ') === 0) return;
      var rest = document.title
        .replace(/\s+-\s+Ian's Cloud.*$/, '')
        .replace(/\s+-\s+Files$/, '')
        .replace(/\s+-\s+Public share$/, '');
      if (/^(Public share|Files|class)?$/i.test(rest)) rest = '';
      document.title = 'Ian Cheung - ' + (rest || 'Class');
    };
    fixTitle();
    if (titleEl)
      new MutationObserver(fixTitle).observe(titleEl, {
        childList: true,
        characterData: true,
        subtree: true,
      });
  }

  // Preferences, shared with iancheung.dev through one cookie
  function readPrefs() {
    var c = document.cookie.match(/(?:^|; )ic_prefs=([^;]*)/);
    var p = {};
    if (c)
      decodeURIComponent(c[1])
        .split('&')
        .forEach(function (kv) {
          var i = kv.indexOf('=');
          if (i > 0) p[kv.slice(0, i)] = kv.slice(i + 1);
        });
    return p;
  }
  var prefs = readPrefs();
  function savePref(k, v) {
    prefs = readPrefs();
    prefs[k] = v;
    var s = Object.keys(prefs)
      .map(function (x) {
        return x + '=' + prefs[x];
      })
      .join('&');
    document.cookie =
      'ic_prefs=' +
      encodeURIComponent(s) +
      '; domain=.iancheung.dev; path=/; max-age=31536000; SameSite=Lax; Secure';
  }

  // Header
  var ICON = {
    code: 'M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z',
    music:
      'M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z',
    sun: 'M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z',
    moon: 'M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z',
    list: 'M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z',
    x: 'M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
  };
  function icon(name, cls) {
    return (
      '<svg class="ic-icon ' +
      (cls || '') +
      '" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor" width="1em" height="1em"><path d="' +
      ICON[name] +
      '"/></svg>'
    );
  }
  var STORY_NAV = true; // false leaves the story link out of the header
  // name, address, opens in a new tab
  var LINKS = [
    ['home', SITE + '/'],
    ['story', SITE + '/story/'],
    ['wall', SITE + '/wall/'],
    ['class', '/s/class'],
    ['resume', SITE + '/resume.pdf', true],
  ];
  var SCALE = {
    light: ['C4', 'D4', 'E4', 'F#4', 'G#4', 'A#4'],
    dark: ['Bb3', 'C4', 'D4', 'E4', 'F#4', 'G#4'],
  };
  if (!STORY_NAV)
    LINKS = LINKS.filter(function (l) {
      return l[0] !== 'story';
    });

  // Footer line, the same as templates/partials/footer.html
  // Nextcloud's content policy blocks requests to iancheung.dev, so deploy.sh
  // writes the site's /api/build answer into BUILD.
  var BUILD = null;
  if (BUILD && !document.querySelector('.ic-foot'))
    (function (b) {
      var foot = document.createElement('div'); // not <footer>: Nextcloud styles that tag
      foot.setAttribute('role', 'contentinfo');
      foot.className = 'ic-foot';
      var abs = function (h) {
        return h.charAt(0) === '/' ? SITE + h : h;
      };
      var a = function (name, href) {
        return (
          '<a href="' +
          abs(href) +
          '"' +
          (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') +
          '>' +
          name +
          '</a>'
        );
      };
      foot.innerHTML =
        '<nav aria-label="More">' +
        b.footer
          .map(function (it) {
            if (!it.links) return a(it.name, it.href);
            return (
              '<button type="button" class="ic-foot-group" data-name="' +
              it.name +
              '" aria-expanded="false">' +
              it.name +
              '</button>' +
              '<span class="ic-foot-open" hidden>' +
              it.links
                .map(function (l) {
                  return ' / ' + a(l[0], l[1]);
                })
                .join('') +
              '</span>'
            );
          })
          .join(' / ') +
        '</nav><span class="ic-foot-sep" aria-hidden="true"> / </span><a class="ic-foot-version" href="' +
        b.repo +
        '" target="_blank" rel="noopener" aria-label="Source code">v' +
        b.version +
        (b.commit ? '@' + b.commit : '') +
        (b.date ? ' (' + b.date + ')' : '') +
        '</a>';
      // A group opens its links in place and turns into "x". One group is open at a time.
      var groups = foot.querySelectorAll('.ic-foot-group');
      var set = function (g, open) {
        g.nextElementSibling.hidden = !open;
        g.textContent = open ? 'x' : g.dataset.name;
        g.setAttribute('aria-expanded', open);
        g.setAttribute('aria-label', open ? 'Close ' + g.dataset.name : g.dataset.name);
      };
      groups.forEach(function (g) {
        g.addEventListener('click', function () {
          var open = g.nextElementSibling.hidden;
          groups.forEach(function (o) {
            set(o, false);
          });
          set(g, open);
        });
      });
      body.appendChild(foot);
      body.classList.add('ic-has-foot');
      // The file list ends where the footer starts, however many lines the footer takes.
      var fit = function () {
        body.style.setProperty('--ic-foot-h', foot.offsetHeight + 'px');
      };
      fit();
      if (window.ResizeObserver) new ResizeObserver(fit).observe(foot);
    })(BUILD);

  var header = document.getElementById('header');
  var btnCode, btnPlay, btnTheme, nav;
  if (header && !header.querySelector('.ic-bar')) {
    var bar = document.createElement('div');
    bar.className = 'ic-bar';
    bar.innerHTML =
      '<div class="ic-name"><a class="ic-brand" href="' +
      SITE +
      '/">Ian Cheung</a><span class="ic-tools">' +
      '<button type="button" id="ic-code" data-tip="Toggle Nerd Mode" aria-label="Toggle Nerd Mode">' +
      icon('code') +
      '</button>' +
      '<button type="button" id="ic-play" data-tip="Toggle Music &amp; Confetti" aria-label="Toggle Music and Confetti">' +
      icon('music') +
      '</button>' +
      '<button type="button" id="ic-theme" data-tip="Enable Dark Mode" aria-label="Toggle dark mode">' +
      icon('sun', 'ic-when-light') +
      icon('moon', 'ic-when-dark') +
      '</button>' +
      '</span></div>' +
      '<nav class="ic-nav"><ul>' +
      LINKS.map(function (l, i) {
        return (
          (i ? '<li class="ic-div" aria-hidden="true">/</li>' : '') +
          '<li><a href="' +
          l[1] +
          '" data-i="' +
          i +
          '"' +
          (l[2] ? ' target="_blank" rel="noopener"' : '') +
          (l[0] === 'class' && isClass ? ' class="active"' : '') +
          '>' +
          l[0] +
          '</a></li>'
        );
      }).join('') +
      '</ul><button type="button" class="ic-burger" aria-label="Menu" aria-expanded="false">' +
      icon('list', 'ic-when-closed') +
      icon('x', 'ic-when-open') +
      '</button></nav>';
    header.appendChild(bar);
    header.classList.add('ic-ready');
    // Header photo, the one iancheung.dev is showing. deploy.sh copies the photos to ASSETS + 'bg/'.
    (function () {
      var el = document.createElement('div');
      el.className = 'ic-photo';
      header.insertBefore(el, bar);
      var show = function (file, instant) {
        el.style.backgroundImage = "url('" + ASSETS + 'bg/' + encodeURIComponent(file) + "')";
        if (instant) el.classList.add('is-instant');
        el.classList.add('is-visible');
      };
      var entry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      var c = document.cookie.match(/(?:^|; )ic_photo=([^;]*)/);
      if (c && !(entry && entry.type === 'reload')) return show(decodeURIComponent(c[1]), true);
      // Nextcloud does not serve .json from its themes folder, so deploy.sh writes the list into PHOTOS.
      var PHOTOS = null;
      Promise.resolve(PHOTOS)
        .then(function (list) {
          if (!Array.isArray(list) || !list.length) return;
          var file = list[Math.floor(Math.random() * list.length)];
          var img = new Image();
          img.onload = function () {
            document.cookie =
              'ic_photo=' +
              encodeURIComponent(file) +
              '; domain=.iancheung.dev; path=/; SameSite=Lax; Secure';
            show(file);
          };
          img.src = ASSETS + 'bg/' + encodeURIComponent(file);
        })
        .catch(function () {});
    })();
    btnCode = bar.querySelector('#ic-code');
    btnPlay = bar.querySelector('#ic-play');
    btnTheme = bar.querySelector('#ic-theme');
    nav = bar.querySelector('.ic-nav');
    var burger = bar.querySelector('.ic-burger');
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('ic-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', function (e) {
      if (!e.matches) return;
      nav.classList.remove('ic-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  }
  if (!btnTheme) return;

  // Sound: the site's synth, loaded on first use
  var synth = null,
    toneLoading = null;
  function loadTone() {
    if (!toneLoading)
      toneLoading = new Promise(function (resolve) {
        var s = document.createElement('script');
        s.src = ASSETS + 'tone.js';
        s.onload = function () {
          try {
            window.Tone.start();
            synth = new window.Tone.PolySynth(window.Tone.Synth).toDestination();
            synth.volume.value = -12;
          } catch (e) {}
          resolve();
        };
        s.onerror = function () {
          resolve();
        };
        document.head.appendChild(s);
      });
    return toneLoading;
  }
  function unlock() {
    loadTone();
    ['click', 'keydown', 'touchstart'].forEach(function (e) {
      document.removeEventListener(e, unlock);
    });
  }
  ['click', 'keydown', 'touchstart'].forEach(function (e) {
    document.addEventListener(e, unlock);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('mouseenter', function () {
      if (!synth) return;
      try {
        synth.triggerAttackRelease(
          SCALE[isDark() ? 'dark' : 'light'][+a.dataset.i % SCALE.light.length],
          '16n',
        );
      } catch (e) {}
    });
  });

  // Dark mode: switches between Nextcloud's own light and dark themes
  function isDark() {
    return body.hasAttribute('data-theme-dark');
  }
  function applyTheme(dark, chord) {
    body.removeAttribute('data-theme-default');
    body.toggleAttribute('data-theme-dark', dark);
    body.toggleAttribute('data-theme-light', !dark);
    body.setAttribute('data-themes', dark ? 'dark' : 'light');
    btnTheme.setAttribute('data-tip', dark ? 'Enable Light Mode' : 'Enable Dark Mode');
    if (chord)
      loadTone().then(function () {
        if (!synth) return;
        try {
          var now = window.Tone.now();
          (dark ? ['Bb2', 'F3', 'Bb3'] : ['C3', 'G3', 'C4']).forEach(function (n, i) {
            synth.triggerAttackRelease(n, '8n', now + i * 0.2);
          });
        } catch (e) {}
      });
  }
  applyTheme(
    prefs.theme ? prefs.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches,
    false,
  );
  btnTheme.addEventListener('click', function () {
    var dark = !isDark();
    applyTheme(dark, true);
    savePref('theme', dark ? 'dark' : 'light');
  });

  // Nerd mode
  function applyNerd(on) {
    root.setAttribute('data-nerd', on ? 'on' : 'off');
    btnCode.classList.toggle('ic-active', on);
  }
  applyNerd(prefs.nerd === 'on');
  btnCode.addEventListener('click', function () {
    var on = root.getAttribute('data-nerd') !== 'on';
    applyNerd(on);
    savePref('nerd', on ? 'on' : 'off');
  });

  // Music and confetti (the confetti is the same code as static/js/extensions.js)
  var isChristmas = new Date().getMonth() === 11;
  var audio = new Audio(ASSETS + (isChristmas ? 'jingle.mp3' : 'circadian.mp4'));
  audio.preload = 'none';
  function musicOn() {
    btnPlay.classList.add('ic-active');
    loadConfetti();
  }
  btnPlay.addEventListener('click', function () {
    if (btnPlay.classList.contains('ic-active')) {
      audio.pause();
      btnPlay.classList.remove('ic-active');
      savePref('music', 'off');
      var c = document.getElementById('confetti');
      if (c) c.remove();
    } else {
      audio.play();
      savePref('music', 'on');
      musicOn();
    }
  });
  if (prefs.music === 'on')
    audio
      .play()
      .then(musicOn)
      .catch(function () {});

  function loadConfetti() {
    var random = Math.random,
      cos = Math.cos,
      sin = Math.sin,
      PI = Math.PI,
      PI2 = PI * 2,
      timer = undefined,
      frame = undefined,
      confetti = [];

    var particles = 10,
      spread = 40,
      sizeMin = 3,
      sizeMax = 12 - sizeMin,
      eccentricity = 10,
      deviation = 100,
      dxThetaMin = -0.1,
      dxThetaMax = -dxThetaMin - dxThetaMin,
      dyMin = 0.13,
      dyMax = 0.18,
      dThetaMin = 0.4,
      dThetaMax = 0.7 - dThetaMin;

    var colorThemes = [
      function () {
        return color((200 * random()) | 0, (200 * random()) | 0, (200 * random()) | 0);
      },
      function () {
        var black = (200 * random()) | 0;
        return color(200, black, black);
      },
      function () {
        var black = (200 * random()) | 0;
        return color(black, 200, black);
      },
      function () {
        var black = (200 * random()) | 0;
        return color(black, black, 200);
      },
      function () {
        return color(200, 100, (200 * random()) | 0);
      },
      function () {
        return color((200 * random()) | 0, 200, 200);
      },
      function () {
        var black = (256 * random()) | 0;
        return color(black, black, black);
      },
      function () {
        return colorThemes[random() < 0.5 ? 1 : 2]();
      },
      function () {
        return colorThemes[random() < 0.5 ? 3 : 5]();
      },
      function () {
        return colorThemes[random() < 0.5 ? 2 : 4]();
      },
    ];
    function color(r, g, b) {
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function interpolation(a, b, t) {
      return ((1 - cos(PI * t)) / 2) * (b - a) + a;
    }

    var radius = 1 / eccentricity,
      radius2 = radius + radius;
    function createPoisson() {
      var domain = [radius, 1 - radius],
        measure = 1 - radius2,
        spline = [0, 1];
      while (measure) {
        var dart = measure * random(),
          i,
          l,
          interval,
          a,
          b,
          c,
          d;

        for (i = 0, l = domain.length, measure = 0; i < l; i += 2) {
          ((a = domain[i]), (b = domain[i + 1]), (interval = b - a));
          if (dart < measure + interval) {
            spline.push((dart += a - measure));
            break;
          }
          measure += interval;
        }
        ((c = dart - radius), (d = dart + radius));

        for (i = domain.length - 1; i > 0; i -= 2) {
          ((l = i - 1), (a = domain[l]), (b = domain[i]));
          if (a >= c && a < d)
            if (b > d) domain[l] = d;
            else domain.splice(l, 2);
          else if (a < c && b > c)
            if (b <= d) domain[i] = c;
            else domain.splice(i, 0, c, d);
        }

        for (i = 0, l = domain.length, measure = 0; i < l; i += 2)
          measure += domain[i + 1] - domain[i];
      }

      return spline.sort();
    }

    var container = document.createElement('div');
    container.id = 'confetti';
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '0';
    container.style.overflow = 'visible';
    container.style.zIndex = '9999';

    function Confetto(theme) {
      this.frame = 0;
      this.outer = document.createElement('div');
      this.inner = document.createElement('div');
      this.outer.appendChild(this.inner);

      var outerStyle = this.outer.style,
        innerStyle = this.inner.style;
      outerStyle.position = 'absolute';
      outerStyle.width = sizeMin + sizeMax * random() + 'px';
      outerStyle.height = sizeMin + sizeMax * random() + 'px';
      innerStyle.width = '100%';
      innerStyle.height = '100%';
      if (isChristmas) {
        innerStyle.backgroundImage =
          "url('https://avatars.githubusercontent.com/u/6453780?s=280&v=4')";
        innerStyle.backgroundSize = 'contain';
        innerStyle.backgroundRepeat = 'no-repeat';
        innerStyle.backgroundColor = 'transparent';
      } else {
        innerStyle.backgroundColor = theme();
      }

      outerStyle.perspective = '50px';
      outerStyle.transform = 'rotate(' + 360 * random() + 'deg)';
      this.axis = 'rotate3D(' + cos(360 * random()) + ',' + cos(360 * random()) + ',0,';
      this.theta = 360 * random();
      this.dTheta = dThetaMin + dThetaMax * random();
      innerStyle.transform = this.axis + this.theta + 'deg)';

      this.x = window.innerWidth * random();
      this.y = -deviation;
      this.dx = sin(dxThetaMin + dxThetaMax * random());
      this.dy = dyMin + dyMax * random();
      outerStyle.left = this.x + 'px';
      outerStyle.top = this.y + 'px';

      this.splineX = createPoisson();
      this.splineY = [];
      for (var i = 1, l = this.splineX.length - 1; i < l; ++i)
        this.splineY[i] = deviation * random();
      this.splineY[0] = this.splineY[l] = deviation * random();

      this.update = function (height, delta) {
        this.frame += delta;
        this.x += this.dx * delta;
        this.y += this.dy * delta;
        this.theta += this.dTheta * delta;

        var phi = (this.frame % 7777) / 7777,
          i = 0,
          j = 1;
        while (phi >= this.splineX[j]) i = j++;
        var rho = interpolation(
          this.splineY[i],
          this.splineY[j],
          (phi - this.splineX[i]) / (this.splineX[j] - this.splineX[i]),
        );
        phi *= PI2;

        outerStyle.left = this.x + rho * cos(phi) + 'px';
        outerStyle.top = this.y + rho * sin(phi) + 'px';
        innerStyle.transform = this.axis + this.theta + 'deg)';
        return this.y > height + deviation;
      };
    }

    function poof() {
      if (!frame) {
        document.body.appendChild(container);
        var theme = colorThemes[0],
          count = 0;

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

          for (var i = confetti.length - 1; i >= 0; --i) {
            if (confetti[i].update(height, delta)) {
              container.removeChild(confetti[i].outer);
              confetti.splice(i, 1);
            }
          }

          if (timer || confetti.length) return (frame = requestAnimationFrame(loop));

          document.body.removeChild(container);
          frame = undefined;
        });
      }
    }
    poof();
  }

  // Class share: list only what is tagged Public
  // Nextcloud lists every name in a shared folder and only refuses to open the private ones.
  // The listing is filtered here in the browser, which keeps it tidy but protects nothing:
  // the access rule on the server keeps private files private.
  // Shown: anything tagged Public or inside a tagged folder, and folders holding something public.
  if (!isClass) {
    body.classList.add('ic-live');
    return;
  }

  var BASE = '/public.php/dav/files/' + token;
  var PROPS =
    '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:nc="http://nextcloud.org/ns"><d:prop><d:resourcetype/><nc:system-tags/></d:prop></d:propfind>';
  var TTL = 5 * 60 * 1000;
  var realFetch = window.fetch.bind(window);
  var tagged = {}; // folder path -> is it tagged Public (this page load)
  var holds = {}; // folder path -> [has something public inside, checked at]
  var scanning = {};
  try {
    holds = JSON.parse(localStorage.getItem('ic-holds2') || '{}');
  } catch (e) {}

  function pathOf(href) {
    var p = href.replace(/^https?:\/\/[^/]+/, '');
    try {
      p = decodeURIComponent(p);
    } catch (e) {}
    return p.slice(BASE.length).replace(/\/+$/, '');
  }
  function enc(path) {
    return BASE + path.split('/').map(encodeURIComponent).join('/');
  }
  function entries(xml) {
    var out = [],
      rs = xml.getElementsByTagNameNS('DAV:', 'response');
    for (var i = 0; i < rs.length; i++) {
      var r = rs[i],
        href = r.getElementsByTagNameNS('DAV:', 'href')[0];
      if (!href) continue;
      var pub = false,
        tags = r.getElementsByTagNameNS('http://nextcloud.org/ns', 'system-tag');
      for (var j = 0; j < tags.length; j++)
        if ((tags[j].textContent || '').trim().toLowerCase() === 'public') pub = true;
      out.push({
        el: r,
        path: pathOf(href.textContent),
        dir: r.getElementsByTagNameNS('DAV:', 'collection').length > 0,
        pub: pub,
      });
    }
    return out;
  }
  function propfind(path, depth) {
    return realFetch(enc(path) + '/', {
      method: 'PROPFIND',
      headers: { Depth: depth, 'Content-Type': 'application/xml' },
      body: PROPS,
      credentials: 'same-origin',
    })
      .then(function (r) {
        return r.text();
      })
      .then(function (t) {
        return entries(new DOMParser().parseFromString(t, 'application/xml'));
      });
  }
  function underTagged(path) {
    // True when this folder, or one above it, is tagged Public.
    var parts = path.split('/').filter(Boolean),
      chain = [''];
    parts.forEach(function (p, i) {
      chain.push('/' + parts.slice(0, i + 1).join('/'));
    });
    return Promise.all(
      chain.map(function (p) {
        if (p in tagged) return tagged[p];
        return propfind(p, '0').then(
          function (es) {
            return (tagged[p] = !!(es[0] && es[0].pub));
          },
          function () {
            return false;
          },
        );
      }),
    ).then(function (a) {
      return a.some(Boolean);
    });
  }
  var refreshTimer = null;
  function refresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(function () {
      try {
        window._nc_event_bus.emit('files:config:updated', { key: 'ic_refresh', value: Date.now() });
      } catch (e) {}
    }, 150);
  }
  var queue = [],
    running = 0;
  function pump() {
    while (running < 2 && queue.length)
      (function (path) {
        running++;
        propfind(path, 'infinity')
          .then(function (es) {
            var now = Date.now(),
              h0 = held(path),
              before = h0 && h0[0],
              yes = {};
            es.forEach(function (e) {
              if (e.dir) tagged[e.path] = e.pub;
              if (!e.pub) return;
              for (
                var p = e.dir ? e.path : e.path.slice(0, e.path.lastIndexOf('/'));
                p.length >= path.length;
                p = p.slice(0, p.lastIndexOf('/'))
              )
                yes[p] = true;
            });
            Object.keys(holds).forEach(function (k) {
              if (k === path || k.indexOf(path + '/') === 0) delete holds[k];
            });
            holds[path] = [!!yes[path], now];
            Object.keys(yes).forEach(function (k) {
              holds[k] = [true, now];
            });
            try {
              localStorage.setItem('ic-holds2', JSON.stringify(holds));
            } catch (e) {}
            if (!!yes[path] !== !!before) refresh();
          })
          .catch(function () {})
          .then(function () {
            delete scanning[path];
            running--;
            pump();
          });
      })(queue.shift());
  }
  function held(path) {
    // The answer for this folder, or for the nearest scanned folder above it.
    for (var p = path; p; p = p.slice(0, p.lastIndexOf('/'))) {
      if (holds[p]) return p === path ? holds[p] : [false, holds[p][1]];
    }
    return null;
  }
  function scan(path) {
    if (scanning[path]) return;
    scanning[path] = true;
    queue.push(path);
    pump();
  }

  function filter(resp, dir) {
    return resp
      .text()
      .then(function (text) {
        var xml = new DOMParser().parseFromString(text, 'application/xml');
        var es = entries(xml);
        if (xml.getElementsByTagName('parsererror').length || !es.length) return text;
        es.forEach(function (e) {
          if (e.dir) tagged[e.path] = e.pub;
        });
        return underTagged(dir).then(function (open) {
          if (open) return text;
          var pending = [];
          es.forEach(function (e) {
            if (e.path === dir || e.pub) return;
            var keep = false;
            if (e.dir) {
              var h = held(e.path);
              keep = !!(h && h[0]);
              if (!h || Date.now() - h[1] > TTL) pending.push(e);
            }
            if (!keep) e.el.parentNode.removeChild(e.el);
          });
          pending
            .sort(function (a, b) {
              return size(a.el) - size(b.el);
            })
            .forEach(function (e) {
              scan(e.path);
            });
          return new XMLSerializer().serializeToString(xml);
        });
      })
      .then(function (text) {
        setTimeout(function () {
          body.classList.add('ic-live');
        }, 50);
        return new Response(text, {
          status: resp.status,
          statusText: resp.statusText,
          headers: resp.headers,
        });
      });
  }
  function size(el) {
    var s = el.getElementsByTagNameNS('http://owncloud.org/ns', 'size')[0];
    return s ? +s.textContent || 0 : 0;
  }

  window.fetch = function (input, init) {
    var req = typeof Request !== 'undefined' && input instanceof Request ? input : null;
    var method = ((init && init.method) || (req && req.method) || 'GET').toUpperCase();
    var url = req ? req.url : String(input);
    var p = realFetch(input, init);
    if (method !== 'PROPFIND') return p;
    var path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
    if (path !== BASE && path.indexOf(BASE + '/') !== 0) return p;
    var depth;
    try {
      depth = new Headers((init && init.headers) || (req && req.headers) || {}).get('Depth');
    } catch (e) {}
    if (depth !== '1') return p;
    return p.then(function (resp) {
      if (resp.status !== 207) return resp;
      return filter(resp.clone(), pathOf(path)).catch(function () {
        return resp;
      });
    });
  };
  // The first listing was requested before this script ran, so the list loads again.
  refresh();
  setTimeout(function () {
    body.classList.add('ic-live');
  }, 6000);
})();
