(function () {
  function initAppLoader() {
    var root = document.getElementById('app-loader');
    if (!root) {
      document.documentElement.dataset.appLoaded = 'true';
      window.dispatchEvent(new Event('app:loaded'));
      return;
    }

    var START_DELAY = 1000;
    var MIN_DURATION = 2000;
    var HOLD_AT_100 = 450;
    var EXIT_DURATION = 1400;

    var titleEl = root.querySelector('.pl-title');
    if (titleEl) {
      var titleText = titleEl.getAttribute('data-title') || 'Selamat Datang Di SiRuang';
      var words = titleText.split(' ');
      var charIndex = 0;
      titleEl.innerHTML = words
        .map(function (word) {
          var chars = Array.from(word)
            .map(function (ch) {
              var delay = 350 + charIndex++ * 26;
              return '<span class="pl-char" style="animation-delay:' + delay + 'ms">' + ch + '</span>';
            })
            .join('');
          return '<span class="pl-word" aria-hidden="true">' + chars + '</span>';
        })
        .join(' ');
    }

    var pctEls = root.querySelectorAll('.pl-pct');
    var fillLeft = root.querySelector('.pl-bar--l .pl-orn--fill');
    var fillRight = root.querySelector('.pl-bar--r .pl-orn--fill');

    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    var p = 0;
    var finished = false;
    var start = performance.now();

    function updateProgress(val) {
      var clamped = Math.min(100, Math.max(0, val));
      var label = Math.round(clamped) + '%';
      var hidden = 100 - clamped;
      root.setAttribute('aria-valuenow', String(Math.round(clamped)));
      for (var i = 0; i < pctEls.length; i++) {
        pctEls[i].textContent = label;
      }
      var clip = 'inset(-24px ' + hidden + '% -24px -24px)';
      if (fillLeft) fillLeft.style.clipPath = clip;
      if (fillRight) fillRight.style.clipPath = clip;
    }

    function tick(now) {
      var elapsed = Math.max(0, now - start - START_DELAY);
      var target = Math.min(100, (elapsed / MIN_DURATION) * 100);
      p += (target - p) * 0.08;
      if (target - p < 0.05) p = target;

      updateProgress(p);

      if (p >= 100 && !finished) {
        finished = true;
        setTimeout(function () {
          document.body.style.overflow = prevOverflow;
          document.documentElement.dataset.appLoaded = 'true';
          window.dispatchEvent(new Event('app:loaded'));
          var redirectTarget = root.getAttribute('data-redirect');
          if (redirectTarget) {
            window.location.replace(redirectTarget);
            return;
          }
          root.setAttribute('data-exiting', 'true');
          setTimeout(function () {
            if (root.parentNode) root.parentNode.removeChild(root);
          }, EXIT_DURATION);
        }, HOLD_AT_100);
        return;
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAppLoader);
  } else {
    initAppLoader();
  }
})();
