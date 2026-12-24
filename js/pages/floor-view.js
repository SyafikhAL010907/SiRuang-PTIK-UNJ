(function () {
  var PENJELASAN = {
    'PC workstation': 'Komputer berspesifikasi tinggi untuk pemrograman, basis data, dan simulasi. Satu unit per mahasiswa.',
    'Proyektor': 'Proyektor di depan ruangan untuk presentasi dosen dan demo layar saat praktikum.',
    'AC': 'Pendingin ruangan supaya perangkat tetap awet dan peserta nyaman sepanjang sesi.',
    'Whiteboard': 'Papan tulis putih untuk menjelaskan alur, diagram, dan diskusi kelompok.',
    'Wi-Fi': 'Jaringan nirkabel kampus di dalam ruangan untuk mengunduh bahan dan mengerjakan tugas daring.',
    'Trainer PLC': 'Perangkat latih PLC lengkap dengan modul input-output untuk belajar pemrograman ladder dan kontrol otomatis.',
    'Panel kontrol': 'Panel berisi kontaktor, relay, dan tombol untuk merapikan dan menguji sistem kontrol industri.',
    'Meja rapat': 'Meja besar yang muat banyak orang untuk rapat, bimbingan, dan diskusi kelompok.',
    'Layar presentasi': 'Layar besar di depan ruangan agar materi presentasi terlihat jelas dari semua kursi.',
    'Modul tegangan tinggi': 'Perangkat praktik pembangkitan dan pengujian tegangan tinggi dengan pengaman standar laboratorium.',
    'Alat ukur listrik': 'Multimeter, clamp meter, dan alat ukur lain untuk mengukur tegangan, arus, dan daya.',
    'Trainer mesin listrik': 'Modul motor, generator, dan trafo untuk praktikum karakteristik mesin listrik.',
    'Kit robot': 'Perangkat robot beserta aktuator dan rangka untuk dirakit, diprogram, dan diuji.',
    'Mikrokontroler & sensor': 'Papan mikrokontroler dan beragam sensor untuk membuat sistem yang bisa membaca dan merespons lingkungan.',
    'Arena uji robot': 'Area lantai bergaris dan berhalang untuk menguji gerak dan navigasi robot.',
    'Trainer sistem digital': 'Perangkat latih rangkaian logika, flip-flop, dan counter untuk praktikum sistem digital.',
    'Kit FPGA': 'Papan FPGA untuk merancang dan menjalankan rangkaian digital hasil rancangan sendiri.',
    'Osiloskop': 'Alat untuk melihat bentuk gelombang sinyal listrik secara langsung saat praktikum.',
    'Function generator': 'Pembangkit sinyal sinus, kotak, dan segitiga untuk menguji rangkaian analog.',
    'Power supply': 'Catu daya yang tegangannya bisa diatur untuk menyalakan rangkaian praktikum.',
    'Trainer telekomunikasi': 'Modul latih modulasi, demodulasi, dan sistem komunikasi untuk praktikum telekomunikasi.',
    'Spectrum analyzer': 'Alat untuk melihat sebaran frekuensi sinyal, berguna menganalisis pemancar dan kanal komunikasi.',
    'Kit antena': 'Beberapa jenis antena dan perlengkapan ukur untuk mempelajari pola radiasi dan propagasi.',
  };

  var HARI_KERJA = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  var BUKA = 8 * 60;
  var TUTUP = 17 * 60;

  function mnt(t) {
    var parts = (t || '08:00').split(':');
    return Number(parts[0]) * 60 + Number(parts[1]);
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function durasi(m) {
    return (m / 60).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jam';
  }
  function slotKosong(room, hari) {
    var out = [];
    var cur = BUKA;
    var list = (room.jadwal || []).filter(function (s) { return s.hari === hari; })
      .sort(function (a, b) { return a.mulai.localeCompare(b.mulai); });
    list.forEach(function (s) {
      if (mnt(s.mulai) > cur) out.push([cur, mnt(s.mulai)]);
      cur = Math.max(cur, mnt(s.selesai));
    });
    if (cur < TUTUP) out.push([cur, TUTUP]);
    return out;
  }
  function arah(dx, dy) {
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'timur' : 'barat') : (dy > 0 ? 'selatan' : 'utara');
  }
  function buildDirections(jalurMap, kode, nama) {
    var p = jalurMap && jalurMap[kode];
    if (!p || p.length < 4) return ['Ikuti garis putus-putus pada denah dari titik "You are here" menuju pintu ' + nama + '.'];
    var q = p.slice(1);
    var seg = [];
    for (var i = 1; i < q.length; i++) seg.push([q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]]);
    return seg.map(function (s, idx) {
      if (idx === 0) return 'Dari titik "You are here", jalan ke arah ' + arah(s[0], s[1]) + ' sampai lorong utama.';
      var b = seg[idx - 1];
      var belok = b[0] * s[1] - b[1] * s[0] > 0 ? 'kanan' : 'kiri';
      return idx === seg.length - 1
        ? 'Belok ' + belok + ', lalu masuk lewat pintu ' + nama + '.'
        : 'Belok ' + belok + ', susuri lorong ke arah ' + arah(s[0], s[1]) + '.';
    });
  }
  function fromMin(total) {
    return pad(Math.floor(total / 60)) + ':' + pad(total % 60);
  }
  function formatTanggalIndo(iso) {
    if (!iso) return 'Rabu, 23 Desember 2026';
    var d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function initFloor() {
    var data = window.SiRuangFloorData;
    if (!data) return;
    if (/^(le|ls)_/i.test(data.key || '')) {
      document.body.classList.add('is-lels-frame');
    }

    var mapWrap = document.getElementById('sfd3-map-wrap');
    var svgHolder = document.getElementById('sfd3-svg-holder');
    var hoverTip = document.getElementById('sfd3-hover-tip');
    var roomCardSlot = document.getElementById('sfd3-room-card-slot');
    var factCount = document.getElementById('sfd3-fact-count');
    var dateInput = document.getElementById('sfd3-date-input');

    var rfOverlay = document.getElementById('rf-overlay');
    var rfCloseBtn = document.getElementById('rf-close-btn');
    var rfEyebrow = document.getElementById('rf-eyebrow');
    var rfTitle = document.getElementById('rf-title');
    var rfBodyContent = document.getElementById('rf-body-content');
    var rfBackBtn = document.getElementById('rf-back-btn');
    var rfNextBtn = document.getElementById('rf-next-btn');
    var rfStepBtns = document.querySelectorAll('[data-rf-step]');
    var rfStepLines = document.querySelectorAll('[data-rf-line]');

    var selectedCode = null;
    var activeRoom = null;
    var currentStep = 1;
    var maxStep = 1;
    var activeDay = 'Senin';
    var activeFasIdx = 0;
    var mode3D = true;
    var selectedSks = 2;
    var startMin = 8 * 60;

    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

    var rooms = data.ruangan || [];
    var bookableCount = rooms.filter(function (r) { return r.bookable; }).length;
    if (factCount) factCount.textContent = bookableCount + ' ruangan';

    function findRoom(kode) {
      if (kode === 'R-02') {
        var r303 = rooms.find(function (r) { return r.kode === 'R.303'; });
        if (r303) return r303;
      }
      return rooms.find(function (r) { return r.kode === kode; }) || null;
    }

    function norm(str) {
      return (str || '')
        .toLowerCase()
        .replace(/&amp;/g, ' ')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
    }

    function matchRoomFromElement(el) {
      var raw = (el.getAttribute('aria-label') || el.textContent || '').trim();
      if (!raw) return null;
      var nRaw = norm(raw);
      var nCompact = nRaw.replace(/\s+/g, '');

      for (var i = 0; i < rooms.length; i++) {
        var r = rooms[i];
        var nKode = norm(r.kode);
        var nKodeCompact = nKode.replace(/\s+/g, '');
        var nNama = norm(r.nama);
        if (
          raw.indexOf(r.kode) !== -1 ||
          (nKodeCompact.length >= 3 && nCompact.indexOf(nKodeCompact) !== -1) ||
          (nNama.length >= 4 && nRaw.indexOf(nNama) !== -1) ||
          (nRaw.length >= 5 && nNama.indexOf(nRaw) !== -1)
        ) {
          return r;
        }
      }

      var numMatch = nRaw.match(/\b(\d{3}[a-z]?)\b/);
      if (numMatch) {
        var token = numMatch[1];
        for (var j = 0; j < rooms.length; j++) {
          var rk = norm(rooms[j].kode).replace(/\s+/g, '');
          var rn = norm(rooms[j].nama).replace(/\s+/g, '');
          if (rk.indexOf(token) !== -1 || rn.indexOf(token) !== -1) return rooms[j];
        }
      }

      var rawWords = nRaw.split(' ').filter(function (w) {
        return w.length >= 4 && ['ruang', 'laboratorium', 'kelas', 'kuliah', 'dan', 'untuk', 'gedung', 'toilet', 'staff', 'only', 'teknisi'].indexOf(w) === -1;
      });
      if (rawWords.length > 0) {
        var best = null;
        var bestScore = 0;
        for (var k = 0; k < rooms.length; k++) {
          var target = norm(rooms[k].nama + ' ' + rooms[k].kode);
          var score = 0;
          rawWords.forEach(function (w) { if (target.indexOf(w) !== -1) score++; });
          if (score > bestScore) { bestScore = score; best = rooms[k]; }
        }
        if (best && bestScore > 0) return best;
      }

      if (raw.indexOf('R-02') !== -1 || raw.indexOf('Meeting Room') !== -1) {
        return findRoom('R.303');
      }
      return null;
    }

    var currentBox = (Array.isArray(data.fullBox) ? data.fullBox : [0, 0, 1050, 635]).slice();
    var targetBox = currentBox.slice();
    var animRaf = null;
    function animateViewBox(svgEl) {
      if (!svgEl) return;
      var done = true;
      for (var i = 0; i < 4; i++) {
        var diff = targetBox[i] - currentBox[i];
        if (Math.abs(diff) > 0.5) { currentBox[i] += diff * 0.16; done = false; }
        else currentBox[i] = targetBox[i];
      }
      svgEl.setAttribute('viewBox', currentBox.map(function (n) { return n.toFixed(1); }).join(' '));
      if (!done) animRaf = requestAnimationFrame(function () { animateViewBox(svgEl); });
      else animRaf = null;
    }
    function setZoom(kode, svgEl) {
      var target = (kode && data.focusBoxes && data.focusBoxes[kode]) || data.fullBox || [0, 0, 1050, 635];
      targetBox = target.slice();
      if (!animRaf) animRaf = requestAnimationFrame(function () { animateViewBox(svgEl); });
    }

    var roomGroups = [];
    function renderFloatingCard() {
      roomGroups.forEach(function (rg) {
        rg.el.classList.toggle('is-selected', rg.kode === selectedCode);
      });
      if (!roomCardSlot) return;
      var r = selectedCode ? findRoom(selectedCode) : null;
      if (!r) { roomCardSlot.innerHTML = ''; return; }
      roomCardSlot.innerHTML =
        '<div class="sfd3-room-card">' +
          '<p class="sfd3-rc-code"><span aria-hidden="true">◂</span>' + r.kode + '</p>' +
          '<h3 class="sfd3-rc-name">' + r.nama + '</h3>' +
          '<p class="sfd3-rc-desc">' + (r.deskripsi || r.keterangan || '') + '</p>' +
          '<div class="sfd3-rc-pills">' +
            (r.kapasitas ? '<span class="sfd3-rc-pill">' + r.kapasitas + ' orang</span>' : '') +
            '<span class="sfd3-rc-pill">' + (r.bookable ? 'Dapat dibooking' : 'Fasilitas umum') + '</span>' +
          '</div>' +
          '<div class="sfd3-rc-actions">' +
            '<button type="button" id="sfd3-open-flow-btn" class="sfd3-rc-btn-primary"><span>Cek Jadwal Ruangan</span><span aria-hidden="true">→</span></button>' +
            '<button type="button" id="sfd3-reset-map-btn" class="sfd3-rc-btn-secondary">Denah Penuh</button>' +
          '</div>' +
        '</div>';
      document.getElementById('sfd3-open-flow-btn').addEventListener('click', function () {
        var keyParts = (data.key || 'sfd_8').split('_');
        var flr = data.floor || keyParts[1] || '8';
        window.location.href = './L' + encodeURIComponent(flr) + '/jadwal.html?room=' + encodeURIComponent(r.kode);
      });
      document.getElementById('sfd3-reset-map-btn').addEventListener('click', function () {
        selectedCode = null;
        setZoom(null, svgHolder.querySelector('svg'));
        renderFloatingCard();
      });
    }

    if (svgHolder && data.svgDark) {
      svgHolder.innerHTML = data.svgDark;
      var svgEl = svgHolder.querySelector('svg');
      if (svgEl) {
        svgEl.classList.add('sfd3-svg');
        svgEl.querySelectorAll('g[aria-label], [role="button"]').forEach(function (g) {
          var room = matchRoomFromElement(g);
          if (!room) return;
          g.setAttribute('data-room-group', room.kode);
          roomGroups.push({ el: g, kode: room.kode });
          g.style.cursor = 'pointer';
          g.addEventListener('mouseenter', function () {
            g.classList.add('is-hovered');
            if (!hoverTip) return;
            hoverTip.innerHTML =
              '<p class="sfd3-hover-eyebrow">RUANGAN</p>' +
              '<p class="sfd3-hover-name">' + room.nama + '</p>' +
              '<p class="sfd3-hover-meta">' + room.kode + ' · klik untuk zoom</p>';
            hoverTip.hidden = false;
          });
          g.addEventListener('mousemove', function (e) {
            if (!hoverTip || !mapWrap) return;
            var rect = mapWrap.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            hoverTip.style.left = x + 'px';
            hoverTip.style.top = y + 'px';
            hoverTip.style.transform = 'translate(' + (x > rect.width - 280 ? 'calc(-100% - 18px)' : '18px') + ', 18px)';
          });
          g.addEventListener('mouseleave', function () {
            g.classList.remove('is-hovered');
            if (hoverTip) hoverTip.hidden = true;
          });
          g.addEventListener('click', function () {
            selectedCode = room.kode;
            if (hoverTip) hoverTip.hidden = true;
            setZoom(room.kode, svgEl);
            renderFloatingCard();
          });
        });
      }
    }

    function renderJadwalStep() {
      var pos = function (m) { return ((m - BUKA) / (TUTUP - BUKA)) * 100 + '%'; };
      var axis = [8, 10, 12, 14, 16, 17].map(function (h) {
        return '<span style="left:' + pos(h * 60) + '">' + pad(h) + '</span>';
      }).join('');

      var rows = HARI_KERJA.map(function (h) {
        var bebas = slotKosong(activeRoom, h).reduce(function (a, s) { return a + s[1] - s[0]; }, 0);
        var blocks = (activeRoom.jadwal || []).filter(function (s) { return s.hari === h; }).map(function (s) {
          var w = ((mnt(s.selesai) - mnt(s.mulai)) / (TUTUP - BUKA)) * 100;
          return '<i class="rf-j-block" style="left:' + pos(mnt(s.mulai)) + ';width:' + w + '%"></i>';
        }).join('');
        var sisaTxt = bebas === TUTUP - BUKA ? 'Kosong' : bebas === 0 ? 'Penuh' : durasi(bebas) + ' kosong';
        return '<button type="button" data-jadwal-day="' + h + '" class="rf-j-row-grid rf-j-day-btn' + (h === activeDay ? ' is-active' : '') + '">' +
          '<span class="rf-j-day-label">' + h.slice(0, 3) + '</span>' +
          '<span class="rf-j-track">' + blocks + '</span>' +
          '<span class="rf-j-sisa">' + sisaTxt + '</span>' +
        '</button>';
      }).join('');

      var sesi = (activeRoom.jadwal || []).filter(function (s) { return s.hari === activeDay; })
        .sort(function (a, b) { return a.mulai.localeCompare(b.mulai); });
      var kosong = slotKosong(activeRoom, activeDay);

      var kosongHtml = kosong.length ? (
        '<p class="rf-j-kosong-label">Jam kosong</p><div class="rf-j-pills">' +
        kosong.map(function (s) { return '<span class="rf-j-pill">' + fromMin(s[0]) + ' – ' + fromMin(s[1]) + '</span>'; }).join('') +
        '</div>'
      ) : '';

      var sesiHtml = sesi.map(function (s) {
        return '<li class="rf-j-card">' +
          '<div class="rf-j-card-top">' +
            '<div><p class="rf-j-card-title">' + s.kegiatan + '</p><p class="rf-j-card-sub">' + s.kelas + ' · ' + s.prodi + '</p></div>' +
            '<span class="rf-j-card-badge">' + s.mulai + '–' + s.selesai + '</span>' +
          '</div>' +
          '<p class="rf-j-card-foot">Dosen ' + s.dosen + ' · PJ ' + s.pj + ' (' + s.kontak + ')</p>' +
        '</li>';
      }).join('');

      rfBodyContent.innerHTML =
        '<div class="rf-jadwal-grid">' +
          '<div>' +
            '<h3 class="rf-h3">Apakah ruangan ini kosong?</h3>' +
            '<p class="rf-p">Jam operasional Senin sampai Jumat, 08.00–17.00. Blok hitam berarti sudah terjadwal, garis putus-putus berarti kosong. Pilih hari untuk melihat detailnya.</p>' +
            '<div class="rf-j-table">' +
              '<div class="rf-j-row-grid"><span></span><div class="rf-j-axis">' + axis + '</div><span></span></div>' +
              rows +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h4 class="rf-j-detail-title">' + activeDay + '</h4>' +
            '<p class="rf-j-detail-sub">' + (sesi.length === 0 ? 'Tidak ada kelas. Ruangan kosong seharian.' : sesi.length + ' sesi terjadwal') + '</p>' +
            kosongHtml +
            '<ul class="rf-j-list">' + sesiHtml + '</ul>' +
          '</div>' +
        '</div>';

      rfBodyContent.querySelectorAll('[data-jadwal-day]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeDay = btn.getAttribute('data-jadwal-day');
          renderJadwalStep();
        });
      });
    }

    function ensureModelViewerScript() {
      if (document.querySelector('script[data-model-viewer]')) return;
      var s = document.createElement('script');
      s.type = 'module';
      s.setAttribute('data-model-viewer', '1');
      s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js';
      document.head.appendChild(s);
    }

    function renderFasilitasStep() {
      ensureModelViewerScript();
      var list = activeRoom.fasilitas || [];
      var activeFas = list[activeFasIdx] || list[0] || '';
      var has3D = true;

      var slotTitle = mode3D && has3D ? 'Model 3D ' + activeRoom.nama : 'Model 3D ' + activeFas;
      var slotCaption = mode3D && has3D
        ? 'Model 3D interaktif ' + activeRoom.nama + '. Putar, zoom, dan lihat tata letak ruangannya.'
        : 'Preview 3D interaktif menggunakan model ruangan Gedung SFD.';

      var accHtml = list.map(function (f, idx) {
        var open = !mode3D && idx === activeFasIdx;
        return '<li>' +
          '<button type="button" data-fas-idx="' + idx + '" class="rf-fas-acc-btn' + (open ? ' is-active' : '') + '">' +
            '<span class="rf-fas-acc-top"><span>' + f + '</span><span>' + (open ? '−' : '+') + '</span></span>' +
            (open ? '<span class="rf-fas-acc-desc">' + (PENJELASAN[f] || 'Tersedia untuk pengguna ruangan ini.') + '</span>' : '') +
          '</button>' +
        '</li>';
      }).join('');

      rfBodyContent.innerHTML =
        '<div class="rf-fas-grid">' +
          '<div>' +
            '<div class="rf-fas-3d-frame" id="room-3d-container" data-room-code="' + activeRoom.kode + '" style="padding:0;overflow:hidden;position:relative;">' +
              '<model-viewer src="../../../assets/3D/Ruang805SFD.glb" alt="' + slotTitle + '" camera-controls auto-rotate shadow-intensity="1" style="width:100%;height:100%;min-height:360px;background:#f8fafc;"></model-viewer>' +
            '</div>' +
            '<p class="rf-fas-caption">' + slotCaption + '</p>' +
          '</div>' +
          '<div>' +
            '<div class="rf-fas-head">' +
              '<h3 class="rf-h3">Apa saja isi ruangannya?</h3>' +
              (has3D ? '<button type="button" id="rf-toggle-3d" class="rf-fas-toggle' + (mode3D ? ' is-active' : '') + '">' + (mode3D ? '✓ 3D Ruangan Utuh (Aktif)' : 'Lihat 3D Ruangan Utuh') + '</button>' : '') +
            '</div>' +
            '<p class="rf-p" style="font-size:12px;">Muat sampai ' + (activeRoom.kapasitas || '-') + ' orang. Pilih fasilitas untuk melihat penjelasannya.</p>' +
            '<ul class="rf-fas-acc-list">' + accHtml + '</ul>' +
          '</div>' +
        '</div>';

      var toggleBtn = document.getElementById('rf-toggle-3d');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          mode3D = !mode3D;
          renderFasilitasStep();
        });
      }
      rfBodyContent.querySelectorAll('[data-fas-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFasIdx = Number(btn.getAttribute('data-fas-idx'));
          mode3D = false;
          renderFasilitasStep();
        });
      });
    }

    function renderLokasiStep() {
      var steps = buildDirections(data.jalur, activeRoom.kode, activeRoom.nama);
      var routeSvg = (data.lightRouteSvgs && data.lightRouteSvgs[activeRoom.kode]) || data.svgLight;

      rfBodyContent.innerHTML =
        '<div class="rf-lok-grid">' +
          '<div style="overflow:hidden;">' + routeSvg + '</div>' +
          '<div>' +
            '<h3 class="rf-h3">Ruangannya di mana?</h3>' +
            '<p class="rf-p">Garis putus-putus mengikuti lorong dari lobby lift dan berbelok sampai pintu ruangan.</p>' +
            '<dl class="rf-lok-dl">' +
              '<div class="rf-lok-box"><dt class="rf-lok-dt">Titik awal</dt><dd class="rf-lok-dd">Lobby Lift</dd></div>' +
              '<div class="rf-lok-box"><dt class="rf-lok-dt">Tujuan</dt><dd class="rf-lok-dd">' + activeRoom.kode + ' · ' + activeRoom.nama + '</dd></div>' +
            '</dl>' +
            '<ol class="rf-lok-steps">' +
              steps.map(function (t, i) {
                return '<li class="rf-lok-step-li"><span class="rf-lok-step-num">' + (i + 1) + '</span><span>' + t + '</span></li>';
              }).join('') +
            '</ol>' +
            '<p class="rf-p" style="margin-top:20px;font-style:italic;color:#565656;">Kalau jadwal, fasilitas, dan lokasinya sudah sesuai, lanjut ke booking.</p>' +
          '</div>' +
        '</div>';
    }

    function closeBookingStatusModal() {
      var existing = document.getElementById('bk-status-modal');
      if (existing) existing.remove();
    }

    function renderBookingStatus(info) {
      closeBookingStatusModal();
      var roomText = activeRoom.kode + ' · ' + activeRoom.nama;
      var tglLabel = formatTanggalIndo(info.tanggal);
      var waktuLabel = info.mulai + '–' + info.selesai + ' WIB · ' + info.sks + ' SKS';
      var checkSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
      var clockSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      var pinSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

      var modal = document.createElement('div');
      modal.id = 'bk-status-modal';
      modal.className = 'bk-status-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML =
        '<div class="bk-status-card">' +
          '<div class="bk-status-head">' +
            '<div class="bk-status-icon">' + clockSvg + '</div>' +
            '<div style="min-width:0;">' +
              '<h3 class="bk-status-title">Menunggu Persetujuan Dosen</h3>' +
              '<p class="bk-status-sub">Permohonan Anda sudah dikirim ke email ' + info.dosen + '. Halaman ini akan berubah otomatis begitu dosen memberi keputusan.</p>' +
            '</div>' +
          '</div>' +

          '<div class="bk-timeline-panel">' +
            '<p class="bk-timeline-label">Proses Peminjaman</p>' +
            '<ol>' +
              '<li class="bk-step-li"><span class="bk-step-line is-done"></span><span class="bk-step-dot">' + checkSvg + '</span><div><p class="bk-step-title">Pengajuan terkirim</p><p class="bk-step-desc">Permohonan dikirim ke email ' + info.dosen + '.</p></div></li>' +
              '<li class="bk-step-li"><span class="bk-step-line"></span><span class="bk-step-dot"><span class="bk-step-active"><i></i></span></span><div><p class="bk-step-title">Persetujuan dosen</p><p class="bk-step-desc">Menunggu ' + info.dosen + ' menyetujui lewat email.</p></div></li>' +
              '<li class="bk-step-li"><span class="bk-step-line"></span><span class="bk-step-dot"><span class="bk-step-num">3</span></span><div><p class="bk-step-title is-muted">Check-in PJ Kelas</p><p class="bk-step-desc">Email check-in dikirim ke PJ Kelas setelah dosen menyetujui.</p></div></li>' +
              '<li class="bk-step-li"><span class="bk-step-dot"><span class="bk-step-num">4</span></span><div><p class="bk-step-title is-muted">Ruangan digunakan</p><p class="bk-step-desc">Aktif setelah check-in dilakukan.</p></div></li>' +
            '</ol>' +
          '</div>' +

          '<div class="bk-next-box">' +
            '<p class="bk-next-title">Langkah berikutnya</p>' +
            '<p class="bk-next-desc">Dosen menerima email berisi tautan persetujuan satu klik. Setelah disetujui, email check-in otomatis dikirim ke PJ Kelas.</p>' +
          '</div>' +

          '<div class="bk-panel">' +
            '<div class="bk-info-row"><span class="bk-info-key">Ruangan</span><span class="bk-info-val">' + roomText + '</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Tanggal</span><span class="bk-info-val">' + tglLabel + '</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Waktu</span><span class="bk-info-val">' + waktuLabel + '</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Status di Denah</span><span class="bk-info-val" style="display:inline-flex;align-items:center;gap:6px;"><i style="width:8px;height:8px;border-radius:9999px;background:#fcd34d;display:inline-block;"></i>Dalam pengajuan</span></div>' +
          '</div>' +

          '<div class="bk-panel">' +
            '<div class="bk-info-row"><span class="bk-info-key">Pemohon (PJ Kelas)</span><span class="bk-info-val">' + info.nama + ' · ' + info.nim + '</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Kelas / Prodi</span><span class="bk-info-val">' + info.kelas + ' · ' + info.prodi + ' (' + info.angkatan + ')</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Mata Kuliah</span><span class="bk-info-val">' + info.matkul + '</span></div>' +
            '<div class="bk-info-row"><span class="bk-info-key">Dosen Pengampu</span><span class="bk-info-val">' + info.dosen + '</span></div>' +
          '</div>' +

          '<p class="bk-live-ind"><span class="bk-ping-wrap"><span class="bk-ping-ring"></span><span class="bk-ping-dot"></span></span>Status diperbarui otomatis secara langsung</p>' +

          '<div class="bk-status-actions">' +
            '<button type="button" id="bk-back-map-btn" class="rf-btn-outline" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">' + pinSvg + '<span>Lihat di Denah Lantai</span></button>' +
          '</div>' +
        '</div>';

      document.body.appendChild(modal);

      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeBookingStatusModal();
      });

      var backMapBtn = document.getElementById('bk-back-map-btn');
      if (backMapBtn) {
        backMapBtn.addEventListener('click', function () {
          closeBookingStatusModal();
          closeRoomFlow();
        });
      }
    }

    function renderBookingStep() {
      if (!activeRoom.bookable) {
        rfBodyContent.innerHTML =
          '<div class="rf-bk-wrap">' +
            '<div class="rf-bk-card">' +
              '<h3 class="rf-h3">' + activeRoom.nama + ' tidak bisa dibooking</h3>' +
              '<p class="rf-p">Ruangan ini merupakan fasilitas umum atau laboratorium khusus yang dikelola langsung oleh fakultas.</p>' +
            '</div>' +
          '</div>';
        return;
      }

      var endMin = startMin + selectedSks * 50;
      var sksHtml = [1, 2, 3, 4].map(function (s) {
        var jam = (s * 50 / 60).toFixed(1).replace('.', ',');
        return '<button type="button" data-sks="' + s + '" class="rf-bk-sks-btn' + (s === selectedSks ? ' is-active' : '') + '">' + s + ' SKS<br><small style="font-weight:500;opacity:0.8;">' + jam + ' jam</small></button>';
      }).join('');

      rfBodyContent.innerHTML =
        '<div class="rf-bk-wrap">' +
          '<h3 class="rf-h3">Booking ' + activeRoom.nama + '</h3>' +
          '<p class="rf-p" style="font-size:12px;">Data identitas terisi otomatis dari akun PJ Kelas (simulasi hardcode). Pilih tanggal, durasi SKS, dan jam mulai.</p>' +
          '<form id="rf-bk-form" style="margin-top:16px;">' +
            '<div class="rf-bk-grid">' +
              '<div><label class="rf-bk-label">Nama PJ Kelas</label><input type="text" readonly value="PJKelas" class="rf-bk-input rf-bk-input--ro" /></div>' +
              '<div><label class="rf-bk-label">NIM</label><input type="text" readonly value="1512625039" class="rf-bk-input rf-bk-input--ro" /></div>' +
              '<div><label class="rf-bk-label">Kelas / Angkatan</label><input type="text" readonly value="PTIK A · PTIK (2025)" class="rf-bk-input rf-bk-input--ro" /></div>' +
              '<div><label class="rf-bk-label">Program Studi</label><input type="text" readonly value="Pendidikan Teknik Informatika" class="rf-bk-input rf-bk-input--ro" /></div>' +
              '<div><label class="rf-bk-label">Mata Kuliah</label><input id="bk-matkul" type="text" required value="Pemrograman Web" class="rf-bk-input" /></div>' +
              '<div><label class="rf-bk-label">Dosen Pengampu</label><input id="bk-dosen" type="text" required value="Dosen 1" class="rf-bk-input" /></div>' +
              '<div><label class="rf-bk-label">Tanggal Peminjaman</label><input id="bk-tgl" type="date" required value="2026-12-23" class="rf-bk-input" /></div>' +
              '<div><label class="rf-bk-label">Durasi SKS</label><div class="rf-bk-sks-row">' + sksHtml + '</div></div>' +
            '</div>' +
            '<div style="margin-top:20px;padding:16px;border-radius:18px;border:1px solid #0D0D0D;background:#FFFFFF;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                '<span class="rf-bk-label" style="margin:0;">Jam Mulai &amp; Selesai</span>' +
                '<strong id="bk-time-readout" style="font-size:15px;color:#0D0D0D;">' + fromMin(startMin) + ' – ' + fromMin(endMin) + ' WIB</strong>' +
              '</div>' +
              '<input id="bk-slider" type="range" min="480" max="' + (1020 - selectedSks * 50) + '" step="10" value="' + startMin + '" class="sr-range" />' +
              '<div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#64748B;margin-top:4px;"><span>08:00</span><span>12:00</span><span>17:00</span></div>' +
            '</div>' +
            '<button type="submit" class="rf-btn-primary" style="width:100%;margin-top:20px;padding:14px;">Ajukan Peminjaman Ruangan</button>' +
          '</form>' +
        '</div>';

      rfBodyContent.querySelectorAll('[data-sks]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedSks = Number(btn.getAttribute('data-sks'));
          if (startMin + selectedSks * 50 > 1020) startMin = 1020 - selectedSks * 50;
          renderBookingStep();
        });
      });

      var slider = document.getElementById('bk-slider');
      var readout = document.getElementById('bk-time-readout');
      if (slider && readout) {
        slider.addEventListener('input', function () {
          startMin = Number(slider.value);
          readout.textContent = fromMin(startMin) + ' – ' + fromMin(startMin + selectedSks * 50) + ' WIB';
        });
      }

      var form = document.getElementById('rf-bk-form');
      if (form) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          renderBookingStatus({
            nama: 'PJKelas',
            nim: '1512625039',
            kelas: 'PTIK A',
            prodi: 'PTIK',
            angkatan: '2025',
            matkul: document.getElementById('bk-matkul').value || 'Pemrograman Web',
            dosen: document.getElementById('bk-dosen').value || 'Dosen 1',
            tanggal: document.getElementById('bk-tgl').value || '2026-12-23',
            mulai: fromMin(startMin),
            selesai: fromMin(startMin + selectedSks * 50),
            sks: selectedSks,
          });
        });
      }
    }

    function renderFlowStep() {
      if (!activeRoom || !rfBodyContent) return;
      rfStepBtns.forEach(function (btn) {
        var idx = Number(btn.getAttribute('data-rf-step'));
        btn.classList.toggle('is-active', idx === currentStep);
        btn.classList.toggle('is-done', idx < currentStep);
        btn.disabled = idx > maxStep;
        var circle = btn.querySelector('.rf-step-circle');
        if (circle) circle.textContent = idx < currentStep ? '✓' : String(idx + 1);
      });
      rfStepLines.forEach(function (line, i) { line.classList.toggle('is-done', i < currentStep); });

      if (rfBackBtn) rfBackBtn.textContent = currentStep === 1 ? 'Kembali ke denah' : 'Kembali';
      if (rfNextBtn) {
        if (currentStep >= 4) rfNextBtn.hidden = true;
        else {
          rfNextBtn.hidden = false;
          if (currentStep === 3 && !activeRoom.bookable) {
            rfNextBtn.disabled = true;
            rfNextBtn.textContent = 'Tidak bisa dibooking';
          } else {
            rfNextBtn.disabled = false;
            rfNextBtn.textContent = ['', 'Lanjut ke fasilitas', 'Lanjut ke lokasi', 'Lanjut ke booking'][currentStep];
          }
        }
      }

      if (currentStep === 1) renderJadwalStep();
      else if (currentStep === 2) renderFasilitasStep();
      else if (currentStep === 3) renderLokasiStep();
      else if (currentStep === 4) renderBookingStep();
    }

    function openRoomFlow(room) {
      activeRoom = room;
      currentStep = 1;
      maxStep = 1;
      activeDay = 'Senin';
      activeFasIdx = 0;
      mode3D = true;
      if (rfEyebrow) rfEyebrow.textContent = room.kode + ' · Lantai ' + data.floor + ' · ' + data.tower;
      if (rfTitle) rfTitle.textContent = room.nama;
      if (rfOverlay) rfOverlay.hidden = false;
      document.body.style.overflow = 'hidden';
      renderFlowStep();
    }

    function closeRoomFlow() {
      if (rfOverlay) rfOverlay.hidden = true;
      document.body.style.overflow = '';
    }

    if (rfCloseBtn) rfCloseBtn.addEventListener('click', closeRoomFlow);
    if (rfBackBtn) {
      rfBackBtn.addEventListener('click', function () {
        if (currentStep <= 1) closeRoomFlow();
        else { currentStep--; renderFlowStep(); }
      });
    }
    if (rfNextBtn) {
      rfNextBtn.addEventListener('click', function () {
        if (currentStep < 4) {
          currentStep++;
          maxStep = Math.max(maxStep, currentStep);
          renderFlowStep();
        }
      });
    }
    rfStepBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-rf-step'));
        if (idx === 0) closeRoomFlow();
        else if (idx <= maxStep) { currentStep = idx; renderFlowStep(); }
      });
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && rfOverlay && !rfOverlay.hidden) closeRoomFlow();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFloor);
  else initFloor();
})();
