# 🌿 Plants Field

Sistem manajemen data tanaman berbasis QR Code. Setiap tanaman yang didaftarkan
otomatis mendapat QR Code unik — saat dipindai, QR akan membuka halaman detail
lengkap tanaman tersebut.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Import repository di [vercel.com/new](https://vercel.com/new).
3. Vercel akan otomatis mendeteksi framework Vite — tidak perlu konfigurasi
   tambahan (file `vercel.json` sudah disertakan agar routing SPA berjalan
   dengan benar).
4. Klik **Deploy**.

## Struktur Proyek

```
src/
  components/   Komponen UI yang dapat dipakai ulang (Navbar, PlantCard, QRBox, dll)
  pages/        Halaman-halaman utama (Dashboard, PlantsList, PlantDetail, dll)
  data/         Data awal (5 tanaman default)
  utils/        Fungsi CRUD berbasis Local Storage
```

## Fitur

- ✅ Tambah, edit, hapus, dan cari data tanaman
- ✅ Upload foto tanaman
- ✅ QR Code otomatis untuk setiap tanaman (`/plant/:id`)
- ✅ Download QR sebagai PNG, cetak, dan salin link
- ✅ Data tersimpan di Local Storage — tidak memerlukan backend
- ✅ Responsif di desktop, tablet, dan smartphone

## Teknologi

- React + Vite
- React Router DOM
- Tailwind CSS
- qrcode.react
- lucide-react
