(function () {
  var AFTER_LOADER_OFFSET = 650;

  function setupReveals() {
    var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!els.length) return;

    var hasLoader = !!document.getElementById('app-loader') && document.documentElement.dataset.appLoaded !== 'true';
    var appReady = !hasLoader;

    els.forEach(function (el) {
      var x = el.getAttribute('data-x') || '0';
      var y = el.getAttribute('data-y') || '24';
      var scale = el.getAttribute('data-scale') || '1';
      var duration = el.getAttribute('data-duration') || '800';
      var delay = Number(el.getAttribute('data-delay') || '0');
      var mode = el.getAttribute('data-mode') || 'view';

      el.style.setProperty('--reveal-x', x + 'px');
      el.style.setProperty('--reveal-y', y + 'px');
      el.style.setProperty('--reveal-scale', scale);
      el.style.setProperty('--reveal-duration', duration + 'ms');
      if (mode === 'load' && hasLoader) {
        delay += AFTER_LOADER_OFFSET;
      }
      el.style.setProperty('--reveal-delay', delay + 'ms');
    });

    function showEl(el) {
      el.classList.add('is-shown');
    }

    function triggerLoadReveals() {
      els.forEach(function (el) {
        if ((el.getAttribute('data-mode') || 'view') === 'load') {
          showEl(el);
        }
      });
    }

    var viewEls = els.filter(function (el) {
      return (el.getAttribute('data-mode') || 'view') !== 'load';
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              if (appReady) {
                showEl(entry.target);
                observer.unobserve(entry.target);
              } else {
                entry.target.dataset.pendingReveal = 'true';
              }
            }
          });
        },
        { threshold: 0.05 }
      );
      viewEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      viewEls.forEach(showEl);
    }

    if (appReady) {
      requestAnimationFrame(triggerLoadReveals);
    } else {
      window.addEventListener(
        'app:loaded',
        function () {
          appReady = true;
          triggerLoadReveals();
          viewEls.forEach(function (el) {
            if (el.dataset.pendingReveal === 'true') {
              showEl(el);
            }
          });
        },
        { once: true }
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupReveals);
  } else {
    setupReveals();
  }
})();
