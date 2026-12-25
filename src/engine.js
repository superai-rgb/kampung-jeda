// Mesin permainan. Fungsi murni: keadaan lama + aksi -> keadaan baru. Tanpa DOM, tanpa angka acak.
import { TOKOH, WARGA, TANAMAN, PROYEK, SANTAI, ILMU, KABAR, PERMINTAAN, PERISTIWA, KRISIS, TITIPAN, BAWAAN, SUKA, TERIMA } from './content.js';

import * as D from './dagang.js';

export class Galat extends Error {}
const tolak = m => { throw new Galat(m); };
const jepit = (n, a = 0, b = 100) => Math.max(a, Math.min(b, n));
export const HARI_TAMAT = 70, AKSI = 3, PETAK = 24;
export const rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+$)/g, '.');

export function baru({ nama = 'Ketua', kampung = 'Kampung Jeda', tokoh = 'jaka' } = {}) {
  const s = {
    v: 3, warung: D.warungBaru(), nama, kampung, tokoh, hari: 1, fase: 'pagi', aksi: AKSI,
    kas: 100000, tab: 30000, trust: 50, ten: 80, eko: 48, ling: 50, sos: 50, bud: 48,
    tampung: 38, iuran: 24000, tas: {}, energi: 100,
    rel: Object.fromEntries(Object.keys(WARGA).map(k => [k, 45])),
    ladang: Array(PETAK).fill(null), jadi: {}, kerja: null, setuju: {}, lobi: {},
    ilmu: {}, baca: [], niat: [], lakukan: {}, kunjung: {}, krisis: null,
    baik: 0, tangguh: false, tamat: false, titip: null, titipMusim: 0, jejak: [], nilaiMusim: [],
  };
  terap(s, tokohNya(s).awal || {});
  return s;
}
export const tokohNya = s => TOKOH.find(t => t.id === s.tokoh) || TOKOH[0];
export const musim = s => Math.floor((s.hari - 1) / 7);
export const tahun = s => 1985 + musim(s);
export const hariMusim = s => (s.hari - 1) % 7 + 1;
export const hujan = s => hariMusim(s) >= 5;
export const ibkk = s => Math.round((s.eko + s.ling + s.sos + s.bud) / 4);
export const debit = s => 42 + 4 * Math.min(musim(s), 9);
export const luapan = s => Math.max(0, debit(s) - s.tampung);
export const peristiwa = s => hariMusim(s) === 4 && PERISTIWA[musim(s)] || null;
export const permintaan = s => s.hari % 2 ? PERMINTAAN[(s.hari - 1) / 2 % PERMINTAAN.length] : null;

export function terap(s, fx = {}) {
  for (const [k, v] of Object.entries(fx)) {
    if (k === 'rel') for (const [w, d] of Object.entries(v)) s.rel[w] = jepit(s.rel[w] + d);
    else if (k === 'tabPersen') s.tab = Math.round(s.tab * (1 + v / 100));
    else if (k === 'baca') s.baca.includes(v) || s.baca.push(v);
    else if (['kas', 'tab'].includes(k)) s[k] = Math.max(0, s[k] + v);
    else if (['tampung', 'iuran'].includes(k)) s[k] += v;
    // Makin tinggi suatu nilai, makin kecil kenaikannya: tidak bisa dipompa dengan satu kegiatan.
    else s[k] = jepit(s[k] + (v > 0 && ['eko', 'ling', 'sos', 'bud'].includes(k) && s[k] > 70 ? v / 2 : v));
  }
}
const sanggup = (s, fx) => { if (fx.kas < 0 && s.kas + fx.kas < 0) tolak('Kas kampung belum cukup.'); if (fx.ten < 0 && s.ten + fx.ten < 0) tolak('Warga terlalu lelah untuk itu.'); };
const pakai = s => { s.fase === 'siang' || tolak('Ini dikerjakan siang hari.'); s.krisis && tolak('Kampung sedang bangkit bersama. Selesaikan itu dulu.'); s.aksi > 0 || tolak('Kegiatan hari ini sudah cukup. Lanjutkan ke sore.'); s.aksi--; };
export const ceritaWarung = s => s.hari % 3 === 2 && s.warung.dengar !== s.hari && s.warung.tgl === s.hari && s.warung.i === 2 ? D.CERITA[s.warung.cerita % D.CERITA.length] : null;
const catat = (s, t) => { s.jejak.unshift({ th: tahun(s), hari: s.hari, t }); s.jejak.length = Math.min(s.jejak.length, 40); };

export function biaya(s, id, cara) {
  const p = PROYEK[id], t = tokohNya(s);
  if (cara === 'kon') return { kas: Math.round(p.kon * (1 - (t.murah || 0))), ten: 0, hari: p.konHari };
  return { kas: p.got, ten: Math.round(p.ten * (1 - (t.ringan || 0) - (s.ilmu.las >= 3 ? .2 : 0))), hari: p.gotHari };
}
export const matang = p => !!p?.c && p.umur >= TANAMAN[p.c].hari;
export const harga = (s, k) => TANAMAN[k] ? hasilPanen(s, k) : BAWAAN[k].hasil;
export const nilaiTas = s => Object.entries(s.tas).reduce((a, [k, n]) => a + n * harga(s, k), 0);
/** Simpanan versi lama tetap bisa dibuka. */
export function perbarui(s) { if (s.v === 1) { s.tab += s.hasil || 0; delete s.hasil; const l = s.ladang; s.ladang = Array(PETAK).fill(null); l.forEach((p, i) => { if (p) s.ladang[i] = { c: p.c, umur: p.umur, air: 0 }; }); s.tas = {}; s.energi = 100; s.v = 2; } if (s.v === 2) { s.warung = D.warungBaru(); s.v = 3; } return s; }
export const hasilPanen = (s, c) => Math.round(TANAMAN[c].hasil * (1 + (tokohNya(s).panen || 0) + (s.ilmu.tani >= 3 ? .15 : 0) + (s.jadi.kebun ? .2 : 0)) / 10) * 10;

// Kepercayaan 50%, kepentingan 40%, suasana 10%. Setuju bila skor >= 55; lolos bila suara >= 60.
export function hitungSuara(s, id) {
  const suara = Object.entries(WARGA).map(([k, w]) => {
    const lobi = s.lobi[id + k] || 0, skor = Math.round((s.trust + s.rel[k]) / 2 * .5 + PROYEK[id].minat[k] * .4 + s.ten * .1 + lobi);
    return { k, ...w, skor, setuju: skor >= 55, lobi };
  });
  return { suara, total: suara.reduce((a, w) => a + (w.setuju ? w.suara : 0), 0) };
}
const bolehProyek = (s, id) => { s.jadi[id] && tolak('Sudah selesai dibangun.'); s.jadi[PROYEK[id].tolak] && tolak('Kali sudah ditangani dengan cara lain.'); };

const hariWarung = s => { const w = s.warung; if (w.tgl !== s.hari) Object.assign(w, { tgl: s.hari, i: 0, masuk: 0, modal: 0 }); return w; };
export const warungBuka = s => s.fase === 'siang' && !s.krisis && s.warung.tutup !== s.hari;
export const saranStok = s => D.lepasKunci(s.warung.n).map(k => [k, Math.max(0, (D.BARANG[k].jual > 400 ? 4 : 6) - (s.warung.stok[k] || 0))]).filter(x => x[1]);
const A = {
  belanja(s, k, n) { const b = D.BARANG[k], w = s.warung; b && !b.ladang && b.lv <= D.tingkat(w.n) && Number.isInteger(n) && n > 0 || tolak('Barang ini belum tersedia.'); (w.stok[k] || 0) + n <= D.MAKS || tolak('Raknya sudah penuh.'); s.tab >= b.beli * n || tolak('Uang warung belum cukup.'); s.tab -= b.beli * n; w.stok[k] = (w.stok[k] || 0) + n; },
  isiRak(s) { const l = saranStok(s); l.length || tolak('Rak sudah cukup.'); let x = 0; for (let r = 0; r < 6; r++) for (const [k, n] of l) if (r < n && s.tab >= D.BARANG[k].beli) { A.belanja(s, k, 1); x++; } x || tolak('Uang warung belum cukup. Layani dulu dengan barang yang ada.'); return `${x} barang datang diantar Bang Asep.`; },
  titipLadang(s) { let x = 0; for (const k of ['kangkung', 'singkong']) if (s.tas[k]) { s.warung.stok[k] = (s.warung.stok[k] || 0) + s.tas[k]; x += s.tas[k]; delete s.tas[k]; } x || tolak('Belum ada kangkung atau singkong di tas.'); return `${x} hasil ladang masuk rak.`; },
  layani(s, isi, cara) {
    warungBuka(s) || tolak('Warung sedang tutup.'); const w = hariWarung(s), p = D.pesanan(w, s.hari, w.i); w.i < D.jumlahPembeli(w) || tolak('Pembeli hari ini sudah selesai.');
    for (const [k, n] of Object.entries(isi)) n > 0 && n <= (p.isi[k] || 0) && n <= (w.stok[k] || 0) || tolak('Barangnya belum sesuai pesanan.');
    cara !== 'lunas' && !p.bon && tolak('Pembeli ini membayar tunai.');
    const t = D.total(isi); for (const [k, n] of Object.entries(isi)) { w.stok[k] -= n; w.modal += (D.BARANG[k].beli || 0) * n; }
    if (cara === 'lunas') { s.tab += t; w.masuk += t; } else if (cara === 'bon') { w.bon.push({ p: p.siapa, t, h: s.hari }); terap(s, { sos: .4 }); } else terap(s, { sos: .6, trust: .5 });
    if (t) { w.n++; w.beli[p.siapa] = (w.beli[p.siapa] || 0) + 1; terap(s, { eko: .12, trust: .15 }); } w.i++; if (w.i >= D.jumlahPembeli(w)) w.tutup = s.hari;
  },
  dengar(s, i) { const c = ceritaWarung(s), o = c?.o[i]; o || tolak('Belum ada cerita hari ini.'); terap(s, o[1]); s.warung.cerita++; s.warung.dengar = s.hari; return o[2]; },
  tutupWarung(s) { warungBuka(s) || tolak('Warung sudah tutup.'); hariWarung(s).tutup = s.hari; },
  hias(s, k) { const h = D.HIAS[k], w = s.warung; h && !w[k] || tolak('Sudah terpasang.'); h.lv <= D.tingkat(w.n) || tolak('Tingkat warung belum cukup.'); s.tab >= h.h || tolak('Uang warung belum cukup.'); s.tab -= h.h; w[k] = 1; terap(s, h.fx); return `${h.n} terpasang.`; },
  jawab(s, i) { const p = permintaan(s), o = p?.o[i]; (o && !s.lakukan.jawab && s.fase === 'pagi') || tolak('Sudah dijawab.'); sanggup(s, o[1]); terap(s, o[1]); s.lakukan.jawab = 1; return o[2]; },
  niat(s, id) { s.fase === 'pagi' || tolak('Niat dipilih pagi hari.'); const n = s.niat.indexOf(id); if (n >= 0) s.niat.splice(n, 1); else if (s.niat.length < 3) s.niat.push(id); else tolak('Tiga niat sudah cukup untuk satu hari.'); },
  mulai(s) { s.fase === 'pagi' || tolak('Hari sudah dimulai.'); s.fase = 'siang'; s.aksi = AKSI; },
  // Satu petak, satu ayunan. Energi hanya membatasi pekerjaan ladang; habis berarti waktunya duduk, bukan hukuman.
  ladang(s, tugas, i, c) {
    s.fase === 'siang' || tolak('Ladang dikerjakan siang hari.'); i >= 0 && i < PETAK || tolak('Bukan petak ladang.');
    const p = s.ladang[i], E = { cangkul: 4, siram: 2, tanam: 1, panen: 0 }[tugas];
    if (tugas === 'cangkul') p && tolak(p.c ? 'Petak ini sedang ditanami.' : 'Tanahnya sudah gembur.');
    else if (tugas === 'tanam') { p || tolak('Cangkul dulu tanahnya.'); p.c && tolak('Petak ini sudah ditanami.'); s.tab >= TANAMAN[c].bibit || tolak('Tabungan belum cukup untuk bibit.'); }
    else if (tugas === 'siram') { p || tolak('Belum ada yang perlu disiram.'); p.air && tolak('Sudah basah.'); }
    else p?.c && matang(p) || tolak('Belum waktunya dipanen.');
    s.energi >= E || tolak('Lenganmu pegal. Duduk dulu di warung atau tepi situ.');
    s.energi -= E; s.lakukan.ladang = 1;
    if (tugas === 'cangkul') s.ladang[i] = { air: hujan(s) ? 1 : 0 };
    else if (tugas === 'tanam') { s.tab -= TANAMAN[c].bibit; Object.assign(p, { c, umur: 0 }); }
    else if (tugas === 'siram') p.air = 1;
    else { s.tas[p.c] = (s.tas[p.c] || 0) + 1; s.ladang[i] = { air: p.air }; terap(s, { eko: .12 }); }
  },
  ambil(s, k, n) { const b = k === 'ikan' ? 2 : 3; s.fase === 'pagi' && tolak('Hari belum dimulai.'); (s.lakukan['a' + k + (k === 'ikan' ? '' : n)] || (s.lakukan[k] || 0) >= b) && tolak('Cukup untuk hari ini. Sisanya biar tumbuh.'); s.lakukan['a' + k + n] = 1; s.lakukan[k] = (s.lakukan[k] || 0) + 1; s.tas[k] = (s.tas[k] || 0) + 1; if (k === 'ikan') { s.energi = Math.min(100, s.energi + 10); s.lakukan.situ = 1; } },
  beri(s, w, k) { s.lakukan['b' + w] && tolak('Satu pemberian sehari sudah cukup hangat.'); s.tas[k] > 0 || tolak('Tidak ada di tas.'); if (!--s.tas[k]) delete s.tas[k]; s.lakukan['b' + w] = s.lakukan.beri = 1; terap(s, { sos: .4, rel: { [w]: SUKA[w] === k ? 8 : 4 } }); return TERIMA[w] + (SUKA[w] === k ? ' Kok tahu ini kesukaan saya?' : ''); },
  elus(s, h) { s.lakukan['e' + h] && tolak('Dia sudah kenyang disayang hari ini.'); s.lakukan['e' + h] = 1; s.energi = Math.min(100, s.energi + 5); },
  lobi(s, id, k) { bolehProyek(s, id); s.lobi[id + k] && tolak('Sudah diajak bicara soal ini.'); pakai(s); s.lobi[id + k] = 10 + (tokohNya(s).lobi || 0); terap(s, { rel: { [k]: 3 } }); return `${WARGA[k].nama} mendengarkan. "Baik, saya pikirkan sisi itu."`; },
  ajukan(s, id) {
    bolehProyek(s, id); s.setuju[id] && tolak('Sudah disetujui warga.'); pakai(s);
    const { total } = hitungSuara(s, id);
    if (total >= 60) { s.setuju[id] = 1; terap(s, { trust: 3 }); catat(s, `Musyawarah menyetujui: ${PROYEK[id].nama}.`); return `${total} dari 100 suara setuju. Rencana disepakati.`; }
    terap(s, { trust: -2 }); return `Baru ${total} dari 100 suara. Belum mufakat, dan itu biasa. Dengarkan yang keberatan, lalu ajukan lagi.`;
  },
  paksa(s, id) { bolehProyek(s, id); s.setuju[id] && tolak('Sudah disetujui warga.'); pakai(s); s.setuju[id] = 1; terap(s, { trust: -20, sos: -6, rel: { burt: -10, raka: -8 } }); catat(s, `${PROYEK[id].nama} dijalankan tanpa mufakat.`); return 'Rencana berjalan. Balai kosong lebih cepat daripada biasanya.'; },
  bangun(s, id, cara) {
    const p = PROYEK[id]; bolehProyek(s, id); s.kerja && tolak('Masih ada pekerjaan yang berjalan.'); p.besar && !s.setuju[id] && tolak('Rencana ini perlu musyawarah dulu.');
    const b = biaya(s, id, cara); b.ten == null || Number.isNaN(b.ten) && tolak('Ini hanya bisa dikerjakan kontraktor.');
    cara === 'got' && s.ten < 30 && tolak('Warga sedang lelah. Ajak mereka beristirahat dulu.'); sanggup(s, { kas: -b.kas, ten: -b.ten }); pakai(s);
    s.kas -= b.kas; s.ten -= b.ten; s.kerja = { id, cara, sisa: b.hari }; return `${p.nama} mulai dikerjakan. Selesai dalam ${b.hari} hari.`;
  },
  kunjungi(s, k) { s.kunjung[k] === s.hari && tolak('Kalian sudah mengobrol hari ini.'); s.fase === 'pagi' && tolak('Hari belum dimulai.'); s.kunjung[k] = s.hari; const n = s.kunjung['n' + k] = (s.kunjung['n' + k] || 0) + 1; terap(s, { trust: .4, sos: .3, rel: { [k]: 2 + (tokohNya(s).akrab || 0) / 2 } }); s.lakukan.kunjung = 1; return WARGA[k].obrol[(n - 1) % 4]; },
  ajar(s, k) { (s.ilmu[k] || 0) >= 3 && tolak('Warga sudah mahir.'); s.ten >= 6 || tolak('Warga terlalu lelah untuk belajar.'); pakai(s); s.ilmu[k] = (s.ilmu[k] || 0) + 1; terap(s, { ten: -6, bud: 1.5, sos: 1 }); return s.ilmu[k] === 3 ? `${ILMU[k].nama} kini dikuasai warga. ${ILMU[k].efek}.` : `${ILMU[k].guru} mengajar. Pertemuan ${s.ilmu[k]} dari 3.`; },
  santai(s, k) { s.lakukan['s' + k] && tolak('Itu sudah dinikmati hari ini.'); pakai(s); s.lakukan['s' + k] = s.lakukan.santai = 1; s.energi = Math.min(100, s.energi + 40); terap(s, SANTAI[k].fx); terap(s, { ten: (tokohNya(s).santai || 0) + (s.ilmu.masak >= 3 ? 4 : 0), bud: s.ilmu.masak >= 3 ? 1 : 0 }); return SANTAI[k].ket; },
  situ(s) { if (!s.lakukan.situ) { s.lakukan.situ = 1; terap(s, { ten: 3 }); } },
  jurnal(s) { s.lakukan.jurnal = 1; },
  baca(s, id) { terap(s, { baca: id }); },
  sore(s) { s.fase === 'siang' || tolak('Belum waktunya.'); s.krisis && tolak('Selesaikan pemulihan kampung dulu.'); s.fase = 'sore'; if (!peristiwa(s)) s.fase = 'malam'; },
  setor(s, porsi) { const h = nilaiTas(s); h || tolak('Tasmu masih kosong.'); const k = Math.round(h * porsi / 100) * 100; s.kas += k; s.tab += h - k; s.tas = {}; if (k) { s.lakukan.kas = 1; if (!s.lakukan.setorTrust) { s.lakukan.setorTrust = 1; terap(s, { trust: 1 }); } } return k ? `${rp(k)} masuk kas kampung.` : `${rp(h)} disimpan sebagai tabungan pribadi.`; },
  pilih(s, i) { const p = peristiwa(s), o = p?.o[i]; s.fase === 'sore' && o && !s.lakukan.peristiwa || tolak('Belum waktunya.'); sanggup(s, o[1]); terap(s, o[1]); s.lakukan.peristiwa = 1; catat(s, `${p.j}: ${o[0].toLowerCase()}.`); s.fase = 'malam'; return o[2]; },
  tidur(s) {
    s.fase === 'malam' || tolak('Hari belum selesai.');
    const kabar = [], t = tokohNya(s), beres = s.niat.filter(n => s.lakukan[n]).length;
    if (beres) terap(s, { trust: beres });
    for (const p of s.ladang) if (p) { if (p.c && (p.air || hujan(s))) p.umur++; p.air = 0; }
    s.energi = 100;
    const lunas = s.warung.bon.filter(b => s.hari - b.h >= 2); if (lunas.length) { s.warung.bon = s.warung.bon.filter(b => !lunas.includes(b)); for (const b of lunas) { s.tab += b.t; kabar.push(`${D.PEMBELI[b.p].n} melunasi bon ${rp(b.t)}.`); } }
    terap(s, { ten: 10 + (t.pulih || 0) });
    if (s.ten < 12) { terap(s, { trust: -2 }); kabar.push('Warga kelelahan. Besok, ajak mereka bersantai.'); }
    if (s.kerja && --s.kerja.sisa <= 0) {
      const { id, cara } = s.kerja; s.kerja = null; s.jadi[id] = cara; terap(s, PROYEK[id].fx);
      if (cara === 'got') terap(s, { trust: 5, sos: 4 });
      kabar.push(`${PROYEK[id].nama} selesai${cara === 'got' ? ', dan semua orang merasa ikut memilikinya' : ''}.`); catat(s, `${PROYEK[id].nama} selesai (${cara === 'got' ? 'gotong royong' : 'kontraktor'}).`);
    }
    if (hariMusim(s) === 6) {
      const l = luapan(s), k = t.teduh || 1;
      if (l > 18) { s.krisis = { jenis: 'banjir', langkah: 0 }; terap(s, { kas: -Math.round(14000 * k), ling: -5 * k, eko: -4 * k }); catat(s, 'Kali meluap. Warga mengungsi, semua selamat.'); }
      else if (l > 0) { terap(s, { kas: -Math.round(l * 500 * k), ling: -2 * k, eko: -1 }); kabar.push(`Air masuk teras (${l} di atas daya tampung). Kas terpakai untuk pompa dan karung.`); }
      else kabar.push('Hujan deras semalaman, dan kali tetap di tempatnya.');
    }
    if (hariMusim(s) === 7) akhirMusim(s, kabar);
    if (!s.krisis && s.trust <= 5) s.krisis = { jenis: 'trust', langkah: 0 };
    if (!s.krisis && ibkk(s) <= 30) s.krisis = { jenis: 'lesu', langkah: 0 };
    s.hari++; if (hujan(s)) for (const p of s.ladang) if (p) p.air = 1; s.fase = 'pagi'; s.aksi = AKSI; s.niat = []; s.lakukan = {}; s.kabar = kabar;
    return kabar.join(' ');
  },
  pulih(s) {
    const k = s.krisis; k || tolak('Kampung sedang baik.'); const d = KRISIS[k.jenis], teks = d.a[k.langkah][1];
    if (++k.langkah < d.a.length) return teks;
    k.jenis === 'trust' ? s.trust = Math.max(s.trust, d.fx.trust) : terap(s, d.fx);
    s.krisis = null; catat(s, d.j + ': kampung bangkit bersama.'); return teks + ' ' + d.akhir;
  },
  titip(s, id, jumlah) {
    TITIPAN[id] || tolak('Tidak dikenal.'); s.titip && tolak('Masih ada titipan yang menunggu kabar.'); s.titipMusim === musim(s) + 1 && tolak('Cukup satu titipan dalam satu musim.');
    Number.isInteger(jumlah) && jumlah > 0 && jumlah <= Math.floor(s.tab * .1) || tolak('Paling banyak sepersepuluh tabungan.');
    s.tab -= jumlah; s.titip = { id, jumlah, musim: musim(s) }; s.titipMusim = musim(s) + 1; return 'Titipan dicatat. Kabarnya menyusul di koran musim depan.';
  },
};
function akhirMusim(s, kabar) {
  const rawat = Object.values(s.jadi).filter(c => c === 'kon').length * 4000;
  s.kas = Math.max(0, s.kas + s.iuran - rawat); s.tab += 8000;
  terap(s, { eko: -6, ling: -6, sos: -6, bud: -6 }); // tekanan kota: yang tidak dirawat perlahan pudar
  if (s.ten < 40) terap(s, { sos: -2 });
  if (s.titip && s.titip.musim <= musim(s)) { const d = TITIPAN[s.titip.id], n = Math.round(s.titip.jumlah * d.kali[musim(s) % 3]); s.tab += n; s.catatan = { ...s.titip, nilai: n }; s.titip = null; }
  const n = ibkk(s); s.nilaiMusim.push(n); s.baik = n >= 70 ? s.baik + 1 : 0;
  if (s.baik >= 3 && !s.tangguh) { s.tangguh = true; catat(s, 'Tiga musim bahagia berturut-turut. Kampung ini tangguh.'); }
  s.rapor = { th: tahun(s), nilai: n, iuran: s.iuran, rawat, eko: s.eko, ling: s.ling, sos: s.sos, bud: s.bud };
  if (s.hari === HARI_TAMAT) s.tamat = true;
  kabar.push(`Musim ${tahun(s)} ditutup. Indeks bahagia ${n}.`);
}
/** Jalankan satu aksi tanpa mengubah keadaan lama. */
export function jalankan(lama, nama, ...arg) { const s = structuredClone(lama); A[nama] || tolak('Aksi tidak dikenal.'); const pesan = A[nama](s, ...arg) || ''; return { s, pesan }; }
export function kabarPagi(s) {
  const k = [...(s.kabar || [])];
  const siap = s.ladang.filter(matang).length;
  if (siap) k.push(`${siap} petak ladang siap dipanen.`);
  if (hariMusim(s) === 5 && luapan(s)) k.push(`Mendung menebal. Kali diperkirakan naik ${luapan(s)} di atas daya tampung besok malam.`);
  if (s.ten < 30) k.push('Warga tampak lelah. Hari ini baik untuk bersantai.');
  k.push(KABAR[(s.hari * 5) % KABAR.length]); return k;
}
