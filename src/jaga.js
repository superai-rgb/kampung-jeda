// Regulasi diri: batas sesi dan hitungan hari. Memakai waktu setempat dan bisa diuji (waktu diberikan dari luar).
export const tgl = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const selisih = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
export const jagaBaru = () => ({ batas: 30, terpakai: 0, tgl: '', kunciSampai: 0, beruntun: 0, total: 0, terakhir: '', berat: 0 });
/** Tambah waktu main. Mengembalikan true bila batas baru saja tercapai. */
export function detak(j, ms, kini = new Date()) {
  if (j.tgl !== tgl(kini)) { j.tgl = tgl(kini); j.terpakai = 0; }
  j.terpakai += Math.min(ms, 5000); // laptop tidur tidak dihitung bermain
  if (j.terpakai >= j.batas * 60000 && !terkunci(j, kini)) { j.kunciSampai = +kini + 8 * 36e5; j.terpakai = 0; return true; }
  return false;
}
export const terkunci = (j, kini = new Date()) => +kini < j.kunciSampai;
export const perluSapa = (j, kini = new Date()) => j.terakhir !== tgl(kini);
/** 'jaga' | 'berat'. Hari berat memulai hitungan beruntun lagi, tetapi total hari tidak pernah dihapus. */
export function sapa(j, jawab, kini = new Date()) {
  if (!perluSapa(j, kini)) return j;
  if (jawab === 'jaga') { j.beruntun = j.terakhir && selisih(j.terakhir, tgl(kini)) === 1 ? j.beruntun + 1 : 1; j.total++; } else { j.beruntun = 0; j.berat++; }
  j.terakhir = tgl(kini); return j;
}
export const setBatas = (j, n) => { j.batas = Math.max(15, Math.min(60, Math.round(n) || 30)); };
/** Gerbang titip modal: semua syarat harus terpenuhi. */
export const syaratTitip = (cfg, j, s) => [
  ['Mode Aman dimatikan dengan sengaja', cfg.aman === false], ['30 hari menjaga jeda berturut-turut', j.beruntun >= 30],
  ['Kelima bacaan Koran Kampung selesai', s.baca.length >= 5], ['Kuis kesiapan, minimal 8 dari 10', (cfg.kuis || 0) >= 8], ['Sudah dibicarakan dengan orang tepercaya', !!cfg.restu]];
