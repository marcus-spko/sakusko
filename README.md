# SakuSKO

Kalkulator kedokteran olahraga di HP yang bisa dipakai **tanpa sinyal**.

- Alamat aplikasi: <https://marcus-spko.github.io/sakusko/>
- Versi: 0.1.25 (27 Des 2026), masih dalam pengembangan. Nomor versi ada di `sw.js`.
- Bahasa: Indonesia / English.

## Isi

**14 modul hitung**

| No. | Modul | Bidang |
|---|---|---|
| 1 | HRmax & zona | Kardio |
| 2 | VO₂max lapangan | Kardio |
| 3 | Kekuatan & 1RM | Kekuatan |
| 4 | Energi & makro | Nutrisi |
| 5 | Skinfold & %lemak (termasuk somatotipe) | Komposisi |
| 6 | Postur NYPR | Postur |
| 7 | Dosis suplemen | Nutrisi |
| 8 | Antropometri dasar | Komposisi |
| 9 | LSI & rasio H:Q | Rehabilitasi |
| 10 | Sweat rate | Hidrasi |
| 11 | Neuromotor | Neuromotor |
| 12 | Daya tahan & power otot | Muskular |
| 13 | Fleksibilitas | Fleksibilitas |
| 14 | Tes Kebugaran Pelajar (TKPN) | Pelajar 9–18 th |

**13 kartu darurat** (tab merah *Darurat*): konkusi, henti jantung, kejang, tenggelam, penyakit panas, hiponatremia, cedera tulang belakang, trauma, anafilaksis, asma, hipoglikemia, kram, petir.

Ada juga skrining pra-partisipasi dan mode anak & remaja.

## Prinsip
- **Tanpa identitas pasien/atlet.** Tidak ada kolom nama, nomor rekam medis, atau tanggal lahir. Data sesi terhapus otomatis setelah 1 jam.
- **Setiap rumus dan dosis bersumber** (format Vancouver + DOI/URL) dan diuji terhadap contoh hitung.
- Alat bantu hitung, **bukan pengganti penilaian klinis**. Bukan produk resmi institusi mana pun.

## Struktur
| Berkas | Isi |
|---|---|
| `index.html`, `css/app.css` | Halaman utama dan tampilan (tema Oranye Mangga) |
| `js/app.js` | Logika layar |
| `js/formulas.js`, `m48.js`, `m510.js`, `m79.js`, `tests.js`, `tests2.js`, `tests3.js` | Rumus modul |
| `js/darurat.js` | Kartu darurat, dosis, dan sumbernya |
| `js/screening.js`, `parq.js`, `nypr.js` | Skrining dan skala postur |
| `js/tkpn-norm.js`, `tomkinson.js`, `who2007.js` | Tabel norma |
| `js/i18n.js`, `titlecase.js`, `session.js` | Teks dua bahasa, huruf judul, data sesi |
| `sw.js` | Penyimpanan offline dan nomor versi |
| `docs/` | Naskah PAR-Q+ rujukan |
| `CLAUDE.md` | Panduan kerja untuk Claude: aturan dosis, langkah rilis, keputusan |

## Mengubah rumus atau dosis
1. Ubah nilainya **dan** tesnya di `tests/formulas.test.mjs`, sertakan sumbernya.
2. `node tests/formulas.test.mjs` harus lulus. GitHub menjalankan tes yang sama di setiap push; tanda merah tidak menahan situs, jadi segera perbaiki.
3. Naikkan `VERSION` di `sw.js` dan perbarui versi di atas.
4. Perubahan dosis diperiksa dr. Marcus sebelum dirilis.

## Lisensi pihak ketiga
Huruf *Plus Jakarta Sans* — SIL Open Font License 1.1 (`fonts/OFL.txt`).
