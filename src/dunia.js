// Dunia jelajah: kanvas, gerak, warga, cuaca. Aturan permainan tetap di engine.js.
import { WARGA, TANAMAN } from './content.js';
import { hujan, matang, peristiwa } from './engine.js';
import { rumah, pohon, kelapa, bambu, badan, gambarTokoh } from './scene.js';
import { U, LB, TG, LAHAN, sungai, SITU, JEMBATAN, DERMAGA, petakXY, petakDi, BANGUNAN, RUMPUN, REBUNG, POHON, KELAPA, TITIK, padat, rute } from './peta.js';

const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches, SR = 2.5;
const gbr = {};
// isi svg -> gambar siap pakai; kotak [x,y,l,t] dalam satuan svg, k = piksel dunia per satuan
function buat(n, isi, kotak, k = 1) { const [x, y, l, t] = kotak, i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${l * k * SR}" height="${t * k * SR}" viewBox="${x} ${y} ${l} ${t}"><style>.lampu{fill:#19a7e0}</style><filter id="g" x="-5%" y="-5%" width="110%" height="110%"><feComponentTransfer in="SourceAlpha"><feFuncA type="linear" slope="6" intercept="-3"/></feComponentTransfer><feMorphology operator="dilate" radius="${1.5 / k}"/><feComponentTransfer result="g"><feFuncR type="linear" slope="0" intercept=".106"/><feFuncG type="linear" slope="0" intercept=".063"/><feFuncB type="linear" slope="0" intercept=".212"/></feComponentTransfer><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#g)">${isi}</g></svg>`); gbr[n] = { i, x: x * k, y: y * k, l: l * k, t: t * k }; }
const papan = (w = '#c08a4a') => `<ellipse cx="0" cy="1" rx="14" ry="4" fill="#24401f" opacity=".28"/><path d="M-9 0v-20M9 0v-20" stroke="#6b4023" stroke-width="4"/><path d="M-17-34h34v19h-34z" fill="${w}"/><path d="M-12-28h24M-12-22h16" stroke="#fff3da" stroke-width="2.500"/>`;
buat('rumah', rumah(0, 0, 1, '#3f7f9a', '#fff3da'), [-60, -78, 128, 94], 1.55);
buat('balai', rumah(0, 0, 1.12, '#b3432a', '#fff3da', '<path d="M52 2v-78" stroke="#eee" stroke-width="3"/><path d="M52-76h24v7H52z" fill="#d8342c"/><path d="M52-69h24v7H52z" fill="#fff"/>'), [-66, -90, 156, 108], 1.6);
buat('warung', '<ellipse cy="3" rx="56" ry="9" fill="#24401f" opacity=".28"/><path d="M-44-44h88V0h-88z" fill="#e9b96a"/><path d="M-36-38h72v20h-72z" fill="#5a3519"/><g fill="#d8342c"><circle cx="-26" cy="-24" r="5"/><circle cx="-12" cy="-24" r="5" fill="#f2b632"/><circle cx="2" cy="-24" r="5" fill="#4c9a45"/><circle cx="16" cy="-24" r="5" fill="#fff"/><circle cx="28" cy="-24" r="5"/></g><path d="M-40-18h80v6h-80z" fill="#fff3da"/><path d="M-54-44l10-22h88l10 22z" fill="#1f6f8b"/><path d="M-44-66h11l-4 22h-13zM-20-66h11v22h-13zM5-66h11l2 22H4zM29-66h11l6 22H33z" fill="#fff" opacity=".85"/><path d="M-34 2h52v-7h-52" fill="#8a5f34"/>', [-58, -70, 116, 84], 1.7);
buat('pos0', '<ellipse cy="3" rx="32" ry="7" fill="#24401f" opacity=".28"/><path d="M-20 0l3-34m32 34l3-30" stroke="#6b4023" stroke-width="5"/><path d="M-22-13h42" stroke="#8a5f34" stroke-width="7"/><path d="M-32-32l30-16 32 20z" fill="#a08a4a"/>', [-40, -72, 80, 86], 1.5);
buat('pos1', '<ellipse cy="3" rx="38" ry="8" fill="#24401f" opacity=".28"/><path d="M-26 0v-40m52 40v-40" stroke="#6b4023" stroke-width="5"/><path d="M-28-18h56v14h-56z" fill="#c08a4a"/><path d="M-38-38L0-66l38 28z" fill="#2f7d6b"/><path d="M0-66l38 28H6z" fill="#000" opacity=".16"/><circle cy="-32" r="5" fill="#ffd76a"/>', [-40, -72, 80, 86], 1.5);
buat('sanggar', rumah(0, 0, 1, '#7a4fa3', '#ffeccb'), [-60, -78, 128, 94], 1.55);
buat('kosong', '<path d="M-46-2l92-6M-46-14l92-6" stroke="#8a6a3a" stroke-width="4"/><path d="M-40 4v-26m40 24v-26m40 22v-26" stroke="#8a6a3a" stroke-width="5"/>', [-60, -78, 128, 94], 1.55);
buat('pasar', [-38, 0, 38].map((x, i) => `<g transform="translate(${x})"><ellipse cy="2" rx="18" ry="4" fill="#24401f" opacity=".28"/><path d="M-15 0v-30m30 30v-30" stroke="#6b4023" stroke-width="3"/><path d="M-16-12h32V0h-32z" fill="#c08a4a"/><path d="M-20-28l5-12h30l5 12z" fill="${['#d8342c', '#f2b632', '#1f6f8b'][i]}"/></g>`).join(''), [-60, -44, 120, 52], 1.6);
buat('kotak', '<ellipse cy="1" rx="20" ry="5" fill="#24401f" opacity=".28"/><path d="M-17-20h34V0h-34z" fill="#a8653a"/><path d="M-17-13h34M-17-6h34" stroke="#7a4425" stroke-width="2"/><path d="M-20-28h40v9h-40z" fill="#c9834f"/><path d="M-6-20h12v7h-12z" fill="#f2b632"/>', [-24, -34, 48, 42], 1.25);
buat('papan', papan(), [-20, -38, 40, 46], 1.15);
buat('pohon', pohon(0, 0, 1), [-34, -80, 68, 90], 1.5); buat('pohon2', pohon(0, 0, 1, '#4c9a45'), [-34, -80, 68, 90], 1.4); buat('kelapa', kelapa(0, 0, 1), [-54, -130, 112, 134], 1.35); buat('bambu', bambu(0, 0, 1), [-84, -140, 170, 156], .92);
buat('ayam', '<ellipse cy="1" rx="13" ry="4" fill="#24401f" opacity=".28"/><path d="M-4-5v6m7-6v6" stroke="#e09a2b" stroke-width="2.500"/><path d="M-14-20q4 4 8 2 6-1 8-9 8-3 11 3 2 18-11 20-15 0-16-16z" fill="#fff"/><path d="M4-28q-1-6 3-5 1-4 4-1 3 0 1 5z" fill="#d8342c"/><path d="M13-22l6 2-6 3z" fill="#f2b632"/><circle cx="8" cy="-22" r="1.600" fill="#1c1a17"/>', [-18, -38, 40, 44], 1.15);
buat('kucing', '<ellipse cy="1" rx="17" ry="4" fill="#24401f" opacity=".28"/><path d="M-15-4q-10-8-4-18" stroke="#e8963a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-16 0q-2-17 12-17h8q10 0 10 17z" fill="#e8963a"/><path d="M0-30l2-7 6 4h5l6-4 1 8q3 13-10 13T0-30z" fill="#f0a850"/><circle cx="6" cy="-24" r="1.700" fill="#1c1a17"/><circle cx="14" cy="-24" r="1.700" fill="#1c1a17"/><path d="M8-20q2 2 4 0" stroke="#1c1a17" fill="none" stroke-width="1.500"/>', [-28, -42, 54, 48], 1.1);
buat('rebung', '<path d="M-8 0q0-20 8-24 8 4 8 24z" fill="#b98f45"/><path d="M-8 0q8-6 16 0M-6-9q6-5 12 0" stroke="#7a5a25" stroke-width="2" fill="none"/>', [-12, -28, 24, 32], 1.1);
for (const k in WARGA) buat('w-' + k, badan(k, WARGA[k].warna), [0, 0, 100, 122], .74);
buat('w-kakek', gambarTokoh('kakek'), [0, 0, 100, 122], .74);
const ALAT = { cangkul: '<path d="M-14 16L10-12" stroke="#8a5f34" stroke-width="5" stroke-linecap="round"/><path d="M4-18l14 10-4 6-14-9z" fill="#9aa3a8"/>', siram: '<path d="M-10-6h18v18h-18z" fill="#3f9fae"/><path d="M8 0l12-8M-6-6q5-10 12 0" stroke="#2b7886" stroke-width="4" fill="none"/>', tanam: '<path d="M-9-6q9-8 18 0l2 18h-22z" fill="#d9b36a"/><path d="M-3 4q3-6 6 0" stroke="#4f8a3a" stroke-width="3" fill="none"/>' };
for (const k in ALAT) buat('a-' + k, ALAT[k], [-24, -24, 48, 48], .9);
export const ikonAlat = k => `<svg viewBox="-24 -24 48 48" aria-hidden="true">${ALAT[k]}</svg>`;

export function dunia(kv, c, buatPelukis) {
  const L3 = buatPelukis?.(kv, c);
  // c: game() jeda() aksi(target) alat(petak) jalan() sentuhLabel
  const g = L3 ? null : kv.getContext('2d'), mata = { x: 0, y: 0 }, aku = { x: 7.5 * U, y: 14.6 * U, h: 1, dx: 0, dy: 1, jalan: 0, t: 0 }, kendali = { x: 0, y: 0 };
  let W = 0, H = 0, Z = 1, dasar = null, kunci = '', solid = null, target = null, jejak = [], serpih = [], ayun = null, jalur = null, tuju = null, hidup = true, lalu = 0, mancing = null, henti = false, delta = 0;
  const orang = Object.fromEntries([...Object.keys(WARGA), 'kakek'].map((k, i) => [k, { k, x: 0, y: 0, h: 1, jalur: null, nanti: i, tampak: true }]));
  const hewan = [{ k: 'ayam', x: 13 * U, y: 15 * U, r: [11, 15, 15, 16] }, { k: 'ayam2', x: 9 * U, y: 17 * U, r: [6, 16, 10, 18] }, { k: 'kucing', x: 26 * U, y: 21.4 * U, r: [25, 21, 27, 21] }].map(a => ({ ...a, h: 1, tx: a.x, ty: a.y, nanti: 1 }));
  if (c.pos) { aku.x = c.pos[0]; aku.y = c.pos[1]; }

  function lantai(s) {
    const S = L3 ? 1.25 : 1.5, o = document.createElement('canvas'); o.width = LB * U * S; o.height = TG * U * S; const q = o.getContext('2d'); q.scale(S, S);
    const w = LB * U, h = TG * U; q.fillStyle = hujan(s) ? '#4fb04a' : '#63c74d'; q.fillRect(0, 0, w, h);
    for (let y = 0; y < TG; y++) for (let x = 0; x < LB; x++) { if ((x + y) % 2) { q.fillStyle = 'rgb(255 255 255/.045)'; q.fillRect(x * U, y * U, U, U); } const n = L3 ? 99 : (x * 73 + y * 151) % 17; if (n < 6) { q.strokeStyle = '#2f9a3f'; q.lineWidth = 2.5; q.beginPath(); const a = x * U + 8 + n * 5, b = y * U + 30 - n; q.moveTo(a, b); q.lineTo(a - 3, b - 7); q.moveTo(a + 3, b); q.lineTo(a + 4, b - 9); q.moveTo(a + 6, b); q.lineTo(a + 10, b - 6); q.stroke(); } if (n === 9 || n === 13) { for (const [a, b] of [[14, 16], [22, 22], [12, 26]]) { q.fillStyle = n === 9 ? '#fff' : '#f7b7c9'; q.beginPath(); q.arc(x * U + a, y * U + b, 3.4, 0, 7); q.fill(); q.fillStyle = '#f2b632'; q.beginPath(); q.arc(x * U + a, y * U + b, 1.4, 0, 7); q.fill(); } } }
    const garis = (p, l, k) => { q.strokeStyle = k; q.lineWidth = l; q.lineCap = q.lineJoin = 'round'; q.beginPath(); p.forEach(([x, y], i) => { const n = p[i + 1]; if (!i) q.moveTo(x * U, y * U); else if (!n) q.lineTo(x * U, y * U); else { const a = p[i - 1], l1 = Math.hypot(x - a[0], y - a[1]), l2 = Math.hypot(n[0] - x, n[1] - y), r = Math.min(1.1, l1 / 2, l2 / 2); q.lineTo((x + (a[0] - x) / l1 * r) * U, (y + (a[1] - y) / l1 * r) * U); q.quadraticCurveTo(x * U, y * U, (x + (n[0] - x) / l2 * r) * U, (y + (n[1] - y) / l2 * r) * U); } }); q.stroke(); };
    const jl = [[[7, 14.6], [11.5, 15.2], [19, 15.2], [27, 15.2], [36, 15.2], [38, 15.5]], [[19, 8.6], [19, 15.2]], [[8.5, 8.7], [13, 9.6], [19, 9.4], [26, 10.6]], [[25, 15.2], [25, 20.8]], [[13.5, 15.2], [13.5, 19.5], [10.8, 21.6]], [[38.5, 15.2], [38.5, 12]], [[37, 15.2], [37, 21]]];
    for (const p of jl) garis(p, 46, '#c98a3f'); for (const p of jl) garis(p, 37, '#f7cf86');
    // lapangan
    q.fillStyle = s.jadi.taman ? '#64b03f' : '#d2b076'; q.beginPath(); q.roundRect(15 * U, 18.4 * U, 6.4 * U, 5 * U, 18); q.fill(); q.strokeStyle = 'rgb(255 255 255/.75)'; q.lineWidth = 3; q.strokeRect(15.4 * U, 18.8 * U, 5.6 * U, 4.2 * U); q.beginPath(); q.arc(18.2 * U, 20.9 * U, 30, 0, 7); q.moveTo(18.2 * U, 18.8 * U); q.lineTo(18.2 * U, 23 * U); q.stroke();
    // kali
    const tepi = l => { q.beginPath(); for (let y = -1; y <= TG + 1; y += .25) q.lineTo((sungai(y) - l) * U, y * U); for (let y = TG + 1; y >= -1; y -= .25) q.lineTo((sungai(y) + l) * U, y * U); q.closePath(); };
    tepi(1.95); q.fillStyle = s.jadi.beton ? '#b9bcbc' : s.jadi.alami ? '#5fa63f' : '#b08d54'; q.fill(); tepi(1.65); q.fillStyle = hujan(s) ? '#3f8fc4' : '#19a7e0'; q.fill(); tepi(1.1); q.fillStyle = 'rgb(255 255 255/.1)'; q.fill();
    // situ
    const e = (a, k) => { q.fillStyle = k; q.beginPath(); q.ellipse(SITU.x * U, SITU.y * U, SITU.rx * U + a, SITU.ry * U + a, 0, 0, 7); q.fill(); }; e(12, '#b08d54'); e(3, '#0f7fc4'); e(-14, '#22b8f0'); for (const [x, y] of [[36.4, 7.2], [40.6, 9], [39.9, 6.6], [36.9, 9.3]]) { if (L3) break; q.fillStyle = '#5fae5a'; q.beginPath(); q.ellipse(x * U, y * U, 15, 9, 0, .4, 6); q.lineTo(x * U, y * U); q.fill(); q.fillStyle = '#f7a8c0'; q.beginPath(); q.arc(x * U + 6, y * U - 5, 5, 0, 7); q.fill(); }
    const kayu = (x, y, l, t, tegak) => { q.fillStyle = '#7a5530'; q.fillRect(x - 3, y - 3, l + 6, t + 6); q.fillStyle = '#c08a4a'; q.fillRect(x, y, l, t); q.strokeStyle = '#94652f'; q.lineWidth = 2; q.beginPath(); if (tegak) for (let a = x + 14; a < x + l; a += 14) { q.moveTo(a, y); q.lineTo(a, y + t); } else for (let a = y + 14; a < y + t; a += 14) { q.moveTo(x, a); q.lineTo(x + l, a); } q.stroke(); };
    if (!L3) {
    kayu(DERMAGA.x * U + 3, DERMAGA.y * U, U - 6, 2.4 * U); const m = sungai(15); kayu((m - 2.3) * U, 14 * U + 2, 4.6 * U, 2 * U - 6, true); q.fillStyle = '#7a5530'; q.fillRect((m - 2.3) * U, 14 * U - 9, 4.6 * U, 8);
    if (s.jadi.sumur) for (const [x, y] of [[22.4, 17.4], [13, 12.4]]) { q.fillStyle = '#8a8f93'; q.beginPath(); q.ellipse(x * U, y * U, 19, 13, 0, 0, 7); q.fill(); q.fillStyle = '#1f4a66'; q.beginPath(); q.ellipse(x * U, y * U, 13, 8, 0, 0, 7); q.fill(); }
    if (s.jadi.kebun) for (const [x, y] of [[4, 14.6], [21.6, 7.7], [27.4, 19.6], [15.6, 7.7]]) for (let i = 0; i < 3; i++) { q.fillStyle = '#4c9a45'; q.beginPath(); q.arc(x * U + i * 13, y * U, 9, 0, 7); q.fill(); q.fillStyle = '#d8342c'; q.beginPath(); q.arc(x * U + i * 13 + 3, y * U - 2, 3, 0, 7); q.fill(); }
    }
    // pagar ladang
    q.strokeStyle = L3 ? 'transparent' : '#a87c46'; q.lineWidth = 5; const lx = LAHAN.x * U - 8, ly = LAHAN.y * U - 8, ll = LAHAN.l * U + 16, lt = LAHAN.t * U + 16; q.beginPath(); q.moveTo(lx + ll, ly); q.lineTo(lx, ly); q.lineTo(lx, ly + lt); q.lineTo(lx + ll, ly + lt); q.stroke();
    for (let i = 0; i < 24; i++) { const [x, y] = petakXY(i); q.fillStyle = (x + y) % 2 ? '#d9b46a' : '#cfa85c'; q.fillRect(x * U, y * U, U, U); }
    dasar = o; solid = padat(s); L3?.tanah(o, s);
  }
  const tempat = (k, s) => { const kp = s.fase === 'sore' && peristiwa(s) && !s.lakukan.peristiwa; if (kp && k !== 'kakek') { const i = Object.keys(WARGA).indexOf(k); return [16 + i + (i > 2 ? 1 : 0), 9]; } if (s.fase === 'malam') return k === 'asep' || k === 'kakek' ? TITIK[k] : null; if (k === 'vina' && s.hari % 2) return TITIK.lapang; if (k === 'lurah' && s.hari % 3 === 0) return [24, 11]; return TITIK[k]; };
  let fasa = '';
  function tata(s, langsung) { for (const k in orang) { const o = orang[k], t = tempat(k, s); o.tampak = !!t; if (!t) continue; o.asal = t; const r = !langsung && o.x && rute(solid, [Math.floor(o.x / U), Math.floor(o.y / U)], t); if (r) o.jalur = r; else { o.x = (t[0] + .5) * U; o.y = (t[1] + .7) * U; o.jalur = null; } } }
  const bebas = (x, y) => { for (const [a, b] of [[-11, -9], [11, -9], [-11, 3], [11, 3]]) if (solid.has(Math.floor((x + a) / U) + ',' + Math.floor((y + b) / U))) return false; for (const k in orang) { const o = orang[k]; if (o.tampak && !o.jalur && Math.hypot(o.x - x, (o.y - y) * 1.3) < 21 && Math.hypot(o.x - aku.x, (o.y - aku.y) * 1.3) >= 21) return false; } return true; };

  function benda(s) {
    const l = []; for (const k in BANGUNAN) { const b = BANGUNAN[k]; l.push({ jenis: 'tempat', k, x: b.x * U, y: b.y * U, nama: k === 'rumah' ? { siang: 'Rebahan', sore: 'Rumahmu', malam: 'Tidur' }[s.fase] || b.nama : k === 'balai' && s.fase === 'sore' ? 'Berkumpul' : b.nama }); }
    if ((s.lakukan.ikan || 0) < 2) l.push({ jenis: 'mancing', x: 38.5 * U, y: 9.3 * U, nama: 'Memancing' });
    REBUNG.forEach(([x, y], n) => s.lakukan['arebung' + n] || l.push({ jenis: 'rebung', n, x: (x + .5) * U, y: (y + .8) * U, nama: 'Ambil rebung' }));
    for (const k in orang) if (orang[k].tampak) l.push({ jenis: 'warga', k, x: orang[k].x, y: orang[k].y, nama: k === 'kakek' ? 'Kakek Jeda' : WARGA[k].nama });
    for (const h of hewan) l.push({ jenis: 'hewan', k: h.k, x: h.x, y: h.y, nama: h.k === 'kucing' ? 'Elus kucing' : 'Sapa ayam' });
    return l;
  }
  const petakDepan = () => { const a = petakDi((aku.x + aku.dx * 30) / U, (aku.y - 6 + aku.dy * 30) / U); return a >= 0 ? a : petakDi(aku.x / U, (aku.y - 6) / U); };
  function cari(s) {
    const fx = aku.x + aku.dx * 22, fy = aku.y + aku.dy * 22; let b = null, bd = 58;
    for (const o of benda(s)) { const d = Math.hypot(o.x - fx, o.y - fy) - (o.jenis === 'warga' ? 20 : 0); if (d < bd) { bd = d; b = o; } }
    const i = petakDepan(); if (i >= 0 && matang(s.ladang[i])) return { jenis: 'panen', i, x: (petakXY(i)[0] + .5) * U, y: (petakXY(i)[1] + 1) * U, nama: 'Panen' };
    return b;
  }
  const debu = (x, y, w, n = 7, ke = -1) => { if (L3) return L3.debu(x / U, y / U, w, n, ke); for (let i = 0; i < n; i++) serpih.push({ x, y, vx: Math.cos(i * 2.4) * 46, vy: ke * 60 - i * 6, t: .5, w }); };

  function gerak(dt, s) {
    let x = kendali.x, y = kendali.y;
    if (x || y) { jalur = null; tuju = null; if (mancing) { mancing = null; c.batalPancing?.(); } }
    else if (jalur) { const [a, b] = jalur[0], tx = (a + .5) * U, ty = (b + .62) * U, d = Math.hypot(tx - aku.x, ty - aku.y); if (d < 5) { jalur.shift(); if (!jalur.length) { jalur = null; if (tuju) { const t = tuju; tuju = null; const o = t.jenis === 'petak' ? null : benda(s).find(z => z.jenis === t.jenis && z.k === t.k && z.n === t.n); const p = o || t; const dx = p.x - aku.x, dy = p.y - 8 - aku.y, m = Math.hypot(dx, dy) || 1; aku.dx = dx / m; aku.dy = dy / m; if (Math.abs(dx) > 4) aku.h = Math.sign(dx); t.jenis === 'petak' ? c.petak(t.i) : o && m < 95 && c.aksi(o); } } } else { x = (tx - aku.x) / d; y = (ty - aku.y) / d; } }
    const m = Math.hypot(x, y); aku.jalan = m > .15;
    if (aku.jalan) {
      const v = 200 * Math.min(1, m) * dt; x /= m; y /= m; aku.dx = x; aku.dy = y; if (Math.abs(x) > .2) aku.h = Math.sign(x);
      const nx = aku.x + x * v, ny = aku.y + y * v, macet = jalur && !bebas(nx, ny);
      if (jalur && !solid.has(Math.floor(nx / U) + ',' + Math.floor(ny / U)) || bebas(nx, aku.y)) aku.x = nx; if (jalur && !solid.has(Math.floor(aku.x / U) + ',' + Math.floor(ny / U)) || bebas(aku.x, ny)) aku.y = ny; if (macet && ++henti > 400) { jalur = null; henti = 0; }
      aku.t += dt * 11; if (Math.floor(aku.t / Math.PI) !== Math.floor((aku.t - dt * 11) / Math.PI)) c.langkah?.();
    }
    for (const k in orang) {
      const o = orang[k]; if (!o.tampak) continue; const dekat = Math.hypot(o.x - aku.x, o.y - aku.y) < 80; o.jln = false;
      if (o.jalur) { const [a, b] = o.jalur[0], tx = (a + .5) * U, ty = (b + .7) * U, d = Math.hypot(tx - o.x, ty - o.y); if (d < 4) { o.jalur.shift(); if (!o.jalur.length) o.jalur = null; } else { o.x += (tx - o.x) / d * 84 * dt; o.y += (ty - o.y) / d * 84 * dt; if (Math.abs(tx - o.x) > 2) o.h = Math.sign(tx - o.x); o.jln = true; } }
      else if (dekat) o.h = Math.sign(aku.x - o.x) || 1;
      else if ((o.nanti -= dt) < 0) { o.nanti = 3 + (o.n = (o.n || 0) + 1) * 7 % 5; const z = [[1, 0], [0, 0], [-1, 0], [0, 1], [0, 0]][o.n % 5], q = [o.asal[0] + z[0], o.asal[1] + z[1]]; if (!solid.has(q.join())) o.jalur = [q]; }
    }
    for (const h of hewan) { const d = Math.hypot(h.tx - h.x, h.ty - h.y); h.jln = d > 3; if (h.jln) { h.x += (h.tx - h.x) / d * 34 * dt; h.y += (h.ty - h.y) / d * 34 * dt; h.h = Math.sign(h.tx - h.x) || h.h; } else if ((h.nanti -= dt) < 0) { h.n = (h.n || 0) + 1; h.nanti = 1.5 + h.n * 5 % 4; const [a, b, l, t] = h.r; h.tx = (a + .3 + h.n * .37 % 1 * (l - a)) * U; h.ty = (b + .5 + h.n * .61 % 1 * (t - b)) * U; } }
  }

  function tanam(x, y, p) {
    const n = Math.min(1, p.umur / TANAMAN[p.c].hari), w = tenang ? 0 : Math.sin(lalu / 600 + x) * 1.5;
    g.lineCap = 'round';
    for (const [a, b] of p.c === 'singkong' ? [[24, 38]] : [[12, 24], [34, 22], [23, 40]]) {
      const X = x + a, Y = y + b; g.strokeStyle = '#4f9a3a'; g.lineWidth = 3;
      if (n < .3) { g.beginPath(); g.moveTo(X, Y); g.lineTo(X, Y - 7); g.moveTo(X, Y - 6); g.lineTo(X - 5, Y - 11); g.moveTo(X, Y - 6); g.lineTo(X + 5, Y - 11); g.stroke(); continue; }
      if (p.c === 'padi') { const t = 10 + n * 16; g.strokeStyle = n === 1 ? '#d9a92e' : '#6fae3c'; for (const d of [-6, -2, 2, 6]) { g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + d / 2, Y - t, X + d + w, Y - t + Math.abs(d) * .6); g.stroke(); } if (n === 1) { g.fillStyle = '#f2c14b'; for (const d of [-6, 0, 6]) { g.beginPath(); g.ellipse(X + d + w, Y - t + 4, 2.6, 5, d * .06, 0, 7); g.fill(); } } }
      else if (p.c === 'kangkung') { g.fillStyle = '#3f9a45'; for (const d of [-7, 0, 7]) { g.beginPath(); g.ellipse(X + d + w, Y - 5 - n * 8 - (d ? 0 : 5), 4, 4 + n * 5, d * .06, 0, 7); g.fill(); } }
      else { const t = 10 + n * 24; g.strokeStyle = '#8a5a34'; g.lineWidth = 4; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + w, Y - t); g.stroke(); g.fillStyle = '#4c9a45'; for (let i = 0; i < 6; i++) { const r = i * 1.05 + .3; g.beginPath(); g.ellipse(X + w + Math.cos(r) * (6 + n * 7), Y - t + Math.sin(r) * (4 + n * 3), 5 + n * 4, 2.6 + n, r, 0, 7); g.fill(); } if (n === 1) { g.fillStyle = '#a8703f'; for (const d of [-9, 0, 9]) { g.beginPath(); g.ellipse(X + d, Y + 2, 3.6, 7, d * .09, 0, 7); g.fill(); } } }
    }
  }
  const lukis = (n, x, y, h = 1, sudut = 0, k = 1) => { const b = gbr[n]; if (!b?.i.complete || !b.i.naturalWidth) return; g.save(); g.translate(x, y); if (sudut) g.rotate(sudut); g.scale(h * k, k); g.drawImage(b.i, b.x, b.y, b.l, b.t); g.restore(); };
  // potret 100x122 bertumpu di kaki
  const berdiri = (n, x, y, h, jln, t) => { const b = gbr[n]; if (!b?.i.naturalWidth) return; const l = jln && !tenang ? Math.abs(Math.sin(t)) * 6 : tenang ? 0 : Math.sin(lalu / 480 + x) * .8, r = jln && !tenang ? Math.sin(t) * .075 : 0; g.fillStyle = 'rgb(24 44 20/.28)'; g.beginPath(); g.ellipse(x, y, 19 - l * .6, 6, 0, 0, 7); g.fill(); g.save(); g.translate(x, y - l); g.rotate(r); g.scale(h, 1); g.drawImage(b.i, -b.l / 2, -b.t * .955, b.l, b.t); g.restore(); };
  function label(t, x, y, w = '#f2b632', huruf = 'A') { g.font = '800 14px Nunito,sans-serif'; const l = g.measureText(t).width + (huruf ? 42 : 20); x = Math.max(mata.x + l / 2 + 6, Math.min(mata.x + W / Z - l / 2 - 6, x)); g.fillStyle = 'rgb(20 45 34/.92)'; g.beginPath(); g.roundRect(x - l / 2, y - 26, l, 27, 9); g.fill(); g.textBaseline = 'middle'; let a = x - l / 2 + 10; if (huruf) { g.fillStyle = w; g.beginPath(); g.arc(a + 9, y - 12.500, 9, 0, 7); g.fill(); g.fillStyle = '#2a1d05'; g.textAlign = 'center'; g.fillText(huruf, a + 9, y - 12); a += 24; } g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText(t, a, y - 12); }

  function lukisSemua(s) {
    const jam = c.jam(), kd = `${hujan(s)}|${Object.keys(s.jadi)}`; if (kd !== kunci) { kunci = kd; lantai(s); }
    const f = `${s.hari}${s.fase}${!!s.lakukan.peristiwa}`; if (f !== fasa) { tata(s, !fasa || s.fase === 'pagi'); fasa = f; }
    if (L3) { target = c.jeda() || s.fase === 'pagi' ? null : cari(s); L3.lukis(s, { aku, orang, hewan, petakDepan, ayun, mancing, target }, delta, lalu); return; }
    const vw = W / Z, vh = H / Z, bx = Math.max(0, LB * U - vw), by = Math.max(0, TG * U - vh); mata.x = Math.max(0, Math.min(bx, aku.x - vw / 2)); mata.y = Math.max(0, Math.min(by, aku.y - 40 - vh * (c.bawah?.() || .5)));
    const D = kv.width / W; g.setTransform(D * Z, 0, 0, D * Z, -Math.round(mata.x * D * Z), -Math.round(mata.y * D * Z)); const S = 1.5;
    const kx = Math.max(0, mata.x), ky = Math.max(0, mata.y), kl = Math.min(vw + 2, LB * U - kx), kt = Math.min(vh + 2, TG * U - ky); g.fillStyle = '#4f8a3f'; g.fillRect(mata.x - 4, mata.y - 4, vw + 8, vh + 8); g.drawImage(dasar, kx * S, ky * S, kl * S, kt * S, kx, ky, kl, kt);
    // riak air
    g.strokeStyle = 'rgb(255 255 255/.5)'; g.lineWidth = 2.5; g.lineCap = 'round'; const wt = tenang ? 0 : lalu / 1000; for (let i = 0; i < 26; i++) { const y = (i * 1.31 + wt * (hujan(s) ? 1.7 : .8)) % TG; if (y > 13.7 && y < 16.2) continue; const x = sungai(y) + Math.sin(i * 7) * 1.1; g.globalAlpha = .6; g.beginPath(); g.moveTo(x * U, y * U); g.lineTo((x + .06) * U, y * U + 15); g.stroke(); } g.globalAlpha = 1;
    // petak
    for (let i = 0; i < 24; i++) { const p = s.ladang[i]; if (!p) continue; const [a, b] = petakXY(i), x = a * U, y = b * U; g.fillStyle = p.air ? '#6a4426' : '#9a6a3d'; g.beginPath(); g.roundRect(x + 2, y + 2, U - 4, U - 4, 8); g.fill(); g.strokeStyle = p.air ? '#523218' : '#7d5229'; g.lineWidth = 3; g.beginPath(); for (const d of [13, 24, 35]) { g.moveTo(x + 8, y + d); g.lineTo(x + U - 8, y + d); } g.stroke(); }
    const depan = s.fase === 'siang' ? petakDepan() : -1; if (depan >= 0 && !c.jeda()) { const [a, b] = petakXY(depan); g.strokeStyle = '#fff'; g.lineWidth = 3; g.setLineDash([9, 6]); g.strokeRect(a * U + 3, b * U + 3, U - 6, U - 6); g.setLineDash([]); }
    // benda bertumpuk menurut y
    const q = []; const t = (y, z) => q.push([y, z]), tampil = (x, y) => x > mata.x - 130 && x < mata.x + vw + 130 && y > mata.y - 40 && y < mata.y + vh + 190;
    s.ladang.forEach((p, i) => { if (p?.c) { const [a, b] = petakXY(i); t((b + .75) * U, () => tanam(a * U, b * U, p)); } });
    const G = (n, x, y) => tampil(x, y) && t(y, () => { const b = gbr[n], tutup = y > aku.y + 4 && y - aku.y < b.t * .8 && Math.abs(x - aku.x) < b.l * .42; if (tutup) g.globalAlpha = .45; lukis(n, x, y); g.globalAlpha = 1; });
    for (const k in BANGUNAN) { const b = BANGUNAN[k], n = k === 'pos' ? (s.jadi.pos ? 'pos1' : 'pos0') : k === 'sanggar' ? (s.jadi.sanggar ? 'sanggar' : 'kosong') : gbr[k] && k !== 'bambu' ? k : 'papan'; G(n, b.x * U, b.y * U - 3); }
    if (s.jadi.pasar) G('pasar', 37 * U, 24 * U - 3);
    for (const [x, y] of RUMPUN) G('bambu', (x + .5) * U, (y + .9) * U); POHON.forEach(([x, y], i) => G(i % 3 && !s.jadi.kebun ? 'pohon' : 'pohon2', (x + .5) * U, (y + .85) * U)); for (const [x, y] of KELAPA) G('kelapa', (x + .5) * U, (y + .85) * U);
    if (s.jadi.alami) for (const y of [4, 7, 11, 18, 22, 25]) for (const d of [-2.2, 2.2]) G('pohon2', (sungai(y) + d) * U, y * U);
    for (let x = 0; x < LB; x += 1.35) { if (Math.abs(x - sungai(1)) > 2.6) { G('pohon', x * U, 1.6 * U); } if (Math.abs(x - sungai(29)) > 2.6) G(x % 2 < 1 ? 'pohon2' : 'pohon', x * U, 30.5 * U); } for (let y = 3; y < TG; y += 1.5) { G('pohon', .3 * U, y * U); G('pohon2', (LB - .3) * U, y * U); }
    REBUNG.forEach(([x, y], n) => s.lakukan['arebung' + n] || G('rebung', (x + .5) * U, (y + .8) * U));
    if (s.kerja) { const k = { pos: 'pos', sumur: 'lapangan', kebun: 'ladang', sanggar: 'sanggar', pasar: 'sanggar', taman: 'lapangan', alami: 'kali', beton: 'kali' }[s.kerja.id], [x, y] = TITIK[k]; t(y * U + 60, () => label(`Dibangun, ${s.kerja.sisa} hari lagi`, (x + .5) * U, y * U - 62, '', '')); }
    for (const k in orang) { const o = orang[k]; if (o.tampak && tampil(o.x, o.y)) t(o.y, () => { berdiri('w-' + k, o.x, o.y, o.h, o.jln, lalu / 95); if (k !== 'kakek' && s.fase !== 'pagi' && s.kunjung[k] !== s.hari) { g.fillStyle = '#fffdf6'; g.beginPath(); g.roundRect(o.x - 13, o.y - 108, 26, 17, 7); g.fill(); g.fillStyle = '#1d4a3a'; for (const d of [-6, 0, 6]) { g.beginPath(); g.arc(o.x + d, o.y - 99, 2, 0, 7); g.fill(); } } }); }
    for (const h of hewan) t(h.y, () => lukis(h.k === 'kucing' ? 'kucing' : 'ayam', h.x, h.y - (h.jln && !tenang ? Math.abs(Math.sin(lalu / 80)) * 3 : 0), h.h));
    t(aku.y, () => {
      berdiri('aku', aku.x, aku.y, aku.h, aku.jalan, aku.t);
      if (ayun) { const n = 1 - ayun.t / .34, a = ayun.k === 'cangkul' ? -1.5 + n * 2.3 : ayun.k === 'siram' ? .5 : 0; lukis('a-' + ayun.k, aku.x + aku.h * 26, aku.y - 40 + (ayun.k === 'cangkul' ? n * 18 : 0), aku.h, a * aku.h); }
      if (mancing) { g.strokeStyle = '#6b4023'; g.lineWidth = 3; g.beginPath(); g.moveTo(aku.x + 14, aku.y - 34); g.lineTo(aku.x + 52, aku.y - 74); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 1; const yy = aku.y - 44 + Math.sin(lalu / 400) * 2; g.beginPath(); g.moveTo(aku.x + 52, aku.y - 74); g.lineTo(aku.x + 62, yy); g.stroke(); g.fillStyle = '#d8342c'; g.beginPath(); g.arc(aku.x + 62, yy, 5, 0, 7); g.fill(); }
    });
    q.sort((a, b) => a[0] - b[0]); for (const z of q) z[1]();
    for (const z of serpih) { g.globalAlpha = Math.min(1, z.t * 3); g.fillStyle = z.w; g.beginPath(); g.arc(z.x, z.y, 3.2, 0, 7); g.fill(); } g.globalAlpha = 1;
    // cahaya hari
    const warna = jam < 7.5 ? ['255,190,110', .2 * (7.5 - jam) / 1.5] : jam < 15.5 ? ['255,255,255', 0] : jam < 18 ? ['245,110,40', .26 * (jam - 15.5) / 2.5] : jam < 19 ? ['60,40,90', .4] : ['12,26,66', .56]; if (hujan(s) && jam < 18) { g.fillStyle = 'rgb(60 84 100/.2)'; g.fillRect(mata.x, mata.y, vw, vh); }
    if (warna[1] > 0) { g.fillStyle = `rgba(${warna})`; g.fillRect(mata.x - 2, mata.y - 2, vw + 4, vh + 4); }
    if (jam >= 18) { g.globalCompositeOperation = 'lighter'; const l = (x, y, r, a = .5) => { const z = g.createRadialGradient(x, y, 0, x, y, r); z.addColorStop(0, `rgba(255,190,90,${a})`); z.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = z; g.fillRect(x - r, y - r, r * 2, r * 2); }; l(7 * U, 13.4 * U, 140); l(19 * U, 7.3 * U, 170); l(26 * U, 9.2 * U, 130, .6); l(25 * U, 19.2 * U, 160, .6); if (s.jadi.sanggar) l(37 * U, 19.2 * U, 140); l(aku.x, aku.y - 24, 105, .28); if (!tenang) for (let i = 0; i < 14; i++) { const x = (35 + i * 37 % 80 / 10) * U + Math.sin(lalu / 900 + i) * 20, y = (5 + i * 23 % 80 / 10) * U + Math.cos(lalu / 1100 + i * 2) * 16; l(x, y, 9, .5 + .4 * Math.sin(lalu / 400 + i)); } g.globalCompositeOperation = 'source-over'; }
    if (hujan(s) && s.fase !== 'pagi') { g.strokeStyle = 'rgb(225 240 248/.5)'; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i < 70; i++) { const x = mata.x + (i * 137.5 + (tenang ? 0 : -lalu * .06)) % vw, X = x < mata.x ? x + vw : x, y = mata.y + (i * 61.7 + (tenang ? 0 : lalu * .62)) % vh; g.moveTo(X, y); g.lineTo(X - 5, y + 17); } g.stroke(); }
    target = c.jeda() || s.fase === 'pagi' ? null : cari(s); if (target && !mancing) label(target.nama, target.x, Math.max(mata.y + 74 / Z + 26, target.y - (target.jenis === 'warga' ? 112 : target.jenis === 'tempat' ? (['balai', 'rumah', 'warung', 'sanggar'].includes(target.k) ? 40 : 64) : 46)));
    if (s.fase === 'sore' && peristiwa(s) && !s.lakukan.peristiwa) { const x = 19 * U, y = 5.1 * U + (tenang ? 0 : Math.sin(lalu / 250) * 4); label('Warga berkumpul', x, y, '', ''); }
    if (mancing) { const m = (mancing.t % 10); label(m < 4 ? 'Tarik napas…' : 'Hembuskan pelan…', aku.x, aku.y - 104, '', ''); }
  }
  function bingkai(t) {
    if (!hidup) return; requestAnimationFrame(bingkai); const dt = Math.min(.05, (t - lalu) / 1000 || 0); lalu = t; delta = dt; const s = c.game(); if (!s || !W || document.hidden) return;
    if (!fasa) lukisSemua(s); if (!c.jeda()) { gerak(dt, s); c.detak?.(dt); if (mancing && (mancing.t += dt) >= 20) { mancing = null; c.pancingSelesai(); } }
    if (ayun && (ayun.t -= dt) <= 0) ayun = null; serpih = serpih.filter(z => (z.t -= dt) > 0); for (const z of serpih) { z.x += z.vx * dt; z.y += z.vy * dt; z.vy += 260 * dt; }
    lukisSemua(s);
  }
  const ukur = () => { W = kv.clientWidth; H = kv.clientHeight; if (L3) { if (W && H) L3.ukur(W, H); return; } const D = Math.min(2, devicePixelRatio || 1); kv.width = W * D; kv.height = H * D; Z = Math.max(.8, Math.min(1.7, Math.min(W / (8.6 * U), H / (11 * U)))); }, ro = new ResizeObserver(ukur); ro.observe(kv); ukur();
  // ketuk dunia: berjalan ke sana, lalu berinteraksi
  function menuju(o, x, y) {
    const s = c.game(), i = petakDi(x / U, y / U); if (!o && i >= 0) o = { jenis: 'petak', i, x: (petakXY(i)[0] + .5) * U, y: (petakXY(i)[1] + .7) * U };
    const z = o?.jenis === 'petak' ? petakXY(o.i) : o ? [Math.floor(o.x / U), Math.floor((o.y - (o.jenis === 'tempat' ? 0 : 6)) / U)] : [Math.floor(x / U), Math.floor(y / U)]; mancing = null;
    const rr = rute(solid, [Math.floor(aku.x / U), Math.floor(aku.y / U)], z); if (!rr) return false; if (o?.jenis === 'warga' && rr.length > 1) rr.pop(); jalur = rr; tuju = o; henti = 0; return true;
  }
  kv.addEventListener('pointerdown', e => {
    if (c.jeda()) return; const r = kv.getBoundingClientRect(), s = c.game(); let x, y, o = null, d = 60;
    if (L3) { const q = L3.tunjuk(e.clientX - r.left, e.clientY - r.top); x = q.x; y = q.y; if (q.o) o = benda(s).find(b => b.jenis === q.o.jenis && b.k === q.o.k) || null; if (!o) { d = 40; for (const b of benda(s)) { const z = Math.hypot(b.x - x, b.y - y); if (z < d && b.jenis !== 'tempat') { d = z; o = b; } } } }
    else { x = (e.clientX - r.left) / Z + mata.x; y = (e.clientY - r.top) / Z + mata.y; for (const b of benda(s)) { const z = Math.hypot(b.x - x, (b.y - (b.jenis === 'warga' ? 40 : b.jenis === 'tempat' ? 34 : 10)) - y); if (z < d) { d = z; o = b; } } if (petakDi(x / U, y / U) >= 0) o = null; }
    menuju(o, x, y);
  });
  requestAnimationFrame(bingkai);
  return {
    kendali, aku, petakDepan, get target() { return target; }, get sibuk() { return !!mancing; },
    tokoh(id) { if (L3) return L3.tokoh(id); buat('aku', gambarTokoh(id), [0, 0, 100, 122], .74); },
    ayun(k) { ayun = { k, t: .34 }; const i = petakDepan(), [x, y] = i >= 0 ? petakXY(i) : [aku.x / U + aku.dx * .7 - .5, aku.y / U + aku.dy * .7 - .5]; debu((x + .5) * U, (y + .5) * U, k === 'siram' ? '#8fd3e0' : k === 'tanam' ? '#e6c878' : '#7d5229', 8, k === 'siram' ? -.4 : -1.4); },
    kilau(x, y) { debu(x, y, '#ffe08a', 9, -1.8); }, mancing() { mancing = { t: 0 }; aku.h = 1; },
    ke(k) { const [x, y] = TITIK[k]; aku.x = (x + .5) * U; aku.y = (y + .62) * U; jalur = null; aku.dx = 0; aku.dy = -1; },
    ke2(jenis, k) { const o = benda(c.game()).find(b => b.jenis === jenis && b.k === k); return o; },
    pos: () => [Math.round(aku.x), Math.round(aku.y)], segarkan() { kunci = ''; fasa = ''; }, tutup() { hidup = false; ro.disconnect(); L3?.tutup(); }, antar(k) { const o = benda(c.game()).find(b => b.jenis === 'tempat' && b.k === k); return !!o && !!solid && menuju(o, o.x, o.y); }, get berjalan() { return !!jalur; },
  };
}
