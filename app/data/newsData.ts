export interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  date: string;
}

export interface NewsItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  source: string;
  time: string;
  image: string;
  description: string;
  fullContent: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  views: number;
  likes: number;
  isLive?: boolean;
  isTrending?: boolean;
  comments: Comment[];
  tags: string[];
}

export const INITIAL_NEWS_DATABASE: NewsItem[] = [
  {
    id: 1,
    title: 'Model AI Terbaru Rilis: Mampu Memprediksi Tren Pasar & Koding Skala Besar',
    slug: 'model-ai-terbaru-rilis-2026',
    category: 'Teknologi',
    source: 'TechPulse Today',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    description: 'Generasi kecerdasan buatan paling mutakhir resmi diluncurkan dengan pemrosesan logika super cepat.',
    fullContent: [
      'Peluncuran model AI terbaru ini menggemparkan industri teknologi global. Dengan arsitektur neural network generasi berikutnya, AI ini terbukti mampu menguraikan kompleksitas kode pemrograman puluhan ribu baris hanya dalam hitungan detik.',
      'Selain koding, model ini dilengkapi analisis finansial prediktif yang membaca tren pasar hingga akurasi 94.8%.',
      'Ini bukan sekadar alat bantu, melainkan mitra berpikir bagi para insinyur dan analisis profesional.'
    ],
    author: { name: 'Rahlil Tech', role: 'Chief Editor', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
    views: 3420,
    likes: 889,
    isLive: true,
    isTrending: true,
    tags: ['AI', 'Koding', 'Teknologi'],
    comments: [{ id: 'c1', user: 'Budi Santoso', avatar: 'https://i.pravatar.cc/100?img=1', text: 'Gokil banget perkembangannya!', date: '10 menit lalu' }]
  },
  {
    id: 2,
    title: 'Pasar Saham Global Menguat Menyusul Laporan Pertumbuhan Ekonomi',
    slug: 'pasar-saham-global-menguat',
    category: 'Bisnis',
    source: 'Bloomberg News',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80',
    description: 'Laporan pertumbuhan ekonomi kuartal ini memberikan sinyal positif bagi investor di seluruh dunia.',
    fullContent: [
      'Sektor saham global mencatatkan kenaikan signifikan pada penutupan perdagangan hari ini dipicu penurunan inflasi.',
      'Sektor energi terbarukan dan teknologi menjadi penggerak utama kenaikan indeks kali ini.'
    ],
    author: { name: 'Tim Finansial', role: 'Market Analyst', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80' },
    views: 1980,
    likes: 415,
    isLive: true,
    isTrending: false,
    tags: ['Saham', 'Bisnis', 'Investasi'],
    comments: []
  },
  {
    id: 3,
    title: 'Festival Film Internasional Resmi Dimulai, Ratusan Karya Dipamerkan',
    slug: 'festival-film-internasional',
    category: 'Hiburan',
    source: 'CineStar World',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    description: 'Ajang bergengsi para sutradara dan aktor ternama dunia kembali hadir menghiasi industri perfilman.',
    fullContent: [
      'Sorot lampu merah meriah menandai dibukanya ajang Festival Film Internasional tahun ini.',
      'Ratusan karya sinematik dari 45 negara dijadwalkan akan diputar selama sepekan penuh.'
    ],
    author: { name: 'Siska Cinema', role: 'Entertainment Writer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
    views: 2310,
    likes: 612,
    isLive: false,
    isTrending: true,
    tags: ['Film', 'Hiburan', 'Cinema'],
    comments: []
  },
  {
    id: 4,
    title: 'Kemenangan Dramatis di Menit Akhir! Tim Garuda Lolos ke Babak Final',
    slug: 'kemenangan-dramatis-tim-garuda',
    category: 'Olahraga',
    source: 'SportZone Central',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80',
    description: 'Gol spektakuler dari luar kotak penalti memastikan kemenangan tipis 2-1 dalam pertandingan sengit.',
    fullContent: [
      'Pertandingan penuh tensi tinggi akhirnya berakhir dengan sorak-sorai kemenangan tim nasional.',
      'Tendangan voli jarak jauh menit ke-89 memastikan tempat di babak final!'
    ],
    author: { name: 'Rahlil Sports', role: 'Sports Editor', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
    views: 8500,
    likes: 2405,
    isLive: false,
    isTrending: true,
    tags: ['Timnas', 'Olahraga', 'Sepakbola'],
    comments: []
  },
  {
    id: 5,
    title: 'Kacamata AR Pintar Terbaru Diluncurkan, Gantikan Fungsi Layar HP',
    slug: 'kacamata-ar-pintar-terbaru',
    category: 'Teknologi',
    source: 'CyberGamer',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=800&auto=format&fit=crop&q=80',
    description: 'Perangkat ringan ini memungkinkan pengguna melihat proyeksi hologram interaktif langsung.',
    fullContent: [
      'Inovasi kacamata AR pintar ini memungkinkan visualisasi layar seluas 100 inci secara virtual.',
      'Kontrol menggunakan gestur tangan dan perintah suara yang sangat responsif.'
    ],
    author: { name: 'Rahlil Tech', role: 'Chief Editor', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' },
    views: 1250,
    likes: 310,
    isLive: false,
    isTrending: false,
    tags: ['AR', 'Gadget', 'Teknologi'],
    comments: []
  },
  {
    id: 6,
    title: 'Mobil Listrik Supercar Generasi Baru Tembus Kecepatan 400 km/jam',
    slug: 'mobil-listrik-supercar-baru',
    category: 'Otomotif',
    source: 'AutoSpeed Daily',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
    description: 'Pabrikan EV asal Eropa mencetak rekor dunia baru untuk akselerasi mobil listrik terhebat.',
    fullContent: [
      'Performa baterai solid-state mampu menyuplai tenaga instan hingga 1.800 horsepower.',
      'Akselerasi 0-100 km/jam tuntas hanya dalam waktu 1.7 detik!'
    ],
    author: { name: 'Rahlil Auto', role: 'Automotive Journalist', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
    views: 4100,
    likes: 920,
    isLive: true,
    isTrending: true,
    tags: ['EV', 'Supercar', 'Otomotif'],
    comments: []
  },
  {
    id: 7,
    title: 'Penemuan Planet Baru Mirip Bumi di Zona Layak Huni Bintang Terdekat',
    slug: 'penemuan-planet-baru-mirip-bumi',
    category: 'Sains',
    source: 'AstroDiscovery',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    description: 'Teleskop luar angkasa menemukan sinyal keberadaan air cair di eksoplanet baru.',
    fullContent: [
      'Planet ini berukuran 1.2 kali Bumi dan berada pada jarak yang memungkinkan suhu permukaan stabil.',
      'Para astronom berencana melakukan studi spektroskopi lebih lanjut untuk menganalisis atmosfernya.'
    ],
    author: { name: 'Dr. Astra', role: 'Astrophysicist', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80' },
    views: 5600,
    likes: 1800,
    isLive: false,
    isTrending: true,
    tags: ['Space', 'Sains', 'Astronomi'],
    comments: []
  },
  {
    id: 8,
    title: 'Startup Digital Indonesia Meraih Pendanaan Seri B Ratusan Miliar',
    slug: 'startup-lokal-pendanaan-seri-b',
    category: 'Bisnis',
    source: 'Venture Media',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80',
    description: 'Platform logistik pintar AI berhasil menarik kepercayaan investor global.',
    fullContent: [
      'Dana segar ini akan digunakan untuk ekspansi jaringan operasional ke seluruh Asia Tenggara.',
      'Inovasi efisiensi rute AI menjadi nilai tambah utama bagi para mitra usaha.'
    ],
    author: { name: 'Tim Finansial', role: 'Market Analyst', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80' },
    views: 1100,
    likes: 290,
    isLive: false,
    isTrending: false,
    tags: ['Startup', 'Bisnis', 'Investasi'],
    comments: []
  },
  {
    id: 9,
    title: 'Konser Musik Dunia Dimulai: Puluhan Ribu Penonton Padati Stadion',
    slug: 'konser-musik-dunia-dimulai',
    category: 'Hiburan',
    source: 'SoundWave',
    time: 'Update Hari Ini',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    description: 'Panggung megah bernuansa futuristik menghibur para penggemar musik dari berbagai daerah.',
    fullContent: [
      'Tata panggung holografik dan tata suara panggung spektakuler memukau puluhan ribu penonton.',
      'Deretan musisi papan atas membawakan lagu-lagu hits utama secara beruntun.'
    ],
    author: { name: 'Siska Cinema', role: 'Entertainment Writer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
    views: 3800,
    likes: 1050,
    isLive: true,
    isTrending: false,
    tags: ['Konser', 'Musik', 'Hiburan'],
    comments: []
  }
];