(function () {
  function initNavbar() {
    var header = document.getElementById('site-header');
    var drawer = document.getElementById('nav-drawer');
    var openBtn = document.getElementById('nav-open-btn');
    var closeBtn = document.getElementById('nav-close-btn');
    var backdrop = document.getElementById('nav-drawer-backdrop');

    if (!header) return;

    var intersecting = new Map();
    var orderedEls = Array.prototype.slice.call(document.querySelectorAll('[data-nav-tone]'));
    var observer = null;

    function recalcTone() {
      var winner = 'light';
      for (var i = 0; i < orderedEls.length; i++) {
        var el = orderedEls[i];
        if (intersecting.has(el)) {
          winner = intersecting.get(el);
        }
      }
      if (winner === 'dark') {
        header.classList.add('is-dark');
      } else {
        header.classList.remove('is-dark');
      }
    }

    function buildToneObserver() {
      if (observer) observer.disconnect();
      intersecting.clear();
      orderedEls = Array.prototype.slice.call(document.querySelectorAll('[data-nav-tone]'));
      if (!orderedEls.length || !('IntersectionObserver' in window)) return;

      var headerH = window.innerWidth < 640 ? 70 : 100;
      var centerY = Math.round(headerH / 2);
      var vh = window.innerHeight;
      var topMargin = '-' + centerY + 'px';
      var bottomMargin = '-' + Math.max(0, vh - centerY - 1) + 'px';

      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var attr = entry.target.getAttribute('data-nav-tone');
            var tone = attr === 'dark' ? 'dark' : 'light';
            if (entry.isIntersecting) {
              intersecting.set(entry.target, tone);
            } else {
              intersecting.delete(entry.target);
            }
          });
          recalcTone();
        },
        {
          root: null,
          rootMargin: topMargin + ' 0px ' + bottomMargin + ' 0px',
          threshold: 0,
        }
      );

      orderedEls.forEach(function (el) {
        observer.observe(el);
      });
      recalcTone();
    }

    buildToneObserver();
    window.addEventListener('resize', buildToneObserver, { passive: true });

    var prevOverflow = '';

    function openDrawer() {
      if (!drawer) return;
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = prevOverflow;
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[data-smooth-scroll]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      e.preventDefault();
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        var target = document.getElementById(href.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      if (drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbar);
  } else {
    initNavbar();
  }
})();
