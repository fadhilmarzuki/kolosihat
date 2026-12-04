# KoloSihat

Prototaip Fasa 1 aplikasi web progresif (PWA) untuk saringan kendiri kanser kolorektal di rumah menggunakan kit iFOBT.

## Ciri

- Pendidikan: apa itu kanser kolorektal, faktor risiko, tanda dan gejala, saringan di klinik kesihatan
- Kalkulator risiko APCS (umur, jantina, sejarah keluarga, merokok) dengan nota tambahan diabetes
- Panduan ujian kit: video MAKNA, langkah bertanda siap, pemasa
- Rekod keputusan sendiri (negatif, positif, tidak sah, tidak pasti) dengan gambar kaset pilihan
- Nasihat tindakan susulan dan rujukan ke klinik kesihatan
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
- App ini bukan pengganti doktor.

Dibangunkan oleh Unit NCD, Jabatan Kesihatan Negeri Kedah, berasaskan kajian DrPH ColorApp (USM, 2019).
