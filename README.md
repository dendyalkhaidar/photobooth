# 📸 Photobooth Studio

Aplikasi photobooth web (HTML/CSS/JS murni, tanpa dependensi, tanpa server). Semua pemrosesan terjadi **di perangkat**.

**Demo:** `https://<username>.github.io/<repo>/` · **Screenshot:** taruh di `docs/screenshot.png` lalu tampilkan di sini.

## Fitur
- **Tema poster**: judul besar di header, ledakan komik, kartu stiker, pita footer bergerigi, tape, kilau foil, foto miring berbingkai putih (26 tema). Desain generik, tidak memakai logo/karakter berhak cipta
- **Paket genre** (Superhero komik, Sci-Fi, Western, Horor, Fantasi, Anime, Arcade, dll.): efek + frame sekali tap. Gaya generik; tidak memakai nama, logo, atau karakter berhak cipta
- Kamera live, kamera depan/belakang, cermin, timer, suara hitung mundur, **perintah suara “cheese”**
- 6 layout, 56 efek + intensitas, **penyesuaian** (terang, kontras, saturasi, grain, vignette, haluskan kulit)
- 46 tema + custom (dengan pola latar), **frame PNG sendiri**, font caption, stiker emoji (geser/ukuran)
- **Efek per foto**, **foto ulang per frame**, efek wajah **berbasis AI** (deteksi wajah + titik mata, jalan di semua browser modern; model dimuat hanya saat dipakai), prompt pose acak saat hitung mundur
- **Format hasil:** Auto, Story 9:16, Kotak 1:1, Cetak 2×6 / 4×6 (+ tombol cetak) dan rasio foto 5:4 / 1:1 / 4:5
- GIF boomerang, rekam video, **riwayat lokal** (IndexedDB, 20 terakhir)
- **Mode kiosk** (layar penuh, tombol besar, auto-reset 45 dtk), tema terang/gelap manual, ID/EN (sebagian UI), aksesibilitas dasar
- PWA (bisa dipasang & offline)

## Deploy (GitHub Pages)
1. Upload isi folder ke repo → Settings → Pages → Source: **GitHub Actions**.
2. Push ke `main`: workflow memeriksa sintaks lalu deploy otomatis (HTTPS wajib untuk kamera).

## Keamanan & privasi
- CSP ketat, tanpa inline script/style, tanpa koneksi keluar, tanpa `innerHTML` dari input pengguna
- Unggahan divalidasi (tipe, ukuran, megapiksel); frame hanya PNG/WebP (SVG ditolak)
- Kamera dimatikan saat tab disembunyikan; riwayat hanya di perangkat (hapus kapan saja)
- **Perintah suara:** di Chrome, audio diproses server penyedia browser (bukan oleh aplikasi ini); fitur opsional dan mati secara default
- GitHub Pages tidak bisa mengatur HTTP header → pakai Cloudflare Pages/Netlify (`_headers` tersedia)
- Ganti `<NAMA KAMU>` di `LICENSE`

## Komponen pihak ketiga (AI wajah)
- `vendor/face-api.js` + `vendor/models/` = [@vladmandic/face-api](https://github.com/vladmandic/face-api) (lisensi MIT, lihat `vendor/LICENSE-face-api.txt`): model *Tiny Face Detector* dan *Face Landmark 68 Tiny*.
- Semua file disajikan dari domain sendiri (tanpa CDN), diproses di perangkat, dan hanya dimuat saat tombol efek wajah ditekan.
- Perbarui dengan `npm pack @vladmandic/face-api`, lalu salin ulang `dist/face-api.js` dan `model/`.
