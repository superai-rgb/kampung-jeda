// Aturan warung: barang, pembeli, pesanan. Pesanan mengikuti hari, tidak diundi, dan tidak ada batas waktu.
export const BARANG = {
  telur: { n: 'Telur', s: 'butir', jual: 100, beli: 70, lv: 1 }, mi: { n: 'Mi instan', s: 'bungkus', jual: 150, beli: 110, lv: 1 }, kopi: { n: 'Kopi', s: 'saset', jual: 100, beli: 70, lv: 1 }, gula: { n: 'Gula', s: 'kantong', jual: 500, beli: 400, lv: 1 },
  sabun: { n: 'Sabun', s: 'batang', jual: 200, beli: 150, lv: 1 }, beras: { n: 'Beras', s: 'karung kecil', jual: 450, beli: 350, lv: 1 }, kerupuk: { n: 'Kerupuk', s: 'keping', jual: 50, beli: 30, lv: 1 }, teh: { n: 'Teh', s: 'kotak', jual: 150, beli: 100, lv: 1 },
  minyak: { n: 'Minyak', s: 'botol', jual: 600, beli: 480, lv: 2 }, kecap: { n: 'Kecap', s: 'botol', jual: 400, beli: 300, lv: 2 }, es: { n: 'Es lilin', s: 'batang', jual: 50, beli: 30, lv: 3 }, susu: { n: 'Susu kaleng', s: 'kaleng', jual: 550, beli: 430, lv: 3 },
  sapu: { n: 'Sapu', s: 'buah', jual: 700, beli: 520, lv: 4 }, bohlam: { n: 'Bohlam', s: 'buah', jual: 650, beli: 500, lv: 4 }, roti: { n: 'Roti', s: 'bungkus', jual: 200, beli: 140, lv: 5 }, jamu: { n: 'Jamu', s: 'botol', jual: 250, beli: 170, lv: 5 },
  kangkung: { n: 'Kangkung', s: 'ikat', jual: 700, lv: 1, ladang: 1 }, singkong: { n: 'Singkong', s: 'ikat', jual: 1700, lv: 1, ladang: 1 },
};
export const TINGKAT = [0, 12, 30, 54, 84], MAKS = 20, UANG = [50, 100, 500, 1000, 5000];
export const tingkat = n => TINGKAT.filter(x => n >= x).length;
export const HIAS = {
  spanduk: { n: 'Papan nama baru', h: 6000, lv: 1, k: 'Cat baru, huruf besar. Budaya +2', fx: { bud: 2 } }, bangku: { n: 'Bangku panjang', h: 10000, lv: 2, k: 'Tempat tetangga duduk. Sosial +3', fx: { sos: 3 } },
  radio: { n: 'Radio', h: 14000, lv: 2, k: 'Lagu lama sepanjang hari. Budaya +3', fx: { bud: 3 } }, termos: { n: 'Termos es', h: 18000, lv: 3, k: 'Minum dingin saat terik. Ekonomi +3', fx: { eko: 3 } }, lampion: { n: 'Lampu hias', h: 22000, lv: 4, k: 'Gang jadi terang. Sosial +3', fx: { sos: 3 } },
};
// rupa: kulit, rambut/tutup kepala, baju, motif
export const PEMBELI = {
  ujang: { n: 'Dek Ujang', kulit: '#c98552', tutup: 'topisd', baju: '#ffffff', motif: 'sd', anak: 1, sapa: 'Disuruh Ibu beli', trims: 'Makasih! Aku lari pulang dulu!' },
  burt: { n: 'Bu RT Suryani', kulit: '#d99a66', tutup: 'hijab', warna: '#d81e5b', baju: '#a3123f', motif: 'polos', sapa: 'Ketua, tolong', trims: 'Pas semua. Teliti sekali kamu.' },
  joko: { n: 'Pak Joko', kulit: '#9a5a33', tutup: 'kribo', baju: '#ff8a1f', motif: 'polos', kumis: 1, sapa: 'Habis ngelas, lapar. Minta', trims: 'Mantap. Nanti sepedamu saya perbaiki.' },
  nenek: { n: 'Mbah Karto', kulit: '#cf9264', tutup: 'sanggul', warna: '#e9e6f2', baju: '#7b3fb5', motif: 'batik', kaca: 1, tua: 1, sapa: 'Nak, Mbah mau', trims: 'Pelan-pelan saja, Nak. Terima kasih.' },
  asep: { n: 'Bang Asep', kulit: '#a8653a', tutup: 'topi', warna: '#1257c9', baju: '#ffcf1a', motif: 'garis', sapa: 'Bos! Kasih', trims: 'Sip! Pangkalan aman terkendali.' },
  sari: { n: 'Mbak Sari', kulit: '#d99a66', tutup: 'panjang', warna: '#2a1410', baju: '#17a34a', motif: 'bunga', sapa: 'Untuk masak sore, minta', trims: 'Segar-segar. Mampir ke kebun, ya!' },
  haji: { n: 'Pak Haji Rosyid', kulit: '#c98552', tutup: 'pecip', baju: '#13a3a8', motif: 'polos', jenggot: 1, tua: 1, sapa: 'Assalamualaikum. Saya perlu', trims: 'Barakallah. Semoga lancar warungnya.' },
  wati: { n: 'Dek Wati', kulit: '#d99a66', tutup: 'kuncir', warna: '#1b1036', baju: '#ff5fa2', motif: 'bunga', anak: 1, sapa: 'Kak, aku mau beli', trims: 'Yeay! Dadah, Kak!' },
  raka: { n: 'Raka', kulit: '#b9774a', tutup: 'ikat', warna: '#17a34a', baju: '#0f7a55', motif: 'garis', sapa: 'Buat anak-anak kali, minta', trims: 'Plastiknya saya pakai lagi besok.' },
  vina: { n: 'Mbak Vina', kulit: '#e2ab7c', tutup: 'panjang', warna: '#5a1f3d', baju: '#7b3fb5', motif: 'kerah', kaca: 1, sapa: 'Permisi, ada', trims: 'Lebih ramah daripada toko di kota.' },
  darmo: { n: 'Pak Darmo', kulit: '#a8653a', tutup: 'botak', baju: '#e5262b', motif: 'kotak', kumis: 1, sapa: 'Eh, Ketua. Minta', trims: 'Terima kasih, ya. Sungguh.' },
  lurah: { n: 'Pak Lurah Mahmud', kulit: '#c98552', tutup: 'peci', baju: '#b9a06a', motif: 'dinas', kumis: 1, sapa: 'Untuk rapat kelurahan, siapkan', trims: 'Kuitansinya tidak usah. Eh, boleh, deh.' },
};
export const TINI = { n: 'Bu Tini', kulit: '#c98552', tutup: 'sanggul', warna: '#2a1410', baju: '#ff8a1f', motif: 'batik' };
export const CERITA = [
  { p: 'ujang', t: 'Uangku kurang lima puluh, Kak. Jatuh di jalan. Kerupuknya satu aja nggak apa-apa…', o: [['Kasih saja, hati-hati di jalan', { tab: -50, sos: 1 }, 'Makasih, Kak! Besok aku bantu nyapu!'], ['Cari bareng di depan warung', { sos: 1, ten: 1 }, 'Ketemu! Di bawah sandal Pak Joko!']] },
  { p: 'darmo', t: 'Boleh pinjam dari laci, Ketua? Ada yang janji uangnya jadi dua kali lipat minggu depan. Istri saya belum tahu.', o: [['Ajak duduk dan minum teh dulu', { trust: 2, sos: 1 }, 'Dia bercerita lama. Pulangnya lebih ringan, dan tanpa pinjaman.'], ['Tolak baik-baik', { trust: 1 }, 'Kalau disembunyikan dari rumah, mungkin memang jangan, ya. Terima kasih sudah jujur.'], ['Temani menemui Bu RT', { rel: { burt: 3 }, sos: 2 }, 'Bu RT menuang teh dan tidak bertanya macam-macam.']] },
  { p: 'nenek', t: 'Mbah lupa mau beli apa. Pokoknya hitam, manis, buat tahu goreng…', o: [['Kecap!', { bud: 1, sos: 1 }, 'Nah! Kamu ini pintar seperti kakekmu.'], ['Kopi?', { sos: 1 }, 'Itu pahit, Nak. Tapi boleh juga buat Bapak.']] },
  { p: 'raka', t: 'Kali penuh plastik. Bagaimana kalau pembeli yang bawa tas sendiri kita ucapkan terima kasih khusus?', o: [['Setuju, pasang tulisannya', { ling: 2, rel: { raka: 3 } }, 'Besoknya, tiga orang datang membawa keranjang rotan.'], ['Coba seminggu dulu', { ling: 1 }, 'Adil. Kita lihat bersama hasilnya.']] },
  { p: 'joko', t: 'Anak saya diterima sekolah! Saya mau teriak, tapi malu.', o: [['Teriak bareng!', { sos: 2, ten: 2 }, 'Satu gang menoleh, lalu ikut bertepuk tangan.'], ['Traktir es teh', { tab: -200, sos: 2 }, 'Es teh paling manis tahun ini.']] },
];
export const lepasKunci = n => Object.keys(BARANG).filter(k => !BARANG[k].ladang && BARANG[k].lv <= tingkat(n));
export const jumlahPembeli = w => 5 + Math.min(3, tingkat(w.n) - 1);
/** Pembeli ke-i pada hari h. */
export function pesanan(w, h, i) {
  const o = Object.keys(PEMBELI), siapa = o[((h - 1) * 5 + i * 5) % o.length], b = lepasKunci(w.n), x = h * 7 + i * 11, banyak = h === 1 ? [1, 1, 2, 2, 2][i] || 2 : 1 + x % 3, isi = {};
  for (let j = 0; Object.keys(isi).length < banyak; j++) isi[b[(x * 3 + j * 5 + (j / b.length | 0)) % b.length]] = (x + j) % 4 === 0 ? 2 : 1;
  const l = ['singkong', 'kangkung'].find(k => w.stok[k] > 0); if (l && i % 3 === 1) isi[l] = 1;
  const t = total(isi);
  return { siapa, isi, bon: h > 1 && (h + i) % 9 === 4, uang: [100, 200, 500, 1000, 2000, 5000, 10000].find(u => u >= t && (u > t || i % 2)) || t };
}
export const total = isi => Object.entries(isi).reduce((a, [k, n]) => a + BARANG[k].jual * n, 0);
/** Uraian kembalian dengan lembar sesedikit mungkin. */
export function pecah(n) { const r = []; for (const u of [...UANG].reverse()) while (n >= u) { r.push(u); n -= u; } return r; }
export const warungBaru = () => ({ stok: Object.fromEntries(Object.keys(BARANG).filter(k => BARANG[k].lv === 1 && !BARANG[k].ladang).map(k => [k, 5])), n: 0, tutup: 0, tgl: 0, i: 0, masuk: 0, modal: 0, beli: {}, bon: [], cerita: 0 });
