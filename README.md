# 📸 Photobooth Studio

Aplikasi photobooth berbasis web (HTML/CSS/JS murni, tanpa dependensi, tanpa server). Semua pemrosesan foto terjadi **di perangkat**; tidak ada foto yang diunggah ke mana pun.

## Fitur
- Kamera live + efek real-time, ganti kamera depan/belakang, mode cermin
- 6 layout (Strip 4/3, Duo, Grid 2×2, Grid 6, Polaroid), timer 0/3/5/10 detik, suara hitung mundur
- 19 efek + slider intensitas; efek dan tema bisa diganti setelah foto diambil
- 11 tema frame + tema custom (3 warna), 5 pilihan font caption, tampil/sembunyi tanggal
- Stiker emoji (geser, perbesar, perkecil, hapus)
- Unggah foto sebagai alternatif kamera; simpan/bagikan PNG; PWA (bisa dipasang & offline)

## Deploy ke GitHub Pages
1. Buat repo baru, upload seluruh isi folder ini (atau `git push`).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Buka `https://<username>.github.io/<repo>/` (wajib HTTPS agar kamera jalan).

## Keamanan
- **CSP ketat** (meta tag): tanpa inline script/style, tanpa koneksi ke server luar, tanpa `eval`
- Tidak ada `innerHTML` dari input pengguna; caption digambar ke canvas sebagai teks
- Unggahan divalidasi (tipe JPG/PNG/WebP/GIF, maks 15 MB, maks 50 megapiksel, maks 12 file)
- Kamera otomatis dimatikan saat tab disembunyikan/ditutup
- `referrer: no-referrer`; Service Worker hanya melayani file satu origin
- **Batasan GitHub Pages:** tidak bisa mengatur HTTP header (mis. `frame-ancestors`, `Permissions-Policy`, HSTS). Untuk itu pakai Cloudflare Pages / Netlify — file `_headers` sudah disiapkan.
- Ganti `<NAMA KAMU>` di `LICENSE` sebelum publish.
