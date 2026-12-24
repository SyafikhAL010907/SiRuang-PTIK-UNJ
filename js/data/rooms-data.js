window.SiRuangRoomsData = (function () {
  var BUILDINGS = {
    sfd: { name: 'Gedung SFD', floors: [3, 8] },
    ls: { name: 'Gedung L Sipil', floors: [1, 2, 3, 4] },
    le: { name: 'Gedung L Elektro', floors: [1, 2, 3, 4] },
  };

  var STATUSES = ['Tersedia', 'Dipesan', 'Tersedia', 'Terpakai', 'Tersedia', 'Dipesan'];

  function getRoomsForFloor(buildingKey, floorNum) {
    var prefix = buildingKey === 'sfd' ? '' : buildingKey.toUpperCase() + '-';
    var list = [];
    for (var i = 1; i <= 6; i++) {
      var code = prefix + floorNum + '0' + i;
      var status = STATUSES[(i + floorNum) % STATUSES.length];
      list.push({
        code: code,
        name: 'Ruang ' + code,
        capacity: 36 + (i % 3) * 8,
        status: status,
        facilities: ['Proyektor LCD', 'AC (2 Unit)', 'Whiteboard', 'Wi-Fi Kampus', i % 2 === 0 ? 'Smart TV' : 'Sound System'],
        schedule: [
          { time: '08:00 - 09:40', course: 'Matematika Teknik', lecturer: 'Dr. Andi Wijaya' },
          { time: '10:00 - 11:40', course: status === 'Tersedia' ? 'Slot Kosong' : 'Pemrograman Web', lecturer: status === 'Tersedia' ? '-' : 'Siti Rahma, M.T.' },
          { time: '13:00 - 14:40', course: 'Basis Data Lanjut', lecturer: 'Budi Santoso, M.Kom.' },
        ],
      });
    }
    return list;
  }

  return {
    BUILDINGS: BUILDINGS,
    getRoomsForFloor: getRoomsForFloor,
  };
})();
