// 🐟 テーマ切替・タブ・フィルタ・コピー・泡・出現演出・scrollspy
(function () {
  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 🌗 テーマ切替（深海 / 浅瀬）
  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    var updateLabel = function () {
      var light = root.dataset.theme === 'light';
      toggle.textContent = light ? '深海' : '浅瀬';
      toggle.setAttribute('aria-label', light ? 'ダークテーマ（深海）へ切り替える' : 'ライトテーマ（浅瀬）へ切り替える');
      toggle.setAttribute('aria-pressed', String(light));
    };
    updateLabel();
    toggle.addEventListener('click', function () {
      var veil = null;
      if (!reduced) {
        veil = document.createElement('div');
        veil.className = 'theme-veil';
        veil.style.background = getComputedStyle(root).getPropertyValue('--bg');
        document.body.appendChild(veil);
      }
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('sabalang-theme', root.dataset.theme); } catch (e) {}
      updateLabel();
      if (veil) {
        requestAnimationFrame(function () { veil.classList.add('fade'); });
        setTimeout(function () { veil.remove(); }, 460);
      }
    });
  }

  // 📋 コピーボタン
  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = document.getElementById(button.dataset.copy);
      if (!target) return;
      var text = target.tagName === 'TEXTAREA' ? target.value : target.innerText;
      var done = function () {
        var before = button.dataset.label || button.textContent;
        button.dataset.label = before;
        button.textContent = 'コピー済み';
        button.classList.add('copied');
        clearTimeout(button._copyTimer);
        button._copyTimer = setTimeout(function () {
          button.textContent = before;
          button.classList.remove('copied');
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        done();
      }
    });
  });

  // 🗂️ 汎用タブ切替（data-tab-group / data-tab / data-panel）
  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-tab]');
    var groupName = group.dataset.tabGroup;
    var panels = document.querySelectorAll('[data-panel-group="' + groupName + '"]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.tab;
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (panel) {
          var match = panel.dataset.panel === key;
          panel.classList.toggle('active', match);
          panel.hidden = !match;
        });
        if (groupName === 'hero-code') {
          var copyBtn = document.querySelector('.code-window .copy-inline');
          if (copyBtn) copyBtn.dataset.copy = 'hero-code-' + key;
        }
      });
    });
  });

  // 🔎 CLIコマンド表フィルタ
  document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
    var table = document.getElementById(bar.dataset.filterGroup);
    if (!table) return;
    var rows = table.querySelectorAll('tbody tr[data-cat]');
    var buttons = bar.querySelectorAll('[data-filter]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.filter;
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        rows.forEach(function (row) {
          row.hidden = filter !== 'all' && row.dataset.cat !== filter;
        });
      });
    });
  });

  // 🫧 控えめな泡の演出
  if (!reduced) {
    var sea = document.querySelector('.bubbles');
    if (sea) {
      var count = window.innerWidth <= 760 ? 7 : 12;
      for (var i = 0; i < count; i++) {
        var bubble = document.createElement('span');
        bubble.className = 'bubble';
        var size = 4 + Math.random() * 11;
        bubble.style.setProperty('--x', (Math.random() * 96).toFixed(1) + '%');
        bubble.style.setProperty('--s', size.toFixed(1) + 'px');
        bubble.style.setProperty('--d', (12 + Math.random() * 12).toFixed(1) + 's');
        bubble.style.setProperty('--delay', (-Math.random() * 22).toFixed(1) + 's');
        bubble.style.setProperty('--sway', ((Math.random() * 24) - 12).toFixed(1) + 'px');
        bubble.style.setProperty('--o', (0.28 + Math.random() * 0.36).toFixed(2));
        sea.appendChild(bubble);
      }
    }
  }

  // ✨ スクロール出現演出
  if (!reduced && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll(
      '.section-head, .metrics-grid .metric-card, .grid-2 > .card, .grid-3 > .card, .grid-auto > .card, .steps > li, .visual-frame, .release-item'
    );
    root.classList.add('reveal');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        el.classList.add('in');
        var delay = parseFloat(el.style.transitionDelay) || 0;
        setTimeout(function () { el.style.transitionDelay = ''; }, delay * 1000 + 600);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
    targets.forEach(function (el) {
      el.classList.add('reveal-target');
      var siblings = el.parentElement ? el.parentElement.children : [];
      var idx = Array.prototype.indexOf.call(siblings, el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx * 0.05, 0.2) + 's';
      observer.observe(el);
    });
  }

  // 🧭 スクロール影 & ナビゲーションの現在地表示
  var header = document.querySelector('.site-header');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
  var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);

  var onScroll = function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    if (!sections.length) return;
    var current = sections[0].id;
    var offset = window.scrollY + 130;
    sections.forEach(function (sec) {
      if (sec.offsetTop <= offset) current = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
