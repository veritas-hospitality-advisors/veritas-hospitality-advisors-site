/* Veritas Hospitality Advisors: cookie consent for analytics (Google Analytics, Clarity and HubSpot tracking). Buttons: Essential only / Accept all, same prominence.
   The Google tag is in every page's <head> in a consent-denied state (Google Consent Mode). Clicking "Accept" switches analytics_storage to granted.
   Declining, or not choosing, sets no analytics cookies.
   The choice is stored in this browser (localStorage key "veritas_consent") and can be changed from the Privacy Policy page. */
(function () {
  'use strict';
  var GA_ID = 'G-X7QRDJ87V3';
  var KEY = 'veritas_consent';
  if (window.clarity && !(function(){try{var v=JSON.parse(localStorage.getItem(KEY));return v&&v.choice==='granted';}catch(e){return false;}})()) window.clarity('consent', false); // Clarity runs cookieless until analytics are accepted
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return v && (v.choice === 'granted' || v.choice === 'denied') ? v.choice : null;
    } catch (e) { return null; }
  }
  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, date: new Date().toISOString() })); } catch (e) {}
  }

  // HubSpot tracking code (portal 443845246), supplied by the owner on 31 Oct 2026. Loaded only after the visitor accepts analytics, never from a local preview.
  function loadHubSpot() {
    if (window.__veritasHSLoaded) return;
    window.__veritasHSLoaded = true;
    var s = document.createElement('script');
    s.type = 'text/javascript';
    s.id = 'hs-script-loader';
    s.async = true;
    s.defer = true;
    s.src = 'https://js-ap1.hs-scripts.com/443845246.js';
    document.head.appendChild(s);
  }

  function loadGA() {
    if (window.clarity) window.clarity('consent', true);
    if (window.__veritasGALoaded) return;
    window.__veritasGALoaded = true;
    if (isLocal) { window.__veritasGAWouldLoad = true; window.__veritasHSWouldLoad = true; return; } // never send test traffic from a local preview
    loadHubSpot();
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) { window.gtag = function () { window.dataLayer.push(arguments); }; }
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
  }

  function clearGACookies() {
    if (window.clarity) window.clarity('consent', false);
    window['ga-disable-' + GA_ID] = true;
    window.__veritasGALoaded = false;
    if (window.gtag) { window.gtag('consent', 'update', { analytics_storage: 'denied' }); }
    var names = ['_ga', '_ga_' + GA_ID.replace('G-', ''), '_gid', '_gat', '_clck', '_clsk', 'CLID', 'ANONCHK', 'MR', 'MUID', 'SM', 'hubspotutk', '__hstc', '__hssc', '__hssrc'];
    var host = location.hostname.split('.');
    var domains = [location.hostname, '.' + location.hostname];
    if (host.length > 2) domains.push('.' + host.slice(-2).join('.'));
    names.forEach(function (n) {
      domains.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d;
      });
      document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    });
  }

  function css() {
    var st = document.createElement('style');
    st.id = 'veritas-consent-css';
    st.textContent =
      '#veritas-consent{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#0D1B2A;color:#F5F4EF;border-top:2px solid #A57426;' +
      'font-family:"Public Sans",sans-serif;font-size:.86rem;line-height:1.55;padding:18px 24px;box-shadow:0 -6px 24px rgba(0,0,0,.25)}' +
      '#veritas-consent .vc-inner{max-width:1100px;margin:0 auto;display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap}' +
      '#veritas-consent p{margin:0;flex:1 1 420px;color:rgba(245,244,239,.88)}' +
      '#veritas-consent a{color:#F5F4EF;text-decoration:underline}' +
      '#veritas-consent .vc-btns{display:flex;gap:12px;flex-wrap:wrap}' +
      '#veritas-consent button{font-family:inherit;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;padding:11px 22px;cursor:pointer;border-radius:0;min-width:120px;' +
      'border:1px solid #F5F4EF;background:transparent;color:#F5F4EF}' +
      '#veritas-consent button:hover{background:#F5F4EF;color:#0D1B2A}' +
      '#veritas-consent button:hover,#veritas-consent button:focus-visible{outline:2px solid #A57426;outline-offset:2px}' +
      '@media print{#veritas-consent{display:none}}';
    document.head.appendChild(st);
  }

  function hide() {
    var b = document.getElementById('veritas-consent');
    if (b) b.parentNode.removeChild(b);
  }

  function choose(choice) {
    var previous = read();
    write(choice);
    if (choice === 'granted') loadGA();
    else if (previous === 'granted' || window.__veritasGALoaded) clearGACookies();
    hide();
  }

  function show() {
    if (document.getElementById('veritas-consent')) return;
    if (!document.getElementById('veritas-consent-css')) css();
    var d = document.createElement('div');
    d.id = 'veritas-consent';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie choice');
    d.innerHTML =
      '<div class="vc-inner"><p>We use cookies only for analytics, to understand how this website is used. They are optional, and we do not use advertising cookies. ' +
      'You can change your choice at any time. <a href="/legal#cookies">Privacy Policy</a></p>' +
      '<div class="vc-btns"><button type="button" class="vc-decline">Essential only</button><button type="button" class="vc-accept">Accept all</button></div></div>';
    document.body.appendChild(d);
    d.querySelector('.vc-accept').addEventListener('click', function () { choose('granted'); });
    d.querySelector('.vc-decline').addEventListener('click', function () { choose('denied'); });
  }

  function init() {
    var c = read();
    if (c === 'granted') loadGA();
    else if (c === null) show();
    var links = document.querySelectorAll('[data-cookie-settings]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) { e.preventDefault(); show(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* Conversion events (added 24 Dec 2026). Sends a Google Analytics event when an enquiry, playbook request or
     diagnostic actually reaches FormSubmit, and when a visitor clicks to book a call, email or phone.
     Events follow the consent state above: full detail after "Accept all", cookieless pings otherwise.
     Key events in GA4: generate_lead, playbook_request, diagnostic_submit, book_call_click. */
  function track(name, params) {
    if (isLocal) { (window.__veritasEvents = window.__veritasEvents || []).push([name, params]); return; }
    try {
      window.dataLayer = window.dataLayer || [];
      if (!window.gtag) { window.gtag = function () { window.dataLayer.push(arguments); }; }
      window.gtag('event', name, params || {});
    } catch (e) {}
    try { if (window.clarity) window.clarity('event', name); } catch (e) {}
  }

  function formKind(body) {
    var s = '';
    try { var o = JSON.parse(body); s = (o._subject || '') + ' ' + (o.Source || ''); } catch (e) { s = String(body || ''); }
    if (/playbook/i.test(s)) return 'playbook_request';
    if (/diagnostic/i.test(s)) return 'diagnostic_submit';
    return 'generate_lead';
  }

  if (window.fetch && !window.__veritasFetchWrapped) {
    window.__veritasFetchWrapped = true;
    var origFetch = window.fetch;
    window.fetch = function (input, opts) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var p = origFetch.apply(this, arguments);
      if (/formsubmit\.co\/ajax\//.test(url)) {
        var kind = formKind(opts && opts.body);
        p.then(function (r) {
          if (!r.ok) return;
          r.clone().json().then(function (j) {
            if (String(j && j.success) === 'true') track(kind, { form: kind, page: location.pathname });
          }, function () {});
        }, function () {});
      }
      return p;
    };
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/cal\.com\//i.test(href)) track('book_call_click', { link_url: href, page: location.pathname });
    else if (/^mailto:/i.test(href)) track('email_click', { page: location.pathname });
    else if (/^tel:/i.test(href)) track('phone_click', { page: location.pathname });
  }, true);
})();
