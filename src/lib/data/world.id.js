// Terjemahan Bahasa Indonesia dari World Setting Chronosys.
// Struktur harus sama dengan world.js.
import { regions as regionsEn, factions as factionsEn, gods as godsEn } from './world.js';

export const tagline = 'Dunia Jam-Jam yang Terlupakan';
export const openingQuote =
  'Waktu bukanlah sungai yang mengalir. Ia adalah sesuatu yang pernah hancur—dan dunia hidup di antara kepingannya.';

export const about = [
  'Chronosys adalah dunia fantasi yang dibangun di atas sisa-sisa peradaban kuno, kerajaan-kerajaan yang saling bersaing, hutan yang menyimpan rahasia, dan sihir yang terkadang melampaui batas alam. Di balik kehidupan sehari-hari, waktu itu sendiri menyimpan luka lama. Beberapa tempat mengalami peristiwa yang seharusnya mustahil: gema masa lalu, hari yang terulang, benda yang menua dalam sekejap, atau ingatan yang bukan milik siapa pun.',
  'Dunia ini adalah panggung bagi petualangan yang mungkin berawal dari hal sederhana—sebuah desa, sebuah desas-desus, atau permintaan tolong—namun perlahan mengungkap rahasia yang jauh lebih besar daripada yang pernah dibayangkan siapa pun.'
];

export const anomalies = [
  { icon: 'echo', title: 'Gema Masa Lalu', text: 'Suara dan peristiwa yang telah lama berlalu terulang di tempat kejadiannya.' },
  { icon: 'loop', title: 'Hari yang Terulang', text: 'Beberapa tempat menjalani hari yang sama dua kali—atau lebih.' },
  { icon: 'hourglass', title: 'Penuaan Mendadak', text: 'Benda layu, berkarat, atau hancur dalam sekejap.' },
  { icon: 'memory', title: 'Ingatan Tak Bertuan', text: 'Kenangan yang bukan milik siapa pun.' }
];

export const eras = [
  {
    id: 'before',
    numeral: 'I',
    name: 'Era Sebelum Waktu',
    text: 'Legenda menceritakan masa ketika dunia belum mengenal kalender, kerajaan, atau batas wilayah. Kekuatan primordial membentuk daratan, lautan, langit, kehidupan, dan hukum alam. Kisah yang dituturkan tiap bangsa berbeda-beda, tetapi semuanya menggambarkan masa yang begitu purba hingga tak dapat diukur oleh sejarah biasa.'
  },
  {
    id: 'arcanum',
    numeral: 'II',
    name: 'Era Arcanum',
    text: 'Sebuah peradaban yang dikenal sebagai The Architects bangkit menjadi pusat pengetahuan dan sihir. Mereka mempelajari energi bernama Chronos—bukan sekadar waktu, melainkan struktur yang mengikat peristiwa, ingatan, dan kemungkinan. Warisan mereka bertahan dalam reruntuhan, mesin-mesin misterius, dan artefak yang tersebar di seluruh Elarion.'
  },
  {
    id: 'sundering',
    numeral: 'III',
    name: 'Sundering of Hours',
    text: 'Sebuah eksperimen besar The Architects berakhir dengan bencana—malapetaka yang menghancurkan jantung peradaban mereka dan meninggalkan anomali waktu. Catatan sejarah saling bertentangan; sebagian hilang, sebagian disensor, dan sebagian lagi mungkin sengaja diubah.'
  },
  {
    id: 'kingdoms',
    numeral: 'IV',
    name: 'Era Kerajaan',
    text: 'Bangsa-bangsa yang selamat membangun kembali dunia mereka. Kerajaan, kota dagang, komunitas hutan, dan benteng pegunungan bangkit dari reruntuhan. Pengetahuan tentang Chronos menjadi tabu, berbahaya, atau tak lebih dari legenda. Namun artefak kuno terus bermunculan, dan anomali waktu masih terjadi.'
  }
];

const regionText = {
  valdoria: {
    name: 'Kerajaan Valdoria',
    meta: [['Ibu Kota', 'Asterra'], ['Penguasa', 'Raja Aldric III']],
    text: 'Kerajaan manusia yang terkenal dengan jalan batu, kota berbenteng, hukum kerajaan, dan jaringan perdagangan yang makmur. Pengaruhnya menjangkau banyak kota dan desa di Elarion bagian barat.',
    places: [
      ['Eldermere', 'Kota awal bagi banyak kisah—rumah bagi sekitar 8.000 jiwa.'],
      ['Greymoor', 'Kota kecil di tengah lahan pertanian dan padang berkabut, terkenal dengan pasar dan jalur perjalanannya.'],
      ['Stonebridge', 'Kota strategis di persimpangan sungai dan jalan utama, penting bagi perdagangan dan pergerakan pasukan.'],
      ['Thornwick', 'Desa penebang kayu di tepi hutan timur laut Asterra, terkenal dengan arang, para pemburu, dan batu-batu batas kuno.']
    ]
  },
  ironhold: {
    name: 'Dominion Ironhold',
    meta: [['Ibu Kota', 'Karak Varn'], ['Penguasa', 'High Thane Borik Stonevein']],
    text: 'Dominion benteng-benteng pegunungan dan komunitas dwarf, termasyhur karena metalurgi, tambang, jalur bawah tanah, dan tradisi klan.',
    places: [
      ['Emberfall', 'Distrik industri dan pusat peleburan yang mengolah bijih serta sumber energi bawah tanah.'],
      ['Deepvault', 'Kompleks pertambangan dan penyimpanan yang luas; beberapa bagiannya diyakini lebih tua daripada Dominion itu sendiri.'],
      ['Copperhollow', 'Desa tambang di kaki bukit pada jalan menuju Valdoria, tempat bijih dwarf ditukar dengan gandum manusia.']
    ]
  },
  sylvan: {
    name: 'Sylvan Concord',
    meta: [['Ibu Kota', 'Letharis'], ['Pemerintahan', 'Elder Circle (Dewan Tetua)']],
    text: 'Konfederasi komunitas hutan yang menjaga alam dan tradisi. Mereka tidak selalu menolak orang luar, tetapi sangat menghargai perjanjian, penghormatan atas wilayah, dan kehati-hatian.',
    places: [
      ['Evershade', 'Permukiman di bawah kanopi purba, tempat para penjaga dan penyembuh berkumpul.'],
      ['Whispergrove', 'Hutan suci yang menyimpan kisah, ritual, dan fenomena alam yang misterius.'],
      ['Mossharbor', 'Satu-satunya pelabuhan Concord, tempat kayu, tanaman obat, dan kayu langka keluar dari hutan di bawah pengawasan para penjaga.']
    ]
  },
  meridia: {
    name: 'Kota-Kota Bebas Meridia',
    meta: [['Pusat', 'Meridia'], ['Pemerintahan', 'Dewan Saudagar — Seven Seats']],
    text: 'Kumpulan kota merdeka yang ditopang oleh perdagangan, diplomasi, kontrak, dan kekuatan laut. Pengaruh politik sering kali bergantung pada kekayaan, jaringan, dan informasi.',
    places: [
      ['Port Azure', 'Pelabuhan ramai yang menerima kapal dagang dari seluruh penjuru dunia.'],
      ['Blackharbor', 'Pelabuhan yang reputasinya dibayangi penyelundupan, transaksi rahasia, dan faksi-faksi yang bersaing.'],
      ['Gullreach', 'Desa nelayan yang tenang di tebing selatan, tempat Kota-Kota Bebas membeli garam, ikan, dan kabar burung.'],
      ['Cape Lantern', 'Menara pengawas di tanjung barat yang suarnya menuntun kapal ke perairan Meridia—dan memberi tahu Dewan siapa yang datang.']
    ]
  },
  ashen: {
    name: 'Ashen Frontier',
    meta: [
      ['Benteng', 'Ashspire'],
      ['Pemerintahan', 'Tanpa otoritas terpusat']
    ],
    text: 'Wilayah luas penuh bekas perang, reruntuhan, tanah tandus, dan permukiman yang berjuang untuk bertahan. Peta sering tidak dapat diandalkan; jalan bisa bergeser, dan desas-desus tentang tempat yang lenyap terus beredar.',
    places: [
      ['Cinderwatch', 'Pos jaga dan permukiman yang menjadi tempat berlindung yang relatif aman bagi para pengelana.'],
      ['The Hollow Lands', 'Wilayah reruntuhan dan fenomena ganjil yang dihindari banyak orang.'],
      ["Drake's Rest", 'Permukiman perbatasan yang dibangun di dekat jalur berbahaya dan wilayah berbatu.'],
      ['The Shardpeaks', 'Pegunungan batu hitam yang bergerigi, tempat tanah masih retak dan bergeser; reruntuhan kuno para Architect setengah terkubur di celah-celahnya.']
    ]
  }
};

export const regions = regionsEn.map((r) => ({ ...r, ...regionText[r.id] }));

const factionText = [
  'Jaringan yang menghubungkan para petualang, pemberi kerja, dan komunitas. Guild membantu mengelola kontrak, reputasi, dan penugasan, meski tiap cabang lokal punya kebijakannya sendiri.',
  'Penjaga kepentingan Mahkota, termasuk keamanan jalan, penyelidikan, dan perlindungan wilayah Valdoria.',
  'Organisasi rahasia yang bergerak di balik informasi, pengaruh, dan agenda tersembunyi. Anggota dan tujuannya tidak mudah diungkap.',
  'Kelompok cendekiawan dan praktisi sihir yang meneliti fenomena arcane. Pandangan mereka tentang peninggalan The Architects beragam.',
  'Jaringan saudagar, pemodal, dan pemilik usaha yang berpengaruh dalam perdagangan dan kontrak.',
  'Kelompok penjaga alam dan tradisi primal yang berupaya melindungi tempat-tempat alami dari eksploitasi.'
];
export const factions = factionsEn.map((f, i) => ({ ...f, text: factionText[i] }));

const godDomains = [
  'Dewa cahaya, kehidupan, dan harapan',
  'Dewi alam, pertumbuhan, dan panen',
  'Dewa kematian, peralihan, dan leluhur',
  'Dewa badai, langit, dan kebebasan',
  'Dewi pengetahuan, sihir, dan kebenaran',
  'Dewa perang, kekuatan, dan kehormatan'
];
export const gods = godsEn.map((g, i) => ({ ...g, domain: godDomains[i] }));

export const closing = {
  title: 'Dunia yang menanti untuk dijelajahi.',
  text: 'Di balik setiap reruntuhan ada sebuah kisah. Di balik setiap kisah, ada sesuatu yang terlupakan. Dan di Chronosys, yang terlupakan tidak selalu tinggal diam.'
};
