(function () {
  'use strict';

  var root = document.documentElement;
  var themeButton = document.querySelector('.theme-toggle');
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  var navLinks = Array.from(document.querySelectorAll('.index-list a'));
  var filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  var caseCards = Array.from(document.querySelectorAll('.case'));

  /* 1. Tema claro / escuro */
  function updateThemeLabel() {
    if (!themeButton) return;
    var isDark = root.dataset.theme === 'dark';
    var label = isDark ? 'Ativar tema claro' : 'Ativar tema escuro';
    themeButton.setAttribute('aria-label', label);
    themeButton.setAttribute('title', label);
    var icon = themeButton.querySelector('.theme-icon');
    if (icon) icon.textContent = isDark ? '☀' : '◐';
  }

  updateThemeLabel();

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio-theme', root.dataset.theme);
      updateThemeLabel();
    });
  }

  /* 2. Menu mobile */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
      });
    });
  }

  /* 3. Explorador de camadas end-to-end (Hero) */
  var layerButtons = Array.from(document.querySelectorAll('.layer-btn'));
  var layerDetail = document.getElementById('layer-detail');
  var layerDescriptions = {
    iot: '<strong>Camada Física:</strong> Captura de pulsos em tempo real no ESP32, armazenamento local em LittleFS e envio resiliente via HTTPS.',
    net: '<strong>Camada de Rede &amp; Defesa:</strong> Segmentação, firewalls, diagnóstico TCP/IP (CCNA 1) e monitoramento de ameaças (CyberOps / Network Defense).',
    api: '<strong>Camada de Aplicação:</strong> APIs em FastAPI e Django, autenticação dupla (JWT HS256 + bcrypt e API Keys) e 14 testes unitários com pytest.',
    data: '<strong>Camada Analítica:</strong> Persistência em PostgreSQL/MySQL, análise exploratória (EDA) com pandas e modelos preditivos com scikit-learn e XGBoost.'
  };

  if (layerButtons.length && layerDetail) {
    layerButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.layer;
        layerButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (layerDescriptions[key]) {
          layerDetail.innerHTML = layerDescriptions[key];
        }
      });
    });
  }

  /* 4. Filtro de projetos */
  if (filterButtons.length && caseCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.filter;
        filterButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });

        caseCards.forEach(function (card) {
          var categories = (card.dataset.category || '').split(/\s+/);
          var match = filter === 'all' || categories.indexOf(filter) !== -1;
          card.hidden = !match;
          if (match) {
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* 5. Navegação ativa por seção */
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            var active = link.getAttribute('href') === '#' + entry.target.id;
            if (active) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* 6. Reveal ao rolar */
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

  /* 7. Barra de progresso e efeitos de ponteiro (desktop) */
  var progress = document.querySelector('.scroll-progress');
  function updateProgress() {
    if (!progress) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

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
