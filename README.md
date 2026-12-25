# Kampung Jeda

Permainan kampung bertempo pelan. Membantu mengelola dorongan; bukan pengganti pengobatan. **Naskah belum ditinjau psikolog: jangan rilis untuk umum sebelum itu.**

## Menjalankan
    npm run dev        # lalu buka http://localhost:5173
    npm ci && npm test # uji mesin permainan, enkripsi, kata terlarang, dan keamanan database

Tidak ada proses build. Seluruh permainan adalah berkas statis.

## Memasang
Vercel: impor repo, tanpa pengaturan tambahan (`vercel.json` sudah berisi CSP). Hosting statis lain juga bisa.
Setiap rilis, naikkan `V` di `sw.js` supaya pemain mendapat versi baru.

## Isi
- `src/content.js`: semua naskah, tokoh, dan angka. Psikolog cukup membaca berkas ini.
- `src/engine.js`: aturan permainan, fungsi murni tanpa angka acak.
- `src/jaga.js`: batas sesi, hitungan hari, gerbang titip modal.
- `src/kripto.js`: enkripsi jurnal di perangkat.
- `src/dagang.js`: barang, pembeli, pesanan, cerita warung.
- `src/lukis.js`: gambar barang, uang, orang, dan warung. `src/warung.js`: layar warung.
- `src/peta.js`: denah dunia, rintangan, dan rute jalan.
- `src/model3d.js`, `src/panggung3d.js`: model dan pelukis 3D (Three.js r170, lokal di `lib/`). Tanpa WebGL, `dunia.js` memakai gambar 2D.
- `src/dunia.js`: gerak dan kanvas 2D cadangan (gerak, warga, cuaca, malam). `src/suara.js`: bunyi.
- `src/scene.js`, `src/ui.js`: gambar tokoh, panel, tombol, dan percakapan.

## Kendali
Tombol arah atau ketuk tujuan untuk berjalan; A bicara/ambil/panen; B memakai alat. Keyboard: panah atau WASD, Z, X, 1-3, M.
- `supabase/migrations`: tahap daring, belum tersambung ke layar.

## Versi peninjau
Ubah `<meta name="kj-mode" content="rilis">` menjadi `tinjau`. Muncul alat lompat musim dan titip modal. Jangan dipasang untuk pemain.
