# PERANCANGAN — Sistem Manajemen Sarana dan Prasarana (SARPRAS)

## 1. Gambaran Umum

SARPRAS adalah aplikasi admin berbasis HTML, CSS, dan JavaScript untuk mencatat inventaris, mengelola transaksi peminjaman, menyusun jadwal pemeliharaan, dan meninjau laporan ringkas. Implementasi menggunakan data contoh yang disimpan di `localStorage`, sehingga alur CRUD dapat didemonstrasikan tanpa backend.

**Arah desain:** mengikuti referensi Stitch *Neumorphic Infrastructure Intelligence*: permukaan biru sangat muda, panel dengan bayangan neumorphic, aksen biru royal, tipografi Plus Jakarta Sans, navigasi sidebar, dan konten yang menyesuaikan ukuran layar.

## 2. Hirarki Menu

```text
SARPRAS Admin
├── Dashboard
│   ├── Ringkasan total aset, aset tersedia, aset dipinjam, aset perbaikan
│   ├── Distribusi aset per kategori
│   ├── Pemeliharaan terdekat
│   └── Aktivitas terbaru
├── Data Aset
│   ├── Daftar / pencarian / filter inventaris
│   ├── Detail aset
│   ├── Tambah aset
│   ├── Edit aset
│   └── Hapus aset
├── Kategori Aset
│   └── Tampilan inventaris dengan fokus kategori
├── Lokasi
│   └── Tampilan inventaris dengan fokus pencarian lokasi
├── Peminjaman
│   ├── Daftar transaksi dan tenggat
│   ├── Tambah transaksi peminjaman
│   └── Proses pengembalian
├── Pemeliharaan
│   ├── Daftar tiket dan prioritas
│   ├── Buat tiket pemeliharaan
│   └── Tandai pekerjaan selesai
├── Laporan
│   ├── Ringkasan kondisi dan nilai aset
│   ├── Ringkasan per kategori
│   ├── Ekspor CSV
│   └── Cetak halaman
└── Pengaturan
    ├── Informasi aplikasi demo
    ├── Ekspor gabungan data
    └── Reset data contoh
```

## 3. Konsep ERD Sederhana

Diagram ini merupakan rancangan relasi data. Satu aset bisa memiliki banyak transaksi peminjaman dan banyak catatan pemeliharaan.

```mermaid
erDiagram
    KATEGORI ||--o{ ASET : mengelompokkan
    LOKASI ||--o{ ASET : menempatkan
    ASET ||--o{ PEMINJAMAN : memiliki_riwayat
    ASET ||--o{ PEMELIHARAAN : memiliki_catatan

    KATEGORI {
        int id_kategori PK
        string nama_kategori
        string deskripsi
    }
    LOKASI {
        int id_lokasi PK
        string nama_lokasi
        string keterangan
    }
    ASET {
        string id_aset PK
        string nama_aset
        int id_kategori FK
        int id_lokasi FK
        string kondisi
        string status
        int tahun_pengadaan
        decimal nilai_aset
        string penanggung_jawab
    }
    PEMINJAMAN {
        string id_peminjaman PK
        string id_aset FK
        string nama_peminjam
        string unit_kerja
        date tanggal_pinjam
        date tenggat_kembali
        date tanggal_kembali
        string status
    }
    PEMELIHARAAN {
        string id_pemeliharaan PK
        string id_aset FK
        date tanggal_jadwal
        string deskripsi_pekerjaan
        string prioritas
        string teknisi
        string status
    }
```

> Pada versi front-end ini, kategori dan lokasi disimpan sebagai teks langsung pada objek aset agar demonstrasi tetap sederhana. Diagram di atas memisahkan tabel kategori dan lokasi sebagai rancangan jika aplikasi dikembangkan dengan database relasional.

## 4. User Flow Antarmuka

```mermaid
flowchart TD
    A[Dashboard] --> B{Pilih menu}
    B --> C[Data Aset]
    B --> D[Peminjaman]
    B --> E[Pemeliharaan]
    B --> F[Laporan]
    C --> G[Tambah / Edit Aset]
    G --> H{Validasi form}
    H -- Valid --> I[Simpan ke localStorage]
    H -- Tidak valid --> G
    C --> J[Detail Aset]
    J --> G
    D --> K[Form Peminjaman]
    K --> L[Status aset menjadi Dipinjam]
    L --> M[Proses Pengembalian]
    M --> N[Status aset kembali Tersedia]
    E --> O[Buat Tiket]
    O --> P[Status aset menjadi Perbaikan]
    P --> Q[Tandai Selesai]
    Q --> R[Status aset kembali Tersedia]
    I --> A
    N --> A
    R --> A
    F --> S[Ekspor CSV / Cetak]
```

## 5. Rancangan UI dan Design System

| Elemen | Nilai |
|---|---|
| Latar utama | `#F6F9FF` |
| Surface sekunder | `#EFF4FB`, `#E9EEF5`, `#E4E9F0` |
| Primary / tombol aksi | `#2563EB` |
| Primary gelap | `#004AC6` |
| Teks utama | `#171C21` |
| Teks sekunder | `#657087` |
| Status baik / selesai | `#07845A` |
| Status perhatian | `#BD7A12` |
| Status kritis | `#BA1A1A` |
| Font | Plus Jakarta Sans |
| Radius komponen | 11–18 px |
| Gaya komponen | Neumorphic raised/inset shadows |

**Komponen reusable:** sidebar navigation, topbar dengan pencarian, metric card, tombol primary/secondary, input dan select berbayang inset, status pill, table action, panel/card, modal konfirmasi, toast notifikasi, dan tabel responsif.

**Responsivitas:** sidebar berubah menjadi drawer pada layar sempit; kartu statistik beralih menjadi dua kolom; tabel memiliki area scroll horizontal; form menumpuk menjadi satu kolom di perangkat mobile.

## 6. Referensi Rancangan Stitch

File Stitch yang diberikan memuat rancangan visual untuk Dashboard, Data Aset, Detail Aset, Peminjaman, Pemeliharaan, dan Laporan. Screenshot berikut disertakan sebagai referensi lokal dari file input.

### Dashboard

![Referensi Stitch — Dashboard](screenshots/dashboard-stitch.png)

### Data Aset

![Referensi Stitch — Data Aset](screenshots/data-aset-stitch.png)

### Detail Aset

![Referensi Stitch — Detail Aset](screenshots/detail-aset-stitch.png)

### Peminjaman

![Referensi Stitch — Peminjaman](screenshots/peminjaman-stitch.png)

### Pemeliharaan

![Referensi Stitch — Pemeliharaan](screenshots/pemeliharaan-stitch.png)

### Laporan

![Referensi Stitch — Laporan](screenshots/laporan-stitch.png)

**Link publik project Figma:** belum tersedia pada paket Stitch sumber yang diberikan. Tempelkan URL *Share → Anyone with the link* dari project Figma di sini setelah desain dipindahkan atau dipublikasikan ke Figma. Tidak ada URL yang diasumsikan atau dibuat-buat.

**Sumber token desain Stitch:** [DESIGN-STITCH.md](DESIGN-STITCH.md).

## 7. Pemetaan Halaman ke Source Code

| Halaman | Source |
|---|---|
| Dashboard | `index.html` dan `pages/dashboard.html` |
| Data Master | `pages/data-master.html` |
| Form tambah/edit | `pages/form.html` |
| Detail aset | `pages/detail-aset.html` |
| Peminjaman | `pages/peminjaman.html` |
| Pemeliharaan | `pages/pemeliharaan.html` |
| Laporan | `pages/laporan.html` |
| Pengaturan | `pages/pengaturan.html` |
| Style bersama | `assets/css/styles.css` |
| Logika dan data contoh | `assets/js/app.js` |

## 8. Catatan Implementasi

Aplikasi mendukung tambah, edit, hapus aset; pencarian dan filter data; pencatatan peminjaman dan pengembalian; pembuatan tiket pemeliharaan dan penyelesaian tiket; ekspor CSV; serta cetak halaman melalui dialog browser. Semua data utama disimpan pada `localStorage`.

Versi ini merupakan prototipe client-side. Autentikasi, database, sinkronisasi multi-pengguna, serta hak akses belum tersedia. Grafik tren inventaris pada laporan diberi label ilustratif, sementara ringkasan jumlah dan nilai aset dihitung dari data lokal yang aktif.
