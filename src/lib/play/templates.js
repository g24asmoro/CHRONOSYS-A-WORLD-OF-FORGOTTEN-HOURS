// Area-of-effect templates (5e). All coordinates are in grid cells; 1 cell = 5 ft.
// a = origin, b = where the pointer is. Returns the shape outline, the squares it
// covers (a square counts when its centre is inside the area) and a label.

export const SHAPES = ['ruler', 'circle', 'cone', 'cube', 'line'];

const snapCorner = ([x, y]) => [Math.round(x), Math.round(y)];
const snapCenter = ([x, y]) => [Math.floor(x) + 0.5, Math.floor(y) + 0.5];

export function template(shape, a0, b, cols, rows) {
  const cells = [];
  // A square counts when at least a third of it is inside the area (3x3 sample points).
  const S = [1 / 6, 0.5, 5 / 6];
  const each = (test) => {
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        let n = 0;
        for (const sy of S) for (const sx of S) if (test(x + sx, y + sy)) n++;
        if (n >= 3) cells.push(y * cols + x);
      }
  };

  if (shape === 'ruler') {
    const a = snapCenter(a0), e = snapCenter(b);
    const n = Math.max(Math.abs(e[0] - a[0]), Math.abs(e[1] - a[1])); // 5e: every square counts 5 ft
    return { shape, a, b: e, line: [a, e], cells: [], feet: n * 5, label: `${n * 5} ft` };
  }

  // Circles and cubes start on a grid intersection, cones on a square's edge, lines from a square's centre.
  const snapHalf = ([x, y]) => [Math.round(x * 2) / 2, Math.round(y * 2) / 2];
  const a = shape === 'line' ? snapCenter(a0) : shape === 'cone' ? snapHalf(a0) : snapCorner(a0);
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.hypot(dx, dy);
  const L = Math.max(1, Math.round(d)); // size in squares, at least 5 ft
  const ux = d ? dx / d : 1, uy = d ? dy / d : 0; // direction
  const px = -uy, py = ux; // perpendicular

  if (shape === 'circle') {
    each((cx, cy) => Math.hypot(cx - a[0], cy - a[1]) <= L + 1e-6);
    return { shape, a, circle: { cx: a[0], cy: a[1], r: L }, cells, feet: L * 5, label: `${L * 5} ft radius` };
  }

  if (shape === 'cone') {
    // Width at the far end equals the length.
    const tip = a;
    const p1 = [a[0] + ux * L + px * (L / 2), a[1] + uy * L + py * (L / 2)];
    const p2 = [a[0] + ux * L - px * (L / 2), a[1] + uy * L - py * (L / 2)];
    const sign = (p, q, r) => (p[0] - r[0]) * (q[1] - r[1]) - (q[0] - r[0]) * (p[1] - r[1]);
    each((cx, cy) => {
      const pt = [cx, cy];
      const d1 = sign(pt, tip, p1), d2 = sign(pt, p1, p2), d3 = sign(pt, p2, tip);
      const neg = d1 < -1e-9 || d2 < -1e-9 || d3 < -1e-9, pos = d1 > 1e-9 || d2 > 1e-9 || d3 > 1e-9;
      return !(neg && pos);
    });
    return { shape, a, poly: [tip, p1, p2], cells, feet: L * 5, label: `${L * 5} ft cone` };
  }

  if (shape === 'cube') {
    // Axis-aligned square growing from the origin toward the pointer.
    const sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -1 : 1;
    const L = Math.max(1, Math.round(Math.max(Math.abs(dx), Math.abs(dy))));
    const x1 = Math.min(a[0], a[0] + sx * L), y1 = Math.min(a[1], a[1] + sy * L);
    each((cx, cy) => cx >= x1 && cx <= x1 + L && cy >= y1 && cy <= y1 + L);
    return { shape, a, rect: { x: x1, y: y1, w: L, h: L }, cells, feet: L * 5, label: `${L * 5} ft cube` };
  }

  // line: 5 ft wide
  const half = 0.5;
  const s0 = [a[0] - ux * 0.5, a[1] - uy * 0.5], s1 = [a[0] + ux * (L - 0.5), a[1] + uy * (L - 0.5)];
  const poly = [
    [s0[0] + px * half, s0[1] + py * half], [s1[0] + px * half, s1[1] + py * half],
    [s1[0] - px * half, s1[1] - py * half], [s0[0] - px * half, s0[1] - py * half]
  ];
  each((cx, cy) => {
    const vx = cx - a[0], vy = cy - a[1];
    const along = vx * ux + vy * uy, across = Math.abs(vx * px + vy * py);
    return along >= -0.5 && along <= L - 0.5 && across < half;
  });
  return { shape, a, poly, cells, feet: L * 5, label: `${L * 5} ft line` };
}
