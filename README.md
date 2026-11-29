# 📸 Photobooth Studio

Aplikasi photobooth web (HTML/CSS/JS murni, tanpa dependensi, tanpa server). Semua pemrosesan terjadi **di perangkat**.

**Demo:** `https://<username>.github.io/<repo>/` · **Screenshot:** taruh di `docs/screenshot.png` lalu tampilkan di sini.

## Fitur
- Kamera live, kamera depan/belakang, cermin, timer, suara hitung mundur, **perintah suara “cheese”**
- 6 layout, 19 efek + intensitas, **penyesuaian** (terang, kontras, saturasi, grain, vignette, haluskan kulit)
- 11 tema + custom, **frame PNG sendiri**, font caption, stiker emoji (geser/ukuran)
- **Efek per foto**, **foto ulang per frame**, efek wajah (butuh `FaceDetector`, umumnya Chrome Android)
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
