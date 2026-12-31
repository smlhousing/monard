export const SITEPLAN_VIEWBOX = { width: 2881, height: 3128 };

export const SITEPLAN_ISLANDS = {
  A2A1: { type: 'path', d: 'M 1175 104 H 2269 A 28 28 0 0 1 2297 132 V 323 H 2165 V 557 A 28 28 0 0 1 2137 585 H 1175 A 28 28 0 0 1 1147 557 V 132 A 28 28 0 0 1 1175 104 Z' },
  B1B2: { type: 'rect', x: 1147, y: 937, w: 1023, h: 486, rx: 28 },
  B3B5: { type: 'rect', x: 1147, y: 1561, w: 917, h: 397, rx: 28 },
  B6B7: { type: 'rect', x: 1147, y: 2088, w: 803, h: 390, rx: 28 },
  B8B9: { type: 'rect', x: 1146, y: 2614, w: 811, h: 387, rx: 28 },
  B9S:  { type: 'rect', x: 2028, y: 2691, w: 408, h: 246, rx: 4 }
};

export const SITEPLAN_PLOTS = [
  // Blok A2 (9 x 17)
  { kode: 'A2/1',  blok: 'A2', no: 1,  tipe: '9 × 17', clip: 'A2A1', x: 1147, y: 104, w: 184, h: 219, cx: 1239, cy: 249 },
  { kode: 'A2/2',  blok: 'A2', no: 2,  tipe: '9 × 17', clip: 'A2A1', x: 1331, y: 104, w: 116, h: 219, cx: 1389, cy: 249 },
  { kode: 'A2/3',  blok: 'A2', no: 3,  tipe: '9 × 17', clip: 'A2A1', x: 1447, y: 104, w: 118, h: 219, cx: 1506, cy: 249 },
  { kode: 'A2/5',  blok: 'A2', no: 5,  tipe: '9 × 17', clip: 'A2A1', x: 1565, y: 104, w: 117, h: 219, cx: 1624, cy: 292 },
  { kode: 'A2/6',  blok: 'A2', no: 6,  tipe: '9 × 17', clip: 'A2A1', x: 1682, y: 104, w: 118, h: 219, cx: 1741, cy: 249 },
  { kode: 'A2/7',  blok: 'A2', no: 7,  tipe: '9 × 17', clip: 'A2A1', x: 1800, y: 104, w: 117, h: 219, cx: 1859, cy: 249 },
  { kode: 'A2/8',  blok: 'A2', no: 8,  tipe: '9 × 17', clip: 'A2A1', x: 1917, y: 104, w: 116, h: 219, cx: 1975, cy: 249 },
  { kode: 'A2/9',  blok: 'A2', no: 9,  tipe: '9 × 17', clip: 'A2A1', x: 2033, y: 104, w: 116, h: 219, cx: 2091, cy: 249 },
  { kode: 'A2/10', blok: 'A2', no: 10, tipe: '9 × 17', clip: 'A2A1', x: 2149, y: 104, w: 148, h: 219, cx: 2223, cy: 249 },

  // Blok A1 (10 x 20)
  { kode: 'A1/1', blok: 'A1', no: 1, tipe: '10 × 20', clip: 'A2A1', x: 1147, y: 323, w: 185, h: 262, cx: 1240, cy: 411 },
  { kode: 'A1/2', blok: 'A1', no: 2, tipe: '10 × 20', clip: 'A2A1', x: 1332, y: 323, w: 136, h: 262, cx: 1400, cy: 411 },
  { kode: 'A1/3', blok: 'A1', no: 3, tipe: '10 × 20', clip: 'A2A1', x: 1468, y: 323, w: 132, h: 262, cx: 1534, cy: 411 },
  { kode: 'A1/5', blok: 'A1', no: 5, tipe: '10 × 20', clip: 'A2A1', x: 1600, y: 323, w: 124, h: 262, cx: 1662, cy: 515 },
  { kode: 'A1/6', blok: 'A1', no: 6, tipe: '10 × 20', clip: 'A2A1', x: 1724, y: 323, w: 126, h: 262, cx: 1787, cy: 411 },
  { kode: 'A1/7', blok: 'A1', no: 7, tipe: '10 × 20', clip: 'A2A1', x: 1850, y: 323, w: 128, h: 262, cx: 1914, cy: 411 },
  { kode: 'A1/8', blok: 'A1', no: 8, tipe: '10 × 20', clip: 'A2A1', x: 1978, y: 323, w: 187, h: 262, cx: 2072, cy: 411 },

  // Blok B1 (10 x 20)
  { kode: 'B1/1', blok: 'B1', no: 1, tipe: '10 × 20', clip: 'B1B2', x: 1147, y: 937, w: 184, h: 267, cx: 1239, cy: 1113 },
  { kode: 'B1/2', blok: 'B1', no: 2, tipe: '10 × 20', clip: 'B1B2', x: 1331, y: 937, w: 129, h: 267, cx: 1396, cy: 1113 },
  { kode: 'B1/3', blok: 'B1', no: 3, tipe: '10 × 20', clip: 'B1B2', x: 1460, y: 937, w: 126, h: 267, cx: 1523, cy: 1113 },
  { kode: 'B1/5', blok: 'B1', no: 5, tipe: '10 × 20', clip: 'B1B2', x: 1586, y: 937, w: 123, h: 267, cx: 1648, cy: 1015 },
  { kode: 'B1/6', blok: 'B1', no: 6, tipe: '10 × 20', clip: 'B1B2', x: 1709, y: 937, w: 132, h: 267, cx: 1775, cy: 1113 },
  { kode: 'B1/7', blok: 'B1', no: 7, tipe: '10 × 20', clip: 'B1B2', x: 1841, y: 937, w: 136, h: 267, cx: 1909, cy: 1113 },
  { kode: 'B1/8', blok: 'B1', no: 8, tipe: '10 × 20', clip: 'B1B2', x: 1977, y: 937, w: 193, h: 267, cx: 2074, cy: 1113 },

  // Blok B2 (9 x 17)
  { kode: 'B2/1', blok: 'B2', no: 1, tipe: '9 × 17', clip: 'B1B2', x: 1147, y: 1204, w: 183, h: 219, cx: 1239, cy: 1278 },
  { kode: 'B2/2', blok: 'B2', no: 2, tipe: '9 × 17', clip: 'B1B2', x: 1330, y: 1204, w: 117, h: 219, cx: 1389, cy: 1278 },
  { kode: 'B2/3', blok: 'B2', no: 3, tipe: '9 × 17', clip: 'B1B2', x: 1447, y: 1204, w: 118, h: 219, cx: 1506, cy: 1278 },
  { kode: 'B2/5', blok: 'B2', no: 5, tipe: '9 × 17', clip: 'B1B2', x: 1565, y: 1204, w: 115, h: 219, cx: 1623, cy: 1365 },
  { kode: 'B2/6', blok: 'B2', no: 6, tipe: '9 × 17', clip: 'B1B2', x: 1680, y: 1204, w: 118, h: 219, cx: 1739, cy: 1278 },
  { kode: 'B2/7', blok: 'B2', no: 7, tipe: '9 × 17', clip: 'B1B2', x: 1798, y: 1204, w: 118, h: 219, cx: 1857, cy: 1278 },
  { kode: 'B2/8', blok: 'B2', no: 8, tipe: '9 × 17', clip: 'B1B2', x: 1916, y: 1204, w: 118, h: 219, cx: 1975, cy: 1278 },
  { kode: 'B2/9', blok: 'B2', no: 9, tipe: '9 × 17', clip: 'B1B2', x: 2034, y: 1204, w: 136, h: 219, cx: 2102, cy: 1278 },

  // Blok B3 (9 x 17)
  { kode: 'B3/1', blok: 'B3', no: 1, tipe: '9 × 17', clip: 'B3B5', x: 1147, y: 1561, w: 158, h: 218, cx: 1226, cy: 1705 },
  { kode: 'B3/2', blok: 'B3', no: 2, tipe: '9 × 17', clip: 'B3B5', x: 1305, y: 1561, w: 123, h: 218, cx: 1367, cy: 1705 },
  { kode: 'B3/3', blok: 'B3', no: 3, tipe: '9 × 17', clip: 'B3B5', x: 1428, y: 1561, w: 121, h: 218, cx: 1489, cy: 1705 },
  { kode: 'B3/5', blok: 'B3', no: 5, tipe: '9 × 17', clip: 'B3B5', x: 1549, y: 1561, w: 120, h: 218, cx: 1609, cy: 1622 },
  { kode: 'B3/6', blok: 'B3', no: 6, tipe: '9 × 17', clip: 'B3B5', x: 1669, y: 1561, w: 120, h: 218, cx: 1729, cy: 1705 },
  { kode: 'B3/7', blok: 'B3', no: 7, tipe: '9 × 17', clip: 'B3B5', x: 1789, y: 1561, w: 121, h: 218, cx: 1850, cy: 1705 },
  { kode: 'B3/8', blok: 'B3', no: 8, tipe: '9 × 17', clip: 'B3B5', x: 1910, y: 1561, w: 154, h: 218, cx: 1987, cy: 1705 },

  // Blok B5 (8 x 15)
  { kode: 'B5/1', blok: 'B5', no: 1, tipe: '8 × 15', clip: 'B3B5', x: 1147, y: 1779, w: 159, h: 179, cx: 1227, cy: 1812 },
  { kode: 'B5/2', blok: 'B5', no: 2, tipe: '8 × 15', clip: 'B3B5', x: 1306, y: 1779, w: 104, h: 179, cx: 1358, cy: 1840 },
  { kode: 'B5/3', blok: 'B5', no: 3, tipe: '8 × 15', clip: 'B3B5', x: 1410, y: 1779, w: 100, h: 179, cx: 1460, cy: 1840 },
  { kode: 'B5/5', blok: 'B5', no: 5, tipe: '8 × 15', clip: 'B3B5', x: 1510, y: 1779, w: 98,  h: 179, cx: 1559, cy: 1906 },
  { kode: 'B5/6', blok: 'B5', no: 6, tipe: '8 × 15', clip: 'B3B5', x: 1608, y: 1779, w: 100, h: 179, cx: 1658, cy: 1840 },
  { kode: 'B5/7', blok: 'B5', no: 7, tipe: '8 × 15', clip: 'B3B5', x: 1708, y: 1779, w: 103, h: 179, cx: 1760, cy: 1840 },
  { kode: 'B5/8', blok: 'B5', no: 8, tipe: '8 × 15', clip: 'B3B5', x: 1811, y: 1779, w: 99,  h: 179, cx: 1861, cy: 1840 },
  { kode: 'B5/9', blok: 'B5', no: 9, tipe: '8 × 15', clip: 'B3B5', x: 1910, y: 1779, w: 154, h: 179, cx: 1987, cy: 1812 },

  // Blok B6 (8 x 15)
  { kode: 'B6/1', blok: 'B6', no: 1, tipe: '8 × 15', clip: 'B6B7', x: 1147, y: 2088, w: 159, h: 202, cx: 1227, cy: 2248 },
  { kode: 'B6/2', blok: 'B6', no: 2, tipe: '8 × 15', clip: 'B6B7', x: 1306, y: 2088, w: 104, h: 202, cx: 1358, cy: 2221 },
  { kode: 'B6/3', blok: 'B6', no: 3, tipe: '8 × 15', clip: 'B6B7', x: 1410, y: 2088, w: 100, h: 202, cx: 1460, cy: 2221 },
  { kode: 'B6/5', blok: 'B6', no: 5, tipe: '8 × 15', clip: 'B6B7', x: 1510, y: 2088, w: 98,  h: 202, cx: 1559, cy: 2145 },
  { kode: 'B6/6', blok: 'B6', no: 6, tipe: '8 × 15', clip: 'B6B7', x: 1608, y: 2088, w: 99,  h: 202, cx: 1658, cy: 2221 },
  { kode: 'B6/7', blok: 'B6', no: 7, tipe: '8 × 15', clip: 'B6B7', x: 1707, y: 2088, w: 105, h: 202, cx: 1760, cy: 2221 },
  { kode: 'B6/8', blok: 'B6', no: 8, tipe: '8 × 15', clip: 'B6B7', x: 1812, y: 2088, w: 138, h: 202, cx: 1881, cy: 2248 },

  // Blok B7 (8 x 15)
  { kode: 'B7/1', blok: 'B7', no: 1, tipe: '8 × 15', clip: 'B6B7', x: 1147, y: 2290, w: 159, h: 188, cx: 1227, cy: 2324 },
  { kode: 'B7/2', blok: 'B7', no: 2, tipe: '8 × 15', clip: 'B6B7', x: 1306, y: 2290, w: 104, h: 188, cx: 1358, cy: 2354 },
  { kode: 'B7/3', blok: 'B7', no: 3, tipe: '8 × 15', clip: 'B6B7', x: 1410, y: 2290, w: 100, h: 188, cx: 1460, cy: 2354 },
  { kode: 'B7/5', blok: 'B7', no: 5, tipe: '8 × 15', clip: 'B6B7', x: 1510, y: 2290, w: 98,  h: 188, cx: 1559, cy: 2425 },
  { kode: 'B7/6', blok: 'B7', no: 6, tipe: '8 × 15', clip: 'B6B7', x: 1608, y: 2290, w: 100, h: 188, cx: 1658, cy: 2354 },
  { kode: 'B7/7', blok: 'B7', no: 7, tipe: '8 × 15', clip: 'B6B7', x: 1708, y: 2290, w: 103, h: 188, cx: 1760, cy: 2354 },
  { kode: 'B7/8', blok: 'B7', no: 8, tipe: '8 × 15', clip: 'B6B7', x: 1811, y: 2290, w: 139, h: 188, cx: 1881, cy: 2324 },

  // Blok B8 (8 x 15)
  { kode: 'B8/1', blok: 'B8', no: 1, tipe: '8 × 15', clip: 'B8B9', x: 1146, y: 2614, w: 160, h: 196, cx: 1226, cy: 2768 },
  { kode: 'B8/2', blok: 'B8', no: 2, tipe: '8 × 15', clip: 'B8B9', x: 1306, y: 2614, w: 104, h: 196, cx: 1358, cy: 2743 },
  { kode: 'B8/3', blok: 'B8', no: 3, tipe: '8 × 15', clip: 'B8B9', x: 1410, y: 2614, w: 100, h: 196, cx: 1460, cy: 2743 },
  { kode: 'B8/5', blok: 'B8', no: 5, tipe: '8 × 15', clip: 'B8B9', x: 1510, y: 2614, w: 98,  h: 196, cx: 1559, cy: 2670 },
  { kode: 'B8/6', blok: 'B8', no: 6, tipe: '8 × 15', clip: 'B8B9', x: 1608, y: 2614, w: 99,  h: 196, cx: 1658, cy: 2743 },
  { kode: 'B8/7', blok: 'B8', no: 7, tipe: '8 × 15', clip: 'B8B9', x: 1707, y: 2614, w: 105, h: 196, cx: 1760, cy: 2743 },
  { kode: 'B8/8', blok: 'B8', no: 8, tipe: '8 × 15', clip: 'B8B9', x: 1812, y: 2614, w: 145, h: 196, cx: 1885, cy: 2768 },

  // Blok B9 (8 x 15)
  { kode: 'B9/1', blok: 'B9', no: 1, tipe: '8 × 15', clip: 'B8B9', x: 1146, y: 2810, w: 160, h: 191, cx: 1226, cy: 2844 },
  { kode: 'B9/2', blok: 'B9', no: 2, tipe: '8 × 15', clip: 'B8B9', x: 1306, y: 2810, w: 104, h: 191, cx: 1358, cy: 2875 },
  { kode: 'B9/3', blok: 'B9', no: 3, tipe: '8 × 15', clip: 'B8B9', x: 1410, y: 2810, w: 100, h: 191, cx: 1460, cy: 2875 },
  { kode: 'B9/5', blok: 'B9', no: 5, tipe: '8 × 15', clip: 'B8B9', x: 1510, y: 2810, w: 98,  h: 191, cx: 1559, cy: 2948 },
  { kode: 'B9/6', blok: 'B9', no: 6, tipe: '8 × 15', clip: 'B8B9', x: 1608, y: 2810, w: 100, h: 191, cx: 1658, cy: 2875 },
  { kode: 'B9/7', blok: 'B9', no: 7, tipe: '8 × 15', clip: 'B8B9', x: 1708, y: 2810, w: 103, h: 191, cx: 1760, cy: 2875 },
  { kode: 'B9/8', blok: 'B9', no: 8, tipe: '8 × 15', clip: 'B8B9', x: 1811, y: 2810, w: 146, h: 191, cx: 1884, cy: 2844 },

  // Blok B9 Samping (8 x 20)
  { kode: 'B9/9',  blok: 'B9', no: 9,  tipe: '8 × 20', clip: 'B9S', x: 2028, y: 2691, w: 153, h: 246, cx: 2105, cy: 2748 },
  { kode: 'B9/10', blok: 'B9', no: 10, tipe: '8 × 20', clip: 'B9S', x: 2181, y: 2691, w: 105, h: 246, cx: 2234, cy: 2862 },
  { kode: 'B9/11', blok: 'B9', no: 11, tipe: '8 × 20', clip: 'B9S', x: 2286, y: 2691, w: 150, h: 246, cx: 2361, cy: 2748 }
];
