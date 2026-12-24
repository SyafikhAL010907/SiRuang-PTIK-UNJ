(function () {
  function initDashboard() {
    var sidebar = document.getElementById('dash-sidebar');
    var sidebarWrap = document.getElementById('dash-sidebar-wrap');
    var railTooltip = document.getElementById('sb-rail-tooltip');
    var collapseBtns = document.querySelectorAll('[data-toggle-sidebar]');

    function hideRailTip() {
      if (railTooltip) railTooltip.hidden = true;
    }

    collapseBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!sidebar) return;
        var collapsed = sidebar.classList.toggle('is-collapsed');
        if (sidebarWrap) sidebarWrap.classList.toggle('is-collapsed', collapsed);
        btn.setAttribute('aria-expanded', String(!collapsed));
        var label = collapsed ? 'Buka sidebar' : 'Tutup sidebar';
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
        hideRailTip();
      });
    });

    document.querySelectorAll('[data-rail-tip]').forEach(function (el) {
      function showTip() {
        if (!railTooltip || !sidebar || !sidebar.classList.contains('is-collapsed')) return;
        var rect = el.getBoundingClientRect();
        var title = el.getAttribute('data-rail-tip') || '';
        var sub = el.getAttribute('data-rail-sub') || '';
        var badge = el.getAttribute('data-rail-badge') || '';
        var eyebrow = el.getAttribute('data-rail-eyebrow') || 'ROOM CHAT';
        railTooltip.innerHTML =
          '<p class="sb-rail-tip-eyebrow">' + eyebrow + '</p>' +
          '<p class="sb-rail-tip-title">' + title + '</p>' +
          (sub ? '<p class="sb-rail-tip-sub">' + sub + '</p>' : '') +
          (badge ? '<div class="sb-rail-tip-badge"><span class="sb-rail-tip-badge-dot"></span><span>' + badge + '</span></div>' : '');
        railTooltip.style.top = (rect.top + rect.height / 2) + 'px';
        railTooltip.style.left = (rect.right + 12) + 'px';
        railTooltip.hidden = false;
      }
      el.addEventListener('mouseenter', showTip);
      el.addEventListener('focus', showTip);
      el.addEventListener('mouseleave', hideRailTip);
      el.addEventListener('blur', hideRailTip);
    });

    var mobileRole = document.body.getAttribute('data-mobile-role') || '';
    var currentPage = document.body.getAttribute('data-page') || 'home';
    var PAGE_ROUTES = {
      pj: {
        home: './index.html',
        checkin: './checkin.html',
        bookings: './bookings.html',
        chat: './chat.html',
        profile: './profile.html'
      },
      admindev: {
        home: './admin-dev.html',
        'role-access': './role-access.html',
        accounts: './accounts.html',
        'relasi-mk': './relasi-mk.html',
        bookings: './bookings.html',
        'import-jadwal': './import-jadwal.html',
        chat: './chat.html',
        profile: './profile.html'
      }
    };

    var navItems = document.querySelectorAll('[data-dash-tab]');
    var panels = document.querySelectorAll('[data-dash-panel]');
    var navHistory = [currentPage];

    function applyDashView(tabName) {
      if ((tabName === 'denah' || tabName === 'chatlist') && window.SiRuangMobileNav && typeof window.SiRuangMobileNav.showPanel === 'function') {
        window.SiRuangMobileNav.showPanel(tabName);
        return;
      }
      var hasLocalPanel = Array.prototype.some.call(panels, function (p) {
        return p.getAttribute('data-dash-panel') === tabName;
      });
      if (!hasLocalPanel) {
        var roleMap = PAGE_ROUTES[mobileRole];
        if (roleMap && roleMap[tabName]) {
          window.location.href = roleMap[tabName];
          return;
        }
      }
      navItems.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-dash-tab') === tabName);
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute('data-dash-panel') !== tabName;
      });
      document.querySelectorAll('.mn-mobile-panel').forEach(function (mp) {
        mp.hidden = !(tabName === 'home' && mp.getAttribute('data-mn-panel') === 'home');
      });
      document.body.classList.toggle('is-chat-open', tabName === 'chat');
      document.body.classList.toggle('is-subview-open', tabName !== 'home');
      var topbar = document.querySelector('.dash-topbar');
      if (topbar) topbar.hidden = (tabName !== 'home');
      if (window.SiRuangMobileNav && typeof window.SiRuangMobileNav.syncTab === 'function') {
        window.SiRuangMobileNav.syncTab(tabName);
      }
    }

    function pushNavView(viewName, skipHistoryPush) {
      if (!viewName) return;
      if (navHistory[navHistory.length - 1] !== viewName) {
        navHistory.push(viewName);
        if (!skipHistoryPush && window.history && typeof window.history.pushState === 'function') {
          try {
            window.history.pushState({ siruangView: viewName }, '', '#view=' + encodeURIComponent(viewName));
          } catch (err) {}
        }
      }
    }

    function switchDashTab(tabName, skipHistoryPush) {
      applyDashView(tabName);
      pushNavView(tabName, skipHistoryPush);
    }

    function goNavBack() {
      if (navHistory.length > 1) {
        navHistory.pop();
        var prev = navHistory[navHistory.length - 1] || 'home';
        applyDashView(prev);
        return;
      }
      if (document.referrer && document.referrer.indexOf(window.location.host) !== -1 && window.history.length > 1) {
        window.history.back();
        return;
      }
      applyDashView('home');
    }

    window.SiRuangNav = {
      push: function (viewName, skipHistoryPush) {
        pushNavView(viewName, skipHistoryPush);
      },
      back: goNavBack,
      current: function () {
        return navHistory[navHistory.length - 1] || 'home';
      }
    };

    window.addEventListener('popstate', function (e) {
      if (navHistory.length > 1) {
        navHistory.pop();
        var prev = (e.state && e.state.siruangView) || navHistory[navHistory.length - 1] || 'home';
        applyDashView(prev);
      }
    });

    document.addEventListener('click', function (e) {
      var backBtn = e.target.closest('[data-nav-back]');
      if (backBtn) {
        e.preventDefault();
        e.stopPropagation();
        goNavBack();
        return;
      }
      var histBack = e.target.closest('[data-history-back]');
      if (histBack) {
        if (document.referrer && document.referrer.indexOf(window.location.host) !== -1 && window.history.length > 1) {
          e.preventDefault();
          window.history.back();
        }
        return;
      }
      var denahLink = e.target.closest('a[href*="denah/"]');
      if (denahLink) {
        try {
          sessionStorage.setItem('siruang_return_url', window.location.href);
        } catch (err) {}
      }
    });

    if (window.location.hash && window.location.hash.indexOf('#view=') === 0) {
      var initView = decodeURIComponent(window.location.hash.slice(6));
      if (initView && initView !== 'home') {
        setTimeout(function () {
          applyDashView(initView);
          navHistory = ['home', initView];
        }, 0);
      }
    }

    navItems.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.hasAttribute('data-nav-back')) return;
        switchDashTab(btn.getAttribute('data-dash-tab'));
      });
    });

    var searchInput = document.getElementById('dash-room-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var q = searchInput.value.trim().toLowerCase();
        document.querySelectorAll('.denah-photo-card').forEach(function (card) {
          var txt = card.textContent.toLowerCase();
          card.style.display = !q || txt.indexOf(q) !== -1 ? '' : 'none';
        });
      });
    }

    var sbSearch = document.getElementById('sb-chat-search');
    var sbFilterBtns = document.querySelectorAll('[data-sb-filter]');
    var activeSbFilter = 'all';

    function filterSidebarRooms() {
      var q = sbSearch ? sbSearch.value.trim().toLowerCase() : '';
      document.querySelectorAll('[data-sb-room-item]').forEach(function (item) {
        var txt = item.textContent.toLowerCase();
        var status = item.getAttribute('data-sb-status') || 'read';
        var matchSearch = !q || txt.indexOf(q) !== -1;
        var matchFilter = activeSbFilter === 'all' || status === activeSbFilter;
        item.style.display = matchSearch && matchFilter ? '' : 'none';
      });
    }

    if (sbSearch) {
      sbSearch.addEventListener('input', filterSidebarRooms);
    }
    sbFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSbFilter = btn.getAttribute('data-sb-filter');
        sbFilterBtns.forEach(function (b) {
          var on = b === btn;
          b.style.background = on ? '#FFFFFF' : 'transparent';
          b.style.color = on ? '#1e293b' : '#64748b';
          b.style.boxShadow = on ? '0 1px 2px rgba(0,0,0,0.06)' : 'none';
        });
        filterSidebarRooms();
      });
    });

    var pushBtn = document.getElementById('sb-push-btn');
    if (pushBtn) {
      pushBtn.addEventListener('click', function () {
        var active = pushBtn.classList.toggle('is-active');
        pushBtn.innerHTML = active
          ? 'Notifikasi Aktif (Nonaktifkan)'
          : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> Aktifkan Notifikasi';
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast(active ? 'Notifikasi diaktifkan (Simulasi).' : 'Notifikasi dinonaktifkan (Simulasi).');
        }
      });
    }
    var railPushBtn = document.querySelector('[data-rail-push-trigger]');
    if (railPushBtn && pushBtn) {
      railPushBtn.addEventListener('click', function () { pushBtn.click(); });
    }

    var data = window.SiRuangDashboardData;
    var bookingsBody = document.getElementById('dash-bookings-body');
    if (data && bookingsBody) {
      bookingsBody.innerHTML = data.bookings.map(function (b) {
        return '<tr>' +
          '<td><strong>' + b.id + '</strong></td>' +
          '<td>' + b.peminjam + '</td>' +
          '<td>' + b.gedung + ' (' + b.ruang + ')</td>' +
          '<td>' + b.tanggal + '<br><small style="color:#64748b">' + b.jam + '</small></td>' +
          '<td>' + b.keperluan + '</td>' +
          '<td><span style="padding:4px 10px;border-radius:9999px;background:#f1f5f9;font-size:11px;font-weight:800;">' + b.status + '</span></td>' +
          '<td style="display:flex;gap:6px;">' +
            '<button type="button" class="btn-success" data-action-toast="Pengajuan ' + b.id + ' disetujui (Simulasi)">Setujui</button>' +
            '<button type="button" class="btn-danger" data-action-toast="Pengajuan ' + b.id + ' ditolak (Simulasi)">Tolak</button>' +
          '</td>' +
        '</tr>';
      }).join('');
    }

    var accountsBody = document.getElementById('dash-accounts-body');
    if (data && accountsBody) {
      accountsBody.innerHTML = data.accounts.map(function (a) {
        return '<tr><td><strong>' + a.nama + '</strong></td><td>' + a.email + '</td><td>' + a.role + '</td><td><span style="color:#16a34a;font-weight:700;">' + a.status + '</span></td></tr>';
      }).join('');
    }

    var regBody = document.getElementById('dash-reg-body');
    if (data && regBody) {
      regBody.innerHTML = data.registrations.map(function (r) {
        return '<tr><td><strong>' + r.id + '</strong></td><td>' + r.nama + '</td><td>' + r.nim + '</td><td>' + r.prodi + '</td><td>' + r.status + '</td><td><button type="button" class="btn-success" data-action-toast="Akun ' + r.nama + ' diverifikasi (Simulasi)">Verifikasi</button></td></tr>';
      }).join('');
    }

    var chatFeed = document.getElementById('dash-chat-messages');
    var chatForm = document.getElementById('dash-chat-form');
    var chatInput = document.getElementById('dash-chat-input');
    var chatPartnerName = document.getElementById('dash-chat-partner-name');

    if (currentPage === 'chat' && chatPartnerName) {
      try {
        var qsPartner = new URLSearchParams(window.location.search).get('partner');
        var savedPartner = qsPartner || sessionStorage.getItem('siruang_chat_partner');
        if (savedPartner) {
          chatPartnerName.textContent = savedPartner;
          sessionStorage.removeItem('siruang_chat_partner');
        }
      } catch (err) {}
    }

    document.querySelectorAll('[data-open-partner]').forEach(function (card) {
      card.addEventListener('click', function () {
        var pName = card.getAttribute('data-open-partner') || 'Admin UNJ';
        if (chatPartnerName) chatPartnerName.textContent = pName;
        try {
          sessionStorage.setItem('siruang_chat_partner', pName);
        } catch (err) {}
        switchDashTab('chat');
      });
    });

    if (data && chatFeed) {
      function renderChat(messages) {
        var pill = '<div class="chat-official-pill-wrap"><span class="chat-official-pill">Layanan Bantuan Resmi UNJ</span></div>';
        chatFeed.innerHTML = pill + messages.map(function (m) {
          var isMe = m.sender === 'user';
          var cls = isMe ? 'chat-bubble-me' : 'chat-bubble-other';
          var meta = isMe ? '<div class="chat-bubble-meta"><span>20:23</span><span>✓✓</span></div>' : '';
          return '<div class="' + cls + '"><div>' + m.text + '</div>' + meta + '</div>';
        }).join('');
        chatFeed.scrollTop = chatFeed.scrollHeight;
      }
      var currentMsgs = data.chatMessages.slice();
      renderChat(currentMsgs);

      var pendingChatFiles = [];
      var attachTrigger = document.getElementById('chat-attach-trigger');
      var fileInput = document.getElementById('chat-file-input');
      var attachPreview = document.getElementById('chat-attach-preview');

      function renderAttachPreview() {
        if (!attachPreview) return;
        if (pendingChatFiles.length === 0) {
          attachPreview.hidden = true;
          attachPreview.innerHTML = '';
          return;
        }
        attachPreview.hidden = false;
        attachPreview.innerHTML =
          '<span style="font-size:11px;font-weight:700;color:#475569;">Lampiran (' + pendingChatFiles.length + '/5): ' +
          pendingChatFiles.map(function (f) { return f.name; }).join(', ') + '</span>' +
          '<button type="button" id="chat-clear-attach" style="border:none;background:transparent;color:#e11d48;font-size:11px;font-weight:800;cursor:pointer;">Hapus</button>';
      }

      if (attachTrigger && fileInput) {
        attachTrigger.addEventListener('click', function () { fileInput.click(); });
        fileInput.addEventListener('change', function () {
          var files = Array.prototype.slice.call(fileInput.files || []).slice(0, 5);
          pendingChatFiles = files.map(function (f) { return { name: f.name, size: f.size }; });
          renderAttachPreview();
        });
      }
      if (attachPreview) {
        attachPreview.addEventListener('click', function (ev) {
          if (ev.target && ev.target.id === 'chat-clear-attach') {
            pendingChatFiles = [];
            if (fileInput) fileInput.value = '';
            renderAttachPreview();
          }
        });
      }

      if (chatForm && chatInput) {
        chatForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var txt = chatInput.value.trim();
          if (!txt && pendingChatFiles.length === 0) return;
          var msgText = txt;
          if (pendingChatFiles.length > 0) {
            var fileLabels = pendingChatFiles.map(function (f) { return '📎 ' + f.name; }).join(' · ');
            msgText = txt ? (fileLabels + '<br/>' + txt) : fileLabels;
          }
          currentMsgs.push({ sender: 'user', text: msgText });
          chatInput.value = '';
          pendingChatFiles = [];
          if (fileInput) fileInput.value = '';
          renderAttachPreview();
          renderChat(currentMsgs);
          setTimeout(function () {
            currentMsgs.push({ sender: 'admin', text: 'Terima kasih, pesan Anda sudah diterima di simulasi UI SiRuang!' });
            renderChat(currentMsgs);
          }, 450);
        });
      }
    }

    var tplModal = document.getElementById('user-template-modal');
    if (!tplModal) {
      tplModal = document.createElement('div');
      tplModal.id = 'user-template-modal';
      tplModal.className = 'user-modal-backdrop';
      tplModal.hidden = true;
      tplModal.innerHTML =
        '<div class="user-modal-box">' +
          '<div class="user-modal-head">' +
            '<h3 class="user-modal-title">Template Jawaban</h3>' +
            '<button type="button" id="tpl-close-btn" class="user-modal-close" aria-label="Tutup">×</button>' +
          '</div>' +
          '<div id="tpl-list" class="user-modal-list"></div>' +
        '</div>';
      document.body.appendChild(tplModal);
    }
    var tplOpenBtns = document.querySelectorAll('[data-open-template]');
    var tplCloseBtn = document.getElementById('tpl-close-btn');
    var tplList = document.getElementById('tpl-list');
    var adminAnswerTemplates = [
      'Baik, ruangan tersedia pada jam tersebut. Silakan ajukan lewat menu Denah ya!',
      'Pengajuan peminjaman ruangan Anda sudah kami terima dan sedang diproses.',
      'Mohon maaf, ruangan tersebut sedang dipakai untuk jadwal resmi SIAKAD.',
      'Silakan lakukan check-in PJ Kelas 15 menit sebelum perkuliahan dimulai.'
    ];
    var activeTemplates = (document.body.getAttribute('data-mobile-role') === 'pj')
      ? ((data && data.templates) || adminAnswerTemplates)
      : adminAnswerTemplates;
    if (tplList) {
      tplList.innerHTML = activeTemplates.map(function (t) {
        return '<button type="button" class="user-modal-item" data-use-tpl="' + t.replace(/"/g, '&quot;') + '">' + t + '</button>';
      }).join('');
    }
    tplOpenBtns.forEach(function (b) {
      b.addEventListener('click', function () { if (tplModal) tplModal.hidden = false; });
    });
    if (tplCloseBtn) tplCloseBtn.addEventListener('click', function () { if (tplModal) tplModal.hidden = true; });
    if (tplModal) {
      tplModal.addEventListener('click', function (e) {
        if (e.target === tplModal) tplModal.hidden = true;
        var item = e.target.closest('[data-use-tpl]');
        if (item) {
          tplModal.hidden = true;
          switchDashTab('chat');
          if (chatInput) {
            chatInput.value = item.getAttribute('data-use-tpl');
            chatInput.focus();
          }
        }
      });
    }

    document.addEventListener('click', function (e) {
      var moreBtn = e.target.closest('[data-chat-more-btn]');
      if (moreBtn) {
        var wrap = moreBtn.closest('.chat-more-wrap');
        var menu = wrap ? wrap.querySelector('[data-chat-more-menu]') : null;
        if (menu) {
          var nextHidden = !menu.hidden;
          document.querySelectorAll('[data-chat-more-menu]').forEach(function (m) { m.hidden = true; });
          menu.hidden = nextHidden;
          moreBtn.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
        }
        return;
      }
      var markUnreadBtn = e.target.closest('[data-mark-unread]');
      if (markUnreadBtn) {
        document.querySelectorAll('[data-chat-more-menu]').forEach(function (m) { m.hidden = true; });
        var partner = chatPartnerName ? chatPartnerName.textContent.trim() : '';
        document.querySelectorAll('[data-sb-room-item]').forEach(function (room) {
          if (partner && room.textContent.indexOf(partner) !== -1) {
            room.setAttribute('data-sb-status', 'unread');
          }
        });
        if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
          window.SiRuangApp.toast('Room chat ditandai belum dibaca.');
        }
        return;
      }
      if (!e.target.closest('.chat-more-wrap')) {
        document.querySelectorAll('[data-chat-more-menu]').forEach(function (m) { m.hidden = true; });
      }
    });

    var adminModal = document.getElementById('user-admin-modal');
    var adminOpenBtns = document.querySelectorAll('[data-open-admin-search]');
    var adminCloseBtn = document.getElementById('adm-close-btn');
    adminOpenBtns.forEach(function (b) {
      b.addEventListener('click', function () { if (adminModal) adminModal.hidden = false; });
    });
    if (adminCloseBtn) adminCloseBtn.addEventListener('click', function () { if (adminModal) adminModal.hidden = true; });
    if (adminModal) {
      adminModal.addEventListener('click', function (e) {
        if (e.target === adminModal) adminModal.hidden = true;
        var pick = e.target.closest('[data-pick-partner]');
        if (pick) {
          adminModal.hidden = true;
          if (chatPartnerName) chatPartnerName.textContent = pick.getAttribute('data-pick-partner');
          switchDashTab('chat');
        }
      });
    }

    document.addEventListener('click', function (e) {
      var aiBtn = e.target.closest('[data-ai-toggle]');
      if (aiBtn) {
        var track = aiBtn.querySelector('[data-ai-track]');
        var isOn = aiBtn.getAttribute('data-ai-on') !== 'false';
        isOn = !isOn;
        aiBtn.setAttribute('data-ai-on', String(isOn));
        if (track) {
          track.style.background = isOn ? '#38BDF8' : 'rgba(255,255,255,0.2)';
          track.style.justifyContent = isOn ? 'flex-end' : 'flex-start';
        }
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast(isOn ? 'Asisten AI diaktifkan (Simulasi).' : 'Asisten AI dinonaktifkan (Simulasi).');
        }
        return;
      }
      var btn = e.target.closest('[data-action-toast]');
      if (!btn) return;
      if (window.SiRuangUI) {
        window.SiRuangUI.showToast(btn.getAttribute('data-action-toast'));
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
  } else {
    initDashboard();
  }
})();

  document.addEventListener('click', (e) => {
    const checkinBtn = e.target.closest('[data-pj-checkin-btn]');
    if (checkinBtn) {
      const room = checkinBtn.getAttribute('data-pj-checkin-btn') || 'Ruangan';
      const card = checkinBtn.closest('[data-pj-checkin-card]');
      if (card) {
        const badge = card.querySelector('[data-pj-checkin-badge]');
        const win = card.querySelector('[data-pj-checkin-window]');
        const footer = card.querySelector('[data-pj-checkin-footer]');
        if (badge) badge.textContent = 'Sedang Digunakan';
        if (win) win.textContent = 'Sudah Check-in (Baru saja)';
        if (footer) {
          footer.innerHTML = '<div class="pj-checkin-done"><span>Presensi Sudah Dikonfirmasi (Ruangan Merah)</span></div>';
        }
      }
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast('Check-in berhasil! Ruangan ' + room + ' kini berstatus Sedang Digunakan.');
      }
    }

    const filterPill = e.target.closest('[data-pj-filter]');
    if (filterPill) {
      const status = filterPill.getAttribute('data-pj-filter') || 'all';
      document.querySelectorAll('[data-pj-filter]').forEach((p) => {
        p.classList.toggle('is-active', p === filterPill);
      });
      const q = (document.getElementById('pj-history-search')?.value || '').trim().toLowerCase();
      document.querySelectorAll('.pj-history-card').forEach((card) => {
        const st = card.getAttribute('data-status') || '';
        const text = card.getAttribute('data-search') || '';
        const matchStatus = status === 'all' || st === status;
        const matchSearch = !q || text.includes(q);
        card.style.display = matchStatus && matchSearch ? '' : 'none';
      });
    }
  });

  const pjSearch = document.getElementById('pj-history-search');
  if (pjSearch) {
    pjSearch.addEventListener('input', () => {
      const activePill = document.querySelector('[data-pj-filter].is-active');
      const status = activePill ? activePill.getAttribute('data-pj-filter') : 'all';
      const q = pjSearch.value.trim().toLowerCase();
      document.querySelectorAll('.pj-history-card').forEach((card) => {
        const st = card.getAttribute('data-status') || '';
        const text = card.getAttribute('data-search') || '';
        const matchStatus = status === 'all' || st === status;
        const matchSearch = !q || text.includes(q);
        card.style.display = matchStatus && matchSearch ? '' : 'none';
      });
    });
  }

  document.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-ad-switch]');
    if (sw) {
      sw.classList.toggle('is-on');
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast('Hak akses role diperbarui (Simulasi).');
      }
    }

    const accTab = e.target.closest('[data-ad-acc-tab]');
    if (accTab) {
      const target = accTab.getAttribute('data-ad-acc-tab');
      document.querySelectorAll('[data-ad-acc-tab]').forEach((b) => b.classList.toggle('is-active', b === accTab));
      document.querySelectorAll('[data-ad-acc-panel]').forEach((p) => {
        p.hidden = p.getAttribute('data-ad-acc-panel') !== target;
      });
    }

    const delModeBtn = e.target.closest('#sb-delete-mode-btn');
    if (delModeBtn) {
      const bar = document.getElementById('sb-delete-bar');
      const isActive = bar ? !bar.hidden : false;
      if (bar) bar.hidden = isActive;
      document.querySelectorAll('[data-sb-room-item]').forEach((room) => {
        let cb = room.querySelector('.sb-room-check');
        if (!isActive) {
          if (!cb) {
            cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.className = 'sb-room-check';
            cb.addEventListener('click', (ev) => ev.stopPropagation());
            cb.addEventListener('change', () => {
              const count = document.querySelectorAll('.sb-room-check:checked').length;
              const lbl = document.getElementById('sb-delete-count');
              if (lbl) lbl.textContent = count + ' dipilih';
            });
            room.prepend(cb);
          }
        } else if (cb) {
          cb.remove();
        }
      });
    }

    const delConfirm = e.target.closest('#sb-delete-confirm-btn');
    if (delConfirm) {
      let removed = 0;
      document.querySelectorAll('.sb-room-check:checked').forEach((cb) => {
        const room = cb.closest('[data-sb-room-item]');
        if (room) {
          room.remove();
          removed++;
        }
      });
      const countEl = document.getElementById('sb-room-count');
      if (countEl) countEl.textContent = String(document.querySelectorAll('[data-sb-room-item]').length);
      const lbl = document.getElementById('sb-delete-count');
      if (lbl) lbl.textContent = '0 dipilih';
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast(removed + ' percakapan dihapus.');
      }
    }
  });

  document.addEventListener('click', (e) => {
    const selAll = e.target.closest('#sb-select-all-btn');
    if (selAll) {
      const checks = Array.from(document.querySelectorAll('.sb-room-check'));
      const allChecked = checks.length > 0 && checks.every((c) => c.checked);
      checks.forEach((c) => { c.checked = !allChecked; });
      const count = document.querySelectorAll('.sb-room-check:checked').length;
      const lbl = document.getElementById('sb-delete-count');
      if (lbl) lbl.textContent = String(count);
      selAll.textContent = !allChecked ? 'Batal Semua' : 'Pilih Semua';
    }
    const cancelDel = e.target.closest('#sb-delete-cancel-btn');
    if (cancelDel) {
      const bar = document.getElementById('sb-delete-bar');
      if (bar) bar.hidden = true;
      document.querySelectorAll('.sb-room-check').forEach((c) => c.remove());
    }
  });

  const relasiCheckAll = document.getElementById('relasi-check-all');
  const updateRelasiCount = () => {
    const checked = document.querySelectorAll('.relasi-row-check:checked').length;
    const pill = document.getElementById('relasi-selected-pill');
    const bulkBtn = document.getElementById('relasi-bulk-del');
    if (pill) pill.textContent = checked + ' baris dipilih';
    if (bulkBtn) bulkBtn.hidden = checked === 0;
  };
  if (relasiCheckAll) {
    relasiCheckAll.addEventListener('change', () => {
      document.querySelectorAll('.relasi-row-check').forEach((c) => {
        c.checked = relasiCheckAll.checked;
      });
      updateRelasiCount();
    });
  }
  document.addEventListener('change', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('relasi-row-check')) {
      updateRelasiCount();
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-bless-modal]')) {
      const m = document.getElementById('admin-bless-modal');
      if (m) m.hidden = false;
    }
    if (e.target.closest('[data-close-bless-modal]') || (e.target.id === 'admin-bless-modal')) {
      const m = document.getElementById('admin-bless-modal');
      if (m) m.hidden = true;
    }
    const targetBtn = e.target.closest('[data-bless-target]');
    if (targetBtn) {
      const mode = targetBtn.getAttribute('data-bless-target');
      document.querySelectorAll('[data-bless-target]').forEach((b) => {
        b.classList.toggle('is-active', b === targetBtn);
      });
      const picker = document.getElementById('bless-user-picker');
      if (picker) picker.hidden = mode !== 'specific_users';
    }
    const tplBtn = e.target.closest('[data-bless-template]');
    if (tplBtn) {
      const input = document.getElementById('bless-msg-input');
      if (input) input.value = tplBtn.getAttribute('data-bless-template') || '';
    }
    if (e.target.closest('#bless-file-clear')) {
      const fileInput = document.getElementById('bless-file-input');
      const fileLabel = document.getElementById('bless-file-label');
      const clearBtn = document.getElementById('bless-file-clear');
      const preview = document.getElementById('bless-file-preview');
      if (fileInput) fileInput.value = '';
      if (fileLabel) fileLabel.textContent = 'Lampirkan File';
      if (clearBtn) clearBtn.hidden = true;
      if (preview) { preview.hidden = true; preview.innerHTML = ''; }
    }
    if (e.target.closest('#bless-submit-btn')) {
      const m = document.getElementById('admin-bless-modal');
      if (m) m.hidden = true;
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast('Pengumuman Bless Chat berhasil dikirim (Simulasi)!');
      }
    }
  });

  document.getElementById('bless-user-search')?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('#bless-user-picker .bless-user-row').forEach((row) => {
      row.style.display = !q || row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });

  document.getElementById('bless-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    const fileLabel = document.getElementById('bless-file-label');
    const clearBtn = document.getElementById('bless-file-clear');
    const preview = document.getElementById('bless-file-preview');
    if (!file) return;
    if (fileLabel) fileLabel.textContent = 'Ganti File';
    if (clearBtn) clearBtn.hidden = false;
    if (preview) {
      preview.hidden = false;
      preview.textContent = 'File dipilih: ' + file.name;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const m = document.getElementById('admin-bless-modal');
      if (m && !m.hidden) m.hidden = true;
    }
  });

  document.addEventListener('click', (e) => {
    const dosTab = e.target.closest('[data-dos-tab]');
    if (dosTab) {
      const target = dosTab.getAttribute('data-dos-tab');
      document.querySelectorAll('[data-dos-tab]').forEach((b) => b.classList.toggle('is-active', b === dosTab));
      document.querySelectorAll('[data-dos-panel]').forEach((p) => {
        p.hidden = p.getAttribute('data-dos-panel') !== target;
      });
    }
    const appBtn = e.target.closest('[data-dos-approve]');
    if (appBtn) {
      const wrap = appBtn.closest('[data-dos-actions]');
      if (wrap) wrap.innerHTML = '<span class="dos-pill is-ok">Disetujui ✓</span>';
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast('Permohonan disetujui dan diteruskan ke Admin.');
      }
    }
    const rejBtn = e.target.closest('[data-dos-reject]');
    if (rejBtn) {
      const wrap = rejBtn.closest('[data-dos-actions]');
      if (wrap) wrap.innerHTML = '<span class="dos-pill is-no">Ditolak</span>';
      if (window.SiRuangApp && typeof window.SiRuangApp.toast === 'function') {
        window.SiRuangApp.toast('Permohonan ditolak. Notifikasi dikirim ke PJ Kelas.');
      }
    }
  });

  const dosSearch = document.getElementById('dos-approval-search');
  if (dosSearch) {
    dosSearch.addEventListener('input', () => {
      const q = dosSearch.value.trim().toLowerCase();
      document.querySelectorAll('.dos-item-card').forEach((card) => {
        const text = card.getAttribute('data-search') || '';
        card.style.display = !q || text.includes(q) ? '' : 'none';
      });
    });
  }

  function filterAdminAccounts() {
    const q = (document.getElementById('ad-acc-search')?.value || '').trim().toLowerCase();
    const roleVal = document.getElementById('ad-acc-role-filter')?.value || 'ALL';
    const activePanel = document.querySelector('[data-ad-acc-panel]:not([hidden])');
    if (!activePanel) return;
    activePanel.querySelectorAll('.ad-acc-row').forEach((row) => {
      const matchQ = !q || row.textContent.toLowerCase().includes(q);
      const matchRole = roleVal === 'ALL' || row.getAttribute('data-role') === roleVal;
      const matchMore = ['prodi', 'angkatan', 'kelas'].every((key) => {
        const val = document.getElementById('acc-' + key)?.value;
        return !val || row.dataset[key] === val;
      });
      const show = matchQ && matchRole && matchMore;
      row.style.display = show ? '' : 'none';
    });
  }
  document.getElementById('ad-acc-search')?.addEventListener('input', filterAdminAccounts);
  ['ad-acc-role-filter', 'acc-prodi', 'acc-angkatan', 'acc-kelas'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', filterAdminAccounts);
  });
  document.addEventListener('change', (e) => {
    if (!e.target.matches('.acc-check, #acc-check-all')) return;
    const boxes = document.querySelectorAll('.acc-check');
    if (e.target.id === 'acc-check-all') boxes.forEach((c) => { c.checked = e.target.checked; });
    const pill = document.getElementById('acc-selected');
    if (pill) pill.textContent = document.querySelectorAll('.acc-check:checked').length + ' dipilih';
  });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-ad-acc-tab]')) {
      const isPending = e.target.closest('[data-ad-acc-tab]').getAttribute('data-ad-acc-tab') === 'pending';
      const titleEl = document.getElementById('ad-acc-list-title');
      if (titleEl) titleEl.textContent = isPending ? 'Menunggu persetujuan admin' : 'Daftar pengguna sistem';
      setTimeout(filterAdminAccounts, 0);
    }
    const bkPill = e.target.closest('[data-ad-bk-filter]');
    if (bkPill) {
      document.querySelectorAll('[data-ad-bk-filter]').forEach((b) => b.classList.toggle('is-active', b === bkPill));
      filterAdminBookings();
    }
  });

  function filterAdminBookings() {
    const activePill = document.querySelector('[data-ad-bk-filter].is-active');
    const st = activePill ? activePill.getAttribute('data-ad-bk-filter') : 'ALL';
    const q = (document.getElementById('ad-bk-search')?.value || '').trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll('.ad-bk-row').forEach((row) => {
      const matchSt = st === 'ALL' || row.getAttribute('data-status') === st;
      const matchQ = !q || row.textContent.toLowerCase().includes(q);
      const show = matchSt && matchQ;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    const cnt = document.getElementById('ad-bk-count');
    if (cnt) cnt.textContent = visible + ' pengajuan ditemukan';
  }
  document.getElementById('ad-bk-search')?.addEventListener('input', filterAdminBookings);

  function filterSiakad() {
    const day = document.getElementById('ad-siakad-day-filter')?.value || 'ALL';
    const q = (document.getElementById('ad-siakad-search')?.value || '').trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll('.ad-siakad-row').forEach((row) => {
      const matchDay = day === 'ALL' || row.getAttribute('data-hari') === day;
      const matchQ = !q || row.textContent.toLowerCase().includes(q);
      const show = matchDay && matchQ;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    const cnt = document.getElementById('ad-siakad-count');
    if (cnt) cnt.textContent = visible + ' Jadwal';
  }
  document.getElementById('ad-siakad-day-filter')?.addEventListener('change', filterSiakad);
  document.getElementById('ad-siakad-search')?.addEventListener('input', filterSiakad);

  const relasiSearch = document.getElementById('ad-relasi-search');
  if (relasiSearch) {
    const prodi = document.getElementById('rt-prodi');
    const angkatan = document.getElementById('rt-angkatan');
    const filterRelasi = () => {
      const q = relasiSearch.value.trim().toLowerCase();
      document.querySelectorAll('[data-dash-panel="relasi-mk"] tbody tr').forEach((tr) => {
        const show = tr.textContent.toLowerCase().includes(q)
          && (!prodi.value || tr.dataset.prodi === prodi.value)
          && (!angkatan.value || tr.dataset.angkatan === angkatan.value);
        tr.style.display = show ? '' : 'none';
      });
    };
    relasiSearch.addEventListener('input', filterRelasi);
    prodi.addEventListener('change', filterRelasi);
    angkatan.addEventListener('change', filterRelasi);
  }