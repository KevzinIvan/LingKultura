export const PASSING_SCORE = 70
export const QUIZ_QUESTIONS_PER_ATTEMPT = 4

export const missionQuizzes = {
  // ================= TECHNOLOGY =================
  'tech-globe-scout': [
    {
      id: 'q1',
      prompt: {
        en: 'What web technology allows an interactive 3D globe to render inside a browser without extra plugins?',
        id: 'Teknologi web apa yang memungkinkan globe 3D interaktif tampil langsung di browser tanpa plugin tambahan?',
      },
      options: {
        en: ['WebGL', 'FTP', 'SMTP', 'Markdown'],
        id: ['WebGL', 'FTP', 'SMTP', 'Markdown'],
      },
      answer: 0,
      explanation: {
        en: 'WebGL renders hardware-accelerated 2D and 3D graphics directly in modern web browsers.',
        id: 'WebGL menampilkan grafis 2D dan 3D dengan akselerasi perangkat keras langsung di browser modern.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What are coordinates made of when placing a country marker on a globe?',
        id: 'Komponen apa yang digunakan untuk menentukan posisi penanda negara pada globe?',
      },
      options: {
        en: ['Pixels and font size', 'Latitude and longitude', 'Title and subtitle', 'Width and height'],
        id: ['Piksel dan ukuran font', 'Lintang (latitude) dan bujur (longitude)', 'Judul dan subjudul', 'Lebar dan tinggi'],
      },
      answer: 1,
      explanation: {
        en: 'Latitude measures north-south position, while longitude measures east-west position on Earth.',
        id: 'Latitude mengukur posisi utara-selatan, sedangkan longitude mengukur posisi timur-barat di Bumi.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Why does LingKultura group countries by continent on the Globe page?',
        id: 'Mengapa LingKultura mengelompokkan negara berdasarkan benua di halaman Globe?',
      },
      options: {
        en: ['To hide all country information', 'To make navigation simpler and reduce visual clutter', 'To prevent zooming in', 'To increase file size'],
        id: ['Untuk menyembunyikan informasi negara', 'Agar navigasi lebih sederhana dan tidak terlalu ramai', 'Untuk mencegah zoom', 'Untuk memperbesar ukuran file'],
      },
      answer: 1,
      explanation: {
        en: 'Grouping markers by continent keeps the globe readable and guides users step by step.',
        id: 'Pengelompokan per benua membuat globe tetap rapi dan memandu pengguna secara bertahap.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which interaction lets you inspect the opposite side of a 3D globe?',
        id: 'Interaksi apa yang memungkinkan kamu melihat sisi berlawanan dari globe 3D?',
      },
      options: {
        en: ['Refreshing the page', 'Rotating or dragging the globe', 'Closing the browser tab', 'Clearing cookies'],
        id: ['Memuat ulang halaman', 'Memutar atau menggeser globe', 'Menutup tab browser', 'Menghapus cookie'],
      },
      answer: 1,
      explanation: {
        en: 'Dragging rotates the 3D camera around the globe so you can explore every region.',
        id: 'Menggeser (drag) memutar kamera 3D mengelilingi globe sehingga semua wilayah bisa dijelajahi.',
      },
    },
  ],

  'tech-a11y-audit': [
    {
      id: 'q1',
      prompt: {
        en: 'Which keyboard key is commonly used to move focus between links and buttons?',
        id: 'Tombol keyboard mana yang umum digunakan untuk berpindah fokus antar tautan dan tombol?',
      },
      options: {
        en: ['Tab', 'Caps Lock', 'Delete', 'Insert'],
        id: ['Tab', 'Caps Lock', 'Delete', 'Insert'],
      },
      answer: 0,
      explanation: {
        en: 'Pressing Tab moves forward through interactive elements; Shift+Tab moves backward.',
        id: ['Tombol Tab memindahkan fokus ke elemen interaktif berikutnya; Shift+Tab ke sebelumnya.'][0],
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Why is strong color contrast between text and background important?',
        id: 'Mengapa kontras warna yang kuat antara teks dan latar belakang itu penting?',
      },
      options: {
        en: ['It makes the page load slower', 'It improves readability for all users, including on dim screens', 'It removes the need for headings', 'It hides buttons from mobile users'],
        id: ['Membuat halaman lebih lambat', 'Meningkatkan keterbacaan bagi semua pengguna, termasuk di layar redup', 'Menghilangkan kebutuhan judul', 'Menyembunyikan tombol dari pengguna ponsel'],
      },
      answer: 1,
      explanation: {
        en: 'Good contrast ensures text stays legible for users with low vision or bright outdoor glare.',
        id: 'Kontras yang baik menjaga teks tetap terbaca baik bagi pengguna dengan keterbatasan penglihatan maupun di luar ruangan.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What is the purpose of an alt attribute on an image?',
        id: 'Apa fungsi atribut alt pada elemen gambar?',
      },
      options: {
        en: ['To add a background color', 'To provide a text description for screen readers or failed loads', 'To animate the image', 'To change font weight'],
        id: ['Menambahkan warna latar', 'Memberikan deskripsi teks untuk pembaca layar atau saat gambar gagal dimuat', 'Menganimasikan gambar', 'Mengubah ketebalan huruf'],
      },
      answer: 1,
      explanation: {
        en: 'Alt text describes images for assistive technology and appears if an image cannot load.',
        id: 'Teks alt menjelaskan isi gambar bagi teknologi bantu dan muncul saat gambar gagal dimuat.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What does responsive design ensure for a website?',
        id: 'Apa yang dipastikan oleh desain responsif pada sebuah website?',
      },
      options: {
        en: ['It only works on wide monitors', 'It adapts smoothly across mobile, tablet, and desktop screens', 'It disables scrolling', 'It turns off all links'],
        id: ['Hanya berjalan di monitor lebar', 'Tampil rapi menyesuaikan layar ponsel, tablet, dan desktop', 'Mematikan fitur scroll', 'Menonaktifkan semua tautan'],
      },
      answer: 1,
      explanation: {
        en: 'Responsive layouts adjust columns, spacing, and text sizing for every screen width.',
        id: 'Layout responsif menyesuaikan kolom, jarak, dan ukuran teks untuk berbagai lebar layar.',
      },
    },
  ],

  'tech-low-data-story': [
    {
      id: 'q1',
      prompt: {
        en: 'Which image format usually gives smaller file sizes for web photos while keeping good quality?',
        id: 'Format gambar mana yang umumnya menghasilkan ukuran file lebih kecil untuk foto web dengan kualitas tetap baik?',
      },
      options: {
        en: ['WebP', 'BMP', 'RAW', 'TIFF'],
        id: ['WebP', 'BMP', 'RAW', 'TIFF'],
      },
      answer: 0,
      explanation: {
        en: 'Modern formats like WebP compress photos much more efficiently than BMP or uncompressed TIFF.',
        id: 'Format modern seperti WebP mengompresi foto jauh lebih efisien dibanding BMP atau TIFF.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Why does LingKultura save mission progress in localStorage?',
        id: 'Mengapa LingKultura menyimpan progres misi di localStorage?',
      },
      options: {
        en: ['To send data to strangers', 'To keep user progress saved in the browser even without a backend or strong connection', 'To slow down page navigation', 'To delete completed stamps'],
        id: ['Mengirim data ke orang asing', 'Menyimpan progres di browser meskipun tanpa backend atau koneksi stabil', 'Memperlambat navigasi', 'Menghapus stempel yang sudah didapat'],
      },
      answer: 1,
      explanation: {
        en: 'localStorage stores lightweight state directly on the device so students keep their progress across reloads.',
        id: 'localStorage menyimpan data ringan langsung di perangkat agar progres tetap tersimpan saat halaman dimuat ulang.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Which submission format uses the least mobile internet data?',
        id: 'Format pengumpulan misi mana yang paling hemat kuota internet?',
      },
      options: {
        en: ['A 10-minute 4K video', 'Short text reflection or quiz answers', 'A 200 MB uncompressed archive', 'A live HD broadcast'],
        id: ['Video 4K 10 menit', 'Teks refleksi singkat atau jawaban kuis', 'Arsip 200 MB tanpa kompresi', 'Siaran langsung HD'],
      },
      answer: 1,
      explanation: {
        en: 'Text and structured answers require only a few bytes, making them ideal on weak connections.',
        id: 'Teks dan jawaban terstruktur hanya membutuhkan sedikit data sehingga cocok untuk koneksi lambat.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What is lazy loading in a React web application?',
        id: 'Apa yang dimaksud dengan lazy loading pada aplikasi web React?',
      },
      options: {
        en: ['Refusing to load any pages', 'Loading heavy components only when the user opens them', 'Removing CSS files', 'Increasing initial download size'],
        id: ['Menolak memuat halaman', 'Memuat komponen berat hanya saat dibutuhkan oleh pengguna', 'Menghapus file CSS', 'Memperbesar unduhan awal'],
      },
      answer: 1,
      explanation: {
        en: 'Lazy loading reduces the initial bundle size so the home screen opens faster on slow devices.',
        id: 'Lazy loading mengecilkan ukuran bundel awal sehingga halaman pertama terbuka lebih cepat.',
      },
    },
  ],

  // ================= LANGUAGE =================
  'lang-japan-dialects': [
    {
      id: 'q1',
      prompt: {
        en: 'In Hokkaido dialect, what does "Namara samui" (なまら寒い) mean?',
        id: 'Dalam dialek Hokkaido, apa arti ungkapan "Namara samui" (なまら寒い)?',
      },
      options: {
        en: ['It is very cold', 'Good morning', 'Thank you very much', 'See you tomorrow'],
        id: ['Cuacanya sangat dingin', 'Selamat pagi', 'Terima kasih banyak', 'Sampai jumpa besok'],
      },
      answer: 0,
      explanation: {
        en: '"Namara" is a casual Hokkaido word meaning "very" (totemo in standard Japanese).',
        id: '"Namara" adalah kata santai khas Hokkaido yang berarti "sangat" (totemo dalam bahasa Jepang standar).',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'How is "namara samui" pronounced according to Japanese mora rhythm?',
        id: 'Bagaimana cara melafalkan "namara samui" dengan ritme ketukan bahasa Jepang?',
      },
      options: {
        en: ['Stress only the first syllable', 'na-ma-ra sa-mu-i with even beats', 'Skip all vowels', 'Say it backwards'],
        id: ['Tekan suku kata pertama saja', 'na-ma-ra sa-mu-i dengan ketukan rata', 'Lewati semua vokal', 'Ucapkan secara terbalik'],
      },
      answer: 1,
      explanation: {
        en: 'Japanese gives each mora (na-ma-ra sa-mu-i) roughly equal timing and clear vowels.',
        id: 'Bahasa Jepang memberi ketukan rata pada tiap suku bunyi dengan vokal yang jelas.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What is a regional dialect?',
        id: 'Apa yang dimaksud dengan dialek daerah?',
      },
      options: {
        en: ['A secret computer password', 'A local variation of a language with unique words or pronunciation', 'A formal legal document', 'An error in grammar books'],
        id: ['Kata sandi komputer rahasia', 'Variasi lokal suatu bahasa dengan kosakata atau pelafalan khas', 'Dokumen hukum resmi', 'Kesalahan dalam buku tata bahasa'],
      },
      answer: 1,
      explanation: {
        en: 'Dialects reflect local history and identity while staying connected to the wider language.',
        id: 'Dialek mencerminkan sejarah dan identitas setempat serta tetap terhubung dengan bahasa utamanya.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which standard Japanese word replaces "namara" in formal situations?',
        id: 'Kata bahasa Jepang standar mana yang menggantikan "namara" dalam situasi formal?',
      },
      options: {
        en: ['Totemo (とても)', 'Arigato (ありがとう)', 'Sumimasen (すみません)', 'Sayonara (さようなら)'],
        id: ['Totemo (とても)', 'Arigato (ありがとう)', 'Sumimasen (すみません)', 'Sayonara (さようなら)'],
      },
      answer: 0,
      explanation: {
        en: '"Totemo" means "very" in standard Japanese and is safe to use in polite conversation.',
        id: '"Totemo" berarti "sangat" dalam bahasa Jepang standar dan umum dipakai di situasi sopan.',
      },
    },
  ],

  'lang-china-tones': [
    {
      id: 'q1',
      prompt: {
        en: 'What writing system connects speakers across many different regions of China?',
        id: 'Sistem tulisan apa yang menghubungkan penutur dari berbagai wilayah di Tiongkok?',
      },
      options: {
        en: ['Hangul', 'Hanzi (Chinese characters)', 'Katakana', 'Cyrillic'],
        id: ['Hangul', 'Hanzi (aksara Tiongkok)', 'Katakana', 'Sirilik'],
      },
      answer: 1,
      explanation: {
        en: 'Even when spoken dialects differ, shared Hanzi characters allow written communication.',
        id: 'Meski dialek lisan berbeda-beda, aksara Hanzi memungkinkan komunikasi tertulis yang dipahami bersama.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What does the encouraging Mandarin phrase "Jiā yóu!" (加油!) mean?',
        id: 'Apa arti ungkapan penyemangat bahasa Mandarin "Jiā yóu!" (加油!)?',
      },
      options: {
        en: ['Please sit down', 'Keep it up! / You got this!', 'Where is the station?', 'I am sleepy'],
        id: ['Silakan duduk', 'Semangat! / Kamu pasti bisa!', 'Di mana stasiunnya?', 'Saya mengantuk'],
      },
      answer: 1,
      explanation: {
        en: '"Jiā yóu" literally means "add oil" and is commonly used to cheer friends on.',
        id: '"Jiā yóu" secara harfiah berarti "tambah bahan bakar" dan dipakai untuk menyemangati teman.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Why do tones matter in Mandarin Chinese?',
        id: 'Mengapa nada (tones) penting dalam bahasa Mandarin?',
      },
      options: {
        en: ['They only affect font color', 'Changing the tone can change a word’s meaning', 'They are only used in songs', 'They make sentences longer'],
        id: ['Hanya memengaruhi warna teks', 'Perubahan nada dapat mengubah arti kata', 'Hanya digunakan saat bernyanyi', 'Membuat kalimat lebih panjang'],
      },
      answer: 1,
      explanation: {
        en: 'Mandarin is a tonal language, so the pitch contour helps distinguish different words.',
        id: 'Mandarin adalah bahasa bernada, sehingga naik-turun nada membedakan makna kata.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What is the main benefit of Pinyin for language learners?',
        id: 'Apa manfaat utama Pinyin bagi pelajar bahasa Mandarin?',
      },
      options: {
        en: ['It shows pronunciation and tone marks using the Latin alphabet', 'It replaces all maps', 'It translates videos automatically', 'It deletes characters'],
        id: ['Menunjukkan pelafalan dan tanda nada memakai alfabet Latin', 'Menggantikan semua peta', 'Menerjemahkan video otomatis', 'Menghapus aksara'],
      },
      answer: 0,
      explanation: {
        en: 'Pinyin helps beginners read sounds and tones while learning Chinese characters.',
        id: 'Pinyin membantu pemula membaca bunyi dan nada sambil mempelajari aksara Hanzi.',
      },
    },
  ],

  'lang-korea-hangul': [
    {
      id: 'q1',
      prompt: {
        en: 'What is the name of the Korean writing system?',
        id: 'Apa nama sistem tulisan bahasa Korea?',
      },
      options: {
        en: ['Hangul', 'Hiragana', 'Kanji', 'Tifinagh'],
        id: ['Hangul', 'Hiragana', 'Kanji', 'Tifinagh'],
      },
      answer: 0,
      explanation: {
        en: 'Hangul is the Korean alphabet known for its logical, easy-to-learn phonetic design.',
        id: 'Hangul adalah alfabet Korea yang dikenal logis dan mudah dipelajari berdasarkan bunyi.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What does the friendly Korean phrase "Ga-chi hae-bwa-yo!" (같이 해봐요!) mean?',
        id: 'Apa arti ungkapan Korea "Ga-chi hae-bwa-yo!" (같이 해봐요!)?',
      },
      options: {
        en: ['Let’s try it together!', 'Goodbye for now', 'The food is spicy', 'See you next year'],
        id: ['Ayo kita coba bersama!', 'Sampai jumpa dulu', 'Makanannya pedas', 'Sampai tahun depan'],
      },
      answer: 0,
      explanation: {
        en: 'It is a warm, polite way to invite someone to collaborate on a task or activity.',
        id: 'Ungkapan ini adalah cara hangat dan sopan untuk mengajak teman bekerja sama.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What do Koreans call regional dialects like Busan or Jeju speech?',
        id: 'Apa sebutan untuk dialek daerah di Korea seperti dialek Busan atau Jeju?',
      },
      options: {
        en: ['Satoori', 'Hanbok', 'Bibimbap', 'Kimchi'],
        id: ['Satoori', 'Hanbok', 'Bibimbap', 'Kimchi'],
      },
      answer: 0,
      explanation: {
        en: 'Satoori refers to regional Korean dialects with distinctive intonation and vocabulary.',
        id: 'Satoori adalah sebutan dialek daerah Korea yang memiliki intonasi dan kosakata khas.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'When meeting a student from another school for the first time, which tone is best?',
        id: 'Saat pertama kali menyapa pelajar dari sekolah lain, gaya bahasa mana yang paling tepat?',
      },
      options: {
        en: ['Polite and friendly', 'Rude and abrupt', 'Completely silent', 'Using only slang they cannot understand'],
        id: ['Sopan dan ramah', 'Kasar dan ketus', 'Diam sepenuhnya', 'Hanya memakai istilah gaul yang sulit dipahami'],
      },
      answer: 0,
      explanation: {
        en: 'Polite, welcoming language helps new peers feel comfortable joining conversations.',
        id: 'Bahasa yang sopan dan ramah membuat teman baru merasa nyaman ikut berinteraksi.',
      },
    },
  ],

  // ================= CULTURE =================
  'cult-japan-seasons': [
    {
      id: 'q1',
      prompt: {
        en: 'Which Japanese festival features illuminated float parades held in Kyoto throughout July?',
        id: 'Festival Jepang mana di Kyoto yang terkenal dengan parade wahana hias pada bulan Juli?',
      },
      options: {
        en: ['Gion Matsuri', 'Lantern Festival', 'Royal Culture Festival', 'Carnival'],
        id: ['Gion Matsuri', 'Festival Lampion', 'Royal Culture Festival', 'Karnaval'],
      },
      answer: 0,
      explanation: {
        en: 'Gion Matsuri is Kyoto’s famous month-long summer festival centered around Yasaka Shrine.',
        id: 'Gion Matsuri adalah festival musim panas terkenal selama sebulan di Kyoto.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which traditional Japanese dish pairs vinegared rice with ingredients like seafood or vegetables?',
        id: 'Hidangan tradisional Jepang mana yang memadukan nasi ber-cuka dengan makanan laut atau sayuran?',
      },
      options: {
        en: ['Sushi', 'Bibimbap', 'Croissant', 'Rendang'],
        id: ['Sushi', 'Bibimbap', 'Croissant', 'Rendang'],
      },
      answer: 0,
      explanation: {
        en: 'Sushi is built around seasoned vinegared rice paired with varied fresh toppings.',
        id: 'Sushi berbahan dasar nasi berbumbu cuka yang dipadukan dengan aneka isian segar.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What natural event draws crowds to Japanese parks every spring?',
        id: 'Fenomena alam apa yang ramai dinikmati warga di taman-taman Jepang setiap musim semi?',
      },
      options: {
        en: ['Cherry blossoms (Sakura)', 'Snowstorms', 'Desert dust', 'Autumn leaf fall'],
        id: ['Bunga sakura mekar', 'Badai salju', 'Debu gurun', 'Gugurnya daun musim gugur'],
      },
      answer: 0,
      explanation: {
        en: 'Hanami, or flower viewing under blooming sakura trees, is a cherished spring tradition.',
        id: 'Hanami atau menikmati mekarnya bunga sakura adalah tradisi musim semi yang populer di Jepang.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which major city is the capital of Japan?',
        id: 'Kota besar mana yang merupakan ibu kota Jepang?',
      },
      options: {
        en: ['Tokyo', 'Seoul', 'Beijing', 'Bangkok'],
        id: ['Tokyo', 'Seoul', 'Beijing', 'Bangkok'],
      },
      answer: 0,
      explanation: {
        en: 'Tokyo is Japan’s capital city and one of its main centers for culture and modern life.',
        id: 'Tokyo adalah ibu kota Jepang sekaligus salah satu pusat budaya dan kehidupan modernnya.',
      },
    },
  ],

  'cult-china-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'Which historic stone fortification stretches across northern China?',
        id: 'Bangunan bersejarah mana yang membentang di wilayah utara Tiongkok?',
      },
      options: {
        en: ['The Great Wall of China', 'N Seoul Tower', 'Mount Fuji', 'Eiffel Tower'],
        id: ['Tembok Besar Tiongkok', 'N Seoul Tower', 'Gunung Fuji', 'Menara Eiffel'],
      },
      answer: 0,
      explanation: {
        en: 'The Great Wall was built and expanded across multiple dynasties to protect northern borders.',
        id: 'Tembok Besar dibangun dan diperluas oleh beberapa dinasti untuk melindungi wilayah utara.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which Chinese festival is celebrated with glowing lanterns and marks the end of Lunar New Year?',
        id: 'Festival Tiongkok mana yang dirayakan dengan lampion menyala sebagai penutup Tahun Baru Imlek?',
      },
      options: {
        en: ['Lantern Festival', 'Tenjin Matsuri', 'Sanja Matsuri', 'Oktoberfest'],
        id: ['Festival Lampion', 'Tenjin Matsuri', 'Sanja Matsuri', 'Oktoberfest'],
      },
      answer: 0,
      explanation: {
        en: 'The Lantern Festival concludes the Lunar New Year season with light displays and community gatherings.',
        id: 'Festival Lampion menutup rangkaian perayaan Imlek dengan lampion dan kebersamaan warga.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Why are shared meals important during Lunar New Year?',
        id: 'Mengapa makan bersama penting saat perayaan Tahun Baru Imlek?',
      },
      options: {
        en: ['To celebrate family reunion and good wishes for the new year', 'To avoid talking to relatives', 'To throw away traditions', 'To work late at night'],
        id: ['Merayakan kebersamaan keluarga dan harapan baik di tahun baru', 'Menghindari obrolan keluarga', 'Meninggalkan tradisi', 'Lembur malam'],
      },
      answer: 0,
      explanation: {
        en: 'Reunion dinners symbolize unity, gratitude, and hope for the year ahead.',
        id: 'Makan malam bersama melambangkan persatuan, rasa syukur, dan harapan untuk tahun mendatang.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What makes regional Chinese culture so diverse?',
        id: 'Apa yang membuat budaya daerah di Tiongkok sangat beragam?',
      },
      options: {
        en: ['Many ethnic groups, provinces, languages, and local cuisines', 'Every city has the exact same food', 'There is only one province', 'No festivals are celebrated'],
        id: ['Banyak kelompok etnis, provinsi, bahasa, dan kuliner lokal', 'Semua kota punya makanan yang sama persis', 'Hanya ada satu provinsi', 'Tidak ada festival'],
      },
      answer: 0,
      explanation: {
        en: 'Geography and history shaped distinct dishes, arts, and customs across China’s regions.',
        id: 'Geografi dan sejarah membentuk kuliner, seni, dan adat yang berbeda di setiap wilayah.',
      },
    },
  ],

  'cult-korea-living': [
    {
      id: 'q1',
      prompt: {
        en: 'What is the name of South Korea’s traditional colorful attire worn at palaces and holidays?',
        id: 'Apa nama pakaian tradisional Korea yang sering dikenakan saat festival atau berkunjung ke istana?',
      },
      options: {
        en: ['Hanbok', 'Kimono', 'Batik', 'Sari'],
        id: ['Hanbok', 'Kimono', 'Batik', 'Sari'],
      },
      answer: 0,
      explanation: {
        en: 'Hanbok features graceful lines and vibrant colors worn during celebrations like the Royal Culture Festival.',
        id: 'Hanbok memiliki potongan anggun dan warna cerah yang sering dipakai pada acara budaya.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which popular Korean dish mixes warm rice with seasoned vegetables, sauce, and often an egg?',
        id: 'Hidangan Korea populer mana yang mencampur nasi hangat dengan sayuran berbumbu, saus, dan sering ditambah telur?',
      },
      options: {
        en: ['Bibimbap', 'Soba', 'Tempura', 'Dim Sum'],
        id: ['Bibimbap', 'Soba', 'Tempura', 'Dim Sum'],
      },
      answer: 0,
      explanation: {
        en: 'Bibimbap literally translates to "mixed rice" and balances colors, flavors, and textures.',
        id: 'Bibimbap secara harfiah berarti "nasi campur" dengan paduan warna, rasa, dan tekstur.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Which Seoul neighborhood is famous for preserving traditional Korean wooden houses (hanok)?',
        id: 'Kawasan mana di Seoul yang terkenal melestarikan rumah tradisional kayu Korea (hanok)?',
      },
      options: {
        en: ['Bukchon Hanok Village', 'Shibuya Crossing', 'Asakusa', 'Bondi Beach'],
        id: ['Desa Bukchon Hanok', 'Shibuya Crossing', 'Asakusa', 'Bondi Beach'],
      },
      answer: 0,
      explanation: {
        en: 'Bukchon Hanok Village preserves historic courtyard houses right inside modern Seoul.',
        id: 'Desa Bukchon Hanok menjaga rumah tradisional bersejarah di tengah kota Seoul modern.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'How does South Korea reflect both tradition and modern life?',
        id: 'Bagaimana Korea Selatan memadukan tradisi dan kehidupan modern?',
      },
      options: {
        en: ['Historic palaces and festivals coexist with modern cities and global pop culture', 'All old palaces were demolished', 'Modern technology is banned', 'No one celebrates holidays'],
        id: ['Istana bersejarah dan festival berdampingan dengan kota modern dan budaya pop global', 'Semua istana lama dihancurkan', 'Teknologi modern dilarang', 'Tidak ada hari libur'],
      },
      answer: 0,
      explanation: {
        en: 'Seoul showcases ancient royal heritage right next to vibrant contemporary life.',
        id: 'Seoul menampilkan warisan istana kuno berdampingan dengan dinamika kehidupan modern.',
      },
    },
  ],

  'lang-america-dialects': [
    {
      id: 'q1',
      prompt: {
        en: 'Which expression uses a New England English intensifier?',
        id: 'Ungkapan mana yang menggunakan kata penguat dalam bahasa Inggris New England?',
      },
      options: {
        en: ['That is wicked cold.', 'Y’all are welcome here.', 'I might could help.', 'Ope, let me get past you.'],
        id: ['That is wicked cold.', 'Y’all are welcome here.', 'I might could help.', 'Ope, let me get past you.'],
      },
      answer: 0,
      explanation: {
        en: 'In some New England communities, “wicked” informally means “very” before an adjective.',
        id: 'Di sebagian komunitas New England, “wicked” secara informal berarti “sangat” sebelum kata sifat.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'In the New York City example “I’m on line for the train,” what does “on line” mean?',
        id: 'Dalam contoh New York City “I’m on line for the train,” apa arti “on line”?',
      },
      options: {
        en: ['Waiting in a queue', 'Using the internet', 'Boarding the wrong train', 'Walking beside the tracks'],
        id: ['Sedang mengantre', 'Menggunakan internet', 'Naik kereta yang salah', 'Berjalan di samping rel'],
      },
      answer: 0,
      explanation: {
        en: '“On line” is a local alternative to “in line” for waiting in a queue.',
        id: '“On line” merupakan ungkapan setempat yang berarti sedang mengantre, seperti “in line”.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'In the Southern English example, who does “y’all” refer to?',
        id: 'Dalam contoh bahasa Inggris Selatan, siapa yang dimaksud dengan “y’all”?',
      },
      options: {
        en: ['One person being addressed formally', 'A person who is absent', 'More than one person', 'A group of visitors from New England'],
        id: ['Satu orang yang disapa secara formal', 'Seseorang yang tidak hadir', 'Lebih dari satu orang', 'Sekelompok pengunjung dari New England'],
      },
      answer: 2,
      explanation: {
        en: '“Y’all” is a second-person plural pronoun used by many speakers in the South.',
        id: '“Y’all” adalah kata ganti orang kedua jamak yang digunakan banyak penutur di wilayah Selatan.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What does the regional voices guide emphasize about these expressions?',
        id: 'Apa yang ditekankan panduan ragam tutur daerah tentang ungkapan-ungkapan ini?',
      },
      options: {
        en: ['They are informal examples and do not describe every speaker in a region.', 'Everyone in a region uses the same expressions.', 'They are required in formal writing.', 'They replace all other forms of English.'],
        id: ['Contohnya bersifat informal dan tidak mewakili semua penutur di suatu wilayah.', 'Semua orang di suatu wilayah menggunakan ungkapan yang sama.', 'Ungkapan ini wajib digunakan dalam tulisan formal.', 'Ungkapan ini menggantikan semua ragam bahasa Inggris lain.'],
      },
      answer: 0,
      explanation: {
        en: 'Speech varies within every region and between speakers; the examples are not rules for everyone.',
        id: 'Tuturan berbeda di dalam setiap wilayah dan antarpenutur; contoh tersebut bukan aturan bagi semua orang.',
      },
    },
  ],

  'lang-australia-expressions': [
    {
      id: 'q1',
      prompt: {
        en: 'In the Australian English guide, what does “No worries” commonly mean?',
        id: 'Dalam panduan bahasa Inggris Australia, apa arti umum “No worries”?',
      },
      options: {
        en: ['That is all right; it is not a problem.', 'I am feeling worried.', 'Please wait until tomorrow.', 'I do not understand.'],
        id: ['Tidak apa-apa; itu bukan masalah.', 'Saya merasa khawatir.', 'Tolong tunggu sampai besok.', 'Saya tidak mengerti.'],
      },
      answer: 0,
      explanation: {
        en: '“No worries” is a relaxed expression often used in response to thanks or an apology.',
        id: '“No worries” adalah ungkapan santai yang sering digunakan untuk menanggapi ucapan terima kasih atau permintaan maaf.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What time of day does “arvo” refer to?',
        id: 'Waktu kapan yang dimaksud dengan “arvo”?',
      },
      options: {
        en: ['The afternoon', 'Early morning', 'Midnight', 'The weekend'],
        id: ['Siang atau sore', 'Pagi-pagi', 'Tengah malam', 'Akhir pekan'],
      },
      answer: 0,
      explanation: {
        en: '“Arvo” is an informal shortening of “afternoon.”',
        id: '“Arvo” adalah bentuk singkat informal dari “afternoon” (siang atau sore).',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What does the guide say about the word “yarn” and Aboriginal English?',
        id: 'Apa yang dijelaskan panduan tentang kata “yarn” dan Bahasa Inggris Aborigin?',
      },
      options: {
        en: ['Its meaning and use can vary by community.', 'It has exactly the same use in every community.', 'It is only used in formal writing.', 'It is the name of a regional food.'],
        id: ['Arti dan penggunaannya dapat berbeda di setiap komunitas.', 'Penggunaannya sama persis di semua komunitas.', 'Kata ini hanya digunakan dalam tulisan formal.', 'Kata ini adalah nama makanan daerah.'],
      },
      answer: 0,
      explanation: {
        en: 'The guide notes that “yarn” is used in many Australian contexts, while meanings and usage vary by community.',
        id: 'Panduan menjelaskan bahwa “yarn” digunakan dalam berbagai konteks di Australia, sementara arti dan penggunaannya berbeda di setiap komunitas.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What does “brekkie” mean?',
        id: 'Apa arti “brekkie”?',
      },
      options: {
        en: ['Breakfast', 'A bus ticket', 'A short walk', 'A late-night meal'],
        id: ['Sarapan', 'Tiket bus', 'Jalan kaki sebentar', 'Makan larut malam'],
      },
      answer: 0,
      explanation: {
        en: '“Brekkie” is an informal shortening of “breakfast.”',
        id: '“Brekkie” adalah bentuk singkat informal dari “breakfast” (sarapan).',
      },
    },
  ],

  'lang-indonesia-regional-languages': [
    {
      id: 'q1',
      prompt: {
        en: 'What does the Sundanese greeting “Kumaha damang?” mean?',
        id: 'Apa arti salam bahasa Sunda “Kumaha damang?”?',
      },
      options: {
        en: ['How are you?', 'Please come in.', 'Thank you.', 'I have eaten.'],
        id: ['Apa kabar?', 'Silakan masuk.', 'Terima kasih.', 'Saya sudah makan.'],
      },
      answer: 0,
      explanation: {
        en: '“Kumaha damang?” is a familiar Sundanese greeting meaning “How are you?”',
        id: '“Kumaha damang?” adalah salam akrab dalam bahasa Sunda yang berarti “Apa kabar?”.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which Javanese expression is often used as a polite invitation or to say “go ahead”?',
        id: 'Ungkapan bahasa Jawa mana yang sering digunakan untuk mempersilakan seseorang?',
      },
      options: {
        en: ['Baa kaba?', 'Monggo.', 'Matur suksma.', 'Sa su makan.'],
        id: ['Baa kaba?', 'Monggo.', 'Matur suksma.', 'Sa su makan.'],
      },
      answer: 1,
      explanation: {
        en: '“Monggo” is a polite Javanese expression used to invite someone to enter, sit, or proceed.',
        id: '“Monggo” adalah ungkapan sopan dalam bahasa Jawa untuk mempersilakan seseorang masuk, duduk, atau melanjutkan.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What is the standard Indonesian equivalent of Papuan Malay “Sa su makan”?',
        id: 'Apa padanan bahasa Indonesia baku dari ungkapan Melayu Papua “Sa su makan”?',
      },
      options: {
        en: ['Apa kabar?', 'Silakan.', 'Saya sudah makan.', 'Terima kasih.'],
        id: ['Apa kabar?', 'Silakan.', 'Saya sudah makan.', 'Terima kasih.'],
      },
      answer: 2,
      explanation: {
        en: 'The guide gives “Saya sudah makan” as the standard Indonesian equivalent.',
        id: 'Panduan tersebut memberikan “Saya sudah makan” sebagai padanan bahasa Indonesia baku.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'How does the guide describe the examples from Indonesia?',
        id: 'Bagaimana panduan menjelaskan contoh-contoh bahasa dari Indonesia?',
      },
      options: {
        en: ['They include distinct regional languages and local Malay varieties, not just dialects of standard Indonesian.', 'They are all forms of Javanese.', 'They are all formal versions of Indonesian.', 'They are identical across every island.'],
        id: ['Contohnya mencakup bahasa daerah dan ragam Melayu setempat, bukan sekadar dialek bahasa Indonesia baku.', 'Semuanya merupakan ragam bahasa Jawa.', 'Semuanya adalah bentuk formal bahasa Indonesia.', 'Semuanya sama di setiap pulau.'],
      },
      answer: 0,
      explanation: {
        en: 'Indonesia is highly multilingual, and the examples represent several distinct regional languages and varieties.',
        id: 'Indonesia memiliki keragaman bahasa yang tinggi; contoh-contohnya mewakili sejumlah bahasa dan ragam daerah yang berbeda.',
      },
    },
  ],

  'cult-america-festivals': [
    {
      id: 'q1',
      prompt: {
        en: 'Where is Mardi Gras celebrated in the country guide?',
        id: 'Di mana Mardi Gras dirayakan menurut panduan negara?',
      },
      options: {
        en: ['New Orleans, Louisiana', 'Indio, California', 'Black Rock Desert, Nevada', 'New York City, New York'],
        id: ['New Orleans, Louisiana', 'Indio, California', 'Gurun Black Rock, Nevada', 'New York City, New York'],
      },
      answer: 0,
      explanation: {
        en: 'The guide features New Orleans Mardi Gras, with neighborhood krewes, music, costumes, and parades.',
        id: 'Panduan menampilkan Mardi Gras di New Orleans dengan krewe lingkungan, musik, kostum, dan parade.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What does Independence Day on July 4 mark?',
        id: 'Apa yang diperingati pada Hari Kemerdekaan tanggal 4 Juli?',
      },
      options: {
        en: ['The adoption of the Declaration of Independence in 1776', 'The opening of the first national park', 'The end of the harvest season', 'The founding of New Orleans'],
        id: ['Pengesahan Declaration of Independence pada 1776', 'Pembukaan taman nasional pertama', 'Akhir musim panen', 'Pendirian New Orleans'],
      },
      answer: 0,
      explanation: {
        en: 'Independence Day marks the adoption of the Declaration of Independence in 1776.',
        id: 'Hari Kemerdekaan memperingati pengesahan Declaration of Independence pada 1776.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What is central to the Burning Man gathering described in the guide?',
        id: 'Apa yang menjadi bagian utama acara Burning Man dalam panduan?',
      },
      options: {
        en: ['A formal parade of military bands', 'A temporary community centered on participatory art and creative projects', 'A regional harvest ceremony', 'A competition between historic landmarks'],
        id: ['Parade formal dengan marching band militer', 'Komunitas sementara yang berpusat pada seni partisipatif dan proyek kreatif', 'Upacara panen daerah', 'Kompetisi landmark bersejarah'],
      },
      answer: 1,
      explanation: {
        en: 'Burning Man is described as a participatory art and community gathering in Nevada’s Black Rock Desert.',
        id: 'Burning Man dijelaskan sebagai pertemuan komunitas dan seni partisipatif di Gurun Black Rock, Nevada.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which combination is part of the Coachella Valley Music and Arts Festival?',
        id: 'Kombinasi apa yang menjadi bagian dari Coachella Valley Music and Arts Festival?',
      },
      options: {
        en: ['Shrine rituals and river processions', 'A harvest ceremony and masked dances', 'A month-long temple celebration', 'Live music, visual art, and large-scale installations'],
        id: ['Ritual kuil dan prosesi sungai', 'Upacara panen dan tari bertopeng', 'Perayaan kuil selama sebulan', 'Musik langsung, seni visual, dan instalasi berskala besar'],
      },
      answer: 3,
      explanation: {
        en: 'Coachella combines live music with visual art and large installations across its festival grounds.',
        id: 'Coachella memadukan musik langsung dengan seni visual dan instalasi besar di area festival.',
      },
    },
  ],

  'cult-australia-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'Which landmark is described as a deeply significant living cultural landscape for Anangu Traditional Owners?',
        id: 'Landmark mana yang dijelaskan sebagai lanskap budaya hidup yang sangat penting bagi Pemilik Tradisional Anangu?',
      },
      options: {
        en: ['Uluṟu', 'Sydney Opera House', 'The Twelve Apostles', 'Daintree Rainforest'],
        id: ['Uluṟu', 'Sydney Opera House', 'Twelve Apostles', 'Hutan Hujan Daintree'],
      },
      answer: 0,
      explanation: {
        en: 'The guide describes Uluṟu as a living cultural landscape of deep significance to Anangu Traditional Owners.',
        id: 'Panduan menjelaskan Uluṟu sebagai lanskap budaya hidup yang sangat penting bagi Pemilik Tradisional Anangu.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Where does the Sydney Opera House stand?',
        id: 'Di mana Sydney Opera House berada?',
      },
      options: {
        en: ['On Sydney Harbour, on Gadigal Country', 'Beside the Great Barrier Reef in Queensland', 'In the Red Centre near Uluṟu', 'Along the Shipwreck Coast in Victoria'],
        id: ['Di Pelabuhan Sydney, di tanah Gadigal', 'Di tepi Great Barrier Reef, Queensland', 'Di Red Centre dekat Uluṟu', 'Di sepanjang Shipwreck Coast, Victoria'],
      },
      answer: 0,
      explanation: {
        en: 'The performing arts centre sits on Sydney Harbour on Gadigal Country and opened in 1973.',
        id: 'Pusat seni pertunjukan ini berada di Pelabuhan Sydney, di tanah Gadigal, dan dibuka pada 1973.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What does Vivid Sydney feature?',
        id: 'Apa yang ditampilkan dalam Vivid Sydney?',
      },
      options: {
        en: ['Light, music, ideas, and food', 'Horse races and livestock shows', 'Oat-biscuit baking competitions only', 'Desert trekking and reef diving'],
        id: ['Cahaya, musik, gagasan, dan kuliner', 'Pacuan kuda dan pameran ternak', 'Hanya lomba membuat biskuit oat', 'Trekking gurun dan menyelam di terumbu'],
      },
      answer: 0,
      explanation: {
        en: 'Vivid Sydney is a winter festival of light, music, ideas, and food, with public artworks and projections around the city.',
        id: 'Vivid Sydney adalah festival musim dingin yang menghadirkan cahaya, musik, gagasan, dan kuliner, termasuk karya seni publik dan proyeksi di kota.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What is ANZAC Day observed to commemorate?',
        id: 'Apa yang diperingati pada ANZAC Day?',
      },
      options: {
        en: ['Australian and New Zealand service personnel and those who served or died in conflicts and peacekeeping operations', 'The opening of the Sydney Opera House', 'The founding of Canberra', 'The first Melbourne Cup race'],
        id: ['Personel militer Australia dan Selandia Baru serta mereka yang bertugas atau gugur dalam konflik dan misi penjaga perdamaian', 'Pembukaan Sydney Opera House', 'Pendirian Canberra', 'Pacuan Melbourne Cup pertama'],
      },
      answer: 0,
      explanation: {
        en: 'ANZAC Day commemorates Australian and New Zealand service personnel and honours people who served and died in wars, conflicts, and peacekeeping operations.',
        id: 'ANZAC Day mengenang personel militer Australia dan Selandia Baru serta menghormati mereka yang bertugas dan gugur dalam perang, konflik, dan misi penjaga perdamaian.',
      },
    },
  ],

  'cult-indonesia-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'What religious heritage is associated with Borobudur in the guide?',
        id: 'Warisan agama apa yang dikaitkan dengan Borobudur dalam panduan?',
      },
      options: {
        en: ['Hindu', 'Buddhist', 'Shinto', 'Christian'],
        id: ['Hindu', 'Buddha', 'Shinto', 'Kristen'],
      },
      answer: 1,
      explanation: {
        en: 'Borobudur is described as a monumental Buddhist sanctuary with reliefs and bell-shaped stupas.',
        id: 'Borobudur dijelaskan sebagai tempat suci Buddha dengan relief dan stupa berbentuk lonceng.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which deities are the Prambanan temple towers dedicated to?',
        id: 'Untuk dewa-dewa siapa menara kompleks Candi Prambanan didedikasikan?',
      },
      options: {
        en: ['Buddha, Dharma, and Sangha', 'Zeus, Hera, and Athena', 'Shiva, Vishnu, and Brahma', 'Amaterasu, Susanoo, and Tsukuyomi'],
        id: ['Buddha, Dharma, dan Sangha', 'Zeus, Hera, dan Athena', 'Siwa, Wisnu, dan Brahma', 'Amaterasu, Susanoo, dan Tsukuyomi'],
      },
      answer: 2,
      explanation: {
        en: 'Prambanan is a Hindu temple complex with towers dedicated to Shiva, Vishnu, and Brahma.',
        id: 'Prambanan adalah kompleks candi Hindu dengan menara yang didedikasikan untuk Siwa, Wisnu, dan Brahma.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Which region is the Minangkabau dish rendang associated with?',
        id: 'Wilayah mana yang dikaitkan dengan rendang dari tradisi Minangkabau?',
      },
      options: {
        en: ['West Sumatra', 'East Kalimantan', 'Bali', 'Papua'],
        id: ['Sumatra Barat', 'Kalimantan Timur', 'Bali', 'Papua'],
      },
      answer: 0,
      explanation: {
        en: 'Rendang comes from Minangkabau cooking in West Sumatra and is made by slowly simmering beef with coconut milk and spices.',
        id: 'Rendang berasal dari masakan Minangkabau di Sumatra Barat dan dibuat dengan memasak daging sapi perlahan bersama santan dan rempah.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What is a distinctive feature of the Balinese Kecak performance?',
        id: 'Apa ciri khas pertunjukan Kecak dari Bali?',
      },
      options: {
        en: ['A procession of decorated boats on the Okawa River', 'A masked harvest dance from East Kalimantan', 'A parade of giant character balloons', 'A chorus of rhythmic vocal calls and scenes from the Ramayana'],
        id: ['Prosesi perahu berhias di Sungai Okawa', 'Tari panen bertopeng dari Kalimantan Timur', 'Parade balon karakter raksasa', 'Paduan seruan vokal ritmis dan adegan dari Ramayana'],
      },
      answer: 3,
      explanation: {
        en: 'Kecak is known for rhythmic vocal calls, expressive movement, and scenes drawn from the Ramayana.',
        id: 'Kecak dikenal dengan seruan vokal ritmis, gerak ekspresif, dan adegan yang diambil dari Ramayana.',
      },
    },
  ],

  'lang-france-expressions': [
    {
      id: 'q1',
      prompt: {
        en: 'What is “Ça va ?” commonly used to ask in informal French?',
        id: 'Apa yang biasanya ditanyakan dengan “Ça va ?” dalam percakapan informal bahasa Prancis?',
      },
      options: {
        en: ['How are you?', 'Where is the station?', 'What time is it?', 'Would you like some water?'],
        id: ['Apa kabar?', 'Di mana stasiunnya?', 'Pukul berapa sekarang?', 'Apakah kamu ingin minum air?'],
      },
      answer: 0,
      explanation: {
        en: '“Ça va ?” is a friendly informal check-in used throughout France.',
        id: '“Ça va ?” adalah sapaan informal yang ramah dan digunakan di berbagai wilayah Prancis.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Which regional language is spoken in Brittany and has Celtic roots?',
        id: 'Bahasa daerah mana yang dituturkan di Bretagne dan berakar dari rumpun Keltik?',
      },
      options: {
        en: ['Breton', 'Alsatian', 'Occitan', 'Norman'],
        id: ['Breton', 'Alsatian', 'Occitan', 'Norman'],
      },
      answer: 0,
      explanation: {
        en: 'Breton is a Celtic language with historical ties to Welsh and Cornish.',
        id: 'Breton adalah bahasa Keltik yang memiliki hubungan sejarah dengan bahasa Welsh dan Cornish.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What does the Norman greeting “Boujou” mean?',
        id: 'Apa arti sapaan Norman “Boujou”?',
      },
      options: {
        en: ['Hello', 'Thank you', 'See you tomorrow', 'I am hungry'],
        id: ['Halo', 'Terima kasih', 'Sampai jumpa besok', 'Saya lapar'],
      },
      answer: 0,
      explanation: {
        en: '“Boujou” is a familiar regional greeting used in parts of Normandy.',
        id: '“Boujou” adalah sapaan akrab daerah yang digunakan di sebagian wilayah Normandia.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'How should France’s regional languages be understood in relation to French?',
        id: 'Bagaimana bahasa daerah di Prancis sebaiknya dipahami dalam kaitannya dengan bahasa Prancis?',
      },
      options: {
        en: ['Some are distinct languages with their own histories, not simply French dialects.', 'They are all formal versions of standard French.', 'They are spoken only outside France.', 'They all use the same vocabulary and pronunciation.'],
        id: ['Sebagian merupakan bahasa tersendiri dengan sejarah masing-masing, bukan sekadar dialek bahasa Prancis.', 'Semuanya adalah bentuk formal bahasa Prancis baku.', 'Semuanya hanya dituturkan di luar Prancis.', 'Semuanya menggunakan kosakata dan pelafalan yang sama.'],
      },
      answer: 0,
      explanation: {
        en: 'Languages such as Breton, Occitan, and Alsatian have distinct histories and are not all dialects of French.',
        id: 'Bahasa seperti Breton, Occitan, dan Alsatian memiliki sejarah tersendiri dan tidak semuanya merupakan dialek bahasa Prancis.',
      },
    },
  ],

  'lang-brazil-expressions': [
    {
      id: 'q1',
      prompt: {
        en: 'Which language is Brazil’s national official language?',
        id: 'Apa bahasa resmi nasional Brasil?',
      },
      options: {
        en: ['Portuguese', 'Spanish', 'French', 'Italian'],
        id: ['Bahasa Portugis', 'Bahasa Spanyol', 'Bahasa Prancis', 'Bahasa Italia'],
      },
      answer: 0,
      explanation: {
        en: 'Portuguese is Brazil’s national official language, alongside many Indigenous and immigrant languages.',
        id: 'Bahasa Portugis adalah bahasa resmi nasional Brasil, bersama keberadaan banyak bahasa masyarakat adat dan bahasa imigran.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What does the everyday greeting “Oi, tudo bem?” mean?',
        id: 'Apa arti sapaan sehari-hari “Oi, tudo bem?”?',
      },
      options: {
        en: ['Hi, how are you?', 'Good night, see you later.', 'Please come inside.', 'I would like some coffee.'],
        id: ['Hai, apa kabar?', 'Selamat malam, sampai jumpa.', 'Silakan masuk.', 'Saya ingin minum kopi.'],
      },
      answer: 0,
      explanation: {
        en: '“Oi” means “hi,” and “tudo bem?” is a common way to ask how someone is doing.',
        id: '“Oi” berarti “hai”, sedangkan “tudo bem?” adalah cara umum menanyakan kabar seseorang.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'In the Bahia example “Oxente, que dia bonito!”, what does “Oxente” express?',
        id: 'Dalam contoh dari Bahia “Oxente, que dia bonito!”, apa fungsi ungkapan “Oxente”?',
      },
      options: {
        en: ['An expressive reaction or surprise', 'A formal farewell', 'A name for a local dish', 'A direction to the beach'],
        id: ['Reaksi ekspresif atau keterkejutan', 'Ungkapan perpisahan formal', 'Nama hidangan setempat', 'Petunjuk arah ke pantai'],
      },
      answer: 0,
      explanation: {
        en: '“Oxente” is a familiar interjection in parts of the Northeast; its meaning depends on context.',
        id: '“Oxente” adalah seruan akrab di sebagian wilayah Timur Laut; maknanya bergantung pada konteks.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What does the Brazil regional voices guide emphasize?',
        id: 'Apa yang ditekankan panduan ragam tutur daerah Brasil?',
      },
      options: {
        en: ['Accents and expressions vary across regions and speakers.', 'Every person in a region speaks in exactly the same way.', 'Regional expressions are used only in formal writing.', 'Brazil has no Indigenous or immigrant languages.'],
        id: ['Aksen dan ungkapan berbeda menurut wilayah dan penuturnya.', 'Semua orang di suatu wilayah berbicara dengan cara yang persis sama.', 'Ungkapan daerah hanya digunakan dalam tulisan formal.', 'Brasil tidak memiliki bahasa masyarakat adat atau bahasa imigran.'],
      },
      answer: 0,
      explanation: {
        en: 'Brazilian Portuguese has varied regional accents and expressions, and examples do not represent every speaker.',
        id: 'Bahasa Portugis Brasil memiliki aksen dan ungkapan daerah yang beragam; contoh tidak mewakili semua penutur.',
      },
    },
  ],

  'lang-morocco-regional-voices': [
    {
      id: 'q1',
      prompt: {
        en: 'Which two languages are official in Morocco?',
        id: 'Dua bahasa apa yang menjadi bahasa resmi Maroko?',
      },
      options: {
        en: ['Arabic and Amazigh', 'French and Spanish', 'Darija and English', 'Tamazight and Portuguese'],
        id: ['Bahasa Arab dan Amazigh', 'Bahasa Prancis dan Spanyol', 'Darija dan bahasa Inggris', 'Tamazight dan bahasa Portugis'],
      },
      answer: 0,
      explanation: {
        en: 'Morocco recognizes Arabic and Amazigh as its official languages.',
        id: 'Maroko mengakui bahasa Arab dan Amazigh sebagai bahasa resminya.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What is Darija?',
        id: 'Apa itu Darija?',
      },
      options: {
        en: ['A Moroccan Arabic variety used in everyday speech', 'A traditional Moroccan cooking pot', 'The name of a mountain range', 'A writing system used only for Amazigh'],
        id: ['Ragam bahasa Arab Maroko yang digunakan dalam percakapan sehari-hari', 'Nama alat masak tradisional Maroko', 'Nama pegunungan', 'Sistem tulisan yang hanya digunakan untuk bahasa Amazigh'],
      },
      answer: 0,
      explanation: {
        en: 'Darija is a widely used everyday spoken Arabic variety in Morocco, with regional variation.',
        id: 'Darija adalah ragam bahasa Arab lisan yang banyak digunakan sehari-hari di Maroko, dengan variasi antarwilayah.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Where is Central Atlas Tamazight spoken?',
        id: 'Di wilayah mana Tamazight Atlas Tengah dituturkan?',
      },
      options: {
        en: ['Communities across the central Atlas region', 'Only along the Atlantic coast near Casablanca', 'Throughout the Sahara as the only local language', 'Only in northern Rif towns'],
        id: ['Komunitas-komunitas di wilayah Atlas Tengah', 'Hanya di pesisir Atlantik dekat Casablanca', 'Di seluruh Sahara sebagai satu-satunya bahasa setempat', 'Hanya di kota-kota Rif bagian utara'],
      },
      answer: 0,
      explanation: {
        en: 'Central Atlas Tamazight is spoken in communities across the central Atlas region, with local varieties.',
        id: 'Tamazight Atlas Tengah dituturkan oleh komunitas di wilayah Atlas Tengah dan memiliki variasi setempat.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What does the Amazigh greeting “Azul” mean?',
        id: 'Apa arti sapaan Amazigh “Azul”?',
      },
      options: {
        en: ['Hello', 'Thank you', 'Goodbye', 'How much does it cost?'],
        id: ['Halo', 'Terima kasih', 'Sampai jumpa', 'Berapa harganya?'],
      },
      answer: 0,
      explanation: {
        en: '“Azul” is a commonly used greeting in Amazigh-language contexts.',
        id: '“Azul” adalah sapaan yang umum digunakan dalam konteks bahasa Amazigh.',
      },
    },
  ],

  'cult-france-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'What was the Eiffel Tower built for?',
        id: 'Untuk acara apa Menara Eiffel dibangun?',
      },
      options: {
        en: ['The 1889 Exposition Universelle', 'The 1900 Olympic Games', 'The French Revolution of 1789', 'The opening of the Louvre'],
        id: ['Exposition Universelle tahun 1889', 'Olimpiade tahun 1900', 'Revolusi Prancis tahun 1789', 'Pembukaan Museum Louvre'],
      },
      answer: 0,
      explanation: {
        en: 'The Eiffel Tower was built for the 1889 Exposition Universelle in Paris.',
        id: 'Menara Eiffel dibangun untuk Exposition Universelle tahun 1889 di Paris.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'On what date is France’s National Day celebrated?',
        id: 'Pada tanggal berapa Hari Nasional Prancis dirayakan?',
      },
      options: {
        en: ['14 July', '1 May', '11 November', '21 June'],
        id: ['14 Juli', '1 Mei', '11 November', '21 Juni'],
      },
      answer: 0,
      explanation: {
        en: 'France’s National Day is celebrated on 14 July with gatherings and events across the country.',
        id: 'Hari Nasional Prancis dirayakan pada 14 Juli dengan berbagai acara dan pertemuan di seluruh negeri.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Which region is ratatouille associated with?',
        id: 'Wilayah mana yang dikenal dengan hidangan ratatouille?',
      },
      options: {
        en: ['Provence', 'Brittany', 'Normandy', 'Alsace'],
        id: ['Provence', 'Bretagne', 'Normandia', 'Alsace'],
      },
      answer: 0,
      explanation: {
        en: 'Ratatouille is a Provençal vegetable dish, though recipes vary.',
        id: 'Ratatouille adalah hidangan sayuran khas Provençal, meskipun resepnya beragam.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Where does the well-known winter Nice Carnival take place?',
        id: 'Di mana Nice Carnival yang terkenal sebagai perayaan musim dingin berlangsung?',
      },
      options: {
        en: ['Nice on the French Riviera', 'Lyon in the Alps', 'Lille on the Belgian border', 'Bordeaux on the Atlantic coast'],
        id: ['Nice di French Riviera', 'Lyon di kawasan Alpen', 'Lille di perbatasan Belgia', 'Bordeaux di pesisir Atlantik'],
      },
      answer: 0,
      explanation: {
        en: 'Nice Carnival brings parades and celebrations to the city of Nice on the Riviera.',
        id: 'Nice Carnival menghadirkan parade dan perayaan di kota Nice, kawasan Riviera.',
      },
    },
  ],

  'cult-brazil-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'Which city is home to the Amazon Theatre?',
        id: 'Di kota mana Amazon Theatre berada?',
      },
      options: {
        en: ['Manaus', 'Rio de Janeiro', 'Brasília', 'Recife'],
        id: ['Manaus', 'Rio de Janeiro', 'Brasília', 'Recife'],
      },
      answer: 0,
      explanation: {
        en: 'The Amazon Theatre opened in 1896 in Manaus during the rubber boom.',
        id: 'Amazon Theatre dibuka pada tahun 1896 di Manaus, pada masa kejayaan karet.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What is a main ingredient in feijoada?',
        id: 'Apa bahan utama dalam feijoada?',
      },
      options: {
        en: ['Black beans', 'Rice noodles', 'Cassava leaves', 'Cornmeal'],
        id: ['Kacang hitam', 'Mi beras', 'Daun singkong', 'Tepung jagung'],
      },
      answer: 0,
      explanation: {
        en: 'Feijoada is a slow-cooked black-bean stew, commonly served with rice and other sides.',
        id: 'Feijoada adalah semur kacang hitam yang dimasak perlahan dan biasanya disajikan dengan nasi serta pelengkap lainnya.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'Which traditions are featured in Recife’s Carnaval?',
        id: 'Tradisi apa yang ditampilkan dalam Carnaval di Recife?',
      },
      options: {
        en: ['Frevo, maracatu, blocos, and giant puppets', 'Ice sculptures and alpine skiing', 'Dragon boats and lantern processions', 'Opera and masked court balls'],
        id: ['Frevo, maracatu, blocos, dan boneka raksasa', 'Patung es dan ski Alpen', 'Perahu naga dan prosesi lampion', 'Opera dan pesta topeng kerajaan'],
      },
      answer: 0,
      explanation: {
        en: 'Recife’s celebrations include frevo, maracatu, blocos, and giant puppets rooted in local traditions.',
        id: 'Perayaan di Recife mencakup frevo, maracatu, blocos, dan boneka raksasa yang berakar pada tradisi setempat.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What often features in Brazil’s Festa Junina celebrations?',
        id: 'Apa yang sering menjadi bagian dari perayaan Festa Junina di Brasil?',
      },
      options: {
        en: ['Quadrilha dances, forró, bonfires, and corn-based foods', 'Cherry-blossom viewing and tea ceremonies', 'A parade marking the 1889 exposition', 'A winter carnival with flower floats'],
        id: ['Tari quadrilha, forró, api unggun, dan makanan berbahan jagung', 'Melihat bunga sakura dan upacara minum teh', 'Parade untuk memperingati pameran tahun 1889', 'Karnaval musim dingin dengan kendaraan hias bunga'],
      },
      answer: 0,
      explanation: {
        en: 'Festa Junina brings communities together in June for dances, music, bonfires, games, and foods made with corn.',
        id: 'Festa Junina mempertemukan komunitas pada bulan Juni melalui tarian, musik, api unggun, permainan, dan makanan berbahan jagung.',
      },
    },
  ],

  'cult-morocco-heritage': [
    {
      id: 'q1',
      prompt: {
        en: 'Which city is home to the Hassan II Mosque, set beside the Atlantic?',
        id: 'Di kota mana Masjid Hassan II berada, di tepi Samudra Atlantik?',
      },
      options: {
        en: ['Casablanca', 'Fez', 'Rabat', 'Ouarzazate'],
        id: ['Casablanca', 'Fez', 'Rabat', 'Ouarzazate'],
      },
      answer: 0,
      explanation: {
        en: 'The Hassan II Mosque stands beside the Atlantic shoreline in Casablanca.',
        id: 'Masjid Hassan II berdiri di tepi Samudra Atlantik di Casablanca.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'What is couscous commonly made from?',
        id: 'Couscous umumnya dibuat dari apa?',
      },
      options: {
        en: ['Steamed durum-wheat semolina', 'Fermented rice and seaweed', 'Ground roasted coffee beans', 'Mashed potatoes and cheese'],
        id: ['Semolina gandum durum yang dikukus', 'Beras fermentasi dan rumput laut', 'Biji kopi sangrai yang digiling', 'Kentang tumbuk dan keju'],
      },
      answer: 0,
      explanation: {
        en: 'Couscous is made from steamed durum-wheat semolina and is often served with vegetables and broth.',
        id: 'Couscous dibuat dari semolina gandum durum yang dikukus dan sering disajikan dengan sayuran serta kuah.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What happens during a Tbourida performance?',
        id: 'Apa yang dilakukan dalam pertunjukan Tbourida?',
      },
      options: {
        en: ['Riders move together on horseback and fire a synchronized salute', 'Boats race along the Atlantic coast', 'Musicians perform a masked winter dance', 'Storytellers reenact a harvest using puppets'],
        id: ['Para penunggang kuda bergerak bersama dan melepaskan tembakan salvo yang serempak', 'Perahu berlomba di pesisir Atlantik', 'Musisi menampilkan tari musim dingin bertopeng', 'Pendongeng memeragakan panen menggunakan boneka'],
      },
      answer: 0,
      explanation: {
        en: 'Tbourida, also called fantasia, is an equestrian performance with riders firing a coordinated salute.',
        id: 'Tbourida, yang juga disebut fantasia, adalah pertunjukan berkuda dengan para penunggang melepaskan salvo terkoordinasi.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which city is known for Jemaa el-Fnaa, a square with evening food stalls and performers?',
        id: 'Kota mana yang terkenal dengan Jemaa el-Fnaa, alun-alun dengan kios makanan dan para pengisi acara pada malam hari?',
      },
      options: {
        en: ['Marrakesh', 'Tangier', 'Agadir', 'Casablanca'],
        id: ['Marrakesh', 'Tangier', 'Agadir', 'Casablanca'],
      },
      answer: 0,
      explanation: {
        en: 'Jemaa el-Fnaa is the main square in Marrakesh’s medina, known for its evening activity.',
        id: 'Jemaa el-Fnaa adalah alun-alun utama di medina Marrakesh yang dikenal dengan aktivitas malamnya.',
      },
    },
  ],

  // ================= LEADERSHIP =================
  'lead-join-team': [
    {
      id: 'q1',
      prompt: {
        en: 'A new student joins your cross-school team and seems shy. What is the best first step?',
        id: 'Seorang teman baru bergabung ke tim lintas sekolahmu dan tampak pemalu. Langkah pertama apa yang terbaik?',
      },
      options: {
        en: ['Ignore them until they speak', 'Greet them warmly and invite them to introduce themselves', 'Assign them the hardest task alone', 'Remove them from the team'],
        id: ['Abaikan sampai ia bicara sendiri', 'Sapa dengan hangat dan ajak ia memperkenalkan diri', 'Berikan tugas tersulit sendirian', 'Keluarkan dari tim'],
      },
      answer: 1,
      explanation: {
        en: 'A warm welcome lowers hesitation and helps new members feel safe contributing.',
        id: 'Sapaan hangat mengurangi rasa sungkan dan membuat anggota baru nyaman berkontribusi.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Why do cross-school teams strengthen a student community?',
        id: 'Mengapa tim lintas sekolah memperkuat komunitas pelajar?',
      },
      options: {
        en: ['They keep students isolated', 'They combine diverse perspectives, skills, and local experiences', 'They make communication impossible', 'They only benefit one person'],
        id: ['Membuat pelajar terisolasi', 'Menggabungkan beragam sudut pandang, keterampilan, dan pengalaman', 'Menghambat komunikasi', 'Hanya menguntungkan satu orang'],
      },
      answer: 1,
      explanation: {
        en: 'Collaborating across schools exposes students to fresh ideas and builds empathy.',
        id: 'Kolaborasi lintas sekolah membuka wawasan baru dan menumbuhkan rasa empati.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'When two teammates disagree on which mission to do next, how should a leader respond?',
        id: 'Jika dua anggota tim berbeda pendapat soal misi berikutnya, bagaimana sikap pemimpin yang baik?',
      },
      options: {
        en: ['Interrupt both and pick without listening', 'Listen to both ideas and help the team vote or compromise', 'Cancel the team project', 'Blame one teammate publicly'],
        id: ['Memotong pembicaraan dan memilih sendiri', 'Mendengarkan keduanya lalu mengajak tim berdiskusi atau voting', 'Membatalkan proyek tim', 'Menyalahkan salah satu anggota di depan umum'],
      },
      answer: 1,
      explanation: {
        en: 'Fair decision-making keeps trust high and helps everyone stay committed to the goal.',
        id: 'Keputusan yang adil menjaga kepercayaan dan komitmen seluruh anggota tim.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'What makes a team goal clear and motivating?',
        id: 'Apa yang membuat target tim terasa jelas dan memotivasi?',
      },
      options: {
        en: ['Keeping it secret', 'Making it specific, realistic, and shared with everyone', 'Never checking progress', 'Changing it every hour'],
        id: ['Merahasiakannya', 'Jelas, realistis, dan disepakati bersama', 'Tidak pernah memantau progres', 'Mengubahnya setiap jam'],
      },
      answer: 1,
      explanation: {
        en: 'Clear, realistic goals help every member understand how their small actions matter.',
        id: 'Target yang jelas dan realistis membuat setiap anggota melihat dampak kontribusinya.',
      },
    },
  ],

  'lead-eco-action': [
    {
      id: 'q1',
      prompt: {
        en: 'You want to start a zero-plastic lunch habit in class. How can you encourage friends without being pushy?',
        id: 'Kamu ingin memulai kebiasaan bekal tanpa plastik di kelas. Bagaimana cara mengajak teman tanpa memaksa?',
      },
      options: {
        en: ['Criticize anyone who uses plastic', 'Lead by example and share simple tips that are easy to try', 'Hide their lunchboxes', 'Complain online'],
        id: ['Mengkritik siapa pun yang memakai plastik', 'Memberi contoh nyata dan membagikan tips sederhana', 'Menyembunyikan kotak bekal mereka', 'Mengeluh di media sosial'],
      },
      answer: 1,
      explanation: {
        en: 'Positive role modeling inspires participation much better than blame or pressure.',
        id: 'Memberi contoh positif jauh lebih efektif mengajak orang dibanding menyalahkan atau memaksa.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Why should small community actions be tracked or shared?',
        id: 'Mengapa aksi kecil di komunitas sebaiknya dicatat atau dibagikan?',
      },
      options: {
        en: ['To brag constantly', 'To make progress visible and motivate others to join', 'To make simple tasks harder', 'To create paperwork'],
        id: ['Untuk menyombongkan diri', 'Agar dampak terlihat dan memotivasi teman lain ikut bergerak', 'Membuat tugas sederhana jadi rumit', 'Sekadar menambah dokumen'],
      },
      answer: 1,
      explanation: {
        en: 'Seeing real results turns quiet individual habits into inspiring team momentum.',
        id: 'Melihat hasil nyata mengubah kebiasaan kecil menjadi dorongan positif bagi tim.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'After completing a small school initiative, what is a smart leadership habit?',
        id: 'Setelah menjalankan aksi kecil di sekolah, kebiasaan kepemimpinan apa yang baik dilakukan?',
      },
      options: {
        en: ['Forget about everyone who helped', 'Thank participants and reflect on one thing to improve next time', 'Never do another project', 'Take all the credit alone'],
        id: ['Melupakan semua yang membantu', 'Berterima kasih kepada peserta dan mengevaluasi satu hal untuk perbaikan', 'Tidak pernah membuat kegiatan lagi', 'Mengklaim semua hasil sendirian'],
      },
      answer: 1,
      explanation: {
        en: 'Appreciation and quick reflection help teams grow stronger with every activity.',
        id: 'Apresiasi dan refleksi singkat membuat tim terus berkembang di setiap kegiatan.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'Which outcome shows measurable impact from a 1-day school eco action?',
        id: 'Hasil mana yang menunjukkan dampak terukur dari aksi lingkungan sehari di sekolah?',
      },
      options: {
        en: ['"We had a vague idea"', '"Six students brought reusable bottles instead of single-use plastic"', '"Maybe we will try next year"', '"Nothing happened"'],
        id: ['"Kami punya ide samar"', '"Enam pelajar membawa botol minum guna ulang sebagai ganti plastik sekali pakai"', '"Mungkin tahun depan"', '"Tidak terjadi apa-apa"'],
      },
      answer: 1,
      explanation: {
        en: 'Specific counts make impact clear, honest, and easy for mentors to understand.',
        id: 'Angka yang spesifik membuat dampak terlihat jelas, jujur, dan mudah dipahami.',
      },
    },
  ],

  'lead-peer-circle': [
    {
      id: 'q1',
      prompt: {
        en: 'You are hosting a 20-minute online cultural exchange with two schools. What helps start the session smoothly?',
        id: 'Kamu memandu sesi tukar budaya daring 20 menit antar dua sekolah. Apa yang membantu sesi dimulai dengan hangat?',
      },
      options: {
        en: ['Skip introductions completely', 'Start with a short bilingual icebreaker so everyone feels included', 'Talk nonstop for 20 minutes', 'Keep the agenda hidden'],
        id: ['Langsung melewati perkenalan', 'Buka dengan icebreaker singkat dua bahasa agar semua merasa dilibatkan', 'Bicara sendiri selama 20 menit', 'Menyembunyikan susunan acara'],
      },
      answer: 1,
      explanation: {
        en: 'A brief bilingual icebreaker bridges language gaps and eases nervousness.',
        id: 'Icebreaker singkat dua bahasa membantu mencairkan suasana dan menjembatani perbedaan bahasa.',
      },
    },
    {
      id: 'q2',
      prompt: {
        en: 'Why is assigning a Timekeeper helpful in a short group session?',
        id: 'Mengapa peran Pengatur Waktu (Timekeeper) membantu dalam sesi singkat?',
      },
      options: {
        en: ['To interrupt speakers rudely', 'To ensure every school gets fair time to share and answer questions', 'To end the meeting before anyone speaks', 'To mute everyone permanently'],
        id: ['Untuk memotong pembicaraan dengan kasar', 'Agar setiap sekolah mendapat waktu berbagi dan tanya jawab secara adil', 'Mengakhiri rapat sebelum dimulai', 'Membisukan semua peserta selamanya'],
      },
      answer: 1,
      explanation: {
        en: 'Timekeeping protects balanced participation and keeps the session focused.',
        id: 'Pengaturan waktu menjaga partisipasi tetap seimbang dan acara berjalan fokus.',
      },
    },
    {
      id: 'q3',
      prompt: {
        en: 'What should a Note-taker record during a cultural sharing call?',
        id: 'Apa yang sebaiknya dicatat oleh Notulen selama sesi berbagi budaya?',
      },
      options: {
        en: ['Every participant’s private password', 'Key takeaways, shared phrases, and follow-up ideas', 'Random emojis only', 'Nothing at all'],
        id: ['Kata sandi pribadi peserta', 'Poin penting, ungkapan yang dibagikan, dan ide tindak lanjut', 'Hanya emoji acak', 'Tidak mencatat apa pun'],
      },
      answer: 1,
      explanation: {
        en: 'Concise notes let absent teammates learn from the exchange too.',
        id: 'Catatan ringkas membantu anggota yang berhalangan hadir ikut belajar dari sesi tersebut.',
      },
    },
    {
      id: 'q4',
      prompt: {
        en: 'A participant hesitates because English is not their first language. How should the host react?',
        id: 'Seorang peserta ragu berbicara karena bahasa Inggris bukan bahasa utamanya. Bagaimana sikap pembawa acara yang tepat?',
      },
      options: {
        en: ['Rush them to speak faster', 'Offer patience, simple phrasing, or invite them to type in chat', 'Skip their turn', 'Laugh at their pronunciation'],
        id: ['Menyuruhnya berbicara lebih cepat', 'Memberi waktu dengan sabar, kalimat sederhana, atau opsi menulis di chat', 'Melewati gilirannya', 'Menertawakan pelafalannya'],
      },
      answer: 1,
      explanation: {
        en: 'Flexible, patient hosting empowers cross-language learners to participate with confidence.',
        id: 'Sikap sabar dan fleksibel memberi rasa aman bagi peserta lintas bahasa untuk percaya diri.',
      },
    },
  ],
}

const additionalMissionQuizzes = {
  'lang-japan-dialects': [
    ['q5', 'What is “shōgatsu” in Japan?', 'Apa itu “shōgatsu” di Jepang?', ['The Japanese New Year period', 'A spring harvest dance', 'A summer sea festival', 'A regional noodle dish'], ['Periode Tahun Baru Jepang', 'Tarian panen musim semi', 'Festival laut musim panas', 'Hidangan mi daerah'], 0, 'Shōgatsu is the Japanese New Year holiday period, often marked with family and shrine visits.', 'Shōgatsu adalah periode libur Tahun Baru Jepang yang sering diisi dengan waktu bersama keluarga dan kunjungan ke kuil.'],
    ['q6', 'What are osechi ryōri?', 'Apa itu osechi ryōri?', ['Foods traditionally prepared for the New Year', 'A kind of summer raincoat', 'A style of regional calligraphy', 'A spring flower viewing party'], ['Hidangan yang secara tradisional disiapkan untuk Tahun Baru', 'Jenis jas hujan musim panas', 'Gaya kaligrafi daerah', 'Pesta melihat bunga musim semi'], 0, 'Osechi ryōri are assorted foods prepared for the Japanese New Year.', 'Osechi ryōri adalah aneka hidangan yang disiapkan untuk Tahun Baru Jepang.'],
    ['q7', 'What does “ookini” mean in the Kansai dialect?', 'Apa arti “ookini” dalam dialek Kansai?', ['Thank you', 'Good night', 'Very cold', 'Welcome home'], ['Terima kasih', 'Selamat malam', 'Sangat dingin', 'Selamat datang di rumah'], 0, '“Ookini” is a Kansai expression commonly used to say thank you.', '“Ookini” adalah ungkapan Kansai yang umum digunakan untuk mengucapkan terima kasih.'],
    ['q8', 'Which area is most closely associated with Kansai Japanese?', 'Wilayah mana yang paling erat dikaitkan dengan bahasa Jepang Kansai?', ['Western Japan, including Osaka and Kyoto', 'Northern Hokkaido only', 'Okinawa’s Yaeyama Islands only', 'The Tokyo metropolitan area only'], ['Jepang bagian barat, termasuk Osaka dan Kyoto', 'Hanya Hokkaido bagian utara', 'Hanya Kepulauan Yaeyama di Okinawa', 'Hanya wilayah metropolitan Tokyo'], 0, 'Kansai speech is associated with western Japan, including cities such as Osaka and Kyoto.', 'Ragam tutur Kansai berkaitan dengan Jepang bagian barat, termasuk kota seperti Osaka dan Kyoto.'],
  ],
  'lang-china-tones': [
    ['q5', 'What was the Forbidden City in Beijing historically used as?', 'Untuk apa Kota Terlarang di Beijing digunakan secara historis?', ['The imperial palace of Chinese emperors', 'A coastal trading port', 'A Buddhist cave complex', 'A modern railway station'], ['Istana kekaisaran para kaisar Tiongkok', 'Pelabuhan perdagangan pesisir', 'Kompleks gua Buddha', 'Stasiun kereta modern'], 0, 'The Forbidden City served as the imperial palace for many Chinese dynasties.', 'Kota Terlarang berfungsi sebagai istana kekaisaran bagi beberapa dinasti Tiongkok.'],
    ['q6', 'Which historical figure is traditionally remembered during the Dragon Boat Festival?', 'Tokoh sejarah mana yang secara tradisional dikenang saat Festival Perahu Naga?', ['The poet Qu Yuan', 'The explorer Zheng He', 'The philosopher Laozi', 'The emperor Qin Shi Huang'], ['Penyair Qu Yuan', 'Penjelajah Zheng He', 'Filsuf Laozi', 'Kaisar Qin Shi Huang'], 0, 'The festival is widely associated with remembrance of the poet Qu Yuan.', 'Festival ini banyak dikaitkan dengan peringatan terhadap penyair Qu Yuan.'],
    ['q7', 'Which regional variety is associated with Shanghai?', 'Ragam bahasa daerah mana yang berkaitan dengan Shanghai?', ['Shanghainese', 'Cantonese', 'Sichuanese', 'Hokkien from Fujian'], ['Bahasa Shanghai', 'Bahasa Kanton', 'Bahasa Sichuan', 'Hokkien dari Fujian'], 0, 'Shanghainese is a regional variety associated with Shanghai and the surrounding area.', 'Bahasa Shanghai adalah ragam daerah yang berkaitan dengan Shanghai dan wilayah sekitarnya.'],
    ['q8', 'Which regional variety is associated with Sichuan?', 'Ragam bahasa daerah mana yang berkaitan dengan Sichuan?', ['Sichuanese', 'Cantonese', 'Shanghainese', 'Hakka from Guangdong'], ['Bahasa Sichuan', 'Bahasa Kanton', 'Bahasa Shanghai', 'Hakka dari Guangdong'], 0, 'Sichuanese is a regional variety associated with Sichuan in southwestern China.', 'Bahasa Sichuan adalah ragam daerah yang berkaitan dengan Sichuan di Tiongkok barat daya.'],
  ],
  'lang-korea-hangul': [
    ['q5', 'What is Seollal?', 'Apa itu Seollal?', ['Korean Lunar New Year', 'A summer harvest dance', 'A spring lantern parade', 'A traditional Korean house'], ['Tahun Baru Imlek Korea', 'Tarian panen musim panas', 'Parade lampion musim semi', 'Rumah tradisional Korea'], 0, 'Seollal is the Korean Lunar New Year, a major holiday often marked with family gatherings and customs.', 'Seollal adalah Tahun Baru Imlek Korea, hari raya penting yang sering dirayakan dengan berkumpul bersama keluarga dan menjalankan tradisi.'],
    ['q6', 'What does “ondol” refer to in traditional Korean homes?', 'Apa yang dimaksud dengan “ondol” di rumah tradisional Korea?', ['A floor-heating system', 'A roof-tile pattern', 'A rice-cake dessert', 'A royal parade'], ['Sistem pemanas lantai', 'Pola genteng atap', 'Hidangan penutup kue beras', 'Parade kerajaan'], 0, 'Ondol is a traditional Korean underfloor heating system.', 'Ondol adalah sistem pemanas bawah lantai tradisional Korea.'],
    ['q7', 'What is a polite way to greet someone in Korean?', 'Apa cara sopan untuk menyapa seseorang dalam bahasa Korea?', ['안녕하세요 (annyeonghaseyo)', '안녕히 주무세요 (annyeonghi jumuseyo)', '잘 먹겠습니다 (jal meokgetseumnida)', '축하합니다 (chukahamnida)'], ['안녕하세요 (annyeonghaseyo)', '안녕히 주무세요 (annyeonghi jumuseyo)', '잘 먹겠습니다 (jal meokgetseumnida)', '축하합니다 (chukahamnida)'], 0, '“Annyeonghaseyo” is a common polite greeting meaning hello.', '“Annyeonghaseyo” adalah sapaan sopan yang umum dan berarti halo.'],
    ['q8', 'Why can speech sound different between Korean regions?', 'Mengapa tutur bahasa Korea dapat terdengar berbeda antarwilayah?', ['Regional pronunciation, vocabulary, and intonation vary', 'Each region has a separate alphabet', 'Korean has no informal expressions', 'Regional speech is used only in songs'], ['Pelafalan, kosakata, dan intonasi daerah bervariasi', 'Setiap daerah memiliki alfabet terpisah', 'Bahasa Korea tidak memiliki ungkapan informal', 'Ragam tutur daerah hanya digunakan dalam lagu'], 0, 'Local history and community use shape regional speech differences.', 'Sejarah lokal dan penggunaan komunitas membentuk perbedaan ragam tutur daerah.'],
  ],
  'lang-america-dialects': [
    ['q5', 'Which U.S. holiday is commonly associated with a shared meal on the fourth Thursday of November?', 'Hari libur Amerika Serikat apa yang umum dikaitkan dengan makan bersama pada Kamis keempat bulan November?', ['Thanksgiving', 'Independence Day', 'Memorial Day', 'Labor Day'], ['Thanksgiving', 'Hari Kemerdekaan', 'Memorial Day', 'Hari Buruh'], 0, 'Thanksgiving is commonly observed with family or community meals, though traditions vary.', 'Thanksgiving umum dirayakan dengan makan bersama keluarga atau komunitas, meskipun tradisinya berbeda-beda.'],
    ['q6', 'In which California city is the Coachella Valley Music and Arts Festival held?', 'Di kota California mana Coachella Valley Music and Arts Festival diselenggarakan?', ['Indio', 'Sacramento', 'San Francisco', 'San Diego'], ['Indio', 'Sacramento', 'San Francisco', 'San Diego'], 0, 'The festival takes place in Indio in California’s Coachella Valley.', 'Festival ini berlangsung di Indio, di Coachella Valley, California.'],
    ['q7', 'What does “ope” often express in a Midwestern example?', 'Apa yang sering diungkapkan oleh “ope” dalam contoh dari Midwest?', ['A brief reaction when noticing or navigating a small mishap', 'A formal welcome', 'A question about directions', 'A name for a local dish'], ['Reaksi singkat saat menyadari atau mengatasi kejadian kecil', 'Sambutan formal', 'Pertanyaan tentang arah', 'Nama hidangan lokal'], 0, '“Ope” is a conversational interjection heard in some Midwestern contexts.', '“Ope” adalah seruan percakapan yang terdengar dalam sebagian konteks di Midwest.'],
    ['q8', 'What is important when learning U.S. regional expressions?', 'Apa hal penting saat mempelajari ungkapan daerah di Amerika Serikat?', ['Expressions vary and do not represent every person in a region', 'Everyone in a state speaks exactly alike', 'Regional phrases are always formal', 'One phrase describes all of American English'], ['Ungkapan bervariasi dan tidak mewakili semua orang di suatu wilayah', 'Semua orang di satu negara bagian berbicara persis sama', 'Ungkapan daerah selalu formal', 'Satu ungkapan menggambarkan seluruh bahasa Inggris Amerika'], 0, 'Regional speech varies within communities and between individual speakers.', 'Ragam tutur daerah berbeda di dalam komunitas maupun antarpenutur.'],
  ],
  'lang-australia-expressions': [
    ['q5', 'Which spelling is standard in Australian English?', 'Ejaan mana yang digunakan dalam bahasa Inggris Australia?', ['Colour', 'Color', 'Colore', 'Koulour'], ['Colour', 'Color', 'Colore', 'Koulour'], 0, 'Australian English generally uses British-influenced spellings such as “colour.”', 'Bahasa Inggris Australia umumnya menggunakan ejaan yang dipengaruhi bahasa Inggris Britania, seperti “colour.”'],
    ['q6', 'What does “G’day” commonly mean?', 'Apa arti umum “G’day”?', ['Hello / good day', 'Good night', 'Thank you very much', 'See you next year'], ['Halo / selamat siang', 'Selamat malam', 'Terima kasih banyak', 'Sampai jumpa tahun depan'], 0, '“G’day” is a familiar informal greeting formed from “good day.”', '“G’day” adalah sapaan informal yang berasal dari “good day.”'],
    ['q7', 'What does it mean to say Australian English includes many accents and local ways of speaking?', 'Apa maksudnya bahasa Inggris Australia memiliki banyak aksen dan cara tutur setempat?', ['There is variation between speakers and communities', 'Everyone speaks with one identical accent', 'Only spelling changes between regions', 'Regional speech is limited to one city'], ['Ada variasi di antara penutur dan komunitas', 'Semua orang memiliki aksen yang sama persis', 'Hanya ejaan yang berbeda antarwilayah', 'Ragam tutur daerah hanya ada di satu kota'], 0, 'Australian English is diverse; no single accent or expression represents every speaker.', 'Bahasa Inggris Australia beragam; tidak ada satu aksen atau ungkapan yang mewakili semua penutur.'],
    ['q8', 'Which statement about Aboriginal and Torres Strait Islander languages is accurate?', 'Pernyataan mana tentang bahasa masyarakat Aborigin dan Penduduk Kepulauan Selat Torres yang tepat?', ['Hundreds of distinct languages are spoken across communities', 'They are all one dialect of Australian English', 'They are used only in historical records', 'They are all mutually identical'], ['Ratusan bahasa berbeda dituturkan di berbagai komunitas', 'Semuanya satu dialek bahasa Inggris Australia', 'Hanya digunakan dalam catatan sejarah', 'Semuanya identik satu sama lain'], 0, 'Australia is home to hundreds of Aboriginal and Torres Strait Islander languages as well as English.', 'Australia memiliki ratusan bahasa Aborigin dan Penduduk Kepulauan Selat Torres, selain bahasa Inggris.'],
  ],
  'lang-indonesia-regional-languages': [
    ['q5', 'Which language is widely spoken in Central Java?', 'Bahasa apa yang banyak dituturkan di Jawa Tengah?', ['Javanese', 'Balinese', 'Minangkabau', 'Papuan Malay'], ['Bahasa Jawa', 'Bahasa Bali', 'Bahasa Minangkabau', 'Bahasa Melayu Papua'], 0, 'Javanese is widely spoken across Central and East Java, alongside Indonesian.', 'Bahasa Jawa banyak dituturkan di Jawa Tengah dan Jawa Timur, berdampingan dengan bahasa Indonesia.'],
    ['q6', 'Which regional language is strongly associated with West Sumatra?', 'Bahasa daerah mana yang sangat berkaitan dengan Sumatra Barat?', ['Minangkabau', 'Sundanese', 'Balinese', 'Papuan Malay'], ['Bahasa Minangkabau', 'Bahasa Sunda', 'Bahasa Bali', 'Bahasa Melayu Papua'], 0, 'Minangkabau is spoken by communities in West Sumatra and beyond.', 'Bahasa Minangkabau dituturkan oleh komunitas di Sumatra Barat dan wilayah lainnya.'],
    ['q7', 'Which language is widely spoken on Bali alongside Indonesian?', 'Bahasa apa yang banyak dituturkan di Bali berdampingan dengan bahasa Indonesia?', ['Balinese', 'Javanese', 'Sundanese', 'Cantonese'], ['Bahasa Bali', 'Bahasa Jawa', 'Bahasa Sunda', 'Bahasa Kanton'], 0, 'Balinese is widely spoken on the island, alongside Indonesian and other languages.', 'Bahasa Bali banyak dituturkan di pulau tersebut, berdampingan dengan bahasa Indonesia dan bahasa lainnya.'],
    ['q8', 'How do many multilingual communities in Indonesia use regional languages?', 'Bagaimana banyak komunitas multilingual di Indonesia menggunakan bahasa daerah?', ['Alongside Indonesian in different settings', 'Only in written examinations', 'Instead of all other languages nationwide', 'Only when speaking to visitors'], ['Berdampingan dengan bahasa Indonesia dalam berbagai situasi', 'Hanya dalam ujian tertulis', 'Menggantikan semua bahasa lain di seluruh negeri', 'Hanya saat berbicara dengan pengunjung'], 0, 'Regional languages are part of daily life and are used alongside Indonesian in many communities.', 'Bahasa daerah menjadi bagian dari kehidupan sehari-hari dan digunakan bersama bahasa Indonesia di banyak komunitas.'],
  ],
  'lang-france-expressions': [
    ['q5', 'What does “à bientôt” mean?', 'Apa arti “à bientôt”?', ['See you soon', 'Good morning', 'Thank you', 'Excuse me'], ['Sampai jumpa lagi', 'Selamat pagi', 'Terima kasih', 'Permisi'], 0, '“À bientôt” is a friendly way to say “see you soon.”', '“À bientôt” adalah cara ramah untuk mengatakan “sampai jumpa lagi.”'],
    ['q6', 'What does the Breton greeting “Demat” mean?', 'Apa arti sapaan Breton “Demat”?', ['Hello / good day', 'Thank you', 'Goodbye', 'See you soon'], ['Halo / selamat siang', 'Terima kasih', 'Sampai jumpa', 'Sampai jumpa lagi'], 0, '“Demat” is a Breton greeting used to say hello or good day.', '“Demat” adalah sapaan dalam bahasa Breton untuk mengatakan halo atau selamat siang.'],
    ['q7', 'What does the Picard phrase “Ch’est biau” mean?', 'Apa arti ungkapan Picard “Ch’est biau”?', ['It is beautiful', 'Good morning', 'Thank you', 'See you soon'], ['Ini indah', 'Selamat pagi', 'Terima kasih', 'Sampai jumpa lagi'], 0, '“Ch’est biau” is a Picard expression meaning “It’s beautiful.”', '“Ch’est biau” adalah ungkapan Picard yang berarti “Ini indah.”'],
    ['q8', 'What does the Alsatian greeting “Güete Morge” mean?', 'Apa arti sapaan Alsatian “Güete Morge”?', ['Good morning', 'Good evening', 'Thank you', 'How are you?'], ['Selamat pagi', 'Selamat malam', 'Terima kasih', 'Apa kabar?'], 0, '“Güete Morge” is a morning greeting in Alsatian.', '“Güete Morge” adalah sapaan pagi dalam bahasa Alsatian.'],
  ],
  'lang-brazil-expressions': [
    ['q5', 'What does “obrigado” generally mean in Brazilian Portuguese?', 'Apa arti umum “obrigado” dalam bahasa Portugis Brasil?', ['Thank you', 'Good morning', 'See you later', 'Excuse me'], ['Terima kasih', 'Selamat pagi', 'Sampai jumpa', 'Permisi'], 0, '“Obrigado” is a common way to say thank you; forms can vary with the speaker.', '“Obrigado” adalah cara umum untuk mengucapkan terima kasih; bentuknya dapat berbeda menurut penutur.'],
    ['q6', 'In the Caipira example “Ocê vai pra roça hoje?”, what is the speaker asking?', 'Dalam contoh Caipira “Ocê vai pra roça hoje?”, apa yang ditanyakan penutur?', ['Are you going to the countryside today?', 'Would you like some breakfast?', 'Is the bus arriving now?', 'Are you visiting the coast tomorrow?'], ['Apakah kamu akan pergi ke pedesaan hari ini?', 'Apakah kamu mau sarapan?', 'Apakah bus tiba sekarang?', 'Apakah besok kamu mengunjungi pantai?'], 0, 'The phrase is an informal question about going to the countryside or farm that day.', 'Ungkapan tersebut adalah pertanyaan informal tentang pergi ke pedesaan atau pertanian hari itu.'],
    ['q7', 'Which pronunciation feature is noted in some Carioca Portuguese speech?', 'Ciri pelafalan apa yang disebutkan pada sebagian ragam bahasa Portugis Carioca?', ['An “sh” sound for “s” in certain positions', 'Every “r” is silent', 'All vowels are nasalized', 'Words are spoken without consonants'], ['Bunyi “sh” untuk “s” pada posisi tertentu', 'Setiap “r” tidak diucapkan', 'Semua vokal dinasalkan', 'Kata diucapkan tanpa konsonan'], 0, 'Some Carioca varieties use a “sh”-like sound for “s” in certain positions, though speakers vary.', 'Sebagian ragam Carioca menggunakan bunyi seperti “sh” untuk “s” pada posisi tertentu, tetapi penutur bervariasi.'],
    ['q8', 'What should learners keep in mind about Brazilian Portuguese expressions?', 'Apa yang perlu diingat saat mempelajari ungkapan bahasa Portugis Brasil?', ['Pronunciation and vocabulary vary across regions and speakers', 'Every region uses exactly the same expressions', 'Informal phrases are always appropriate in formal settings', 'Brazilian Portuguese has no regional varieties'], ['Pelafalan dan kosakata bervariasi antarwilayah dan penutur', 'Setiap wilayah menggunakan ungkapan yang persis sama', 'Ungkapan informal selalu sesuai dalam situasi formal', 'Bahasa Portugis Brasil tidak memiliki ragam daerah'], 0, 'Brazilian Portuguese varies regionally, and usage depends on speaker and context.', 'Bahasa Portugis Brasil bervariasi menurut daerah dan penggunaannya bergantung pada penutur serta konteks.'],
  ],
  'lang-morocco-regional-voices': [
    ['q5', 'In which settings is French also widely used in Morocco?', 'Dalam lingkungan apa bahasa Prancis juga banyak digunakan di Maroko?', ['Education, business, and administration', 'Only at family meals', 'Only in Amazigh songs', 'Only in rural markets'], ['Pendidikan, bisnis, dan administrasi', 'Hanya saat makan bersama keluarga', 'Hanya dalam lagu Amazigh', 'Hanya di pasar pedesaan'], 0, 'French is widely used in some educational, business, and administrative contexts.', 'Bahasa Prancis banyak digunakan dalam sejumlah konteks pendidikan, bisnis, dan administrasi.'],
    ['q6', 'Which script is especially associated with writing Amazigh languages in Morocco?', 'Aksara mana yang khusus berkaitan dengan penulisan bahasa Amazigh di Maroko?', ['Tifinagh', 'Hangul', 'Kana', 'Devanagari'], ['Tifinagh', 'Hangeul', 'Kana', 'Devanagari'], 0, 'Tifinagh is used to write Amazigh; Latin and Arabic scripts also appear in different contexts.', 'Tifinagh digunakan untuk menulis bahasa Amazigh; alfabet Latin dan Arab juga digunakan dalam konteks berbeda.'],
    ['q7', 'Where is Tarifit spoken?', 'Di mana bahasa Tarifit dituturkan?', ['The Rif region in northern Morocco', 'The Amazon basin', 'Central Paris', 'The Atlas foothills of Japan'], ['Wilayah Rif di Maroko utara', 'Cekungan Amazon', 'Pusat kota Paris', 'Kaki Pegunungan Atlas di Jepang'], 0, 'Tarifit is spoken in the Rif region, with local forms across communities.', 'Tarifit dituturkan di wilayah Rif dengan bentuk lokal yang berbeda antar komunitas.'],
    ['q8', 'Where is Tachelhit spoken?', 'Di mana bahasa Tachelhit dituturkan?', ['Southwestern Morocco and the Souss region', 'The Rif region only', 'Central Paris', 'The Amazon basin'], ['Maroko barat daya dan wilayah Souss', 'Hanya wilayah Rif', 'Pusat kota Paris', 'Cekungan Amazon'], 0, 'Tachelhit is an Amazigh language spoken across southwestern Morocco, including the Souss region.', 'Tachelhit adalah bahasa Amazigh yang dituturkan di Maroko barat daya, termasuk wilayah Souss.'],
  ],
  'cult-japan-seasons': [
    ['q5', 'What is “shōgatsu” in Japan?', 'Apa itu “shōgatsu” di Jepang?', ['The Japanese New Year period', 'A spring harvest dance', 'A summer sea festival', 'A regional noodle dish'], ['Periode Tahun Baru Jepang', 'Tarian panen musim semi', 'Festival laut musim panas', 'Hidangan mi daerah'], 0, 'Shōgatsu is the Japanese New Year holiday period, often marked with family and shrine visits.', 'Shōgatsu adalah periode libur Tahun Baru Jepang yang sering diisi dengan waktu bersama keluarga dan kunjungan ke kuil.'],
    ['q6', 'What are osechi ryōri?', 'Apa itu osechi ryōri?', ['Foods traditionally prepared for the New Year', 'A kind of summer raincoat', 'A style of regional calligraphy', 'A spring flower viewing party'], ['Hidangan yang secara tradisional disiapkan untuk Tahun Baru', 'Jenis jas hujan musim panas', 'Gaya kaligrafi daerah', 'Pesta melihat bunga musim semi'], 0, 'Osechi ryōri are assorted foods prepared for the Japanese New Year.', 'Osechi ryōri adalah aneka hidangan yang disiapkan untuk Tahun Baru Jepang.'],
    ['q7', 'What does the Tanabata festival celebrate in Japanese tradition?', 'Apa yang dirayakan dalam tradisi festival Tanabata di Jepang?', ['The meeting of the star-crossed figures Orihime and Hikoboshi', 'The start of the rice-planting season', 'The founding of Kyoto', 'The end of the winter monsoon'], ['Pertemuan dua tokoh bintang, Orihime dan Hikoboshi', 'Awal musim tanam padi', 'Pendirian Kyoto', 'Akhir angin musim dingin'], 0, 'Tanabata is associated with the story of Orihime and Hikoboshi, represented by stars.', 'Tanabata berkaitan dengan kisah Orihime dan Hikoboshi yang dilambangkan oleh bintang.'],
    ['q8', 'Why do seasonal traditions differ across Japan?', 'Mengapa tradisi musiman berbeda di berbagai wilayah Jepang?', ['Local climate and community customs shape celebrations', 'Every area has the same climate', 'Seasons are not reflected in Japanese culture', 'Only national holidays are celebrated'], ['Iklim setempat dan adat komunitas membentuk perayaan', 'Semua wilayah memiliki iklim yang sama', 'Musim tidak tercermin dalam budaya Jepang', 'Hanya hari libur nasional yang dirayakan'], 0, 'Japan’s regional climates and local histories shape how communities mark the seasons.', 'Iklim daerah dan sejarah lokal Jepang membentuk cara komunitas menyambut musim.'],
  ],
  'cult-china-heritage': [
    ['q5', 'What was the Forbidden City in Beijing historically used as?', 'Untuk apa Kota Terlarang di Beijing digunakan secara historis?', ['The imperial palace of Chinese emperors', 'A coastal trading port', 'A Buddhist cave complex', 'A modern railway station'], ['Istana kekaisaran para kaisar Tiongkok', 'Pelabuhan perdagangan pesisir', 'Kompleks gua Buddha', 'Stasiun kereta modern'], 0, 'The Forbidden City served as the imperial palace for many Chinese dynasties.', 'Kota Terlarang berfungsi sebagai istana kekaisaran bagi beberapa dinasti Tiongkok.'],
    ['q6', 'Which historical figure is traditionally remembered during the Dragon Boat Festival?', 'Tokoh sejarah mana yang secara tradisional dikenang saat Festival Perahu Naga?', ['The poet Qu Yuan', 'The explorer Zheng He', 'The philosopher Laozi', 'The emperor Qin Shi Huang'], ['Penyair Qu Yuan', 'Penjelajah Zheng He', 'Filsuf Laozi', 'Kaisar Qin Shi Huang'], 0, 'The festival is widely associated with remembrance of the poet Qu Yuan.', 'Festival ini banyak dikaitkan dengan peringatan terhadap penyair Qu Yuan.'],
    ['q7', 'Which food is traditionally eaten during Lunar New Year in many Chinese communities?', 'Makanan apa yang secara tradisional disantap saat Tahun Baru Imlek di banyak komunitas Tionghoa?', ['Jiaozi (dumplings)', 'Croissants', 'Feijoada', 'Lamingtons'], ['Jiaozi (pangsit)', 'Croissant', 'Feijoada', 'Lamington'], 0, 'Jiaozi are associated with Lunar New Year meals in many northern Chinese communities.', 'Jiaozi dikaitkan dengan hidangan Tahun Baru Imlek di banyak komunitas Tiongkok utara.'],
    ['q8', 'What can regional cuisines reveal about China?', 'Apa yang dapat diungkapkan kuliner daerah tentang Tiongkok?', ['Geography and local ingredients influence food traditions', 'Every province has identical dishes', 'Food traditions never change', 'Cuisine is unrelated to local communities'], ['Geografi dan bahan lokal memengaruhi tradisi kuliner', 'Setiap provinsi memiliki hidangan yang identik', 'Tradisi kuliner tidak pernah berubah', 'Kuliner tidak terkait dengan komunitas lokal'], 0, 'Regional ingredients and histories contribute to China’s diverse food traditions.', 'Bahan dan sejarah daerah turut membentuk keragaman tradisi kuliner Tiongkok.'],
  ],
  'cult-korea-living': [
    ['q5', 'What is Seollal?', 'Apa itu Seollal?', ['Korean Lunar New Year', 'A summer harvest dance', 'A spring lantern parade', 'A traditional Korean house'], ['Tahun Baru Imlek Korea', 'Tarian panen musim panas', 'Parade lampion musim semi', 'Rumah tradisional Korea'], 0, 'Seollal is the Korean Lunar New Year, a major holiday often marked with family gatherings and customs.', 'Seollal adalah Tahun Baru Imlek Korea, hari raya penting yang sering dirayakan dengan berkumpul bersama keluarga dan menjalankan tradisi.'],
    ['q6', 'What does “ondol” refer to in traditional Korean homes?', 'Apa yang dimaksud dengan “ondol” di rumah tradisional Korea?', ['A floor-heating system', 'A roof-tile pattern', 'A rice-cake dessert', 'A royal parade'], ['Sistem pemanas lantai', 'Pola genteng atap', 'Hidangan penutup kue beras', 'Parade kerajaan'], 0, 'Ondol is a traditional Korean underfloor heating system.', 'Ondol adalah sistem pemanas bawah lantai tradisional Korea.'],
    ['q7', 'What is a common base ingredient in kimchi?', 'Apa bahan dasar umum dalam kimchi?', ['Fermented vegetables, often napa cabbage or radish', 'Wheat pastry and cream', 'Black beans and cassava', 'Rice noodles and coconut'], ['Sayuran fermentasi, sering berupa sawi putih atau lobak', 'Pastri gandum dan krim', 'Kacang hitam dan singkong', 'Mi beras dan kelapa'], 0, 'Kimchi is a family of fermented vegetable dishes with many regional and household variations.', 'Kimchi adalah kelompok hidangan sayuran fermentasi dengan banyak variasi daerah dan keluarga.'],
    ['q8', 'What is Chuseok?', 'Apa itu Chuseok?', ['A major Korean harvest and family holiday', 'A summer lantern festival in Japan', 'A Chinese writing system', 'A Korean palace building style'], ['Hari raya panen dan keluarga penting di Korea', 'Festival lampion musim panas di Jepang', 'Sistem tulisan Tiongkok', 'Gaya bangunan istana Korea'], 0, 'Chuseok is a major Korean holiday when many people visit family and share traditional foods.', 'Chuseok adalah hari raya penting Korea ketika banyak orang mengunjungi keluarga dan berbagi hidangan tradisional.'],
  ],
  'cult-america-festivals': [
    ['q5', 'Which U.S. holiday is commonly associated with a shared meal on the fourth Thursday of November?', 'Hari libur Amerika Serikat apa yang umum dikaitkan dengan makan bersama pada Kamis keempat bulan November?', ['Thanksgiving', 'Independence Day', 'Memorial Day', 'Labor Day'], ['Thanksgiving', 'Hari Kemerdekaan', 'Memorial Day', 'Hari Buruh'], 0, 'Thanksgiving is commonly observed with family or community meals, though traditions vary.', 'Thanksgiving umum dirayakan dengan makan bersama keluarga atau komunitas, meskipun tradisinya berbeda-beda.'],
    ['q6', 'In which California city is the Coachella Valley Music and Arts Festival held?', 'Di kota California mana Coachella Valley Music and Arts Festival diselenggarakan?', ['Indio', 'Sacramento', 'San Francisco', 'San Diego'], ['Indio', 'Sacramento', 'San Francisco', 'San Diego'], 0, 'The festival takes place in Indio in California’s Coachella Valley.', 'Festival ini berlangsung di Indio, di Coachella Valley, California.'],
    ['q7', 'What is a “krewe” in New Orleans Mardi Gras?', 'Apa yang dimaksud dengan “krewe” dalam Mardi Gras di New Orleans?', ['An organization that plans or participates in parades and celebrations', 'A type of jazz instrument', 'A special parade route', 'A traditional dessert'], ['Organisasi yang merencanakan atau ikut serta dalam parade dan perayaan', 'Jenis alat musik jazz', 'Rute parade khusus', 'Hidangan penutup tradisional'], 0, 'Krewes are organizations involved in organizing Mardi Gras parades and events.', 'Krewe adalah organisasi yang terlibat dalam penyelenggaraan parade dan acara Mardi Gras.'],
    ['q8', 'Why do U.S. festivals vary from place to place?', 'Mengapa festival di Amerika Serikat berbeda antarwilayah?', ['Local histories and communities shape celebrations', 'Every community follows one identical festival calendar', 'Festivals only occur in national parks', 'Regional traditions do not influence celebrations'], ['Sejarah lokal dan komunitas membentuk perayaan', 'Semua komunitas mengikuti kalender festival yang sama persis', 'Festival hanya berlangsung di taman nasional', 'Tradisi daerah tidak memengaruhi perayaan'], 0, 'Community traditions and local histories give festivals distinct regional character.', 'Tradisi komunitas dan sejarah lokal memberi festival ciri khas daerah.'],
  ],
  'cult-australia-heritage': [
    ['q5', 'Which ecosystem stretches along Queensland’s coast?', 'Ekosistem apa yang membentang di sepanjang pesisir Queensland?', ['The Great Barrier Reef', 'The Daintree Desert', 'The Red Centre wetlands', 'The Twelve Apostles rainforest'], ['Great Barrier Reef', 'Gurun Daintree', 'Lahan basah Red Centre', 'Hutan hujan Twelve Apostles'], 0, 'The Great Barrier Reef is a vast coral reef ecosystem along Queensland.', 'Great Barrier Reef adalah ekosistem terumbu karang luas di sepanjang Queensland.'],
    ['q6', 'What is a lamington?', 'Apa itu lamington?', ['Sponge cake coated with chocolate and coconut', 'A savory meat pie', 'A fermented fish dish', 'A type of oat biscuit'], ['Kue bolu berlapis cokelat dan kelapa', 'Pai daging gurih', 'Hidangan ikan fermentasi', 'Jenis biskuit oat'], 0, 'Lamington is a sponge cake coated in chocolate icing and desiccated coconut.', 'Lamington adalah kue bolu berlapis cokelat dan kelapa parut.'],
    ['q7', 'What does Canberra’s National Multicultural Festival celebrate?', 'Apa yang dirayakan National Multicultural Festival di Canberra?', ['The city’s cultural diversity through food, music, dance, and community activities', 'The start of the horse-racing season only', 'A single regional language', 'The opening of the Great Barrier Reef'], ['Keberagaman budaya kota melalui kuliner, musik, tari, dan kegiatan komunitas', 'Hanya dimulainya musim pacuan kuda', 'Satu bahasa daerah', 'Pembukaan Great Barrier Reef'], 0, 'The festival brings communities together through performances, food, and cultural activities.', 'Festival ini mempertemukan komunitas melalui pertunjukan, kuliner, dan kegiatan budaya.'],
    ['q8', 'What is the visitor guidance for Uluṟu in the country guide?', 'Apa panduan bagi pengunjung Uluṟu dalam panduan negara?', ['Respect cultural guidance and do not climb Uluṟu', 'Remove stones as souvenirs', 'Camp on restricted sacred areas', 'Ignore Traditional Owner notices'], ['Hormati panduan budaya dan jangan mendaki Uluṟu', 'Mengambil batu sebagai suvenir', 'Berkemah di kawasan sakral terbatas', 'Mengabaikan informasi Pemilik Tradisional'], 0, 'The guide asks visitors to respect Anangu cultural guidance and not climb Uluṟu.', 'Panduan meminta pengunjung menghormati arahan budaya Anangu dan tidak mendaki Uluṟu.'],
  ],
  'cult-indonesia-heritage': [
    ['q5', 'What is batik traditionally made using?', 'Batik secara tradisional dibuat menggunakan apa?', ['Wax-resist dyeing on fabric', 'Carved stone blocks', 'Glass mosaic tiles', 'Woven metal thread only'], ['Pewarnaan kain dengan teknik perintang lilin', 'Balok batu ukir', 'Ubin mozaik kaca', 'Hanya benang logam tenun'], 0, 'Batik uses wax to resist dye and create patterns on fabric.', 'Batik menggunakan lilin untuk merintangi pewarna dan membentuk pola pada kain.'],
    ['q6', 'Where is Prambanan located?', 'Di mana Prambanan berada?', ['Central Java near Yogyakarta', 'West Sumatra', 'North Sulawesi', 'Papua'], ['Jawa Tengah dekat Yogyakarta', 'Sumatra Barat', 'Sulawesi Utara', 'Papua'], 0, 'Prambanan is a Hindu temple complex in Central Java near Yogyakarta.', 'Prambanan adalah kompleks candi Hindu di Jawa Tengah dekat Yogyakarta.'],
    ['q7', 'What is gamelan?', 'Apa itu gamelan?', ['An ensemble of traditional instruments, especially metallophones and gongs', 'A woven ceremonial cloth', 'A rice dish from Sumatra', 'A shadow-puppet character'], ['Ansambel alat musik tradisional, terutama metalofon dan gong', 'Kain upacara tenun', 'Hidangan nasi dari Sumatra', 'Tokoh wayang kulit'], 0, 'Gamelan is an ensemble tradition found in several Indonesian regions.', 'Gamelan adalah tradisi ansambel musik yang ditemukan di sejumlah wilayah Indonesia.'],
    ['q8', 'Why do Indonesian regional cuisines differ?', 'Mengapa kuliner daerah Indonesia berbeda-beda?', ['Local ingredients, histories, and cultural influences vary across the islands', 'Every island has the same climate and crops', 'Regional dishes are all recent imports', 'Cooking traditions are unrelated to communities'], ['Bahan lokal, sejarah, dan pengaruh budaya berbeda di berbagai pulau', 'Semua pulau memiliki iklim dan tanaman yang sama', 'Semua hidangan daerah merupakan impor baru', 'Tradisi memasak tidak terkait dengan komunitas'], 0, 'Indonesia’s islands and communities have distinct ingredients and food histories.', 'Pulau dan komunitas di Indonesia memiliki bahan serta sejarah kuliner yang khas.'],
  ],
  'cult-france-heritage': [
    ['q5', 'Which river flows through Paris?', 'Sungai apa yang mengalir melewati Paris?', ['The Seine', 'The Loire', 'The Rhône', 'The Garonne'], ['Seine', 'Loire', 'Rhône', 'Garonne'], 0, 'The Seine runs through Paris and is a defining feature of the city.', 'Sungai Seine mengalir melalui Paris dan menjadi ciri penting kota tersebut.'],
    ['q6', 'Which region is known for the Mont-Saint-Michel tidal island?', 'Wilayah mana yang dikenal dengan pulau pasang surut Mont-Saint-Michel?', ['Normandy', 'Provence', 'Alsace', 'Brittany'], ['Normandia', 'Provence', 'Alsace', 'Brittany'], 0, 'Mont-Saint-Michel is located in Normandy, near the border with Brittany.', 'Mont-Saint-Michel terletak di Normandia, dekat perbatasan Brittany.'],
    ['q7', 'What is a crêpe?', 'Apa itu crêpe?', ['A thin pancake associated with Brittany and popular across France', 'A baked bean stew', 'A type of French cheese cellar', 'A winter parade float'], ['Panekuk tipis yang berkaitan dengan Brittany dan populer di seluruh Prancis', 'Semur kacang panggang', 'Jenis ruang penyimpanan keju Prancis', 'Kendaraan hias parade musim dingin'], 0, 'Crêpes are thin pancakes with sweet or savory fillings and are strongly associated with Brittany.', 'Crêpe adalah panekuk tipis dengan isian manis atau gurih yang sangat berkaitan dengan Brittany.'],
    ['q8', 'What is the Fête de la Musique?', 'Apa itu Fête de la Musique?', ['A nationwide celebration of music held on 21 June', 'A winter food market in Normandy', 'A harvest parade in Provence', 'A yearly film award in Cannes'], ['Perayaan musik di seluruh negeri yang diadakan pada 21 Juni', 'Pasar makanan musim dingin di Normandia', 'Parade panen di Provence', 'Penghargaan film tahunan di Cannes'], 0, 'The Fête de la Musique takes place on 21 June, with performances in public spaces across France.', 'Fête de la Musique berlangsung pada 21 Juni dengan pertunjukan di ruang publik di seluruh Prancis.'],
  ],
  'cult-brazil-heritage': [
    ['q5', 'Which city is the capital of Brazil?', 'Apa ibu kota Brasil?', ['Brasília', 'Rio de Janeiro', 'Salvador', 'Manaus'], ['Brasília', 'Rio de Janeiro', 'Salvador', 'Manaus'], 0, 'Brasília became Brazil’s capital in 1960.', 'Brasília menjadi ibu kota Brasil pada 1960.'],
    ['q6', 'Which music and dance style is closely associated with Brazil’s Carnival?', 'Gaya musik dan tari apa yang erat kaitannya dengan Karnaval Brasil?', ['Samba', 'Flamenco', 'Waltz', 'Tango'], ['Samba', 'Flamenco', 'Waltz', 'Tango'], 0, 'Samba is central to many Brazilian Carnival celebrations, especially in Rio de Janeiro.', 'Samba menjadi bagian penting banyak perayaan Karnaval Brasil, terutama di Rio de Janeiro.'],
    ['q7', 'Which crop is a key ingredient in many Brazilian dishes such as pão de queijo?', 'Bahan pangan apa yang menjadi bahan penting dalam banyak hidangan Brasil seperti pão de queijo?', ['Cassava (manioc)', 'Buckwheat', 'Barley', 'Seaweed'], ['Singkong', 'Soba', 'Jelai', 'Rumput laut'], 0, 'Cassava and its starch are widely used in Brazilian cooking, including some pão de queijo recipes.', 'Singkong dan patinya banyak digunakan dalam masakan Brasil, termasuk beberapa resep pão de queijo.'],
    ['q8', 'What is one way Brazil’s geography shapes regional food traditions?', 'Apa salah satu cara geografi Brasil membentuk tradisi kuliner daerah?', ['Different regions draw on distinct local ingredients and environments', 'All regions grow the same crops', 'Coastal and inland foods are identical everywhere', 'Geography has no effect on ingredients'], ['Wilayah berbeda memanfaatkan bahan dan lingkungan lokal yang khas', 'Semua wilayah menanam tanaman yang sama', 'Makanan pesisir dan pedalaman identik di semua tempat', 'Geografi tidak berpengaruh pada bahan makanan'], 0, 'Brazil’s vast geography and regional communities contribute to varied cuisines.', 'Geografi Brasil yang luas dan komunitas daerah berkontribusi pada keragaman kuliner.'],
  ],
  'cult-morocco-heritage': [
    ['q5', 'Which Moroccan craft uses small cut tiles to form geometric mosaics?', 'Kerajinan Maroko apa yang menggunakan potongan ubin kecil untuk membentuk mozaik geometris?', ['Zellij', 'Origami', 'Frevo', 'Gamelan'], ['Zellij', 'Origami', 'Frevo', 'Gamelan'], 0, 'Zellij is a traditional mosaic tilework used in Moroccan architecture.', 'Zellij adalah seni mozaik ubin tradisional yang digunakan dalam arsitektur Maroko.'],
    ['q6', 'What is a tagine?', 'Apa itu tagine?', ['A slow-cooked stew and the conical pot often used to prepare it', 'A Moroccan woven carpet pattern only', 'A type of Amazigh alphabet', 'A coastal music festival'], ['Semur yang dimasak perlahan dan periuk kerucut yang sering digunakan untuk memasaknya', 'Hanya pola karpet tenun Maroko', 'Jenis alfabet Amazigh', 'Festival musik pesisir'], 0, 'Tagine commonly refers to a slow-cooked dish and its distinctive cooking vessel.', 'Tagine umumnya merujuk pada hidangan yang dimasak perlahan dan wadah masaknya yang khas.'],
    ['q7', 'Which coastal city hosts the Gnaoua World Music Festival?', 'Kota pesisir mana yang menjadi tuan rumah Gnaoua World Music Festival?', ['Essaouira', 'Fez', 'Rabat', 'Ouarzazate'], ['Essaouira', 'Fez', 'Rabat', 'Ouarzazate'], 0, 'The Gnaoua World Music Festival is held in Essaouira and highlights Gnaoua musical heritage.', 'Gnaoua World Music Festival diselenggarakan di Essaouira dan menyoroti warisan musik Gnaoua.'],
    ['q8', 'Which writing system is used for the Amazigh language Tamazight?', 'Sistem tulisan apa yang digunakan untuk bahasa Amazigh Tamazight?', ['Tifinagh (alongside Latin and Arabic scripts in different contexts)', 'Hangul only', 'Japanese kana', 'Cyrillic only'], ['Tifinagh (juga alfabet Latin dan Arab dalam konteks berbeda)', 'Hanya Hangeul', 'Kana Jepang', 'Hanya Sirilik'], 0, 'Tamazight is written in Tifinagh and may also appear in Latin or Arabic scripts.', 'Tamazight ditulis dengan Tifinagh dan juga dapat ditulis menggunakan alfabet Latin atau Arab.'],
  ],
}

for (const [missionId, rows] of Object.entries(additionalMissionQuizzes)) {
  missionQuizzes[missionId].push(
    ...rows.map(([
        id,
        promptEn,
        promptId,
        optionsEn,
        optionsId,
        answer,
        explanationEn,
        explanationId,
      ]) => {
        const answerIndex = Number(id.slice(1)) % 4
        const rotateOptions = (options) => [
          ...options.slice(4 - answerIndex),
          ...options.slice(0, 4 - answerIndex),
        ]
        return {
          id,
          prompt: { en: promptEn, id: promptId },
          options: {
            en: rotateOptions(optionsEn),
            id: rotateOptions(optionsId),
          },
          answer: (answer + answerIndex) % 4,
          explanation: { en: explanationEn, id: explanationId },
        }
      }),
  )
}

export function getQuizByMissionId(missionId) {
  return missionQuizzes[missionId] || []
}

export function getRandomQuizQuestions(missionId, count = QUIZ_QUESTIONS_PER_ATTEMPT) {
  const questions = [...getQuizByMissionId(missionId)]
  for (let index = questions.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[questions[index], questions[swapIndex]] = [questions[swapIndex], questions[index]]
  }
  return questions.slice(0, count)
}
