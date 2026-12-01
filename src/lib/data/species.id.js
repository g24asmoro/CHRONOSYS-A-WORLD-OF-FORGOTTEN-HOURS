// Terjemahan Bahasa Indonesia untuk data spesies.
// Nama trait & subras tetap memakai istilah aturan D&D (bahasa Inggris).
// Kunci: species → { blurb, traits: { [trait]: teks }, sub: { [subras]: { [trait]: teks } } }

export const speciesId = {
  Human: {
    blurb: 'Tersebar luas, membangun banyak kerajaan, kota, dan komunitas yang dibentuk oleh beragam budaya.',
    sub: {
      Variant: {
        Skills: 'Kamu mendapatkan proficiency pada satu skill pilihanmu.',
        Feat: 'Kamu mendapatkan satu feat pilihanmu.'
      }
    }
  },
  Elf: {
    blurb: 'Dikenal karena tradisi, kesenian, serta ikatan mereka dengan hutan dan sejarah yang panjang.',
    traits: {
      Darkvision: 'Terbiasa dengan hutan temaram dan langit malam, penglihatanmu unggul dalam kondisi gelap dan remang.',
      'Keen Senses': 'Kamu memiliki proficiency pada skill Perception.',
      'Fey Ancestry': 'Kamu mendapat advantage pada saving throw terhadap efek charmed, dan sihir tidak dapat membuatmu tertidur.',
      Trance: 'Elf tidak perlu tidur. Sebagai gantinya, mereka bermeditasi dalam, tetap setengah sadar, selama 4 jam sehari.'
    },
    sub: {
      High: {
        'Elf Weapon Training': 'Kamu memiliki proficiency dengan longsword, shortsword, shortbow, dan longbow.',
        Cantrip: 'Kamu mengetahui satu cantrip pilihanmu dari daftar spell wizard.',
        'Extra Language': 'Kamu dapat berbicara, membaca, dan menulis satu bahasa tambahan pilihanmu.'
      },
      Wood: {
        'Elf Weapon Training': 'Kamu memiliki proficiency dengan longsword, shortsword, shortbow, dan longbow.',
        'Fleet of Foot': 'Kecepatan berjalan dasarmu meningkat menjadi 35 kaki.',
        'Mask of the Wild': 'Kamu dapat mencoba bersembunyi bahkan saat hanya sedikit tertutup dedaunan, hujan lebat, salju, kabut, dan fenomena alam lainnya.'
      },
      Drow: {
        'Superior Darkvision': 'Terbiasa dengan kedalaman Underdark, penglihatanmu unggul dalam kondisi gelap dan remang.',
        'Sunlight Sensitivity': 'Kamu mendapat disadvantage pada attack roll dan pemeriksaan Wisdom (Perception) berbasis penglihatan bila kamu, targetmu, atau yang kamu amati berada di bawah sinar matahari langsung.',
        'Drow Magic': 'Kamu mengetahui cantrip dancing lights. Saat mencapai level 3, kamu dapat merapal faerie fire sekali dengan trait ini; kemampuan itu pulih setelah long rest.',
        'Drow Weapon Training': 'Kamu memiliki proficiency dengan rapier, shortsword, dan hand crossbow.'
      }
    }
  },
  Dwarf: {
    blurb: 'Ahli dalam kerajinan, pertambangan, konstruksi, dan tradisi klan.',
    traits: {
      Darkvision: 'Terbiasa hidup di bawah tanah, penglihatanmu unggul dalam kondisi gelap dan remang.',
      'Dwarven Resilience': 'Kamu mendapat advantage pada saving throw terhadap racun, dan memiliki resistance terhadap damage racun.',
      'Dwarven Combat Training': 'Kamu memiliki proficiency dengan battleaxe, handaxe, light hammer, dan warhammer.',
      'Tool Proficiency': "Kamu mendapat proficiency dengan satu artisan's tools pilihanmu: smith's tools, brewer's supplies, atau mason's tools.",
      Stonecunning: 'Setiap kali melakukan pemeriksaan Intelligence (History) terkait asal-usul pahatan batu, kamu dianggap proficient dan menambahkan dua kali proficiency bonus-mu.'
    },
    sub: {
      Hill: { 'Dwarven Toughness': 'Hit point maksimummu bertambah 1, dan bertambah 1 lagi setiap kali kamu naik level.' },
      Mountain: { 'Dwarven Armor Training': 'Kamu memiliki proficiency dengan armor ringan dan sedang.' }
    }
  },
  Halfling: {
    blurb: 'Komunitas kecil dengan ikatan kuat pada keluarga, perjalanan, dan hidup sederhana.',
    traits: {
      Lucky: 'Saat mendapat angka 1 pada attack roll, ability check, atau saving throw, kamu dapat melempar ulang dadunya dan wajib memakai hasil baru.',
      Brave: 'Kamu mendapat advantage pada saving throw terhadap rasa takut (frightened).',
      'Halfling Nimbleness': 'Kamu dapat bergerak melewati ruang makhluk yang berukuran lebih besar darimu.'
    },
    sub: {
      Lightfoot: { 'Naturally Stealthy': 'Kamu dapat mencoba bersembunyi bahkan saat hanya terhalang makhluk yang setidaknya satu ukuran lebih besar darimu.' },
      Stout: { 'Stout Resilience': 'Kamu mendapat advantage pada saving throw terhadap racun, dan memiliki resistance terhadap damage racun.' }
    }
  },
  Gnome: {
    blurb: 'Penemu, peneliti, pengrajin, dan eksperimenter yang penuh rasa ingin tahu.',
    traits: {
      Darkvision: 'Terbiasa hidup di bawah tanah, penglihatanmu unggul dalam kondisi gelap dan remang.',
      'Gnome Cunning': 'Kamu mendapat advantage pada semua saving throw Intelligence, Wisdom, dan Charisma terhadap sihir.'
    },
    sub: {
      Forest: {
        'Natural Illusionist': 'Kamu mengetahui cantrip minor illusion. Intelligence adalah kemampuan spellcasting-mu untuk cantrip itu.',
        'Speak with Small Beasts': 'Melalui suara dan gerak tubuh, kamu dapat menyampaikan gagasan sederhana kepada beast berukuran Small atau lebih kecil.'
      },
      Rock: {
        "Artificer's Lore": 'Setiap kali melakukan pemeriksaan Intelligence (History) terkait item sihir, benda alkimia, atau perangkat teknologi, kamu dapat menambahkan dua kali proficiency bonus-mu.',
        Tinker: "Kamu memiliki proficiency dengan artisan's tools (tinker's tools)."
      }
    }
  },
  Dragonborn: {
    blurb: 'Bangsa yang membawa warisan naga dan tradisi kehormatan.',
    traits: {
      'Draconic Ancestry': 'Kamu memiliki leluhur naga. Pilih satu jenis naga dari tabel Draconic Ancestry di bawah. Breath weapon dan damage resistance-mu ditentukan oleh jenis naga tersebut.',
      'Breath Weapon': 'Kamu dapat memakai action-mu untuk menghembuskan energi yang merusak. Ukuran, bentuk, dan jenis damage-nya ditentukan oleh leluhur nagamu. Setiap makhluk di area harus melakukan saving throw (DC 8 + modifier Constitution + proficiency bonus-mu); gagal menerima 2d6 damage, berhasil menerima setengahnya. Damage naik menjadi 3d6 di level 6, 4d6 di level 11, dan 5d6 di level 16. Setelah dipakai, kamu harus menyelesaikan short atau long rest sebelum memakainya lagi.',
      'Damage Resistance': 'Kamu memiliki resistance terhadap jenis damage yang terkait dengan leluhur nagamu.'
    }
  },
  Tiefling: {
    blurb: 'Individu berdarah infernal yang mungkin menghadapi prasangka, meski masing-masing menempuh jalannya sendiri.',
    traits: {
      Darkvision: 'Berkat warisan infernal-mu, penglihatanmu unggul dalam kondisi gelap dan remang.',
      'Hellish Resistance': 'Kamu memiliki resistance terhadap damage api.',
      'Infernal Legacy': 'Kamu mengetahui cantrip thaumaturgy. Saat mencapai level 3, kamu dapat merapal hellish rebuke sebagai spell level 2 dengan trait ini; kemampuan itu pulih setelah long rest.'
    }
  },
  'Half-Elf': {
    blurb: 'Pengembara di antara dua dunia, dianugerahi ambisi manusia dan keanggunan elf.',
    traits: {
      Darkvision: 'Berkat darah elf-mu, penglihatanmu unggul dalam kondisi gelap dan remang.',
      'Fey Ancestry': 'Kamu mendapat advantage pada saving throw melawan efek charmed, dan sihir tidak dapat membuatmu tertidur.',
      'Skill Versatility': 'Kamu mendapat proficiency pada dua skill pilihanmu.',
      Languages: 'Kamu dapat berbicara, membaca, dan menulis Common, Elvish, dan satu bahasa tambahan pilihanmu.'
    }
  },
  'Half-Orc': {
    blurb: 'Komunitas beragam dengan budaya, kekuatan, dan sejarah yang bervariasi.',
    traits: {
      Darkvision: 'Berkat darah orc-mu, penglihatanmu unggul dalam kondisi gelap dan remang.',
      Menacing: 'Kamu mendapat proficiency pada skill Intimidation.',
      'Relentless Endurance': 'Saat hit point-mu turun ke 0 tetapi tidak langsung tewas, kamu dapat bertahan dengan 1 hit point.',
      'Savage Attacks': 'Saat mendapat critical hit dengan serangan senjata jarak dekat, kamu dapat melempar satu dadu damage senjata itu sekali lagi dan menambahkannya ke damage critical.'
    }
  },
  Aasimar: {
    blurb: 'Manusia fana yang disentuh cahaya surgawi—memancarkan sinar tenang dan rasa tujuan.',
    traits: {
      Darkvision: 'Diberkati jiwa yang bercahaya, penglihatanmu dapat dengan mudah menembus kegelapan.',
      'Celestial Resistance': 'Kamu memiliki resistance terhadap damage necrotic dan radiant.',
      'Healing Hands': 'Sebagai action, kamu dapat menyentuh makhluk dan memulihkan hit point-nya sebanyak levelmu.',
      'Light Bearer': 'Kamu mengetahui cantrip light. Charisma adalah kemampuan spellcasting-mu untuk cantrip itu.'
    },
    sub: {
      Protector: { 'Radiant Soul': 'Mulai level 3, kamu dapat memakai action untuk melepaskan energi ilahi di dalam dirimu: matamu berkilau dan dua sayap bercahaya tak berwujud tumbuh dari punggungmu.' },
      Scourge: { 'Radiant Consumption': 'Mulai level 3, kamu dapat memakai action untuk melepaskan energi ilahi di dalam dirimu: cahaya membakar memancar dari tubuh, mata, dan mulutmu, bahkan mengancam menghanguskanmu.' },
      Fallen: { 'Necrotic Shroud': 'Mulai level 3, kamu dapat memakai action untuk melepaskan energi ilahi di dalam dirimu: matamu berubah menjadi kolam kegelapan dan dua sayap tengkorak seperti hantu tumbuh dari punggungmu.' }
    }
  },
  Tabaxi: {
    blurb: 'Pengembara berwujud kucing yang digerakkan rasa ingin tahu, tertarik pada kisah, rahasia, dan harta yang hilang.',
    traits: {
      Darkvision: 'Kamu memiliki indra tajam seekor kucing, terutama dalam gelap.',
      'Feline Agility': 'Refleks dan kelincahanmu memungkinkanmu bergerak dengan ledakan kecepatan.',
      "Cat's Claws": 'Berkat cakarmu, kamu memiliki kecepatan memanjat 20 kaki.',
      "Cat's Talents": 'Kamu memiliki proficiency pada skill Perception dan Stealth.'
    }
  },
  Firbolg: {
    blurb: 'Kerabat raksasa hutan yang lembut, tinggal di rimba terdalam dan menjaganya dalam diam.',
    traits: {
      'Firbolg Magic': 'Kamu dapat merapal detect magic dan disguise self dengan trait ini, memakai Wisdom sebagai kemampuan spellcasting-nya.',
      'Hidden Step': 'Sebagai bonus action, kamu dapat menjadi tak terlihat secara magis hingga awal giliranmu berikutnya, atau hingga kamu menyerang, melempar damage, atau memaksa seseorang melakukan saving throw.',
      'Powerful Build': 'Kamu dihitung satu ukuran lebih besar saat menentukan kapasitas angkut serta berat yang dapat kamu dorong, seret, atau angkat.',
      'Speech of Beast and Leaf': 'Kamu dapat berkomunikasi secara terbatas dengan beast dan tumbuhan.'
    }
  },
  Kenku: {
    blurb: 'Bangsa mirip gagak yang berbicara dengan suara pinjaman dan mengingat setiap bunyi yang pernah mereka dengar.',
    traits: {
      'Expert Forgery': 'Kamu dapat meniru tulisan tangan dan hasil kerajinan makhluk lain.',
      'Kenku Training': 'Kamu proficient pada dua skill pilihanmu dari: Acrobatics, Deception, Stealth, dan Sleight of Hand.',
      Mimicry: 'Kamu dapat meniru suara yang pernah kamu dengar, termasuk suara orang.'
    }
  },
  Goblin: {
    blurb: 'Kecil, cepat, dan sering diremehkan—penyintas yang bertahan di tempat orang lain menyerah.',
    traits: {
      Darkvision: 'Kamu dapat melihat dalam cahaya remang sejauh 60 kaki seolah terang, dan dalam gelap seolah remang.',
      'Fury of the Small': 'Saat melukai makhluk yang ukurannya lebih besar darimu dengan serangan atau spell, kamu dapat membuat serangan itu memberikan damage tambahan.',
      'Nimble Escape': 'Kamu dapat melakukan action Disengage atau Hide sebagai bonus action di setiap giliranmu.'
    }
  },
  Orc: {
    blurb: 'Klan berkemauan keras dengan daya tahan luar biasa, dibentuk oleh kesulitan dan kesetiaan.',
    traits: {
      Darkvision: 'Kamu dapat melihat dalam cahaya remang sejauh 60 kaki seolah terang, dan dalam gelap seolah remang.',
      Aggressive: 'Sebagai bonus action, kamu dapat bergerak sejauh kecepatanmu menuju makhluk musuh yang dapat kamu lihat atau dengar.',
      'Primal Intuition': 'Kamu memiliki proficiency pada dua skill pilihanmu dari: Animal Handling, Insight, Intimidation, Medicine, Nature, Perception, dan Survival.',
      'Powerful Build': 'Kamu dihitung satu ukuran lebih besar saat menentukan kapasitas angkut serta berat yang dapat kamu dorong, seret, atau angkat.'
    }
  },
  Goliath: {
    blurb: 'Kaum pegunungan bertubuh menjulang yang menilai diri dari perbuatan dan persaingan yang adil.',
    traits: {
      'Natural Athlete': 'Kamu memiliki proficiency pada skill Athletics.',
      "Stone's Endurance": 'Kamu dapat memusatkan diri untuk sesekali mengabaikan luka.',
      'Powerful Build': 'Kamu dihitung satu ukuran lebih besar saat menentukan kapasitas angkut serta berat yang dapat kamu dorong, seret, atau angkat.',
      'Mountain Born': 'Kamu memiliki resistance terhadap damage dingin, dan terbiasa dengan ketinggian, termasuk di atas 20.000 kaki.'
    }
  },
  Genasi: {
    blurb: 'Bangsa berdarah elemen yang warisan udara, tanah, api, atau airnya tampak jelas.',
    sub: {
      Air: {
        'Unending Breath': 'Kamu dapat menahan napas tanpa batas selama tidak incapacitated.',
        'Mingle with the Wind': 'Kamu dapat merapal levitate sekali dengan trait ini tanpa komponen material; kemampuan itu pulih setelah long rest.'
      },
      Earth: {
        'Earth Walk': 'Kamu dapat melintasi medan sulit dari tanah atau batu tanpa menghabiskan gerakan tambahan.',
        'Merge with Stone': 'Kamu dapat merapal pass without trace sekali dengan trait ini tanpa komponen material; kemampuan itu pulih setelah long rest.'
      },
      Fire: {
        Darkvision: 'Kamu dapat melihat dalam cahaya remang sejauh 60 kaki seolah terang, dan dalam gelap seolah remang.',
        'Fire Resistance': 'Kamu memiliki resistance terhadap damage api.',
        'Reach to the Blaze': 'Kamu mengetahui cantrip produce flame. Saat mencapai level 3, kamu dapat merapal burning hands sekali sebagai spell level 1; kemampuan itu pulih setelah long rest.'
      },
      Water: {
        'Acid Resistance': 'Kamu memiliki resistance terhadap damage asam.',
        Amphibious: 'Kamu dapat bernapas di udara dan di dalam air.',
        Swim: 'Kamu memiliki kecepatan berenang 30 kaki.',
        'Call to the Wave': 'Kamu mengetahui cantrip shape water. Saat mencapai level 3, kamu dapat merapal create or destroy water sekali sebagai spell level 2; kemampuan itu pulih setelah long rest.'
      }
    }
  },
  Tortle: {
    blurb: 'Pengembara bercangkang yang sabar, membawa rumah mereka di punggung.',
    traits: {
      Claws: 'Cakarmu adalah senjata alami yang dapat kamu pakai untuk serangan tanpa senjata.',
      'Hold Breath': 'Kamu dapat menahan napas hingga 1 jam sekaligus.',
      'Natural Armor': 'Karena cangkang dan bentuk tubuhmu, kamu tidak cocok mengenakan armor.',
      'Shell Defense': 'Kamu dapat menarik diri ke dalam cangkang sebagai action.',
      'Survival Instinct': 'Kamu mendapat proficiency pada skill Survival.'
    }
  },
  Lizardfolk: {
    blurb: 'Kaum rawa dan sungai bermata dingin yang pragmatis, memandang dunia dari sudut bertahan hidup.',
    traits: {
      'Swim Speed': 'Kamu memiliki kecepatan berenang 30 kaki.',
      Bite: 'Rahang bertaringmu adalah senjata alami yang dapat kamu pakai untuk serangan tanpa senjata.',
      'Cunning Artisan': 'Saat short rest, kamu dapat mengambil tulang dan kulit dari makhluk yang terbunuh (Small atau lebih besar) untuk membuat perisai, gada, lembing, atau beberapa dart.',
      'Hold Breath': 'Kamu dapat menahan napas hingga 15 menit sekaligus.',
      "Hunter's Lore": 'Kamu mendapat proficiency pada dua skill pilihanmu dari: Animal Handling, Nature, Perception, Stealth, dan Survival.',
      'Natural Armor': 'Kulitmu keras dan bersisik. Saat tidak memakai armor, AC-mu 13 + modifier Dexterity-mu.',
      'Hungry Jaws': 'Dalam pertempuran, kamu dapat menceburkan diri ke dalam amukan memangsa yang buas.'
    }
  },
  Shifter: {
    blurb: 'Kaum dengan sentuhan sifat buas, mampu membiarkan sisi liarnya muncul ke permukaan.',
    traits: {
      Darkvision: 'Penglihatanmu unggul dalam kondisi gelap dan remang.',
      Shifting: 'Sebagai bonus action, kamu dapat mengambil wujud yang lebih buas.'
    },
    sub: {
      Beasthide: {
        'Natural Athlete': 'Kamu memiliki proficiency pada skill Athletics.',
        'Shifting Feature': 'Setiap kali berubah wujud, kamu mendapat tambahan 1d6 temporary hit point.'
      },
      Longtooth: {
        Fierce: 'Kamu memiliki proficiency pada skill Intimidation.',
        'Shifting Feature': 'Saat berubah wujud, kamu dapat memakai taring panjangmu untuk serangan tanpa senjata sebagai bonus action.'
      },
      Swiftstride: {
        Graceful: 'Kamu memiliki proficiency pada skill Acrobatics.',
        'Shifting Feature': 'Saat berubah wujud, kecepatan berjalanmu bertambah 10 kaki.'
      },
      Wildhunt: {
        'Natural Tracker': 'Kamu memiliki proficiency pada skill Survival.',
        'Shifting Feature': 'Saat berubah wujud, kamu mendapat advantage pada pemeriksaan Wisdom, dan tidak ada makhluk dalam radius 30 kaki yang dapat menyerangmu dengan advantage, kecuali kamu incapacitated.'
      }
    }
  }
};

const sizeId = { Small: 'Kecil', Medium: 'Sedang' };

const fixStat = (s) =>
  s
    .replace('All +1', 'Semua +1')
    .replace('two others +1', 'dua lainnya +1')
    .replace('By subrace', 'Sesuai subras')
    .replace('by element', 'sesuai elemen')
    .replace(/(\d+) of choice/, '$1 pilihan')
    .replace(/(\d+) ft\./g, '$1 kaki')
    .replace('climb', 'panjat')
    .replace('swim', 'renang');

/** Returns the species entry in the requested language (falls back to English). */
export function localizeSpecies(r, lang) {
  if (lang !== 'id') return r;
  const L = speciesId[r.name] ?? {};
  return {
    ...r,
    blurb: L.blurb ?? r.blurb,
    ability: fixStat(r.ability),
    speed: fixStat(r.speed),
    size: r.size.split('/').map((s) => sizeId[s] ?? s).join('/'),
    traits: r.traits.map((t) => ({ ...t, text: L.traits?.[t.name] ?? t.text })),
    subraces: r.subraces.map((s) => ({
      ...s,
      ability: fixStat(s.ability),
      traits: s.traits.map((t) => ({ ...t, text: L.sub?.[s.name]?.[t.name] ?? t.text }))
    }))
  };
}
