(function () {
  var DEMO_ACCOUNTS = [
    { email: 'mahasiswa@gmail.com', role: 'User (Mahasiswa)', redirect: './user/index.html' },
    { email: 'pjkelas@gmail.com', role: 'PJ Kelas', redirect: './pj/index.html' },
    { email: 'dosen@gmai.com', role: 'Dosen', redirect: './dosen/index.html' },
    { email: 'dosen@gmail.com', role: 'Dosen', redirect: './dosen/index.html' },
    { email: 'admindev@gmail.com', role: 'Admin Dev', redirect: './admin/admin-dev.html' },
    { email: 'pjgedungls@gmail.com', role: 'PJ Gedung LS', redirect: './admin-gedung/admin-ls.html' },
    { email: 'pjgedungle@gmail.com', role: 'PJ Gedung LE', redirect: './admin-gedung/admin-le.html' },
    { email: 'pjgedungsfd@gmail.com', role: 'PJ Gedung SFD', redirect: './admin-gedung/admin-sfd.html' },
  ];

  function initAuthSlider() {
    var card = document.getElementById('auth-card');
    var toSignupBtn = document.getElementById('overlay-to-signup');
    var toLoginBtn = document.getElementById('overlay-to-login');
    var mobileTabs = document.querySelectorAll('[data-mobile-auth]');
    var switchLinks = document.querySelectorAll('[data-auth-switch]');

    var loginForm = document.getElementById('login-form');
    var signupForm = document.getElementById('signup-form');
    var identifierInput = document.getElementById('login-identifier');
    var passwordInput = document.getElementById('login-password');
    var loginSubmitBtn = document.getElementById('login-submit-btn');
    var errorBox = document.getElementById('auth-error');

    var captchaEq = document.getElementById('captcha-question');
    var captchaAnsInput = document.getElementById('captcha-answer');
    var captchaRefreshBtn = document.getElementById('captcha-refresh-btn');
    var captchaAnswer = 0;

    var loginPane = document.querySelector('.auth-form-pane--login');
    var signupPane = document.querySelector('.auth-form-pane--signup');
    var formsStage = document.querySelector('.auth-forms-stage');
    var mobileHeroTitle = document.getElementById('auth-mobile-hero-title');
    var mobileHeroSub = document.getElementById('auth-mobile-hero-sub');

    function setMode(mode, pushHistory) {
      if (!card) return;
      var isSignup = mode === 'signup';
      card.classList.toggle('is-right-active', isSignup);
      if (formsStage) formsStage.scrollTop = 0;
      if (loginPane) loginPane.setAttribute('aria-hidden', String(isSignup));
      if (signupPane) signupPane.setAttribute('aria-hidden', String(!isSignup));
      if (mobileHeroTitle) {
        mobileHeroTitle.innerHTML = isSignup
          ? 'Daftar Akun'
          : 'Selamat Datang Di <span class="auth-mobile-hero-brand">SiRuang</span>';
      }
      if (mobileHeroSub) {
        mobileHeroSub.textContent = isSignup
          ? 'Pendaftaran akun baru memerlukan persetujuan admin.'
          : 'Masuk menggunakan NIM, NIP, atau Email Anda.';
      }
      mobileTabs.forEach(function (t) {
        t.classList.toggle('is-active', t.getAttribute('data-mobile-auth') === mode);
      });
      document.title = isSignup ? 'Daftar Akun — SiRuang' : 'Masuk — SiRuang';
      if (pushHistory && window.history && window.history.pushState) {
        var targetUrl = isSignup ? './signup.html' : './login.html';
        if (!window.location.pathname.endsWith(isSignup ? '/signup.html' : '/login.html')) {
          window.history.pushState({ authMode: mode }, '', targetUrl);
        }
      }
      showError('');
    }

    if (toSignupBtn) {
      toSignupBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setMode('signup', true);
      });
    }
    if (toLoginBtn) {
      toLoginBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setMode('login', true);
      });
    }
    mobileTabs.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        setMode(t.getAttribute('data-mobile-auth'), true);
      });
    });
    switchLinks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        setMode(a.getAttribute('data-auth-switch'), true);
      });
    });

    window.addEventListener('popstate', function () {
      var isSignupPath = window.location.pathname.toLowerCase().endsWith('/signup.html');
      setMode(isSignupPath ? 'signup' : 'login', false);
    });

    function showError(msg) {
      if (!errorBox) return;
      if (!msg) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      } else {
        errorBox.hidden = false;
        errorBox.textContent = msg;
      }
    }

    function syncCaptchaState() {
      if (!captchaAnsInput || !loginSubmitBtn) return;
      var val = captchaAnsInput.value.trim();
      var solved = val !== '' && Number(val) === captchaAnswer;
      captchaAnsInput.classList.toggle('is-solved', solved);
      loginSubmitBtn.disabled = !solved;
      loginSubmitBtn.classList.toggle('is-ready', solved);
    }

    function generateCaptcha() {
      var a = Math.floor(Math.random() * 9) + 1;
      var b = Math.floor(Math.random() * 9) + 1;
      captchaAnswer = a + b;
      if (captchaEq) captchaEq.textContent = a + ' + ' + b;
      if (captchaAnsInput) captchaAnsInput.value = '';
      syncCaptchaState();
    }

    if (captchaRefreshBtn) captchaRefreshBtn.addEventListener('click', generateCaptcha);
    if (captchaAnsInput) captchaAnsInput.addEventListener('input', syncCaptchaState);
    generateCaptcha();

    var roleBtns = document.querySelectorAll('[data-signup-role]');
    var signupIdLabel = document.getElementById('signup-id-label');
    var signupIdInput = document.getElementById('signup-id-input');
    var signupEmailWrap = document.getElementById('signup-email-wrap');
    var signupExtraPj = document.getElementById('signup-extra-pj');

    roleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-signup-role');
        roleBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        if (signupIdLabel) {
          signupIdLabel.textContent = role === 'dosen' ? 'NIP (Nomor Induk Pegawai)' : 'NIM (Nomor Induk Mahasiswa)';
        }
        if (signupIdInput) {
          signupIdInput.placeholder = role === 'dosen' ? 'Contoh: 198501012010121001' : 'Contoh: 1313620001 (Angka)';
        }
        if (signupEmailWrap) signupEmailWrap.hidden = role === 'mahasiswa';
        if (signupExtraPj) signupExtraPj.hidden = role !== 'pj_kelas';
      });
    });

    if (loginForm) {
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        showError('');

        var identifier = (identifierInput ? identifierInput.value : '').trim().toLowerCase();
        var password = passwordInput ? passwordInput.value : '';
        var ans = Number((captchaAnsInput ? captchaAnsInput.value : '').trim());

        if (ans !== captchaAnswer) {
          showError('Jawaban verifikasi keamanan salah.');
          generateCaptcha();
          return;
        }

        if (password !== '12345') {
          showError('Kata sandi salah. Silakan cek README.md untuk akun & sandi demo.');
          return;
        }

        var matched = null;
        for (var i = 0; i < DEMO_ACCOUNTS.length; i++) {
          if (DEMO_ACCOUNTS[i].email === identifier) {
            matched = DEMO_ACCOUNTS[i];
            break;
          }
        }

        if (!matched) {
          showError('Akun tidak ditemukan. Cek daftar email akun demo di README.md.');
          return;
        }

        try {
          localStorage.setItem('siruang_demo_user', JSON.stringify({
            email: identifier,
            role: matched.role,
            loginAt: new Date().toISOString(),
          }));
        } catch (err) {}

        if (window.SiRuangUI) {
          window.SiRuangUI.triggerTopLoader();
          window.SiRuangUI.showToast('Login berhasil sebagai ' + matched.role + '!');
        }
        setTimeout(function () {
          window.location.href = matched.redirect;
        }, 350);
      });
    }

    if (signupForm) {
      signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast('Simulasi pendaftaran berhasil! Silakan masuk dengan akun demo.');
        }
        setTimeout(function () {
          setMode('login', true);
        }, 500);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthSlider);
  } else {
    initAuthSlider();
  }
})();
