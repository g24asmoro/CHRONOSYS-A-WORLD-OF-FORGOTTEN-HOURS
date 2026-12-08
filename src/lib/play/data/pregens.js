// Ready-made level 3 characters, one per class (D&D 5e 2014 rules).
// Derived numbers (modifiers, proficiency, skill and save bonuses) are computed in rules.js.
// Feature and spell texts are short paraphrases for quick reference at the table.

const P = (species) => `./species/${species}-sm.webp`;

export const pregens = [
  {
    id: 'garran', name: 'Garran Holt', species: 'Human', class: 'fighter', subclass: 'Champion', level: 3,
    portrait: P('human'),
    abilities: { str: 16, dex: 13, con: 15, int: 9, wis: 13, cha: 11 },
    saves: ['str', 'con'], skills: ['athletics', 'intimidation', 'perception', 'survival'],
    hp: 28, hitDice: '3d10', ac: 18, acNote: 'Chain mail + shield', speed: 30,
    attacks: [
      { name: 'Longsword', ability: 'str', damage: '1d8', dmgBonus: 2, type: 'slashing', range: '5 ft', crit: 19, notes: 'Dueling +2 damage' },
      { name: 'Javelin', ability: 'str', damage: '1d6', type: 'piercing', range: '30/120 ft', crit: 19 }
    ],
    resources: [
      { name: 'Second Wind', max: 1, recharge: 'short', roll: '1d10+3', heal: true },
      { name: 'Action Surge', max: 1, recharge: 'short' }
    ],
    features: [
      { name: 'Fighting Style: Dueling', text: '+2 damage when wielding a melee weapon in one hand and no other weapon.' },
      { name: 'Second Wind', text: 'Bonus action: regain 1d10 + 3 HP. Once per short rest.' },
      { name: 'Action Surge', text: 'Take one additional action on your turn. Once per short rest.' },
      { name: 'Improved Critical', text: 'Your weapon attacks score a critical hit on a 19 or 20.' }
    ],
    inventory: ['Chain mail', 'Shield', 'Longsword', '4 javelins', "Explorer's pack", 'Insignia of rank'], gold: 12
  },
  {
    id: 'pip', name: 'Pip Thistledown', species: 'Halfling', class: 'rogue', subclass: 'Thief', level: 3,
    portrait: P('halfling'),
    abilities: { str: 8, dex: 17, con: 14, int: 12, wis: 10, cha: 14 },
    saves: ['dex', 'int'], skills: ['acrobatics', 'deception', 'investigation', 'perception', 'sleight of hand', 'stealth'],
    expertise: ['stealth', 'sleight of hand'],
    hp: 24, hitDice: '3d8', ac: 14, acNote: 'Leather armor', speed: 25,
    attacks: [
      { name: 'Shortsword', ability: 'dex', damage: '1d6', type: 'piercing', range: '5 ft' },
      { name: 'Shortbow', ability: 'dex', damage: '1d6', type: 'piercing', range: '80/320 ft' },
      { name: 'Sneak Attack', damage: '2d6', addMod: false, type: 'extra', noHit: true, notes: 'Once per turn with advantage or an ally adjacent to the target' }
    ],
    resources: [],
    features: [
      { name: 'Sneak Attack (2d6)', text: 'Once per turn, deal extra 2d6 damage with a finesse or ranged attack if you have advantage, or an ally is next to the target.' },
      { name: 'Cunning Action', text: 'Bonus action: Dash, Disengage or Hide.' },
      { name: 'Fast Hands', text: 'Cunning Action can also Use an Object or make a Sleight of Hand check.' },
      { name: 'Lucky', text: 'Reroll a natural 1 on an attack, ability check or saving throw.' },
      { name: 'Naturally Stealthy', text: 'You can hide behind a creature at least one size larger than you.' }
    ],
    inventory: ['Leather armor', 'Shortsword', 'Shortbow + 20 arrows', "Thieves' tools", "Burglar's pack"], gold: 25
  },
  {
    id: 'seraphine', name: 'Seraphine Vael', species: 'Elf', class: 'wizard', subclass: 'School of Evocation', level: 3, effects: ['mageArmor', 'shield'],
    portrait: P('elf'),
    abilities: { str: 8, dex: 16, con: 13, int: 16, wis: 12, cha: 10 },
    saves: ['int', 'wis'], skills: ['arcana', 'history', 'insight', 'investigation', 'perception'],
    hp: 17, hitDice: '3d6', ac: 13, acNote: '16 with Mage Armor', speed: 30, darkvision: 60,
    spellcasting: 'int', slots: { 1: 4, 2: 2 },
    attacks: [{ name: 'Dagger', ability: 'dex', damage: '1d4', type: 'piercing', range: '20/60 ft' }],
    spells: [
      { name: 'Fire Bolt', level: 0, attack: true, damage: '1d10', type: 'fire', range: '120 ft' },
      { name: 'Mage Hand', level: 0, range: '30 ft', text: 'A spectral hand that can manipulate objects.' },
      { name: 'Light', level: 0, range: 'Touch', text: 'An object sheds bright light in a 20 ft radius.' },
      { name: 'Prestidigitation', level: 0, range: '10 ft', text: 'Minor magical tricks.' },
      { name: 'Magic Missile', level: 1, damage: '3d4+3', type: 'force', range: '120 ft', text: 'Three darts that always hit (1d4 + 1 each).' },
      { name: 'Shield', level: 1, range: 'Self', text: 'Reaction: +5 AC until your next turn.' },
      { name: 'Mage Armor', level: 1, range: 'Touch', text: 'AC becomes 13 + Dex for 8 hours.' },
      { name: 'Sleep', level: 1, damage: '5d8', type: 'HP of creatures', range: '90 ft', text: 'Puts creatures to sleep, lowest HP first.' },
      { name: 'Misty Step', level: 2, range: 'Self', text: 'Bonus action: teleport up to 30 ft.' },
      { name: 'Scorching Ray', level: 2, attack: true, damage: '2d6', type: 'fire', range: '120 ft', text: 'Three rays; roll each separately.' }
    ],
    resources: [{ name: 'Arcane Recovery', max: 1, recharge: 'long' }],
    features: [
      { name: 'Arcane Recovery', text: 'Once per day after a short rest, recover spell slots totalling up to level 2.' },
      { name: 'Sculpt Spells', text: 'Protect allies from your evocation spells.' },
      { name: 'Fey Ancestry', text: 'Advantage against being charmed; magic can’t put you to sleep.' },
      { name: 'Trance', text: 'Meditate 4 hours instead of sleeping.' }
    ],
    inventory: ['Quarterstaff', 'Dagger', 'Spellbook', 'Arcane focus (crystal)', "Scholar's pack"], gold: 10
  },
  {
    id: 'brenna', name: 'Brenna Ironvow', species: 'Dwarf', class: 'cleric', subclass: 'Life Domain', level: 3,
    portrait: P('dwarf'),
    abilities: { str: 14, dex: 10, con: 15, int: 8, wis: 16, cha: 12 },
    saves: ['wis', 'cha'], skills: ['history', 'insight', 'medicine', 'religion'],
    hp: 27, hitDice: '3d8', ac: 18, acNote: 'Chain mail + shield', speed: 25, darkvision: 60,
    spellcasting: 'wis', slots: { 1: 4, 2: 2 },
    attacks: [{ name: 'Warhammer', ability: 'str', damage: '1d8', type: 'bludgeoning', range: '5 ft' }],
    spells: [
      { name: 'Sacred Flame', level: 0, save: 'dex', damage: '1d8', type: 'radiant', range: '60 ft' },
      { name: 'Guidance', level: 0, range: 'Touch', text: 'Target adds 1d4 to one ability check.' },
      { name: 'Spare the Dying', level: 0, range: 'Touch', text: 'Stabilize a creature at 0 HP.' },
      { name: 'Cure Wounds', level: 1, heal: '1d8+6', range: 'Touch', text: 'Includes Disciple of Life.' },
      { name: 'Healing Word', level: 1, heal: '1d4+6', range: '60 ft', text: 'Bonus action. Includes Disciple of Life.' },
      { name: 'Bless', level: 1, range: '30 ft', text: 'Up to three creatures add 1d4 to attacks and saves.' },
      { name: 'Guiding Bolt', level: 1, attack: true, damage: '4d6', type: 'radiant', range: '120 ft', text: 'Next attack on the target has advantage.' },
      { name: 'Spiritual Weapon', level: 2, attack: true, damage: '1d8+3', type: 'force', range: '60 ft', text: 'Bonus action floating weapon.' },
      { name: 'Lesser Restoration', level: 2, range: 'Touch', text: 'End a disease or a condition.' }
    ],
    resources: [{ name: 'Channel Divinity', max: 1, recharge: 'short' }],
    features: [
      { name: 'Disciple of Life', text: 'Healing spells restore extra HP equal to 2 + the spell’s level.' },
      { name: 'Preserve Life', text: 'Channel Divinity: divide 15 HP of healing among creatures within 30 ft.' },
      { name: 'Dwarven Resilience', text: 'Advantage on saves against poison; resistance to poison damage.' },
      { name: 'Dwarven Toughness', text: 'Hit point maximum increased by 1 per level (included).' }
    ],
    inventory: ['Chain mail', 'Shield', 'Warhammer', 'Holy symbol', "Priest's pack"], gold: 15
  },
  {
    id: 'kharza', name: 'Kharza Bonebreaker', species: 'Half-Orc', class: 'barbarian', subclass: 'Path of the Berserker', level: 3, effects: ['rage'],
    portrait: P('half-orc'),
    abilities: { str: 17, dex: 14, con: 14, int: 8, wis: 12, cha: 10 },
    saves: ['str', 'con'], skills: ['athletics', 'intimidation', 'perception', 'survival'],
    hp: 32, hitDice: '3d12', ac: 14, acNote: 'Unarmored Defense', speed: 30, darkvision: 60,
    attacks: [
      { name: 'Greataxe', ability: 'str', damage: '1d12', type: 'slashing', range: '5 ft' },
      { name: 'Handaxe', ability: 'str', damage: '1d6', type: 'slashing', range: '20/60 ft' }
    ],
    resources: [{ name: 'Rage', max: 3, recharge: 'long' }],
    features: [
      { name: 'Rage', text: 'Bonus action: advantage on Strength checks/saves, +2 melee damage, resistance to bludgeoning, piercing and slashing. 1 minute.' },
      { name: 'Reckless Attack', text: 'Attack with advantage on Strength melee attacks; attacks against you have advantage until your next turn.' },
      { name: 'Danger Sense', text: 'Advantage on Dexterity saves against effects you can see.' },
      { name: 'Frenzy', text: 'While raging, make one melee attack as a bonus action each turn (exhaustion afterwards).' },
      { name: 'Relentless Endurance', text: 'Once per long rest, drop to 1 HP instead of 0.' },
      { name: 'Savage Attacks', text: 'On a melee critical hit, roll one extra weapon damage die.' }
    ],
    inventory: ['Greataxe', '2 handaxes', "Explorer's pack", '4 javelins'], gold: 10
  },
  {
    id: 'lyra', name: 'Lyra Wren', species: 'Half-Elf', class: 'bard', subclass: 'College of Lore', level: 3,
    portrait: P('half-elf'),
    abilities: { str: 8, dex: 15, con: 14, int: 12, wis: 10, cha: 17 },
    saves: ['dex', 'cha'], skills: ['deception', 'history', 'insight', 'performance', 'perception', 'persuasion'],
    expertise: ['performance', 'persuasion'],
    hp: 24, hitDice: '3d8', ac: 13, acNote: 'Leather armor', speed: 30, darkvision: 60,
    spellcasting: 'cha', slots: { 1: 4, 2: 2 },
    attacks: [{ name: 'Rapier', ability: 'dex', damage: '1d8', type: 'piercing', range: '5 ft' }],
    spells: [
      { name: 'Vicious Mockery', level: 0, save: 'wis', damage: '1d4', type: 'psychic', range: '60 ft', text: 'Target has disadvantage on its next attack.' },
      { name: 'Minor Illusion', level: 0, range: '30 ft', text: 'Create a sound or an image.' },
      { name: 'Healing Word', level: 1, heal: '1d4+3', range: '60 ft', text: 'Bonus action.' },
      { name: 'Dissonant Whispers', level: 1, save: 'wis', damage: '3d6', type: 'psychic', range: '60 ft', text: 'On a fail, the target must use its reaction to flee.' },
      { name: 'Faerie Fire', level: 1, save: 'dex', range: '60 ft', text: 'Attacks against affected creatures have advantage.' },
      { name: 'Charm Person', level: 1, save: 'wis', range: '30 ft', text: 'A humanoid regards you as a friendly acquaintance.' },
      { name: 'Shatter', level: 2, save: 'con', damage: '3d8', type: 'thunder', range: '60 ft' },
      { name: 'Invisibility', level: 2, range: 'Touch', text: 'A creature becomes invisible for up to 1 hour.' }
    ],
    resources: [{ name: 'Bardic Inspiration (d6)', max: 3, recharge: 'long' }],
    features: [
      { name: 'Bardic Inspiration', text: 'Bonus action: give a creature a d6 to add to one check, attack or save.' },
      { name: 'Jack of All Trades', text: 'Add +1 to ability checks you are not proficient in.' },
      { name: 'Song of Rest', text: 'Allies who spend Hit Dice during a short rest regain an extra 1d6 HP.' },
      { name: 'Cutting Words', text: 'Reaction: spend Bardic Inspiration to subtract the die from an enemy’s roll.' },
      { name: 'Fey Ancestry', text: 'Advantage against being charmed; magic can’t put you to sleep.' }
    ],
    inventory: ['Leather armor', 'Rapier', 'Lute', "Entertainer's pack", 'Dagger'], gold: 15
  },
  {
    id: 'oakhem', name: 'Oakhem Mossbeard', species: 'Firbolg', class: 'druid', subclass: 'Circle of the Land (Forest)', level: 3, effects: ['barkskin'],
    portrait: P('firbolg'),
    abilities: { str: 14, dex: 12, con: 14, int: 10, wis: 17, cha: 8 },
    saves: ['int', 'wis'], skills: ['animal handling', 'medicine', 'nature', 'survival'],
    hp: 24, hitDice: '3d8', ac: 15, acNote: 'Hide armor + wooden shield', speed: 30,
    spellcasting: 'wis', slots: { 1: 4, 2: 2 },
    attacks: [
      { name: 'Quarterstaff (Shillelagh)', ability: 'wis', damage: '1d8', type: 'bludgeoning', range: '5 ft', notes: 'Uses Wisdom while Shillelagh is active' },
      { name: 'Sling', ability: 'dex', damage: '1d4', type: 'bludgeoning', range: '30/120 ft' }
    ],
    spells: [
      { name: 'Produce Flame', level: 0, attack: true, damage: '1d8', type: 'fire', range: '30 ft' },
      { name: 'Shillelagh', level: 0, range: 'Touch', text: 'Bonus action: staff uses Wisdom and deals 1d8.' },
      { name: 'Guidance', level: 0, range: 'Touch', text: 'Target adds 1d4 to one ability check.' },
      { name: 'Entangle', level: 1, save: 'str', range: '90 ft', text: 'Grasping plants restrain creatures in a 20 ft square.' },
      { name: 'Cure Wounds', level: 1, heal: '1d8+3', range: 'Touch' },
      { name: 'Thunderwave', level: 1, save: 'con', damage: '2d8', type: 'thunder', range: 'Self (15 ft cube)', text: 'Pushes creatures 10 ft on a fail.' },
      { name: 'Goodberry', level: 1, range: 'Touch', text: '10 berries that each restore 1 HP.' },
      { name: 'Moonbeam', level: 2, save: 'con', damage: '2d10', type: 'radiant', range: '120 ft' },
      { name: 'Barkskin', level: 2, range: 'Touch', text: 'AC can’t be lower than 16.' }
    ],
    resources: [
      { name: 'Wild Shape', max: 2, recharge: 'short' },
      { name: 'Natural Recovery', max: 1, recharge: 'long' }
    ],
    features: [
      { name: 'Wild Shape', text: 'Turn into a beast of CR 1/4 (no flying or swimming) twice per short rest.' },
      { name: 'Natural Recovery', text: 'Once per day after a short rest, recover spell slots totalling up to level 2.' },
      { name: 'Firbolg Magic', text: 'Cast Detect Magic and Disguise Self once per short rest.' },
      { name: 'Hidden Step', text: 'Bonus action: turn invisible until your next turn. Once per short rest.' },
      { name: 'Speech of Beast and Leaf', text: 'Communicate simply with beasts and plants.' }
    ],
    inventory: ['Hide armor', 'Wooden shield', 'Quarterstaff', 'Sling', 'Druidic focus', "Herbalism kit"], gold: 8
  },
  {
    id: 'mirrow', name: 'Mirrow Quickpaw', species: 'Tabaxi', class: 'monk', subclass: 'Way of the Open Hand', level: 3,
    portrait: P('tabaxi'),
    abilities: { str: 10, dex: 17, con: 13, int: 8, wis: 14, cha: 13 },
    saves: ['str', 'dex'], skills: ['acrobatics', 'insight', 'perception', 'stealth'],
    hp: 21, hitDice: '3d8', ac: 15, acNote: 'Unarmored Defense', speed: 40, darkvision: 60,
    attacks: [
      { name: 'Unarmed Strike', ability: 'dex', damage: '1d4', type: 'bludgeoning', range: '5 ft', notes: 'Martial Arts: also as a bonus action' },
      { name: 'Shortsword', ability: 'dex', damage: '1d6', type: 'piercing', range: '5 ft' },
      { name: 'Cat’s Claws', ability: 'dex', damage: '1d4', type: 'slashing', range: '5 ft' },
      { name: 'Dart', ability: 'dex', damage: '1d4', type: 'piercing', range: '20/60 ft' }
    ],
    resources: [{ name: 'Ki', max: 3, recharge: 'short' }],
    features: [
      { name: 'Martial Arts', text: 'Use Dexterity for unarmed strikes and monk weapons; unarmed strike as a bonus action.' },
      { name: 'Flurry of Blows', text: '1 ki: two unarmed strikes as a bonus action.' },
      { name: 'Patient Defense / Step of the Wind', text: '1 ki: Dodge, or Disengage/Dash with doubled jump, as a bonus action.' },
      { name: 'Deflect Missiles', text: 'Reaction: reduce ranged weapon damage by 1d10 + 6.' },
      { name: 'Open Hand Technique', text: 'Flurry hits can knock prone, push 15 ft or stop reactions.' },
      { name: 'Feline Agility', text: 'Double your speed for one turn; recharge by not moving for a turn.' }
    ],
    inventory: ['Shortsword', '10 darts', "Explorer's pack", 'Prayer beads'], gold: 6
  },
  {
    id: 'torvash', name: 'Torvash Kaelenor', species: 'Dragonborn', class: 'paladin', subclass: 'Oath of Devotion', level: 3, effects: ['sacredWeapon'],
    portrait: P('dragonborn'),
    abilities: { str: 17, dex: 10, con: 13, int: 8, wis: 12, cha: 15 },
    saves: ['wis', 'cha'], skills: ['athletics', 'insight', 'persuasion', 'religion'],
    hp: 25, hitDice: '3d10', ac: 19, acNote: 'Chain mail + shield + Defense', speed: 30,
    spellcasting: 'cha', slots: { 1: 3 },
    attacks: [
      { name: 'Longsword', ability: 'str', damage: '1d8', type: 'slashing', range: '5 ft' },
      { name: 'Javelin', ability: 'str', damage: '1d6', type: 'piercing', range: '30/120 ft' },
      { name: 'Divine Smite', damage: '2d8', addMod: false, type: 'radiant', noHit: true, notes: 'Spend a spell slot on a hit (+1d8 vs undead/fiends)' },
      { name: 'Breath Weapon (Red)', save: 'dex', saveDC: 11, damage: '2d6', addMod: false, type: 'fire', noHit: true, range: '15 ft cone', notes: 'Once per short rest' }
    ],
    spells: [
      { name: 'Bless', level: 1, range: '30 ft', text: 'Up to three creatures add 1d4 to attacks and saves.' },
      { name: 'Cure Wounds', level: 1, heal: '1d8+2', range: 'Touch' },
      { name: 'Shield of Faith', level: 1, range: '60 ft', text: '+2 AC to a creature (concentration).' },
      { name: 'Protection from Evil and Good', level: 1, range: 'Touch', text: 'Oath spell.' },
      { name: 'Sanctuary', level: 1, save: 'wis', range: '30 ft', text: 'Oath spell: attackers must save to target the creature.' }
    ],
    resources: [
      { name: 'Lay on Hands (HP)', max: 15, recharge: 'long' },
      { name: 'Channel Divinity', max: 1, recharge: 'short' },
      { name: 'Breath Weapon', max: 1, recharge: 'short' }
    ],
    features: [
      { name: 'Divine Smite', text: 'On a melee hit, spend a spell slot for +2d8 radiant damage.' },
      { name: 'Lay on Hands', text: 'Pool of 15 HP to heal by touch.' },
      { name: 'Sacred Weapon', text: 'Channel Divinity: add +2 to attack rolls with your weapon for 1 minute.' },
      { name: 'Divine Health', text: 'Immune to disease.' },
      { name: 'Draconic Ancestry (Red)', text: 'Resistance to fire; 15 ft cone of fire breath (DEX save).' }
    ],
    inventory: ['Chain mail', 'Shield', 'Longsword', '5 javelins', 'Holy symbol', "Priest's pack"], gold: 10
  },
  {
    id: 'ryn', name: 'Ryn Ashpelt', species: 'Shifter', class: 'ranger', subclass: 'Hunter', level: 3, effects: ['huntersMark', 'shifting'],
    portrait: P('shifter'),
    abilities: { str: 12, dex: 17, con: 14, int: 10, wis: 14, cha: 9 },
    saves: ['str', 'dex'], skills: ['athletics', 'nature', 'perception', 'stealth', 'survival'],
    hp: 28, hitDice: '3d10', ac: 15, acNote: 'Studded leather', speed: 30, darkvision: 60,
    spellcasting: 'wis', slots: { 1: 3 },
    attacks: [
      { name: 'Longbow', ability: 'dex', hit: 7, damage: '1d8', type: 'piercing', range: '150/600 ft', notes: 'Archery +2 to hit (included)' },
      { name: 'Shortsword', ability: 'dex', damage: '1d6', type: 'piercing', range: '5 ft' },
      { name: 'Colossus Slayer', damage: '1d8', addMod: false, type: 'extra', noHit: true, notes: 'Once per turn vs a creature below its HP maximum' }
    ],
    spells: [
      { name: "Hunter's Mark", level: 1, damage: '1d6', type: 'extra', range: '90 ft', text: 'Bonus action: +1d6 damage to the marked target.' },
      { name: 'Cure Wounds', level: 1, heal: '1d8+2', range: 'Touch' },
      { name: 'Fog Cloud', level: 1, range: '120 ft', text: 'A 20 ft sphere of heavy fog.' }
    ],
    resources: [{ name: 'Shifting', max: 1, recharge: 'short' }],
    features: [
      { name: 'Favored Enemy & Natural Explorer', text: 'Expertise in tracking favored foes and moving through favored terrain.' },
      { name: 'Primeval Awareness', text: 'Spend a slot to sense certain creature types nearby.' },
      { name: 'Colossus Slayer', text: 'Once per turn, +1d8 damage to a creature that is below its HP maximum.' },
      { name: 'Shifting (Swiftstride)', text: 'Bonus action: gain 5 temporary HP, +10 ft speed for 1 minute.' }
    ],
    inventory: ['Studded leather', 'Longbow + 20 arrows', '2 shortswords', "Explorer's pack"], gold: 14
  },
  {
    id: 'ember', name: 'Ember Solace', species: 'Genasi', class: 'sorcerer', subclass: 'Draconic Bloodline (Red)', level: 3, effects: ['shield'],
    portrait: P('genasi'),
    abilities: { str: 8, dex: 13, con: 16, int: 11, wis: 12, cha: 15 },
    saves: ['con', 'cha'], skills: ['arcana', 'insight', 'intimidation', 'persuasion'],
    hp: 26, hitDice: '3d6', ac: 14, acNote: 'Draconic Resilience', speed: 30, darkvision: 60,
    spellcasting: 'cha', slots: { 1: 4, 2: 2 },
    attacks: [{ name: 'Dagger', ability: 'dex', damage: '1d4', type: 'piercing', range: '20/60 ft' }],
    spells: [
      { name: 'Fire Bolt', level: 0, attack: true, damage: '1d10', type: 'fire', range: '120 ft' },
      { name: 'Shocking Grasp', level: 0, attack: true, damage: '1d8', type: 'lightning', range: 'Touch', text: 'Target can’t take reactions.' },
      { name: 'Produce Flame', level: 0, attack: true, damage: '1d8', type: 'fire', range: '30 ft', text: 'Genasi racial cantrip.' },
      { name: 'Mage Hand', level: 0, range: '30 ft', text: 'A spectral hand that can manipulate objects.' },
      { name: 'Burning Hands', level: 1, save: 'dex', damage: '3d6', type: 'fire', range: '15 ft cone' },
      { name: 'Chromatic Orb', level: 1, attack: true, damage: '3d8', type: 'any element', range: '90 ft' },
      { name: 'Shield', level: 1, range: 'Self', text: 'Reaction: +5 AC until your next turn.' },
      { name: 'Scorching Ray', level: 2, attack: true, damage: '2d6', type: 'fire', range: '120 ft', text: 'Three rays; roll each separately.' }
    ],
    resources: [{ name: 'Sorcery Points', max: 3, recharge: 'long' }],
    features: [
      { name: 'Metamagic: Quickened & Twinned', text: 'Spend sorcery points to cast as a bonus action, or target a second creature.' },
      { name: 'Font of Magic', text: 'Convert spell slots and sorcery points.' },
      { name: 'Draconic Resilience', text: '+1 HP per level and AC 13 + Dex without armor (included).' },
      { name: 'Fire Resistance', text: 'Genasi: resistance to fire damage.' }
    ],
    inventory: ['2 daggers', 'Arcane focus (ember orb)', "Explorer's pack"], gold: 9
  },
  {
    id: 'vesper', name: 'Vesper Nightthorn', species: 'Tiefling', class: 'warlock', subclass: 'The Fiend', level: 3, effects: ['hex', 'armorOfAgathys'],
    portrait: P('tiefling'),
    abilities: { str: 8, dex: 13, con: 14, int: 11, wis: 12, cha: 17 },
    saves: ['wis', 'cha'], skills: ['arcana', 'deception', 'intimidation', 'investigation'],
    hp: 24, hitDice: '3d8', ac: 12, acNote: 'Leather armor', speed: 30, darkvision: 60,
    spellcasting: 'cha', slots: { 2: 2 }, pact: true,
    attacks: [
      { name: 'Pact Blade', ability: 'cha', damage: '1d8', type: 'slashing', range: '5 ft', notes: 'Pact of the Blade weapon' },
      { name: 'Dagger', ability: 'dex', damage: '1d4', type: 'piercing', range: '20/60 ft' }
    ],
    spells: [
      { name: 'Eldritch Blast', level: 0, attack: true, damage: '1d10+3', type: 'force', range: '120 ft', text: 'Agonizing Blast included.' },
      { name: 'Thaumaturgy', level: 0, range: '30 ft', text: 'Minor wonders (tiefling).' },
      { name: 'Minor Illusion', level: 0, range: '30 ft', text: 'Create a sound or an image.' },
      { name: 'Hex', level: 1, damage: '1d6', type: 'necrotic', range: '90 ft', text: 'Bonus action: +1d6 necrotic on hits; disadvantage on one ability.' },
      { name: 'Hellish Rebuke', level: 1, save: 'dex', damage: '3d10', type: 'fire', range: '60 ft', text: 'Reaction when damaged (cast at 2nd level).' },
      { name: 'Armor of Agathys', level: 1, range: 'Self', text: '10 temporary HP; attackers take 10 cold damage (2nd level).' },
      { name: 'Burning Hands', level: 1, save: 'dex', damage: '4d6', type: 'fire', range: '15 ft cone', text: 'Cast at 2nd level.' },
      { name: 'Misty Step', level: 2, range: 'Self', text: 'Bonus action: teleport up to 30 ft.' }
    ],
    resources: [],
    features: [
      { name: 'Pact Magic', text: 'Two 2nd-level slots that recover on a short rest.' },
      { name: "Dark One's Blessing", text: 'Reduce a hostile creature to 0 HP: gain 6 temporary HP.' },
      { name: 'Agonizing Blast', text: 'Add Charisma to Eldritch Blast damage.' },
      { name: "Devil's Sight", text: 'See normally in darkness, magical or not, up to 120 ft.' },
      { name: 'Hellish Resistance', text: 'Tiefling: resistance to fire damage.' }
    ],
    inventory: ['Leather armor', 'Pact blade', '2 daggers', 'Arcane focus (rod)', "Scholar's pack"], gold: 11
  }
];

export const pregenById = Object.fromEntries(pregens.map((p) => [p.id, p]));
