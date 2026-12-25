// Denah dunia jelajah dan aturan jalannya. Tanpa DOM, supaya bisa diuji.
export const U = 48, LB = 44, TG = 30, LAHAN = { x: 4, y: 20, l: 6, t: 4 };
export const sungai = y => 30.5 + 1.2 * Math.sin(y * .42);
export const SITU = { x: 38.5, y: 8, rx: 3.9, ry: 2.6 }, JEMBATAN = [14, 15], DERMAGA = { x: 38, y: 9, t: 3 };
export const petakXY = i => [LAHAN.x + i % LAHAN.l, LAHAN.y + Math.floor(i / LAHAN.l)];
export const petakDi = (x, y) => { x = Math.floor(x) - LAHAN.x; y = Math.floor(y) - LAHAN.y; return x >= 0 && y >= 0 && x < LAHAN.l && y < LAHAN.t ? y * LAHAN.l + x : -1; };
// x,y = titik dasar bangunan (petak); kotak = petak yang tidak bisa dilewati
export const BANGUNAN = {
  rumah: { x: 7, y: 14, kotak: [5, 12, 8, 13], nama: 'Rumahmu' }, kotak: { x: 11.5, y: 14, kotak: [11, 13, 11, 13], nama: 'Kotak setoran' },
  balai: { x: 19, y: 8, kotak: [17, 6, 20, 7], nama: 'Balai RW' }, pos: { x: 26, y: 10, kotak: [25, 9, 26, 9], nama: 'Pos ronda' },
  warung: { x: 25, y: 20, kotak: [23, 18, 26, 19], nama: 'Warung Bu Tini' }, sanggar: { x: 37, y: 20, kotak: [35, 18, 38, 19], nama: 'Sanggar & pasar' },
  bambu: { x: 8.5, y: 8, kotak: [8, 7, 8, 7], nama: 'Kebun bambu' }, lapangan: { x: 13.5, y: 19, kotak: [13, 18, 13, 18], nama: 'Lapangan' },
  kali: { x: 27.5, y: 14, kotak: [27, 13, 27, 13], nama: 'Papan kali' }, situ: { x: 36.5, y: 12, kotak: [36, 11, 36, 11], nama: 'Situ Jeda' }, ladang: { x: 10.5, y: 21, kotak: [10, 20, 10, 20], nama: 'Papan ladang' },
};
export const RUMPUN = [[3, 4], [5, 3], [7, 4], [3, 7], [5, 6]], REBUNG = [[4, 5], [6, 5], [2, 6]];
export const POHON = [[12, 4], [14, 9], [23, 4], [27, 5], [12, 11], [22, 13], [16, 13], [2, 12], [2, 17], [13, 26], [20, 26], [26, 25], [34, 5], [42, 12], [35, 14], [41, 17], [34, 24], [41, 22], [22, 23], [9, 26], [3, 27]];
export const KELAPA = [[28, 8], [27, 22], [33, 12], [33, 21], [2, 10], [42, 7]];
// Tempat berdiri warga
export const TITIK = { rumah: [7, 14], kotak: [11, 14], balai: [19, 8], pos: [26, 10], warung: [25, 20], sanggar: [37, 20], bambu: [8, 8], lapangan: [13, 19], kali: [27, 14], situ: [36, 12], ladang: [10, 21], dermaga: [38, 9], burt: [21, 9], tini: [23, 20], asep: [24, 10], raka: [27, 17], vina: [10, 9], lurah: [16, 9], kakek: [40, 12], lapang: [18, 21], kumpul: [18, 9] };
export function padat(s) {
  const p = new Set(), b = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) p.add(x + ',' + y); };
  b(0, 0, LB - 1, 1); b(0, TG - 1, LB - 1, TG - 1); b(0, 0, 0, TG - 1); b(LB - 1, 0, LB - 1, TG - 1);
  for (let y = 0; y < TG; y++) for (let x = 0; x < LB; x++) {
    if (Math.abs(x + .5 - sungai(y + .5)) < 1.9 && !JEMBATAN.includes(y)) p.add(x + ',' + y);
    if (((x + .5 - SITU.x) / SITU.rx) ** 2 + ((y + .5 - SITU.y) / SITU.ry) ** 2 < 1.05 && !(x === DERMAGA.x && y >= DERMAGA.y)) p.add(x + ',' + y);
  }
  for (const k in BANGUNAN) b(...BANGUNAN[k].kotak);
  for (const [x, y] of [...RUMPUN, ...POHON, ...KELAPA]) p.add(x + ',' + y);
  if (s.jadi.pasar) b(35, 23, 38, 23);
  return p;
}
/** Jalan terpendek antar petak (BFS). sampaiDekat: berhenti di sebelah tujuan bila tujuannya padat. */
export function rute(p, a, z) {
  const k = (x, y) => x + ',' + y, dari = new Map([[k(...a), null]]), q = [a], dekat = p.has(k(...z)); let ujung = null;
  for (let i = 0; i < q.length && !ujung; i++) {
    const [x, y] = q[i]; if (dekat ? Math.abs(x - z[0]) + Math.abs(y - z[1]) === 1 : x === z[0] && y === z[1]) { ujung = q[i]; break; }
    for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const n = [x + dx, y + dy], kn = k(...n); if (n[0] < 0 || n[1] < 0 || n[0] >= LB || n[1] >= TG || p.has(kn) || dari.has(kn)) continue; dari.set(kn, q[i]); q.push(n); }
  }
  if (!ujung) return null; const r = []; for (let n = ujung; n; n = dari.get(k(...n))) r.unshift(n); return r;
}
export function jangkauan(s) { const p = padat(s), g = new Set(['7,14']), q = [[7, 14]]; for (const [x, y] of q) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + a) + ',' + (y + b); if (!p.has(k) && !g.has(k) && x + a >= 0 && y + b >= 0 && x + a < LB && y + b < TG) { g.add(k); q.push([x + a, y + b]); } } return g; }
