/* Unravel Counselling — homepage interactions (v3).
   Native scrolling only. Motion is limited to one arrival moment, soft image fades,
   a barely-there parallax on the paintings, and responses to what the visitor does. */
(() => {
  const doc = document.documentElement;
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Header: transparent over the painting, solid after it,
     tucked away while reading downward and back as soon as you scroll up ---------- */
  const header = $('[data-header]');
  const hero = $('.hero');
  let lastY = scrollY;
  const updateHeader = () => {
    if (!header) return;
    const y = scrollY;
    const pastHero = y > (hero ? hero.offsetHeight - 90 : 40);
    header.classList.toggle('is-solid', pastHero);
    const menuOpen = document.body.dataset.menu === 'open';
    const dropdownOpen = $$('.dropdown[open]').length > 0;
    if (!menuOpen && !dropdownOpen && Math.abs(y - lastY) > 6) {
      header.classList.toggle('is-hidden', y > lastY && y > innerHeight * 1.2);
    }
    if (y < innerHeight * 0.5) header.classList.remove('is-hidden');
    lastY = y;
  };

  /* ---------- Desktop dropdowns ---------- */
  const dropdowns = $$('.dropdown');
  const closeDropdown = (d) => {
    if (!d.open || d.classList.contains('is-closing')) return;
    if (reduceMQ.matches) { d.open = false; return; }
    d.classList.add('is-closing');
  };
  dropdowns.forEach((d) => {
    $('.subnav', d).addEventListener('animationend', (e) => {
      if (e.animationName !== 'subnav-out' || !d.classList.contains('is-closing')) return;
      d.classList.remove('is-closing');
      d.open = false;
    });
    $('summary', d).addEventListener('click', (e) => {
      if (!d.open) return;
      e.preventDefault();
      if (d.classList.contains('is-closing')) d.classList.remove('is-closing');
      else closeDropdown(d);
    });
    d.addEventListener('toggle', () => {
      if (d.open) dropdowns.forEach((o) => { if (o !== d) closeDropdown(o); });
      else d.classList.remove('is-closing');
    });
  });
  document.addEventListener('click', (e) => {
    dropdowns.forEach((d) => { if (!d.contains(e.target)) closeDropdown(d); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    dropdowns.forEach((d) => { if (d.open) { closeDropdown(d); $('summary', d).focus(); } });
  });

  /* ---------- Mobile menu ---------- */
  const menu = $('#site-menu');
  const toggle = $('.menu-toggle');
  const closeBtn = $('.menu-close');
  let lastFocus = null;
  const focusables = () => $$('a[href], button:not([disabled])', menu).filter((el) => el.offsetParent !== null);
  const openMenu = () => {
    lastFocus = document.activeElement;
    menu.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.body.dataset.menu = 'open';
    closeBtn.focus();
  };
  const closeMenu = () => {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    delete document.body.dataset.menu;
    (lastFocus && lastFocus !== document.body && document.contains(lastFocus) ? lastFocus : toggle).focus();
  };
  if (menu && toggle) {
    toggle.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    matchMedia('(min-width: 1160px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) closeMenu(); });
  }

  /* ---------- Arrival: the painting settles, then the words appear ---------- */
  const heroImg = $('.hero__img');
  const markLoaded = () => doc.classList.add('is-loaded');
  if (reduceMQ.matches || !heroImg) markLoaded();
  else {
    const go = () => requestAnimationFrame(() => requestAnimationFrame(markLoaded));
    if (heroImg.complete) go();
    else { heroImg.addEventListener('load', go, { once: true }); heroImg.addEventListener('error', go, { once: true }); }
    setTimeout(markLoaded, 1800);
  }

  /* ---------- Other images fade in once they have actually loaded ---------- */
  $$('img[data-fade]').forEach((img) => {
    const show = () => img.classList.add('is-shown');
    if (img.complete && img.naturalWidth) show();
    else { img.addEventListener('load', show, { once: true }); img.addEventListener('error', show, { once: true }); }
  });

  /* ---------- Hairline accordions (worries and questions) ---------- */
  $$('.acc__q button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.closest('.acc-item').classList.toggle('is-open', open);
    });
  });

  /* ---------- "Sound familiar?": the thoughts surface once, when the field is in view ---------- */
  const quoteField = $('[data-quotes]');
  if (quoteField) {
    if (reduceMQ.matches || !('IntersectionObserver' in window)) quoteField.classList.add('is-visible');
    else {
      const qio = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) { quoteField.classList.add('is-visible'); qio.disconnect(); }
      }, { threshold: 0.2 });
      qio.observe(quoteField);
    }
  }

  /* ---------- Paintings drift a few pixels slower than the page ---------- */
  const parallax = $$('[data-parallax]').map((el) => ({
    el,
    f: parseFloat(el.dataset.parallax) || 0,
    hero: el.classList.contains('hero__img'),
  }));
  const updateParallax = (vh) => {
    if (reduceMQ.matches) return;
    parallax.forEach(({ el, f, hero: isHero }) => {
      if (isHero) {
        if (scrollY > vh * 1.5) return;
        el.parentElement.style.transform = `translate3d(0, ${(scrollY * f).toFixed(1)}px, 0)`;
      } else {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const off = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(off * f).toFixed(1)}px, 0) scaleX(-1)`;
      }
    });
  };

  /* ---------- Dotted lists: no separator dot at the start of a wrapped line ---------- */
  const dottedLists = $$('.dotted');
  const markLineStarts = () => dottedLists.forEach((ul) => {
    let prevTop = null;
    $$('li', ul).forEach((li) => {
      const top = li.offsetTop;
      li.classList.toggle('is-line-start', prevTop !== null && top > prevTop + 4);
      prevTop = top;
    });
  });

  /* ---------- Frame loop (rAF-throttled) ---------- */
  let ticking = false;
  const frame = () => {
    ticking = false;
    updateHeader();
    updateParallax(innerHeight);
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  markLineStarts();
  request();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { markLineStarts(); request(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(markLineStarts);
})();
