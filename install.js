// Dhan Dispatch - "Download App" button for phone and computer.
// Android / Chrome / Edge: opens the install box directly.
// iPhone / iPad: shows the "Add to Home Screen" steps.
// Already installed (opened from the home screen): buttons stay hidden.
(function () {
  'use strict';
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var deferred = null;
  var HIDE_KEY = 'dd_install_hide';

  var css = '' +
    '.installbar{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#141b41,#252f6b);color:#fff;border-radius:14px;padding:9px 10px 9px 12px;margin:0 0 12px;box-shadow:0 3px 12px rgba(20,27,65,.3);border-bottom:3px solid #e0b43a}' +
    '.installbar img{width:40px;height:40px;border-radius:9px;flex:none}' +
    '.installbar .ib-t{flex:1;min-width:0;line-height:1.25}' +
    '.installbar .ib-t b{display:block;font-size:14.5px}' +
    '.installbar .ib-t small{display:block;font-size:12px;color:#f3d27a}' +
    '@media (max-width:560px){.installbar .ib-more{display:none}}' +
    '.installbar .ib-go{flex:none;border:0;border-radius:10px;background:#e0b43a;color:#1d1600;font-weight:800;padding:10px 12px;font-size:14px;cursor:pointer;white-space:nowrap}' +
    '.installbar .ib-x{flex:none;border:0;background:none;color:#fff;opacity:.7;font-size:18px;padding:4px 6px;cursor:pointer}' +
    '#ddInstallHelp{position:fixed;inset:0;z-index:200;background:rgba(15,20,10,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px}' +
    '@media (min-width:640px){#ddInstallHelp{align-items:center}}' +
    '#ddInstallHelp .box{background:#fffbec;color:#1f2a17;border-radius:16px;max-width:440px;width:100%;padding:18px 18px 14px;box-shadow:0 10px 40px rgba(0,0,0,.3);max-height:90vh;overflow:auto;font-size:15px;line-height:1.45}' +
    '#ddInstallHelp .hd{display:flex;align-items:center;gap:10px;margin-bottom:8px}' +
    '#ddInstallHelp .hd img{width:46px;height:46px;border-radius:10px}' +
    '#ddInstallHelp h3{margin:0;font-size:18px;color:#2b5a1c}' +
    '#ddInstallHelp ol{margin:6px 0 10px;padding-left:22px}' +
    '#ddInstallHelp li{margin:5px 0}' +
    '#ddInstallHelp .hi{font-size:.86em;opacity:.8}' +
    '#ddInstallHelp .other{font-size:13px;color:#5c6648;border-top:1px solid #e2d6aa;padding-top:8px;margin-top:4px}' +
    '#ddInstallHelp .ok{display:block;width:100%;margin-top:12px;border:0;border-radius:12px;background:#2b5a1c;color:#fff;font-weight:700;font-size:16px;padding:12px;cursor:pointer}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.insertBefore(st, document.head.firstChild); // first, so the page's own styles can change it

  function hiddenByUser() { try { return Date.now() < +(localStorage.getItem(HIDE_KEY) || 0); } catch (e) { return false; } }
  function render() {
    var on = !standalone;
    document.querySelectorAll('[data-install]').forEach(function (b) { b.hidden = !on; });
    var bar = document.getElementById('installBar');
    if (bar) bar.hidden = !on || hiddenByUser();
  }
  function steps() {
    var ios = '<li>Open this page in <b>Safari</b> <span class="hi">(सफारी में खोलें)</span></li>' +
      '<li>Tap the <b>Share</b> button <b>⬆</b> at the bottom <span class="hi">(नीचे शेयर बटन दबाएँ)</span></li>' +
      '<li>Tap <b>Add to Home Screen</b> <span class="hi">(होम स्क्रीन पर जोड़ें)</span></li>' +
      '<li>Tap <b>Add</b> - the Dhan Dispatch icon comes on your home screen <span class="hi">(आइकन आ जाएगा)</span></li>';
    var android = '<li>Open this page in <b>Chrome</b> <span class="hi">(क्रोम में खोलें)</span></li>' +
      '<li>Tap the <b>⋮</b> menu at the top right <span class="hi">(ऊपर दाएँ ⋮ दबाएँ)</span></li>' +
      '<li>Tap <b>Install app</b> or <b>Add to Home screen</b> <span class="hi">(ऐप इंस्टॉल करें)</span></li>' +
      '<li>Tap <b>Install</b> <span class="hi">(इंस्टॉल दबाएँ)</span></li>';
    var desktop = '<li>Open this page in <b>Chrome</b> or <b>Edge</b> <span class="hi">(क्रोम या एज में खोलें)</span></li>' +
      '<li>Click the <b>install icon ⊕</b> at the right end of the address bar, or <b>⋮ menu → Install Dhan Dispatch</b> <span class="hi">(एड्रेस बार में इंस्टॉल आइकन)</span></li>' +
      '<li>Click <b>Install</b> - it opens like a normal computer app <span class="hi">(इंस्टॉल दबाएँ)</span></li>';
    if (isIOS) return { main: ios, other: '<b>Android phone:</b> Chrome → ⋮ menu → Install app.' };
    if (isAndroid) return { main: android, other: '<b>iPhone:</b> Safari → Share ⬆ → Add to Home Screen.' };
    return { main: desktop, other: '<b>Android:</b> Chrome → ⋮ → Install app. <b>iPhone:</b> Safari → Share ⬆ → Add to Home Screen.' };
  }
  function help() {
    var old = document.getElementById('ddInstallHelp');
    if (old) old.remove();
    var s = steps(), w = document.createElement('div');
    w.id = 'ddInstallHelp';
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-modal', 'true');
    w.setAttribute('aria-label', 'Download the app');
    w.innerHTML = '<div class="box"><div class="hd"><img src="logo-128.png" alt=""><div><h3>Download the app <span class="hi">(ऐप डाउनलोड करें)</span></h3>' +
      '<div class="hi">Free · no Play Store needed · works without internet</div></div></div>' +
      '<ol>' + s.main + '</ol><div class="other">' + s.other + '</div>' +
      '<button type="button" class="ok">OK <span class="hi">(ठीक है)</span></button></div>';
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('.ok')) w.remove(); });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { w.remove(); document.removeEventListener('keydown', esc); } });
    document.body.appendChild(w);
    w.querySelector('.ok').focus();
  }
  function install() {
    if (deferred) {
      var d = deferred;
      deferred = null;
      d.prompt();
      if (d.userChoice) d.userChoice.then(function (c) { if (c && c.outcome === 'accepted') { standalone = true; render(); } });
      return;
    }
    help();
  }

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; render(); });
  window.addEventListener('appinstalled', function () { deferred = null; standalone = true; render(); });
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-install]')) { e.preventDefault(); install(); return; }
    if (e.target.closest('[data-install-hide]')) {
      try { localStorage.setItem(HIDE_KEY, String(Date.now() + 7 * 864e5)); } catch (x) {}
      render();
    }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
