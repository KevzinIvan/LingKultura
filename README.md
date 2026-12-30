# LingKultura (CultureMap)

LingKultura adalah aplikasi penjelajah bahasa dan budaya. Jelajahi negara melalui globe interaktif, kenali budaya dan dialek daerah, lalu ikuti misi belajar untuk mengumpulkan poin dan stempel di Culture Passport.

## Live Demo

**[https://idnfest.xixixixixi.biz.id/](https://idnfest.xixixixixi.biz.id/)**

## Fitur

### Jelajahi dunia

- Globe interaktif untuk memilih benua dan negara.
- Pratinjau negara menampilkan ringkasan serta informasi bahasa, sistem tulisan, dan kawasan.
- Buka halaman khusus untuk mempelajari negara yang dipilih.

Negara yang ditandai pada globe saat ini:

| Benua | Negara |
| --- | --- |
| Asia | Indonesia, Japan, Korea, China |
| Eropa | France |
| Afrika | Morocco |
| Amerika Utara | America (Amerika Serikat) |
| Amerika Selatan | Brazil |
| Oseania | Australia |

### Halaman negara dan budaya

Jelajahi sembilan negara: Jepang, Tiongkok, Korea, Indonesia, Prancis, Maroko, Brasil, Amerika Serikat, dan Australia. Konten tiap negara bervariasi dan dapat mencakup pengenalan negara, kawasan, landmark, kuliner, musim, dan festival. Galeri gambar berganti otomatis dan tetap menyediakan kontrol untuk menjelajah secara manual.

### Dialek dan ungkapan

- Halaman dialek memperkenalkan variasi bahasa dan ungkapan daerah.
- Kartu ungkapan dapat menampilkan panduan pelafalan, arti, dan konteks penggunaan.
- Audio tersedia untuk ungkapan tertentu.
- Ketersediaan bahasa berbeda per negara. Halaman Amerika Serikat dan Australia memang hanya menggunakan bahasa Inggris.

### Misi belajar

- Cari dan saring misi berdasarkan kategori, tingkat kesulitan, atau status pengerjaan.
- Setiap misi menyediakan tujuan, instruksi, dan kuis.
- Kuis menampilkan empat soal acak dari kumpulan soal misi; nilai minimal 70% diperlukan untuk lulus.
- Kartu frasa harian di halaman Misi memilih ungkapan secara acak. Kartu dapat dibalik untuk melihat arti dan pemakaian, serta memutar audio jika tersedia.
- Misi yang diselesaikan memberikan poin dan membuka stempel.

### Culture Passport dan profil Explorer

- Lihat total poin, persentase progres, statistik per kategori, serta koleksi stempel.
- Edit nama, sekolah (opsional), kota/negara, dan topik favorit melalui profil Explorer.
- Avatar pada Passport menampilkan huruf awal nama; tidak ada avatar di formulir edit profil.
- Profil dan progres disimpan di penyimpanan lokal browser, sehingga tidak otomatis tersinkron ke browser atau perangkat lain.

### Bahasa dan tampilan

- Antarmuka utama tersedia dalam bahasa Indonesia dan Inggris.
- Pilihan bahasa tambahan pada halaman negara mengikuti bahasa yang tersedia untuk negara tersebut.
- Tata letak responsif untuk desktop dan perangkat seluler.

## Persyaratan

- Node.js 20.19+ (jalur 20.x) atau 22.12+
- npm

## Instalasi dan menjalankan

```bash
git clone https://github.com/KevzinIvan/CultureMap.git
cd CultureMap
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Perintah npm

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi di `dist/` |
| `npm run preview` | Meninjau build produksi secara lokal |
| `npm run lint` | Menjalankan ESLint |

## Rute aplikasi

| Rute | Halaman |
| --- | --- |
| `/` | Beranda dan misi pilihan |
| `/explore` | Globe interaktif dan penjelajah negara |
| `/country/:country` | Halaman budaya negara |
| `/country/:country/dialects` | Halaman dialek negara |
| `/dialects` | Halaman dialek Jepang |
| `/missions` | Katalog misi dan kartu frasa harian |
| `/missions/:id` | Detail misi dan kuis |
| `/passport` | Culture Passport dan profil Explorer |
| `/about` | Tentang LingKultura |

Nilai `:country` yang tersedia: `japan`, `china`, `korea`, `indonesia`, `france`, `morocco`, `brazil`, `america`, dan `australia`. Halaman dialek Jepang menggunakan `/dialects`.

## Struktur proyek

```text
CultureMap/
├── public/                 # File publik, termasuk audio
├── src/
│   ├── assets/             # Gambar yang dikelompokkan per negara
│   ├── components/         # Komponen antarmuka bersama
│   ├── context/            # State Explorer, profil, dan progres
│   ├── data/               # Konten negara, misi, kuis, dan frasa
│   ├── hooks/              # React hooks bersama
│   ├── locales/            # Terjemahan
│   ├── pages/              # Halaman aplikasi dan konten negara
│   ├── styles/             # File CSS
│   └── main.jsx            # Entry point aplikasi
├── index.html
├── package.json
└── vite.config.js
```

## Teknologi

React, Vite, React Router, i18next, dan `react-globe.gl`.

## Kontribusi

1. Buat branch untuk perubahan.
2. Jalankan `npm run lint` dan `npm run build`.
3. Buat pull request dengan ringkasan perubahan.
