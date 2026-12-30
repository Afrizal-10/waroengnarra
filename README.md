# Waroeng Narra

Website profil dan pemesanan digital untuk **Waroeng Narra**, warung jajanan kekinian dan katering yang berlokasi di Mangunjaya, Kecamatan Anjatan, Kabupaten Indramayu.

Website dibuat sebagai aplikasi React single-page yang responsif, dengan katalog menu, pencarian dan filter kategori, nota pesanan, serta pengiriman pesanan langsung ke WhatsApp.

## Fitur

- Beranda dengan profil singkat, video suasana, cara pesan, FAQ, dan lokasi warung
- Katalog menu dengan pencarian, filter kategori, pagination, dan quick view
- Pilihan pemesanan untuk:
  - Ambil di tempat atau diantar
  - Pembayaran tunai atau QRIS
  - Nama, alamat, dan catatan pesanan
- Nota pesanan dengan penambahan, pengurangan, pengosongan item, dan total harga
- Penyimpanan nota di `localStorage` browser
- Pengiriman detail pesanan melalui WhatsApp
- Tampilan responsif untuk desktop maupun perangkat mobile
- Animasi transisi, smooth scrolling, dan efek visual antarmuka

## Teknologi

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Motion
- Lenis Smooth Scroll
- React Icons
- Rough Notation
- Fontsource (Figtree dan Fraunces)

## Struktur Project

```text
waroeng-narra/
├── public/
│   └── assets/
│       ├── images/
│       └── videos/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── sections/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Persyaratan

- Node.js 20.19 atau versi 22.12 ke atas
- npm

## Instalasi dan Menjalankan Project

1. Masuk ke folder project:

   ```bash
   cd "Waroeng Narra"
   ```

2. Instal dependensi:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka alamat lokal yang ditampilkan Vite di terminal, biasanya:

   ```text
   http://localhost:5173
   ```

## Perintah yang Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan website dalam mode development |
| `npm run build` | Membuat build produksi ke folder `dist` |
| `npm run preview` | Menjalankan hasil build produksi secara lokal |
| `npm run lint` | Memeriksa kode dengan ESLint |

## Halaman

| Route | Deskripsi |
| --- | --- |
| `/` | Beranda, profil singkat, video, FAQ, dan lokasi |
| `/menu` | Daftar, pencarian, dan filter menu |
| `/promo` | Halaman pengumuman promo |
| `/tentang-kami` | Sejarah dan layanan Waroeng Narra |
| `/kontak` | Informasi kontak, jam buka, dan peta lokasi |

## Alur Pemesanan

1. Pengguna membuka halaman Menu.
2. Pengguna mencari atau memilih kategori menu.
3. Menu ditambahkan ke nota pesanan.
4. Nota dapat dibuka, ditambah, dikurangi, atau dikosongkan.
5. Pengguna mengisi nama, metode pengambilan, pembayaran, dan catatan.
6. Pesanan dikirim sebagai pesan terformat ke WhatsApp Waroeng Narra.

Pesanan disimpan sementara di browser pengguna. Project ini belum menggunakan database atau backend.

## Lokasi dan Kontak

- **Alamat:** Dusun Karang Jaya, Desa Mangunjaya, Kecamatan Anjatan, Kabupaten Indramayu, Jawa Barat 45256
- **Jam operasional:** 14.00–21.00 WIB
- **WhatsApp:** [+62 838-2466-6534](https://wa.me/6283824666534)

## Build untuk Produksi

```bash
npm run build
npm run preview
```

Isi folder `dist` dapat dipublikasikan ke layanan hosting statis seperti Vercel, Netlify, atau GitHub Pages.

## Lisensi

Lisensi project belum ditambahkan. Gunakan dan distribusikan sesuai izin pemilik project.
