# SakuSKO — panduan untuk Claude

Kalkulator kedokteran olahraga di HP, bisa dipakai tanpa sinyal, milik dr. Marcus. Alamat: https://marcus-spko.github.io/sakusko/ (GitHub Pages dari `main`, tanpa proses build).
Pemakainya dokter, termasuk di lapangan. **Salah angka di sini bisa mencelakai orang**, jadi ketelitian lebih penting daripada kecepatan.
Pemilik bukan programmer: jelaskan dengan bahasa sehari-hari, dalam Bahasa Indonesia. Daftar modul dan isi berkas ada di `README.md`.

## Sebelum mulai
1. `git pull` dulu, lalu jalankan `node tests/formulas.test.mjs`. Bila sudah merah sebelum Anda mengubah apa pun, laporkan dulu.
2. Baca bagian Keputusan di bawah sebelum mengusulkan ulang hal yang sudah diputuskan.
3. Ubah hanya yang diminta. Temuan lain dilaporkan, bukan langsung diperbaiki.

## Dosis, ambang klinis, dan rumus
1. **Jangan rilis tanpa persetujuan dr. Marcus.** Tunjukkan dulu: angka lama → angka baru, sumber, dan contoh hitung. Kerjakan di cabang terpisah, dan jangan gabungkan ke `main` sebelum ia menyatakan setuju untuk perubahan itu.
2. Setiap angka harus punya sumber yang benar-benar dibuka (pedoman, *position stand*, atau artikel asli), dalam format Vancouver + DOI/URL. Jangan menulis angka atau rujukan dari ingatan.
3. Cari pedoman terbaru lebih dulu. Bila dua sumber berbeda, tampilkan keduanya dan biarkan dr. Marcus memilih.
4. Ubah angka **dan** tesnya bersamaan. Hitung nilai harapan di tes dari sumbernya, bukan dengan menyalin keluaran aplikasi. Jangan melonggarkan atau menghapus tes supaya lulus.
5. Dosis per kg wajib punya dosis maksimum dan diuji di titik batas: tepat di bawah, tepat di, dan di atas batas berat badan.
6. Kalkulator dosis Darurat hanya menerima berat ≥20 kg (`SOS_MIN_W` di `js/formulas.js`). Dosis untuk berat di bawah itu belum ditelaah, jadi jangan diturunkan tanpa telaah tersendiri.
7. Satuan, desimal, dan teks Indonesia–Inggris harus menyatakan hal yang sama. Periksa kedua bahasa.

Letak: dosis dan sumber kartu darurat di `js/darurat.js` (`SOS`, `SOS_REF`), rumus umum dan batas isian di `js/formulas.js`, modul lain sesuai tabel di `README.md`.

## Sebelum push
1. `node tests/formulas.test.mjs` harus lulus semua.
2. Bila berkas aplikasi berubah, naikkan `VERSION` di `sw.js` dan samakan versi + tanggal di `README.md`. Tanpa ini, HP yang sudah memasang aplikasi tetap memakai versi lama. Perubahan dokumen atau tes saja tidak perlu menaikkan versi.
3. Berkas baru yang dipakai aplikasi harus masuk daftar `FILES` di `sw.js`. Satu nama berkas yang salah membuat pembaruan offline gagal.
4. Buka halamannya di peramban seukuran HP. Coba layar yang berubah dalam dua bahasa, dengan isian wajar, kosong, dan di luar batas.
5. Push ditolak? `git pull --rebase`, jalankan tes lagi, baru push. Jangan pernah `--force` ke `main`.
6. Setelah masuk `main`, pastikan tes GitHub hijau dan situsnya sudah berubah. Tanda merah **tidak menahan situs**, jadi segera perbaiki.

## Standar tampilan
- Dua bahasa (Indonesia dan Inggris) untuk setiap teks.
- Label, judul, dan tombol: huruf kapital di awal setiap kata (`js/titlecase.js`). Kalimat biasa: kapital hanya di awal.
- Tema oranye mangga. Merah hanya untuk bahaya dan tab Darurat.
- Isian wajib ditandai, istilah punya definisi singkat, dan hasil bisa disalin.
- Harus tetap jalan tanpa internet: jangan menambah huruf, skrip, atau data dari situs luar.

## Keputusan yang masih berlaku
- **Cefazolin fraktur terbuka** (27 Des 2026): anak <20 kg 50 mg/kg maks 1 g; 20 sampai <50 kg 1 g; dewasa 2 g berapa pun berat badannya.
- Kartu konkusi hanya memuat *red flag*, keputusan di lapangan, dan tahapan kembali. SCAT6 digital dihapus. Kartu sel sabit dihapus.
- Suplemen dibatasi 8 pilihan berbasis bukti, tanpa vitamin D, magnesium, dan K2.
- IMT dewasa memakai PNPK Obesitas Dewasa 2025 saja; anak dan remaja memakai rujukan WHO 2007. 1RM maksimal 10 repetisi, tabel beban bawaannya Brzycki.
- Shuttle run: Léger 1988 sebagai bawaan, Ramsbottom 1988 sebagai pembanding.
- RER tidak dibuat. Utamakan tes yang menghasilkan angka dari rumus, bukan sekadar tempat mencatat.

## Keamanan dan privasi
- Repo ini publik. Jangan menyimpan kata sandi, kunci rahasia, atau data pasien, termasuk di contoh, tes, dan tangkapan layar.
- Jangan menambah kolom nama, nomor rekam medis, atau tanggal lahir. Data sesi hanya di HP pemakai dan terhapus setelah 60 menit (`js/session.js`).
- Jangan menambah pelacak, iklan, atau pengiriman data ke server.
- Hasilnya alat bantu hitung, bukan pengganti penilaian klinis. Pernyataan ini jangan dihapus.
