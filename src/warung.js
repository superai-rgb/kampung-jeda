// Layar warung: satu langkah pada satu waktu, tombol besar, tanpa hitungan mundur.
import * as D from './dagang.js';
import * as E from './engine.js';
import { barang, kresek, uang, orang, warungGbr, namaBarang, duduk, rentengan } from './lukis.js';
import { tokoh } from './scene.js';
import { bunyi } from './suara.js';
const rp = E.rp, $ = i => document.getElementById(i);

export function warung(app, c) {
  // c: game() aksi(nama,...) pesan() T() buka(panel) kampung() jam() simpan() cfg
  let mode = 'rumah', p = null, tas = {}, telapak = [], kata = '', wajah = 'biasa', cerita = null, tunggu = false, hidup = true, naik = 0;
  const T = c.T, w = () => c.game().warung, ke = () => w().tgl === c.game().hari ? w().i : 0;
  app.innerHTML = `<div class="wr"><div class="pentas" id="pentas"><div id="latar"></div><div class="genting" aria-hidden="true"></div><div class="rt ki">${rentengan('#e5262b', '#7b3fb5', '#17a34a', '#1257c9')}</div><div class="rt ka">${rentengan('#7a3a16', '#e5262b', '#ff5fa2', '#ff8a1f')}</div><div class="balon" id="balon" aria-live="polite"></div><div class="maskot" id="maskot"></div><button class="tasbelanja" id="tasb" data-a="w" data-p="kresek" aria-label="Isi kresek"></button></div><header class="wh" id="wh"></header><section class="meja" id="meja" aria-label="Meja warung"></section></div>`;
  const kalimat = isi => { const l = Object.entries(isi).map(([k, n]) => namaBarang(k, n)); return l.length > 1 ? l.slice(0, -1).join(', ') + ' dan ' + l.at(-1) : l[0]; };
  function bacakan(t) { try { if (!c.cfg().bacakan) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'id-ID'; u.rate = .95; speechSynthesis.speak(u); } catch { } }
  const kurang = () => Object.entries(p.isi).filter(([k, n]) => (tas[k] || 0) < Math.min(n, w().stok[k] || 0)), habis = () => Object.entries(p.isi).filter(([k, n]) => (w().stok[k] || 0) < n);

  function datang() {
    const s = c.game(); cerita = E.ceritaWarung(s); tas = {}; telapak = []; wajah = cerita ? 'ragu' : 'biasa'; kata = '';
    if (!E.warungBuka(s)) { mode = 'laporan'; p = null; return gambar(); }
    p = D.pesanan(w(), s.hari, ke()); mode = cerita ? 'cerita' : 'pesan'; if (cerita) p = { ...p, siapa: cerita.p };
    gambar(true); bunyi('bel'); setTimeout(() => hidup && bacakan(cerita ? cerita.t : `${D.PEMBELI[p.siapa].sapa} ${kalimat(p.isi)}`), 350);
  }
  let kt = '';
  function tamu(masuk) {
    const g = $('tamu'), k = p && !['rumah', 'laporan', 'belanja', 'hias'].includes(mode) ? p.siapa : 'tini', o = k === 'tini' ? D.TINI : D.PEMBELI[k], P = $('pentas'), Wd = P.clientWidth, Hd = P.clientHeight, S = Math.max(Wd / 1000, Hd / 620), atas = Wd < 700 ? (innerHeight <= 720 ? 172 : 205) : 104;
    const h = Math.round(Math.max(170, Math.min(430, (Hd - atas) / S - 74)) * (o.anak ? .86 : 1)), kunci = [k, k === 'tini' ? '' : wajah, h].join(); if (g.dataset.k !== kunci || !g.firstChild) { g.innerHTML = duduk(orang(o, k === 'tini' ? 'senang' : wajah), 500, h); g.dataset.k = kunci; }
    if (masuk && kt !== k) { g.classList.remove('masuk'); void g.getBoundingClientRect(); g.classList.add('masuk'); } kt = k;
  }
  const ro = new ResizeObserver(() => hidup && $('tamu') && tamu()); ro.observe($('pentas'));
  function balon() {
    const s = c.game(), o = p && D.PEMBELI[p.siapa]; let n = 'Bu Tini', h;
    if (['rumah', 'belanja', 'hias'].includes(mode)) h = `<p>${sapaan(s)}</p>`;
    else if (mode === 'laporan') h = `<p>${naik ? `Warung naik ke tingkat ${naik}! Ada barang baru di daftar belanja.` : 'Semua pembeli sudah dilayani. Terima kasih sudah menjaga warung.'}</p>`;
    else { n = o.n; h = mode === 'cerita' ? `<p>${cerita.t}</p>` : mode === 'pesan' ? `<p>${kata || `${o.sapa} ${kalimat(p.isi)}.`}</p><div class="daftarp">${Object.entries(p.isi).map(([k, q]) => { const ada = w().stok[k] || 0, t = tas[k] || 0, ok = t >= Math.min(q, ada); return `<span class="${ok ? 'ok' : ''} ${ada < q ? 'hb' : ''}">${barang(k)}<b>${ada < 1 ? 'habis' : `${t}/${Math.min(q, ada)}`}</b></span>`; }).join('')}</div>` : `<p>${kata}</p>`; }
    $('balon').innerHTML = `<b>${n}</b>${h}`; $('balon').className = 'balon b-' + mode;
  }
  function sapaan(s) {
    if (s.krisis && s.fase !== 'pagi') return 'Kampung sedang butuh kita. Warung bisa menunggu.';
    if (s.fase === 'pagi') return s.hari === 1 ? 'Selamat pulang! Sebelum mulai, dengar kabar kampung dulu, yuk.' : 'Selamat pagi! Kabar kampung sudah datang.';
    if (s.fase === 'sore') return 'Warga berkumpul di balai. Pendapatmu ditunggu.'; if (s.fase === 'malam') return 'Sudah malam. Istirahat, ya. Warung biar saya yang kunci.';
    if (!E.warungBuka(s)) return 'Warung sudah tutup hari ini. Mau jalan-jalan keliling kampung?';
    const kosong = D.lepasKunci(w().n).filter(k => !(w().stok[k] > 0)).length; if (ke()) return 'Masih ada pembeli yang menunggu. Lanjutkan kapan pun siap.';
    return s.hari === 1 ? 'Tolong jaga warung, ya. Pembeli menyebut barang, kamu tinggal mengetuknya.' : kosong ? `Ada ${kosong} jenis barang yang habis. Belanja dulu, lalu buka warung.` : 'Rak sudah siap. Pembeli tidak terburu-buru, kamu juga jangan.';
  }
  const besar = (a, q, ikon, t, k, u = '') => `<button class="besar ${u}" data-a="${a}" data-p="${q}">${ikon}<span><b>${t}</b><small>${k}</small></span></button>`;
  const IK = { buka: kresek, belanja: `<svg viewBox="0 0 100 100"><path d="M10 34h52v40H10z" fill="#ff8a1f" stroke="#1b1036" stroke-width="5"/><path d="M62 46h18l12 14v14H62z" fill="#19a7e0" stroke="#1b1036" stroke-width="5" stroke-linejoin="round"/><path d="M36 34v40M10 52h52" stroke="#1b1036" stroke-width="4"/><circle cx="28" cy="78" r="11" fill="#fff" stroke="#1b1036" stroke-width="6"/><circle cx="76" cy="78" r="11" fill="#fff" stroke="#1b1036" stroke-width="6"/></svg>`, jalan: `<svg viewBox="0 0 100 100"><path d="M14 54h44v32H14z" fill="#fff" stroke="#1b1036" stroke-width="5"/><path d="M6 56l14-26h34l12 26z" fill="#e5262b" stroke="#1b1036" stroke-width="5" stroke-linejoin="round"/><path d="M30 66h12v20H30z" fill="#1257c9"/><path d="M80 88V58" stroke="#1b1036" stroke-width="9"/><circle cx="80" cy="44" r="18" fill="#17a34a" stroke="#1b1036" stroke-width="5"/></svg>`, bulan: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1257c9" stroke="#1b1036" stroke-width="5"/><path d="M62 24a28 28 0 1 0 14 42 24 24 0 0 1-14-42z" fill="#ffcf1a" stroke="#1b1036" stroke-width="4"/></svg>`, balai: `<svg viewBox="0 0 100 100"><path d="M10 14h80v52H52L34 86V66H10z" fill="#ffcf1a" stroke="#1b1036" stroke-width="5" stroke-linejoin="round"/><path d="M26 32h48M26 46h32" stroke="#1b1036" stroke-width="7" stroke-linecap="round"/></svg>` };
  function meja() {
    const s = c.game(), W = w(), e = $('meja'); let h = '';
    if (mode === 'rumah') {
      const siang = s.fase === 'siang' && !s.krisis, buka = E.warungBuka(s), kosong = D.lepasKunci(W.n).filter(k => !(W.stok[k] > 0)).length;
      const utama = s.fase === 'pagi' ? besar('w', 'pagi', IK.balai, 'Mulai hari', 'Baca kabar kampung', 'u') : s.krisis ? besar('buka', 'krisis', IK.balai, 'Bantu kampung', 'Tiga langkah bersama warga', 'u') : s.fase === 'sore' ? besar('buka', 'sore', IK.balai, 'Ke balai', 'Warga ingin mendengar pendapatmu', 'u') : s.fase === 'malam' ? besar('buka', 'malam', IK.bulan, 'Tutup hari', 'Lihat niat, lalu tidur', 'u') : buka ? besar('w', 'layani', IK.buka, ke() ? 'Lanjut melayani' : 'Buka warung', `${D.jumlahPembeli(W) - ke()} pembeli akan datang`, 'u') : besar('w', 'kampung', IK.jalan, 'Keliling kampung', 'Berladang, membangun, mengobrol', 'u');
      h = `<div class="pilihan4">${utama}${besar('w', 'belanja', IK.belanja, 'Belanja', kosong ? `${kosong} barang habis` : 'Rak masih terisi', kosong && siang ? 'perlu' : '')}${siang && !buka ? besar('w', 'sore', IK.bulan, 'Lanjut ke sore', 'Hari ini cukup') : s.fase === 'pagi' ? '' : besar('w', 'kampung', IK.jalan, 'Keliling kampung', 'Ladang, situ, dan warga')}</div><div class="bariskecil">${T('w', 'Hias warung', 'hias')}${T('buka', 'Koran', 'koran')}${T('buka', 'Jurnal', 'jurnal')}${T('buka', 'Catatan', 'catatan')}</div>`;
    } else if (mode === 'pesan') {
      const siap = !kurang().length, l = Object.keys(D.BARANG).filter(k => D.lepasKunci(W.n).includes(k) || W.stok[k] > 0);
      h = `<div class="rak">${l.map(k => { const n = (W.stok[k] || 0) - (tas[k] || 0), mau = kurang().some(x => x[0] === k); return `<button data-a="w" data-p="ambil:${k}" class="${mau && c.cfg().petunjuk !== false ? 'mau' : ''} ${n < 1 ? 'kosong' : ''}" aria-label="${D.BARANG[k].n}, ${rp(D.BARANG[k].jual)}, sisa ${n}">${barang(k)}<b>${D.BARANG[k].n}</b><small>${rp(D.BARANG[k].jual)}</small><i>${n}</i></button>`; }).join('')}</div><div class="kakim">${siap ? `<button class="tb utama lebar2" data-a="w" data-p="serah">${Object.keys(tas).length ? 'Serahkan belanjaan' : 'Maaf, barangnya habis'}</button>` : `<p>${habis().length && !Object.keys(tas).length && !kurang().length ? '' : 'Ketuk barang yang diminta pembeli.'}</p>`}</div>`;
    } else if (mode === 'cerita') h = `<div class="pilihan3">${cerita.o.map((o, i) => `<button class="tb pj" data-a="w" data-p="dengar:${i}">${o[0]}</button>`).join('')}</div>`;
    else if (mode === 'jawab') h = `<div class="kakim tengah"><button class="tb utama lebar2" data-a="w" data-p="lanjut">Lanjut melayani</button></div>`;
    else if (mode === 'bon') h = `<p class="total">Belanja <b>${rp(D.total(tas))}</b></p><div class="pilihan3"><button class="tb utama pj" data-a="w" data-p="bayar:bon">Catat di buku bon<small>Dibayar beberapa hari lagi</small></button><button class="tb pj" data-a="w" data-p="bayar:ikhlas">Ikhlaskan saja<small>Kepercayaan naik, uang tidak kembali</small></button></div>`;
    else if (mode === 'bayar') {
      const t = D.total(tas), kb = p.uang - t, sudah = telapak.reduce((a, b) => a + b, 0);
      h = `<div class="kasir"><div><span>Belanja</span><b>${rp(t)}</b></div><div><span>Dibayar</span>${uang(p.uang)}</div><div class="kb"><span>Kembalian</span><b>${rp(kb)}</b></div></div>${kb ? `<div class="telapak" aria-live="polite">${telapak.length ? telapak.map((u, i) => `<button data-a="w" data-p="ambiluang:${i}" aria-label="Kembalikan ${rp(u)} ke laci">${uang(u)}</button>`).join('') : '<p>Ketuk uang di laci sampai jumlahnya pas.</p>'}<strong class="${sudah === kb ? 'pas' : sudah > kb ? 'lebih' : ''}">${rp(sudah)}${sudah === kb ? ' pas' : sudah > kb ? ' kelebihan' : ''}</strong></div><div class="laci">${D.UANG.map(u => `<button data-a="w" data-p="uang:${u}" aria-label="Tambah ${rp(u)}">${uang(u)}</button>`).join('')}</div>` : '<p class="kata">Uangnya pas, tidak perlu kembalian.</p>'}<div class="kakim dua2">${kb && sudah !== kb ? '<button class="tb" data-a="w" data-p="hitung">Hitungkan untukku</button>' : ''}<button class="tb utama" data-a="w" data-p="bayar:lunas" ${sudah === kb ? '' : 'disabled'}>${kb ? 'Berikan kembalian' : 'Terima uang'}</button></div>`;
    } else if (mode === 'trims') h = `<div class="kakim tengah"><p class="masuk1">${kata2}</p></div>`;
    else if (mode === 'laporan') { const lb = W.masuk - W.modal, nx = D.TINGKAT[D.tingkat(W.n)]; h = `<div class="lapor"><div><span>Uang masuk</span><b>${rp(W.masuk)}</b></div><div><span>Harga belinya</span><b>${rp(W.modal)}</b></div><div class="lb"><span>Sisa untuk warung</span><b>${rp(lb)}</b></div></div><p class="tk1">Tingkat ${D.tingkat(W.n)}. ${nx ? `${nx - W.n} pembeli lagi menuju tingkat ${D.tingkat(W.n) + 1}.` : 'Tingkat tertinggi.'}${W.bon.length ? ` Buku bon: ${W.bon.length} catatan, ${rp(W.bon.reduce((a, b) => a + b.t, 0))}.` : ''}</p><div class="kakim tengah"><button class="tb utama lebar2" data-a="w" data-p="rumah">Selesai</button></div>`; }
    else if (mode === 'belanja') {
      const br = D.lepasKunci(W.n), sr = E.saranStok(s), th = sr.reduce((a, [k, n]) => a + n * D.BARANG[k].beli, 0), ld = (s.tas.kangkung || 0) + (s.tas.singkong || 0), nx = Object.keys(D.BARANG).filter(k => D.BARANG[k].lv === D.tingkat(W.n) + 1);
      h = `<div class="kop2"><h2>Belanja</h2><b>${rp(s.tab)}</b>${T('w', 'Selesai', 'rumah')}</div>${kata ? `<p class="kata" role="status">${kata}</p>` : ''}${sr.length ? `<button class="tb utama penuh" data-a="w" data-p="isi">Isi rak otomatis, sekitar ${rp(th)}</button>` : '<p class="kata">Rak sudah cukup untuk hari ini.</p>'}${ld ? `<button class="tb penuh" data-a="w" data-p="titipladang">Taruh ${ld} hasil ladang di rak</button>` : ''}<div class="gros">${br.map(k => `<div>${barang(k)}<div><b>${D.BARANG[k].n}</b><small>Sisa ${W.stok[k] || 0}. Beli ${rp(D.BARANG[k].beli)}, jual ${rp(D.BARANG[k].jual)}</small></div><button class="tb" data-a="w" data-p="beli:${k}" aria-label="Beli 5 ${D.BARANG[k].n}, ${rp(D.BARANG[k].beli * 5)}">+5</button></div>`).join('')}</div>${nx.length ? `<p class="kecil">Tingkat berikutnya membuka: ${nx.map(k => D.BARANG[k].n.toLowerCase()).join(', ')}.</p>` : ''}`;
    } else if (mode === 'hias') h = `<div class="kop2"><h2>Hias warung</h2><b>${rp(s.tab)}</b>${T('w', 'Selesai', 'rumah')}</div>${kata ? `<p class="kata" role="status">${kata}</p>` : ''}<div class="gros">${Object.entries(D.HIAS).map(([k, x]) => `<div><div><b>${x.n}</b><small>${x.k}</small></div>${W[k] ? '<span class="ya">Terpasang</span>' : x.lv > D.tingkat(W.n) ? `<span class="kecil">Tingkat ${x.lv}</span>` : T('w', rp(x.h), 'hias:' + k)}</div>`).join('')}</div>`;
    const y = e.scrollTop, f = document.activeElement?.dataset?.p, sama = e.dataset.m === mode; e.innerHTML = h; e.dataset.m = mode; e.scrollTop = sama ? y : 0; e.className = 'meja m-' + mode;
    if (sama && f) [...e.querySelectorAll('button:not(:disabled)')].find(b => b.dataset.p === f)?.focus({ preventScroll: true });
  }
  let kata2 = '';
  function kepala() {
    const s = c.game(), n = D.jumlahPembeli(w()), layan = !['rumah', 'belanja', 'hias', 'laporan'].includes(mode);
    $('wh').innerHTML = `<div class="uangku"><small>Uang</small><b>${rp(s.tab)}</b></div><div class="hari1">${layan ? `<small>Pembeli</small><b>${Math.min(n, ke() + (mode === 'trims' ? 0 : 1))} dari ${n}</b>` : `<small>${E.tahun(s)}, ${s.fase}</small><b>Hari ${s.hari}</b>`}</div><strong class="papannama">${w().spanduk ? 'WARUNG BU TINI' : 'Warung Bu Tini'}</strong><div class="baris">${layan ? T('w', 'Berhenti', 'rumah') : T('w', 'Atur', 'atur')}${T('jeda', 'Jeda', '', 'jeda')}</div>`;
  }
  let lama = '';
  function gambar(masuk) {
    const s = c.game(), k = [s.fase, E.hujan(s), Object.keys(D.HIAS).map(x => w()[x] || 0)].join(); if (k !== lama) { lama = k; $('latar').innerHTML = warungGbr(w(), s.fase, E.hujan(s), '', false); $('pentas').parentNode.classList.toggle('merah', !!w().spanduk); $('maskot').innerHTML = tokoh(s.tokoh); }
    kepala(); tamu(masuk); balon(); meja(); $('pentas').parentNode.classList.toggle('penuhmeja', mode === 'belanja' || mode === 'hias');
    const t = $('tasb'), ada = Object.entries(tas); t.hidden = !(mode === 'pesan' || mode === 'bayar' || mode === 'bon'); t.innerHTML = `${kresek}<span>${ada.flatMap(([b, n]) => Array(n).fill(b)).slice(0, 6).map(barang).join('')}</span>`;
  }
  function terbang(dari) { if (matchMedia('(prefers-reduced-motion:reduce)').matches || !dari) return; const a = dari.getBoundingClientRect(), b = $('tasb').getBoundingClientRect(), n = dari.cloneNode(true); n.classList.add('terbang'); Object.assign(n.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' }); app.append(n); n.animate([{ transform: 'none' }, { transform: `translate(${(b.left + b.width / 2 - a.left - a.width / 2) * .5}px,${(b.top - a.top) * .5 - 90}px) scale(1.15) rotate(14deg)`, offset: .5 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height * .45 - a.top - a.height / 2}px) scale(.5) rotate(30deg)` }], { duration: 380, easing: 'ease-in-out' }).onfinish = () => { n.remove(); $('tasb')?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12,.92)' }, { transform: 'scale(1)' }], 180); }; }
  const goyang = e => e?.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }], 220);
  function selesai(cara) {
    const o = D.PEMBELI[p.siapa], t = D.total(tas), tk = D.tingkat(w().n), kosong = !Object.keys(tas).length;
    if (!c.aksi('layani', tas, cara)) { kata = c.pesan(); mode = 'pesan'; return gambar(); }
    naik = D.tingkat(w().n) > tk ? D.tingkat(w().n) : naik; mode = 'trims'; wajah = kosong ? 'biasa' : 'senang'; kata = kosong ? 'Tidak apa-apa, besok saya mampir lagi.' : cara === 'lunas' ? o.trims : cara === 'bon' ? 'Terima kasih, Ketua. Pasti saya lunasi.' : 'Ya ampun… Terima kasih banyak. Saya tidak akan lupa.'; kata2 = kosong ? 'Catat untuk belanja nanti' : cara === 'lunas' ? `+${rp(t)}` : cara === 'bon' ? `Bon ${rp(t)} dicatat` : 'Kebaikanmu diingat warga';
    bunyi(kosong ? 'buka' : 'laci'); bacakan(kata); gambar(); $('maskot').animate([{ transform: 'none' }, { transform: 'translateY(-26px) rotate(-6deg)' }, { transform: 'none' }], { duration: 420, iterations: 2 }); tunggu = true; setTimeout(() => { tunggu = false; if (hidup && mode === 'trims') datang(); }, 1700);
  }
  function tekan(q, b) {
    const [a, x] = q.split(':'), s = c.game(); if (a !== 'ambil') bunyi('buka');
    if (a === 'layani') { naik = 0; datang(); }
    else if (a === 'ambil') {
      const butuh = p.isi[x], n = w().stok[x] || 0, t = tas[x] || 0;
      if (!butuh) { bunyi('tolak'); goyang(b); kata = `Bukan ${D.BARANG[x].n.toLowerCase()}. Saya minta ini, ya`; wajah = 'biasa'; tamu(); balon(); return; }
      if (t >= butuh) { goyang(b); kata = `${D.BARANG[x].n} sudah cukup.`; balon(); return; } if (t >= n) { goyang(b); kata = `${D.BARANG[x].n} habis, ya? Tidak apa-apa.`; balon(); return; }
      terbang(b.querySelector('svg')); tas[x] = t + 1; kata = ''; bunyi('tanam'); gambar(); if (!kurang().length) $('meja').querySelector('[data-p=serah]')?.scrollIntoView({ block: 'nearest' });
    }
    else if (a === 'kresek') { if (mode !== 'pesan') return; const k = Object.keys(tas).at(-1); if (k) { if (!--tas[k]) delete tas[k]; gambar(); } }
    else if (a === 'serah') { if (!Object.keys(tas).length) return selesai(p.bon ? 'bon' : 'lunas'); if (p.bon) { mode = 'bon'; wajah = 'ragu'; kata = 'Uang saya baru ada lusa. Boleh dicatat dulu?'; } else { mode = 'bayar'; const t = D.total(tas); if (p.uang < t) p.uang = t; kata = `Ini uangnya, ${rp(p.uang)}.`; bacakan(kata); } telapak = []; gambar(); }
    else if (a === 'uang') { telapak.push(+x); telapak.sort((m, n) => n - m); bunyi('koin'); gambar(); }
    else if (a === 'ambiluang') { telapak.splice(+x, 1); gambar(); }
    else if (a === 'hitung') { telapak = D.pecah(p.uang - D.total(tas)); bunyi('koin'); gambar(); }
    else if (a === 'bayar') selesai(x);
    else if (a === 'dengar') { c.aksi('dengar', +x); kata = c.pesan(); wajah = 'senang'; mode = 'jawab'; bacakan(kata); gambar(); }
    else if (a === 'lanjut') datang();
    else if (a === 'rumah') { mode = 'rumah'; p = null; tas = {}; kata = ''; gambar(); }
    else if (a === 'belanja' || a === 'hias' && !x) { mode = a; kata = ''; gambar(); }
    else if (a === 'beli') { c.aksi('belanja', x, 5); kata = c.pesan(); bunyi('koin'); gambar(); }
    else if (a === 'isi') { c.aksi('isiRak'); kata = c.pesan(); bunyi('laci'); gambar(); }
    else if (a === 'titipladang') { c.aksi('titipLadang'); kata = c.pesan(); gambar(); }
    else if (a === 'hias') { c.aksi('hias', x); kata = c.pesan(); gambar(); }
    else if (a === 'kampung') c.kampung(); else if (a === 'pagi') c.buka('pagi'); else if (a === 'sore') { c.sore(); gambar(); } else if (a === 'atur') c.buka('atur');
  }
  gambar(true);
  return { tekan, gambar, get layani() { return !['rumah', 'belanja', 'hias', 'laporan'].includes(mode); }, tutup() { hidup = false; ro.disconnect(); try { speechSynthesis.cancel(); } catch { } } };
}
