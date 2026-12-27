# LingKultura

LingKultura adalah platform untuk menjelajahi bahasa dan budaya dari seluruh dunia, membantu pengguna menemukan keragaman linguistik, tradisi budaya, dan identitas unik di berbagai negara. Tagline kami: “Explore Languages, Embrace Cultures.”

## Fitur

- Globe interaktif untuk menjelajahi benua dan memilih negara.
- Ringkasan negara, termasuk bahasa, sistem tulisan, kawasan, dan gambar pratinjau.
- Halaman budaya Jepang dengan informasi musim, landmark, kuliner, dan festival.
- Halaman budaya Prancis dengan empat musim, satu carousel berisi lima landmark, lima hidangan, lima festival, serta ragam bahasa daerah.
- Halaman dialek Jepang dengan contoh ungkapan, romaji, panduan pelafalan, arti, dan konteks penggunaan.
- Kontrol audio untuk contoh dialek; audio Hokkaido tersedia di project saat ini.
- Halaman Jepang mendukung bahasa Inggris dan Jepang.
- Halaman Prancis mendukung bahasa Inggris dan Indonesia, dengan efek konfeti tiga warna yang berhenti saat ringkasan tidak terlihat.
- Tampilan responsif dengan navigasi berbasis React Router.

## Negara yang Tersedia

| Asia      | Eropa   | Afrika | Amerika         | Oseania   |
| --------- | ------- | ------ | --------------- | --------- |
| Jepang    | Prancis | Maroko | Amerika Serikat | Australia |
| Korea     |         |        | Brasil          |           |
| Tiongkok  |         |        |                 |           |
| Indonesia |         |        |                 |           |

## Optimisasi

- Aset gambar lokal menggunakan format WebP.
- Gambar carousel dimuat saat diperlukan.
- Halaman dan komponen Globe dimuat secara terpisah sesuai rute.
- Animasi Sakura Rain berhenti saat bagian ringkasan Jepang tidak terlihat.

## Teknologi

- React 19 dan Vite 8
- React Router DOM 7
- React Globe GL
- i18next dan React i18next
- React Icons dan Sakura Rain
- JavaScript (ES Modules) dan CSS

## Prasyarat

- Node.js 20.19+ pada jalur 20.x, atau 22.12+
- npm

## Instalasi dan Menjalankan Project

```bash
git clone https://github.com/KevzinIvan/LingKultura.git LingKultura
cd LingKultura
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Script

| Perintah          | Fungsi                          |
| ----------------- | ------------------------------- |
| `npm run dev`     | Menjalankan server pengembangan |
| `npm run build`   | Membuat build produksi          |
| `npm run preview` | Meninjau hasil build produksi   |
| `npm run lint`    | Menjalankan pemeriksaan ESLint  |

## Rute

| Rute             | Keterangan                                 |
| ---------------- | ------------------------------------------ |
| `/`              | Halaman beranda                            |
| `/explore`       | Globe penjelajah dan pemilihan negara      |
| `/country/japan` | Halaman budaya Jepang                      |
| `/country/france` | Halaman budaya Prancis                     |
| `/country/france/dialects` | Bahasa daerah dan ragam tutur di Prancis |
| `/dialects`      | Contoh dialek dari berbagai wilayah Jepang |

## Struktur Direktori

```text
LingKultura/
├── public/
│   └── audio/japan-dialects/  # Audio contoh dialek
├── src/
│   ├── assets/                # Gambar WebP negara dan halaman budaya
│   │   └── France/            # Foto lokal Prancis beserta kredit sumber
│   │       ├── cuisine/
│   │       ├── festivals/
│   │       ├── landmarks/
│   │       ├── regions/
│   │       └── season/
│   │   └── Japan/
│   │       ├── Cuisine/
│   │       ├── Festival/
│   │       ├── Landmarks/
│   │       └── season/
│   ├── components/            # Komponen globe dan navigasi
│   ├── data/                  # Data koordinat benua
│   ├── locales/               # Terjemahan Inggris, Indonesia, dan Jepang
│   ├── pages/                 # Halaman aplikasi
│   │   ├── france/            # Halaman, dialek, dan komponen budaya Prancis
│   │   └── japan/             # Halaman dan komponen Jepang
│   ├── styles/                # Stylesheet CSS
│   └── main.jsx               # Entry point aplikasi
├── index.html
├── package.json
└── vite.config.js
```

## Kontribusi

1. Fork repository ini.
2. Buat branch fitur, misalnya `git checkout -b fitur/nama-fitur`.
3. Commit perubahan, misalnya `git commit -m "Menambahkan fitur baru"`.
4. Push branch ke repository fork.
5. Buat Pull Request ke repository utama.

## Lisensi

Belum ada file lisensi yang ditambahkan pada proyek ini.
