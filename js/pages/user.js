(function () {
  function initUserDashboard() {
    var data = window.SiRuangDashboardData;
    if (!data || !data.userChatRooms) return;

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
        railTooltip.innerHTML =
          '<p class="sb-rail-tip-eyebrow">ROOM CHAT</p>' +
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

    var railPushBtn = document.querySelector('[data-rail-push-trigger]');
    if (railPushBtn) {
      railPushBtn.addEventListener('click', function () {
        var mainPush = document.getElementById('sb-push-btn');
        if (mainPush) mainPush.click();
      });
    }

    var rooms = data.userChatRooms;
    var activeRoomKey = 'admin_unj';

    var homePanel = document.getElementById('user-panel-home');
    var chatPanel = document.getElementById('user-panel-chat');
    var profilePanel = document.getElementById('user-panel-profile');

    var chatHeaderName = document.getElementById('uch-name');
    var chatHeaderBadge = document.getElementById('uch-badge');
    var chatHeaderAvatar = document.getElementById('uch-avatar');
    var chatDatePill = document.getElementById('ucm-date-pill');
    var chatMessagesEl = document.getElementById('ucm-messages');
    var chatForm = document.getElementById('uci-form');
    var chatInput = document.getElementById('uci-input');
    var chatCloseBtn = document.getElementById('uch-close-btn');
    var chatSearchBtn = document.getElementById('uch-search-btn');

    var roomCards = document.querySelectorAll('[data-chat-room]');
    var dashTriggers = document.querySelectorAll('[data-user-view]');
    var navHistory = ['home'];

    function applyUserView(view) {
      if ((view === 'denah' || view === 'chatlist') && window.SiRuangMobileNav && typeof window.SiRuangMobileNav.showPanel === 'function') {
        window.SiRuangMobileNav.showPanel(view);
        return;
      }
      if (homePanel) homePanel.hidden = view !== 'home';
      if (chatPanel) chatPanel.hidden = view !== 'chat';
      if (profilePanel) profilePanel.hidden = view !== 'profile';
      document.querySelectorAll('.mn-mobile-panel').forEach(function (mp) { mp.hidden = true; });
      document.body.classList.toggle('is-chat-open', view === 'chat');
      document.body.classList.toggle('is-subview-open', view !== 'home');
      var topbar = document.querySelector('.dash-topbar');
      if (topbar) topbar.hidden = (view !== 'home');

      document.querySelectorAll('[data-user-view]').forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-user-view') === view);
      });
      if (view !== 'chat') {
        roomCards.forEach(function (c) { c.classList.remove('is-active'); });
      }
      if (window.SiRuangMobileNav && typeof window.SiRuangMobileNav.syncTab === 'function') {
        window.SiRuangMobileNav.syncTab(view);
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

    function showPanel(view, skipHistoryPush) {
      applyUserView(view);
      pushNavView(view, skipHistoryPush);
    }

    function goNavBack() {
      if (navHistory.length > 1) {
        navHistory.pop();
        var prev = navHistory[navHistory.length - 1] || 'home';
        applyUserView(prev);
        return;
      }
      applyUserView('home');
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
        applyUserView(prev);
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
      var denahLink = e.target.closest('a[href*="denah/"]');
      if (denahLink) {
        try {
          sessionStorage.setItem('siruang_return_url', window.location.href);
        } catch (err) {}
      }
    });

    if (window.location.hash && window.location.hash.indexOf('#view=') === 0) {
      var initUserView = decodeURIComponent(window.location.hash.slice(6));
      if (initUserView && initUserView !== 'home') {
        setTimeout(function () {
          applyUserView(initUserView);
          navHistory = ['home', initUserView];
        }, 0);
      }
    }

    function renderMessages(roomKey) {
      var room = rooms[roomKey];
      if (!room || !chatMessagesEl) return;
      if (chatHeaderName) chatHeaderName.textContent = room.name;
      if (chatHeaderBadge) chatHeaderBadge.textContent = room.badge;
      if (chatHeaderAvatar) chatHeaderAvatar.src = room.avatar;
      if (chatDatePill) chatDatePill.textContent = room.label;

      var html = '<div id="ucm-date-pill" class="user-chat-date-pill">' + room.label + '</div>';
      room.messages.forEach(function (m) {
        var isMe = m.sender === 'user';
        var check = isMe
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#588CBC" stroke-width="2.4"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>'
          : '';
        html +=
          '<div class="user-msg-row ' + (isMe ? 'user-msg-row--me' : 'user-msg-row--other') + '">' +
            '<div class="user-msg-bubble ' + (isMe ? 'user-msg-bubble--me' : 'user-msg-bubble--other') + '">' +
              '<div>' + m.text + '</div>' +
              '<div class="user-msg-meta"><span>' + m.time + '</span>' + check + '</div>' +
            '</div>' +
          '</div>';
      });
      chatMessagesEl.innerHTML = html;
      chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
    }

    function openChatRoom(roomKey) {
      if (!rooms[roomKey]) return;
      activeRoomKey = roomKey;
      showPanel('chat');
      roomCards.forEach(function (c) {
        var match = c.getAttribute('data-chat-room') === roomKey;
        c.classList.toggle('is-active', match);
        if (match) {
          var badge = c.querySelector('.sb-room-unread-badge');
          if (badge) badge.remove();
          var prev = c.querySelector('.sb-room-preview');
          if (prev) prev.classList.remove('is-unread');
        }
      });
      renderMessages(roomKey);
    }

    roomCards.forEach(function (card) {
      card.addEventListener('click', function () {
        openChatRoom(card.getAttribute('data-chat-room'));
      });
    });

    dashTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (btn.hasAttribute('data-nav-back')) return;
        var v = btn.getAttribute('data-user-view');
        if (v === 'chat') {
          openChatRoom(activeRoomKey);
        } else {
          showPanel(v);
        }
      });
    });

    if (chatCloseBtn) {
      chatCloseBtn.addEventListener('click', function () {
        goNavBack();
      });
    }

    if (chatSearchBtn) {
      chatSearchBtn.addEventListener('click', function () {
        if (window.SiRuangUI) window.SiRuangUI.showToast('Fitur cari pesan (tampilan statis).');
      });
    }

    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var txt = chatInput.value.trim();
        if (!txt) return;
        var now = new Date();
        var hh = String(now.getHours()).padStart(2, '0');
        var mm = String(now.getMinutes()).padStart(2, '0');
        var room = rooms[activeRoomKey];
        room.messages.push({ sender: 'user', text: txt, time: hh + ':' + mm });
        chatInput.value = '';
        renderMessages(activeRoomKey);

        setTimeout(function () {
          room.messages.push({
            sender: 'admin',
            text: 'Terima kasih atas pesannya! Ini adalah balasan simulasi dari ' + room.name + '.',
            time: hh + ':' + mm,
          });
          if (activeRoomKey === room.id) renderMessages(activeRoomKey);
        }, 500);
      });
    }

    var searchInput = document.getElementById('dash-room-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var q = searchInput.value.trim().toLowerCase();
        document.querySelectorAll('.denah-photo-card').forEach(function (card) {
          card.style.display = !q || card.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
        });
      });
    }

    var pushBtn = document.getElementById('sb-push-btn');
    if (pushBtn) {
      pushBtn.addEventListener('click', function () {
        var active = pushBtn.classList.toggle('is-active');
        pushBtn.innerHTML = active ? 'Notifikasi Aktif (Nonaktifkan)' : 'Aktifkan Notifikasi';
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast(active ? 'Notifikasi diaktifkan (Simulasi).' : 'Notifikasi dinonaktifkan (Simulasi).');
        }
      });
    }

    var tplModal = document.getElementById('user-template-modal');
    var tplOpenBtns = document.querySelectorAll('[data-open-template]');
    var tplCloseBtn = document.getElementById('tpl-close-btn');
    var tplList = document.getElementById('tpl-list');

    if (tplList && data.templates) {
      tplList.innerHTML = data.templates
        .map(function (t) {
          return '<button type="button" class="user-modal-item" data-use-tpl="' + t.replace(/"/g, '&quot;') + '">' + t + '</button>';
        })
        .join('');
    }
    tplOpenBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (tplModal) tplModal.hidden = false;
      });
    });
    if (tplCloseBtn) {
      tplCloseBtn.addEventListener('click', function () {
        if (tplModal) tplModal.hidden = true;
      });
    }
    if (tplModal) {
      tplModal.addEventListener('click', function (e) {
        if (e.target === tplModal) tplModal.hidden = true;
        var item = e.target.closest('[data-use-tpl]');
        if (item) {
          tplModal.hidden = true;
          openChatRoom(activeRoomKey);
          if (chatInput) {
            chatInput.value = item.getAttribute('data-use-tpl');
            chatInput.focus();
          }
        }
      });
    }

    var adminModal = document.getElementById('user-admin-modal');
    var adminOpenBtn = document.querySelector('[data-open-admin-search]');
    var adminCloseBtn = document.getElementById('adm-close-btn');
    if (adminOpenBtn) {
      adminOpenBtn.addEventListener('click', function () {
        if (adminModal) adminModal.hidden = false;
      });
    }
    if (adminCloseBtn) {
      adminCloseBtn.addEventListener('click', function () {
        if (adminModal) adminModal.hidden = true;
      });
    }
    if (adminModal) {
      adminModal.addEventListener('click', function (e) {
        if (e.target === adminModal) adminModal.hidden = true;
        var pick = e.target.closest('[data-pick-room]');
        if (pick) {
          adminModal.hidden = true;
          openChatRoom(pick.getAttribute('data-pick-room'));
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUserDashboard);
  } else {
    initUserDashboard();
  }
})();
