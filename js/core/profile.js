(function () {
  function normalizeWa(raw) {
    var digits = (raw || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.indexOf('62') === 0) return digits;
    if (digits.indexOf('0') === 0) return '62' + digits.slice(1);
    if (digits.indexOf('8') === 0) return '62' + digits;
    return digits;
  }

  function initProfile() {
    document.querySelectorAll('[data-profile-form]').forEach(function (form) {
      var avatarImg = form.querySelector('[data-prof-avatar-img]');
      var fileInput = form.querySelector('[data-prof-file]');
      var delBtn = form.querySelector('[data-prof-del-avatar]');
      var phoneInput = form.querySelector('[data-prof-phone]');
      var waBadge = form.querySelector('[data-prof-wa-badge]');
      var waLinkEl = form.querySelector('[data-prof-wa-link]');
      var waEmptyEl = form.querySelector('[data-prof-wa-empty]');
      var saveBtn = form.querySelector('.prof-save-btn');
      var defaultSrc = avatarImg ? avatarImg.getAttribute('data-default-src') || '../../assets/LogoSiRuangPolos.png' : '';

      function syncWa() {
        if (!phoneInput) return;
        var num = normalizeWa(phoneInput.value);
        if (num) {
          var url = 'https://wa.me/' + num;
          if (waBadge) waBadge.hidden = false;
          if (waEmptyEl) waEmptyEl.hidden = true;
          if (waLinkEl) {
            waLinkEl.hidden = false;
            waLinkEl.href = url;
            var span = waLinkEl.querySelector('span');
            if (span) span.textContent = url;
          }
        } else {
          if (waBadge) waBadge.hidden = true;
          if (waLinkEl) waLinkEl.hidden = true;
          if (waEmptyEl) waEmptyEl.hidden = false;
        }
      }

      if (phoneInput) {
        phoneInput.addEventListener('input', syncWa);
        syncWa();
      }

      if (fileInput && avatarImg) {
        fileInput.addEventListener('change', function () {
          var file = fileInput.files && fileInput.files[0];
          if (!file) return;
          if (!/^image\/(png|jpeg)$/.test(file.type)) {
            if (window.SiRuangUI) window.SiRuangUI.showToast('Format foto harus PNG, JPG, atau JPEG.');
            fileInput.value = '';
            return;
          }
          if (file.size > 1024 * 1024) {
            if (window.SiRuangUI) window.SiRuangUI.showToast('Ukuran foto maksimal 1 MB.');
            fileInput.value = '';
            return;
          }
          var reader = new FileReader();
          reader.onload = function (ev) {
            avatarImg.src = ev.target.result;
            if (delBtn) delBtn.hidden = false;
          };
          reader.readAsDataURL(file);
        });
      }

      if (delBtn && avatarImg) {
        delBtn.addEventListener('click', function () {
          avatarImg.src = defaultSrc;
          delBtn.hidden = true;
          if (fileInput) fileInput.value = '';
          if (window.SiRuangUI) window.SiRuangUI.showToast('Foto profil direset ke avatar default.');
        });
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (saveBtn) {
          var orig = saveBtn.innerHTML;
          saveBtn.innerHTML = '<span>Perubahan tersimpan</span>';
          setTimeout(function () {
            saveBtn.innerHTML = orig;
          }, 2000);
        }
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast('Perubahan profil tersimpan (Simulasi UI).');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProfile);
  } else {
    initProfile();
  }
})();
