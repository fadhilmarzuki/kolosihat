# KoloSihat

Prototaip Fasa 1 aplikasi web progresif (PWA) untuk saringan kendiri kanser kolorektal di rumah menggunakan kit iFOBT.

## Ciri

- Pendidikan: apa itu kanser kolorektal, faktor risiko, tanda dan gejala, saringan di klinik kesihatan
- Kalkulator risiko APCS (umur, jantina, sejarah keluarga, merokok) dengan nota tambahan diabetes
- Panduan ujian kit: video MAKNA, langkah bertanda siap, pemasa
- Rekod keputusan sendiri (negatif, positif, tidak sah, tidak pasti)
- Nasihat tindakan susulan dan rujukan ke klinik kesihatan; jika tidak pasti, ambil gambar kaset dengan kamera telefon dan tunjukkan kepada doktor
- Surat rujukan (nama, No. KP, no. telefon) untuk pengguna yang ada gejala, sejarah keluarga, atau keputusan positif/tidak pasti; dijana dalam telefon, boleh dicetak atau disimpan sebagai PDF, tiada data dihantar
- 4 bahasa (Bahasa Melayu, English, 中文, தமிழ்) dan 4 saiz tulisan
- Boleh dipasang di skrin utama dan digunakan tanpa internet

Semua data kekal dalam telefon pengguna (localStorage). Tiada data dihantar ke pelayan dalam Fasa 1.

## Fail

| Fail | Fungsi |
| --- | --- |
| `index.html` | Halaman dan gaya |
| `app.js` | Logik app |
| `i18n.js` | Semua teks dalam 4 bahasa |
| `manifest.webmanifest`, `sw.js`, `icon*` | Pemasangan PWA dan luar talian |

## Nota

- Terjemahan Mandarin dan Tamil ialah draf dan perlu disemak oleh penutur asli.
- Video panduan: "Cara-cara Menggunakan Kit Saringan Kanser Usus (iFOBT)" oleh MAKNA. Kebenaran penggunaan perlu diperoleh sebelum pelancaran.
- Surat rujukan memakai nama NCSM sebagai cadangan. Tukar `LETTER_DRAFT` kepada `false` dalam `app.js` selepas NCSM bersetuju dengan format surat.
- App ini bukan pengganti doktor.

Dibangunkan oleh Unit NCD, Jabatan Kesihatan Negeri Kedah, berasaskan kajian DrPH ColorApp (USM, 2019).

## Gambar (`img/`)

Gambar diambil daripada app ColorApp (2018) dan sumber pendidikan kesihatan bukan komersial. Sebelum pelancaran awam:

- Gambar Wikimedia Commons (`polip`, `kolonoskopi`, `spesimen`): rekod nama pencipta dan lesen (biasanya CC BY-SA) untuk atribusi penuh.
- Rajah langkah ujian (`langkah-*`): diadaptasi daripada risalah kit iFOBT; dapatkan kebenaran pengeluar atau lukis semula.
- `senam`: foto program KKM; pastikan persetujuan individu yang kelihatan.
- `klinik`, `klinik-udara`: KK Bandar Sungai Petani.
- `langkah-titis`, `langkah-baca`: ilustrasi disediakan oleh Dr Fadhil.
- Gambar stok lain: sahkan lesen atau gantikan dengan ilustrasi asli.

Tidak digunakan: gambar bertera air Utusan Online, gambar berlabel Shutterstock, dan foto sesi konsultasi/ruang menunggu yang menunjukkan wajah pesakit dan anggota.
