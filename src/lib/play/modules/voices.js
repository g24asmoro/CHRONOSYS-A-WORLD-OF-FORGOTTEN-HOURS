// Module: The Voices Beneath the Hour (DM module, D&D 5e 2014, level 3, 4–5 players, 3–4 sessions).
// Scene texts follow the module PDF. `read` = narration that may be shown to players;
// `notes` / `checks` = DM only. `map` = battle map id (maps.js). `encounter` = monsters to place.
// `image` = scene illustration in public/modules/voices/<image>.webp (optional).

export const voices = {
  id: 'voices',
  title: 'The Voices Beneath the Hour',
  meta: 'D&D 5e (2014) · 4–5 pemain · Level 3 · 3–4 pertemuan',
  cover: 'cover',
  premise:
    'Penduduk Eldermere mendengar suara-suara dari masa lalu. Para karakter juga mendengarnya, dan suara itu mulai menyebut nama mereka. Jejak suara mengarah ke bangunan tua di luar kota, tempat sebuah eksperimen waktu berakhir dengan hilangnya beberapa orang 30 tahun lalu.',
  rules: [
    'Jangan jadikan satu lemparan dadu sebagai satu-satunya cara menemukan petunjuk utama. Jika pemain mencari dengan cara masuk akal, berikan petunjuk inti tanpa roll; gunakan roll untuk detail tambahan atau keuntungan.',
    'Jika pemain gagal pada check, cerita tetap bergerak. Berikan petunjuk dengan konsekuensi: waktu terbuang, suara menarik perhatian, atau informasi yang tidak lengkap.',
    'Pemain tidak harus punya hubungan langsung dengan Elara. Hook karakter cukup memberi alasan personal untuk peduli pada misteri.',
    'Jika 3 sesi: gabungkan Session 2 dan Session 3 menjadi satu sesi eksplorasi panjang.'
  ],

  sessions: [
    {
      id: 's1', title: 'Session 1 — The Voice in the Inn',
      goal: 'Membuat party berkumpul, memperkenalkan fenomena suara masa lalu, memberi tiga petunjuk yang mengarah ke bangunan tua, lalu menutup dengan cliffhanger.',
      scenes: [
        {
          id: 's1a1', title: 'Kedatangan di Eldermere', time: '20–30 menit', map: 'inn', image: 's1-arrival',
          read: 'Eldermere menyambut kalian dengan jalan berbatu, atap-atap tua, dan kabut tipis dari ladang di luar kota. Menjelang malam, lonceng kota berdentang satu kali. Beberapa penduduk berhenti sejenak, seolah menunggu bunyi kedua. Namun, tidak ada bunyi lanjutan. Di penginapan setempat, seorang pria bernama Edric menawarkan tempat duduk dekat perapian.',
          notes: [
            'Minta setiap pemain menjawab singkat: mengapa karakternya berada di Eldermere?',
            'Jangan paksa mereka sudah saling kenal; Edric dapat memperkenalkan mereka karena penginapan penuh dan meja perlu berbagi tempat.'
          ]
        },
        {
          id: 's1a2', title: 'Suara yang didengar semua karakter', time: '10 menit', map: 'inn', image: 's1-voice',
          read: 'Api perapian mengecil. Suara hujan di luar mendadak lenyap. Kalian mendengar suara anak kecil, sangat dekat, seolah berbisik tepat di telinga: “Ayah...? Kenapa kau tidak membuka pintunya?” Sesaat kemudian suara pria berkata: “Jangan biarkan mereka mengulanginya.” Lalu bisikan terakhir: “Tolong... kali ini jangan lupakan aku.” Suara itu berhenti. Orang-orang lain di penginapan tetap bercakap seperti biasa.',
          notes: ['Tanyakan apa yang dilakukan tiap karakter. Pengunjung lain tidak mendengar apa pun; tidak ada sumber suara di ruangan.'],
          checks: [
            { skill: 'Perception', dc: 12, result: 'Suara terakhir terasa datang dari bawah lantai.' },
            { skill: 'Arcana / History', dc: 13, result: 'Bukan komunikasi roh biasa; lebih seperti kejadian yang diputar ulang.' }
          ]
        },
        {
          id: 's1a3', title: 'Investigasi bebas', time: '60–90 menit', map: 'village', image: 's1-investigation',
          notes: [
            'Biarkan pemain memilih urutan. Pastikan mereka menemukan minimal dua dari tiga petunjuk.',
            'Jika buntu, Edric menyarankan menemui Mira, anak yang belakangan menggambar bangunan aneh.',
            'Petunjuk inti: (1) suara berasal dari kejadian lama yang berulang; (2) bangunan tua di luar Eldermere, jalur utara; (3) seorang perempuan bernama Elara pernah tinggal di sana atau menjaganya.',
            'Jika semua check gagal, Agnes tetap memberi lokasi bangunan setelah melihat gambar Mira, tetapi menolak ikut atau menjelaskan lebih jauh.'
          ],
          locations: [
            { name: 'A — Penginapan (Edric)', text: 'Lonceng kadang terdengar tengah malam meski menara tidak dibunyikan. Ia pernah mendengar suara istrinya yang sudah meninggal memanggil dari gudang kosong, tetapi malu menceritakannya.',
              checks: [{ skill: 'Persuasion', dc: 12, result: 'Suara paling sering terdengar setelah kabut turun.' }, { skill: 'Insight', dc: 12, result: 'Edric benar-benar takut, bukan menipu.' }] },
            { name: 'B — Mira (gambar bangunan)', text: 'Mira menggambar bangunan batu dengan pintu bundar dan simbol seperti jarum jam. “Perempuan itu bilang jangan masuk sebelum lonceng ketiga.”',
              checks: [{ skill: 'Investigation', dc: 12, result: 'Gambar memperlihatkan jalan setapak dari sisi utara kota.' }, { skill: 'Persuasion', dc: 10, result: 'Mira ingat perempuan itu berkata, “Aku akan tinggal.”' }] },
            { name: 'C — Agnes (saksi yang menutup diri)', text: 'Awalnya menyangkal. Jika karakter menyebut gambar Mira atau kalimat “Aku akan tinggal”, ia terdiam.',
              checks: [{ skill: 'Persuasion (atau bukti dari Mira)', dc: 13, result: '30 tahun lalu beberapa orang menghilang dari bangunan tua di luar kota. Ia meminta mereka tidak pergi.' }, { skill: 'Insight', dc: 12, result: 'Agnes menyimpan rasa bersalah.' }] }
          ]
        },
        {
          id: 's1a4', title: 'Cliffhanger', time: '5 menit', map: 'inn', image: 's1-cliffhanger',
          read: 'Saat kalian kembali ke penginapan, salah satu dari kalian mendengar suara yang sangat dikenal—suara kalian sendiri. Suara itu berbisik: “Jangan datang ke sini.” Di atas meja, gambar Mira kini memiliki satu detail baru: lima sosok berdiri di depan pintu bundar.',
          notes: ['Akhiri sesi di sini. Jangan jelaskan siapa lima sosok itu. Jika pemain empat, sosok kelima menjadi bayangan yang tidak jelas.']
        }
      ]
    },
    {
      id: 's2', title: 'Session 2 — The Place That Remembers',
      goal: 'Membawa party ke bangunan tua, memperlihatkan bahwa gema waktu dapat berbahaya, dan menemukan jalan ke ruang bawah tanah.',
      scenes: [
        {
          id: 's2a1', title: 'Persiapan dan perjalanan', time: '30–45 menit', map: 'road', image: 's2-road',
          read: 'Pagi datang dengan kabut yang menggantung rendah. Jalan utara melewati ladang yang ditinggalkan dan pepohonan tua. Semakin jauh dari kota, suara burung semakin jarang. Di beberapa tempat, kalian mendengar percakapan samar—seperti orang berjalan di belakang kalian—tetapi ketika menoleh, jalan kosong.',
          notes: ['Jika diminta, Edric memberi lentera dan Agnes memberi nama Elara. Perjalanan sekitar setengah hari.'],
          checks: [{ skill: 'Survival', dc: 12, result: 'Menemukan jalan setapak tanpa tersesat. Jika gagal: tiba menjelang senja dan satu karakter mendengar bisikan pribadi dari masa lalunya (tanpa damage).' }]
        },
        {
          id: 's2a2', title: 'Halaman bangunan', time: '20–30 menit', map: 'ruin', image: 's2-courtyard',
          read: 'Di balik pepohonan, bangunan batu itu berdiri miring. Akar menembus dindingnya. Pintu bundar tertutup lumut, dan di atasnya terukir lambang jam tanpa jarum. Dari dalam terdengar suara orang bercakap, disusul bunyi benda jatuh. Namun debu di ambang pintu tidak menunjukkan jejak kaki baru.',
          checks: [
            { skill: 'Investigation (pintu utama)', dc: 12, result: 'Bekas goresan dari dalam, seolah seseorang pernah mencoba keluar.' },
            { skill: 'Perception (dinding samping)', dc: 12, result: 'Celah menuju ruang kecil berisi catatan rusak.' },
            { skill: 'Halaman belakang', dc: null, result: 'Lencana penjaga bertuliskan huruf E — tanpa roll.' }
          ],
          handout: { title: 'Catatan rusak', text: '“...jika suara mulai menjawab, jangan ajukan pertanyaan kedua. Ia bukan orang yang kita panggil. Ia hanya mengingat bentuk suara kita.”' },
          notes: ['Catatan rusak memperingatkan bahwa gema dapat meniru suara orang yang mendengarkannya.']
        },
        {
          id: 's2a3', title: 'Encounter: gema yang rusak', time: '30–45 menit', map: 'ruin', image: 's2-echo-husks',
          read: 'Ketika kalian masuk ke aula, tiga bentuk kabut gelap terlepas dari dinding. Mereka tampak seperti bayangan manusia yang bergerak terlambat setengah detik. Sosok-sosok itu menoleh bersamaan. Salah satunya memakai suara salah satu dari kalian: “Kau berjanji akan kembali.” Lalu mereka menerjang.',
          notes: [
            'Taktik: husk menyerang target terdekat dan tidak mengejar keluar bangunan. Jika dua husk kalah, yang tersisa mundur ke pintu bundar.',
            'Saat satu husk jatuh, tubuhnya pecah menjadi debu dan memutar satu kata dari masa lalu: “bawah”.',
            'Menghindari combat: tutup pintu aula + Arcana DC 14 atau Religion DC 14 untuk menenangkan gema selama satu menit.'
          ],
          encounter: {
            options: [
              { label: '3 Echo Husk (party 5, segar)', monsters: [['echo-husk', 12, 8], ['echo-husk', 16, 7], ['echo-husk', 20, 8]] },
              { label: '2 Echo Husk (party 4 / lelah)', monsters: [['echo-husk', 13, 8], ['echo-husk', 19, 8]] }
            ]
          }
        },
        {
          id: 's2a4', title: 'Pintu bawah tanah', time: '15 menit', map: 'ruin', image: 's2-iron-door',
          read: 'Di balik aula, kalian menemukan tangga turun dan pintu besi. Dari balik pintu terdengar suara perempuan: “Akhirnya... kalian datang. Tolong, jangan biarkan mereka mengulanginya.”',
          checks: [
            { skill: 'Lencana penjaga', dc: null, result: 'Cocok dengan cekungan di pintu — pintu terbuka.' },
            { skill: "Thieves' Tools", dc: 13, result: 'Membuka pintu tanpa lencana.' },
            { skill: 'Athletics', dc: 15, result: 'Mendobrak pintu (berisik).' }
          ],
          notes: ['Akhiri sesi ketika pintu terbuka atau tepat sebelum party turun. Biarkan mereka melihat cahaya biru dari bawah; simpan ruangan utama untuk sesi berikutnya.']
        }
      ]
    },
    {
      id: 's3', title: 'Session 3 — The Forgotten Hour',
      goal: 'Menjalankan dungeon pendek, mengungkap insiden 30 tahun lalu, dan membuat pemain memahami bahwa Elara adalah gema, bukan hantu yang dapat diselamatkan secara biasa.',
      scenes: [
        {
          id: 's3r1', title: 'Ruang 1 — Ruang Catatan', time: '20 menit', map: 'vault', image: 's3-records',
          read: 'Tangga berakhir di ruangan sempit yang dipenuhi rak lapuk. Kertas-kertas menempel di lantai seolah basah, meski udara kering. Di dinding tertulis kalimat: “Kenangan adalah pintu. Jangan biarkan pintu terbuka.”',
          handout: { title: 'Jurnal eksperimen', text: '• “Kami dapat menyimpan gema percakapan selama beberapa menit.”\n• “Elara meminta eksperimen dihentikan.”\n• “Jika inti pecah, semua suara yang tersimpan akan saling bertumpuk.”' },
          checks: [{ skill: 'Investigation', dc: 12, result: 'Halaman yang menyebut tanggal insiden 30 tahun lalu. Tanpa roll, mereka tetap menemukan tiga entri utama.' }]
        },
        {
          id: 's3r2', title: 'Ruang 2 — Galeri Kenangan', time: '30–40 menit', map: 'vault', image: 's3-gallery',
          read: 'Ruangan ini dipenuhi benda-benda sederhana: cangkir retak, sepatu kecil, mantel penjaga, dan sebuah mainan kayu. Saat kalian mendekat, benda-benda itu memunculkan potongan suara. Seorang anak tertawa. Seseorang berkata, “Kita harus pergi.” Suara perempuan menjawab, “Kalian duluan. Aku akan menutupnya.”',
          notes: [
            'Puzzle gema: letakkan tiga benda di meja sesuai urutan suara: (1) mainan anak, (2) mantel penjaga, (3) cangkir retak.',
            'Jika salah, ruangan mengulang suara dan satu Echo Husk muncul; jangan menghukum dengan damage besar.'
          ],
          checks: [
            { skill: 'Perception', dc: 12, result: 'Suara anak selalu terdengar pertama.' },
            { skill: 'Investigation', dc: 13, result: 'Mantel memiliki lencana penjaga yang sama dengan yang ditemukan di atas.' },
            { skill: 'Insight', dc: 12, result: 'Suara terakhir bukan ancaman; itu keputusan seseorang untuk berkorban.' }
          ],
          encounter: { options: [{ label: 'Puzzle salah: 1 Echo Husk', monsters: [['echo-husk', 17, 5]] }] }
        },
        {
          id: 's3r3', title: 'Ruang 3 — Ruang Inti', time: '30 menit', map: 'vault', image: 's3-core',
          read: 'Di tengah ruangan melayang sebuah kristal biru sebesar kepala manusia. Cahaya di dalamnya bergerak seperti air. Di sekeliling kristal tampak bayangan orang-orang yang berbicara tanpa suara. Seorang perempuan dengan pakaian penjaga berdiri di dekatnya. Wajahnya kabur, tetapi suaranya jelas: “Aku tidak tahu berapa lama kalian terlambat.”',
          notes: [
            'Ini gema Elara. Ia menjawab hanya berdasarkan kejadian sebelum inti tidak stabil; ia tidak tahu dunia sudah berubah 30 tahun. Jika ditanya apakah masih hidup: “Aku ingat aku bernapas. Setelah itu, hanya suara.”',
            'RAHASIA DM — Kebenaran: 30 tahun lalu penduduk menguji artefak penyimpan gema untuk mendengar kembali orang terkasih. Saat tidak stabil, beberapa orang terperangkap. Elara, penjaga tempat itu, menyuruh yang lain keluar dan tinggal untuk menahan kerusakan. Para penyintas menutup bangunan dan menyembunyikan kejadian karena takut dan bersalah. Elara adalah rekaman peristiwa terakhir yang perlahan menjadi sadar.',
            'Akhir sesi: Elara meminta inti tidak dihancurkan sebelum dipahami cara menstabilkannya. Pemain menemukan tiga cincin pengatur. Inti mulai berdenyut lebih cepat; sesuatu di bawah ruangan bergerak.'
          ]
        }
      ]
    },
    {
      id: 's4', title: 'Session 4 — Let the Past Rest',
      goal: 'Menyelesaikan ancaman, memberi keputusan bermakna kepada pemain, dan menutup kisah Elara serta Agnes.',
      scenes: [
        {
          id: 's4a1', title: 'Inti menjadi tidak stabil', time: '10–15 menit', map: 'vault', image: 's4-unstable',
          read: 'Kristal biru berdenyut. Suara-suara dari seluruh ruangan berbicara bersamaan: tawa, tangisan, permintaan maaf, dan panggilan minta tolong. Lantai bergetar. Dari balik pilar, sesuatu terbentuk dari potongan bayangan manusia.',
          notes: ['Pemain masih punya waktu bertindak. Satu karakter dapat memakai action untuk mencoba menyejajarkan cincin. Tiga keberhasilan total menstabilkan inti. Kegagalan tidak langsung menghancurkan inti; penjaga muncul dan pertarungan dimulai.'],
          checks: [{ skill: 'Arcana / Investigation', dc: 13, result: 'Memahami bahwa cincin perlu disejajarkan (1 keberhasilan).' }]
        },
        {
          id: 's4a2', title: 'Boss: The Echo Warden', time: '45–60 menit', map: 'vault', image: 's4-warden',
          read: 'The Echo Warden terbentuk dari gema-gema yang saling bertumpuk—sosok manusia yang terus bergeser, berbicara dengan puluhan suara sekaligus.',
          notes: [
            'Taktik: Warden menyerang karakter yang paling dekat dengan inti. Ia tidak mengejar karakter yang mundur ke lorong.',
            'Lingkungan: pada initiative count 20, satu gema meledak sebagai suara keras; setiap karakter boleh menutup telinga dan tetap di tempat, atau bergerak 5 ft tanpa opportunity attack (tanpa damage).',
            'Saat HP Warden ≤ 10, ia berkata dengan suara Elara: “Aku hanya ingin mereka tahu.” Jika pemain berjanji kebenaran akan diceritakan, satu karakter dapat memakai action + Persuasion DC 14 agar Warden kehilangan giliran berikutnya.',
            'Jika terlalu mudah: tambahkan 1 Echo Husk dengan 8 HP, bukan menaikkan damage boss.'
          ],
          encounter: {
            options: [
              { label: 'Echo Warden (HP 42)', monsters: [['echo-warden', 28, 12]] },
              { label: 'Echo Warden (HP 34, party kecil/lelah)', monsters: [['echo-warden', 28, 12, 34]] },
              { label: '+1 Echo Husk (8 HP)', monsters: [['echo-husk', 26, 6, 8]] }
            ]
          }
        },
        {
          id: 's4a3', title: 'Keputusan akhir', time: '20–30 menit', map: 'vault', image: 's4-choice',
          notes: [
            'A. Let Her Rest — hancurkan inti: tiga keberhasilan gabungan Athletics, Arcana, atau Religion DC 13 (tiap karakter satu kali). Suara-suara berhenti; Elara berterima kasih dan menghilang.',
            'B. Preserve the Memory — stabilkan inti: tiga keberhasilan gabungan Arcana, Investigation, atau Sleight of Hand DC 13. Inti terkunci; gema Elara tenang dan hanya terdengar jika sengaja didekati.',
            'C. The Wrong Hour — party pergi atau gagal setelah tiga percobaan: inti melepaskan gelombang suara, mereka masih bisa melarikan diri. Satu karakter mendengar: “Kalian telah mengubah sesuatu yang seharusnya tidak pernah diubah.” (hook campaign berikutnya)',
            'Tidak ada pilihan yang dianggap paling benar.'
          ]
        },
        {
          id: 's4a4', title: 'Epilog di Eldermere', time: '10–15 menit', map: 'village', image: 's4-epilogue',
          read: 'Saat kalian kembali, kabut di Eldermere terasa lebih tipis. Untuk pertama kalinya setelah berminggu-minggu, malam berlalu tanpa suara lonceng. Agnes menunggu di luar penginapan. Ketika kalian menceritakan apa yang terjadi, ia menunduk dan berkata: “Terima kasih karena akhirnya ada yang mengingatnya dengan benar.”',
          notes: ['Minta tiap pemain menyebut satu hal yang berubah pada karakter mereka. Tutup dengan suasana tenang. Untuk melanjutkan Chronosys: di jurnal Elara ada simbol yang sama sekali tidak dikenal Agnes.']
        }
      ]
    }
  ],

  npcs: [
    { name: 'Edric', role: 'Pemilik penginapan', attitude: 'Ramah, mudah gugup', goal: 'Menjaga tamu tetap aman dan menghindari cerita lama.',
      voice: 'Sering mengusap celemek ketika cemas.', quote: 'Ada suara yang seharusnya tinggal di kepala kita. Belakangan, suara-suara itu keluar ke jalan.',
      info: 'Lonceng terdengar pada malam berkabut; suara kadang muncul di gudang kosong.' },
    { name: 'Mira', role: 'Anak yang menggambar', attitude: 'Ingin tahu, tidak takut pada hal yang belum ia pahami', goal: 'Memahami perempuan yang muncul dalam mimpinya.',
      quote: 'Dia tidak kelihatan sedih. Dia kelihatan sedang menunggu.', info: 'Gambar bangunan tua, jalur utara, kalimat “Aku akan tinggal.”' },
    { name: 'Agnes', role: 'Saksi masa lalu', attitude: 'Tertutup dan penuh rasa bersalah', goal: 'Tidak membiarkan kejadian lama terulang.',
      quote: 'Kami pikir melupakannya akan membuat semuanya selesai.', info: 'Insiden 30 tahun lalu, nama Elara, bangunan di luar kota. Ia hanya saksi yang selamat.' },
    { name: 'Elara (gema)', role: 'Penjaga bangunan, kini gema', attitude: 'Tenang, tidak sadar waktu telah berlalu', goal: 'Agar orang-orang tahu apa yang terjadi.',
      quote: 'Aku ingat aku bernapas. Setelah itu, hanya suara.', info: 'Hanya tahu kejadian sebelum inti tidak stabil.' }
  ],

  checkTable: [
    ['Perception', '12', 'Mendengar arah suara / detail tersembunyi', 'Tetap dapat petunjuk inti lewat NPC'],
    ['Insight', '12', 'Menyadari NPC takut atau merasa bersalah', 'NPC tetap memberi info dasar'],
    ['Persuasion', '12–13', 'NPC lebih terbuka dan memberi detail', 'Info diberikan belakangan dengan konsekuensi'],
    ['Investigation', '12–13', 'Menemukan detail tambahan / jalan pintas', 'Butuh waktu lebih lama atau menarik perhatian'],
    ['Arcana', '13–14', 'Memahami sifat gema dan artefak', 'Efek samping naratif, bukan dead end']
  ],

  branches: [
    ['Langsung pergi ke bangunan', 'Biarkan. Investigasi NPC dapat terjadi setelah mereka kembali atau melalui catatan yang ditemukan.'],
    ['Menolak menyelidiki', 'Suara kembali terdengar di dekat karakter yang paling terikat pada hook personal. Tawarkan alasan praktis: bayaran, rasa ingin tahu, atau permintaan Agnes.'],
    ['Ingin membawa Mira', 'Agnes atau Edric menolak demi keselamatan anak itu. Mira tetap memberi gambar dan petunjuk.'],
    ['Menyerang Agnes', 'Jangan jadikan Agnes lawan; ia lari dan bersembunyi. Petunjuk masih ada di jurnal atau gambar Mira.']
  ]
};

export const modules = [voices];
export const moduleById = Object.fromEntries(modules.map((m) => [m.id, m]));
