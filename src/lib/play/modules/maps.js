// Battle maps drawn in code (rendered by MapArt.svelte). All units are grid cells (5 ft).
// areas: floor rectangles · walls: [x1,y1,x2,y2] along cell edges · doors: openings
// objects: furniture/props ({t, x, y, w, h, ...}) · labels: text on the map · start: where heroes appear

/** Walls of a rectangular room with openings. gaps: { side:'n'|'s'|'w'|'e', at, len=1, kind } */
function box(x, y, w, h, gaps = []) {
  const sides = { n: [x, y, x + w, y], s: [x, y + h, x + w, y + h], w: [x, y, x, y + h], e: [x + w, y, x + w, y + h] };
  const walls = [], doors = [];
  for (const [side, [x1, y1, x2, y2]] of Object.entries(sides)) {
    const horiz = y1 === y2;
    const len = horiz ? x2 - x1 : y2 - y1;
    const cuts = gaps.filter((g) => g.side === side).sort((a, b) => a.at - b.at);
    let pos = 0;
    for (const g of cuts) {
      const gl = g.len ?? 1;
      if (g.at > pos) walls.push(horiz ? [x1 + pos, y1, x1 + g.at, y1] : [x1, y1 + pos, x1, y1 + g.at]);
      doors.push({ x: horiz ? x1 + g.at : x1, y: horiz ? y1 : y1 + g.at, len: gl, dir: horiz ? 'h' : 'v', kind: g.kind ?? 'door' });
      pos = g.at + gl;
    }
    if (pos < len) walls.push(horiz ? [x1 + pos, y1, x2, y1] : [x1, y1 + pos, x1, y2]);
  }
  return { walls, doors };
}
const merge = (...parts) => ({ walls: parts.flatMap((p) => p.walls), doors: parts.flatMap((p) => p.doors) });
const trees = (list, r = 0.9) => list.map(([x, y, s = 1]) => ({ t: 'tree', x, y, w: r * 2 * s, h: r * 2 * s }));

// ---------------------------------------------------------------------------
const inn = (() => {
  const b = merge(
    box(1, 1, 23, 14, [{ side: 's', at: 7, len: 2, kind: 'door' }]),
    { walls: [[16, 1, 16, 3], [16, 5, 16, 10], [16, 12, 16, 15], [16, 8, 24, 8]],
      doors: [{ x: 16, y: 3, len: 2, dir: 'v', kind: 'door' }, { x: 16, y: 10, len: 2, dir: 'v', kind: 'door' }] }
  );
  return {
    id: 'inn', name: 'Penginapan Edric', cols: 26, rows: 18, base: 'cobble', start: [8, 12],
    areas: [
      { x: 1, y: 1, w: 15, h: 14, floor: 'wood' },
      { x: 16, y: 1, w: 8, h: 7, floor: 'flag' },
      { x: 16, y: 8, w: 8, h: 7, floor: 'wood-dark' }
    ],
    ...b,
    objects: [
      { t: 'rug', x: 2.2, y: 5.6, w: 3.2, h: 3.8 },
      { t: 'fireplace', x: 1, y: 6, w: 1, h: 3, dir: 'e' },
      { t: 'shelf', x: 3.2, y: 1.05, w: 7, h: 0.55 },
      { t: 'barrel', x: 10.6, y: 1.2, w: 0.9, h: 0.9 }, { t: 'barrel', x: 11.6, y: 1.2, w: 0.9, h: 0.9 },
      { t: 'bar', x: 3, y: 2.6, w: 8.5, h: 0.9 },
      { t: 'table', x: 5.3, y: 6.3, w: 1.4, h: 1.4, round: true, chairs: 4 },
      { t: 'table', x: 9.3, y: 6.3, w: 1.4, h: 1.4, round: true, chairs: 4 },
      { t: 'table', x: 5.3, y: 10.3, w: 1.4, h: 1.4, round: true, chairs: 3 },
      { t: 'table', x: 9.3, y: 10.3, w: 1.4, h: 1.4, round: true, chairs: 4 },
      { t: 'table', x: 12.3, y: 7.6, w: 1.4, h: 1.4, round: true, chairs: 2 },
      { t: 'table', x: 11.2, y: 12.6, w: 3.2, h: 1, chairs: 4 },
      { t: 'stairs', x: 13, y: 1.2, w: 2.6, h: 3.2, dir: 'n' },
      { t: 'fireplace', x: 20.5, y: 1, w: 3, h: 1, dir: 's' },
      { t: 'table', x: 17.6, y: 3.6, w: 3, h: 1 },
      { t: 'barrel', x: 22.6, y: 5.4, w: 0.9, h: 0.9 }, { t: 'barrel', x: 22.6, y: 6.5, w: 0.9, h: 0.9 },
      { t: 'crate', x: 16.6, y: 6.4, w: 1, h: 1 },
      { t: 'crate', x: 16.6, y: 13.4, w: 1.1, h: 1.1 }, { t: 'crate', x: 17.8, y: 13.6, w: 0.9, h: 0.9 },
      { t: 'barrel', x: 22.6, y: 13.6, w: 0.9, h: 0.9 },
      { t: 'cobweb', x: 22.4, y: 8.1, w: 1.5, h: 1.5 },
      { t: 'lamp', x: 6.3, y: 15.8, w: 0.6, h: 0.6 }, { t: 'lamp', x: 9.9, y: 15.8, w: 0.6, h: 0.6 }
    ],
    labels: [
      { x: 8, y: 14.3, text: 'Ruang utama' }, { x: 20, y: 7.2, text: 'Dapur' }, { x: 20, y: 11, text: 'Gudang kosong' },
      { x: 13, y: 17.3, text: 'Jalan Eldermere' }
    ]
  };
})();

// ---------------------------------------------------------------------------
const village = (() => {
  const b = merge(
    box(1, 1, 7, 5, [{ side: 's', at: 3 }]),
    box(10, 1, 6, 5, [{ side: 's', at: 2 }]),
    box(17.5, 1.5, 3, 3, [{ side: 's', at: 1 }]),
    box(22, 1, 7, 5, [{ side: 's', at: 4 }]),
    box(2, 12, 7, 5, [{ side: 'n', at: 3 }]),
    box(21, 12, 7, 5, [{ side: 'n', at: 2 }])
  );
  return {
    id: 'village', name: 'Eldermere — Jalan Pasar & Sumur Tua', cols: 30, rows: 18, base: 'cobble', start: [14, 9],
    areas: [
      { x: 0, y: 0, w: 30, h: 1, floor: 'grass' },
      { x: 1, y: 1, w: 7, h: 5, floor: 'wood' }, { x: 10, y: 1, w: 6, h: 5, floor: 'wood' },
      { x: 17.5, y: 1.5, w: 3, h: 3, floor: 'flag' }, { x: 22, y: 1, w: 7, h: 5, floor: 'wood' },
      { x: 2, y: 12, w: 7, h: 5, floor: 'wood' }, { x: 10.5, y: 12, w: 9, h: 6, floor: 'grass' }, { x: 21, y: 12, w: 7, h: 5, floor: 'wood-dark' }
    ],
    ...b,
    objects: [
      { t: 'bed', x: 1.3, y: 1.3, w: 1.2, h: 2 }, { t: 'table', x: 4.5, y: 2.2, w: 1.6, h: 1 },
      { t: 'shelf', x: 10.2, y: 1.1, w: 3, h: 0.5 }, { t: 'crate', x: 14.6, y: 1.3, w: 1, h: 1 },
      { t: 'bell', x: 18.3, y: 2.3, w: 1.4, h: 1.4 },
      { t: 'table', x: 24.5, y: 2, w: 2, h: 1.2, chairs: 4 }, { t: 'barrel', x: 22.3, y: 4.6, w: 0.9, h: 0.9 },
      // Mira's house
      { t: 'bed', x: 2.3, y: 14.6, w: 1.2, h: 2 }, { t: 'table', x: 5.2, y: 14.6, w: 1.8, h: 1.1, chairs: 2 }, { t: 'papers', x: 5.4, y: 13.2, w: 1.6, h: 1 },
      // Agnes' house
      { t: 'chair', x: 22, y: 14.8, w: 0.9, h: 0.9 }, { t: 'table', x: 23.4, y: 14.4, w: 1.4, h: 1.4, round: true }, { t: 'shelf', x: 24.8, y: 16.35, w: 3, h: 0.5 },
      { t: 'candle', x: 23.95, y: 14.95, w: 0.3, h: 0.3 },
      // street & plaza
      { t: 'stall', x: 2.5, y: 7, w: 2.6, h: 1.5, color: '#a83a2a' }, { t: 'stall', x: 7.5, y: 7, w: 2.6, h: 1.5, color: '#3a6aa8' },
      { t: 'stall', x: 24, y: 9.8, w: 2.6, h: 1.5, color: '#4f8a3a' },
      { t: 'cart', x: 12.4, y: 9.6, w: 2.4, h: 1.3 }, { t: 'barrel', x: 6.2, y: 9.8, w: 0.9, h: 0.9 }, { t: 'crate', x: 20.6, y: 7, w: 1, h: 1 },
      { t: 'well', x: 13.6, y: 13.4, w: 1.8, h: 1.8 },
      ...trees([[11.2, 16.4, 0.8], [18.1, 12.4, 0.75], [18.3, 16.6, 0.8]]),
      { t: 'lamp', x: 9.6, y: 6.3, w: 0.6, h: 0.6 }, { t: 'lamp', x: 20.6, y: 11.2, w: 0.6, h: 0.6 }
    ],
    labels: [
      { x: 18.9, y: 0.6, text: 'Menara lonceng' }, { x: 5.5, y: 17.4, text: 'Rumah Mira' }, { x: 14.5, y: 16, text: 'Sumur tua' },
      { x: 24.5, y: 17.4, text: 'Rumah Agnes' }, { x: 15, y: 7, text: 'Jalan pasar' }, { x: 28.6, y: 9, text: 'Utara →' }
    ]
  };
})();

// ---------------------------------------------------------------------------
const road = {
  id: 'road', name: 'Jalan Utara', cols: 32, rows: 16, base: 'grass', start: [1, 7],
  areas: [
    { x: 3, y: 1, w: 7, h: 4, floor: 'field' }, { x: 2, y: 10, w: 9, h: 5, floor: 'field' }, { x: 14, y: 9.5, w: 8, h: 5.5, floor: 'field' },
    { x: 0, y: 7, w: 7, h: 2, floor: 'dirt' }, { x: 6, y: 6, w: 6, h: 2, floor: 'dirt' }, { x: 11, y: 5, w: 7, h: 2, floor: 'dirt' },
    { x: 17, y: 6, w: 6, h: 2, floor: 'dirt' }, { x: 22, y: 7, w: 10, h: 2, floor: 'dirt' }
  ],
  walls: [], doors: [],
  objects: [
    { t: 'fence', pts: [[2, 10], [11, 10]] }, { t: 'fence', pts: [[14, 9.5], [19, 9.5]] }, { t: 'fence', pts: [[3, 5], [8, 5]] },
    { t: 'scarecrow', x: 6, y: 12, w: 1, h: 1 }, { t: 'cart', x: 17, y: 11.5, w: 2.2, h: 1.2, broken: true },
    { t: 'rock', x: 12.4, y: 8.2, w: 1, h: 0.8 }, { t: 'rock', x: 25, y: 5.2, w: 1.2, h: 1 }, { t: 'rock', x: 9, y: 4.4, w: 0.7, h: 0.6 },
    ...trees([
      [12, 0.6], [14.5, 1.4, 1.1], [17.5, 0.5], [20, 2, 1.2], [23, 0.4], [26, 1.8, 1.1], [29, 0.6], [30.4, 3.2],
      [23.5, 10.2], [26, 12, 1.2], [29, 10.6], [30.5, 13.6], [24, 14], [12, 12.5], [11.6, 14.6, 0.8], [0.6, 12.5], [0.5, 2.5, 0.9],
      [27.5, 4.5, 0.8], [19.5, 4, 0.7]
    ]),
    { t: 'bush', x: 21.5, y: 9, w: 1.2, h: 1 }, { t: 'bush', x: 10, y: 8.5, w: 1, h: 0.9 }, { t: 'bush', x: 4, y: 9, w: 1.1, h: 0.9 }
  ],
  labels: [{ x: 2.4, y: 6.5, text: '← Eldermere' }, { x: 29, y: 6.5, text: 'Bangunan tua →' }, { x: 6.5, y: 15.4, text: 'Ladang yang ditinggalkan' }]
};

// ---------------------------------------------------------------------------
const ruin = (() => {
  const b = merge(
    box(7, 5, 18, 12, [{ side: 's', at: 8, len: 2, kind: 'round' }, { side: 'e', at: 4, len: 1, kind: 'crack' }]),
    box(25, 8, 4, 4, [{ side: 'w', at: 1, len: 1, kind: 'none' }]),
    { walls: [[7, 9, 8, 9], [10, 9, 11, 9], [11, 5, 11, 9]], doors: [{ x: 8, y: 9, len: 2, dir: 'h', kind: 'iron' }] }
  );
  // the side room shares the crack with the hall: drop its own west wall gap duplicate
  return {
    id: 'ruin', name: 'Bangunan Tua — Halaman & Aula', cols: 32, rows: 22, base: 'grass', start: [15, 19],
    areas: [
      { x: 4, y: 0.5, w: 24, h: 4.5, floor: 'grass-dark' },
      { x: 7, y: 5, w: 18, h: 12, floor: 'flag-old' },
      { x: 25, y: 8, w: 4, h: 4, floor: 'flag-old' },
      { x: 14, y: 17, w: 4, h: 5, floor: 'dirt' }
    ],
    ...b,
    objects: [
      { t: 'stairs', x: 7.3, y: 5.3, w: 3.4, h: 3.4, dir: 's', dark: true },
      ...[[12.6, 8.4], [16.6, 8.4], [20.6, 8.4], [12.6, 12.8], [16.6, 12.8], [20.6, 12.8]].map(([x, y]) => ({ t: 'pillar', x, y, w: 0.9, h: 0.9 })),
      { t: 'pillar', x: 20.6, y: 12.8, w: 0.9, h: 0.9, broken: true },
      { t: 'rubble', x: 22, y: 6, w: 2.4, h: 1.6 }, { t: 'rubble', x: 8.4, y: 14.2, w: 2, h: 1.4 }, { t: 'rubble', x: 18.5, y: 15.3, w: 1.6, h: 1 },
      { t: 'roots', x: 23.2, y: 5, w: 2, h: 4 }, { t: 'roots', x: 7, y: 11, w: 1.6, h: 3 }, { t: 'roots', x: 13, y: 4.2, w: 3, h: 1.2 },
      { t: 'table', x: 14, y: 6.3, w: 2.2, h: 1, broken: true }, { t: 'crate', x: 21.4, y: 14.8, w: 0.9, h: 0.9 },
      { t: 'clock', x: 15.25, y: 15.6, w: 1.5, h: 1.5 },
      { t: 'papers', x: 26, y: 9.2, w: 1.6, h: 1 }, { t: 'shelf', x: 28.4, y: 8.3, w: 0.5, h: 3.4 },
      { t: 'badge', x: 18.6, y: 2.2, w: 0.6, h: 0.6 },
      ...trees([[1.5, 2, 1.2], [3.5, 8, 1.1], [1.2, 12.5, 1.3], [3.5, 17, 1], [1.4, 20, 1.1], [29.5, 2, 1.2], [30, 14.5, 1.2], [27.5, 18.5, 1.1],
        [30.3, 20.5], [9, 19.5, 1], [22.5, 19.8, 1.1], [26, 15, 0.8], [5, 4.5, 0.8], [26.5, 1.2, 0.9], [11, 1, 0.8]]),
      { t: 'bush', x: 12, y: 18.5, w: 1.2, h: 1 }, { t: 'bush', x: 19, y: 18.3, w: 1.3, h: 1 }, { t: 'bush', x: 25.6, y: 6.4, w: 1, h: 0.9 }
    ],
    labels: [
      { x: 16, y: 11, text: 'Aula' }, { x: 16, y: 1.2, text: 'Halaman belakang' }, { x: 27, y: 12.6, text: 'Ruang kecil' },
      { x: 16, y: 18, text: 'Pintu bundar' }, { x: 9, y: 9.8, text: 'Pintu besi' }
    ]
  };
})();

// ---------------------------------------------------------------------------
const vault = (() => {
  const b = merge(
    box(1, 4, 8, 10, [{ side: 'e', at: 4, len: 2, kind: 'none' }]),
    { walls: [[9, 8, 13, 8], [9, 10, 13, 10], [22, 8, 25, 8], [22, 10, 25, 10]], doors: [] },
    box(13, 2, 9, 14, [{ side: 'w', at: 6, len: 2, kind: 'none' }, { side: 'e', at: 6, len: 2, kind: 'none' }]),
    box(25, 2, 8, 14, [{ side: 'w', at: 6, len: 2, kind: 'arch' }])
  );
  return {
    id: 'vault', name: 'Di Bawah Jam — Ruang Catatan, Galeri, Ruang Inti', cols: 34, rows: 18, base: 'void', start: [2, 7],
    areas: [
      { x: 1, y: 4, w: 8, h: 10, floor: 'flag-old' }, { x: 9, y: 8, w: 4, h: 2, floor: 'flag-old' },
      { x: 13, y: 2, w: 9, h: 14, floor: 'tile' }, { x: 22, y: 8, w: 3, h: 2, floor: 'flag-old' },
      { x: 25, y: 2, w: 8, h: 14, floor: 'core' }
    ],
    ...b,
    objects: [
      { t: 'stairs', x: 1.3, y: 4.3, w: 2.2, h: 2.6, dir: 'n' },
      { t: 'shelf', x: 4, y: 4.1, w: 4.8, h: 0.6 }, { t: 'shelf', x: 8.3, y: 10.4, w: 0.6, h: 3.4 }, { t: 'shelf', x: 1.1, y: 8, w: 0.6, h: 5.8 },
      { t: 'shelf', x: 3, y: 13.3, w: 4.6, h: 0.6, broken: true },
      { t: 'table', x: 4, y: 7.6, w: 2.2, h: 1.2 }, { t: 'papers', x: 3.2, y: 10, w: 2.4, h: 1.6 }, { t: 'papers', x: 6, y: 11.4, w: 1.6, h: 1 },
      { t: 'table', x: 16.5, y: 7.6, w: 2, h: 2.8, stone: true },
      { t: 'pedestal', x: 14, y: 3, w: 1.2, h: 1.2, item: 'toy' }, { t: 'pedestal', x: 19.8, y: 3, w: 1.2, h: 1.2, item: 'coat' },
      { t: 'pedestal', x: 14, y: 13.8, w: 1.2, h: 1.2, item: 'cup' }, { t: 'pedestal', x: 19.8, y: 13.8, w: 1.2, h: 1.2, item: 'shoe' },
      ...[[26.2, 3.2], [31, 3.2], [26.2, 13.8], [31, 13.8]].map(([x, y]) => ({ t: 'pillar', x, y, w: 1, h: 1 })),
      { t: 'rings', x: 26.6, y: 6.6, w: 4.8, h: 4.8 },
      { t: 'crystal', x: 28.3, y: 8.3, w: 1.4, h: 1.4 },
      { t: 'shade', x: 26.6, y: 11.8, w: 0.8, h: 0.8 }, { t: 'shade', x: 31.2, y: 7, w: 0.8, h: 0.8 }, { t: 'shade', x: 30.6, y: 11.5, w: 0.8, h: 0.8 }
    ],
    labels: [
      { x: 5, y: 3.4, text: 'Ruang Catatan' }, { x: 17.5, y: 1.4, text: 'Galeri Kenangan' }, { x: 29, y: 1.4, text: 'Ruang Inti' },
      { x: 5, y: 14.7, text: '“Kenangan adalah pintu.”' }
    ]
  };
})();

export const maps = { inn, village, road, ruin, vault };
