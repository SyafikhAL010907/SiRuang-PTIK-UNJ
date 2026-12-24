# WebDesSiRuang — Standalone Static Web Design Showcase

Versi desain statis **1:1** dari antarmuka **SiRuang** menggunakan **100% Pure HTML, CSS, dan Vanilla JavaScript (`.js`)** — tanpa backend, tanpa AI, tanpa database, dan tanpa framework (tanpa Next.js, React, atau Tailwind CSS).

Folder ini bersifat **100% standalone** (seluruh path aset, CSS, dan JS bersifat relatif) sehingga dapat dipisahkan dan dipindahkan ke luar folder `SiRuang` kapan saja.

---

## 1. Cara Menjalankan

1. Buka folder `WebDesSiRuang` di VS Code.
2. Jalankan dengan **Live Server** (klik kanan `index.html` → *Open with Live Server*), atau jalankan static server lokal apa pun:
   ```bash
   npx serve .
   ```
3. Atau buka langsung `index.html` di browser.

---

## 2. Akun Demo Login (`pages/login.html`)

Karena versi ini berjalan statis tanpa backend/database, proses login disimulasikan langsung di browser (`js/pages/auth.js`). Gunakan salah satu akun berikut pada form **Masuk**:

| Role | Email / Identifier | Password | Halaman Tujuan |
|---|---|---|---|
| **User (Mahasiswa)** | `Mahasiswa@gmail.com` | `12345` | `pages/user/index.html` |
| **PJ Kelas** | `PJKelas@gmail.com` | `12345` | `pages/pj/index.html` |
| **Dosen** | `Dosen@gmai.com` *(atau `Dosen@gmail.com`)* | `12345` | `pages/dosen/index.html` |
| **Admin Dev** | `Admindev@gmail.com` | `12345` | `pages/admin/admin-dev.html` |
| **Admin Gedung LS** | `PJGedungLS@gmail.com` | `12345` | `pages/admin-gedung/admin-ls.html` |
| **Admin Gedung LE** | `PJGedungLE@gmail.com` | `12345` | `pages/admin-gedung/admin-le.html` |
| **Admin Gedung SFD** | `PJGedungSFD@gmail.com` | `12345` | `pages/admin-gedung/admin-sfd.html` |

> **Catatan:** Selesaikan **Security Verification (Captcha)** penjumlahan sebelum menekan tombol **MASUK KE SISTEM**.

---

## 3. Struktur Folder (`WebDesSiRuang/`)

Struktur disusun mulai dari root `WebDesSiRuang/` ke dalam, disortir per folder dan jenis file (`.html`, `.css`, `.js`, dan `assets/`):

```text
WebDesSiRuang/
├── index.html                  # Loading Screen pembuka (0%–100%) -> redirect ke landing.html
├── landing.html                # Landing Page utama SiRuang
├── 404.html                    # Halaman 404 fallback GitHub Pages
├── README.md                   # Dokumentasi & alur sistem
│
├── pages/                      # Seluruh halaman (76 HTML di pages/ + 3 root = 79 HTML)
│   ├── login.html              # Halaman Masuk (Login)
│   ├── signup.html             # Halaman Daftar Akun (Sign Up)
│   ├── admin/                  # Portal AdminDev (10 HTML)
│   │   ├── admin-dev.html      # Panel utama AdminDev
│   │   ├── accounts.html       # Manajemen Akun
│   │   ├── bookings.html       # Pengajuan Booking
│   │   ├── chat.html           # Chat & Bless Chat
│   │   ├── import-jadwal.html  # Import Jadwal SIAKAD
│   │   ├── profile.html        # Profil AdminDev
│   │   ├── registration.html   # Verifikasi akun baru
│   │   ├── relasi-mk.html      # Manajemen Relasi Mata Kuliah
│   │   ├── review.html         # Review booking admin
│   │   └── role-access.html    # Konfigurasi Role Akses
│   ├── admin-gedung/           # Admin per gedung (3 HTML)
│   │   ├── admin-le.html       # Dashboard Admin LE
│   │   ├── admin-ls.html       # Dashboard Admin LS
│   │   └── admin-sfd.html      # Dashboard Admin SFD
│   ├── denah/                  # Denah interaktif (13 HTML denah + 40 HTML 5-Step Room Flow)
│   │   ├── le/                 # Gedung L Elektro (5 HTML denah + L1..L4/)
│   │   │   ├── index.html      # Pilih lantai LE (1–4)
│   │   │   ├── lantai1..4.html # Denah LE Lt. 1–4
│   │   │   └── L1..L4/         # 5-Step Room Flow (jadwal, fasilitas, lokasi, booking)
│   │   ├── ls/                 # Gedung L Sipil (5 HTML denah + L1..L4/)
│   │   │   ├── index.html      # Pilih lantai LS (1–4)
│   │   │   ├── lantai1..4.html # Denah LS Lt. 1–4
│   │   │   └── L1..L4/         # 5-Step Room Flow (jadwal, fasilitas, lokasi, booking)
│   │   └── sfd/                # Gedung SFD (3 HTML denah + L3/, L8/)
│   │       ├── index.html      # Pilih lantai SFD (3 & 8)
│   │       ├── lantai3.html    # Denah SFD Lt. 3
│   │       ├── lantai8.html    # Denah SFD Lt. 8
│   │       └── L3/, L8/        # 5-Step Room Flow (jadwal, fasilitas, lokasi, booking)
│   ├── dosen/                  # Portal Dosen (2 HTML)
│   │   ├── index.html          # Dashboard Dosen Pengampu
│   │   └── review.html         # Persetujuan Booking PJ
│   ├── pj/                     # Portal PJ Kelas (5 HTML)
│   │   ├── index.html          # Dashboard PJ Kelas
│   │   ├── bookings.html       # Riwayat Pengajuan Peminjaman
│   │   ├── chat.html           # Chat & Konsultasi PJ
│   │   ├── checkin.html        # Jadwal & Check-in Aktif
│   │   └── profile.html        # Profil PJ Kelas
│   └── user/                   # Portal Mahasiswa / User (1 HTML)
│       └── index.html          # Dashboard User & Chat
│
├── css/                        # Arsitektur CSS: reset -> variables (:root) -> base -> per role
│   ├── reset.css               # Reset CSS bawaan browser
│   ├── variables.css           # Token warna (:root), font (Geom & Plus Jakarta Sans), radius
│   ├── animations.css          # Animasi loader & reveal
│   ├── components.css          # Komponen UI bersama
│   ├── landing.css             # Style Landing Page
│   ├── auth.css                # Style Login & Sign Up
│   ├── dashboard-base.css      # Layout Sidebar & Topbar
│   ├── profile.css             # Style Profil & Keluar Akun
│   ├── user.css                # Style khusus Role User
│   ├── pj.css                  # Style Check-in & Riwayat PJ
│   ├── dosen.css               # Style Dashboard & ACC Dosen
│   ├── admin.css               # Style AdminDev, Relasi MK & Bless Chat
│   ├── denah.css               # Style pilih lantai gedung
│   ├── sfd-floor.css           # Style denah lantai & 3D
│   └── mobile-nav.css          # Style BottomNav, Extend Detail & Mobile/Tab
│
├── js/                         # Script Vanilla JS
│   ├── core/                   # Utilitas & navigasi
│   │   ├── animations.js       # Observer animasi reveal
│   │   ├── dashboard-shell.js  # Injeksi sinkron Sidebar, Topbar, MobileNav & Modal untuk PJ/AdminDev
│   │   ├── loader.js           # Kontrol AppLoader batik
│   │   ├── mobile-nav.js       # BottomNav, Extend Detail & panel Mobile
│   │   ├── navbar.js           # Navbar & drawer landing
│   │   ├── profile.js          # Avatar & link WhatsApp
│   │   └── ui.js               # Toast & helper UI umum
│   ├── data/                   # Data statis & SVG (15 JS)
│   │   ├── dashboard-data.js   # Data chat, booking, akun
│   │   ├── denah-svgs.js       # SVG denah gedung & peta
│   │   ├── landing-data.js     # Data landing & testimoni
│   │   ├── rooms-data.js       # Master data ruangan
│   │   ├── sfd-l3-data.js      # Data & SVG SFD Lantai 3
│   │   └── floors/             # Data 10 lantai (10 JS)
│   │       ├── le_1..4.js      # Data SVG LE Lantai 1–4
│   │       ├── ls_1..4.js      # Data SVG LS Lantai 1–4
│   │       └── sfd_3, sfd_8.js # Data SVG SFD Lantai 3 & 8
│   └── pages/                  # Controller halaman (9 JS)
│       ├── auth.js             # Controller Login, Sign Up & Captcha
│       ├── dashboard.js        # Controller Dashboard, routing multi-halaman & Back
│       ├── denah.js            # Klik ruangan denah dasar
│       ├── floor-view.js       # Controller denah lantai (le, ls, sfd/lantai8)
│       ├── landing.js          # Interaksi Landing Page
│       ├── relasi-modal.js     # Modal tambah/edit relasi mata kuliah
│       ├── room-flow.js        # Controller halaman L<lantai>/{jadwal,fasilitas,lokasi,booking}.html
│       ├── sfd-l3.js           # Controller SFD Lantai 3
│       └── user.js             # Controller panel Role User
│
└── assets/                     # Aset media (3D, foto gedung, logo & diagram)
    ├── docs/                   # Gambar diagram alur sistem
    ├── 3D/Ruang805SFD.glb      # Model 3D ruangan (.glb)
    ├── GedungLElektro/         # Foto latar Gedung LE
    ├── GedungSFD/              # Foto latar Gedung SFD
    ├── Landing/                # Gambar & video landing
    ├── PilihGedung/            # Foto kartu 3 gedung
    ├── PilihLantaiLElektro/    # Foto lantai 1–4 Gedung LE
    ├── PilihLantaiSFD/         # Foto lantai Gedung SFD
    ├── SolusiMasalah/          # Ilustrasi Solusi Masalah
    └── *.png                   # Logo & motif batik
```

> **Arsitektur CSS & Injeksi `dashboard-shell.js`:**
> Seluruh halaman dashboard memuat CSS secara berurutan dari token global (`variables.css`) → `reset.css` → `components.css` → `dashboard-base.css` → style spesifik role (`pj.css` / `admin.css` / `dosen.css` / `user.css`) → `mobile-nav.css`. Untuk menghindari duplikasi kerangka HTML di 13 halaman PJ Kelas dan Admin Dev, `js/core/dashboard-shell.js` menyuntikkan `#dash-sidebar-wrap`, `.dash-topbar`, `.dash-mobile-nav`, serta modal bersama secara sinkron sebelum `ui.js`, `dashboard.js`, dan `mobile-nav.js` berjalan.

---

## 4. Penjelasan Detail Per File (Disortir Per Folder & Jenis File)

### A. Halaman HTML (`79 File` — Disortir Per Folder)

#### 1) Root (`WebDesSiRuang/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `index.html` | **Halaman Loading Screen Pembuka (Publik)**. Menampilkan animasi tirai batik **AppLoader** (`0%–100%`) beserta logo SiRuang, lalu otomatis mengarahkan pengguna ke `landing.html` setelah selesai memuat. |
| `landing.html` | **Landing Page Utama SiRuang (Publik)**. Berisi: **(1) Adaptive Navbar**: logo, link navigasi (*Beranda*, *Data Real-Time*, *Fitur*, *Cara Kerja*), tombol *Masuk* (`pages/login.html`), serta drawer menu untuk Mobile; **(2) Hero Section**: headline utama, deskripsi singkat SiRuang, dan ilustrasi `GedungSFD.png`; **(3) Data Real-Time**: tab pilihan gedung dan slider ketersediaan ruangan + modal pratinjau denah; **(4) Showcase Responsive Website**: pratinjau video `Responsive.mp4`; **(5) Masalah yang Diselesaikan**: carousel kartu solusi; **(6) Fitur Utama SiRuang**: 4 kartu fitur utama; **(7) Cara Kerja**: 4 langkah alur penggunaan (`Caker1..4.png`); **(8) Footer**: informasi kontak & tautan cepat. |
| `404.html` | **Halaman 404 Fallback GitHub Pages**. Menampilkan pesan halaman tidak ditemukan dengan tombol kembali ke `./landing.html`. |

#### 2) Auth (`pages/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/login.html` | **Halaman Masuk (Login)**. Terdiri dari form Masuk (email/identifier, password dengan toggle intip sandi, **Security Verification Captcha** penjumlahan acak, tombol *Masuk ke Sistem*, shortcut akun demo), overlay desktop & switcher tab mobile yang menautkan langsung ke `pages/signup.html`, serta tombol kembali ke `landing.html`. |
| `pages/signup.html` | **Halaman Daftar Akun (Sign Up)**. Terdiri dari form pendaftaran dengan pilihan role (*Mahasiswa*, *PJ Kelas*, *Dosen*) yang menyesuaikan field NIP/NIM, Prodi, Angkatan, & Kelas secara dinamis, overlay desktop & switcher tab mobile yang menautkan ke `pages/login.html`, serta redirect otomatis ke `login.html` setelah pendaftaran berhasil. |

#### 3) Portal User / Mahasiswa (`pages/user/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/user/index.html` | **Dashboard Mahasiswa / User**. Terdiri dari: **(1) Sidebar Desktop & Mini Rail**: hero card sambutan, seksi *Panduan Cepat* (tombol modal *Template Pertanyaan* & *Cari Admin Gedung*), daftar room chat (*Admin UNJ Official* & *Admin Gedung SFD/LE/LS*), serta tombol *Keluar Akun*; **(2) Panel Home**: topbar pencarian ruangan + chip profil, banner welcome, **4 Kartu Shortcut** (`Total Ruangan`, `Tersedia`, `Sedang Dipakai`, `Bantuan`), dan **3 Kartu Foto Denah Gedung** (`LE`, `SFD`, `LS`); **(3) Panel Chat Room**: header partner (tombol back Mobile `←`, avatar, badge `OFFICIAL`, search pesan, tombol tutup `×`), area gelembung pesan, input pesan + lampiran, serta modal Template & Pilih Admin Gedung; **(4) Panel Profile**: form *Informasi Profil* (avatar + field data diri + auto-link WhatsApp), card *Peran Anda*, card *Akses & Fitur*, serta card *Keluar Akun*; **(5) Mobile View**: curved header, 4 mini stat, card konsultasi, daftar chat, & BottomNav 4 tab (`Home`, `Denah`, `Chat`, `Profil`). |

#### 4) Portal Penanggung Jawab Kelas (`pages/pj/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/pj/index.html` | **Dashboard PJ Kelas**. Terdiri dari: **(1) Sidebar & Mini Rail**: hero card PJ Kelas, menu navigasi (`Dashboard`, `Check-in Ruangan`, `Riwayat Booking`), Panduan Cepat, daftar room chat (*Admin UNJ*, *Admin Gedung*, & *Dosen Pengampu*), dan *Keluar Akun*; **(2) Panel Home**: banner notifikasi jadwal siap check-in (`R.301`), **4 Kartu Shortcut**, dan **3 Kartu Foto Denah Gedung**; **(3) Panel Check-in Ruangan**: header subview, card *Tata Tertib Check-in*, dan grid kartu ruangan siap presensi lengkap dengan tombol konfirmasi Check-in; **(4) Panel Riwayat Booking**: header dengan tombol *Ekspor Excel*, *Segarkan*, & *Ajukan Peminjaman*, bar pencarian, filter pill 6 status (`Semua Status`, `Menunggu`, `Terjadwal`, `Berlangsung`, `Selesai`, `Ditolak`), dan grid kartu riwayat detail (kode ruang, matkul, tanggal, jam, dosen, admin, & badge status); **(5) Panel Chat Room**: mendukung lampiran hingga 5 file, preview lampiran, & modal Template Pertanyaan; **(6) Panel Profile**: form profil + card *Notifikasi Web Push* + card *Keluar Akun*; **(7) Mobile View**: curved header, stat 2×2, card konsultasi, panel Denah & Chatlist, serta BottomNav 5 tab (`Home`, `Denah`, `Chat`, `Booking`, `Profil`). |

#### 5) Portal Dosen (`pages/dosen/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/dosen/index.html` | **Dashboard Dosen Pengampu**. Terdiri dari: **(1) Sidebar & Mini Rail**: hero card Dosen, menu *Persetujuan Booking*, Panduan Cepat, daftar chat (*Admin UNJ*, *Admin Gedung*, *PJ Kelas*), dan *Keluar Akun*; **(2) Panel Home**: welcome banner, **4 Kartu Statistik Pengajuan** (`Total Pengajuan`, `Menunggu ACC`, `Disetujui`, `Ditolak`), banner shortcut menuju `review.html`, dan **3 Kartu Foto Denah Gedung**; **(3) Panel Chat Room**: header dengan tombol back Mobile `←` ke daftar chat, gelembung pesan, & bar kirim pesan; **(4) Panel Profile**: form profil NIP/Email/WA, card *Peran Anda*, card *Akses & Fitur*, dan card *Keluar Akun*; **(5) Mobile View**: header mobile, panel Denah & Chatlist, serta BottomNav 5 tab (`Home`, `Denah`, `Chat`, `Pengajuan`, `Profil`). |
| `pages/dosen/review.html` | **Halaman Persetujuan Booking Dosen**. Berisi: **(1) Header Aplikasi**: tombol Kembali ke halaman sebelumnya, info *Dosen Pengampu · Gedung SFD*, judul, & tombol Segarkan; **(2) Toolbar Tab & Pencarian**: tab *Menunggu Persetujuan* (badge jumlah) dan *Riwayat Keputusan*, serta input cari matkul/PJ/ruangan; **(3) Daftar Kartu Pengajuan**: tile tanggal (hari, tanggal, bulan), nama mata kuliah, pill SKS & waktu relatif, nama & NIM pemohon PJ Kelas, lokasi ruangan & jam, serta tombol aksi **Setujui** & **Tolak**; **(4) Panel Chat & Profile** terintegrasi lengkap dengan tombol back Mobile dan BottomNav. |

#### 6) Portal AdminDev (`pages/admin/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/admin/admin-dev.html` | **Panel Kendali Utama AdminDev**. Terdiri dari: **(1) Sidebar & Mini Rail**: hero card Admin SiRuang + badge respon + toggle **Auto-Response AI**, input cari user/pesan, tombol **Mode Hapus** (checklist bulk delete), tab `Unreading`/`Reading`/`Bless Chat`, daftar room chat, dan *Keluar Akun*; **(2) Home Web/Tab**: **5 Kartu Statistik** (`Total Chat`, `Unread`, `Reading`, `Sistem AI`, `User Online`), split layout **Card Hitam Manajemen Role Access** (berisi 3 kartu putih) + **Card Denah Gedung** (3 kartu gedung), dan **2 Kartu Bawah** (*Pengajuan Booking Ruangan* & *Import Jadwal Resmi SIAKAD*); **(3) Home Mobile**: sticky curved header + float card AI, kartu profil ringkas, 5 stat grid, card hitam 5 tile manajemen, 3 tile denah, & kartu tips; **(4) 5 Sub-halaman Manajemen**: *(a) Konfigurasi Role Akses* (`thead` hitam, kolom No/Role/C/R/U/D/Status/Aksi, switch hijau), *(b) Manajemen Akun* (tab *Pengajuan Akun* & *Akun Terdaftar*, search, filter role, RoleBadge, tombol Lock/Edit/Hapus), *(c) Manajemen Relasi Mata Kuliah* (checkbox massal, search live dosen/PJ/matkul, avatar inisial), *(d) Monitoring Booking* (badge *Mode: View-Only*, 8 pill filter status, search, tombol *Ekspor Excel*, tabel 6 kolom), *(e) Import Jadwal Resmi SIAKAD* (unduh template, dropzone upload, checkbox hapus dummy, filter hari, & tabel jadwal); **(5) Modal Bless Chat**: popup backdrop blur (target *Active Room* / *Semua Akun* / *Pilih User*, search user, templat cepat, textarea, lampiran); **(6) Panel Chat, Denah Mobile, Profile (`Akses & Menu`), & BottomNav 5 Tab** (`Home`, `Message`, `Managemen` dengan popup animasi spring 5 menu, `Denah`, `Profile`). |
| `pages/admin/registration.html` | **Halaman Verifikasi Registrasi Akun**. Halaman khusus admin untuk meninjau daftar pendaftaran akun baru (*Mahasiswa*, *PJ Kelas*, *Dosen*) beserta shortcut **3 Kartu Foto Denah Gedung**, **Panel Chat**, dan **Panel Setting Profile**. |
| `pages/admin/review.html` | **Halaman Review Booking Admin**. Halaman tinjauan riwayat & pengajuan peminjaman ruangan lintas gedung lengkap dengan **3 Kartu Foto Denah Gedung**, **Panel Chat**, dan **Panel Setting Profile**. |

#### 7) Portal Admin Gedung (`pages/admin-gedung/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/admin-gedung/admin-le.html` | **Dashboard Admin Gedung L Elektro**. Panel pengelola Gedung LE berisi: Sidebar & Mini Rail, Topbar search + profil, **Kartu Statistik & Shortcut Review Booking**, **3 Kartu Foto Denah Gedung**, **Panel Chat Room**, dan **Panel Setting Profile** (+ Card Keluar Akun). |
| `pages/admin-gedung/admin-ls.html` | **Dashboard Admin Gedung L Sipil**. Panel pengelola Gedung LS berisi komponen dan fitur yang sama dengan cakupan khusus Gedung L Rumpun Sipil. |
| `pages/admin-gedung/admin-sfd.html` | **Dashboard Admin Gedung SFD**. Panel pengelola Gedung SFD Tower A berisi komponen dan fitur yang sama dengan cakupan khusus Gedung SFD. |

#### 8) Denah Gedung & Lantai (`pages/denah/`)
| File | Fungsi & Rincian Lengkap Isi Halaman (Seksi, Card, Fitur, & Navigasi) |
|---|---|
| `pages/denah/le/index.html` | **Pemilih Lantai Gedung LE**. Berisi tombol *Kembali* (mengingat halaman/tab asal), judul & deskripsi Gedung L Rumpun Elektro, serta **4 Kartu Lantai Berlekuk** (*Lantai 1* – *Lantai 4*) dengan foto pratinjau `PilihLantaiLElektro/` dan ikon panah. |
| `pages/denah/le/lantai1.html` | **Denah Interaktif Gedung LE Lantai 1**. Berisi header lantai, filter tanggal & jam, SVG denah arsitektural Lantai 1 (klik ruangan), legenda 5 status ruangan, serta panel **5-Step Roomflow** (*1. Denah* → *2. Jadwal* → *3. Fasilitas + Viewer 3D GLB* → *4. Lokasi* → *5. Booking*). |
| `pages/denah/le/lantai2.html` | **Denah Interaktif Gedung LE Lantai 2**. Struktur identik dengan `lantai1.html` menggunakan data SVG & ruangan khusus Gedung LE Lantai 2 (`le_2.js`). |
| `pages/denah/le/lantai3.html` | **Denah Interaktif Gedung LE Lantai 3**. Struktur identik dengan `lantai1.html` menggunakan data SVG & ruangan khusus Gedung LE Lantai 3 (`le_3.js`). |
| `pages/denah/le/lantai4.html` | **Denah Interaktif Gedung LE Lantai 4**. Struktur identik dengan `lantai1.html` menggunakan data SVG & ruangan khusus Gedung LE Lantai 4 (`le_4.js`). |
| `pages/denah/ls/index.html` | **Pemilih Lantai Gedung LS**. Berisi tombol *Kembali* (mengingat halaman/tab asal), judul & deskripsi Gedung L Rumpun Sipil, serta **4 Kartu Lantai Berlekuk** (*Lantai 1* – *Lantai 4*). |
| `pages/denah/ls/lantai1.html` | **Denah Interaktif Gedung LS Lantai 1**. Berisi header lantai, filter tanggal & jam, SVG denah arsitektural Gedung LS Lantai 1 (`ls_1.js`), legenda 5 status, dan panel **5-Step Roomflow** + Viewer 3D GLB. |
| `pages/denah/ls/lantai2.html` | **Denah Interaktif Gedung LS Lantai 2**. Struktur identik dengan `ls/lantai1.html` menggunakan data SVG & ruangan khusus Gedung LS Lantai 2 (`ls_2.js`). |
| `pages/denah/ls/lantai3.html` | **Denah Interaktif Gedung LS Lantai 3**. Struktur identik dengan `ls/lantai1.html` menggunakan data SVG & ruangan khusus Gedung LS Lantai 3 (`ls_3.js`). |
| `pages/denah/ls/lantai4.html` | **Denah Interaktif Gedung LS Lantai 4**. Struktur identik dengan `ls/lantai1.html` menggunakan data SVG & ruangan khusus Gedung LS Lantai 4 (`ls_4.js`). |
| `pages/denah/sfd/index.html` | **Pemilih Lantai Gedung SFD**. Berisi tombol *Kembali* (mengingat halaman/tab asal), judul & deskripsi Gedung SFD Tower A, serta **2 Kartu Lantai Berlekuk** (*Lantai 3* & *Lantai 8*) dengan foto `PilihLantaiSFD/`. |
| `pages/denah/sfd/lantai3.html` | **Denah Interaktif Gedung SFD Lantai 3 (Versi Utama 1:1)**. Berisi header + switcher *Mode Gelap / Mode Terang*, kontrol tanggal & filter jam, SVG denah interaktif (hover putih, panah rute lokasi hitam, penanda *You Are Here*), legenda 5 status, serta **5-Step Roomflow** lengkap (*Denah*, *Jadwal*, *Fasilitas + 3D GLB*, *Lokasi & Rute*, *Booking + Halaman Status Menunggu Persetujuan Dosen*). |
| `pages/denah/sfd/lantai8.html` | **Denah Interaktif Gedung SFD Lantai 8**. Berisi header lantai, filter tanggal & jam, SVG denah Gedung SFD Lantai 8 (`sfd_8.js`), legenda 5 status, serta link ke alur **5-Step Roomflow** (`L8/`). |
| `pages/denah/<gedung>/L<lantai>/jadwal.html`, `fasilitas.html`, `lokasi.html`, `booking.html` *(40 file)* | **Halaman 5-Step Room Flow Terpisah** (untuk `sfd/L3`, `sfd/L8`, `le/L1..L4`, `ls/L1..L4`). Memecah langkah *Jadwal* (timeline 08.00–17.00), *Fasilitas* (akordeon + Viewer 3D `Ruang805SFD.glb`), *Lokasi* (peta rute *You Are Here*), dan *Booking* (form SKS + modal status persetujuan dosen) menjadi halaman HTML terpisah dengan rute bersih per lantai (`?room=<kode>`). |

---

### B. Stylesheet CSS (`15 File` di `css/`)

| File | Cakupan & Rincian Isi Styling |
|---|---|
| `css/reset.css` | Reset margin/padding bawaan browser, `box-sizing: border-box`, normalisasi gambar, link, dan tipografi dasar. |
| `css/variables.css` | Token desain global: warna utama (`#183449`, `#588CBC`, `#F8FAFB`), status ruangan, font `Plus Jakarta Sans`, radius, bayangan, dan kurva easing. |
| `css/animations.css` | Keyframe dan class animasi untuk **AppLoader** (`.pl-*` tirai batik) serta efek kemunculan elemen saat scroll (`.reveal`). |
| `css/components.css` | Komponen UI bersama: progress bar atas, tombol standar/outline, badge status, dan gaya dasar navbar landing. |
| `css/landing.css` | Layout & styling Loading Screen (`index.html`) dan Landing Page (`landing.html`): Hero, Data Real-Time slider, Showcase Video, Masalah yang Diselesaikan, Fitur Utama, Cara Kerja, dan Footer. |
| `css/auth.css` | Layout & styling halaman `login.html` dan `signup.html`: latar batik penuh, panel form & overlay, Captcha box, dan switcher Mobile. |
| `css/dashboard-base.css` | Kerangka utama seluruh dashboard: `.dash-shell`, `.dash-sidebar` (mode penuh, mini rail `80px`, edge toggle, floating tooltip), `.dash-topbar`, `.dash-shortcuts-grid`, `.denah-photo-grid`, dan `.chat-box`. |
| `css/profile.css` | Styling halaman Setting Profile: `.prof-grid`, upload/hapus avatar, input readonly dengan ikon gembok, box link WhatsApp, `.prof-role-card`, `.prof-access-list`, serta `.mn-profile-extra` (Card Notifikasi & Keluar Akun untuk Web, Tablet, & Mobile). |
| `css/user.css` | Styling khusus Role User: `.user-chat-shell`, gelembung pesan pengirim/penerima, `.user-modal-backdrop`, dan tombol Cari Admin Gedung. |
| `css/pj.css` | Styling khusus Role PJ Kelas: `.pj-subview`, header aksi (*Ekspor Excel*, *Segarkan*, *Ajukan Peminjaman*), `.pj-rules-card`, `.pj-cards-grid`, serta `.pj-card` untuk Check-in dan Riwayat Booking. |
| `css/dosen.css` | Styling khusus Role Dosen: `.dos-stats-grid`, `.dos-quick-banner`, `.dos-app-header`, `.dos-tabs`, dan `.dos-booking-card`. |
| `css/admin.css` | Styling khusus AdminDev: 5 stat card (`.ad-stat-grid` responsif 6-kolom/5-kolom), `.ad-home-split`, `.ad-black-card`, tabel 5 halaman Manajemen, `.ad-btn-excel`, `.ad-search`, dan `#admin-bless-modal` (backdrop blur + animasi popup). |
| `css/denah.css` | Styling halaman pemilih lantai per gedung (`le/index`, `ls/index`, `sfd/index`): header kembali, grid kartu lantai berlekuk, dan pratinjau foto. |
| `css/sfd-floor.css` | Styling halaman denah lantai interaktif: grid 3-kolom, tombol mode gelap/terang, legenda status, panel 5-Step Roomflow, halaman menunggu persetujuan, dan kontainer 3D GLB. |
| `css/mobile-nav.css` | Styling Tablet (`1024px–1359px`) & Mobile (`< 1024px`): BottomNav SVG berlekuk + FAB melayang `#183449`, Popup Menu Manajemen spring, curved mobile header, halaman Mobile Home/Denah/Chatlist/Booking/Manajemen, dan guard anti-overflow. |

---

### C. Script JavaScript (`29 File` di `js/` — Disortir Per Subfolder)

| Subfolder | File | Fungsi & Rincian Logika |
|---|---|---|
| `js/core/` | `animations.js` | IntersectionObserver untuk memicu kelas animasi `.reveal` dan animasi counter angka saat elemen terlihat di layar. |
| `js/core/` | `loader.js` | Mengontrol animasi AppLoader tirai batik pada `index.html` (`0%–100%`) dan mengarahkan otomatis ke `landing.html` via `data-redirect`. |
| `js/core/` | `mobile-nav.js` | Membangun BottomNav SVG + FAB sesuai role, merender panel Mobile (`Home`, `Denah`, `Chatlist`), Popup Menu Manajemen AdminDev, Card Extra Profile, serta sinkronisasi resize & history Back. |
| `js/core/` | `navbar.js` | Mengatur Adaptive Navbar pada Landing Page (deteksi kontras `light`/`dark`) dan toggle drawer navigasi Mobile. |
| `js/core/` | `profile.js` | Mengelola pratinjau unggah/hapus avatar di browser dan auto-generate tautan `https://wa.me/...` dari input Nomor HP. |
| `js/core/` | `ui.js` | Utilitas global (`SiRuangUI` / `SiRuangApp`) untuk menampilkan notifikasi toast simulasi dan helper interaksi umum. |
| `js/data/` | `dashboard-data.js` | Data dummy terpusat untuk daftar room chat, riwayat booking, daftar akun, pengajuan dosen, dan template pertanyaan. |
| `js/data/` | `denah-svgs.js` | Kumpulan string SVG denah gedung dan ikon peta kampus. |
| `js/data/` | `landing-data.js` | Data konten Landing Page: daftar gedung, fitur utama, testimoni pengguna, dan data slider real-time. |
| `js/data/` | `rooms-data.js` | Data master ruangan (kode, nama, kapasitas, fasilitas, dan jadwal perkuliahan). |
| `js/data/` | `sfd-l3-data.js` | Data SVG arsitektural 1:1 Gedung SFD Lantai 3 (mode gelap, mode terang, panah rute lokasi, dan metadata ruangan). |
| `js/data/floors/` | `le_1.js` – `le_4.js` *(4 file)* | Data SVG denah dan metadata ruangan untuk Gedung L Rumpun Elektro Lantai 1 hingga Lantai 4. |
| `js/data/floors/` | `ls_1.js` – `ls_4.js` *(4 file)* | Data SVG denah dan metadata ruangan untuk Gedung L Rumpun Sipil Lantai 1 hingga Lantai 4. |
| `js/data/floors/` | `sfd_3.js`, `sfd_8.js` *(2 file)* | Data SVG denah dan metadata ruangan untuk Gedung SFD Tower A Lantai 3 dan Lantai 8. |
| `js/pages/` | `auth.js` | Logika AuthSlider (Login ↔ Sign Up), switcher role daftar, validasi Captcha penjumlahan, dan redirect ke halaman role terkait. |
| `js/pages/` | `dashboard.js` | Controller Dashboard (`PJ`, `Dosen`, `AdminDev`, `Admin Gedung`): navigasi tab, **`navHistory` stack & `popstate` Back**, live search & filter (Akun, Relasi MK, Booking, SIAKAD), Mode Hapus chat, persetujuan Dosen, serta modal **Bless Chat**. |
| `js/pages/` | `denah.js` | Handler interaksi klik dasar elemen ruangan pada SVG denah standar. |
| `js/pages/` | `floor-view.js` | Controller universal halaman denah lantai (`le`, `ls`, `sfd/lantai8`): 5-Step Roomflow, filter tanggal/jam, zoom/pan denah, dan Viewer 3D GLB. |
| `js/pages/` | `landing.js` | Controller Landing Page: tab gedung, slider data real-time, carousel testimoni, dan interaksi peta kampus. |
| `js/pages/` | `room-flow.js` | Controller 4 halaman 5-Step Room Flow (`L<lantai>/{jadwal,fasilitas,lokasi,booking}.html`) yang membaca rute gedung & lantai otomatis dan memuat data lantai terkait. |
| `js/pages/` | `sfd-l3.js` | Controller khusus SFD Lantai 3: toggle mode gelap/terang, interaksi pilih ruangan denah, dan navigasi ke `./L3/jadwal.html`. |
| `js/pages/` | `user.js` | Controller khusus Role User (`pages/user/index.html`): switch panel, room chat, simulasi kirim pesan, modal template/admin gedung, dan `navHistory` Back. |

---

### D. Aset & Media (`assets/`)

| Folder / File | Isi & Penggunaan |
|---|---|
| `assets/sw.js` | Service Worker simulasi untuk mendukung notifikasi Web Push. |
| `assets/docs/diagram-alur-utama.svg` | Gambar diagram alur masuk, autentikasi, & routing 5 portal role pada `README.md`. |
| `assets/docs/diagram-alur-peminjaman.svg` | Gambar diagram alur Denah 5-Step Roomflow, ACC/Check-in, & Pusat Kendali AdminDev pada `README.md`. |
| `assets/3D/Ruang805SFD.glb` | Model 3D ruangan berformat `.glb` yang ditampilkan di langkah *Fasilitas (3D Viewer)* pada halaman denah lantai. |
| `assets/PilihGedung/` | Foto kartu 3 gedung utama: `GedungLElektro.png`, `GedungLSipil.png`, dan `GedungSFD.png`. |
| `assets/PilihLantaiLElektro/` & `PilihLantaiSFD/` | Foto pratinjau tiap lantai pada halaman pemilih lantai (`pages/denah/*/index.html`). |
| `assets/GedungLElektro/` & `GedungSFD/` | Foto latar halaman denah lantai Gedung LE dan Gedung SFD. |
| `assets/Landing/` & `SolusiMasalah/` | Gambar `Caker1..4.png`, `GedungSFD.png`, ilustrasi `1..5.png`, serta video `Responsive.mp4` untuk Landing Page. |
| `assets/*.png, *.svg, *.ico` | Logo SiRuang (`LogoSiRuang.png`, `LogoSiRuangPolos.png`, `LogoSiRuangDatar.png`), logo UNJ, ornamen batik (`Batik.png`, `BatikLoad.png`), background login, dan ikon PWA. |

---

## 5. Diagram Alur Sistem Web

### Diagram 1 — Alur Masuk, Autentikasi & Routing Portal Role

![Diagram 1 — Alur Masuk, Autentikasi & Routing Portal Role](assets/docs/diagram-alur-utama.svg)

### Diagram 2 — Alur Denah 5-Step Roomflow, Peminjaman & Pusat Kendali AdminDev

![Diagram 2 — Alur Denah 5-Step Roomflow, Peminjaman & Pusat Kendali AdminDev](assets/docs/diagram-alur-peminjaman.svg)
