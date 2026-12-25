import * as C from './content.js';
import * as E from './engine.js';
import * as J from './jaga.js';
import * as K from './kripto.js';
import { kampung, tokoh, warga } from './scene.js';
import { dunia, ikonAlat } from './dunia.js';
import { panggung3d } from './panggung3d.js';
import { warung as bukaWarung } from './warung.js';
import { orang, warungGbr, duduk } from './lukis.js';
import { PEMBELI, TINI } from './dagang.js';
import { bunyi, suara } from './suara.js';

const $ = i => document.getElementById(i), KUNCI = 'kampung-jeda-1', TINJAU = document.querySelector('meta[name=kj-mode]')?.content === 'tinjau';
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const rp = E.rp, pct = n => Math.round(n);
let d = { game: null, cfg: { aman: true, pemicu: [], orang: '', kontak: '', kuis: 0, restu: false, suara: true, petunjuk: true, bacakan: false }, pos: null, jam: 6, alat: 'cangkul', bibit: 'singkong', ajar: 0, jaga: J.jagaBaru(), jurnal: [], garam: '', cek: null };
let D = null, WR = null, simpanBisa = true, layar = 'sampul', panel = null, pesan = '', di = 'balai', kunci = null, siap = { tokoh: 'jaka', nama: '', kampung: '' }, kuis = null, napas = 0, tertunda = '';
try { const x = JSON.parse(localStorage.getItem(KUNCI)); if (x?.game?.v) E.perbarui(x.game); if (x?.jaga) d = { ...d, ...x, cfg: { ...d.cfg, ...x.cfg }, jaga: { ...d.jaga, ...x.jaga } }; } catch { }
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(d)); simpanBisa = true; } catch { simpanBisa = false; } };
const T = (a, isi, p = '', k = '', x = '') => `<button class="tb ${k}" data-a="${a}" data-p="${esc(p)}" ${x}>${isi}</button>`;

/* ---------- aksi permainan ---------- */
function lakukan(nama, ...arg) {
  try { const h = E.jalankan(d.game, nama, ...arg); d.game = h.s; pesan = h.pesan || pesan; simpan(); return true; }
  catch (e) { if (!(e instanceof E.Galat)) throw e; pesan = e.message; return false; }
}
const NAMAFASE = { pagi: 'Pagi', siang: 'Siang', sore: 'Sore', malam: 'Malam' };

/* ---------- akibat, ditulis terbuka sebelum dipilih ---------- */
const NF = { kas: 'kas', tab: 'tabungan', trust: 'kepercayaan', ten: 'tenaga', eko: 'ekonomi', ling: 'lingkungan', sos: 'sosial', bud: 'budaya', tampung: 'daya tampung kali', iuran: 'iuran musiman' };
const akibat = fx => Object.entries(fx).flatMap(([k, v]) => k === 'rel' ? Object.entries(v).map(([w, n]) => `${C.WARGA[w].nama.split(' ').slice(0, 2).join(' ')} ${n > 0 ? '+' : ''}${n}`) : k === 'baca' ? [] : k === 'tabPersen' ? [`tabungan ${v}%`] : [`${NF[k]} ${v > 0 ? '+' : ''}${['kas', 'tab', 'iuran'].includes(k) ? rp(v) : v}`]).join(', ');
const opsi = (a, o) => `<div class="pilih">${o.map((x, i) => T(a, `${x[0]}<small>${akibat(x[1])}</small>`, i)).join('')}</div>`;

/* ---------- layar ---------- */
function gambar() {
  const app = $('app');
  if (layar === 'sampul') {
    app.innerHTML = `<div class="penuhlayar"><div class="sampul"><div class="gbr" id="sg">${warungGbr({ spanduk: 1, lampion: 1 }, 'siang', false, [['asep', 335, 330], ['wati', 672, 300], ['', 500, 385]].map(([k, x, h]) => duduk(orang(PEMBELI[k] || TINI, 'senang'), x, h)).join(''))}<div class="rombongan">${['robot', 'cobek', 'becak', 'kapten', 'jago', 'tumpeng'].map(t => tokoh(t)).join('')}</div></div><div class="kaki"><h1>Kampung Jeda</h1><p>Jaga warung, layani tetangga, dan bangun kampungmu. Pelan-pelan saja, tidak ada yang mengejar.</p><div class="baris">${d.game ? T('lanjut', 'Lanjutkan', '', 'utama raksasa') : T('siapkan', 'Mulai bermain', '', 'utama raksasa')}${T('jeda', 'Aku butuh jeda sekarang')}</div><p class="kecil">Dirancang untuk orang dewasa. Permainan ini membantu mengelola dorongan dan bukan pengganti pengobatan. Naskahnya belum ditinjau psikolog.${TINJAU ? ' Ini versi peninjau: alatnya ada di Catatan.' : ''}</p></div></div></div>`;
  } else if (layar === 'siapkan') {
    const t = C.TOKOH.find(x => x.id === siap.tokoh);
    app.innerHTML = `<div class="penuhlayar"><form class="siapkan" data-f="mulai"><h1>Siapa yang pulang ke kampung?</h1><div class="profil" aria-live="polite">${tokoh(t.id)}<div><h2>${t.nama}</h2><p class="kecil">${t.jenis}</p><p>"${t.kata}"</p><p><b>${t.sifat}</b></p></div></div><div class="para">${C.TOKOH.map(x => `<button type="button" data-a="tokoh" data-p="${x.id}" aria-pressed="${x.id === t.id}">${tokoh(x.id)}${x.nama}</button>`).join('')}</div><div class="dua"><label>Nama panggilan<input id="nama" maxlength="20" value="${esc(siap.nama)}" placeholder="${t.nama}" autocomplete="off"></label><label>Nama kampung<input id="kampung" maxlength="24" value="${esc(siap.kampung)}" placeholder="Kampung Jeda" autocomplete="off"></label></div>
<h2>Menjaga dirimu juga</h2><div class="dua"><label>Batas main sekali duduk: <span id="bn">${d.jaga.batas} menit</span><input id="batas" type="range" min="15" max="60" step="5" value="${d.jaga.batas}"></label><label>Orang yang bisa kamu hubungi (boleh kosong)<input id="orang" maxlength="40" value="${esc(d.cfg.orang)}" autocomplete="off"></label><label>Nomor teleponnya (boleh kosong)<input id="kontak" type="tel" maxlength="20" value="${esc(d.cfg.kontak)}" autocomplete="off"></label></div><fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:800">Kapan dorongan biasanya datang?</legend><div class="dua" style="gap:0 16px">${C.PEMICU.map((p, i) => `<label class="cek"><input type="checkbox" id="pm${i}" ${d.cfg.pemicu.includes(i) ? 'checked' : ''}>${p}</label>`).join('')}</div></fieldset><p class="kecil">Semua ini hanya tersimpan di perangkatmu. Setelah batas waktu, kampung beristirahat delapan jam. Kalau batas tercapai di tengah hari, kemajuanmu tetap tersimpan.</p><button class="tb utama">Pulang ke kampung</button></form></div>`;
  } else if (layar === 'istirahat') {
    const sisa = Math.max(0, d.jaga.kunciSampai - Date.now()), jam = new Date(d.jaga.kunciSampai);
    app.innerHTML = `<div class="penuhlayar"><div class="sampul"><div class="gbr" id="sg"></div><div class="kaki"><h2>Hari sudah malam</h2><p>Lampu pos ronda menyala. Bu Tini menutup warung. "Istirahat dulu, Ketua. Besok kita sambung," katanya.</p><p><b>Kampung buka lagi pukul ${String(jam.getHours()).padStart(2, '0')}.${String(jam.getMinutes()).padStart(2, '0')}</b>, sekitar ${Math.ceil(sisa / 36e5)} jam lagi. Semua kemajuan tersimpan.</p><div class="baris">${T('jeda', 'Aku butuh jeda')}${T('buka', 'Tulis jurnal', 'jurnal')}${TINJAU ? T('lepas', 'Buka kunci (peninjau)') : ''}</div></div></div></div>`;
    const k = $('sg'), s = document.createElement('template'); s.innerHTML = kampung({ ...d.game, fase: 'malam' }, k.clientWidth || 800, k.clientHeight || 420); k.append(s.content);
  } else if (layar === 'warung') {
    if (!app.querySelector('.wr')) { D?.tutup(); D = null; WR?.tutup(); WR = bukaWarung(app, { game: () => d.game, cfg: () => d.cfg, T, aksi: (...a) => { pesan = ''; return lakukan(...a); }, pesan: () => pesan, buka: bukaPanel, kampung: keKampung, sore: keSore }); } else WR.gambar();
  } else {
    if (!app.querySelector('.dunia')) {
      D?.tutup();
      app.innerHTML = `<div class="dunia"><canvas id="kv" tabindex="0" role="application" aria-label="Kampung. Panah atau WASD untuk berjalan, Z untuk bicara dan mengambil, X untuk memakai alat, 1 sampai 3 memilih alat. Menu berisi daftar tempat."></canvas>
<div class="hud"><div class="jam" id="jam"></div><div class="baris kanan">${T('warung', 'Warung')}${T('buka', 'Menu', 'menu')}${T('jeda', 'Jeda', '', 'jeda', 'title="Napas, orang tepercaya, dan bantuan"')}</div></div><div class="takar" id="takar"></div><button class="tujuan" id="tujuan" data-a="antar"></button><p class="kabarkecil" id="kecil" role="status"></p>
<div class="bawahan"><div class="dpad" id="dpad" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M42 8q0-6 6-6h24q6 0 6 6v34h34q6 0 6 6v24q0 6-6 6H78v34q0 6-6 6H48q-6 0-6-6V78H8q-6 0-6-6V48q0-6 6-6h34z"/><path class="pn" d="M60 12l10 14H50zM60 108l10-14H50zM12 60l14-10v20zM108 60L94 50v20z"/><circle cx="60" cy="60" r="11"/></svg></div><div class="alat" id="alat" role="toolbar" aria-label="Alat"></div><div class="ab"><button class="bb" id="bB" aria-label="Tombol B, pakai alat">B<small>Alat</small></button><button class="ba" id="bA" aria-label="Tombol A, bicara atau ambil">A<small id="kA">Ambil</small></button></div></div>
<div class="obrol" id="obrol" role="dialog" aria-live="polite" hidden></div></div>`;
const atur = { tujuan: () => tujuan()[1], pos: d.pos, game: () => d.game, jam: () => d.jam, jeda: () => layar !== 'main' || !!panel || !!obr || $('jeda').open, aksi: sasaran, petak: petakPintar, langkah: () => bunyi('langkah'), detak, pancingSelesai() { if (lakukan('ambil', 'ikan', d.game.lakukan.ikan || 0)) { bunyi('panen'); D.kilau(D.aku.x + 50, D.aku.y - 40); kecil('Seekor mujair. Napasmu juga lebih panjang.'); } else kecil(pesan); hudSegar(); }, batalPancing: () => kecil('Kailnya digulung.'), bawah: () => $('app').clientWidth < 620 ? .42 : .5 };
      try { D = dunia($('kv'), atur, panggung3d); } catch (e) { console.warn('3D tidak tersedia, memakai gambar 2D', e); const k = $('kv'), n = k.cloneNode(); k.replaceWith(n); D = dunia(n, atur); }
      D.tokoh(d.game.tokoh); tangan(); $('kv').focus({ preventScroll: true }); window.__D = TINJAU ? D : undefined;
    }
    hudSegar();
  }
}
const keKampung = () => { layar = 'main'; $('app').innerHTML = ''; gambar(); if (!d.ajar && d.game.fase === 'siang') setTimeout(ajari, 350); }, keWarung = () => { layar = 'warung'; panel = null; gambarPanel(); $('app').innerHTML = ''; gambar(); };
/* ---------- dunia jelajah: HUD, tombol, percakapan ---------- */
/** Langkah berikutnya yang disarankan: [teks, tempat] */
function tujuan() {
  const s = d.game; if (s.fase === 'pagi') return ['Baca kabar pagi', 'rumah']; if (s.krisis) return ['Bantu warga di balai', 'balai']; if (s.fase === 'sore') return ['Berkumpul di balai', 'balai']; if (s.fase === 'malam') return ['Pulang dan tidur', 'rumah'];
  if (s.ladang.some(E.matang)) return ['Panen ladang', 'ladang']; if (E.warungBuka(s)) return ['Jaga warung', 'warung']; if (Object.keys(s.tas).length) return ['Setor hasil', 'kotak']; if (s.ladang.some(p => p?.c && !p.air)) return ['Siram ladang', 'ladang']; if (s.aksi && !s.kerja && s.ten >= 30) return ['Bangun kampung', 'balai']; if (s.aksi && s.ten < 70 && !s.lakukan.stancap) return ['Santai di lapangan', 'lapangan']; return ['Rebahan sampai sore', 'rumah'];
}
let obr = null, waktuKecil = 0, terakhirHud = '';
const NAMAALAT = { cangkul: 'Cangkul', siram: 'Siraman', tanam: 'Bibit' };
const NAMABAWAAN = k => (C.TANAMAN[k] || C.BAWAAN[k]).nama;
function hudSegar() {
  const s = d.game; if (!$('jam') || !s) return; const jm = Math.floor(d.jam), mn = Math.floor(d.jam % 1 * 6) * 10, isiTas = Object.entries(s.tas), M = (n, v, p, x = '') => `<div class="${x}">${n} <b>${v}</b>${p == null ? '' : `<span class="bar"><i class="${p < 30 ? 'rendah' : ''}" style="width:${p}%"></i></span>`}</div>`;
  const h = `<b>${String(jm).padStart(2, '0')}.${String(mn).padStart(2, '0')}</b><span>${E.tahun(s)}, hari ${E.hariMusim(s)} dari 7<br>${E.hujan(s) ? 'Musim hujan' : 'Musim kering'}, ${NAMAFASE[s.fase].toLowerCase()}</span>`;
  const t = M('Energimu', pct(s.energi), s.energi) + M('Tenaga warga', pct(s.ten), s.ten) + `<div class="angka">Uang <b>${rp(s.tab)}</b></div>${isiTas.length ? `<div class="angka">Tas <b>${isiTas.map(([k, n]) => `${n} ${NAMABAWAAN(k).toLowerCase()}`).join(', ')}</b></div>` : ''}${s.fase === 'siang' ? `<div class="angka">Kegiatan <b>${s.aksi} lagi</b></div>` : ''}`;
  const a = Object.keys(NAMAALAT).map((k, i) => `<button data-a="alat" data-p="${k}" aria-pressed="${d.alat === k}" title="${NAMAALAT[k]} (${i + 1})">${ikonAlat(k)}<span>${k === 'tanam' ? C.TANAMAN[d.bibit].nama : NAMAALAT[k]}</span></button>`).join('');
  const tj = tujuan()[0], semua = h + t + a + tj; if (semua === terakhirHud && $('alat').firstChild) return; terakhirHud = semua; $('jam').innerHTML = h; $('takar').innerHTML = t; $('alat').innerHTML = a; $('tujuan').innerHTML = `<small>Berikutnya</small>${tj}`;
}
function kecil(t) { const e = $('kecil'); if (!e) { pesan = ''; return; } e.textContent = t; e.classList.add('ada'); clearTimeout(waktuKecil); waktuKecil = setTimeout(() => e.classList.remove('ada'), 3200); pesan = ''; }
let hudT = 0;
// Jam berjalan hanya saat kamu berjalan-jalan. Berhenti pada 17.00 menunggu sore, dan malam tidak pernah memaksa.
function detak(dt) {
  const s = d.game, akhirnya = { pagi: 6, siang: 17, sore: 18, malam: 21 }[s.fase]; if (d.jam < akhirnya) d.jam = Math.min(akhirnya, d.jam + dt * .042);
  if (s.fase === 'siang' && d.jam >= 17) keSore();
  if ((hudT += dt) > .3) { hudT = 0; const t = D.target; $('kA').textContent = !t ? 'Ambil' : t.jenis === 'warga' ? 'Bicara' : t.jenis === 'panen' ? 'Panen' : t.jenis === 'tempat' ? 'Lihat' : 'Ambil'; d.pos = D.pos(); hudSegar(); }
}
function keSore() { pesan = ''; if (!lakukan('sore')) return; if (d.game.fase === 'sore') { d.jam = 17; kecil('Kentongan berbunyi. Warga berkumpul di Balai RW.'); } else { d.jam = 18.5; bunyi('malam'); kecil('Hari mulai gelap. Pulanglah kalau sudah lelah.'); } simpan(); hudSegar(); }
/** Kotak percakapan. pilihan: [[teks, fungsi]] */
function bicara(nama, gambarHtml, teks, pilihan = []) {
  const e = $('obrol'); obr = { teks, n: 0, pilihan, selesai: false }; D.kendali.x = D.kendali.y = 0; e.hidden = false;
  e.innerHTML = `<div class="wajah">${gambarHtml}</div><div class="kata2"><b>${nama}</b><p id="ot"></p><div class="pilihan" id="op"></div></div>`;
  const cepat = matchMedia('(prefers-reduced-motion:reduce)').matches; if (cepat) return tampilSemua();
  const ini = obr; const ketik = () => { if (obr !== ini || ini.selesai) return; ini.n += 2; $('ot').textContent = teks.slice(0, ini.n); if (ini.n % 8 === 0) bunyi('bicara'); ini.n >= teks.length ? tampilSemua() : setTimeout(ketik, 28); }; ketik();
}
function tampilSemua() { obr.selesai = true; $('ot').textContent = obr.teks; const p = obr.pilihan.length ? obr.pilihan : [['Lanjut', null]]; $('op').innerHTML = p.map((x, i) => `<button class="tb ${i ? '' : 'utama'}" data-a="obrol" data-p="${i}">${x[0]}</button>`).join(''); $('op').firstChild.focus({ preventScroll: true }); }
function tutupObrol() { obr = null; const e = $('obrol'); if (e) e.hidden = true; $('kv')?.focus({ preventScroll: true }); hudSegar(); }
function temui(k) {
  const s = d.game, w = C.WARGA[k];
  if (k === 'kakek') { const i = s.kunjung.kakek = (s.kunjung.kakek || 0) + 1; return bicara('Kakek Jeda', tokoh('kakek'), C.KAKEK[i % C.KAKEK.length], [['Terima kasih, Kek', null], ['Aku butuh jeda', bukaJeda]]); }
  let teks; if (s.kunjung[k] !== s.hari && lakukan('kunjungi', k)) teks = pesan; else teks = s.lakukan['b' + k] ? 'Hari ini kamu sudah baik sekali. Sana, lanjutkan pekerjaanmu.' : 'Kita sudah mengobrol tadi. Besok disambung lagi, ya.';
  const beri = s.lakukan['b' + k] ? [] : Object.entries(d.game.tas).map(([b]) => [`Beri ${NAMABAWAAN(b).toLowerCase()}`, () => { lakukan('beri', k, b); bunyi('panen'); bicara(w.nama, warga(k, w.warna), pesan); }]);
  bicara(w.nama, warga(k, w.warna), teks, beri.length ? [...beri, ['Sampai nanti', null]] : []);
}
function rumah() {
  const s = d.game, g = tokoh(s.tokoh), n = esc(s.nama);
  if (s.fase === 'malam') return bukaPanel('malam'); if (s.fase === 'pagi') return bukaPanel('pagi');
  if (s.fase === 'sore') return bicara(n, g, 'Belum waktunya tidur. Warga masih menunggu di Balai RW.', [['Ke sana sekarang', () => { D.ke('balai'); bukaPanel('sore'); }], ['Sebentar lagi', null]]);
  bicara(n, g, `Rebahan sampai sore? ${s.aksi ? `Masih ada ${s.aksi} kegiatan warga yang belum dipakai, dan itu tidak apa-apa.` : ''}`, [['Rebahan', () => { d.jam = 17; keSore(); }], ['Nanti saja', null]]);
}
function kotak() { const s = d.game, n = E.nilaiTas(s), g = tokoh(s.tokoh); if (!n) return bicara('Kotak setoran', g, 'Masih kosong. Hasil ladang, ikan, dan rebung bisa disetor di sini.'); const st = p => () => { lakukan('setor', p); bunyi('panen'); kecil(pesan); simpan(); }; bicara('Kotak setoran', g, `Isi tasmu bernilai ${rp(n)}. Mau diapakan?`, [['Semua untuk kas kampung', st(1)], ['Bagi dua', st(.5)], ['Tabungan sendiri', st(0)], ['Simpan di tas', null]]); }
function sasaran(o) {
  bunyi('buka'); const s = d.game;
  if (s.krisis && s.fase !== 'pagi' && o.jenis === 'tempat') return bukaPanel('krisis');
  if (o.jenis === 'panen') { if (lakukan('ladang', 'panen', o.i)) { bunyi('panen'); D.kilau(o.x, o.y - 20); } else tolakan(); return hudSegar(); }
  if (o.jenis === 'warga') return temui(o.k);
  if (o.jenis === 'hewan') { const b = lakukan('elus', o.k); if (b) { bunyi('hewan'); D.kilau(o.x, o.y - 20); } return kecil(b ? o.k === 'kucing' ? 'Kucing warung mendengkur di kakimu. Energi +5.' : 'Ayamnya mengikuti langkahmu sebentar. Energi +5.' : pesan); }
  if (o.jenis === 'rebung') { if (lakukan('ambil', 'rebung', o.n)) { bunyi('panen'); D.kilau(o.x, o.y - 10); kecil('Rebung muda masuk tas. Besok tumbuh lagi.'); } else tolakan(); return hudSegar(); }
  if (o.jenis === 'mancing') { D.mancing(); return kecil('Ikuti napasnya. Bergerak berarti berhenti memancing.'); }
  if (o.k === 'rumah') return rumah(); if (o.k === 'kotak') return kotak(); if (o.k === 'situ') return bukaJeda();
  if (o.k === 'balai' && s.fase === 'sore') return bukaPanel('sore');
  di = o.k; pesan = ''; if (o.k === 'warung' && E.warungBuka(s)) return bicara('Bu Tini', warga('tini', C.WARGA.tini.warna), 'Mau jaga warung sekarang, atau duduk dulu?', [['Jaga warung', keWarung], ['Duduk di warung', () => bukaPanel('warung')]]); bukaPanel(o.k); if (s.fase !== 'siang') { berita = 'Tempat ini bisa dilihat, tetapi kegiatan warga dilakukan siang hari.'; gambarPanel(); }
}
const tolakan = () => { bunyi('tolak'); kecil(pesan); };
function pakaiAlat(k = d.alat, i = D.petakDepan()) {
  if (D.sibuk) return; if (i < 0) { bunyi('tolak'); return kecil('Alat dipakai di petak ladang, di sebelah selatan rumahmu.'); }
  if (lakukan('ladang', k, i, d.bibit)) { D.ayun(k); bunyi(k); } else tolakan(); hudSegar();
}
// Ketuk petak: melakukan langkah berikutnya yang masuk akal untuk petak itu.
function petakPintar(i) { const p = d.game.ladang[i]; if (E.matang(p)) return sasaran({ jenis: 'panen', i, x: D.aku.x, y: D.aku.y }); pakaiAlat(!p ? 'cangkul' : !p.c ? 'tanam' : 'siram', i); }
const tekanA = () => { if (obr) { if (!obr.selesai) return tampilSemua(); const f = document.activeElement?.closest?.('#op button') || $('op').firstChild; return f.click(); } if (panel || $('jeda').open) return; if (D.sibuk) return; const t = D.target; if (t) return sasaran(t); const i = D.petakDepan(); if (i >= 0) return petakPintar(i); kecil('Tidak ada apa-apa di sini. Dekati warga, papan, atau pintu.'); };
const tekanB = () => { if (obr) return obr.selesai ? tutupObrol() : tampilSemua(); if (!panel && !$('jeda').open) pakaiAlat(); };
function tangan() {
  const p = $('dpad'), K = D.kendali, arah = e => { const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, m = Math.hypot(x, y); if (m < .16) { K.x = K.y = 0; return; } const a = Math.round(Math.atan2(y, x) / (Math.PI / 4)) * Math.PI / 4; K.x = Math.cos(a); K.y = Math.sin(a); if (Math.abs(K.x) < .01) K.x = 0; if (Math.abs(K.y) < .01) K.y = 0; };
  p.addEventListener('pointerdown', e => { e.preventDefault(); p.setPointerCapture(e.pointerId); if (!obr) arah(e); }); p.addEventListener('pointermove', e => { if (p.hasPointerCapture(e.pointerId) && !obr) arah(e); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) p.addEventListener(n, () => { K.x = K.y = 0; });
  for (const [i, f] of [['bA', tekanA], ['bB', tekanB]]) { $(i).addEventListener('pointerdown', e => { e.preventDefault(); f(); }); $(i).addEventListener('click', e => { if (!e.detail) f(); }); }
}
const tombol = new Set(), ARAH = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
const setirKeyboard = () => { let x = 0, y = 0; for (const k of tombol) { x += ARAH[k][0]; y += ARAH[k][1]; } D.kendali.x = Math.sign(x); D.kendali.y = Math.sign(y); };
document.addEventListener('keydown', e => {
  if (layar !== 'main' || !D || e.ctrlKey || e.metaKey || e.altKey) return;
  if (obr) { const b = [...$('op').children], i = b.indexOf(document.activeElement); if (ARAH[e.code] && b.length) { e.preventDefault(); const [x, y] = ARAH[e.code]; b[(i + x + y + b.length) % b.length].focus(); } else if (['Space', 'Enter', 'KeyZ'].includes(e.code)) { e.preventDefault(); if (!e.repeat) tekanA(); } else if (['KeyX', 'Escape'].includes(e.code)) tekanB(); return; }
  if (panel || $('jeda').open) return; const tb = e.target.closest?.('button'); if (tb && ['Enter', 'Space'].includes(e.code)) return;
  if (ARAH[e.code]) { e.preventDefault(); tombol.add(e.code); setirKeyboard(); } else if (['Space', 'Enter', 'KeyZ'].includes(e.code)) { e.preventDefault(); if (!e.repeat) tekanA(); } else if (e.code === 'KeyX') { if (!e.repeat) tekanB(); } else if (/^Digit[123]$/.test(e.code)) { const k = Object.keys(NAMAALAT)[+e.code[5] - 1]; if (k === 'tanam' && d.alat === 'tanam') { const b = Object.keys(C.TANAMAN); d.bibit = b[(b.indexOf(d.bibit) + 1) % b.length]; hudSegar(); } else A.alat(k); } else if (e.code === 'KeyM') bukaPanel('menu');
});
document.addEventListener('keyup', e => { if (tombol.delete(e.code) && D) setirKeyboard(); });
const lepas = () => { tombol.clear(); if (D) D.kendali.x = D.kendali.y = 0; }; addEventListener('blur', lepas);
const AJARAN = ['Pulang juga akhirnya! Bingung mau ke mana? Tekan tombol kuning Berikutnya, nanti kamu diantar.', 'Kalau mau jalan sendiri, pakai tombol arah atau ketuk tempat tujuannya.', 'Dekati orang, papan, atau pintu, lalu tekan A. Yang ada gelembung di kepalanya ingin mengobrol.', 'Ladangmu di selatan rumah. Cangkul, tanam, lalu siram dengan B. Tanaman hanya tumbuh kalau tanahnya basah.', 'Tidak ada yang mengejar di sini. Kalau berat, tombol Jeda selalu ada di pojok.'];
function ajari(i = 0) { if (i >= AJARAN.length) { d.ajar = 1; simpan(); return; } bicara('Bu RT Suryani', warga('burt', C.WARGA.burt.warna), AJARAN[i], [[i === 4 ? 'Siap, Bu' : 'Lanjut', () => ajari(i + 1)], ...(i ? [] : [['Aku sudah tahu', () => { d.ajar = 1; simpan(); }]])]); }

/* ---------- panel ---------- */
const orangnya = (k, isi) => `<li class="orang">${warga(k, C.WARGA[k].warna)}<div><h3>${C.WARGA[k].nama}</h3><p class="kecil">${C.WARGA[k].faksi} · keakraban ${pct(d.game.rel[k])}</p></div>${isi ? `<div style="grid-column:1/-1">${isi}</div>` : ''}</li>`;
const santai = k => { const x = C.SANTAI[k]; return `<div class="pilih">${T('santai', `${x.nama}<small>${akibat(x.fx)}</small>`, k, '', d.game.lakukan['s' + k] ? 'disabled' : '')}</div>`; };
const kunjung = (...k) => `<ul class="daftar">${k.map(x => orangnya(x, '')).join('')}</ul>`;
function proyek(id) {
  const s = d.game, p = C.PROYEK[id];
  if (s.jadi[id]) return `<li><h3>${p.nama}</h3><p class="ya">Sudah berdiri, ${s.jadi[id] === 'got' ? 'hasil gotong royong' : 'dikerjakan kontraktor (perawatan Rp4.000 tiap musim)'}.</p></li>`;
  if (s.jadi[p.tolak]) return '';
  let a;
  if (s.kerja) a = s.kerja.id === id ? `<p class="ya">Sedang dikerjakan, ${s.kerja.sisa} hari lagi.</p>` : '<p class="kecil">Menunggu pekerjaan lain selesai.</p>';
  else if (p.besar && !s.setuju[id]) a = T('buka', 'Bawa ke musyawarah', 'musyawarah:' + id);
  else { const g = p.got && E.biaya(s, id, 'got'), k = E.biaya(s, id, 'kon'); a = `<div class="pilih">${g ? T('bangun', `Gotong royong, ${g.hari} hari<small>${rp(g.kas)} dan ${g.ten} tenaga. Kepercayaan +5, sosial +4.</small>`, id + ':got') : ''}${T('bangun', `Kontraktor, ${k.hari} hari<small>${rp(k.kas)}, lalu perawatan Rp4.000 tiap musim.</small>`, id + ':kon')}</div>`; }
  return `<li><h3>${p.nama}</h3><p>${p.ket}</p><p class="kecil">Akibat: ${akibat(p.fx)}</p>${a}</li>`;
}
const proyek2 = (...x) => `<ul class="daftar">${x.map(proyek).join('')}</ul>`;
const TOLONG = () => `<div class="tolong"><h3>Bicara dengan konselor</h3><a href="tel:119,8">119 ekstensi 8</a><p>Healing119, layanan Kemenkes, gratis dan buka 24 jam. Bisa juga lewat <a style="font-size:15px" href="https://www.healing119.id" target="_blank" rel="noopener">healing119.id</a>. Antreannya kadang panjang, jadi tetap tersambung atau telepon beberapa saat kemudian.</p><p>Untuk berobat: poliklinik adiksi perilaku di PKJN RS Marzoeki Mahdi Bogor, bagian psikiatri RSCM Jakarta, atau rumah sakit jiwa di daerahmu. Puskesmas bisa memberi rujukan.</p></div>`;
const tersedia = { balai: ['pos', 'sumur', 'sanggar', 'kebun', 'taman', 'pasar', 'alami', 'beton'] };
const P = {
  pagi() {
    const s = d.game, p = E.permintaan(s), k = s.krisis && C.KRISIS[s.krisis.jenis];
    return ['Kabar pagi', `${k ? `<p class="kata">${k.t}</p>` : ''}${s.rapor && E.hariMusim(s) === 1 && s.hari > 1 ? rapor(s.rapor) : ''}<ul class="daftar">${E.kabarPagi(s).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p && !k ? s.lakukan.jawab ? `<p class="kata">${esc(pesan)}</p>` : `<div><h3>Warga bertanya</h3><p>${p.t}</p></div>${opsi('jawab', p.o)}` : ''}<div><h3>Niat hari ini, paling banyak tiga</h3><p class="kecil">Setiap niat yang terlaksana menambah 1 kepercayaan saat malam.</p></div><div class="pilih" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr))">${Object.entries(C.NIAT).map(([i, n]) => T('niat', n, i, '', `aria-pressed="${s.niat.includes(i)}"`)).join('')}</div>${T('mulai', 'Mulai hari', '', 'utama penuh')}`];
  },
  krisis() { const s = d.game, k = s.krisis; if (!k) return ['Kampung bangkit', `<p class="kata">${esc(pesan)}</p>${T('tutup', 'Lanjutkan hari', '', 'utama')}`]; const x = C.KRISIS[k.jenis]; return [x.j, `${k.langkah ? `<p class="kata">${esc(pesan)}</p>` : `<p>${x.t}</p>`}<p class="kecil">Langkah ${k.langkah + 1} dari 3. Tidak ada kemajuan yang hilang.</p>${T('pulih', x.a[k.langkah][0], '', 'utama penuh')}`]; },
  sore() {
    const s = d.game, p = E.peristiwa(s);
    if (s.fase !== 'sore') return ['Sore di balai', `<p class="kata">${esc(pesan)}</p>${T('tutup', 'Lanjut ke malam', '', 'utama')}`];
    return ['Sore di balai', `${pesan ? `<p class="kata">${esc(pesan)}</p>` : ''}${p && !s.lakukan.peristiwa ? `<div><h3>${p.j}</h3><p>${p.t}</p></div>${opsi('pilih', p.o)}` : ''}`];
  },
  malam() {
    const s = d.game;
    return ['Malam', `${pesan ? `<p class="kata">${esc(pesan)}</p>` : ''}<div><h3>Niat hari ini</h3>${s.niat.length ? `<ul>${s.niat.map(n => `<li>${C.NIAT[n]}: ${s.lakukan[n] ? '<span class="ya">terlaksana</span>' : 'belum, dan tidak apa-apa'}</li>`).join('')}</ul>` : '<p>Tidak ada niat yang dipilih hari ini.</p>'}</div>${E.hariMusim(s) === 6 ? `<p class="kata">Hujan deras malam ini. Debit kali ${E.debit(s)}, daya tampung ${Math.round(s.tampung)}. ${E.luapan(s) ? `Air akan naik ${Math.round(E.luapan(s))} di atasnya.` : 'Kali diperkirakan aman.'}</p>` : ''}<div class="baris">${T('buka', 'Tulis jurnal dulu', 'jurnal')}${T('tidur', 'Tidur', '', 'utama')}</div>`];
  },
  ladang() {
    const s = d.game;
    return ['Papan ladang', `<ol><li>Cangkul petak kosong.</li><li>Tanam bibit.</li><li>Siram setiap hari. Hujan menyiramkannya untukmu.</li><li>Panen dengan A, lalu bawa ke kotak setoran atau berikan ke warga.</li></ol><p class="kecil">Tanaman yang lupa disiram tidak mati, hanya menunggu.</p>${bibit()}${s.jadi.kebun ? '' : proyek2('kebun')}<h3>Belajar bersama</h3>${ilmu('tani')}`];
  },
  atur() { const s = (a, t, k, n) => `<button class="saklar" data-a="${a}" data-p="" role="switch" aria-checked="${!!n}"><span><b>${t}</b><small>${k}</small></span><i></i></button>`; return ['Atur', `<div class="saklar2">${s('suara', 'Suara', 'Bunyi kecil saat bermain', d.cfg.suara)}${s('petunjuk', 'Petunjuk barang', 'Barang yang diminta diberi bingkai kuning', d.cfg.petunjuk)}${s('bacakan', 'Bacakan pesanan', 'Pesanan dibacakan, bila perangkatmu mendukung', d.cfg.bacakan)}</div><p>Pembeli tidak akan pergi karena menunggu. Tidak ada hitungan mundur.</p>${T('tutup', 'Selesai', '', 'utama')}`]; },
  bibit() { return ['Pilih bibit', bibit()]; },
  menu() {
    return ['Menu', `<div class="tiga">${T('buka', 'Koran', 'koran')}${T('buka', 'Jurnal', 'jurnal')}${T('buka', 'Catatan', 'catatan')}</div><h3>Pergi ke</h3><div class="tiga">${[['rumah', 'Rumah'], ['ladang', 'Ladang'], ['balai', 'Balai RW'], ['warung', 'Warung'], ['pos', 'Pos ronda'], ['lapangan', 'Lapangan'], ['kali', 'Kali'], ['sanggar', 'Sanggar & pasar'], ['bambu', 'Kebun bambu'], ['dermaga', 'Situ Jeda']].map(([k, n]) => T('pergi', n, k)).join('')}</div><h3>Kendali</h3><p>Tombol arah atau ketuk tempat tujuan untuk berjalan. A untuk bicara, melihat, dan panen. B untuk memakai alat. Di keyboard: panah atau WASD, Z, X, dan 1 sampai 3.</p><div class="baris">${T('suara', d.cfg.suara ? 'Matikan suara' : 'Nyalakan suara')}${T('ajari', 'Ulangi penjelasan Bu RT')}</div>`];
  },
  balai() { const s = d.game; return ['Balai RW', `<h3>Rencana kampung</h3><p class="kecil">Kas ${rp(s.kas)} · tenaga ${pct(s.ten)}. Satu pekerjaan dalam satu waktu.</p>${proyek2(...tersedia.balai)}<h3>Yang sedang di balai</h3>${kunjung('burt', 'lurah')}`]; },
  musyawarah(id) {
    const s = d.game, p = C.PROYEK[id]; if (s.setuju[id]) return [p.nama, `<p class="kata">${esc(pesan)}</p><ul class="daftar">${proyek(id)}</ul>`];
    const h = E.hitungSuara(s, id);
    return ['Musyawarah', `<div><h3>${p.nama}</h3><p>${p.ket}</p></div><p class="kata">${h.total} dari 100 suara cenderung setuju. Mufakat butuh 60.</p><div class="suara">${h.suara.map(w => `<div><span><b>${w.nama}</b><br><span class="kecil">${w.faksi}, ${w.suara} suara</span></span><span class="${w.setuju ? 'ya' : 'tdk'}">${w.setuju ? 'Setuju' : 'Ragu'} (${w.skor})</span>${w.lobi ? '<span class="kecil">Sudah bicara</span>' : T('lobi', 'Ajak bicara', id + ':' + w.k)}</div>`).join('')}</div><details><summary>Cara suara dihitung</summary><p class="kecil">Kepercayaan 50%, kepentingan kelompok 40%, suasana kampung 10%. Nilai 55 ke atas berarti setuju. Mengajak bicara memakai satu kegiatan dan menambah 10 nilai.</p></details><div class="baris">${T('ajukan', 'Ajukan ke warga', id, 'utama')}${T('paksa', 'Jalankan tanpa mufakat (kepercayaan -20)', id)}</div>`];
  },
  warung() { return ['Warung Bu Tini', santai('ngopi') + kunjung('tini')]; },
  pos() { return ['Pos ronda', `${santai('catur')}${d.game.jadi.pos ? '' : proyek2('pos')}${kunjung('asep')}<h3>Belajar bersama</h3>${ilmu('las')}`]; },
  lapangan() { return ['Lapangan', `${santai('tancap')}${proyek2('taman', 'sumur')}<h3>Belajar bersama</h3>${ilmu('masak')}`]; },
  bambu() { return ['Kebun bambu', `<div class="baris" style="flex-wrap:nowrap"><div style="width:90px;flex:none">${tokoh('kakek')}</div><p>Kakek Jeda menggeser duduknya. "Tidak perlu bicara kalau belum ingin. Bambu juga lama diam sebelum tinggi."</p></div>${santai('bambu')}${kunjung('vina')}`]; },
  kali() { const s = d.game, l = E.luapan(s); return ['Kali', `<p class="kata">Debit saat hujan ${E.debit(s)}, daya tampung ${Math.round(s.tampung)}. ${l ? `Luapan ${Math.round(l)}${l > 18 ? ': warga akan mengungsi.' : ': air masuk teras.'}` : 'Aman untuk musim ini.'}</p><p class="kecil">Hujan deras datang pada malam ke-6 setiap musim. Debit naik 4 setiap tahun karena hulu makin padat.</p>${proyek2('alami', 'beton', 'sumur')}${kunjung('raka')}`]; },
  sanggar() { return ['Sanggar dan pasar', proyek2('sanggar', 'pasar')]; },
  koran(id) {
    const s = d.game; if (id) { const b = C.BACAAN.find(x => x.id === id); return ['Koran Kampung', `<article class="koran"><h3>${b.j}</h3>${b.t.map(x => `<p style="margin-top:12px">${x}</p>`).join('')}</article><p class="kata">${b.q}</p><div class="baris">${T('baca', 'Selesai membaca', id, 'utama')}${T('buka', 'Tulis di jurnal', 'jurnal')}</div>`]; }
    return ['Koran Kampung', `<p class="kecil">Edisi ${E.tahun(s)}. Dibaca sambil duduk.</p>${s.catatan ? `<article class="koran"><h3>Catatan koperasi</h3><p>${C.TITIPAN[s.catatan.id].kabar}</p><p>Dititipkan ${rp(s.catatan.jumlah)}, kembali ${rp(s.catatan.nilai)}, berubah ${rp(s.catatan.nilai - s.catatan.jumlah)}.</p></article>` : ''}<div class="pilih">${C.BACAAN.map(b => T('buka', `${b.j}${s.baca.includes(b.id) ? '<small>Sudah dibaca</small>' : ''}`, 'koran:' + b.id)).join('')}</div>${TINJAU ? T('buka', 'Titip modal (terkunci, mode peninjau)', 'titip') : ''}`];
  },
  titip() {
    const s = d.game, y = J.syaratTitip(d.cfg, d.jaga, s), ok = y.every(x => x[1]) || d.cfg.bukaUji;
    if (!ok) return ['Titip modal', `<p>Bagian ini tertutup, dan kampung bisa dimainkan utuh tanpanya. Isinya latihan mengenali risiko, dengan akibat yang sudah ditentukan perancang.</p><ul class="daftar">${y.map(([t, b]) => `<li>${t}: <span class="${b ? 'ya' : 'tdk'}">${b ? 'terpenuhi' : 'belum'}</span></li>`).join('')}</ul><div class="baris">${T('kuis', 'Kerjakan kuis kesiapan')}${T('restu', d.cfg.restu ? 'Batalkan: sudah dibicarakan' : 'Aku sudah membicarakannya')}${T('aman', d.cfg.aman ? 'Matikan Mode Aman' : 'Nyalakan Mode Aman')}${T('bukaUji', 'Buka untuk ditinjau')}</div>`];
    const maks = Math.floor(s.tab * .1);
    return ['Titip modal', `<p class="kata">Ini uang permainan. Hasilnya bukan peluang acak: semuanya sudah ditulis perancang, dan sebagian besar menyusut.</p>${s.titip ? `<p>${rp(s.titip.jumlah)} sedang dititipkan. Kabarnya datang di koran musim depan.</p>` : `<p>Satu titipan per musim, sebesar sepersepuluh tabungan: ${rp(maks)}.</p><div class="pilih">${Object.entries(C.TITIPAN).map(([k, t]) => T('titip', `${t.nama}<small>${t.ket}</small>`, k + ':' + maks, '', maks ? '' : 'disabled')).join('')}</div>`}<div class="baris">${T('aman', 'Tutup bagian ini lagi')}</div>`];
  },
  kuis() { const i = kuis.i; if (i >= C.KUIS.length) return ['Kuis kesiapan', `<p class="kata">${kuis.n} dari 10 sesuai. ${kuis.n >= 8 ? 'Syarat ini terpenuhi.' : 'Belum cukup, dan tidak ada yang tertinggal. Bacaan koran bisa membantu.'}</p>${T('buka', 'Kembali', 'titip')}`]; const q = C.KUIS[i]; return ['Kuis kesiapan', `<p class="kecil">Pertanyaan ${i + 1} dari 10</p><h3>${q[0]}</h3><div class="pilih">${q[1].map((x, n) => T('jwbKuis', x, n)).join('')}</div>`]; },
  jurnal() {
    if (d.cek && !kunci) return ['Jurnal', `<p>Jurnalmu terkunci.</p><form data-f="bukaJurnal" class="isi" style="padding:0"><label>Kata sandi jurnal<input id="sandi" type="password" autocomplete="off" required></label>${pesanJ()}<button class="tb utama">Buka jurnal</button></form><details><summary>Lupa kata sandi</summary><p>Tulisan lama tidak bisa dibuka oleh siapa pun, termasuk pembuat permainan. Kamu bisa menghapusnya dan mulai baru.</p>${T('hapusJurnal', 'Hapus semua jurnal')}</details>`];
    return ['Jurnal', `<p>Tidak ada nilai benar atau salah di sini. Boleh satu kalimat.</p><form data-f="tulis" class="isi" style="padding:0"><label>Seberapa kuat dorongan hari ini: <span id="kn">1</span> dari 10<input id="kuat" type="range" min="1" max="10" value="1"></label><label>Apa pemicunya<select id="picu"><option value="">Tidak ada, atau belum tahu</option>${C.PEMICU.map((p, i) => `<option ${d.cfg.pemicu.includes(i) ? 'class="b"' : ''}>${p}</option>`).join('')}</select></label><label>Apa yang membantu, atau yang ingin kamu ingat<textarea id="teks" maxlength="2000">${esc(tertunda)}</textarea></label><button class="tb utama">Simpan tulisan</button></form>${pesanJ()}${d.cek ? '' : `<details><summary>Kunci jurnal dengan kata sandi</summary><form data-f="kunciJurnal" class="isi" style="padding:0"><p class="kecil">Sekarang jurnal tersimpan tanpa kunci di perangkat ini. Dengan kata sandi, tulisan dienkripsi. Kalau lupa, tidak ada cara memulihkannya. Beberapa kata acak lebih kuat daripada angka.</p><label>Kata sandi, minimal 8 huruf<input id="sandi1" type="password" minlength="8" autocomplete="new-password" required></label><button class="tb">Kunci jurnal</button></form></details>`}<div id="lama"></div>`];
  },
  catatan() {
    const s = d.game;
    return ['Catatan kampung', `<div class="empat">${[['Ekonomi', s.eko], ['Lingkungan', s.ling], ['Sosial', s.sos], ['Budaya', s.bud]].map(([n, v]) => `<div>${n}<b>${pct(v)}</b><span class="bar"><i class="${v < 30 ? 'rendah' : ''}" style="width:${v}%"></i></span></div>`).join('')}</div><p>${s.tangguh ? 'Kampung ini sudah tangguh: tiga musim berturut-turut dengan indeks 70 ke atas.' : `Tujuan: indeks bahagia 70 atau lebih selama tiga musim berturut-turut. Sejauh ini ${s.baik} dari 3.`} Setiap akhir musim, keempat nilai turun 6 karena tekanan kota.</p><p>Tabungan pribadi ${rp(s.tab)}. Kamu sudah menjaga jeda ${d.jaga.total} hari, ${d.jaga.beruntun} di antaranya berturut-turut.</p>${s.jejak.length ? `<h3>Jejak</h3><ul>${s.jejak.slice(0, 12).map(j => `<li>${j.th}: ${esc(j.t)}</li>`).join('')}</ul>` : ''}
<h3>Pengaturan</h3><label>Batas main sekali duduk: <span id="bn">${d.jaga.batas} menit</span><input id="batasAtur" type="range" min="15" max="60" step="5" value="${d.jaga.batas}"></label><details><summary>Cadangan permainan</summary><div class="isi" style="padding:0"><p class="kecil">Berisi kampung saja, tanpa jurnal. Tempel di perangkat lain untuk melanjutkan.</p><textarea id="cad" aria-label="Kode cadangan">${btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(s))))}</textarea><div class="baris">${T('salin', 'Salin')}${T('pulihkan', 'Pulihkan dari kode')}</div></div></details><details><summary>Mulai dari awal</summary><div class="isi" style="padding:0"><p>Kampung ini akan dihapus dari perangkat. Jurnal dan catatan jeda tetap ada.</p>${T('ulang', 'Hapus kampung ini')}</div></details>${TINJAU ? `<h3>Alat peninjau</h3><div class="baris">${T('lompat', 'Lompat satu musim')}${T('ujiKunci', 'Lihat penutupan sesi')}${T('ujiSapa', 'Lihat sapaan harian')}</div>` : ''}`];
  },
  sapa() { return ['Selamat datang lagi', `<div class="baris" style="flex-wrap:nowrap"><div style="width:100px;flex:none">${tokoh('kakek')}</div><p>Kakek Jeda menuang teh. "Sebelum ke balai, bagaimana harimu sejak terakhir kita bertemu?"</p></div><div class="pilih">${T('jawabSapa', 'Aku menjaga jeda', 'jaga')}${T('jawabSapa', 'Berat. Aku sempat kembali berjudi', 'berat')}${T('tutup', 'Belum ingin menjawab')}</div><p class="kecil">Jawabanmu tidak mengubah permainan dan hanya tersimpan di sini.</p>`]; },
  berat() { return ['Terima kasih sudah jujur', `<p>"Satu hari berat tidak menghapus ${d.jaga.total ? d.jaga.total + ' hari yang sudah kamu jaga' : 'niatmu untuk pulang'}," kata Kakek. "Hari ini kita jaga yang masih ada."</p>${TOLONG()}<div class="baris">${T('jeda', 'Bernapas sebentar', '', 'utama')}${T('buka', 'Tulis di jurnal', 'jurnal')}${T('tutup', 'Ke kampung')}</div>`]; },
  tamat() { const s = d.game; return ['Sepuluh tahun', `<p>${s.tangguh ? `Tahun 1995. Anak-anak yang dulu menonton layar tancap kini memutar filmnya. ${esc(s.kampung)} berdiri kokoh, dan orang masih saling menyapa.` : `Tahun 1995. ${esc(s.kampung)} belum sempurna, tetapi masih berdiri, dan pintu balainya selalu terbuka.`}</p><p>Indeks bahagia: ${s.nilaiMusim.join(', ')}.</p><p class="kata">"Kampungnya sudah bisa ditinggal tidur," kata Bu Tini. "Kamu juga pulang, ya. Ada yang menunggu."</p><p class="kecil">Kamu boleh terus bermain. Dekade 1995 belum tersedia.</p>${T('tutup', 'Lihat kampung', '', 'utama')}`]; },
};
const bibit = () => `<div class="pilih">${Object.entries(C.TANAMAN).map(([k, x]) => T('bibit', `${x.nama}<small>Bibit ${rp(x.bibit)}, ${x.hari} hari basah, hasil ${rp(E.hasilPanen(d.game, k))} per petak</small>`, k, '', `aria-pressed="${d.bibit === k}"`)).join('')}</div><p class="kecil">Tabungan ${rp(d.game.tab)}</p>`;
const pesanJ = () => pesanJurnal ? `<p class="kata" role="status">${pesanJurnal}</p>` : ''; let pesanJurnal = '';
const ilmu = k => { const x = C.ILMU[k], n = d.game.ilmu[k] || 0; return `<div class="pilih">${T('ajar', `${x.nama} bersama ${x.guru}<small>${n >= 3 ? 'Sudah dikuasai. ' : `Pertemuan ${n} dari 3, tenaga -6. `}${x.efek}</small>`, k, '', n >= 3 ? 'disabled' : '')}</div>`; };
const rapor = r => `<div><h3>Musim ${r.th}: indeks bahagia ${r.nilai}</h3><p>Iuran masuk ${rp(r.iuran)}${r.rawat ? `, perawatan ${rp(r.rawat)}` : ''}. Ekonomi ${pct(r.eko)}, lingkungan ${pct(r.ling)}, sosial ${pct(r.sos)}, budaya ${pct(r.bud)}.</p></div>`;
const PAKAIPESAN = ['ladang', 'balai', 'warung', 'pos', 'lapangan', 'bambu', 'kali', 'sanggar', 'musyawarah'];
let berita = '';
function bukaPanel(id) { lepas(); if (obr) tutupObrol(); panel = id; berita = ''; pesanJurnal = ''; gambarPanel(true); }
function gambarPanel(baru) {
  const e = $('panel'); if (!panel) { if (e.open) e.close(); return; }
  const [i, a] = panel.split(':'), [j, isi] = P[i](a), f = document.activeElement?.dataset, y = e.scrollTop;
  e.innerHTML = `<div class="kop"><h2 id="pj" tabindex="-1">${j}</h2>${T('tutup', 'Tutup')}</div><div class="isi">${berita && PAKAIPESAN.includes(i) && !d.game.setuju[a] ? `<p class="kata" role="status">${esc(berita)}</p>` : ''}${isi}</div>`;
  if (!e.open) e.showModal(); e.scrollTop = baru || berita ? 0 : y;
  (baru ? $('pj') : f?.a && [...e.querySelectorAll('button:not(:disabled)')].find(b => b.dataset.a === f.a && b.dataset.p === f.p) || $('pj')).focus({ preventScroll: true });
  if (i === 'jurnal') jurnalLama();
}
async function jurnalLama() {
  const w = $('lama'); if (!w || !d.jurnal.length) return; const x = [];
  for (const [i, j] of d.jurnal.entries()) { try { x.push([i, j.iv ? await K.buka(kunci, j) : j]); } catch { /* tulisan dari kunci lain dilewati */ } }
  if (!w.isConnected) return;
  w.innerHTML = `<h3>Tulisan sebelumnya</h3><ul class="daftar" style="margin-top:12px">${x.reverse().slice(0, 30).map(([i, j]) => `<li><p class="kecil">${esc(j.tgl)} · dorongan ${esc(j.kuat)} dari 10${j.picu ? ' · ' + esc(j.picu) : ''}</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(j.teks || '(tanpa tulisan)')}</p><div>${T('hapusTulisan', 'Hapus', i)}</div></li>`).join('')}</ul>`;
}

/* ---------- jeda: selalu bisa dibuka, juga saat luring dan saat kampung beristirahat ---------- */
let jam = 0;
function bukaJeda() {
  const e = $('jeda'), o = d.cfg, n = (o.kontak || '').replace(/[^\d+]/g, '');
  e.innerHTML = `<div class="kop"><h2 id="jj" tabindex="-1">Ambil jeda</h2>${T('tutupJeda', 'Tutup')}</div><div class="isi"><p>Dorongan naik, lalu turun lagi. Kamu tidak harus memutuskan apa pun sekarang.</p><div class="napas"><i id="bola"></i><b id="kn2" aria-live="polite">Napas 60 detik</b></div>${T('napas', 'Mulai bernapas', '', 'utama penuh')}${o.orang || n ? `<div class="tolong" style="background:#7a2e14"><h3>Hubungi ${esc(o.orang || 'orang tepercaya')}</h3>${n ? `<a href="tel:${n}">${esc(o.kontak)}</a>` : ''}<p>Kalimat pembuka yang cukup: "Aku lagi berat, bisa temani sebentar?"</p></div>` : ''}${TOLONG()}<p>Kalau keselamatanmu atau orang lain terancam sekarang, hubungi 119 (ambulans) atau 112, atau datangi IGD terdekat, dan minta seseorang menemanimu.</p></div>`;
  if (!e.open) e.showModal(); $('jj').focus();
}
function mulaiNapas() {
  clearInterval(jam); let t = 0; const L = [[4, 'Tarik napas', 1], [2, 'Tahan sebentar', 1], [6, 'Hembuskan pelan', .45]];
  const langkah = () => { const b = $('bola'), k = $('kn2'); if (!$('jeda').open || !b) return clearInterval(jam); if (t >= 60) { clearInterval(jam); k.textContent = 'Selesai. Terima kasih sudah berhenti sejenak.'; if (d.game) { lakukan('situ'); hudSegar(); } return; } let m = t % 12, i = 0; while (m >= L[i][0]) m -= L[i++][0]; if (m === 0) { b.style.transitionDuration = L[i][0] + 's'; b.style.transform = `scale(${L[i][2]})`; k.textContent = L[i][1]; } t++; };
  langkah(); jam = setInterval(langkah, 1000);
}

/* ---------- peristiwa antarmuka ---------- */
const BAHAYA = /bunuh diri|akhiri hidup|mengakhiri hidup|ingin mati|mau mati|pengen mati|pingin mati|menyakiti diri|melukai diri|tidak ingin hidup|gak mau hidup|nggak mau hidup/i;
const main = () => { layar = J.terkunci(d.jaga) ? 'istirahat' : 'main'; $('app').innerHTML = ''; gambar(); if (layar === 'main') bukaPanel(J.perluSapa(d.jaga) ? 'sapa' : d.game.fase === 'pagi' ? 'pagi' : null); };
const segar = () => { berita = pesan; gambar(); gambarPanel(); };
const A = {
  w(p, b) { WR.tekan(p, b); }, antar() { const [, k] = tujuan(); if (d.game.fase === 'pagi') return bukaPanel('pagi'); if (!D.antar(k)) { D.ke(k); } $('kv').focus({ preventScroll: true }); }, warung: keWarung, petunjuk() { d.cfg.petunjuk = !d.cfg.petunjuk; simpan(); gambarPanel(); }, bacakan() { d.cfg.bacakan = !d.cfg.bacakan; simpan(); gambarPanel(); },
  siapkan() { layar = 'siapkan'; gambar(); }, lanjut: main, jeda: bukaJeda, napas: mulaiNapas, tutupJeda() { $('jeda').close(); },
  tokoh(p) { siap = { tokoh: p, nama: $('nama').value, kampung: $('kampung').value }; ingatSiap(); const y = $('app').firstChild.scrollTop; gambar(); $('app').firstChild.scrollTop = y; document.querySelector(`[data-a=tokoh][data-p=${p}]`).focus({ preventScroll: true }); },
  tutup() { const p = panel; panel = d.game?.fase === 'pagi' && layar === 'main' && p !== 'pagi' ? 'pagi' : null; pesan = layar === 'warung' ? '' : pesan; gambarPanel(true); gambar(); if (!panel) { $('kv')?.focus({ preventScroll: true }); if (d.game?.fase === 'pagi' && layar === 'main') kecil('Tekan A di dekat rumah untuk membaca kabar pagi.'); } },
  buka(p) { if (p.split(':')[0] === 'jurnal') tertunda = ''; bukaPanel(p); if (p.startsWith('jurnal') && panel) berita = ''; },
  alat(p) { if (p === 'tanam' && d.alat === 'tanam') return bukaPanel('bibit'); d.alat = p; bunyi('buka'); simpan(); hudSegar(); $('kv').focus({ preventScroll: true }); }, bibit(p) { d.bibit = p; d.alat = 'tanam'; simpan(); gambarPanel(); hudSegar(); },
  obrol(p) { const f = obr?.pilihan[+p]?.[1]; tutupObrol(); f?.(); simpan(); }, pergi(p) { D.ke(p); A.tutup(); }, suara() { suara.nyala = d.cfg.suara = !d.cfg.suara; simpan(); gambarPanel(); }, ajari() { A.tutup(); ajari(); },
  jawab(p) { if (lakukan('jawab', +p)) gambarPanel(); else tegur(); }, niat(p) { lakukan('niat', p) ? gambarPanel() : tegur(); },
  mulai() { pesan = ''; lakukan('mulai'); d.jam = 6; if (layar === 'main' && !d.ajar && !d.game.krisis) setTimeout(ajari, 350); panel = d.game.krisis ? 'krisis' : null; gambar(); gambarPanel(true); },
  pulih() { lakukan('pulih'); gambar(); gambarPanel(true); },
  pilih(p) { lakukan('pilih', +p) ? (d.jam = 18.5, gambar(), gambarPanel(true)) : tegur(); },
  tidur() { pesan = ''; const lalu = d.game.tamat, tg = d.game.tangguh; bunyi('malam'); lakukan('tidur'); d.jam = 6; D?.ke('rumah'); di = 'balai'; pesan = !tg && d.game.tangguh ? 'Tiga musim bahagia berturut-turut. Kampung ini tangguh.' : ''; panel = !lalu && d.game.tamat ? 'tamat' : layar === 'main' ? 'pagi' : null; simpan(); gambar(); gambarPanel(true); },
  santai(p) { lakukan('santai', p); segar(); }, ajar(p) { lakukan('ajar', p); segar(); },
  bangun(p) { lakukan('bangun', ...p.split(':')); segar(); }, lobi(p) { lakukan('lobi', ...p.split(':')); segar(); }, ajukan(p) { lakukan('ajukan', p); segar(); }, paksa(p) { lakukan('paksa', p); segar(); },
  baca(p) { lakukan('baca', p); bukaPanel('koran'); },
  kuis() { kuis = { i: 0, n: 0 }; bukaPanel('kuis'); }, jwbKuis(p) { if (+p === C.KUIS[kuis.i][2]) kuis.n++; kuis.i++; if (kuis.i === 10) { d.cfg.kuis = kuis.n; simpan(); } gambarPanel(true); },
  restu() { d.cfg.restu = !d.cfg.restu; simpan(); gambarPanel(); }, aman() { d.cfg.aman = d.cfg.bukaUji ? true : !d.cfg.aman; d.cfg.bukaUji = false; simpan(); gambarPanel(); }, bukaUji() { d.cfg.bukaUji = true; simpan(); gambarPanel(); },
  titip(p) { const [k, n] = p.split(':'); lakukan('titip', k, +n); gambar(); gambarPanel(); },
  jawabSapa(p) { J.sapa(d.jaga, p); simpan(); if (p === 'berat') bukaPanel('berat'); else { pesan = `Hari ke-${d.jaga.total} menjaga jeda. Kakek mengangguk pelan.`; A.tutup(); } },
  hapusJurnal() { d.jurnal = []; d.cek = null; d.garam = ''; kunci = null; simpan(); bukaPanel('jurnal'); }, hapusTulisan(p) { tertunda = $('teks')?.value || ''; d.jurnal.splice(+p, 1); simpan(); gambarPanel(); },
  salin(_, b) { const c = $('cad'); navigator.clipboard?.writeText(c.value).then(() => b.textContent = 'Tersalin', () => c.select()) ?? c.select(); },
  pulihkan(_, b) {
    try { const s = E.perbarui(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob($('cad').value.trim()), c => c.charCodeAt(0))).replace(/[<>]/g, ''))), c = E.baru(); for (const k in c) if (c[k] !== null && (typeof s[k] !== typeof c[k] || Array.isArray(c[k]) !== Array.isArray(s[k]))) throw 0; if (s.v !== 2 || s.ladang.length !== E.PETAK || !C.TOKOH.some(t => t.id === s.tokoh)) throw 0; d.game = s; d.pos = null; simpan(); $('app').innerHTML = ''; pesan = 'Kampung dipulihkan dari cadangan.'; A.tutup(); } catch { b.textContent = 'Kode tidak dikenali'; }
  },
  ulang() { d.game = null; simpan(); panel = null; gambarPanel(); layar = 'siapkan'; $('app').innerHTML = ''; gambar(); },
  lompat() { let n = 0; do { const s = d.game; if (s.fase === 'pagi') lakukan('mulai'); while (d.game.krisis) lakukan('pulih'); if (d.game.fase === 'siang') lakukan('sore'); if (d.game.fase === 'sore') for (const i of [1, 0, 2, 3]) if (d.game.fase === 'sore') lakukan('pilih', i); lakukan('tidur'); } while (++n < 7); pesan = 'Peninjau: tujuh hari dilewati dengan pilihan otomatis.'; A.tutup(); },
  ujiKunci() { d.jaga.kunciSampai = Date.now() + 8 * 36e5; simpan(); panel = null; gambarPanel(); main(); }, lepas() { d.jaga.kunciSampai = 0; simpan(); main(); }, ujiSapa() { d.jaga.terbukaPanel('sapa'); },
};
function tegur() { const e = $('panel').querySelector('.isi'); e.querySelector('.tegur')?.remove(); e.insertAdjacentHTML('afterbegin', `<p class="kata tegur" role="alert">${esc(pesan)}</p>`); $('panel').scrollTop = 0; pesan = ''; }
function ingatSiap() { d.cfg.orang = $('orang').value.trim(); d.cfg.kontak = $('kontak').value.trim(); d.cfg.pemicu = C.PEMICU.map((_, i) => i).filter(i => $('pm' + i).checked); J.setBatas(d.jaga, +$('batas').value); }
const F = {
  mulai() { ingatSiap(); const t = C.TOKOH.find(x => x.id === siap.tokoh); d.pos = null; d.jam = 6; d.game = E.baru({ tokoh: t.id, nama: $('nama').value.trim() || t.nama, kampung: $('kampung').value.trim() || 'Kampung Jeda' }); d.jaga.terakhir ||= ''; simpan(); layar = J.terkunci(d.jaga) ? 'istirahat' : 'main'; $('app').innerHTML = ''; gambar(); if (layar === 'main') bukaPanel('pagi'); },
  async tulis() {
    const x = { tgl: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), kuat: +$('kuat').value, picu: $('picu').value, teks: $('teks').value.trim() };
    d.jurnal.push(kunci ? await K.tutup(kunci, x) : x); tertunda = ''; if (d.game) lakukan('jurnal'); simpan();
    pesanJurnal = BAHAYA.test(x.teks) ? `Tulisanmu tersimpan. Yang kamu tulis terdengar sangat berat, dan kamu tidak perlu menanggungnya sendirian. Apakah kamu sedang berpikir untuk mengakhiri hidup? Tolong hubungi seseorang sekarang.${TOLONG()}` : x.kuat >= 7 ? `Tersimpan. Dorongannya kuat hari ini, dan kamu tetap menuliskannya. ${T('jeda', 'Ambil jeda sebentar')}` : 'Tersimpan.';
    gambarPanel(); $('panel').querySelector('[role=status]')?.scrollIntoView({ block: 'center' });
  },
  async kunciJurnal() { const p = $('sandi1').value; tertunda = $('teks')?.value || ''; const g = K.garamBaru(), k = await K.kunciDari(p, g), l = []; for (const j of d.jurnal) l.push(await K.tutup(k, j)); d.garam = g; d.cek = await K.tutup(k, 'jeda'); d.jurnal = l; kunci = k; simpan(); pesanJurnal = 'Jurnal terkunci. Kata sandi diminta setiap kali permainan dibuka lagi.'; gambarPanel(); },
  async bukaJurnal() { try { const k = await K.kunciDari($('sandi').value, d.garam); await K.buka(k, d.cek); kunci = k; pesanJurnal = ''; } catch { pesanJurnal = 'Kata sandinya belum cocok.'; } gambarPanel(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled && b.dataset.a) A[b.dataset.a](b.dataset.p, b); });
document.addEventListener('submit', e => { e.preventDefault(); F[e.target.dataset.f]?.(); });
document.addEventListener('input', e => { const { id, value } = e.target; if (id === 'batas' || id === 'batasAtur') { $('bn').textContent = value + ' menit'; if (id === 'batasAtur') { J.setBatas(d.jaga, +value); simpan(); } } if (id === 'kuat') $('kn').textContent = value; });
$('panel').addEventListener('cancel', e => { e.preventDefault(); A.tutup(); });
suara.nyala = d.cfg.suara !== false;
let detik = 0;
setInterval(() => { if (!['main', 'warung'].includes(layar) || document.hidden) return; if (J.detak(d.jaga, 1000)) { simpan(); panel = null; $('jeda').close(); gambarPanel(); main(); } else if (++detik % 15 === 0) simpan(); }, 1000);
if ('serviceWorker' in navigator && !TINJAU) navigator.serviceWorker.register('sw.js').catch(() => { });
gambar();
