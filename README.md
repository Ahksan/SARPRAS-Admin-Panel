# SARPRAS Admin — Sistem Manajemen Sarana dan Prasarana

Admin panel responsif yang diimplementasikan dari referensi desain Stitch Neumorphic Infrastructure Intelligence. Dibuat dengan HTML5, CSS3, dan JavaScript murni.

## Fitur

- Dashboard statistik aset, distribusi kategori, aktivitas terbaru, dan pemeliharaan terdekat.
- Master data aset dengan pencarian, filter, tambah, edit, detail, dan hapus.
- Form dengan validasi browser dan ID otomatis.
- Transaksi peminjaman baru dan pengembalian aset.
- Tiket pemeliharaan, prioritas, dan aksi tandai selesai.
- Laporan nilai aset, ringkasan kategori/kondisi, ekspor CSV, dan cetak.
- Penyimpanan data demo melalui `localStorage`.
- Layout responsif untuk desktop dan perangkat mobile.

## Menjalankan proyek

**Cara cepat:** buka `index.html` pada browser modern.

**Direkomendasikan:** jalankan server lokal agar pengalaman lebih dekat dengan hosting statis. Dari folder proyek:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000`.

Alternatif, gunakan ekstensi VS Code *Live Server*. Aplikasi menggunakan Google Fonts dan Material Symbols dari CDN untuk tipografi dan ikon; koneksi internet membantu tampilan font eksternal.

## Struktur folder

```text
.
├── index.html
├── pages/
│   ├── dashboard.html
│   ├── data-master.html
│   ├── detail-aset.html
│   ├── form.html
│   ├── peminjaman.html
│   ├── pemeliharaan.html
│   ├── laporan.html
│   └── pengaturan.html
├── assets/
│   ├── css/styles.css
│   ├── js/app.js
│   └── img/
└── docs/
    ├── PERANCANGAN.md
    ├── DESIGN-STITCH.md
    └── screenshots/
```

## Deploy

Folder ini dapat diunggah langsung ke GitHub/GitLab, lalu dihubungkan dengan Vercel sebagai proyek static site. Tidak membutuhkan build command; output directory adalah root proyek (`.`).

## Catatan demo

Data hanya tersimpan pada browser yang sedang digunakan. Gunakan menu **Pengaturan → Reset data contoh** untuk mengembalikan seed awal. Jangan gunakan data contoh ini sebagai inventaris produksi. Laporan trend bulanan masih bersifat ilustrasi; angka inventaris dan nilai aset dihitung dari data lokal.

Dokumentasi perencanaan menu, ERD Mermaid, user flow, design system, dan screenshot referensi ada di [`docs/PERANCANGAN.md`](docs/PERANCANGAN.md).
