(function () {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  const header = $('#header');
  const navbar = $('#navbar');
  const burger = $('.mobile-nav-toggle');

  // Phone menu
  if (burger) {
    burger.addEventListener('click', () => {
      const open = navbar.classList.toggle('navbar-mobile');
      burger.setAttribute('aria-expanded', open);
    });
    window.matchMedia('(min-width: 992px)').addEventListener('change', (e) => {
      if (!e.matches) return;
      navbar.classList.remove('navbar-mobile');
      burger.setAttribute('aria-expanded', 'false');
    });
  }

  // Home's hero folds into the top bar before an inner page loads, and unfolds on the way back.
  const isHome = header && !header.classList.contains('header-top');
  if (isHome && sessionStorage.getItem('folded')) {
    sessionStorage.removeItem('folded');
    header.classList.add('header-top', 'no-transition');
    requestAnimationFrame(() =>
      requestAnimationFrame(() => header.classList.remove('no-transition', 'header-top')),
    );
  }

  const staysOnPage = (link, e) => {
    const href = link.getAttribute('href') || '';
    const inner = href.startsWith('/') && href !== '/' && !href.endsWith('.pdf');
    const newTab = link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;
    return !inner || newTab || e.button !== 0;
  };
  $$('#navbar a').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!isHome || staysOnPage(link, e)) return;
      e.preventDefault();
      navbar.classList.remove('navbar-mobile');
      header.classList.add('header-top', 'leaving');
      sessionStorage.setItem('folded', '1');
      setTimeout(() => (window.location.href = link.getAttribute('href')), 320);
    });
  });

  // The back button can restore home still folded.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted || !isHome) return;
    sessionStorage.removeItem('folded');
    header.classList.remove('leaving');
    if (header.classList.contains('header-top')) {
      requestAnimationFrame(() => header.classList.remove('header-top'));
    }
  });

  // Theme (applyTheme is in extensions.js)
  const root = document.documentElement;
  window.addEventListener('load', () => {
    if (window.applyTheme) window.applyTheme(root.getAttribute('data-theme') === 'dark', false);
  });
  const themeButton = $('#toggle-button');
  themeButton.addEventListener('click', () => {
    const dark = themeButton.getAttribute('data-tip') === 'Enable Light Mode';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });

  // Social icons that open a small menu
  const closeMenus = (except) => {
    $$('.social-dropdown.open').forEach((menu) => {
      if (menu === except) return;
      menu.classList.remove('open');
      menu.querySelector('a').setAttribute('aria-expanded', 'false');
    });
  };

  // Opens to the left or upward when it would leave the window or cover the footer line.
  const place = (menu) => {
    menu.classList.remove('flip', 'up');
    const box = menu.querySelector('.social-dropdown-menu').getBoundingClientRect();
    const foot = $('.site-foot');
    const footTop = foot && foot.offsetParent ? foot.getBoundingClientRect().top : Infinity;
    const floor = Math.min(window.innerHeight, footTop);
    if (box.right > window.innerWidth - 8) menu.classList.add('flip');
    if (box.bottom > floor - 8) menu.classList.add('up');
  };

  const setMenu = (menu, open) => {
    closeMenus(menu);
    menu.classList.toggle('open', open);
    if (open) place(menu);
    menu.querySelector('a').setAttribute('aria-expanded', open);
  };

  const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)');
  let closeTimer = null;
  $$('.social-dropdown').forEach((menu) => {
    menu.querySelector(':scope > a').addEventListener('click', (e) => {
      e.preventDefault();
      setMenu(menu, hasMouse.matches || !menu.classList.contains('open'));
    });
    menu.addEventListener('mouseenter', () => {
      if (!hasMouse.matches) return;
      clearTimeout(closeTimer);
      setMenu(menu, true);
    });
    menu.addEventListener('mouseleave', () => {
      if (!hasMouse.matches) return;
      closeTimer = setTimeout(() => setMenu(menu, false), 160);
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.social-dropdown')) closeMenus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenus();
  });
  window.addEventListener('resize', () => closeMenus());
})();
