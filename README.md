# Portofolio Delon Dede Afdilah (v2 — Multi-Page)

Website portofolio statis minimalis (HTML, CSS, dan JavaScript murni) dengan halaman terpisah untuk setiap menu di topbar. Siap langsung di-deploy melalui **GitHub Pages** tanpa backend.

## Struktur Folder
- `index.html` — Beranda (Hero, ringkasan angka, dan kartu navigasi cepat)
- `tentang.html` — Tentang Saya & ringkasan profil
- `proyek.html` — Proyek Pilihan dengan filter kategori
- `perjalanan.html` — Pendidikan, organisasi & pengalaman kerja
- `keahlian.html` — Keahlian, statistik bar, perangkat & minat
- `sertifikat.html` — Prestasi & sertifikat
- `kontak.html` — Informasi kontak & form langsung WhatsApp/Email
- `style.css` — Gaya minimalis editorial (Light/Dark mode)
- `script.js` — Toggle tema, menu mobile, filter proyek, dan form kontak
- `assets/` — Tempat menaruh `admin.jpg` dan `CV-Delon-Dede-Afdilah.pdf`

## Cara Menimpa Folder Lama & Update ke GitHub
1. Ekstrak seluruh isi ZIP ini ke dalam folder portofolio lama Anda (pilih **Replace** saat diminta menimpa `index.html`, `style.css`, `script.js`, dan `README.md`; file foto dan CV di `assets/` tidak akan tertimpa).
2. Jalankan di terminal:
   ```bash
   git add .
   git commit -m "Ubah menu topbar menjadi halaman terpisah"
   git push
   ```
