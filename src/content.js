// Semua naskah & angka permainan. Tidak ada peluang acak: setiap akibat tertulis di sini.
// fx: kas, tab(ungan), trust, ten(aga), eko, ling, sos, bud, tampung, iuran, rel:{tokoh}

export const TOKOH = [
  { id: 'jaka', nama: 'Jaka Rantau', jenis: 'Perantau yang pulang', kata: 'Koper boleh kecil, niatnya jangan.', sifat: 'Kepercayaan awal +8', awal: { trust: 8 } },
  { id: 'lele', nama: 'Bang Lele', jenis: 'Lele bersarung', kata: 'Air keruh? Itu ruang tamu saya.', sifat: 'Daya tampung kali +5', awal: { tampung: 5 } },
  { id: 'cobek', nama: 'Mak Cobek', jenis: 'Cobek galak berhati lembut', kata: 'Diulek dulu masalahnya, baru dicicip.', sifat: 'Kegiatan santai memulihkan 4 tenaga lebih banyak', santai: 4 },
  { id: 'becak', nama: 'Mas Becak', jenis: 'Becak yang suka mengobrol', kata: 'Pelan-pelan juga sampai.', sifat: 'Setiap kunjungan lebih akrab (+2)', akrab: 2 },
  { id: 'jago', nama: 'Jago Subuh', jenis: 'Ayam jago berpeci', kata: 'Bangun pagi itu sudah separuh jalan.', sifat: 'Tenaga warga pulih 3 lebih banyak tiap malam', pulih: 3 },
  { id: 'kapten', nama: 'Kapten Srikandi', jenis: 'Kapten bola antarkampung', kata: 'Satu tim, satu termos es teh.', sifat: 'Kerja bakti 15% lebih ringan', ringan: .15 },
  { id: 'robot', nama: 'Robo Kerupuk', jenis: 'Robot dari kaleng kerupuk', kata: 'KRIUK. Sistem gotong royong aktif.', sifat: 'Proyek kontraktor 10% lebih murah', murah: .1 },
  { id: 'layang', nama: 'Neng Layang', jenis: 'Layang-layang yang takut ketinggian', kata: 'Dari atas, semua gang kelihatan nyambung.', sifat: 'Budaya awal +8', awal: { bud: 8 } },
  { id: 'singkong', nama: 'Ki Singkong', jenis: 'Singkong petapa', kata: 'Yang di bawah tanah juga sedang bekerja.', sifat: 'Hasil ladang +10%', panen: .1 },
  { id: 'radio', nama: 'Oma Radio', jenis: 'Radio transistor cerewet', kata: 'Sekian berita, jangan lupa makan.', sifat: 'Lobi di musyawarah lebih didengar (+5)', lobi: 5 },
  { id: 'payung', nama: 'Teh Payung', jenis: 'Payung kertas penari', kata: 'Hujan itu cuma musik yang jatuh.', sifat: 'Kerugian saat kali meluap berkurang separuh', teduh: .5 },
  { id: 'tumpeng', nama: 'Den Tumpeng', jenis: 'Tumpeng keliling', kata: 'Yang di puncak pun harus dibagi.', sifat: 'Kas awal +20.000', awal: { kas: 20000 } },
];

export const WARGA = {
  burt: { nama: 'Bu RT Suryani', faksi: 'Tradisional', suara: 28, warna: '#9c3d54', obrol: ['Saya hafal silsilah tiga gang ini. Kamu dulu yang suka mengejar kambing Pak Haji, kan?', 'Musyawarah itu bukan soal cepat. Yang diam di pojok juga harus ditanya.', 'Kalau warga sudah merasa memiliki, pagar pun ada yang mengecat tanpa disuruh.', 'Dulu ayahmu juga duduk di kursi itu. Kopinya sama pahitnya.'] },
  tini: { nama: 'Bu Tini', faksi: 'Pedagang kecil', suara: 20, warna: '#d9772b', obrol: ['Duduk dulu. Kopi tubruk, gulanya sedikit, betul?', 'Di warung ini orang utang gula, bayarnya kadang pakai cerita.', 'Anak saya minta radio. Saya bilang, dengar dulu suara tetangga.', 'Kalau warung tutup, orang mau bertanya kabar ke mana?'] },
  asep: { nama: 'Bang Asep', faksi: 'Pekerja informal', suara: 20, warna: '#2f6f8f', obrol: ['Jalan tikus ke terminal? Belok di pohon nangka. Jangan bilang siapa-siapa.', 'Tadi dapat dua penumpang. Cukup buat beras, alhamdulillah.', 'Kadang saya ngomong duluan baru mikir. Maafin, ya.', 'Pangkalan kami siap bantu kalau ada warga sakit malam-malam.'] },
  raka: { nama: 'Raka', faksi: 'Anak kali', suara: 14, warna: '#3d7d4c', obrol: ['Saya hitung, ada empat jenis ikan di tikungan itu. Tahun lalu enam.', 'Kali itu bukan got panjang. Dia punya ingatan.', 'Maaf kalau saya galak. Saya cuma takut terlambat.', 'Kalau pohon di bantaran selamat, setengah kerjaan kita selesai.'] },
  vina: { nama: 'Mbak Vina', faksi: 'Pembangunan', suara: 10, warna: '#7a4fa3', obrol: ['Saya bukan musuh. Saya cuma terbiasa menghitung pakai meteran.', 'Kota akan sampai ke sini. Pertanyaannya, siapa yang membuka pintu.', 'Jujur, saya iri. Di komplek saya tidak ada yang saling kenal.', 'Gambar rencana saya selalu lupa menggambar orang.'] },
  lurah: { nama: 'Pak Lurah Mahmud', faksi: 'Kelurahan', suara: 8, warna: '#6b6b2f', obrol: ['Semua bisa diatur. Asal suratnya rangkap tiga.', 'Saya sudah lihat enam ketua RW. Yang awet itu yang pandai mendengar.', 'Papan nama proyek itu penting. Lebih penting lagi proyeknya, katanya.', 'Kalau kuitansinya rapi, tidur saya nyenyak.'] },
};

export const TANAMAN = {
  kangkung: { nama: 'Kangkung', bibit: 200, hari: 2, hasil: 600 },
  singkong: { nama: 'Singkong', bibit: 500, hari: 4, hasil: 1500 },
  padi: { nama: 'Padi', bibit: 900, hari: 6, hasil: 2700 },
};
// Bawaan lain yang bisa ditemukan di kampung. Jumlahnya tetap setiap hari, tidak diundi.
export const BAWAAN = { ikan: { nama: 'Ikan mujair', hasil: 900 }, rebung: { nama: 'Rebung', hasil: 500 } };
export const SUKA = { burt: 'padi', tini: 'singkong', asep: 'ikan', raka: 'kangkung', vina: 'rebung', lurah: 'padi' };
export const TERIMA = { burt: 'Wah. Ini saya masak untuk rapat nanti.', tini: 'Aduh, repot-repot. Kopinya saya gratiskan, ya.', asep: 'Rezeki! Istri saya pasti senang.', raka: 'Hasil tanah sendiri. Mantap.', vina: 'Untuk saya? Di kota tidak ada yang begini.', lurah: 'Diterima, tanpa kuitansi.' };
export const KAKEK = ['Bambu juga lama diam sebelum tinggi. Tidak apa-apa pelan.', 'Kalau pikiranmu ramai, duduklah dekat air. Air tidak bertanya.', 'Yang kamu tunda hari ini belum tentu hilang. Yang kamu paksa sering patah.', 'Pulang itu bukan cuma soal alamat.'];

export const PROYEK = {
  pos: { nama: 'Pos ronda baru', ket: 'Tempat jaga malam sekaligus tempat orang saling menyapa.', kon: 45000, konHari: 1, got: 15000, ten: 30, gotHari: 3, fx: { sos: 9, trust: 3 } },
  sumur: { nama: 'Sumur resapan', ket: 'Air hujan dimasukkan ke tanah, bukan ke rumah tetangga.', kon: 60000, konHari: 2, got: 20000, ten: 35, gotHari: 3, fx: { ling: 9, tampung: 14 } },
  kebun: { nama: 'Kebun pekarangan', ket: 'Cabai, kelor, dan pepaya di setiap halaman. Hasil ladang naik 20%.', kon: 32000, konHari: 1, got: 8000, ten: 25, gotHari: 2, fx: { ling: 6, eko: 6, tampung: 6 } },
  sanggar: { nama: 'Sanggar belajar', ket: 'Tempat anak-anak menari, membaca, dan memperbaiki radio.', kon: 62000, konHari: 2, got: 22000, ten: 30, gotHari: 3, fx: { bud: 14, sos: 5 } },
  taman: { nama: 'Lapangan hijau', ket: 'Ruang terbuka untuk main bola sekaligus menyerap air.', besar: 1, kon: 72000, konHari: 2, got: 26000, ten: 38, gotHari: 4, fx: { ling: 9, sos: 7, tampung: 8 }, minat: { burt: 70, tini: 60, asep: 60, raka: 90, vina: 30, lurah: 50 } },
  pasar: { nama: 'Pasar RW', ket: 'Lapak bersama untuk pedagang kecil. Iuran musiman naik 10.000.', besar: 1, kon: 110000, konHari: 3, got: 50000, ten: 40, gotHari: 4, fx: { eko: 16, bud: 4, iuran: 10000 }, minat: { burt: 55, tini: 85, asep: 80, raka: 45, vina: 55, lurah: 60 } },
  alami: { nama: 'Pulihkan kali alami', ket: 'Bantaran ditanami, sampah diangkat, kelokan dibiarkan.', besar: 1, tolak: 'beton', kon: 125000, konHari: 3, got: 45000, ten: 50, gotHari: 5, fx: { ling: 14, bud: 3, tampung: 26, rel: { raka: 12 } }, minat: { burt: 60, tini: 55, asep: 50, raka: 100, vina: 25, lurah: 35 } },
  beton: { nama: 'Betonisasi kali', ket: 'Air cepat lewat. Kampung di hilir yang menerimanya.', besar: 1, tolak: 'alami', kon: 90000, konHari: 2, fx: { ling: -10, eko: 5, tampung: 20, rel: { raka: -20, vina: 8, lurah: 8 } }, minat: { burt: 40, tini: 50, asep: 60, raka: 0, vina: 95, lurah: 85 } },
};

export const SANTAI = {
  ngopi: { nama: 'Ngopi di warung', ket: 'Bu Tini: "Istirahat dulu. Kopinya sudah saya siapkan."', tempat: 'warung', fx: { ten: 10, trust: 1, eko: 1 } },
  tancap: { nama: 'Nonton layar tancap', ket: 'Tikar digelar, film lama diputar. Pitanya putus dua kali, semua tertawa.', tempat: 'lapangan', fx: { ten: 14, trust: 1, bud: 2 } },
  catur: { nama: 'Main catur di pos ronda', ket: 'Bang Asep memikirkan satu langkah selama dua puluh menit.', tempat: 'pos', fx: { ten: 8, sos: 2 } },
  bambu: { nama: 'Jalan di kebun bambu', ket: 'Daun bergesek. Kakek Jeda sudah duduk di sana lebih dulu.', tempat: 'bambu', fx: { ten: 9, ling: 1 } },
};

export const ILMU = {
  tani: { nama: 'Bertani pekarangan', guru: 'Mbak Sari', efek: 'Hasil ladang +15%' },
  las: { nama: 'Pertukangan', guru: 'Pak Joko', efek: 'Kerja bakti 20% lebih ringan' },
  masak: { nama: 'Memasak bersama', guru: 'Bu RT Suryani', efek: 'Kegiatan santai +4 tenaga dan +1 budaya' },
};

export const NIAT = {
  ladang: 'Merawat ladang', beri: 'Memberi hasil panen ke warga', kunjung: 'Mengunjungi satu warga', santai: 'Mengajak warga beristirahat',
  situ: 'Duduk di Situ Jeda', jurnal: 'Menulis jurnal', kas: 'Menyetor hasil ke kas kampung',
};

export const KABAR = [
  'Kerbau Pak Haji Rosyid lepas lagi. Ditemukan sedang bercermin di sawah.', 'Dua anak membuat telepon dari kaleng susu. Sambungannya lebih jelas daripada telepon kelurahan.',
  'Bau tanah basah sejak subuh. Embun masih menggantung di daun singkong.', 'Pak Joko memperbaiki sepeda tiga tetangga. Bayarannya sepiring ubi.',
  'Radio menyiarkan harga cabai. Bu Tini mengecilkan suaranya.', 'Ada layang-layang tersangkut di pohon nangka. Tidak ada yang mengaku.',
  'Kucing warung melahirkan empat anak di karung beras.', 'Seseorang menyapu gang sebelum subuh. Sampai sekarang belum ketahuan siapa.',
  'Mbak Sari membagikan bibit kelor. Setangkai cukup untuk satu halaman.', 'Bang Asep mengantar ibu hamil ke bidan, dan pulang dengan senyum lebar.',
  'Anak-anak latihan tari di teras. Kasetnya cuma satu lagu.', 'Kabut turun sampai pagar balai. Pos ronda tampak seperti perahu.',
  'Surat dari perantauan datang. Pak pos membacakannya karena kacamata Mbah hilang.', 'Capung merah ramai di atas situ. Kata Raka, itu tanda airnya sehat.',
];

export const PERMINTAAN = [
  { t: 'Pipa sumur umum bocor. Antrean ember sudah sampai pagar.', o: [['Ganti pipa dari kas', { kas: -6000, trust: 3 }, 'Air kembali deras. Antrean bubar sambil bercanda.'], ['Tambal bersama pakai karet ban', { ten: -8, trust: 3, sos: 1 }, 'Tidak cantik, tetapi tidak menetes.']] },
  { t: 'Pak Joko sakit dan anaknya belum membayar uang sekolah.', o: [['Bantu dari kas kampung', { kas: -8000, sos: 3, trust: 2 }, 'Bu RT mencatatnya di buku kas, terbuka untuk semua.'], ['Kumpulkan beras dan sayur dari tetangga', { ten: -5, sos: 3 }, 'Dapur Pak Joko mengepul lagi sebelum magrib.']] },
  { t: 'Dua tetangga bersitegang soal pohon mangga yang melewati pagar.', o: [['Dengarkan keduanya di balai', { ten: -3, sos: 3, rel: { burt: 3 } }, 'Ternyata yang dipersoalkan bukan mangganya, tetapi tidak pernah disapa.'], ['Potong saja dahannya', { ling: -2, sos: -1 }, 'Selesai cepat. Keduanya masih belum bertegur sapa.']] },
  { t: 'Sampah menumpuk di dekat jembatan bambu.', o: [['Kerja bakti satu jam', { ten: -8, ling: 3, rel: { raka: 3 } }, 'Terkumpul sebelas karung dan satu sandal kiri.'], ['Bayar gerobak angkut', { kas: -5000, ling: 2 }, 'Bersih sebelum siang.']] },
  { t: 'Anak-anak minta lampu petromaks untuk belajar malam di balai.', o: [['Belikan dari kas', { kas: -7000, bud: 3 }, 'Malam itu balai lebih terang daripada bulan.'], ['Pinjam lampu warung bergiliran', { bud: 2, rel: { tini: 2 } }, 'Bu Tini ikut duduk, pura-pura menghitung stok.']] },
  { t: 'Pangkalan ojek ingin atap supaya tidak kehujanan.', o: [['Sumbang seng bekas', { kas: -5000, rel: { asep: 5 }, eko: 2 }, 'Bang Asep menuliskan "RW Peduli" dengan ejaan yang hampir benar.'], ['Ajak mereka membangun sendiri', { ten: -6, rel: { asep: 4 }, sos: 2 }, 'Atapnya miring. Kebanggaannya lurus.']] },
  { t: 'Kelompok lenong lama ingin berlatih lagi, tetapi gongnya retak.', o: [['Perbaiki gongnya', { kas: -7000, bud: 4 }, 'Bunyinya sedikit sumbang. Justru itu yang dirindukan.'], ['Latihan pakai panci dulu', { bud: 2, sos: 2 }, 'Seisi gang datang karena mengira ada kebakaran.']] },
  { t: 'Seorang warga malu mengaku upahnya habis sebelum sampai rumah.', o: [['Temani bicara, tanpa menghakimi', { sos: 3, trust: 2 }, 'Dia pulang dengan rencana kecil: besok, istrinya yang memegang amplop.'], ['Hubungkan dengan Bu RT', { rel: { burt: 3 }, sos: 2 }, 'Bu RT tidak bertanya banyak. Dia hanya menuang teh.']] },
  { t: 'Bibit di ladang bersama dimakan belalang.', o: [['Pasang jaring dan jaga bergantian', { ten: -7, eko: 3 }, 'Anak-anak menyebutnya patroli belalang.'], ['Tanam bunga kenikir di tepinya', { kas: -2000, eko: 1, ling: 2 }, 'Belalangnya pindah. Kupu-kupunya datang.']] },
  { t: 'Mbah Karto ingin menceritakan asal-usul nama kampung sebelum lupa.', o: [['Kumpulkan anak-anak malam ini', { bud: 4 }, 'Ceritanya melompat-lompat, tetapi tak seorang pun beranjak.'], ['Minta Raka mencatatnya', { bud: 3, rel: { raka: 3 } }, 'Tiga buku tulis penuh, termasuk resep sambal.']] },
  { t: 'Selokan depan warung mampet dan mulai berbau.', o: [['Bersihkan bersama', { ten: -7, tampung: 1, ling: 2 }, 'Penyebabnya: satu boneka, dua kaleng, dan banyak rasa sungkan.'], ['Panggil tukang', { kas: -5000, tampung: 1 }, 'Lancar dalam dua jam.']] },
  { t: 'Keluarga baru mengontrak di ujung gang. Belum ada yang mengenal mereka.', o: [['Antar makanan dan kenalkan', { sos: 4 }, 'Mereka dari Tegal. Teh buatannya membuat Bu Tini gelisah.'], ['Undang ke pertemuan berikutnya', { sos: 2, trust: 1 }, 'Mereka datang paling awal dan pulang paling akhir.']] },
];

// Peristiwa besar, satu per tahun, hari ke-4 tiap musim
export const PERISTIWA = [
  { th: 1985, j: 'Air semata kaki', t: 'Kali naik sampai teras. Tidak lama, tetapi cukup untuk membasahi rapor anak-anak. Warga hilir datang bertanya: apa rencana kampungmu?', o: [
    ['Kerja bakti mengangkat sampah kali', { ten: -20, tampung: 7, trust: 5, rel: { raka: 6 } }, 'Lumpur sampai lutut, lagu sampai serak. Airnya turun, dan orang mulai mengenal namamu.'],
    ['Beli karung pasir', { kas: -22000, tampung: 5, eko: -1 }, 'Rapi berjajar. Cukup untuk musim ini.'],
    ['Minta bantuan Pak Lurah', { tampung: 5, trust: -3, rel: { lurah: 6 } }, 'Bantuan datang bersama spanduk yang lebih besar daripada bantuannya.'],
    ['Tunda dulu', { trust: -4 }, 'Warga mengangguk pelan. Mereka mencatat dalam hati.']] },
  { th: 1986, j: 'Listrik masuk kampung', t: 'Tiang listrik sampai di ujung gang. Dananya hanya cukup untuk sebagian rumah dulu. Siapa yang lebih dahulu terang?', o: [
    ['Balai, pos ronda, dan jalan gang', { kas: -15000, sos: 6, trust: 4 }, 'Malam pertama, semua orang keluar hanya untuk melihat gang mereka sendiri.'],
    ['Warung dan bengkel', { kas: -15000, eko: 7, rel: { tini: 5 } }, 'Es lilin pertama di kampung ini habis dalam satu jam.'],
    ['Iuran supaya semua rumah menyala', { ten: -12, kas: -8000, sos: 4, eko: 2, trust: 3 }, 'Butuh tiga bulan. Tidak ada yang merasa dilewati.']] },
  { th: 1987, j: 'Meteran di kebun bambu', t: 'Mbak Vina membentangkan meteran. Pengembang mau membeli kebun bambu untuk 30 rumah. Uangnya besar. Raka sudah berdiri di depan pohon.', o: [
    ['Jual sebagian lahan', { kas: 70000, ling: -10, tampung: -8, bud: -4, rel: { vina: 10, raka: -15 } }, 'Kas penuh. Angin sore terdengar berbeda.'],
    ['Tolak dan jadikan kebun warga', { ling: 6, trust: 3, rel: { raka: 10, vina: -5 } }, 'Mbak Vina melipat meterannya. "Saya mengerti," katanya, dan sepertinya memang begitu.'],
    ['Rundingkan: rumah di pinggir, bambu tetap', { kas: 25000, ling: -2, eko: 4, rel: { vina: 6, raka: -2, burt: 4 } }, 'Tiga kali rapat, dua kali gebrak meja, satu kesepakatan.']] },
  { th: 1988, j: 'Arisan berantai', t: 'Sepupu Bang Asep membawa map tebal. "Setor sekali, minggu depan berlipat. Saya sudah buktikan!" Beberapa warga mulai menghitung tabungan.', kunci: 'arisan', o: [
    ['Kumpulkan warga dan bedah hitungannya', { ten: -5, trust: 6, sos: 4 }, 'Di papan tulis, Bu RT menggambar panahnya: uang setoran baru membayar setoran lama. Ketika orang baru habis, habis juga ceritanya.'],
    ['Tolak dengan sopan', { trust: 3 }, 'Dia pergi ke kampung sebelah. Tiga minggu kemudian, mapnya ditemukan di selokan.'],
    ['Pelajari dulu di Koran Kampung', { trust: 3, sos: 2, baca: 'berantai' }, 'Kamu membaca, bertanya, lalu menggeleng. Bertanya dulu ternyata tidak membuat siapa pun rugi.'],
    ['Ikut dengan tabungan sendiri', { tabPersen: -40, trust: -3 }, 'Minggu depan itu tidak pernah datang. Kakek Jeda duduk di sebelahmu, lama, tanpa berkata "sudah kubilang".']] },
  { th: 1989, j: 'Toserba di depan warung', t: 'Sebuah toserba ingin buka tepat di depan warung Bu Tini. Lampunya terang, harganya miring. Bu Tini diam saja, dan itu yang membuatmu khawatir.', o: [
    ['Izinkan sepenuhnya', { kas: 40000, eko: 4, bud: -6, trust: -8, rel: { tini: -20, vina: 6 } }, 'Tokonya ramai. Kursi panjang di warung mulai kosong.'],
    ['Tolak', { trust: 3, rel: { tini: 10, vina: -4 } }, 'Bu Tini mengantarkan gorengan ke balai. Tidak bilang apa-apa.'],
    ['Syaratkan mengambil barang dari warga', { kas: 12000, eko: 6, rel: { tini: 4 } }, 'Keripik Bu Tini kini berjajar di rak kaca. Labelnya ditulis tangan.'],
    ['Bentuk koperasi warga', { kas: -18000, eko: 6, sos: 5, trust: 4, rel: { tini: 8 } }, 'Rapat pertama membahas nama selama dua jam. Rapat kedua mulai bekerja.']] },
  { th: 1990, j: 'Kuitansi kosong', t: 'Dana kelurahan turun. Pak Lurah menyodorkan kuitansi tanpa angka. "Tanda tangan dulu, nanti diisi. Biasa itu."', o: [
    ['Tanda tangani', { kas: 45000, trust: -12, rel: { lurah: 10, burt: -8 } }, 'Uangnya masuk. Bu RT menutup buku kas tanpa melihatmu.'],
    ['Minta angkanya diisi di depan warga', { kas: 25000, trust: 8, rel: { lurah: -5, burt: 6 } }, 'Lama sekali beliau mencari pulpen. Lalu menulis, pelan, angka yang sebenarnya.'],
    ['Tolak dananya', { trust: 5, rel: { lurah: -8 } }, 'Kas tetap tipis. Papan pengumuman tetap jujur.']] },
  { th: 1991, j: 'Kemarau panjang', t: 'Sumur tinggal lumpur. Warga RW sebelah datang membawa jeriken, malu-malu bertanya apakah boleh ikut mengambil air dari situ.', o: [
    ['Berbagi dengan jadwal bersama', { ten: -10, sos: 7, trust: 4, ling: -2 }, 'Jadwalnya ditempel di pohon. Ada yang menambahkan jadwal bernyanyi.'],
    ['Datangkan truk tangki', { kas: -24000, sos: 4, trust: 2 }, 'Truknya mogok di tanjakan. Dua kampung mendorong bersama.'],
    ['Utamakan warga sendiri', { sos: -5, trust: -2 }, 'Airnya cukup. Namun, jalan ke RW sebelah terasa lebih panjang.']] },
  { th: 1992, j: 'Televisi dan panggung kosong', t: 'Hampir tiap rumah punya televisi. Latihan lenong hanya didatangi dua orang, dan satu di antaranya mencari sandal.', o: [
    ['Pentas di gang, televisi dipadamkan semalam', { ten: -10, bud: 9 }, 'Pentasnya kacau, dan dibicarakan sampai lebaran.'],
    ['Biarkan anak muda membuat versi mereka', { kas: -8000, bud: 7, sos: 3 }, 'Lenong dengan gitar listrik. Mbah Karto bertepuk paling keras.'],
    ['Ikuti zaman saja', { eko: 3, bud: -6 }, 'Malam-malam jadi lebih sepi, meski semua layar menyala.']] },
  { th: 1993, j: 'Kontrakan pekerja pabrik', t: 'Pabrik baru dibuka. Ratusan pekerja mencari kontrakan. Sebagian warga senang, sebagian menutup jendela.', o: [
    ['Buka kontrakan dengan aturan bersama', { eko: 7, sos: 3, ling: -3, iuran: 5000 }, 'Aturan nomor satu: kenalan dulu dengan tetangga kiri dan kanan.'],
    ['Batasi pendatang', { sos: -4, eko: -2, rel: { burt: 4 } }, 'Gang tetap tenang. Mungkin terlalu tenang.'],
    ['Adakan malam perkenalan', { kas: -9000, sos: 7, bud: 3 }, 'Satu meja, tujuh jenis sambal, tidak ada yang mengalah.']] },
  { th: 1994, j: 'Garis merah di peta', t: 'Peta jalan tol dibentangkan di balai. Garis merahnya menyentuh ujung kampung. Sepuluh tahun kamu menjaga tempat ini. Apa yang tidak boleh hilang?', o: [
    ['Kali dan kebun bambunya', { ling: 7, trust: 3, rel: { raka: 6 } }, 'Garisnya digeser dua jari di peta. Di tanah, itu berarti segalanya.'],
    ['Warung dan orang-orangnya', { sos: 6, eko: 3, trust: 3, rel: { tini: 6 } }, 'Tidak satu rumah pun pindah sendirian.'],
    ['Cerita dan namanya', { bud: 8, trust: 3 }, 'Pintu keluar tol itu kelak memakai nama kampungmu.']] },
];

export const KRISIS = {
  trust: { j: 'Warga butuh didengar', t: 'Pertemuan RW hanya dihadiri tiga orang. Kepercayaan sedang habis, tetapi kampungnya masih di sini, dan kamu juga.', a: [['Duduk dan mendengar Bu RT', 'Kamu tidak membela diri. Itu yang pertama kali membuatnya menuang teh.'], ['Membuka buku kas di papan balai', 'Orang membaca angka demi angka. Seseorang membetulkan penjumlahan, lalu tersenyum.'], ['Menyapu gang bersama yang mau datang', 'Mulanya berdua. Di tikungan terakhir, sebelas orang.']], fx: { trust: 35 }, akhir: 'Belum pulih semua, tetapi kursi balai sudah terisi lagi.' },
  banjir: { j: 'Mengungsi dan bangkit', t: 'Hujan semalaman. Kali meluap ke rumah-rumah. Warga berkumpul di balai dengan tikar dan termos. Semua selamat.', a: [['Mendirikan dapur umum bersama Bu Tini', '"Saya yang masak. Kamu cuci piring." Pembagian kerja yang jelas.'], ['Mengantar warga sepuh dengan motor Bang Asep', 'Empat belas kali bolak-balik. Dia menolak uang bensin.'], ['Membersihkan lumpur rumah demi rumah', 'Rumah terakhir yang dibersihkan adalah rumahmu. Tidak ada yang bertanya kenapa.']], fx: { trust: 15, kas: 30000, sos: 6, tampung: 6 }, akhir: 'Kampung berdiri lagi. Donasi tetangga masuk kas, dan selokan kini lebih dalam.' },
  lesu: { j: 'Kampung sedang lelah', t: 'Kakek Jeda datang membawa dua gelas teh. "Kadang yang perlu diperbaiki bukan kampungnya dulu," katanya, "tetapi napasnya."', a: [['Menyebut satu hal yang masih baik', 'Kamu menyebut satu. Kakek menyebut empat.'], ['Menulis surat ke RW tetangga', 'Meminta tolong ternyata hanya butuh satu halaman.'], ['Mengajak warga makan bersama', 'Lauknya sederhana. Pulangnya lama.']], fx: { kas: 30000, sos: 9, bud: 8, eko: 8, ling: 5 }, akhir: 'RW tetangga mengirim bantuan dan sekarung ubi.' },
};

export const BACAAN = [
  { id: 'angin', j: 'Kabar angin sampai lebih dulu', t: ['Hari ini seisi pangkalan membicarakan satu kabar. Sore harinya, tidak seorang pun ingat siapa yang pertama kali mengatakannya.', 'Rasa takut ketinggalan membuat kabar terdengar lebih benar daripada isinya. Tawaran yang baik akan tetap baik besok pagi. Kalau harus diputuskan sekarang juga, tanyakan siapa yang diuntungkan oleh ketergesaan itu.'], q: 'Kabar mana yang akhir-akhir ini membuatmu merasa harus buru-buru?' },
  { id: 'berantai', j: 'Membedah arisan berantai', t: ['Tiga orang menyetor. Setoran mereka dipakai membayar orang sebelumnya. Agar tiga orang ini dibayar, harus ada sembilan orang baru, lalu dua puluh tujuh, lalu delapan puluh satu.', 'Pada putaran kesepuluh, jumlahnya sudah hampir enam puluh ribu orang. Kampung kita hanya punya empat ratus jiwa. Yang berhenti bukan nasib, melainkan hitungan.'], q: 'Dari mana sebenarnya uangnya berasal?' },
  { id: 'cerita', j: 'Cerita orang yang katanya berhasil', t: ['Orang yang pulang dengan sepatu baru berkeliling kampung. Orang yang pulang tanpa sepatu lewat jalan belakang.', 'Karena itu kita sering mendengar satu cerita berhasil dan tidak mendengar cerita-cerita lain. Diamnya mereka juga sebuah kabar.'], q: 'Cerita siapa yang belum kamu dengar?' },
  { id: 'kejar', j: 'Mengejar yang sudah hilang', t: ['Pak Darmo kehilangan dompet di pasar. Ia kembali membawa sisa uangnya untuk mencari, lalu pulang tanpa keduanya.', 'Keinginan menutup kehilangan dengan segera itu sangat manusiawi, dan justru paling kuat saat kita lelah. Yang hilang kemarin tidak menjadi lebih dekat karena kita mempertaruhkan yang tersisa hari ini. Berhenti adalah cara menjaga sisanya.'], q: 'Apa yang masih kamu punya hari ini, dan ingin kamu jaga?' },
  { id: 'pinjam', j: 'Pinjaman yang memperbesar bayangan', t: ['Dengan uang sendiri, turun sepersepuluh berarti kehilangan sepersepuluh. Dengan uang sendiri ditambah pinjaman sembilan kali lipat, turun sepersepuluh berarti habis semuanya, dan utangnya tetap menunggu.', 'Pinjaman tidak membuat pilihan menjadi lebih pintar. Ia hanya membuat akibatnya lebih besar.'], q: 'Siapa yang bisa kamu ajak bicara sebelum meminjam?' },
];

export const KUIS = [
  ['Tawaran hanya berlaku malam ini. Apa yang paling aman?', ['Menunggu dan bertanya kepada orang lain', 'Ikut sedikit dulu', 'Ikut sebelum tutup'], 0],
  ['Sisa modal tinggal separuh. Menambah modal sekarang akan…', ['mengembalikan yang hilang', 'memperbesar yang bisa hilang', 'membuat hasil lebih pasti'], 1],
  ['Setoran orang baru dipakai membayar orang lama. Ini berarti…', ['usahanya sehat', 'sistemnya akan berhenti ketika orang baru habis', 'semua akan kebagian'], 1],
  ['Kamu sedang sangat lelah dan kesal. Keputusan soal uang sebaiknya…', ['ditunda', 'dipercepat', 'dirahasiakan'], 0],
  ['Cerita satu orang yang berhasil menunjukkan bahwa…', ['semua orang bisa', 'caranya terbukti', 'ada satu cerita, belum tentu gambaran semuanya'], 2],
  ['Uang yang tidak boleh dipakai untuk hal berisiko adalah…', ['uang belanja dan kewajiban', 'tidak ada', 'uang receh'], 0],
  ['Modal pinjaman membuat kehilangan menjadi…', ['lebih kecil', 'sama saja', 'lebih besar'], 2],
  ['Tanda bahwa sudah waktunya berhenti:', ['mulai menyembunyikan dari keluarga', 'teman masih ikut', 'cuaca sedang baik'], 0],
  ['Kalau dorongan datang, langkah pertama yang membantu:', ['membuka tawaran sebentar', 'memberi jeda dan menghubungi seseorang', 'menahan sendirian'], 1],
  ['Di Koran Kampung, menitipkan modal bertujuan untuk…', ['menambah tabungan dengan cepat', 'mengejar warga lain', 'belajar mengenali risiko'], 2],
];

export const TITIPAN = {
  simpan: { nama: 'Simpanan RW', ket: 'Untuk membeli kursi balai. Jarang berubah.', kali: [1.02, 1.01, 1.02], kabar: 'Kursi balai disewa dua hajatan. Nilainya bergeser sedikit sekali.' },
  bangun: { nama: 'Surat Koperasi Bangunan', ket: 'Ramai dibicarakan sejak pabrik dikabarkan datang.', kali: [.8, .9, .75], kabar: 'Bahan bangunan datang terlambat dan pembelinya mundur. Nilai titipan menyusut.' },
  koin: { nama: 'Titipan Koin Jeda', ket: 'Tidak ada yang bisa menjelaskan usahanya, tetapi semua orang membicarakannya.', kali: [.4, .32, .5], kabar: 'Petugasnya pindah alamat. Yang tersisa hanya sebagian kecil modal.' },
};

export const PEMICU = ['Lelah atau bosan', 'Sendirian malam hari', 'Baru menerima uang', 'Punya utang', 'Bertengkar', 'Melihat iklan atau ajakan teman'];
export const TERLARANG = ['profit', 'cuan', 'return', 'yield', 'bonus', 'jackpot', 'hadiah', 'menang', 'taruhan', 'bet', 'spin', 'gacha', 'win rate', 'winrate', 'saham', 'trading', 'portofolio', 'portfolio', 'leverage', 'investasi', 'game over', 'coba lagi'];
