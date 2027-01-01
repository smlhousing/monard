# Cluster Monard — Kalkulator Pembayaran & Siteplan Interaktif

Aplikasi web **Cluster Monard (The Armont Residences)** untuk menampilkan peta kavling interaktif (siteplan), simulasi skema pembayaran (Cash Keras, KPR DP 10%, KPR DP Subsidi, Cash Bertahap 12x), perbandingan unit, serta panel admin untuk pengelolaan master data unit dan promo bulanan.

## Struktur Proyek

```text
├── assets/
│   ├── siteplan-monard.webp     # Gambar siteplan utama (WebP)
│   └── siteplan-monard.jpg      # Gambar fallback siteplan (JPEG)
├── db/
│   ├── index.ts                 # Koneksi Drizzle ORM ke Netlify Database
│   ├── schema.ts                # Skema tabel PostgreSQL (promo_settings, unit_lists, unit_stock)
│   ├── published-dump.sql       # Dump SQL lengkap (skema + seluruh data versi published)
│   └── published-snapshot.json  # Snapshot JSON terstruktur dari seluruh isi database published
├── netlify/
│   ├── database/migrations/     # Migrasi PostgreSQL & seed data lengkap versi published
│   └── server/index.ts          # Endpoint backend (/api/promo & /api/units)
├── src/
│   ├── admin-role.js            # Validasi role admin Netlify Identity
│   ├── promo-admin.js           # Modul autentikasi admin & pengelolaan promo
│   ├── promo-config.js          # Konfigurasi & validasi skema promo
│   ├── siteplan-data.js         # Koordinat SVG kavling & blok siteplan
│   └── unit-data.js             # Validasi & pengurutan data unit
├── drizzle.config.ts            # Konfigurasi Drizzle Kit
├── index.html                   # Antarmuka utama aplikasi
├── netlify.toml                 # Konfigurasi build Netlify
└── package.json                 # Dependensi & skrip bundle
```

## Database (PostgreSQL)

Seluruh skema dan isi data dari versi **published** disertakan langsung di dalam repositori ini, mencakup 3 tabel:

1. **`promo_settings`** — Konfigurasi promo aktif (`id = 'active'`: periode promo, hadiah langsung, nilai konversi, dan diskon per metode bayar).
2. **`unit_lists`** — Daftar seluruh 77 unit kavling beserta luas tanah/bangunan, harga price list, subsidi KPR, dan status ketersediaan (`active` pada revisi 35 dan `default` pada revisi 2).
3. **`unit_stock`** — Data referensi status stok per kode unit (43 baris).

### Opsi 1: Menjalankan Otomatis dengan Netlify Database (Lokal / Deploy Baru)

Saat proyek dijalankan menggunakan Netlify CLI, database PostgreSQL lokal dibuat secara otomatis dan seluruh migrasi (termasuk data versi published) dapat langsung diterapkan:

```bash
npm install
npx netlify dev --port 8889
```

Pada terminal terpisah (saat `netlify dev` berjalan), terapkan migrasi ke database lokal:

```bash
env -u NETLIFY_DB_URL npx netlify db migrations apply
```

Saat dideploy ke Netlify, seluruh migrasi di `netlify/database/migrations/` dijalankan secara otomatis. Migrasi sinkronisasi data bersifat aman (idempoten) sehingga tidak menimpa revisi data produksi yang lebih baru.

### Opsi 2: Restore Langsung ke PostgreSQL Standar (`psql`)

Jika Anda ingin mengimpor skema dan seluruh data versi published ke server PostgreSQL mandiri (lokal, Docker, Neon, Supabase, RDS, dll.), gunakan file `db/published-dump.sql`:

```bash
psql "$DATABASE_URL" -f db/published-dump.sql
```

File `db/published-snapshot.json` juga tersedia untuk kebutuhan inspeksi data atau integrasi skrip JSON.
