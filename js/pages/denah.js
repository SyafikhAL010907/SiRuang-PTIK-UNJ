(function () {
  function initDenahFloor() {
    var root = document.getElementById('denah-floor-app');
    if (!root || !window.SiRuangRoomsData) return;

    var buildingKey = root.getAttribute('data-building') || 'sfd';
    var floorNum = Number(root.getAttribute('data-floor') || '3');
    var rooms = window.SiRuangRoomsData.getRoomsForFloor(buildingKey, floorNum);
    var selectedLabel = rooms[0].name;

    var svgs = window.SiRuangDenahSVGs || {};
    var exactSvg = svgs[buildingKey + '_' + floorNum] || '';

    var tabBtns = document.querySelectorAll('[data-denah-tab]');
    var panels = document.querySelectorAll('[data-denah-panel]');
    var svgBox = document.getElementById('denah-svg-container');
    var detailBox = document.getElementById('denah-room-detail');
    var fasilitasBody = document.getElementById('fasilitas-table-body');
    var jadwalBody = document.getElementById('jadwal-table-body');
    var bookingRoomSelect = document.getElementById('booking-room-select');
    var bookingForm = document.getElementById('denah-booking-form');

    function statusColor(status) {
      if (status === 'Tersedia') return { badge: 'status-badge--avail' };
      if (status === 'Dipesan') return { badge: 'status-badge--booked' };
      return { badge: 'status-badge--busy' };
    }

    function renderSvg() {
      if (!svgBox) return;
      if (exactSvg) {
        svgBox.innerHTML = exactSvg;
        var svgEl = svgBox.querySelector('svg');
        if (svgEl) {
          svgEl.style.width = '100%';
          svgEl.style.height = 'auto';
          svgEl.style.display = 'block';
        }

        var clickableRooms = svgBox.querySelectorAll('[role="button"], g[aria-label]');
        if (clickableRooms.length > 0 && !selectedLabel) {
          selectedLabel = clickableRooms[0].getAttribute('aria-label') || rooms[0].name;
        }
        clickableRooms.forEach(function (el) {
          el.style.cursor = 'pointer';
          el.addEventListener('click', function () {
            var label = el.getAttribute('aria-label') || el.textContent.trim() || rooms[0].name;
            selectedLabel = label;
            clickableRooms.forEach(function (item) {
              item.style.opacity = item === el ? '1' : '0.82';
            });
            renderDetail();
          });
        });
      }
    }

    function renderDetail() {
      if (!detailBox) return;

      var room = rooms[0];
      for (var i = 0; i < rooms.length; i++) {
        if (selectedLabel.indexOf(rooms[i].code) !== -1) {
          room = rooms[i];
          break;
        }
      }
      var st = statusColor(room.status);
      detailBox.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">' +
          '<h3 style="font-size:20px;font-weight:800;color:var(--color-primary)">' + selectedLabel + '</h3>' +
          '<span class="status-badge ' + st.badge + '">' + room.status + '</span>' +
        '</div>' +
        '<p style="font-size:14px;color:#64748b;font-weight:600;">Kapasitas: ' + room.capacity + ' Mahasiswa</p>' +
        '<div>' +
          '<p style="font-size:12px;font-weight:800;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;">Fasilitas</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            room.facilities.map(function (f) {
              return '<span style="padding:5px 10px;border-radius:9999px;background:#f1f5f9;font-size:12px;font-weight:700;color:#334155;">' + f + '</span>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div>' +
          '<p style="font-size:12px;font-weight:800;text-transform:uppercase;color:#94a3b8;margin-bottom:8px;">Jadwal Hari Ini</p>' +
          '<div style="display:flex;flex-direction:column;gap:8px;">' +
            room.schedule.map(function (s) {
              return '<div style="padding:10px 12px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;font-size:13px;">' +
                '<strong style="display:block;color:var(--color-primary);">' + s.time + ' — ' + s.course + '</strong>' +
                '<span style="color:#64748b;font-size:12px;">' + s.lecturer + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<button type="button" id="quick-book-room-btn" class="denah-btn-primary">Ajukan Booking Ruangan Ini</button>';

      var qBtn = document.getElementById('quick-book-room-btn');
      if (qBtn) {
        qBtn.addEventListener('click', function () {
          switchTab('booking');
        });
      }
    }

    function renderTablesAndSelect() {
      if (fasilitasBody) {
        fasilitasBody.innerHTML = rooms.map(function (r) {
          return '<tr><td><strong>' + r.name + '</strong></td><td>' + r.capacity + ' Kursi</td><td>' + r.facilities.join(', ') + '</td><td><span class="status-badge ' + statusColor(r.status).badge + '">' + r.status + '</span></td></tr>';
        }).join('');
      }
      if (jadwalBody) {
        var rows = [];
        rooms.forEach(function (r) {
          r.schedule.forEach(function (s) {
            rows.push('<tr><td><strong>' + r.code + '</strong></td><td>' + s.time + '</td><td>' + s.course + '</td><td>' + s.lecturer + '</td></tr>');
          });
        });
        jadwalBody.innerHTML = rows.join('');
      }
      if (bookingRoomSelect) {
        bookingRoomSelect.innerHTML = rooms.map(function (r) {
          return '<option value="' + r.code + '">' + r.name + ' (' + r.status + ')</option>';
        }).join('');
      }
    }

    function switchTab(tabName) {
      tabBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-denah-tab') === tabName);
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-denah-panel') !== tabName;
      });
    }

    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = btn.getAttribute('data-denah-tab');
        switchTab(t);
        history.replaceState(null, '', '#' + t);
      });
    });

    if (bookingForm) {
      bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var chosen = bookingRoomSelect ? bookingRoomSelect.value : selectedLabel;
        if (window.SiRuangUI) {
          window.SiRuangUI.showToast('Simulasi pengajuan booking untuk ' + chosen + ' berhasil dikirim!');
        }
        bookingForm.reset();
      });
    }

    renderSvg();
    renderDetail();
    renderTablesAndSelect();

    var hashTab = window.location.hash ? window.location.hash.slice(1) : 'denah';
    if (['denah', 'booking', 'fasilitas', 'jadwal'].indexOf(hashTab) !== -1) {
      switchTab(hashTab);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDenahFloor);
  } else {
    initDenahFloor();
  }
})();
