window.SiRuangLandingData = (function () {
  var svgs = window.SiRuangDenahSVGs || {};

  function getSvg(gedungKey, lantai) {
    return svgs[gedungKey + '_' + lantai] || '';
  }

  return {
    gedungList: [
      {
        key: 'sfd',
        label: 'Gedung SFD',
        href: 'pages/denah/sfd/index.html',
        floors: [
          { lantai: 3, ratio: 1050 / 635, svg: getSvg('sfd', 3), href: 'pages/denah/sfd/lantai3.html' },
          { lantai: 8, ratio: 1050 / 635, svg: getSvg('sfd', 8), href: 'pages/denah/sfd/lantai8.html' },
        ],
      },
      {
        key: 'ls',
        label: 'Gedung L Sipil',
        href: 'pages/denah/ls/index.html',
        floors: [
          { lantai: 1, ratio: 1600 / 610, svg: getSvg('ls', 1), href: 'pages/denah/ls/lantai1.html' },
          { lantai: 2, ratio: 1600 / 610, svg: getSvg('ls', 2), href: 'pages/denah/ls/lantai2.html' },
          { lantai: 3, ratio: 1600 / 610, svg: getSvg('ls', 3), href: 'pages/denah/ls/lantai3.html' },
          { lantai: 4, ratio: 1750 / 650, svg: getSvg('ls', 4), href: 'pages/denah/ls/lantai4.html' },
        ],
      },
      {
        key: 'le',
        label: 'Gedung L Elektro',
        href: 'pages/denah/le/index.html',
        floors: [
          { lantai: 1, ratio: 1600 / 610, svg: getSvg('le', 1), href: 'pages/denah/le/lantai1.html' },
          { lantai: 2, ratio: 1600 / 610, svg: getSvg('le', 2), href: 'pages/denah/le/lantai2.html' },
          { lantai: 3, ratio: 1600 / 610, svg: getSvg('le', 3), href: 'pages/denah/le/lantai3.html' },
          { lantai: 4, ratio: 1750 / 650, svg: getSvg('le', 4), href: 'pages/denah/le/lantai4.html' },
        ],
      },
    ],
    testimonials: [
      {
        src: 'assets/SolusiMasalah/1.png',
        role: 'PJ Kelas',
        focusX: 50,
        quote: '“Mahasiswa dan PJ kelas masih kesulitan memastikan ketersediaan ruang kelas. Pengecekan langsung memakan waktu, terutama pada pagi hari sementara perubahan ruangan dapat mengganggu jalannya perkualiahan”',
      },
      {
        src: 'assets/SolusiMasalah/2.png',
        role: 'Dosen',
        focusX: 48,
        quote: '“Mau jadwalkan kelas pengganti? Saya cek dulu ruang yang kosong, jadi tidak lagi bentrok dengan kelas lain.”',
      },
      {
        src: 'assets/SolusiMasalah/3.png',
        role: 'Mahasiswa',
        focusX: 45,
        quote: '“Cukup dari HP, saya bisa cek ruangan untuk kerja kelompok atau belajar tanpa harus keliling kampus.”',
      },
      {
        src: 'assets/SolusiMasalah/4.png',
        role: 'Admin Akademik',
        focusX: 38,
        quote: '“Pengajuan ruangan kini tercatat rapi di satu tempat, tidak ada lagi jadwal ganda atau info yang simpang siur.”',
      },
      {
        src: 'assets/SolusiMasalah/5.png',
        role: 'Ketua Organisasi',
        focusX: 50,
        quote: '“Booking ruangan untuk rapat dan acara jadi jauh lebih cepat. Pilih tanggal dan jam, ajukan, lalu tunggu konfirmasi.”',
      },
    ],
  };
})();
