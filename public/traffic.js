(() => {
  const { id, clarityId, section } = document.currentScript.dataset;
  const key = 'unravel-analytics-consent';
  const allowed = clarityId ? (id ? 'allow-ga-clarity' : 'allow-clarity') : 'allow';
  let preference;
  try { preference = localStorage.getItem(key); } catch { /* Storage can be disabled. */ }
  let started = false;
  // Pages with a footer button for this (hidden until analytics is on) reuse it.
  let settings = document.querySelector('[data-analytics-settings]');
  if (settings) settings.hidden = false;
  else {
    settings = document.createElement('button');
    settings.type = 'button';
    settings.textContent = 'Analytics preferences';
    (document.querySelector('.uc-footer-bottom') || document.body).append(settings);
  }

  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.className = 'uc-analytics';
  const tools = [];
  if (id) tools.push('Google Analytics to measure section visits and contact clicks');
  if (clarityId) tools.push('Microsoft Clarity to record page views, clicks and scrolling for heatmaps and session replay');
  panel.innerHTML = '<p>Allow ' + tools.join(' and ') + ' using analytics cookies?</p><button type="button" data-choice="allow">Allow</button> <button type="button" data-choice="decline">Decline</button>';
  document.body.append(panel);
  panel.hidden = preference === allowed || preference === 'decline';
  settings.onclick = () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  };

  window.dataLayer = window.dataLayer || [];
  function tag() { window.dataLayer.push(arguments); }
  function start() {
    if (started) return;
    started = true;
    if (clarityId) {
      window.clarity = window.clarity || function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.clarity.ms/tag/' + clarityId;
      document.head.append(script);
    }
    if (!id) return;
    tag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    tag('js', new Date());
    tag('config', id, {
      page_location: location.origin + '/' + section,
      page_title: section, page_referrer: '', content_group: section,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  if (preference === allowed) start();

  function disable() {
    if (id) window['ga-disable-' + id] = true;
    if (clarityId && window.clarity) {
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
    }
    for (const item of document.cookie.split(';')) {
      const name = item.trim().split('=')[0];
      if (name === '_ga' || name.startsWith('_ga_') || name === '_clck' || name === '_clsk') {
        document.cookie = name + '=; Max-Age=0; Path=/';
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
      }
    }
  }
  panel.onclick = event => {
    const choice = event.target.dataset.choice;
    if (!choice) return;
    preference = choice === 'allow' ? allowed : 'decline';
    try { localStorage.setItem(key, preference); } catch { /* Apply to this page only. */ }
    panel.hidden = true;
    settings.focus({ preventScroll: true });
    if (choice === 'allow') {
      if (id) window['ga-disable-' + id] = false;
      start();
    } else {
      disable();
      if (started && clarityId) location.reload();
    }
  };
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) location.reload();
  });
  document.addEventListener('click', event => {
    if (!id || preference !== allowed) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    let action;
    if (link.hostname === 'unravelcounselling.janeapp.com') action = 'booking_click';
    if (link.protocol === 'mailto:') action = 'email_click';
    if (link.protocol === 'tel:') action = 'phone_click';
    if (action) tag('event', action, { content_group: section });
  }, true);
})();
