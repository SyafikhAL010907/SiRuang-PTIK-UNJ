window.SiRuangUI = (function () {
  var toastTimer = null;

  function showToast(message, durationMs) {
    var existing = document.getElementById('siruang-toast');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'siruang-toast';
      existing.className = 'siruang-toast';
      document.body.appendChild(existing);
    }
    existing.textContent = message;

    void existing.offsetWidth;
    existing.classList.add('is-visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      existing.classList.remove('is-visible');
    }, durationMs || 3000);
  }

  function triggerTopLoader() {
    var bar = document.getElementById('top-loader');
    if (!bar) return;
    bar.style.opacity = '1';
    bar.style.width = '35%';
    setTimeout(function () {
      bar.style.width = '85%';
    }, 120);
    setTimeout(function () {
      bar.style.width = '100%';
      bar.style.opacity = '0';
      setTimeout(function () {
        bar.style.width = '0%';
      }, 260);
    }, 320);
  }

  return {
    showToast: showToast,
    triggerTopLoader: triggerTopLoader,
  };
})();
