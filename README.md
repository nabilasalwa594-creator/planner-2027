# Personal Development Planner 2027

Planner digital sederhana berbasis HTML, CSS, dan JavaScript untuk digunakan secara lokal.

## Cara membuka di Visual Studio Code

1. Unduh dan ekstrak file ZIP ini.
2. Buka Visual Studio Code.
3. Pilih **File → Open Folder**.
4. Pilih folder `planner_2027_vscode`.
5. Buka file `index.html`.
6. Jalankan dengan salah satu cara:
   - Klik kanan `index.html` lalu pilih **Open with Live Server** (jika ekstensi Live Server sudah terpasang), atau
   - Buka folder melalui File Explorer dan klik dua kali `index.html`.

Tidak perlu npm atau instalasi framework.

## Fitur

- Dashboard dan roadmap 2027.
- Daily Planner: Minimum, Target, Additional, checklist, dan refleksi.
- Weekly Planner: tiga prioritas, agenda, target minimum, dan refleksi.
- Monthly Planner: fokus per bulan, checklist target pribadi, dan catatan.
- Quarterly Plan: fokus Q1–Q4.
- Progress & Review: indikator perkembangan dan refleksi quarter.
- Penyimpanan otomatis menggunakan `localStorage`.
- Tombol unduh cadangan data dalam format JSON.

## Penting tentang data

Data tersimpan di browser yang digunakan. Jika membuka planner di browser atau perangkat lain, datanya tidak otomatis ikut pindah. Gunakan tombol panah unduh di kanan atas untuk membuat file cadangan JSON secara berkala.

Versi awal ini belum memiliki fitur impor cadangan. Jangan hapus data browser sebelum membuat cadangan.

## Struktur folder

- `index.html` — struktur halaman.
- `style.css` — tampilan dan responsivitas.
- `script.js` — interaksi, checklist, dan penyimpanan data.
- `README.md` — petunjuk penggunaan.
