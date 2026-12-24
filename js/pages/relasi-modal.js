/* Pop up "Tambah Hubungan". Data contoh, tersimpan selama halaman terbuka. */
(function () {
  const openBtn = document.getElementById('relasi-add');
  if (!openBtn) return;

  const DATA = {
    matkul: ['Pemrograman Web', 'Basis Data Lanjut', 'Desain Web', 'Jaringan Komputer', 'Struktur Data'].map((n) => ({ name: n })),
    dosen: [
      { name: 'Dr. Rahmawati, M.T.', id: '0412098201' },
      { name: 'Ressy Dwitias Sari, S.T., M.T.I.', id: '-' },
      { name: 'Bambang Satrio, S.Pd., M.Kom.', id: '-' }
    ],
    pj: [
      { name: 'Anita Patel', id: '24050974012', prodi: 'PTIK', angkatan: '2024', kelas: 'A' },
      { name: 'Revani Khoirunnisa Azzahra', id: '1512625039', prodi: 'PTIK', angkatan: '2025', kelas: 'A' }
    ]
  };

  const icon = (d, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const X = '<path d="M18 6 6 18M6 6l12 12"/>';
  const SEARCH = '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>';
  const INFO = '<circle cx="12" cy="12" r="10"/><path d="M12 16v-5M12 8h.01"/>';
  const LINK = '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>';

  const select = (id, label, opts) => `<div><label class="rm-label" for="rm-${id}">${label}<b>*</b></label>
    <select class="rm-select" id="rm-${id}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></div>`;
  const search = (key, label, placeholder) => `<label class="rm-label" for="rm-${key}">${label}<b>*</b></label>
    <div class="rm-field">${icon(SEARCH, 14)}<input class="rm-input" id="rm-${key}" data-key="${key}" placeholder="${placeholder}" autocomplete="off" />
    <ul class="rm-list" hidden></ul></div>`;
  const title = (n, t, note) => `<div class="rm-title"><span class="rm-num">${n}</span><h3>${t}</h3><small>${note}</small></div>`;

  const overlay = document.createElement('div');
  overlay.className = 'rm-overlay';
  overlay.hidden = true;
  overlay.innerHTML = `<div class="rm-modal" role="dialog" aria-modal="true" aria-labelledby="rm-heading">
    <header class="rm-head"><span class="rm-icon">${icon(LINK, 16)}</span>
      <div><h2 id="rm-heading">Tambah Hubungan</h2><p>Hubungkan mata kuliah dengan dosen pengampu dan PJ kelas</p></div>
      <button type="button" class="rm-close" data-close aria-label="Tutup">${icon(X, 15)}</button></header>
    <section class="rm-section">${title(1, 'Pilih Kelas', 'Menentukan daftar mata kuliah dan PJ')}
      <div class="rm-grid">
        ${select('prodi', 'Prodi', [['PTIK', 'PTIK'], ['PTE', 'PTE']])}
        ${select('angkatan', 'Angkatan', [['2024', '2024'], ['2025', '2025'], ['2026', '2026']])}
        ${select('kelas', 'Kelas', [['A', 'Kelas A'], ['B', 'Kelas B'], ['C', 'Kelas C'], ['D', 'Kelas D']])}
      </div>
      ${search('matkul', 'Mata Kuliah', 'Cari mata kuliah')}
      <p class="rm-hint">${icon(INFO, 11)}<span>Hanya menampilkan mata kuliah untuk <span data-scope></span></span></p></section>
    <section class="rm-section">${title(2, 'Dosen Pengampu', 'Cari nama akun atau gelar')}
      ${search('dosen', 'Dosen Pengampu', 'Cari nama akun atau gelar dosen')}<div data-chip="dosen"></div></section>
    <section class="rm-section">${title(3, 'PJ Kelas', 'Cari nama akun atau NIM')}
      ${search('pj', 'PJ Kelas', 'Cari nama akun atau NIM mahasiswa')}
      <p class="rm-hint">${icon(INFO, 11)}<span>Hasil pencarian difilter: <span data-scope></span></span></p><div data-chip="pj"></div></section>
    <p class="rm-error" role="alert" hidden></p>
    <footer class="rm-foot"><button type="button" class="rm-btn" data-close>Batal</button>
      <button type="button" class="rm-btn is-primary" data-save>Simpan Hubungan</button></footer></div>`;
  document.body.appendChild(overlay);

  const $ = (s) => overlay.querySelector(s);
  const picked = {};
  const scope = () => ({ prodi: $('#rm-prodi').value, angkatan: $('#rm-angkatan').value, kelas: $('#rm-kelas').value });
  const scopeText = (s) => `${s.prodi} · ${s.angkatan} · Kelas ${s.kelas}`;
  const initials = (name) => name.replace(/,.*$/, '').split(' ').filter((w) => !w.endsWith('.')).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  // Dr. Rahmawati ditampilkan sebagai "DR" seperti di desain
  const avatarText = (p) => (p.name.startsWith('Dr. ') ? 'DR' : initials(p.name));

  function renderChip(key) {
    const box = $(`[data-chip="${key}"]`);
    box.replaceChildren();
    const p = picked[key];
    if (!p) return;
    const chip = el('div', 'rm-chip' + (key === 'pj' ? ' is-pj' : ''));
    const info = el('span');
    info.append(el('strong', '', p.name), el('span', '', key === 'pj' ? `NIM: ${p.id} · ${scopeText(p)}` : `NIDN: ${p.id}`));
    const remove = el('button', 'rm-remove');
    remove.type = 'button';
    remove.setAttribute('aria-label', 'Hapus ' + p.name);
    remove.innerHTML = icon(X, 15);
    remove.onclick = () => { delete picked[key]; renderChip(key); $('#rm-' + key).focus(); };
    chip.append(el('span', 'rm-avatar', avatarText(p)), info, remove);
    box.append(chip);
  }

  const closeLists = () => overlay.querySelectorAll('.rm-list').forEach((l) => { l.hidden = true; });

  function showList(input) {
    const key = input.dataset.key;
    const q = input.value.trim().toLowerCase();
    const s = scope();
    const items = DATA[key].filter((i) =>
      (key !== 'pj' || (i.prodi === s.prodi && i.angkatan === s.angkatan && i.kelas === s.kelas)) &&
      `${i.name} ${i.id || ''}`.toLowerCase().includes(q));
    closeLists();
    const list = input.parentElement.querySelector('.rm-list');
    list.replaceChildren(...items.map((item) => {
      const li = el('li');
      const b = el('button', '', item.name);
      b.type = 'button';
      b.onclick = () => {
        picked[key] = item;
        input.value = key === 'matkul' ? item.name : '';
        input.closest('section').classList.remove('rm-invalid');
        list.hidden = true;
        $('.rm-error').hidden = true;
        if (key !== 'matkul') renderChip(key);
      };
      li.append(b);
      return li;
    }));
    if (!items.length) list.append(el('li', 'rm-empty', 'Tidak ada hasil'));
    list.hidden = false;
  }

  function updateScope() {
    overlay.querySelectorAll('[data-scope]').forEach((n) => { n.textContent = scopeText(scope()); });
  }

  function open() {
    overlay.querySelectorAll('select').forEach((s) => { s.selectedIndex = 0; });
    overlay.querySelectorAll('input').forEach((i) => { i.value = ''; });
    overlay.querySelectorAll('.rm-invalid').forEach((n) => n.classList.remove('rm-invalid'));
    $('.rm-error').hidden = true;
    delete picked.matkul;
    picked.dosen = DATA.dosen[0];
    picked.pj = DATA.pj[0];
    renderChip('dosen');
    renderChip('pj');
    updateScope();
    closeLists();
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.rm-close').focus({ preventScroll: true });
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    openBtn.focus();
  }

  function save() {
    const missing = ['matkul', 'dosen', 'pj'].filter((k) => !picked[k]);
    if (missing.length) {
      missing.forEach((k) => $('#rm-' + k).closest('section').classList.add('rm-invalid'));
      const names = { matkul: 'mata kuliah', dosen: 'dosen pengampu', pj: 'PJ kelas' };
      const err = $('.rm-error');
      err.textContent = 'Pilih dulu: ' + missing.map((k) => names[k]).join(', ') + '.';
      err.hidden = false;
      return;
    }
    // Baris baru meniru baris pertama .rt-table (5 kolom: Checkbox, Matkul & Jadwal, Dosen, PJ Kelas, Aksi)
    const body = document.querySelector('[data-dash-panel="relasi-mk"] tbody');
    const row = body.rows[0] && body.rows[0].cloneNode(true);
    if (row) {
      const s = scope();
      const c = row.cells;
      row.style.display = '';
      row.dataset.prodi = s.prodi;
      row.dataset.angkatan = s.angkatan;
      if (c[0].querySelector('input')) c[0].querySelector('input').checked = false;
      const matkulName = c[1].querySelector('.rt-name');
      const matkulSub = c[1].querySelector('.rt-sub span');
      if (matkulName) matkulName.textContent = picked.matkul.name;
      if (matkulSub) matkulSub.textContent = `${s.prodi} · Kelas ${s.kelas} · Jadwal belum diatur`;
      [[c[2], picked.dosen, [`NIDN/NIP: ${picked.dosen.id}`]],
       [c[3], picked.pj, [`NIM: ${picked.pj.id}`, scopeText(picked.pj)]]].forEach(([cell, p, lines]) => {
        const av = cell.querySelector('.rt-avatar');
        const nm = cell.querySelector('.rt-name');
        const metas = cell.querySelectorAll('.rt-muted, .rt-meta');
        if (av) av.textContent = avatarText(p);
        if (nm) nm.textContent = p.name;
        lines.forEach((t, i) => { if (metas[i]) metas[i].textContent = t; });
      });
      row.querySelectorAll('[data-action-toast]').forEach((b) => {
        b.dataset.actionToast = `${b.title.split(' ')[0]} relasi ${picked.matkul.name}.`;
      });
      body.append(row);
      const countEl = document.getElementById('ad-relasi-count');
      if (countEl) countEl.textContent = `dari total ${body.rows.length} relasi`;
      const q = document.getElementById('ad-relasi-search');
      if (q) { q.value = ''; q.dispatchEvent(new Event('input')); }
    }
    close();
    if (window.SiRuangUI) window.SiRuangUI.showToast('Hubungan berhasil disimpan (Simulasi).');
  }

  openBtn.addEventListener('click', open);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay || e.target.closest('[data-close]')) return close();
    if (e.target.closest('[data-save]')) return save();
    if (!e.target.closest('.rm-field')) closeLists();
  });
  overlay.querySelectorAll('input').forEach((i) => {
    i.addEventListener('focus', () => showList(i));
    i.addEventListener('click', () => showList(i));
    i.addEventListener('input', () => { delete picked[i.dataset.key]; if (i.dataset.key !== 'matkul') renderChip(i.dataset.key); showList(i); });
  });
  overlay.querySelectorAll('select').forEach((s) => s.addEventListener('change', () => {
    updateScope();
    closeLists();
    const sc = scope();
    const p = picked.pj;
    if (p && (p.prodi !== sc.prodi || p.angkatan !== sc.angkatan || p.kelas !== sc.kelas)) { delete picked.pj; renderChip('pj'); }
  }));
  document.addEventListener('keydown', (e) => {
    if (overlay.hidden) return;
    if (e.key === 'Escape') return close();
    if (e.key === 'Tab') {
      const f = [...overlay.querySelectorAll('button, input, select')].filter((n) => n.offsetParent);
      const edge = e.shiftKey ? f[0] : f[f.length - 1];
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
    }
  });
})();