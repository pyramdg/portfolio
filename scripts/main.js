(function () {
  'use strict';

  var root = document.documentElement;
  var themeButton = document.querySelector('.theme-toggle');
  var langButton = document.querySelector('.lang-toggle');
  var navContainer = document.querySelector('.index-nav');
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  var navLinks = Array.from(document.querySelectorAll('.index-list a'));
  var filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  var filterStatus = document.getElementById('filter-status');
  var caseCards = Array.from(document.querySelectorAll('.case'));

  var dict = window.PORTFOLIO_I18N || {};
  var urlParams = new URLSearchParams(window.location.search);
  var initialLang = urlParams.get('lang') === 'en' ? 'en' : (localStorage.getItem('portfolio-lang') || 'pt-BR');
  if (!dict[initialLang]) initialLang = 'pt-BR';
  var currentLang = initialLang;

  function getPack() {
    return dict[currentLang] || dict['pt-BR'];
  }

  /* 1. Tema claro e escuro */
  function updateThemeLabel() {
    if (!themeButton) return;
    var pack = getPack();
    var isDark = root.dataset.theme === 'dark';
    var label = isDark ? pack.dynamic.themeLight : pack.dynamic.themeDark;
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
    var icon = themeButton.querySelector('.theme-icon');
    if (icon) icon.textContent = isDark ? '☀' : '◐';
  }

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio-theme', root.dataset.theme);
      updateThemeLabel();
    });
  }

  /* 2. Idioma PT-BR e EN */
  function applyLanguage(lang) {
    if (!dict[lang]) return;
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    var pack = getPack();

    root.lang = pack.meta.lang;
    document.title = pack.meta.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pack.meta.description);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(pack.ui, key)) {
        el.textContent = pack.ui[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(pack.ui, key)) {
        el.setAttribute('aria-label', pack.ui[key]);
      }
    });

    if (langButton) {
      langButton.textContent = pack.dynamic.langText;
      langButton.setAttribute('aria-label', pack.dynamic.langLabel);
      langButton.setAttribute('title', pack.dynamic.langLabel);
    }

    updateThemeLabel();
  }

  if (langButton) {
    langButton.addEventListener('click', function () {
      applyLanguage(currentLang === 'pt-BR' ? 'en' : 'pt-BR');
    });
  }

  applyLanguage(currentLang);

  /* 3. Menu mobile */
  function closeMobileNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', getPack().dynamic.navOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? getPack().dynamic.navClose : getPack().dynamic.navOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (navMenu.classList.contains('is-open') && navContainer && !navContainer.contains(event.target)) {
        closeMobileNav();
      }
    });
  }

  /* 4. Barra de progresso */
  var progress = document.querySelector('.scroll-progress');
  function updateProgress() {
    if (!progress) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* 5. Filtro de projetos */
  if (filterButtons.length && caseCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.filter;
        var visibleCount = 0;

        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        caseCards.forEach(function (card) {
          var categories = (card.dataset.category || '').split(/\s+/);
          var match = filter === 'all' || categories.indexOf(filter) !== -1;
          card.hidden = !match;
          if (match) {
            visibleCount += 1;
            card.classList.add('is-visible');
          }
        });

        if (filterStatus) {
          filterStatus.textContent = getPack().dynamic.filterStatus(visibleCount);
        }
        updateProgress();
      });
    });
  }

  /* 6. Navegação ativa por seção */
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });

    window.addEventListener(
      'scroll',
      function () {
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
        if (atBottom && sections.length) {
          setActiveNav(sections[sections.length - 1].id);
        }
      },
      { passive: true }
    );
  }

  /* 7. Reveal ao rolar */
  var revealTargets = document.querySelectorAll(
    '.sec-head, .metric-card, .case, .skill-cell, .badge-card, .cert-row, .fact-list, .contact-title, .contact-sub, .contact-links'
  );
  revealTargets.forEach(function (el) {
    el.classList.add('reveal');
  });

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* 8. Efeitos de ponteiro (desktop) */
  var pointerLight = document.querySelector('.pointer-light');
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (pointerLight && finePointer && !prefersReduced) {
    var pointerFrame = 0;
    window.addEventListener(
      'pointermove',
      function (event) {
        cancelAnimationFrame(pointerFrame);
        pointerFrame = requestAnimationFrame(function () {
          pointerLight.style.transform =
            'translate3d(' + (event.clientX - 210) + 'px,' + (event.clientY - 210) + 'px,0)';
        });
      },
      { passive: true }
    );
  }

  if (finePointer && !prefersReduced) {
    caseCards.forEach(function (card) {
      card.addEventListener('pointermove', function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', (x * 2.4).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (y * -2.4).toFixed(2) + 'deg');
      });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }
})();
