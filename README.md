# LingKultura (CultureMap)

LingKultura adalah penjelajah bahasa dan budaya. Jelajahi halaman negara, pelajari dialek daerah, dan selesaikan misi untuk mengumpulkan progres di Culture Passport.

## Fitur

- Globe interaktif dan penjelajah negara.
- Halaman budaya Jepang, Tiongkok, Korea, Indonesia, Prancis, Maroko, Brasil, Amerika Serikat, dan Australia.
- Informasi landmark, kuliner, festival, kawasan, dan carousel yang berganti otomatis.
- Halaman dialek berisi frasa, panduan pelafalan, dan audio jika tersedia.
- Misi dengan soal kuis acak, progres, dan kartu frasa harian.
- Profil Explorer dan Culture Passport dengan progres yang disimpan di browser.
- Tampilan responsif dan terjemahan bahasa Inggris/Indonesia.

## Persyaratan

- Node.js 20.19+ (jalur 20.x) atau 22.12+
- npm

## Instalasi dan Menjalankan Project

```bash
git clone https://github.com/KevzinIvan/CultureMap.git
cd CultureMap
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Script

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi di `dist/` |
| `npm run preview` | Meninjau build produksi secara lokal |
| `npm run lint` | Menjalankan ESLint |

## Rute

| Rute | Halaman |
| --- | --- |
| `/` | Beranda |
| `/explore` | Globe interaktif dan penjelajah negara |
| `/country/:country` | Halaman budaya negara |
| `/country/:country/dialects` | Halaman dialek negara (Jepang menggunakan `/dialects`) |
| `/dialects` | Halaman dialek Jepang |
| `/missions` | Katalog misi dan frasa harian |
| `/missions/:id` | Detail misi dan kuis |
| `/passport` | Culture Passport dan profil Explorer |
| `/about` | Tentang LingKultura |

Rute negara tersedia untuk `japan`, `china`, `korea`, `indonesia`, `france`, `morocco`, `brazil`, `america`, dan `australia`.

## Struktur Project

```text
CultureMap/
├── public/                 # File publik, termasuk audio
├── src/
│   ├── assets/             # Gambar yang dikelompokkan per negara
│   ├── components/         # Komponen antarmuka bersama
│   ├── context/            # State Explorer dan profil
│   ├── data/               # Konten negara, misi, dan kuis
│   ├── hooks/              # React hooks bersama
│   ├── locales/            # Terjemahan bahasa Inggris dan Indonesia
│   ├── pages/              # Halaman rute dan konten negara
│   ├── styles/             # File CSS dengan nama kebab-case
│   └── main.jsx            # Entry point aplikasi
├── index.html
├── package.json
└── vite.config.js
```

## Kontribusi

1. Buat branch fitur.
2. Uji perubahan dengan `npm run lint` dan `npm run build`.
3. Buat pull request dengan ringkasan perubahan.

## Lisensi

Repository ini belum menyertakan file lisensi.
