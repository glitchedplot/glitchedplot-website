(() => {
  'use strict';
  const id = 'G-Y3C2ZTQGCM', key = 'gp-analytics-consent-v1';
  const banner = document.getElementById('cookie-banner');
  let loaded = false, choice = null;
  window['ga-disable-' + id] = true;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function enable() {
    window['ga-disable-' + id] = false;
    if (loaded) { window.gtag('consent','update',{analytics_storage:'granted'}); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    window.gtag('js', new Date());
    window.gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function disable() {
    window['ga-disable-' + id] = true;
    if (loaded && window.gtag) window.gtag('consent','update',{analytics_storage:'denied'});
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain=' + location.hostname, '; domain=glitchedplot.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    }
  }
  function choose(value) {
    choice = value;
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === 'accepted') enable(); else disable();
    banner.hidden = true;
    document.getElementById('cookie-preferences').focus();
  }
  document.getElementById('cookie-accept').addEventListener('click', () => choose('accepted'));
  document.getElementById('cookie-reject').addEventListener('click', () => choose('rejected'));
  document.getElementById('cookie-preferences').addEventListener('click', () => { banner.hidden = false; document.getElementById('cookie-reject').focus(); });
  if (choice === 'accepted') enable(); else { disable(); if (choice !== 'rejected') banner.hidden = false; }
  window.addEventListener('storage', event => { if (event.key === key) location.reload(); });
})();
