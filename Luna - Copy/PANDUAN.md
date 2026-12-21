# Panduan
## Ganti isi
Buka `config.js` dengan editor teks. Nama, pengirim, warna, kuis (benar: 0 = pilihan pertama), surat, caption, timeline, dll. ada di sana.

## Foto
Salin foto ke `assets/photos/` dengan nama `foto1.jpg` … `foto10.jpg` (huruf kecil semua).
PNG/WEBP: ubah juga `src` di config.js. Contoh, ganti baris `foto:` menjadi daftar:
foto: [ {src:"assets/photos/a.png", caption:"Pantai", tanggal:"2025-05-01"}, ... ],
Upload lewat tombol di website hanya tersimpan di HP/laptop itu, TIDAK terlihat di HP Dinda.

## Musik
Simpan sebagai `assets/music/lagu.mp3`. Tombol 🎵 hanya untuk memilih lagu sementara.

## Hosting gratis
Netlify: buka app.netlify.com/drop, ekstrak ZIP, seret folder `dinda` ke halaman itu, salin link. Buat akun agar link tidak kedaluwarsa.
GitHub Pages: buat repository publik, upload ISI folder `dinda`, lalu Settings > Pages > Deploy from a branch > main / root > Save.

Catatan: siapa pun yang punya link bisa melihat foto dan suratnya.
