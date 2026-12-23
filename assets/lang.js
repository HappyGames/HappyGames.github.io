(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang-btn[data-set-lang]');

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = (params.get('lang') || '').toLowerCase();
      if (q === 'zh' || q === 'zh-cn' || q === 'zh-hans') return 'zh';
      if (q === 'en' || q === 'en-us') return 'en';
      var saved = window.localStorage.getItem('hgworks_docs_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage errors in restricted WebViews.
    }
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function applyLang(lang, persist) {
    var normalized = lang === 'zh' ? 'zh' : 'en';
    root.setAttribute('data-lang', normalized);
    root.setAttribute('lang', normalized === 'zh' ? 'zh-CN' : 'en');
    var nextTitle = root.getAttribute(normalized === 'zh' ? 'data-title-zh' : 'data-title-en');
    if (nextTitle) {
      document.title = nextTitle;
    }
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === normalized ? 'true' : 'false');
    });
    if (persist) {
      try {
        window.localStorage.setItem('hgworks_docs_lang', normalized);
      } catch (_) {}
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-set-lang'), true);
    });
  });

  applyLang(detectInitialLang(), false);

  if (root.getAttribute('data-lang') === 'zh' && window.location.hash) {
    var zhMap = { '#deletion': 'zh-deletion', '#engine': 'zh-engine', '#games': 'zh-games' };
    var targetId = zhMap[window.location.hash];
    if (targetId) {
      var el = document.getElementById(targetId);
      if (el) el.scrollIntoView();
    }
  }
})();
