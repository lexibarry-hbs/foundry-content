/* Analytics notice for HBS Foundry founder resources.
   Google Analytics runs by default (opt-out). The page <head> reads the saved choice
   before GA loads; this file shows the notice and saves the visitor's choice. */
(function () {
  var KEY = 'foundry-analytics-consent';
  var GA_ID = 'G-ZMJJPJCD24';
  var PRIVACY_URL = 'https://www.hbs.edu/about/campus-and-culture/policies/privacy';

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function applyChoice(value) {
    if (typeof window.gtag !== 'function') return;
    if (value === 'denied') {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      window['ga-disable-' + GA_ID] = true;
    } else {
      window['ga-disable-' + GA_ID] = false;
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
    }
  }

  function addStyles() {
    if (document.getElementById('fdry-consent-styles')) return;
    var css =
      '.fdry-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:720px;margin:0 auto;' +
      'background:var(--paper,#fff);color:var(--body,#424242);border:1px solid var(--rule,#E3E5E8);border-radius:12px;' +
      'box-shadow:0 8px 28px rgba(4,53,77,.18);padding:18px 20px;font-family:var(--sans,Arial,Helvetica,sans-serif);' +
      'font-size:15px;line-height:1.5;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center}' +
      '.fdry-consent p{margin:0;flex:1 1 320px}' +
      '.fdry-consent a{color:var(--teal,#006085);text-decoration:underline}' +
      '.fdry-consent-actions{display:flex;gap:10px;flex:0 0 auto}' +
      '.fdry-consent button{font:inherit;font-weight:500;border-radius:999px;padding:8px 18px;cursor:pointer;' +
      'border:1px solid var(--teal,#006085)}' +
      '.fdry-consent .fdry-ok{background:var(--teal,#006085);color:#fff}' +
      '.fdry-consent .fdry-ok:hover{background:var(--teal-dark,#04354D)}' +
      '.fdry-consent .fdry-decline{background:transparent;color:var(--teal,#006085)}' +
      '.fdry-consent .fdry-decline:hover{background:var(--tint,#E5F2F7)}' +
      '.fdry-consent button:focus-visible{outline:3px solid var(--teal-dark,#04354D);outline-offset:2px}' +
      '@media print{.fdry-consent{display:none}}';
    var style = document.createElement('style');
    style.id = 'fdry-consent-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function showBanner() {
    if (document.querySelector('.fdry-consent')) return;
    addStyles();
    var box = document.createElement('div');
    box.className = 'fdry-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Analytics cookie notice');
    box.innerHTML =
      '<p>We use Google Analytics cookies to learn which Foundry resources are most useful to founders. ' +
      'We don\'t use them for advertising, and you can turn them off. ' +
      '<a href="' + PRIVACY_URL + '" target="_blank" rel="noopener">HBS Privacy Notice</a></p>' +
      '<div class="fdry-consent-actions">' +
      '<button type="button" class="fdry-decline">Decline</button>' +
      '<button type="button" class="fdry-ok">OK</button>' +
      '</div>';
    box.querySelector('.fdry-decline').addEventListener('click', function () { choose('denied', box); });
    box.querySelector('.fdry-ok').addEventListener('click', function () { choose('granted', box); });
    document.body.appendChild(box);
  }

  function choose(value, box) {
    saveChoice(value);
    applyChoice(value);
    if (box && box.parentNode) box.parentNode.removeChild(box);
  }

  // Lets any page offer a "Cookie settings" link: <a href="#" onclick="foundryCookieSettings();return false;">
  window.foundryCookieSettings = showBanner;

  function init() { if (!getChoice()) showBanner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
