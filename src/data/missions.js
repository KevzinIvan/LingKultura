export const MISSION_CATEGORIES = ['language', 'culture']

export const CATEGORY_META = {
  language: { color: '#c4f36a', accent: 'rgba(196, 243, 106, 0.14)', border: 'rgba(196, 243, 106, 0.45)' },
  culture: { color: '#ff9d66', accent: 'rgba(255, 157, 102, 0.16)', border: 'rgba(255, 157, 102, 0.45)' },
}

export const missions = [
  // ================= LANGUAGE (5) =================
  {
    id: 'lang-japan-dialects',
    category: 'language',
    difficulty: 'easy',
    minutes: 15,
    points: 120,
    featured: true,
    stamp: {
      code: 'LANG-JP',
      region: 'JAPAN',
      color: '#c4f36a',
      icon: 'message',
      name: { en: 'Japanese Dialects', id: 'Dialek Jepang' },
    },
    resource: {
      path: '/dialects',
      label: { en: 'Japanese Dialects Guide', id: 'Panduan Dialek Jepang' },
    },
    title: {
      en: 'Compare Regional Japanese Dialects',
      id: 'Bandingkan Dialek Regional Jepang',
    },
    summary: {
      en: 'Explore LingKultura’s Japanese Dialects page to discover how everyday expressions change from Hokkaido to Okinawa.',
      id: 'Jelajahi halaman Dialek Jepang di LingKultura untuk melihat perbedaan ungkapan sehari-hari dari Hokkaido hingga Okinawa.',
    },
    objectives: {
      en: [
        'Recognize how region shapes tone, vocabulary, and everyday speech.',
        'Compare at least two informal dialect phrases with standard Japanese.',
        'Build confidence reading pronunciation guides across languages.',
      ],
      id: [
        'Memahami bagaimana wilayah memengaruhi nada dan kosakata sehari-hari.',
        'Membandingkan minimal dua ungkapan dialek dengan bahasa Jepang standar.',
        'Melatih kepercayaan diri membaca panduan pelafalan lintas bahasa.',
      ],
    },
    steps: {
      en: [
        'Open the Japanese Dialects Guide from the resource link.',
        'Browse at least two regions (e.g., Northern Japan and Western Japan).',
        'Practice saying one regional phrase out loud using the pronunciation guide.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Dialek Jepang melalui tautan materi di bawah.',
        'Telusuri minimal dua wilayah (misalnya Jepang Utara dan Jepang Barat).',
        'Latih pengucapan satu ungkapan daerah dengan panduan pelafalannya.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'lang-china-tones',
    category: 'language',
    difficulty: 'medium',
    minutes: 15,
    points: 140,
    featured: false,
    stamp: {
      code: 'LANG-CN',
      region: 'CHINA',
      color: '#c4f36a',
      icon: 'book',
      name: { en: 'Chinese Varieties', id: 'Ragam Dialek Tiongkok' },
    },
    resource: {
      path: '/country/china/dialects',
      label: { en: 'Chinese Dialects Guide', id: 'Panduan Dialek Tiongkok' },
    },
    title: {
      en: 'Discover Varieties of Chinese Speech',
      id: 'Kenali Ragam Dialek Tiongkok',
    },
    summary: {
      en: 'Visit China’s dialect section on LingKultura to see how shared writing connects speakers of diverse regional varieties.',
      id: 'Kunjungi bagian dialek Tiongkok di LingKultura untuk memahami bagaimana aksara bersama menghubungkan berbagai penutur daerah.',
    },
    objectives: {
      en: [
        'Differentiate between standard Mandarin and regional Chinese varieties.',
        'Appreciate linguistic diversity inside one country.',
        'Understand how Hanzi and Pinyin support reading across regions.',
      ],
      id: [
        'Membedakan bahasa Mandarin standar dengan ragam dialek daerah.',
        'Menghargai keragaman bahasa dalam satu negara.',
        'Memahami bagaimana Hanzi dan Pinyin membantu membaca lintas wilayah.',
      ],
    },
    steps: {
      en: [
        'Open the Chinese Dialects Guide linked below.',
        'Select two regional dialects and read their cultural background.',
        'Compare one local phrase with its meaning in English or Indonesian.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Dialek Tiongkok melalui tautan di bawah.',
        'Pilih dua dialek daerah dan baca latar belakang budayanya.',
        'Bandingkan satu ungkapan lokal dengan artinya dalam bahasa Indonesia atau Inggris.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'lang-korea-hangul',
    category: 'language',
    difficulty: 'easy',
    minutes: 12,
    points: 120,
    featured: true,
    stamp: {
      code: 'LANG-KR',
      region: 'KOREA',
      color: '#c4f36a',
      icon: 'feather',
      name: { en: 'Korean Satoori', id: 'Dialek Korea' },
    },
    resource: {
      path: '/country/korea/dialects',
      label: { en: 'Korean Dialects Guide', id: 'Panduan Dialek Korea' },
    },
    title: {
      en: 'Greet Friends in Regional Korean',
      id: 'Sapa Teman dalam Dialek Korea',
    },
    summary: {
      en: 'Learn polite Korean expressions and compare how regional satoori reflects warmth, humor, and local identity.',
      id: 'Pelajari ungkapan sopan bahasa Korea dan lihat bagaimana dialek daerah (satoori) mencerminkan keakraban dan identitas lokal.',
    },
    objectives: {
      en: [
        'Understand the difference between formal and regional expressions.',
        'Explore at least two Korean regions on LingKultura.',
        'Recognize Hangul and basic everyday Korean phrases.',
      ],
      id: [
        'Memahami perbedaan ungkapan formal dan ungkapan daerah.',
        'Menjelajahi minimal dua wilayah Korea di LingKultura.',
        'Mengenali Hangul dan ungkapan dasar bahasa Korea.',
      ],
    },
    steps: {
      en: [
        'Open the Korean Dialects Guide from the resource link.',
        'Check how greetings or everyday phrases shift by region.',
        'Practice the pronunciation of one Korean phrase.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Dialek Korea melalui tautan di bawah.',
        'Amati perubahan sapaan atau ungkapan sehari-hari di tiap wilayah.',
        'Latih pelafalan satu ungkapan bahasa Korea.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'lang-america-dialects',
    category: 'language',
    difficulty: 'easy',
    minutes: 15,
    points: 120,
    featured: false,
    stamp: {
      code: 'LANG-US',
      region: 'AMERICA',
      color: '#c4f36a',
      icon: 'message',
      name: { en: 'American English', id: 'Bahasa Inggris Amerika' },
    },
    resource: {
      path: '/country/america/dialects',
      label: {
        en: 'American English Regional Voices',
        id: 'Panduan Ragam Bahasa Inggris Amerika',
      },
    },
    title: {
      en: 'Explore Regional American English',
      id: 'Jelajahi Ragam Bahasa Inggris Amerika',
    },
    summary: {
      en: 'Listen to expressions from several parts of the United States and notice how regional speech varies across communities.',
      id: 'Dengarkan ungkapan dari berbagai wilayah Amerika Serikat dan amati keragaman tutur di setiap komunitas.',
    },
    objectives: {
      en: [
        'Compare expressions from at least two regional varieties of American English.',
        'Explain the meaning of a local expression in its example.',
        'Recognize that regional speech varies within communities and is not a rule for everyone.',
      ],
      id: [
        'Membandingkan ungkapan dari minimal dua ragam bahasa Inggris daerah di Amerika Serikat.',
        'Menjelaskan arti ungkapan lokal dari contohnya.',
        'Memahami bahwa ragam tutur berbeda di setiap komunitas dan tidak berlaku untuk semua orang.',
      ],
    },
    steps: {
      en: [
        'Open the American English Regional Voices guide below.',
        'Listen to examples from at least two regions.',
        'Compare a regional expression with its standard-English equivalent.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Ragam Bahasa Inggris Amerika melalui tautan di bawah.',
        'Dengarkan contoh dari minimal dua wilayah.',
        'Bandingkan ungkapan daerah dengan padanannya dalam bahasa Inggris standar.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'lang-indonesia-regional-languages',
    category: 'language',
    difficulty: 'easy',
    minutes: 15,
    points: 120,
    featured: false,
    stamp: {
      code: 'LANG-ID',
      region: 'INDONESIA',
      color: '#c4f36a',
      icon: 'message',
      name: { en: 'Regional Languages', id: 'Bahasa Daerah' },
    },
    resource: {
      path: '/country/indonesia/dialects',
      label: {
        en: 'Indonesia Regional Languages Guide',
        id: 'Panduan Bahasa Daerah Indonesia',
      },
    },
    title: {
      en: 'Explore Regional Languages Across Indonesia',
      id: 'Jelajahi Bahasa Daerah di Indonesia',
    },
    summary: {
      en: 'Explore examples from Indonesia’s regional languages and local Malay varieties, which are distinct from standard Indonesian.',
      id: 'Jelajahi contoh bahasa daerah dan ragam Melayu setempat di Indonesia yang berbeda dari bahasa Indonesia baku.',
    },
    objectives: {
      en: [
        'Recognize examples of distinct regional languages and local Malay varieties.',
        'Compare a regional phrase with its Indonesian equivalent.',
        'Understand how multilingual communities use regional languages alongside Indonesian.',
      ],
      id: [
        'Mengenali contoh bahasa daerah dan ragam Melayu setempat.',
        'Membandingkan ungkapan daerah dengan padanannya dalam bahasa Indonesia.',
        'Memahami penggunaan bahasa daerah berdampingan dengan bahasa Indonesia dalam masyarakat multilingual.',
      ],
    },
    steps: {
      en: [
        'Open the Indonesia Regional Languages guide below.',
        'Choose and listen to at least two regional examples.',
        'Read their meanings and Indonesian equivalents.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Bahasa Daerah Indonesia melalui tautan di bawah.',
        'Pilih dan dengarkan minimal dua contoh bahasa daerah.',
        'Baca arti dan padanannya dalam bahasa Indonesia.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },

  // ================= CULTURE (5) =================
  {
    id: 'cult-japan-seasons',
    category: 'culture',
    difficulty: 'easy',
    minutes: 15,
    points: 110,
    featured: true,
    stamp: {
      code: 'CULT-JP',
      region: 'JAPAN',
      color: '#ff9d66',
      icon: 'sun',
      name: { en: 'Japan Culture', id: 'Budaya Jepang' },
    },
    resource: {
      path: '/country/japan',
      label: { en: 'Japan Culture Guide', id: 'Panduan Budaya Jepang' },
    },
    title: {
      en: 'Explore Japan’s Festivals & Cuisine',
      id: 'Jelajahi Festival & Kuliner Jepang',
    },
    summary: {
      en: 'Travel through LingKultura’s Japan guide to discover seasonal traditions, historic landmarks, and dishes passed down through generations.',
      id: 'Telusuri halaman Jepang di LingKultura untuk mengenal tradisi musiman, landmark bersejarah, dan kuliner lintas generasi.',
    },
    objectives: {
      en: [
        'Connect seasonal changes with local festivals and food culture.',
        'Identify one historic landmark and its cultural story.',
        'Compare Japanese festival traditions with celebrations in your region.',
      ],
      id: [
        'Menghubungkan pergantian musim dengan festival dan kuliner setempat.',
        'Mengenali satu landmark bersejarah beserta kisah budayanya.',
        'Membandingkan tradisi festival Jepang dengan perayaan di daerah asalmu.',
      ],
    },
    steps: {
      en: [
        'Open the Japan Culture Guide below.',
        'Scroll through the Seasons and Landmarks galleries.',
        'Explore the Cuisine and Festivals sections to pick one favorite dish.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Budaya Jepang melalui tautan di bawah.',
        'Telusuri galeri Musim dan Landmark.',
        'Baca bagian Kuliner dan Festival lalu pilih satu hidangan favoritmu.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'cult-china-heritage',
    category: 'culture',
    difficulty: 'medium',
    minutes: 18,
    points: 150,
    featured: false,
    stamp: {
      code: 'CULT-CN',
      region: 'CHINA',
      color: '#ff9d66',
      icon: 'compass',
      name: { en: 'China Heritage', id: 'Warisan Tiongkok' },
    },
    resource: {
      path: '/country/china',
      label: { en: 'China Culture Guide', id: 'Panduan Budaya Tiongkok' },
    },
    title: {
      en: 'Discover Chinese Cultural Highlights',
      id: 'Kenali Sorotan Budaya Tiongkok',
    },
    summary: {
      en: 'Investigate China’s historic landmarks, regional cuisine, and vibrant festivals such as Lunar New Year and the Lantern Festival.',
      id: 'Pelajari landmark bersejarah, kuliner daerah, serta festival Tiongkok seperti Tahun Baru Imlek dan Festival Lampion.',
    },
    objectives: {
      en: [
        'Identify iconic landmarks and traditional festivals across China.',
        'Explore diverse regions beyond a single stereotype.',
        'Appreciate the role of shared meals in family and community life.',
      ],
      id: [
        'Mengenali landmark ikonik dan festival tradisional Tiongkok.',
        'Mengenal sisi budaya yang beragam dari satu negara.',
        'Memahami peran makan bersama dalam kehidupan keluarga dan komunitas.',
      ],
    },
    steps: {
      en: [
        'Open the China Culture Guide linked below.',
        'Select one landmark, one traditional dish, and one festival.',
        'Read the short description of each to understand its meaning.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Budaya Tiongkok melalui tautan di bawah.',
        'Pilih satu landmark, satu hidangan tradisional, dan satu festival.',
        'Baca deskripsi singkat masing-masing untuk memahami maknanya.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'cult-korea-living',
    category: 'culture',
    difficulty: 'medium',
    minutes: 18,
    points: 150,
    featured: false,
    stamp: {
      code: 'CULT-KR',
      region: 'KOREA',
      color: '#ff9d66',
      icon: 'award',
      name: { en: 'Korea Traditions', id: 'Tradisi Korea' },
    },
    resource: {
      path: '/country/korea',
      label: { en: 'Korea Culture Guide', id: 'Panduan Budaya Korea' },
    },
    title: {
      en: 'Tradition Meets Modern Life in Korea',
      id: 'Tradisi & Kehidupan Modern di Korea',
    },
    summary: {
      en: 'Explore how South Korea blends royal palaces and folk heritage with vibrant contemporary food, music, and city life.',
      id: 'Amati bagaimana Korea Selatan memadukan istana bersejarah dan warisan rakyat dengan kuliner, musik, serta kehidupan kota modern.',
    },
    objectives: {
      en: [
        'Observe how heritage adapts to modern lifestyles.',
        'Identify iconic dishes, traditional attire, and historic neighborhoods.',
        'Appreciate how festivals keep local history alive.',
      ],
      id: [
        'Mengamati cara warisan budaya beradaptasi dengan gaya hidup modern.',
        'Mengenali hidangan khas, pakaian tradisional, dan kawasan bersejarah.',
        'Menghargai peran festival dalam menjaga sejarah lokal tetap hidup.',
      ],
    },
    steps: {
      en: [
        'Open the Korea Culture Guide below.',
        'Compare one historic landmark with one modern cultural aspect.',
        'Check a traditional dish and note the social occasion behind it.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Budaya Korea melalui tautan di bawah.',
        'Bandingkan satu landmark bersejarah dengan satu budaya modern.',
        'Pilih satu hidangan tradisional dan catat makna kebersamaannya.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'cult-america-festivals',
    category: 'culture',
    difficulty: 'easy',
    minutes: 18,
    points: 130,
    featured: false,
    stamp: {
      code: 'CULT-US',
      region: 'AMERICA',
      color: '#ff9d66',
      icon: 'sun',
      name: { en: 'American Festivals', id: 'Festival Amerika' },
    },
    resource: {
      path: '/country/america',
      label: {
        en: 'United States Culture Guide',
        id: 'Panduan Budaya Amerika Serikat',
      },
    },
    title: {
      en: 'Discover Festivals Across the United States',
      id: 'Kenali Festival di Amerika Serikat',
    },
    summary: {
      en: 'Explore community celebrations, from New Orleans Mardi Gras to Independence Day events across the country.',
      id: 'Jelajahi perayaan komunitas, dari Mardi Gras di New Orleans hingga acara Hari Kemerdekaan di berbagai wilayah.',
    },
    objectives: {
      en: [
        'Connect selected festivals with the communities and places where they are celebrated.',
        'Identify how music, parades, and gatherings shape festival experiences.',
        'Recognize the variety of local traditions across the United States.',
      ],
      id: [
        'Menghubungkan festival dengan komunitas dan tempat perayaannya.',
        'Mengenali peran musik, parade, dan pertemuan dalam perayaan.',
        'Memahami keragaman tradisi lokal di Amerika Serikat.',
      ],
    },
    steps: {
      en: [
        'Open the United States Culture Guide below.',
        'Explore at least two festivals and note where they take place.',
        'Read how each celebration brings people together in its own way.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Budaya Amerika Serikat melalui tautan di bawah.',
        'Jelajahi minimal dua festival dan catat tempat perayaannya.',
        'Baca bagaimana tiap perayaan mempertemukan masyarakat dengan caranya sendiri.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
  {
    id: 'cult-indonesia-heritage',
    category: 'culture',
    difficulty: 'medium',
    minutes: 18,
    points: 140,
    featured: false,
    stamp: {
      code: 'CULT-ID',
      region: 'INDONESIA',
      color: '#ff9d66',
      icon: 'compass',
      name: { en: 'Indonesian Heritage', id: 'Warisan Budaya Indonesia' },
    },
    resource: {
      path: '/country/indonesia',
      label: {
        en: 'Indonesia Culture Guide',
        id: 'Panduan Budaya Indonesia',
      },
    },
    title: {
      en: 'Explore Indonesia’s Cultural Heritage',
      id: 'Jelajahi Warisan Budaya Indonesia',
    },
    summary: {
      en: 'Discover how landmarks, regional cuisine, and performances reflect the many cultures of the Indonesian archipelago.',
      id: 'Kenali bagaimana landmark, kuliner daerah, dan pertunjukan mencerminkan keragaman budaya Nusantara.',
    },
    objectives: {
      en: [
        'Distinguish the Buddhist heritage of Borobudur from the Hindu temples of Prambanan.',
        'Connect a regional dish with the community where it originated.',
        'Recognize how performances and ceremonies express local cultural traditions.',
      ],
      id: [
        'Membedakan warisan Buddha di Borobudur dari kompleks candi Hindu Prambanan.',
        'Menghubungkan hidangan daerah dengan komunitas asalnya.',
        'Mengenali cara pertunjukan dan upacara mengekspresikan tradisi budaya setempat.',
      ],
    },
    steps: {
      en: [
        'Open the Indonesia Culture Guide below.',
        'Explore at least one landmark, one dish, and one cultural performance.',
        'Note the place and cultural context of each example.',
        'Complete the quiz below to earn this badge.',
      ],
      id: [
        'Buka Panduan Budaya Indonesia melalui tautan di bawah.',
        'Jelajahi minimal satu landmark, satu hidangan, dan satu pertunjukan budaya.',
        'Catat tempat dan konteks budaya dari tiap contoh.',
        'Kerjakan kuis di bawah untuk mendapatkan lencana ini.',
      ],
    },
  },
]

export function getMissionById(id) {
  return missions.find((mission) => mission.id === id) || null
}
