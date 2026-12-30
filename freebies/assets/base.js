/* 바른웍스 무료 실전 도구 — 공통 헬퍼 */
(function () {
  'use strict';

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('bwToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bwToast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2000);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text, btn) {
    if (!text) { toast('복사할 내용이 없습니다'); return Promise.resolve(false); }
    function done(ok) {
      if (ok) {
        toast('복사 완료 — 붙여넣기 하세요');
        if (btn) {
          var prev = btn.getAttribute('data-label') || btn.textContent;
          btn.setAttribute('data-label', prev);
          btn.classList.add('copied');
          var s = btn.querySelector('span');
          if (s) s.textContent = '복사됨'; else btn.textContent = '복사됨';
          setTimeout(function () {
            btn.classList.remove('copied');
            var s2 = btn.querySelector('span');
            if (s2) s2.textContent = prev; else btn.textContent = prev;
          }, 1600);
        }
      } else {
        toast('복사가 막혔습니다 — 길게 눌러 직접 복사해 주세요');
      }
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return done(true); },
        function () { return done(legacyCopy(text)); });
    }
    return Promise.resolve(done(legacyCopy(text)));
  }

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  window.BW = { toast: toast, copy: copy, load: load, save: save, escapeHtml: escapeHtml };
})();
