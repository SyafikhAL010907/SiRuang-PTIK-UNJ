(function () {
  var NAV_H = 104;
  var TOP_Y = 40;
  var BOWL_R = 34;
  var FILLET_X = 14;
  var FILLET_Y = 8;
  var CORNER_R = 28;

  var ICONS = {
    home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    grid: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    map: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    msgSquare: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    sliders: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>',
    inbox: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>',
    user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    cpu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    building: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    hardhat: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h0"/><path d="M14 6h0a6 6 0 0 1 6 6v3"/></svg>',
    arrowUpRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    info: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#588CBC" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    doorClosed: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/></svg>',
    gradCap: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    shieldCheck: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    keyRound: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
    network: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    checkCheck: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    chevronRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    calCheck: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>',
    fileSheet: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/></svg>'
  };

  var ROLE_CONFIG = {
    admindev: {
      title: 'Admin Dev',
      sub: 'Admindev@gmail.com',
      items: [
        { id: 'home', label: 'Home', icon: 'grid' },
        { id: 'chatlist', label: 'Message', icon: 'msgSquare', badge: '2' },
        { id: 'managemen', label: 'Managemen', icon: 'sliders' },
        { id: 'denah', label: 'Denah', icon: 'map' },
        { id: 'profile', label: 'Profile', icon: 'user' }
      ]
    },
    dosen: {
      title: 'Dosen Pengampu',
      sub: 'Dashboard Dosen',
      items: [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'denah', label: 'Denah', icon: 'map' },
        { id: 'chatlist', label: 'Chat', icon: 'chat', badge: '1' },
        { id: 'approvals', label: 'Pengajuan', icon: 'inbox' },
        { id: 'profile', label: 'Profil', icon: 'user' }
      ]
    },
    pj: {
      title: 'PJKelas',
      sub: 'PJKelas@gmail.com',
      items: [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'denah', label: 'Denah', icon: 'map' },
        { id: 'checkin', label: 'Check-in', icon: 'calCheck' },
        { id: 'bookings', label: 'Booking', icon: 'cal' },
        { id: 'chatlist', label: 'Chat', icon: 'chat', badge: '1' },
        { id: 'profile', label: 'Profil', icon: 'user' }
      ]
    },
    user: {
      title: 'Mahasiswa',
      sub: 'Dashboard User',
      items: [
        { id: 'home', label: 'Home', icon: 'home' },
        { id: 'denah', label: 'Denah', icon: 'map' },
        { id: 'chatlist', label: 'Chat', icon: 'chat', badge: '1' },
        { id: 'profile', label: 'Profil', icon: 'user' }
      ]
    }
  };

  function buildPath(cx, w) {
    var rimL = cx - BOWL_R;
    var rimR = cx + BOWL_R;
    var fl = Math.max(0, Math.min(FILLET_X, rimL));
    var fr = Math.max(0, Math.min(FILLET_X, w - rimR));
    var rl = Math.max(0, Math.min(CORNER_R, rimL - fl));
    var rr = Math.max(0, Math.min(CORNER_R, w - rimR - fr));
    var dx = Math.sqrt(BOWL_R * BOWL_R - FILLET_Y * FILLET_Y);
    var plx = cx - dx, ply = TOP_Y + FILLET_Y;
    var prx = cx + dx, pry = TOP_Y + FILLET_Y;

    return [
      'M ' + rl + ',' + TOP_Y,
      'H ' + (rimL - fl),
      'Q ' + rimL + ',' + TOP_Y + ' ' + plx.toFixed(2) + ',' + ply.toFixed(2),
      'A ' + BOWL_R + ' ' + BOWL_R + ' 0 0 0 ' + prx.toFixed(2) + ',' + pry.toFixed(2),
      'Q ' + rimR + ',' + TOP_Y + ' ' + (rimR + fr) + ',' + TOP_Y,
      'H ' + (w - rr),
      'A ' + rr + ' ' + rr + ' 0 0 1 ' + w + ',' + (TOP_Y + rr),
      'V ' + (NAV_H - CORNER_R),
      'A ' + CORNER_R + ' ' + CORNER_R + ' 0 0 1 ' + (w - CORNER_R) + ',' + NAV_H,
      'H ' + CORNER_R,
      'A ' + CORNER_R + ' ' + CORNER_R + ' 0 0 1 0,' + (NAV_H - CORNER_R),
      'V ' + (TOP_Y + rl),
      'A ' + rl + ' ' + rl + ' 0 0 1 ' + rl + ',' + TOP_Y,
      'Z'
    ].join(' ');
  }

  function buildDenahCardsHtml() {
    var list = [
      {
        code: 'LE', name: 'Gedung L Rumpun Elektro',
        desc: 'Laboratorium, bengkel mekanik, studio gambar, dan ruang kuliah.',
        icon: ICONS.cpu, href: '../denah/le/index.html',
        image: '../../assets/PilihGedung/GedungLElektro.png',
        floors: ['Lantai 1', 'Lantai 2', 'Lantai 3', 'Lantai 4'],
        tag: 'Tersedia 4 Lantai'
      },
      {
        code: 'SFD', name: 'Gedung SFD Tower A',
        desc: 'Ruang kelas teori, auditorium mini, dan laboratorium terpadu.',
        icon: ICONS.building, href: '../denah/sfd/index.html',
        image: '../../assets/PilihGedung/GedungSFD.png',
        floors: ['Lantai 3', 'Lantai 8'],
        tag: 'Tersedia 2 Lantai'
      },
      {
        code: 'LS', name: 'Gedung L Rumpun Sipil',
        desc: 'Laboratorium struktur, material, hidrolika, dan ruang dosen.',
        icon: ICONS.hardhat, href: '../denah/ls/index.html',
        image: '../../assets/PilihGedung/GedungLSipil.png',
        floors: ['Lantai 1', 'Lantai 2', 'Lantai 3', 'Lantai 4'],
        tag: 'Segera Hadir'
      }
    ];
    return list.map(function (g) {
      var chips = g.floors.map(function (fl) {
        return '<span style="padding:4px 10px;border-radius:8px;background:#f8fafc;border:1px solid rgba(226,232,240,0.8);font-size:10px;font-weight:700;color:#334155;">' + fl + '</span>';
      }).join('');
      return '<div class="mn-denah-card">' +
        '<div class="mn-denah-banner">' +
          '<img src="' + g.image + '" alt="' + g.name + '" />' +
          '<div class="mn-denah-grad"></div>' +
          '<span class="mn-denah-tag">' + g.tag + '</span>' +
          '<div class="mn-denah-banner-info" style="display:flex;align-items:center;gap:8px;">' +
            '<div style="width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,0.2);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;">' + g.icon + '</div>' +
            '<h3 style="font-size:14px;font-weight:900;color:#fff;letter-spacing:-0.01em;">' + g.name + '</h3>' +
          '</div>' +
        '</div>' +
        '<div class="mn-denah-body">' +
          '<p style="font-size:11px;color:#64748b;font-weight:500;line-height:1.5;">' + g.desc + '</p>' +
          '<div class="mn-floor-chips">' + chips + '</div>' +
          '<a href="' + g.href + '" class="mn-consult-btn-primary" style="text-decoration:none;margin-top:4px;">' +
            '<span>Buka Denah ' + g.code + '</span>' + ICONS.arrowUpRight +
          '</a>' +
        '</div>' +
      '</div>';
    }).join('') +
      '<div style="background:rgba(255,255,255,0.95);border-radius:16px;border:1px solid #f1f5f9;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,0.04);">' +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">' + ICONS.info + '<h4 style="font-size:11px;font-weight:900;color:#1e293b;text-transform:uppercase;letter-spacing:0.06em;">Legenda Status Ruangan</h4></div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;font-size:10px;font-weight:600;color:#475569;">' +
          '<div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:9999px;background:#e2e8f0;border:1px solid #cbd5e1;"></span><span>Kelas Kosong</span></div>' +
          '<div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:9999px;background:#FFEB3B;border:1px solid #fcd34d;"></span><span>Dalam Pengajuan</span></div>' +
          '<div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:9999px;background:#E53935;"></span><span>Sedang Digunakan</span></div>' +
          '<div style="display:flex;align-items:center;gap:8px;"><span style="width:12px;height:12px;border-radius:9999px;background:#757575;"></span><span>Fasilitas Umum</span></div>' +
        '</div>' +
      '</div>';
  }

  function buildHomeDenahGridHtml() {
    return '' +
      '<div class="mn-denah-outer">' +
        '<div class="mn-denah-outer-head">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<span style="color:#183449;">' + ICONS.building + '</span>' +
            '<h3 style="font-size:13px;font-weight:900;color:#1e293b;text-transform:uppercase;letter-spacing:0.06em;">Denah Gedung</h3>' +
          '</div>' +
          '<span class="mn-denah-outer-pill">3 Gedung</span>' +
        '</div>' +
        '<div class="mn-denah-grid-list">' +
          '<a href="../denah/le/index.html" class="mn-denah-tile-card is-le">' +
            '<div class="mn-denah-tile-img"><img src="../../assets/PilihGedung/GedungLElektro.png" alt="Gedung L Rumpun Elektro" /></div>' +
            '<div class="mn-denah-tile-foot">' +
              '<div class="mn-denah-tile-icon is-le">' + ICONS.cpu + '</div>' +
              '<div style="flex:1;min-width:0;">' +
                '<span class="mn-denah-tile-badge is-le">LE</span>' +
                '<div style="font-size:12px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Gedung L Rumpun Elektro</div>' +
                '<div style="font-size:10px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Eksplorasi denah lantai Gedung LE</div>' +
              '</div>' +
              '<span style="color:#cbd5e1;font-weight:900;">›</span>' +
            '</div>' +
          '</a>' +
          '<a href="../denah/sfd/index.html" class="mn-denah-tile-card is-sfd">' +
            '<div class="mn-denah-tile-img"><img src="../../assets/PilihGedung/GedungSFD.png" alt="Gedung SFD Tower A" /></div>' +
            '<div class="mn-denah-tile-foot">' +
              '<div class="mn-denah-tile-icon is-sfd">' + ICONS.building + '</div>' +
              '<div style="flex:1;min-width:0;">' +
                '<span class="mn-denah-tile-badge is-sfd">SFD</span>' +
                '<div style="font-size:12px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Gedung SFD Tower A</div>' +
                '<div style="font-size:10px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Eksplorasi denah lantai Gedung SFD</div>' +
              '</div>' +
              '<span style="color:#cbd5e1;font-weight:900;">›</span>' +
            '</div>' +
          '</a>' +
          '<a href="../denah/ls/index.html" class="mn-denah-tile-card is-ls">' +
            '<div class="mn-denah-tile-img"><img src="../../assets/PilihGedung/GedungLSipil.png" alt="Gedung L Rumpun Sipil" /></div>' +
            '<div class="mn-denah-tile-foot">' +
              '<div class="mn-denah-tile-icon is-ls">' + ICONS.hardhat + '</div>' +
              '<div style="flex:1;min-width:0;">' +
                '<span class="mn-denah-tile-badge is-ls">LS</span>' +
                '<div style="font-size:12px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Gedung L Rumpun Sipil</div>' +
                '<div style="font-size:10px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Eksplorasi denah lantai Gedung LS</div>' +
              '</div>' +
              '<span style="color:#cbd5e1;font-weight:900;">›</span>' +
            '</div>' +
          '</a>' +
        '</div>' +
      '</div>';
  }

  function buildPjHomeHtml() {
    return '' +
      '<div class="mn-curved-head">' +
        '<div class="mn-curved-glow"></div>' +
        '<div class="mn-topbar-row">' +
          '<div class="mn-brand">' +
            '<div class="mn-brand-box"><img src="../../assets/LogoSiRuangPolos.png" alt="SiRuang" /></div>' +
            '<div><div class="mn-brand-title">SiRuang UNJ</div><div class="mn-brand-sub">Portal Mahasiswa</div></div>' +
          '</div>' +
          '<button type="button" class="mn-pill-profile" data-mn-jump="profile">' +
            '<span>PJKelas</span>' +
            '<img src="../../assets/LogoSiRuangPolos.png" alt="PJKelas" />' +
          '</button>' +
        '</div>' +
        '<div class="mn-eyebrow-row"><div class="mn-eyebrow-bar"></div><span class="mn-eyebrow-txt">User Dashboard</span></div>' +
        '<h1 class="mn-welcome-h1">Selamat Datang, <span>PJKelas!</span></h1>' +
        '<p class="mn-welcome-p">Tanyakan seputar perkuliahan dan ruangan kepada Admin, atau lihat denah gedung kampus di bawah ini.</p>' +
      '</div>' +
      '<div class="mn-stats-2x2">' +
        '<div class="mn-mini-stat"><div class="mn-mini-stat-icon is-sky">' + ICONS.building + '</div><div><div class="mn-s1">Total Ruangan</div><div class="mn-s2">48 <span class="mn-s3">ruang</span></div></div></div>' +
        '<div class="mn-mini-stat"><div class="mn-mini-stat-icon is-emerald">' + ICONS.grid + '</div><div><div class="mn-s1">Tersedia</div><div class="mn-s2">16 <span class="mn-s3">ruang</span></div></div></div>' +
        '<div class="mn-mini-stat"><div class="mn-mini-stat-icon is-rose">' + ICONS.doorClosed + '</div><div><div class="mn-s1">Dipakai</div><div class="mn-s2">32 <span class="mn-s3">ruang</span></div></div></div>' +
        '<div class="mn-mini-stat"><div class="mn-mini-stat-icon is-indigo">' + ICONS.cal + '</div><div><div class="mn-s1">Booking</div><div class="mn-s4">Belum Ada</div></div></div>' +
      '</div>' +
      '<div class="mn-sec-head"><div class="mn-sec-title">' + ICONS.chat + '<span>Konsultasi &amp; Chat</span></div><span class="mn-s5">2 Saluran</span></div>' +
      '<div class="mn-consult-card">' +
        '<div class="mn-s6">' +
          '<div class="mn-s7">' +
            '<div class="mn-s8"><img class="mn-s9" src="../../assets/LogoSiRuangPolos.png" alt="Admin UNJ" /></div>' +
            '<span class="mn-s10"></span>' +
          '</div>' +
          '<div class="mn-s11">' +
            '<div class="mn-s12">' +
              '<div class="mn-s13"><strong class="mn-s4">Admin UNJ</strong><span class="mn-s14">Helpdesk</span></div>' +
              '<span class="mn-s15">Aktif</span>' +
            '</div>' +
            '<div class="mn-s16">Konsultasi jadwal kuliah &amp; peminjaman ruangan</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="mn-consult-btn-primary" data-mn-open-chat="Admin UNJ"><span>Buka Chat Admin</span><span>→</span><span class="mn-s17">1</span></button>' +
      '</div>' +
      '<div class="mn-consult-card">' +
        '<div class="mn-s6">' +
          '<div class="mn-s7">' +
            '<div class="mn-s18">D1</div>' +
            '<span class="mn-s10"></span>' +
          '</div>' +
          '<div class="mn-s11">' +
            '<div class="mn-s12">' +
              '<div class="mn-s13"><strong class="mn-s4">Dosen</strong><span class="mn-s19">Dosen</span></div>' +
              '<span class="mn-s20">10:30</span>' +
            '</div>' +
            '<div class="mn-s16">Halo, ada yang bisa saya bantu terkait perkuliahan?</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="mn-consult-btn-demo" data-mn-open-chat="Dosen 1 (Dosen Pengampu)">' + ICONS.gradCap + '<span>Chat Dosen (Demo)</span></button>' +
      '</div>' +
      buildHomeDenahGridHtml();
  }

  function buildAdminMobileDenahHtml() {
    var list = [
      { href: '../denah/le/index.html', cls: 'is-le', code: 'LE', label: 'Gedung L Rumpun Elektro', desc: 'Eksplorasi denah lantai Gedung LE', icon: ICONS.cpu, badgeStyle: 'background:#eff6ff;color:#2563eb;', img: '../../assets/PilihGedung/GedungLElektro.png' },
      { href: '../denah/sfd/index.html', cls: 'is-sfd', code: 'SFD', label: 'Gedung SFD Tower A', desc: 'Eksplorasi denah lantai Gedung SFD', icon: ICONS.building, badgeStyle: 'background:rgba(88,140,188,0.1);color:#183449;', img: '../../assets/PilihGedung/GedungSFD.png' },
      { href: '../denah/ls/index.html', cls: 'is-ls', code: 'LS', label: 'Gedung L Rumpun Sipil', desc: 'Denah lantai Gedung LS (Segera Hadir)', icon: ICONS.hardhat, badgeStyle: 'background:#fff7ed;color:#ea580c;', img: '../../assets/PilihGedung/GedungLSipil.png' }
    ];
    return '<div class="mn-s21">' +
      '<h4 class="mn-s22">Denah Gedung</h4>' +
      '<div class="mn-denah-grid-list">' +
      list.map(function (g) {
        return '<a href="' + g.href + '" class="mn-ad-denah-card ' + g.cls + '">' +
          '<div class="mn-ad-denah-img"><img src="' + g.img + '" alt="' + g.label + '" /></div>' +
          '<div class="mn-s23">' +
            '<div class="mn-ad-denah-tile ' + g.cls + '">' + g.icon.replace('width="16" height="16"', 'width="22" height="22"') + '</div>' +
            '<div class="mn-s11">' +
              '<span style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:7px;font-weight:900;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:3px;' + g.badgeStyle + '">' + g.code + '</span>' +
              '<p class="mn-s24">' + g.label + '</p>' +
              '<p class="mn-s25">' + g.desc + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="mn-s26">' + ICONS.chevronRight + '</div>' +
        '</a>';
      }).join('') +
      '</div></div>';
  }

  /* Helper ukuran ikon SVG agar tidak perlu memanggil .replace() berulang */
  function icon(name, size) {
    var svg = ICONS[name] || '';
    if (!size) return svg;
    return svg.replace(/width="\d+" height="\d+"/, 'width="' + size + '" height="' + size + '"');
  }

  /* Membangun header melengkung Admin Dev (dipakai di Home, Denah, dan Daftar Chat) */
  function buildAdminHeader(subtitle, withAiCard) {
    var head =
      '<div class="mn-curved-head is-admin">' +
        '<div class="mn-curved-glow"></div>' +
        '<div class="mn-topbar-row">' +
          '<div class="mn-brand">' +
            '<img class="mn-s27" src="../../assets/LogoSiRuangPolos.png" alt="Logo UNJ" />' +
            '<div><div class="mn-brand-title mn-s28">Admin UNJ</div><div class="mn-brand-sub mn-s29">Admin 2026</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="mn-s30">' +
          '<h2 class="mn-s31">Selamat Datang, Admin SiRuang!</h2>' +
          '<p class="mn-s32">' + subtitle + '</p>' +
        '</div>' +
      '</div>';
    if (!withAiCard) return head;
    return '<div class="mn-admin-sticky-header">' +
      head +
      '<div class="mn-admin-float mn-s33">' +
        '<div class="mn-s34">' +
          '<div class="mn-s6">' +
            '<div class="mn-s35">' + icon('settings', 24) + '</div>' +
            '<div>' +
              '<p class="mn-s36">Sistem Pintar</p>' +
              '<h4 class="mn-s37">Auto-Response AI</h4>' +
              '<p class="mn-s38">Fitur belum tersedia</p>' +
            '</div>' +
          '</div>' +
          '<button class="mn-s39" type="button" data-ai-toggle aria-pressed="true"><span class="mn-s40"></span></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function buildAdminDevHomeHtml() {
    return '' +
      buildAdminHeader('Panel Informasi Dashboard', true) +
      '<button class="mn-s41" type="button" data-mn-jump="profile">' +
        '<img class="mn-s42" src="../../assets/LogoSiRuangPolos.png" alt="Admin SiRuang" />' +
        '<div class="mn-s11"><p class="mn-s4">Admin SiRuang</p><p class="mn-s16">Admindev@gmail.com</p></div>' +
        '<span class="mn-s43">' + icon('user', 16) + '</span>' +
      '</button>' +
      '<div class="mn-ad-stat-grid">' +
        '<div class="mn-ad-stat-card"><div class="mn-s44"><div class="mn-ad-stat-icon is-blue">' + ICONS.msgSquare + '</div><span class="mn-ad-stat-pill is-blue">Live</span></div><div><p class="mn-s45">Total Chat</p><h3 class="mn-s46">3</h3></div></div>' +
        '<div class="mn-ad-stat-card"><div class="mn-s44"><div class="mn-ad-stat-icon is-rose">' + ICONS.clock + '</div><span class="mn-ad-stat-pill is-rose">Pending</span></div><div><p class="mn-s45">Unread</p><h3 class="mn-s46">2</h3></div></div>' +
        '<div class="mn-ad-stat-card"><div class="mn-s44"><div class="mn-ad-stat-icon is-cyan">' + ICONS.checkCheck + '</div><span class="mn-ad-stat-pill is-cyan">Terbaca</span></div><div><p class="mn-s45">Reading</p><h3 class="mn-s46">1</h3></div></div>' +
        '<div class="mn-ad-stat-card"><div class="mn-s44"><div class="mn-ad-stat-icon is-indigo">' + ICONS.settings + '</div><span class="mn-ad-stat-pill is-indigo">Auto</span></div><div><p class="mn-s45">Sistem AI</p><h3 class="mn-s46">Aktif</h3></div></div>' +
        '<div class="mn-ad-stat-card is-span2"><div class="mn-s44"><div class="mn-ad-stat-icon is-amber">' + ICONS.search + '</div><span class="mn-ad-stat-pill is-amber">Live</span></div><div><p class="mn-s45">User Online</p><h3 class="mn-s46">3</h3></div></div>' +
      '</div>' +
      '<div class="mn-admin-black-card">' +
        '<div><h3 class="mn-s47">Manajemen Role Access</h3><p class="mn-s48">Kelola hak akses pengguna dan atur peran dalam sistem secara mudah dan aman.</p></div>' +
        '<div class="mn-admin-role-grid">' +
          '<button type="button" class="mn-admin-role-tile mn-s49" data-mn-jump-tab="role-access"><div class="mn-admin-role-icon">' + ICONS.shieldCheck + '</div><div class="mn-s50"><span class="mn-s51">Konfigurasi Role Akses</span><span class="mn-s52">' + icon('chevronRight', 12) + '</span></div></button>' +
          '<button type="button" class="mn-admin-role-tile mn-s49" data-mn-jump-tab="accounts"><div class="mn-admin-role-icon">' + ICONS.keyRound + '</div><div class="mn-s50"><span class="mn-s51">Manajemen Akun</span><span class="mn-s52">' + icon('chevronRight', 12) + '</span></div></button>' +
          '<button type="button" class="mn-admin-role-tile mn-s49" data-mn-jump-tab="relasi-mk"><div class="mn-admin-role-icon">' + ICONS.network + '</div><div class="mn-s50"><span class="mn-s51">Manajemen Relasi Mata Kuliah</span><span class="mn-s52">' + icon('chevronRight', 12) + '</span></div></button>' +
          '<button type="button" class="mn-admin-role-tile mn-s49" data-mn-jump-tab="bookings"><div class="mn-admin-role-icon">' + ICONS.calCheck + '</div><div class="mn-s50"><span class="mn-s51">Pengajuan Booking</span><span class="mn-s52">' + icon('chevronRight', 12) + '</span></div></button>' +
          '<button type="button" class="mn-admin-role-tile mn-s49" data-mn-jump-tab="import-jadwal"><div class="mn-admin-role-icon">' + ICONS.fileSheet + '</div><div class="mn-s50"><span class="mn-s51">Import Jadwal SIAKAD</span><span class="mn-s52">' + icon('chevronRight', 12) + '</span></div></button>' +
        '</div>' +
      '</div>' +
      buildAdminMobileDenahHtml() +
      '<div class="mn-tips-card mn-s53"><span class="mn-s28">💡</span><p class="mn-s54"><strong>Tips:</strong> Pastikan selalu membalas pesan user dalam waktu kurang dari 15 menit untuk menjaga performa layanan Admin UNJ.</p></div>';
  }

  function initMobileNav() {
    var role = document.body.getAttribute('data-mobile-role');
    if (!role || !ROLE_CONFIG[role]) return;
    var cfg = ROLE_CONFIG[role];
    var isReviewPage = window.location.pathname.indexOf('review.html') !== -1;

    var dashMain = document.querySelector('.dash-main');
    if (dashMain && !document.querySelector('.mn-mobile-header')) {
      var mh = document.createElement('header');
      mh.className = 'mn-mobile-header';
      mh.innerHTML =
        '<div class="mn-mh-row">' +
          '<div class="mn-mh-left">' +
            '<img src="../../assets/LogoSiRuangPolos.png" alt="SiRuang" class="mn-mh-logo" />' +
            '<div><div class="mn-mh-title">Selamat Datang, ' + cfg.title + '!</div><div class="mn-mh-sub">' + cfg.sub + '</div></div>' +
          '</div>' +
          '<button type="button" class="mn-mh-avatar" aria-label="Profil" data-mn-jump="profile">' +
            '<img src="../../assets/LogoSiRuangPolos.png" alt="Profil" style="width:100%;height:100%;border-radius:9999px;object-fit:cover;" />' +
          '</button>' +
        '</div>';
      dashMain.insertBefore(mh, dashMain.firstChild);
    }

    var lane = document.querySelector('.dash-scroll .dash-lane') || document.querySelector('.dash-scroll');

    var mobileHomePanel = null;
    if (role === 'pj' || role === 'admindev') {
      mobileHomePanel = document.createElement('section');
      mobileHomePanel.className = 'mn-mobile-panel';
      mobileHomePanel.setAttribute('data-mn-panel', 'home');
      mobileHomePanel.innerHTML = role === 'pj' ? buildPjHomeHtml() : buildAdminDevHomeHtml();
    }

    var denahPanel = document.createElement('section');
    denahPanel.className = 'mn-mobile-panel';
    denahPanel.setAttribute('data-mn-panel', 'denah');
    denahPanel.hidden = true;
    if (role === 'admindev') {
      var adminGedungs = [
        { href: '../denah/le/index.html', code: 'LE', label: 'Gedung L Rumpun Elektro', desc: 'Eksplorasi denah lantai Gedung LE', icon: ICONS.cpu, border: '#dbeafe', tileBg: '#eff6ff', tileColor: '#2563eb', badgeBg: '#eff6ff', badgeColor: '#2563eb', image: '../../assets/PilihGedung/GedungLElektro.png' },
        { href: '../denah/sfd/index.html', code: 'SFD', label: 'Gedung SFD Tower A', desc: 'Eksplorasi denah lantai Gedung SFD', icon: ICONS.building, border: 'rgba(88,140,188,0.3)', tileBg: 'rgba(88,140,188,0.1)', tileColor: '#183449', badgeBg: 'rgba(88,140,188,0.1)', badgeColor: '#183449', image: '../../assets/PilihGedung/GedungSFD.png' },
        { href: '../denah/ls/index.html', code: 'LS', label: 'Gedung L Rumpun Sipil', desc: 'Denah lantai Gedung LS (Segera Hadir)', icon: ICONS.hardhat, border: '#ffedd5', tileBg: '#fff7ed', tileColor: '#ea580c', badgeBg: '#fff7ed', badgeColor: '#ea580c', image: '../../assets/PilihGedung/GedungLSipil.png' }
      ];
      var chevDenah = icon('chevronRight', 16);
      denahPanel.innerHTML =
        buildAdminHeader('Panel Informasi Dashboard', true) +
        '<div class="mn-s55">' +
          '<h4 class="mn-s22">Denah Gedung</h4>' +
          '<div class="mn-s56">' +
            adminGedungs.map(function (g) {
              var ic = g.icon.replace(/width="16" height="16"/g, 'width="22" height="22"');
              return '<a href="' + g.href + '" style="display:flex;flex-direction:column;gap:12px;overflow:hidden;border-radius:28px;border:2px solid ' + g.border + ';background:#fff;padding:16px;box-shadow:0 1px 3px rgba(0,0,0,0.04);text-decoration:none;position:relative;">' +
                '<div class="mn-s57">' +
                  '<img class="mn-s58" src="' + g.image + '" alt="' + g.label + '" loading="lazy" />' +
                '</div>' +
                '<div class="mn-s59">' +
                  '<div style="width:48px;height:48px;border-radius:16px;background:' + g.tileBg + ';color:' + g.tileColor + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 1px 2px rgba(0,0,0,0.05);">' + ic + '</div>' +
                  '<div class="mn-s11">' +
                    '<span style="display:inline-block;margin-bottom:4px;border-radius:9999px;padding:2px 8px;font-size:7px;font-weight:900;text-transform:uppercase;letter-spacing:0.12em;background:' + g.badgeBg + ';color:' + g.badgeColor + ';">' + g.code + '</span>' +
                    '<p class="mn-s60">' + g.label + '</p>' +
                    '<p class="mn-s61">' + g.desc + '</p>' +
                  '</div>' +
                '</div>' +
                '<div class="mn-s62"><span class="mn-s63">' + chevDenah + '</span></div>' +
              '</a>';
            }).join('') +
          '</div>' +
        '</div>';
    } else {
      denahPanel.innerHTML =
        '<div class="mn-curved-head">' +
          '<div class="mn-curved-glow"></div>' +
          '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;color:#588CBC;">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>' +
            '<span class="mn-eyebrow-txt">Denah Interaktif</span>' +
          '</div>' +
          '<h2 style="font-size:20px;font-weight:900;color:#fff;">Eksplorasi Denah Gedung</h2>' +
          '<p class="mn-welcome-p">Pilih gedung kampus dan jelajahi denah ruangan perkuliahan secara visual.</p>' +
        '</div>' +
        buildDenahCardsHtml();
    }

    var chatListPanel = document.createElement('section');
    chatListPanel.className = 'mn-mobile-panel';
    chatListPanel.setAttribute('data-mn-panel', 'chatlist');
    chatListPanel.hidden = true;

    if (role === 'admindev') {
      var trashSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
      chatListPanel.innerHTML =
        '<div class="mn-admin-sticky-header">' +
          buildAdminHeader('Ada 2 chat baru.', false) +
          '<div class="mn-s64">' +
            '<div class="mn-s65">' +
              '<span class="mn-s66">' + icon('search', 18) + '</span>' +
              '<input class="mn-s67" type="text" id="mn-admin-chat-search" placeholder="Cari user atau pesan..." />' +
            '</div>' +
            '<div class="mn-s68">' +
              '<button class="mn-s69" type="button" data-mn-ad-filter="unread">Unreading <span class="mn-s70">2</span></button>' +
              '<button class="mn-s71" type="button" data-open-bless-modal>Bless Chat</button>' +
              '<button class="mn-s72" type="button" data-mn-ad-filter="read">Reading <span class="mn-s73">1</span></button>' +
            '</div>' +
            '<div class="mn-s74">' +
              '<button class="mn-s75" type="button" id="mn-ad-del-toggle">' + trashSvg + '<span>Mode Hapus</span></button>' +
              '<div class="mn-s76" id="mn-ad-del-bar" hidden>' +
                '<button class="mn-s77" type="button" id="mn-ad-del-all">Pilih Semua</button>' +
                '<button class="mn-s78" type="button" id="mn-ad-del-cancel">Batal</button>' +
                '<button class="mn-s79" type="button" id="mn-ad-del-confirm">Hapus (<span id="mn-ad-del-cnt">0</span>)</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="mn-s80" id="mn-ad-room-list">' +
          '<button type="button" class="mn-chat-list-card mn-ad-room-item mn-s81" data-status="unread" data-mn-open-chat="Raka Pratama (PJ Kelas)">' +
            '<img class="mn-s82" src="../../assets/LogoSiRuangPolos.png" alt="Raka" />' +
            '<div class="mn-s11"><div class="mn-s83"><strong class="mn-s84">Raka Pratama</strong><span class="mn-s85">10:15</span></div><div class="mn-s86">Permisi, apakah R.301 kosong jam 10?</div></div>' +
            '<span class="mn-s87">1</span>' +
          '</button>' +
          '<button type="button" class="mn-chat-list-card mn-ad-room-item mn-s81" data-status="unread" data-mn-open-chat="Dr. Andi Wijaya (Dosen)">' +
            '<img class="mn-s82" src="../../assets/LogoSiRuangPolos.png" alt="Andi" />' +
            '<div class="mn-s11"><div class="mn-s83"><strong class="mn-s84">Dr. Andi Wijaya</strong><span class="mn-s85">09:42</span></div><div class="mn-s88">Mohon konfirmasi jadwal kelas pengganti.</div></div>' +
            '<span class="mn-s89">1</span>' +
          '</button>' +
          '<button type="button" class="mn-chat-list-card mn-ad-room-item mn-s81" data-status="read" data-mn-open-chat="Nadia Putri (Mahasiswa)">' +
            '<img class="mn-s82" src="../../assets/LogoSiRuangPolos.png" alt="Nadia" />' +
            '<div class="mn-s11"><div class="mn-s83"><strong class="mn-s84">Nadia Putri</strong><span class="mn-s85">Kemarin</span></div><div class="mn-s90">Terima kasih banyak min informasinya.</div></div>' +
          '</button>' +
        '</div>';
    } else if (role === 'pj') {
      chatListPanel.innerHTML =
        '<div class="mn-curved-head">' +
          '<div class="mn-curved-glow"></div>' +
          '<h2 class="mn-s91">Pesan Bantuan &amp; Konsultasi</h2>' +
          '<p class="mn-s92">Daftar Room Chat Tersedia</p>' +
        '</div>' +
        '<div class="mn-s93">Saluran Chat Aktif</div>' +
        '<button type="button" class="mn-chat-list-card mn-s81" data-mn-open-chat="Admin UNJ">' +
          '<div class="mn-s7">' +
            '<div class="mn-s94"><img class="mn-s95" src="../../assets/LogoSiRuangPolos.png" alt="Admin UNJ" /></div>' +
            '<span class="mn-s96"></span>' +
          '</div>' +
          '<div class="mn-s11">' +
            '<div class="mn-s12">' +
              '<div class="mn-s13"><strong class="mn-s4">Admin UNJ</strong><span class="mn-s97">Helpdesk</span></div>' +
              '<span class="mn-s98">Online</span>' +
            '</div>' +
            '<div class="mn-s99">Layanan konsultasi ruangan &amp; bantuan teknis</div>' +
          '</div>' +
          '<div class="mn-s100">›</div>' +
        '</button>' +
        '<div class="mn-s101">Dosen Pengampu (Relasi Anda)</div>' +
        '<button type="button" class="mn-chat-list-card mn-s81" data-mn-open-chat="Dosen 1">' +
          '<div class="mn-s7">' +
            '<div class="mn-s102">D1</div>' +
            '<span class="mn-s96"></span>' +
          '</div>' +
          '<div class="mn-s11">' +
            '<div class="mn-s12">' +
              '<div class="mn-s13"><strong class="mn-s4">Dosen 1</strong><span class="mn-s103">Dosen</span></div>' +
              '<span class="mn-s104">1</span>' +
            '</div>' +
            '<div class="mn-s105">Pemrograman Web (PTIK A)</div>' +
            '<div class="mn-s106">Silakan ajukan lewat menu Denah ya!</div>' +
          '</div>' +
        '</button>' +
        '<div class="mn-s107">' +
          '<div class="mn-s108">Info Chat PJ Kelas</div>' +
          '<p class="mn-s109">Anda hanya dapat berkomunikasi dengan dosen pengampu yang terhubung resmi pada relasi mata kuliah Anda.</p>' +
        '</div>';
    } else {
      chatListPanel.innerHTML =
        '<div class="mn-curved-head">' +
          '<div class="mn-curved-glow"></div>' +
          '<h2 class="mn-s110">Pesan Bantuan &amp; Konsultasi</h2>' +
          '<p style="font-size:10px;font-weight:800;color:#bae6fd;text-transform:uppercase;letter-spacing:0.18em;margin-top:6px;">Daftar Room Chat Tersedia</p>' +
        '</div>' +
        '<div style="font-size:10px;font-weight:900;color:#94a3b8;text-transform:uppercase;letter-spacing:0.2em;padding:0 4px;">Saluran Chat Aktif</div>' +
        '<button type="button" class="mn-chat-list-card" data-mn-open-chat="Admin UNJ">' +
          '<img src="../../assets/LogoSiRuangPolos.png" alt="Admin UNJ" style="width:46px;height:46px;border-radius:16px;background:rgba(88,140,188,0.1);padding:6px;object-fit:contain;" />' +
          '<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:6px;"><strong style="font-size:13px;color:#1e293b;">Admin UNJ</strong><span style="font-size:8px;font-weight:900;padding:2px 6px;border-radius:6px;background:rgba(88,140,188,0.15);color:#183449;text-transform:uppercase;">Helpdesk</span></div><div style="font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Layanan konsultasi ruangan &amp; bantuan teknis</div></div>' +
          '<span style="font-size:10px;font-weight:800;color:#059669;background:#ecfdf5;padding:3px 8px;border-radius:9999px;">Online</span>' +
        '</button>' +
        '<button type="button" class="mn-chat-list-card" data-mn-open-chat="Admin Gedung SFD">' +
          '<img src="../../assets/PilihGedung/GedungSFD.png" alt="SFD" style="width:46px;height:46px;border-radius:16px;object-fit:cover;border:1px solid #e2e8f0;" />' +
          '<div style="flex:1;min-width:0;"><strong style="font-size:13px;color:#1e293b;">Admin Gedung SFD</strong><div style="font-size:11px;color:#94a3b8;">Untuk lantai 3 dan lantai 8 siap digunakan.</div></div>' +
        '</button>';
    }

    if (lane) {
      if (mobileHomePanel) lane.insertBefore(mobileHomePanel, lane.firstChild);
      lane.appendChild(denahPanel);
      lane.appendChild(chatListPanel);
    }

    var profilePanel = document.querySelector('[data-dash-panel="profile"] .prof-wrap');
    if (profilePanel && !profilePanel.querySelector('.mn-profile-extra')) {
      var logoutIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>';
      var extra = document.createElement('div');
      extra.className = 'mn-profile-extra';
      extra.innerHTML =
        '<div class="mn-profile-card is-danger">' +
          '<h3 style="font-size:14px;font-weight:900;color:#1e293b;margin-bottom:4px;">Keluar Akun</h3>' +
          '<p style="font-size:12px;color:#64748b;margin-bottom:14px;line-height:1.5;">Keluar dari sesi saat ini. Anda harus masuk kembali untuk mengakses portal SiRuang.</p>' +
          '<a href="../login.html" class="mn-btn-logout-mobile">' + logoutIcon + '<span>Keluar dari Akun</span></a>' +
        '</div>';
      profilePanel.appendChild(extra);
    }

    var sheet = null;
    if (role === 'admindev') {
      var closeXIcon = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      var sliderSm = icon('sliders', 13);
      var chev16 = icon('chevronRight', 16);
      var sheetItems = [
        { tab: 'role-access', title: 'Konfigurasi Role', desc: 'Pengaturan hak akses & peran akun', icon: ICONS.shieldCheck, bg: 'rgba(59,130,246,0.1)', color: '#2563eb' },
        { tab: 'accounts', title: 'Manajemen Akun', desc: 'Kelola akun user, status & sandi', icon: ICONS.keyRound, bg: 'rgba(99,102,241,0.1)', color: '#4f46e5' },
        { tab: 'relasi-mk', title: 'Manajemen Relasi', desc: 'Relasi mata kuliah & alokasi ruangan', icon: ICONS.network, bg: 'rgba(14,165,233,0.1)', color: '#588CBC' },
        { tab: 'bookings', title: 'Pengajuan Booking', desc: 'Pantau & verifikasi peminjaman ruangan', icon: ICONS.calCheck, bg: 'rgba(16,185,129,0.1)', color: '#059669' },
        { tab: 'import-jadwal', title: 'Import Jadwal SIAKAD', desc: 'Unggah excel/csv jadwal resmi', icon: ICONS.fileSheet, bg: 'rgba(59,130,246,0.1)', color: '#2563eb' }
      ];
      sheet = document.createElement('div');
      sheet.className = 'mn-sheet-backdrop';
      sheet.hidden = true;
      sheet.innerHTML =
        '<div class="mn-sheet-card">' +
          '<div class="mn-sheet-head">' +
            '<div class="mn-s111">' +
              '<div class="mn-s112">' + sliderSm + '</div>' +
              '<div>' +
                '<h4 class="mn-s113">Menu Manajemen</h4>' +
                '<p class="mn-s114">Pilih halaman pengelolaan</p>' +
              '</div>' +
            '</div>' +
            '<button class="mn-s115" type="button" data-mn-close-sheet aria-label="Tutup">' + closeXIcon + '</button>' +
          '</div>' +
          '<div class="mn-s116">' +
            sheetItems.map(function (it) {
              var ic = it.icon.replace(/width="16" height="16"/g, 'width="20" height="20"');
              return '<button type="button" class="mn-sheet-item" data-mn-ad-tab="' + it.tab + '">' +
                '<div class="mn-sheet-icon" style="background:' + it.bg + ';color:' + it.color + ';">' + ic + '</div>' +
                '<div class="mn-s11">' +
                  '<p class="mn-s117">' + it.title + '</p>' +
                  '<p class="mn-s118">' + it.desc + '</p>' +
                '</div>' +
                '<span class="mn-sheet-chev">' + chev16 + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      document.body.appendChild(sheet);
    }

    var nav = document.createElement('nav');
    nav.className = 'mn-root';
    nav.setAttribute('aria-label', 'Navigasi Mobile');

    var itemsHtml = cfg.items.map(function (it, idx) {
      return '<button type="button" class="mn-item" data-mn-id="' + it.id + '" data-mn-idx="' + idx + '">' +
        '<span class="mn-item-icon">' + ICONS[it.icon] + '</span>' +
        (it.badge ? '<span class="mn-badge">' + it.badge + '</span>' : '') +
        '<span class="mn-item-label">' + it.label + '</span>' +
      '</button>';
    }).join('');

    nav.innerHTML =
      '<svg class="mn-svg" width="100%" height="104"><path fill="#FFFFFF" d=""></path></svg>' +
      '<div class="mn-fab"></div>' +
      '<div class="mn-items" style="grid-template-columns:repeat(' + cfg.items.length + ',1fr);">' + itemsHtml + '</div>';
    document.body.appendChild(nav);

    var svgEl = nav.querySelector('.mn-svg');
    var pathEl = nav.querySelector('.mn-svg path');
    var fabEl = nav.querySelector('.mn-fab');
    var initPage = document.body.getAttribute('data-page') || 'home';
    function resolveNavId(tabName) {
      var mapped = tabName;
      if (tabName === 'chat') mapped = 'chatlist';
      if (role === 'admindev' && ['role-access', 'accounts', 'relasi-mk', 'bookings', 'import-jadwal'].indexOf(tabName) !== -1) {
        mapped = 'managemen';
      }
      return mapped;
    }
    var initMapped = resolveNavId(initPage);
    var initIdx = cfg.items.findIndex(function (it) { return it.id === initMapped; });
    var activeIdx = isReviewPage && role === 'dosen' ? 3 : (initIdx !== -1 ? initIdx : 0);
    var lastNonSheetIdx = activeIdx;
    fabEl.style.transition = 'none';

    function updateNavGeometry() {
      var w = nav.offsetWidth || Math.min(Math.round(window.innerWidth * 0.94), 512);
      if (w <= 0) return;
      svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + NAV_H);
      var colW = w / cfg.items.length;
      var cx = colW * activeIdx + colW / 2;
      pathEl.setAttribute('d', buildPath(cx, w));
      fabEl.style.left = cx + 'px';
      fabEl.innerHTML = ICONS[cfg.items[activeIdx].icon];
      nav.querySelectorAll('.mn-item').forEach(function (el, idx) {
        el.classList.toggle('is-active', idx === activeIdx);
      });
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(updateNavGeometry).observe(nav);
    }

    function hideCustomPanels() {
      if (mobileHomePanel) mobileHomePanel.hidden = true;
      denahPanel.hidden = true;
      chatListPanel.hidden = true;
    }

    function triggerDesktopTab(tabName) {
      var hasLocal = document.querySelector('[data-dash-panel="' + tabName + '"], #user-panel-' + tabName);
      if (!hasLocal) {
        var mp = document.body.getAttribute('data-mobile-role');
        var map = mp === 'pj' ? { home: './index.html', checkin: './checkin.html', bookings: './bookings.html', chat: './chat.html', profile: './profile.html' }
                : mp === 'admindev' ? { home: './admin-dev.html', 'role-access': './role-access.html', accounts: './accounts.html', 'relasi-mk': './relasi-mk.html', bookings: './bookings.html', 'import-jadwal': './import-jadwal.html', chat: './chat.html', profile: './profile.html' }
                : null;
        if (map && map[tabName]) {
          window.location.href = map[tabName];
          return;
        }
      }
      hideCustomPanels();
      var btn = document.querySelector('[data-dash-tab="' + tabName + '"]:not([data-nav-back])') ||
                document.querySelector('[data-user-view="' + tabName + '"]:not([data-nav-back])');
      if (btn) {
        btn.click();
      }
      if (tabName === 'home' && mobileHomePanel) {
        mobileHomePanel.hidden = false;
      }
    }

    function syncNavTab(tabName) {
      var mapped = tabName;
      if (tabName === 'chat') mapped = 'chatlist';
      if (role === 'admindev' && ['role-access', 'accounts', 'relasi-mk', 'bookings', 'import-jadwal'].indexOf(tabName) !== -1) {
        mapped = 'managemen';
      }
      var idx = cfg.items.findIndex(function (it) { return it.id === mapped; });
      if (idx !== -1) {
        activeIdx = idx;
        lastNonSheetIdx = idx;
        updateNavGeometry();
      }
    }

    function showMobilePanel(id) {
      if (sheet) sheet.hidden = true;
      document.querySelectorAll('[data-dash-panel], #user-panel-home, #user-panel-chat, #user-panel-profile').forEach(function (p) {
        p.hidden = true;
      });
      if (mobileHomePanel) mobileHomePanel.hidden = true;
      denahPanel.hidden = id !== 'denah';
      chatListPanel.hidden = id !== 'chatlist';
      document.body.classList.remove('is-chat-open');
      document.body.classList.add('is-subview-open');
      syncNavTab(id);
    }

    window.SiRuangMobileNav = {
      showPanel: showMobilePanel,
      syncTab: syncNavTab
    };

    function closeManagementSheet(revertIdx) {
      if (!sheet || sheet.hidden) return;
      sheet.hidden = true;
      if (revertIdx) {
        activeIdx = lastNonSheetIdx;
        updateNavGeometry();
      }
    }

    nav.addEventListener('click', function (e) {
      var item = e.target.closest('[data-mn-id]');
      if (!item) return;
      var id = item.getAttribute('data-mn-id');
      var clickedIdx = Number(item.getAttribute('data-mn-idx'));

      if (id === 'managemen' && sheet) {
        var willOpen = sheet.hidden;
        if (willOpen) {
          lastNonSheetIdx = activeIdx;
          activeIdx = clickedIdx;
          updateNavGeometry();
          sheet.hidden = false;
        } else {
          closeManagementSheet(true);
        }
        return;
      }

      if (sheet) sheet.hidden = true;
      if (id === 'approvals') {
        if (!isReviewPage) window.location.href = './review.html';
        return;
      }
      if (id === 'denah' || id === 'chatlist') {
        if (isReviewPage) {
          window.location.href = './index.html';
          return;
        }
        activeIdx = clickedIdx;
        lastNonSheetIdx = clickedIdx;
        updateNavGeometry();
        showMobilePanel(id);
        if (window.SiRuangNav && typeof window.SiRuangNav.push === 'function') {
          window.SiRuangNav.push(id);
        }
        return;
      }
      if (isReviewPage && (id === 'home' || id === 'profile')) {
        window.location.href = './index.html';
        return;
      }
      var hasLocalTarget = document.querySelector('[data-dash-panel="' + id + '"], #user-panel-' + id);
      if (hasLocalTarget) {
        activeIdx = clickedIdx;
        lastNonSheetIdx = clickedIdx;
        updateNavGeometry();
      }
      triggerDesktopTab(id);
    });

    if (sheet) {
      sheet.addEventListener('click', function (e) {
        if (e.target === sheet || e.target.closest('[data-mn-close-sheet]')) {
          closeManagementSheet(true);
          return;
        }
        var btn = e.target.closest('[data-mn-ad-tab]');
        if (btn) {
          var targetTab = btn.getAttribute('data-mn-ad-tab');
          sheet.querySelectorAll('.mn-sheet-item').forEach(function (b) {
            b.classList.toggle('is-selected', b === btn);
          });
          var mIdx = cfg.items.findIndex(function (it) { return it.id === 'managemen'; });
          if (mIdx !== -1) {
            activeIdx = mIdx;
            lastNonSheetIdx = mIdx;
            updateNavGeometry();
          }
          sheet.hidden = true;
          triggerDesktopTab(targetTab);
        }
      });
    }

    document.addEventListener('click', function (e) {
      var jump = e.target.closest('[data-mn-jump]');
      if (jump) {
        var targetId = jump.getAttribute('data-mn-jump');
        var targetBtn = nav.querySelector('[data-mn-id="' + targetId + '"]');
        if (targetBtn) targetBtn.click();
      }
      var jumpTab = e.target.closest('[data-mn-jump-tab]');
      if (jumpTab) {
        var jt = jumpTab.getAttribute('data-mn-jump-tab');
        var mIdx2 = cfg.items.findIndex(function (it) { return it.id === 'managemen'; });
        if (mIdx2 !== -1 && ['role-access', 'accounts', 'relasi-mk', 'bookings', 'import-jadwal'].indexOf(jt) !== -1) {
          activeIdx = mIdx2;
          lastNonSheetIdx = mIdx2;
          updateNavGeometry();
          if (sheet) {
            sheet.querySelectorAll('.mn-sheet-item').forEach(function (b) {
              b.classList.toggle('is-selected', b.getAttribute('data-mn-ad-tab') === jt);
            });
          }
        }
        triggerDesktopTab(jt);
      }
      var openChat = e.target.closest('[data-mn-open-chat]');
      if (openChat) {
        if (e.target.closest('.mn-ad-del-cb')) return;
        var pName = openChat.getAttribute('data-mn-open-chat');
        var nameEl = document.getElementById('dash-chat-partner-name') || document.getElementById('uch-name');
        if (nameEl) nameEl.textContent = pName;
        try {
          sessionStorage.setItem('siruang_chat_partner', pName);
        } catch (err) {}
        triggerDesktopTab('chat');
      }

      var filterBtn = e.target.closest('[data-mn-ad-filter]');
      if (filterBtn) {
        var st = filterBtn.getAttribute('data-mn-ad-filter');
        document.querySelectorAll('[data-mn-ad-filter]').forEach(function (b) {
          var on = b === filterBtn;
          b.style.background = on ? '#183449' : 'transparent';
          b.style.color = on ? '#fff' : '#64748b';
        });
        document.querySelectorAll('.mn-ad-room-item').forEach(function (item) {
          item.style.display = item.getAttribute('data-status') === st ? '' : 'none';
        });
      }

      if (e.target.closest('#mn-ad-del-toggle')) {
        var tBtn = document.getElementById('mn-ad-del-toggle');
        var dBar = document.getElementById('mn-ad-del-bar');
        if (tBtn) tBtn.hidden = true;
        if (dBar) dBar.hidden = false;
        document.querySelectorAll('.mn-ad-room-item').forEach(function (item) {
          if (!item.querySelector('.mn-ad-del-cb')) {
            var cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.className = 'mn-ad-del-cb';
            cb.style.cssText = 'width:18px;height:18px;accent-color:#ef4444;flex-shrink:0;';
            cb.addEventListener('change', function () {
              var cnt = document.getElementById('mn-ad-del-cnt');
              if (cnt) cnt.textContent = String(document.querySelectorAll('.mn-ad-del-cb:checked').length);
            });
            item.prepend(cb);
          }
        });
      }

      if (e.target.closest('#mn-ad-del-cancel')) {
        var tBtn2 = document.getElementById('mn-ad-del-toggle');
        var dBar2 = document.getElementById('mn-ad-del-bar');
        if (tBtn2) tBtn2.hidden = false;
        if (dBar2) dBar2.hidden = true;
        document.querySelectorAll('.mn-ad-del-cb').forEach(function (cb) { cb.remove(); });
      }

      if (e.target.closest('#mn-ad-del-all')) {
        var cbs = Array.prototype.slice.call(document.querySelectorAll('.mn-ad-del-cb'));
        var allOn = cbs.length > 0 && cbs.every(function (c) { return c.checked; });
        cbs.forEach(function (c) { c.checked = !allOn; });
        var cntEl = document.getElementById('mn-ad-del-cnt');
        if (cntEl) cntEl.textContent = String(document.querySelectorAll('.mn-ad-del-cb:checked').length);
      }

      if (e.target.closest('#mn-ad-del-confirm')) {
        document.querySelectorAll('.mn-ad-del-cb:checked').forEach(function (cb) {
          var row = cb.closest('.mn-ad-room-item');
          if (row) row.remove();
        });
        var cntEl2 = document.getElementById('mn-ad-del-cnt');
        if (cntEl2) cntEl2.textContent = '0';
      }
    });

    document.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'mn-admin-chat-search') {
        var q = e.target.value.trim().toLowerCase();
        document.querySelectorAll('.mn-ad-room-item').forEach(function (item) {
          item.style.display = !q || item.textContent.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
        });
      }
    });

    function syncPanelsOnResize() {
      var curPage = document.body.getAttribute('data-page') || 'home';
      if (window.innerWidth >= 1024) {
        var hasVisibleDash = document.querySelector('[data-dash-panel]:not([hidden]), #user-panel-home:not([hidden]), #user-panel-chat:not([hidden]), #user-panel-profile:not([hidden])');
        if (!hasVisibleDash) {
          var fallbackPanel = document.querySelector('[data-dash-panel="' + curPage + '"]');
          if (fallbackPanel) {
            hideCustomPanels();
            fallbackPanel.hidden = false;
            document.body.classList.toggle('is-chat-open', curPage === 'chat');
          } else {
            triggerDesktopTab('home');
          }
        }
        document.body.classList.toggle('is-subview-open', curPage !== 'home');
      } else {
        var homeDash = document.querySelector('[data-dash-panel="home"], #user-panel-home');
        if (mobileHomePanel) {
          mobileHomePanel.hidden = !(curPage === 'home' && homeDash && !homeDash.hidden && denahPanel.hidden && chatListPanel.hidden);
        }
      }
    }

    if (initPage !== 'home') {
      if (mobileHomePanel) mobileHomePanel.hidden = true;
    }

    updateNavGeometry();
    requestAnimationFrame(function () {
      updateNavGeometry();
      requestAnimationFrame(function () {
        fabEl.style.transition = '';
      });
    });

    var chevDownSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

    /* Kolom yang dianggap "data penting": selalu tampil di baris ringkas (tidak ikut disembunyikan saat card collapse) */
    var EXT_KEY_HEADER_RE = /^\s*(status|role)\b/i;

    /* Booking admin: tulisan "Gedung ..." dipindah ke samping judul ruangan; otomatis turun kalau tidak muat */
    function extInlineGedung(td) {
      var all = td.querySelectorAll('*');
      for (var i = 0; i < all.length; i++) {
        var g = all[i];
        if (g.children.length || g.closest('.mn-ext-toggle')) continue;
        if (!/^\s*Gedung\b/.test(g.textContent || '')) continue;
        var t = g.previousElementSibling;
        var par = g.parentElement;
        if (!t || !par || par.classList.contains('mn-ext-inline')) return;
        var row = document.createElement('div');
        row.className = 'mn-ext-inline';
        par.insertBefore(row, t);
        row.appendChild(t);
        row.appendChild(g);
        return;
      }
    }

    function initExtendDetail() {
      document.querySelectorAll('.pj-history-card, [data-dash-panel="checkin"] .pj-card').forEach(function (card) {
        if (card.classList.contains('mn-ext-card')) return;
        var topEl = card.querySelector('.pj-card-top');
        if (!topEl) return;
        card.classList.add('mn-ext-card');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mn-ext-toggle';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Lihat detail');
        btn.innerHTML = chevDownSvg;
        topEl.appendChild(btn);
        topEl.addEventListener('click', function (ev) {
          if (window.innerWidth >= 1024) return;
          if (ev.target.closest('a, input, select')) return;
          var exp = card.classList.toggle('is-expanded');
          btn.setAttribute('aria-expanded', String(exp));
        });
      });

      document.querySelectorAll('.ad-table, .rt-table').forEach(function (table) {
        var headers = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) {
          return (th.textContent || '').trim();
        });
        table.querySelectorAll('tbody tr').forEach(function (tr) {
          if (tr.classList.contains('mn-ext-tr')) return;
          var tds = Array.prototype.slice.call(tr.children);
          if (tds.length < 3) return;
          tr.classList.add('mn-ext-tr');
          var summaryIdx = 0;
          if (tds[0].querySelector('input[type="checkbox"]') || (/^\d+$/.test((tds[0].textContent || '').trim()) && tds[1])) {
            summaryIdx = 1;
          }
          tds.forEach(function (td, idx) {
            var lbl = headers[idx] || '';
            if (lbl) td.setAttribute('data-col-label', lbl);
            if (idx === 0 && summaryIdx === 1 && !lbl && td.querySelector('input[type="checkbox"]')) {
              td.classList.add('mn-ext-check-td');
              return;
            }
            if (idx === summaryIdx) {
              td.classList.add('mn-ext-summary-td');
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'mn-ext-toggle';
              btn.setAttribute('aria-expanded', 'false');
              btn.setAttribute('aria-label', 'Lihat detail baris');
              btn.innerHTML = chevDownSvg;
              td.appendChild(btn);
              if (role === 'admindev' && document.body.getAttribute('data-page') === 'bookings') {
                extInlineGedung(td);
              }
              td.addEventListener('click', function (ev) {
                if (window.innerWidth >= 1024) return;
                if (ev.target.closest('input, select, a, button:not(.mn-ext-toggle)')) return;
                var exp = tr.classList.toggle('is-expanded');
                btn.setAttribute('aria-expanded', String(exp));
              });
            } else if (lbl && EXT_KEY_HEADER_RE.test(lbl)) {
              td.classList.add('mn-ext-key-td');
            } else {
              td.classList.add('mn-ext-detail-td');
              if (/^[CRUD]$/.test(lbl)) {
                td.classList.add('mn-ext-crud-td');
                tr.classList.add('mn-ext-crud-tr');
              }
            }
          });
        });
      });

      /* Bungkus isi cell detail/penting supaya nilai selalu satu kolom, rata kiri, dan sejajar */
      document.querySelectorAll('.mn-ext-detail-td, .mn-ext-key-td').forEach(function (td) {
        var only = td.firstElementChild;
        var wrapped = td.childNodes.length === 1 && only && only.classList.contains('mn-ext-val');
        if (!wrapped) {
          var w = document.createElement('div');
          w.className = 'mn-ext-val';
          while (td.firstChild) w.appendChild(td.firstChild);
          td.appendChild(w);
        }
        td.classList.toggle('mn-ext-stack', !!td.querySelector('.rt-person, [class*="avatar"]'));
        if (td.classList.contains('mn-ext-stack')) {
          var trEl = td.closest('tr');
          if (trEl) trEl.classList.add('mn-ext-has-stack');
        }
      });
    }

    initExtendDetail();

    /* Re-apply otomatis kalau halaman merender ulang card/baris tabel (filter, search, tambah data, dll) */
    (function observeExtendDetail() {
      if (typeof MutationObserver === 'undefined') return;
      var extTimer = null;
      var obs = new MutationObserver(function () {
        clearTimeout(extTimer);
        extTimer = setTimeout(initExtendDetail, 80);
      });
      obs.observe(document.querySelector('.dash-main') || document.body, { childList: true, subtree: true });
    })();

    window.addEventListener('resize', function () {
      updateNavGeometry();
      syncPanelsOnResize();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }
})();