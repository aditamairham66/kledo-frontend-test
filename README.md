# Filter Wilayah Indonesia

React app untuk filter wilayah (Provinsi → Kota/Kabupaten → Kecamatan) menggunakan React Router v6 data mode dan Tailwind CSS.

## Cara Jalankan Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Build

```bash
npm run build
```

Output ada di folder `dist/`.

## Deploy ke Vercel

1. Push project ini ke GitHub/GitLab
2. Buka https://vercel.com → **New Project** → import repo
3. Framework: **Vite** (auto-detected)
4. Klik **Deploy** — selesai!

File `vercel.json` sudah mengurus SPA routing otomatis.

## Deploy ke Netlify

1. Push project ini ke GitHub/GitLab
2. Buka https://netlify.com → **Add new site** → import dari Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Klik **Deploy** — selesai!

File `netlify.toml` sudah mengurus SPA routing otomatis.

## Fitur

- Filter bertahap: Provinsi → Kota/Kabupaten → Kecamatan
- State disimpan di URL query params → persist saat refresh browser
- Cascade clear: ganti provinsi otomatis reset kota & kecamatan
- Tombol Reset untuk kembali ke kondisi awal
- Breadcrumb dan konten utama dinamis sesuai pilihan
- Data di-load via React Router loader dari `/data/indonesia_regions.json`
