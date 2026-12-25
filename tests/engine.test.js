import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import * as E from '../src/engine.js'; import * as C from '../src/content.js'; import * as W from '../src/dagang.js'; import * as J from '../src/jaga.js'; import * as K from '../src/kripto.js';
const jl = (s, ...a) => E.jalankan(s, ...a).s;
const coba = (s, ...a) => { try { return jl(s, ...a); } catch (e) { if (e instanceof E.Galat) return s; throw e; } };
export function main(strategi, tokoh = 'jaka', n = 70) {
  let s = E.baru({ tokoh }), krisis = 0;
  for (let d = 0; d < n; d++) {
    if (strategi !== 'diam') { s = coba(s, 'jawab', d % 4 ? 1 : 0); for (const k of ['ladang', 'kunjung', 'santai']) s = coba(s, 'niat', k); }
    s = jl(s, 'mulai'); if (s.krisis) { krisis++; while (s.krisis) s = jl(s, 'pulih'); }
    if (strategi === 'rajin') {
      for (let i = 0; i < 24; i++) { s = coba(s, 'ladang', 'panen', i); s = coba(s, 'ladang', 'cangkul', i); s = coba(s, 'ladang', 'tanam', i, 'singkong'); s = coba(s, 'ladang', 'siram', i); }
      if (!s.kerja) for (const id of ['sumur', 'kebun', 'alami', 'pos', 'sanggar', 'pasar', 'taman']) if (!s.jadi[id]) {
        const p = C.PROYEK[id];
        if (p.besar && !s.setuju[id]) { if (E.hitungSuara(s, id).total >= 60) s = coba(s, 'ajukan', id); else continue; }
        const x = s; s = coba(s, 'bangun', id, 'got'); if (x !== s || s.kerja) break;
      }
      if (s.ten < 50) for (const k of ['tancap', 'ngopi', 'catur']) s = coba(s, 'santai', k);
      const w = Object.keys(C.WARGA); for (let i = 0; i < 6 && s.aksi; i++) s = coba(s, 'santai', Object.keys(C.SANTAI)[(d + i) % 4]); for (const k of w) s = coba(s, 'kunjungi', k);
    }
    if (E.nilaiTas(s)) s = jl(s, 'setor', .5); s = jl(s, 'sore');
    if (s.fase === 'sore') { const x = s; for (const i of strategi === 'diam' ? [3, 2, 1, 0] : [0, 1, 2]) if (s.fase === 'sore') s = coba(s, 'pilih', i); assert.notEqual(s, x, 'peristiwa selalu punya pilihan yang bisa diambil'); }
    s = jl(s, 'tidur');
    for (const k of ['kas', 'tab', 'trust', 'ten', 'eko', 'ling', 'sos', 'bud']) assert.ok(s[k] >= 0 && Number.isFinite(s[k]), k);
  }
  return { s, krisis };
}
test('strategi rajin mencapai kampung tangguh, dengan semua tokoh', () => { for (const t of C.TOKOH) { const { s } = main('rajin', t.id); console.log(t.id.padEnd(9), s.nilaiMusim.join(' '), 'kas', s.kas); assert.ok(s.tamat); assert.ok(s.tangguh, t.id + ' ' + s.nilaiMusim); } });
test('bermain pasif: krisis terjadi, selalu pulih, tidak pernah buntu', () => { const { s, krisis } = main('diam'); console.log('diam', s.nilaiMusim.join(' '), 'krisis', krisis); assert.ok(krisis > 0 && s.tamat && !s.tangguh); });
test('aksi tidak mengubah keadaan lama', () => { const s = E.baru(), x = JSON.stringify(s); jl(s, 'mulai'); assert.equal(JSON.stringify(s), x); });
test('deterministik: pilihan sama, hasil sama', () => { assert.deepEqual(main('rajin').s, main('rajin').s); assert.ok(!/Math\.random/.test(readFileSync(new URL('../src/engine.js', import.meta.url), 'utf8'))); });
test('ladang: cangkul, tanam, siram, tumbuh hanya bila basah, panen, beri', () => {
  let s = jl(E.baru(), 'mulai'); const t = (...a) => s = jl(s, ...a), esok = () => { t('sore'); if (s.fase === 'sore') t('pilih', 1); t('tidur'); t('mulai'); };
  assert.throws(() => t('ladang', 'tanam', 0, 'kangkung'), /Cangkul/); for (const i of [0, 1]) { t('ladang', 'cangkul', i); t('ladang', 'tanam', i, 'kangkung'); } t('ladang', 'siram', 0); esok(); t('ladang', 'siram', 0); esok();
  assert.equal(s.ladang[1].umur, 0); t('ladang', 'panen', 0); assert.equal(s.tas.kangkung, 1); assert.throws(() => t('ladang', 'panen', 1)); const r = s.rel.raka; t('beri', 'raka', 'kangkung'); assert.equal(s.rel.raka, r + 8); assert.deepEqual(s.tas, {});
});
test('energi membatasi ladang, pulih dengan santai dan tidur', () => { let s = jl(E.baru(), 'mulai'); s.energi = 3; assert.throws(() => jl(s, 'ladang', 'cangkul', 0), /pegal/); assert.equal(jl(s, 'santai', 'ngopi').energi, 43); });
test('ikan dan rebung jumlahnya tetap', () => { let s = jl(E.baru(), 'mulai'); for (const n of [0, 1]) s = jl(s, 'ambil', 'ikan', n); assert.throws(() => jl(s, 'ambil', 'ikan', 2)); s = jl(s, 'ambil', 'rebung', 0); assert.throws(() => jl(s, 'ambil', 'rebung', 0)); });
test('simpanan versi 1 dapat dibuka', () => { const s = E.baru(); s.v = 1; delete s.warung; s.ladang = [{ c: 'padi', umur: 6 }, null, null, null, null, null]; s.hasil = 500; const x = E.perbarui(s); assert.equal(x.ladang.length, 24); assert.ok(E.matang(x.ladang[0])); assert.equal(x.tab, 30500); });
test('dunia: semua tempat, warga, dan petak bisa dicapai dari rumah', async () => { const D = await import('../src/peta.js'); const g = D.jangkauan(E.baru()); for (const [k, [x, y]] of Object.entries(D.TITIK)) assert.ok(g.has(x + ',' + y), k); for (let i = 0; i < 24; i++) { const [x, y] = D.petakXY(i); assert.ok(g.has(x + ',' + y)); } });
test('warung: sebulan berdagang selalu bisa dilayani, bon kembali, laba masuk akal', () => {
  let s = E.baru(); const awal = s.tab; let layan = 0, bon = 0;
  for (let h = 0; h < 30; h++) {
    s = jl(s, 'mulai'); while (s.krisis) s = jl(s, 'pulih'); s = coba(s, 'isiRak');
    while (E.warungBuka(s)) { const c = E.ceritaWarung(s); if (c) { s = jl(s, 'dengar', 0); continue; } const i = s.warung.tgl === s.hari ? s.warung.i : 0, p = W.pesanan(s.warung, s.hari, i), isi = {}; assert.ok(p.uang >= W.total(p.isi)); assert.equal(W.pecah(p.uang - W.total(p.isi)).reduce((a, b) => a + b, 0), p.uang - W.total(p.isi)); for (const k in p.isi) { const n = Math.min(p.isi[k], s.warung.stok[k] || 0); if (n) isi[k] = n; } if (p.bon) bon++; s = jl(s, 'layani', isi, p.bon ? 'bon' : 'lunas'); layan++; }
    s = jl(s, 'sore'); if (s.fase === 'sore') s = jl(s, 'pilih', 1); s = jl(s, 'tidur');
  }
  console.log('warung 30 hari: pembeli', layan, 'bon', bon, 'tingkat', W.tingkat(s.warung.n), 'tabungan', awal, '->', s.tab); assert.ok(W.tingkat(s.warung.n) === 5 && bon > 0 && s.warung.bon.length <= 2 && s.tab > awal);
});
test('warung: barang yang tidak dipesan atau habis ditolak', () => { const s = jl(E.baru(), 'mulai'), p = W.pesanan(s.warung, 1, 0), lain = Object.keys(W.BARANG).find(k => !p.isi[k]); assert.throws(() => jl(s, 'layani', { [lain]: 1 }, 'lunas'), E.Galat); assert.throws(() => jl(s, 'layani', { [Object.keys(p.isi)[0]]: 9 }, 'lunas'), E.Galat); assert.throws(() => jl(s, 'layani', p.isi, 'bon'), E.Galat); });
test('gambar: semua barang, pembeli, dan pecahan uang punya gambar', async () => {
  const L = await import('../src/lukis.js'); for (const k in W.BARANG) assert.ok(!L.barang(k).includes('undefined'), k);
  for (const k in W.PEMBELI) for (const w of ['biasa', 'senang', 'ragu']) assert.ok(!/undefined|NaN/.test(L.orang(W.PEMBELI[k], w)), k);
  for (let n = 0; n < 100; n += 12) for (let h = 1; h < 60; h++) for (let i = 0; i < 8; i++) { const w = W.warungBaru(); w.n = n; if (h % 2) w.stok.singkong = 2; const p = W.pesanan(w, h, i); L.uang(p.uang); for (const u of W.pecah(p.uang - W.total(p.isi))) L.uang(u); assert.ok(p.uang >= W.total(p.isi)); }
});
test('batas aksi tiga per hari', () => { let s = jl(E.baru(), 'mulai'); for (const k of ['ngopi', 'catur', 'bambu']) s = jl(s, 'santai', k); assert.throws(() => jl(s, 'santai', 'tancap'), E.Galat); });
test('proyek besar wajib musyawarah; memaksa ada akibatnya', () => { let s = jl(E.baru(), 'mulai'); assert.throws(() => jl(s, 'bangun', 'alami', 'got'), /musyawarah/); s = jl(s, 'paksa', 'alami'); assert.equal(s.trust, 38); });
test('beton hanya lewat kontraktor', () => { let s = jl(jl(E.baru(), 'mulai'), 'paksa', 'beton'); assert.throws(() => jl(s, 'bangun', 'beton', 'got'), E.Galat); });
test('titip modal: maksimal 10% tabungan, sekali semusim, kas tak tersentuh', () => { let s = E.baru(); assert.throws(() => jl(s, 'titip', 'koin', 3001), E.Galat); assert.throws(() => jl(s, 'titip', 'koin', -5), E.Galat); const k = s.kas; s = jl(s, 'titip', 'koin', 3000); assert.equal(s.kas, k); assert.throws(() => jl(s, 'titip', 'simpan', 100), E.Galat); });
test('minimal sepuluh tokoh, id unik', () => { assert.ok(C.TOKOH.length >= 10); assert.equal(new Set(C.TOKOH.map(t => t.id)).size, C.TOKOH.length); });
test('batas sesi mengunci delapan jam', () => { const j = J.jagaBaru(), t = new Date(2026, 0, 5, 23, 50); let kena = false; for (let i = 0; i < 1800 && !kena; i++) kena = J.detak(j, 1000, t); assert.ok(kena); assert.ok(J.terkunci(j, new Date(+t + 7.9 * 36e5))); assert.ok(!J.terkunci(j, new Date(+t + 8.1 * 36e5))); J.setBatas(j, 500); assert.equal(j.batas, 60); });
test('hari berat tidak menghapus total', () => { const j = J.jagaBaru(); for (let d = 1; d <= 5; d++) J.sapa(j, 'jaga', new Date(2026, 0, d)); assert.equal(j.beruntun, 5); J.sapa(j, 'jaga', new Date(2026, 0, 5)); assert.equal(j.total, 5); J.sapa(j, 'berat', new Date(2026, 0, 6)); assert.deepEqual([j.beruntun, j.total], [0, 5]); J.sapa(j, 'jaga', new Date(2026, 0, 7)); assert.equal(j.beruntun, 1); });
test('gerbang titip modal tertutup secara bawaan', () => { assert.ok(J.syaratTitip({}, J.jagaBaru(), E.baru()).every(x => !x[1])); });
test('jurnal: sandi benar membuka, sandi salah gagal', async () => { const g = K.garamBaru(), k = await K.kunciDari('melati putih', g), c = await K.tutup(k, { teks: 'halo é' }); assert.ok(!JSON.stringify(c).includes('halo')); assert.equal((await K.buka(k, c)).teks, 'halo é'); await assert.rejects(async () => K.buka(await K.kunciDari('melati merah', g), c)); });
test('kata terlarang tidak muncul di naskah', () => {
  const pola = new RegExp(`(?<![a-z])(${C.TERLARANG.join('|')})(?![a-z])`, 'i'), salah = [], cek = (v, d) => { if (typeof v === 'string') { if (pola.test(v)) salah.push(d + ': ' + v); } else if (v && typeof v === 'object') for (const k in v) cek(v[k], d + '.' + k); };
  for (const k in C) if (k !== 'TERLARANG') cek(C[k], k);
  for (const f of ['../src/ui.js', '../src/scene.js', '../src/dunia.js', '../src/dagang.js', '../src/warung.js', '../src/engine.js', '../index.html']) { let t; try { t = readFileSync(new URL(f, import.meta.url), 'utf8'); } catch { continue; } t = t.replace(/\breturn\b/g, ''); t.split('\n').forEach((b, i) => { if (pola.test(b)) salah.push(`${f}:${i + 1} ${b.match(pola)[0]}`); }); }
  assert.deepEqual(salah, []);
});
