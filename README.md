# SIGAP — Website Gelang IoT Pendeteksi Jatuh untuk Lansia

Website landing page untuk proyek gelang IoT pendeteksi jatuh pada lansia,
dibangun dengan **React + Vite**, **Tailwind CSS**, dan **Framer Motion**.
Dashboard monitoring pada halaman ini mensimulasikan tampilan aplikasi
**Blynk** yang menerima data dari gelang (klik tombol "Simulasikan notifikasi
jatuh" di bagian Monitoring untuk melihat alur notifikasinya).

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Struktur proyek

```
src/
  App.jsx                     — merangkai seluruh section halaman
  index.css                   — Tailwind + gaya dasar
  components/
    BandIllustration.jsx      — ilustrasi SVG gelang di hero
    PhoneMock.jsx             — mock dashboard Blynk dengan data simulasi
    PulseDivider.jsx          — elemen pembatas bergaya garis EKG
tailwind.config.js             — palet warna & tipografi kustom (brand.*)
```

## Sensor yang direpresentasikan

- **MAX30102** — detak jantung & SpO2
- **MLX90614** — suhu tubuh (inframerah, non-kontak)
- **MPU6050** — accelerometer + gyroscope untuk deteksi jatuh
- **Blynk** — aplikasi tujuan pengiriman notifikasi & data monitoring

## Menghubungkan ke data Blynk sungguhan

Bagian `PhoneMock.jsx` saat ini memakai data acak (`Math.random`) sebagai
simulasi. Untuk memakai data sungguhan dari perangkat:

1. Buat token/Auth Token di Blynk untuk device gelang.
2. Panggil Blynk REST API atau Blynk.Cloud API dari sisi server (jangan
   panggil langsung dari browser agar token tidak terekspos), lalu buat
   endpoint sendiri yang di-fetch oleh `PhoneMock.jsx`.
3. Ganti `setInterval` simulasi dengan `fetch()` berkala ke endpoint
   tersebut, dan ganti logika `fallAlert` agar mengikuti status jatuh yang
   dikirim firmware (misalnya lewat virtual pin Blynk).

## Kustomisasi warna & tipografi

Semua token desain (warna, radius, animasi) ada di `tailwind.config.js`
pada `theme.extend`, dengan prefix `brand.*` (mis. `bg-brand-primary`,
`text-brand-inkSoft`). Font diambil dari Google Fonts: Fraunces (display),
Plus Jakarta Sans (body), JetBrains Mono (data sensor).
