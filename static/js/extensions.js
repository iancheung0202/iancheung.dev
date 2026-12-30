(function () {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];
  const root = document.documentElement;

  // localStorage and sessionStorage throw when the browser blocks them.
  const save = (store, key, value) => {
    try {
      store.setItem(key, value);
    } catch (_) {}
  };

  // Header photo
  // theme_init.html has already applied a photo carried over from the last page.
  // Otherwise one is picked from manifest.json and faded in once it has loaded.
  (function () {
    const dir = '/img/bg/';
    const photo = $('.header-photo');
    const footer = $('.footer');
    const label = $('#photo-filename');
    const caption = (file) => {
      if (label) label.innerHTML = file.replace(/\.[^/.]+$/, '') + ' 📸';
    };

    const kept = root.getAttribute('data-photo');
    if (kept) {
      caption(kept);
      [photo, footer].forEach((el) => el && el.classList.add('is-instant', 'is-visible'));
      return;
    }

    fetch(dir + 'manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((list) => {
        if (!Array.isArray(list) || !list.length) return;
        const file = list[Math.floor(Math.random() * list.length)];
        const url = dir + encodeURIComponent(file);
        save(sessionStorage, 'bg-photo', file);
        // The class page is on another host and reads the choice from this cookie.
        document.cookie =
          `ic_photo=${encodeURIComponent(file)}; ` +
          'domain=.iancheung.dev; path=/; SameSite=Lax; Secure';

        const img = new Image();
        img.onload = () => {
          if (photo) photo.style.backgroundImage = `url('${url}')`;
          caption(file);
          requestAnimationFrame(() => {
            [photo, footer].forEach((el) => el && el.classList.add('is-visible'));
          });
        };
        img.src = url;
      });
  })();

  // Discord card on home: status, custom status, current activities
  const feed = $('#now-feed');
  const cdn = 'https://cdn.discordapp.com';
  let starts = [];

  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const pad = (n) => String(n).padStart(2, '0');

  function activityLabel(act) {
    const type = parseInt(act.type);
    if (type === 2 || act.name === 'Spotify') return 'Listening to Spotify';
    if (type === 1) return 'Live on Twitch';
    if (type === 3) return 'Watching';
    return 'Playing';
  }

  function activityArt(act) {
    const large = act.assets && act.assets.large_image;
    const small = act.assets && act.assets.small_image;
    const assets = `${cdn}/app-assets/${esc(act.application_id)}`;
    const blank =
      "Object.assign(document.createElement('span'),{className:'now-thumb now-thumb-empty'})";

    let img = '<span class="now-thumb now-thumb-empty"></span>';
    if (act.name === 'Spotify' && large) {
      const src = large.startsWith('spotify:')
        ? `https://i.scdn.co/image/${large.replace('spotify:', '')}`
        : large;
      img = `<img class="now-thumb" src="${esc(src)}" alt="">`;
    } else if (large && act.application_id) {
      img =
        `<img class="now-thumb" src="${assets}/${esc(large)}.png" alt="" ` +
        `onerror="this.replaceWith(${blank})">`;
    }

    const badge =
      small && act.application_id
        ? `<img class="now-thumb-small" src="${assets}/${esc(small)}.png" alt="" ` +
          'onerror="this.remove()">'
        : '';
    return img + badge;
  }

  function activityHtml(act, i) {
    const line = (text) => (text ? `<div class="now-activity-detail">${esc(text)}</div>` : '');
    const timer =
      act.timestamps && act.timestamps.start
        ? `<div class="now-timer" data-idx="${i}">00:00:00</div>`
        : '';
    return `<div class="now-activity">
            <div class="now-label">${activityLabel(act)}</div>
            <div class="now-activity-row">
              <div class="now-thumb-wrap">${activityArt(act)}</div>
              <div class="now-activity-info">
                <div class="now-activity-name">${esc(act.name || 'Unknown')}</div>
                ${line(act.details)}
                ${line(act.state)}
                ${timer}
              </div>
            </div>
          </div>`;
  }

  function customHtml(custom) {
    if (!custom) return '';
    const emoji = custom.emoji;
    let icon = '';
    if (emoji && emoji.name && emoji.id) {
      const ext = String(emoji.animated).toLowerCase() === 'true' ? 'gif' : 'png';
      icon = `<img class="now-custom-emoji" src="${cdn}/emojis/${esc(emoji.id)}.${ext}" alt="">`;
    } else if (emoji && emoji.name) {
      icon = `<span>${esc(emoji.name)}</span>`;
    }
    const text = esc(custom.state || custom.name || '');
    return `<div class="now-custom-box">${icon}<span>${text}</span></div>`;
  }

  function setStatus(online) {
    const dot = $('#now-status');
    if (!dot) return;
    dot.dataset.status = online ? 'dnd' : 'offline';
    dot.title = online ? 'Do Not Disturb' : 'Offline';
  }

  function setAvatar(user) {
    const img = $('#now-avatar');
    if (!user || !user.avatar || !img || img.src.includes(user.avatar)) return;
    img.src = `${cdn}/avatars/${user.id}/${user.avatar}.png?size=128`;
  }

  function tick() {
    const now = Date.now();
    $$('.now-timer').forEach((el) => {
      const start = starts[el.dataset.idx];
      if (!start) return;
      const s = Math.max(0, Math.floor((now - start) / 1000));
      el.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
    });
  }

  async function loadActivity() {
    try {
      const res = await fetch('/api/activity');
      if (!res.ok) throw new Error('network');
      const data = await res.json();
      const all = Array.isArray(data.activity) ? data.activity : [];
      const isCustom = (act) => parseInt(act.type) === 4;
      const shown = all.filter((act) => !isCustom(act));

      setAvatar(data.discord_user);
      setStatus(all.length > 0);
      const customBox = $('#now-custom');
      if (customBox) customBox.innerHTML = customHtml(all.find(isCustom));

      starts = shown.map((act) =>
        act.timestamps && act.timestamps.start ? parseInt(act.timestamps.start, 10) : null,
      );
      feed.innerHTML = shown.map(activityHtml).join('');
      feed.hidden = shown.length === 0;
      tick();
    } catch (e) {
      feed.innerHTML = '';
      feed.hidden = true;
    }
  }

  if (feed) {
    loadActivity();
    let poll = setInterval(loadActivity, 10000);
    setInterval(tick, 1000);
    document.addEventListener('visibilitychange', () => {
      clearInterval(poll);
      if (document.hidden) return;
      loadActivity();
      poll = setInterval(loadActivity, 10000);
    });

    const copy = $('#now-copy');
    if (copy) {
      copy.addEventListener('click', () => {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText('692254240290242601').then(() => {
          copy.classList.add('copied');
          copy.title = 'Copied';
          setTimeout(() => {
            copy.classList.remove('copied');
            copy.title = 'Copy user ID';
          }, 1200);
        });
      });
    }
  }

  // Message box on the card
  // Signing in with Discord happens in a popup, then Enter posts the text to /api/message.
  // The box stays hidden until /api/message/me says it is set up.
  const form = $('#now-message');
  if (feed && form) {
    const input = $('#now-message-input');
    const who = $('#now-message-who');
    const noteEl = $('#now-message-note');
    const fromPage = { 'X-Requested-With': 'fetch' };
    let user = null;
    let sendAfterLogin = false;
    let noteTimer = null;

    const note = (text, kind) => {
      if (!noteEl) return;
      noteEl.textContent = text;
      noteEl.dataset.kind = kind || '';
      clearTimeout(noteTimer);
      if (text) noteTimer = setTimeout(() => (noteEl.textContent = ''), 6000);
    };

    const setUser = (u) => {
      user = u || null;
      if (!who) return;
      who.hidden = !user;
      form.classList.toggle('signed-in', !!user);
      if (user) who.querySelector('img').src = user.avatar;
    };

    const send = async (text) => {
      form.classList.add('sending');
      try {
        const res = await fetch('/api/message', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...fromPage },
          body: JSON.stringify({ text }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || 'Something went wrong.');
        input.value = '';
        form.classList.remove('has-text');
        form.classList.add('sent');
        note('');
      } catch (e) {
        note(e.message, 'err');
      } finally {
        form.classList.remove('sending');
      }
    };

    // Falls back to a full-page sign-in when the popup is blocked; the draft comes back after.
    const login = () => {
      const w = 500;
      const h = 780;
      const left = Math.round(window.screenX + (window.outerWidth - w) / 2);
      const top = Math.round(window.screenY + (window.outerHeight - h) / 2);
      const popup = window.open(
        '/api/message/login',
        'discord-login',
        `popup=yes,width=${w},height=${h},left=${left},top=${top}`,
      );
      if (popup) return note('Finish signing in with Discord in the popup.');
      save(sessionStorage, 'dm-draft', input.value);
      location.href = '/api/message/login';
    };

    const takeDraft = () => {
      try {
        const draft = sessionStorage.getItem('dm-draft');
        sessionStorage.removeItem('dm-draft');
        return draft;
      } catch (_) {
        return null;
      }
    };

    fetch('/api/message/me')
      .then((res) => res.json())
      .then((data) => {
        if (!data.enabled) return;
        form.hidden = false;
        setUser(data.user);
        const draft = takeDraft();
        if (!draft || !user) return;
        input.value = draft;
        form.classList.add('has-text');
        note(`Signed in as ${user.name}. Press Enter to send.`);
        input.focus();
      })
      .catch(() => {});

    input.addEventListener('input', () => {
      form.classList.remove('sent');
      form.classList.toggle('has-text', input.value.trim().length > 0);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text || form.classList.contains('sending')) return;
      if (user) return send(text);
      sendAfterLogin = true;
      login();
    });

    who.addEventListener('click', () => {
      fetch('/api/message/logout', { method: 'POST', headers: fromPage }).catch(() => {});
      setUser(null);
      note('Signed out.');
    });

    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'iancheung:discord') return;
      const wanted = sendAfterLogin;
      sendAfterLogin = false;
      if (!e.data.ok) return note('Discord sign-in did not go through.', 'err');
      setUser(e.data.user);
      const text = input.value.trim();
      if (wanted && text) send(text);
      else note(`Signed in as ${e.data.user.name}.`);
    });
  }

  // Nerd mode: monospace font everywhere
  const nerdButton = $('#btn-code');
  if (nerdButton) {
    nerdButton.addEventListener('click', () => {
      const on = root.getAttribute('data-nerd') !== 'on';
      root.setAttribute('data-nerd', on ? 'on' : 'off');
      nerdButton.classList.toggle('a-active', on);
      save(localStorage, 'nerd', on ? 'on' : 'off');
    });
    if (root.getAttribute('data-nerd') === 'on') nerdButton.classList.add('a-active');
  }

  // Music and confetti
  const audio = $('#audio');
  const musicButton = $('#btn-play');
  if (new Date().getMonth() === 11) audio.src = '/audio/Jingle Bells.mp3';

  if (musicButton) {
    musicButton.addEventListener('click', () => {
      const on = !musicButton.classList.contains('a-active');
      musicButton.classList.toggle('a-active', on);
      save(localStorage, 'music', on ? 'on' : 'off');
      if (on) {
        audio.play();
        startConfetti();
      } else {
        audio.pause();
        $('#confetti').remove();
      }
    });

    // Browsers that allow autoplay carry the music on to the next page.
    if (localStorage.getItem('music') === 'on') {
      audio
        .play()
        .then(() => {
          if (!musicButton.classList.contains('a-active')) musicButton.click();
        })
        .catch(() => {});
    }
  }

  function startConfetti() {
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

  // Theme
  // The nav links play a whole-tone scale from left to right, and switching theme plays a chord:
  // C in light mode, B flat in dark mode.
  const PITCHES = {
    light: ['C4', 'D4', 'E4', 'F#4', 'G#4', 'A#4'],
    dark: ['Bb3', 'C4', 'D4', 'E4', 'F#4', 'G#4'],
  };
  const CHORDS = {
    light: ['C3', 'G3', 'C4'],
    dark: ['Bb2', 'F3', 'Bb3'],
  };
  const hasTone = typeof Tone !== 'undefined';
  const themeButton = $('#toggle-button');

  const synth = () => {
    if (!window.webSynth) {
      window.webSynth = new Tone.PolySynth(Tone.Synth).toDestination();
      window.webSynth.volume.value = -12;
    }
    return window.webSynth;
  };

  window.applyTheme = function (dark, chord = false) {
    const mode = dark ? 'dark' : 'light';
    root.setAttribute('data-theme', mode);
    themeButton.setAttribute('data-tip', dark ? 'Enable Light Mode' : 'Enable Dark Mode');

    if (chord && hasTone) {
      Tone.start();
      const now = Tone.now();
      CHORDS[mode].forEach((note, i) => synth().triggerAttackRelease(note, '8n', now + i * 0.2));
    }

    const scale = PITCHES[mode];
    $$('#navbar a[data-pitch]').forEach((link, i) => {
      link.setAttribute('data-pitch', scale[i % scale.length]);
    });
  };

  themeButton.setAttribute('data-tip', 'Enable Dark Mode');
  themeButton.addEventListener('click', () => {
    const dark = themeButton.getAttribute('data-tip') === 'Enable Dark Mode';
    window.applyTheme(dark, true);
  });

  // Phone menu
  // While open, the menu sits directly under <body>: inside #header it is clipped
  // once the header becomes the fixed top bar.
  const navbar = $('#navbar');
  const home = { parent: navbar.parentNode, next: navbar.nextSibling };
  new MutationObserver(() => {
    const open = navbar.classList.contains('navbar-mobile');
    const inBody = navbar.parentNode === document.body;
    if (open && !inBody) document.body.appendChild(navbar);
    if (!open && inBody) home.parent.insertBefore(navbar, home.next);
  }).observe(navbar, { attributes: true, attributeFilter: ['class'] });

  document.addEventListener('DOMContentLoaded', () => {
    const burger = $('#mobile-nav-toggle');
    if (!burger) return;
    const footer = $('.footer');

    // The button wobbles after four seconds if nobody has pressed it.
    setTimeout(() => {
      if (!burger.classList.contains('clicked')) burger.classList.add('wobble');
    }, 4000);
    burger.addEventListener('click', () => {
      if (footer) footer.classList.toggle('is-visible');
      burger.classList.remove('wobble');
      burger.classList.add('clicked');
    });
  });

  // Hovering a phrase in the intro wobbles the icons it refers to.
  document.addEventListener('DOMContentLoaded', () => {
    const hints = [
      ['#github-easter-egg-text', ['#github-icon-link']],
      ['#resume-easter-egg-text', ['#resume-nav-link']],
      ['#applied-math-text', ['#linkedin-icon-link']],
      ['#reach-out-text', ['#email-icon-link']],
      ['#discord-bots-text', ['#discord-icon-link']],
      ['#fullstack-text', ['#github-icon-link', '#nav-story']],
    ];

    hints.forEach(([phrase, icons]) => {
      const trigger = $(phrase);
      const targets = icons.map($).filter(Boolean);
      if (!trigger || !targets.length) return;

      const start = () => {
        targets.forEach((el) => {
          el.classList.remove('wobble');
          void el.offsetWidth;
          el.classList.add('wobble');
        });
      };
      const stop = () => targets.forEach((el) => el.classList.remove('wobble'));

      trigger.addEventListener('mouseenter', start);
      trigger.addEventListener('mouseleave', stop);
      trigger.addEventListener('focus', start);
      trigger.addEventListener('blur', stop);
    });
  });

  // Hovering a nav link plays its note, once a click, key or touch has unlocked audio.
  document.addEventListener('DOMContentLoaded', () => {
    if (!hasTone) return;
    const gestures = ['click', 'keydown', 'touchstart'];
    let unlocked = false;

    const unlock = async () => {
      if (unlocked) return;
      await Tone.start();
      synth();
      unlocked = true;
      gestures.forEach((type) => document.removeEventListener(type, unlock));
    };
    gestures.forEach((type) => document.addEventListener(type, unlock));

    $$('#navbar a').forEach((link) => {
      link.addEventListener('mouseenter', () => {
        const pitch = link.getAttribute('data-pitch');
        if (pitch && unlocked && window.webSynth)
          window.webSynth.triggerAttackRelease(pitch, '16n');
      });
    });
  });
})();
