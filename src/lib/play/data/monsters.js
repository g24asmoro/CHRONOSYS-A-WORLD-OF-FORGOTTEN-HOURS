// Common low-level monsters (5e SRD 5.1 stat blocks, condensed).
export const monsters = [
  { id: 'goblin', name: 'Goblin', cr: '1/4', ac: 15, hp: 7, speed: 30, dex: 14, size: 1, color: '#6f8a3a',
    attacks: [{ name: 'Scimitar', hit: 4, damage: '1d6+2', type: 'slashing' }, { name: 'Shortbow', hit: 4, damage: '1d6+2', type: 'piercing' }],
    notes: 'Nimble Escape: Disengage or Hide as a bonus action.' },
  { id: 'kobold', name: 'Kobold', cr: '1/8', ac: 12, hp: 5, speed: 30, dex: 15, size: 1, color: '#a8643a',
    attacks: [{ name: 'Dagger', hit: 4, damage: '1d4+2', type: 'piercing' }, { name: 'Sling', hit: 4, damage: '1d4+2', type: 'bludgeoning' }],
    notes: 'Pack Tactics: advantage when an ally is next to the target. Sunlight sensitivity.' },
  { id: 'giant-rat', name: 'Giant Rat', cr: '1/8', ac: 12, hp: 7, speed: 30, dex: 15, size: 1, color: '#7a6a5a',
    attacks: [{ name: 'Bite', hit: 4, damage: '1d4+2', type: 'piercing' }], notes: 'Pack Tactics.' },
  { id: 'wolf', name: 'Wolf', cr: '1/4', ac: 13, hp: 11, speed: 40, dex: 15, size: 1, color: '#8a8f99',
    attacks: [{ name: 'Bite', hit: 4, damage: '2d4+2', type: 'piercing' }],
    notes: 'Pack Tactics. On a bite hit, DC 11 Strength save or knocked prone.' },
  { id: 'skeleton', name: 'Skeleton', cr: '1/4', ac: 13, hp: 13, speed: 30, dex: 14, size: 1, color: '#d8d2bf',
    attacks: [{ name: 'Shortsword', hit: 4, damage: '1d6+2', type: 'piercing' }, { name: 'Shortbow', hit: 4, damage: '1d6+2', type: 'piercing' }],
    notes: 'Vulnerable to bludgeoning; immune to poison.' },
  { id: 'zombie', name: 'Zombie', cr: '1/4', ac: 8, hp: 22, speed: 20, dex: 6, size: 1, color: '#5f7a5a',
    attacks: [{ name: 'Slam', hit: 3, damage: '1d6+1', type: 'bludgeoning' }],
    notes: 'Undead Fortitude: when reduced to 0 HP, CON save (DC 5 + damage) to drop to 1 HP instead.' },
  { id: 'bandit', name: 'Bandit', cr: '1/8', ac: 12, hp: 11, speed: 30, dex: 12, size: 1, color: '#8a5a3a',
    attacks: [{ name: 'Scimitar', hit: 3, damage: '1d6+1', type: 'slashing' }, { name: 'Light Crossbow', hit: 3, damage: '1d8+1', type: 'piercing' }] },
  { id: 'cultist', name: 'Cultist', cr: '1/8', ac: 12, hp: 9, speed: 30, dex: 12, size: 1, color: '#6a3a5a',
    attacks: [{ name: 'Scimitar', hit: 3, damage: '1d6+1', type: 'slashing' }], notes: 'Advantage on saves against being charmed or frightened.' },
  { id: 'orc', name: 'Orc', cr: '1/2', ac: 13, hp: 15, speed: 30, dex: 12, size: 1, color: '#5a7a3a',
    attacks: [{ name: 'Greataxe', hit: 5, damage: '1d12+3', type: 'slashing' }, { name: 'Javelin', hit: 5, damage: '1d6+3', type: 'piercing' }],
    notes: 'Aggressive: bonus action to move toward a hostile creature.' },
  { id: 'dire-wolf', name: 'Dire Wolf', cr: '1', ac: 14, hp: 37, speed: 50, dex: 15, size: 2, color: '#5a5f6a',
    attacks: [{ name: 'Bite', hit: 5, damage: '2d6+3', type: 'piercing' }],
    notes: 'Pack Tactics. On a bite hit, DC 13 Strength save or knocked prone.' },
  { id: 'bugbear', name: 'Bugbear', cr: '1', ac: 16, hp: 27, speed: 30, dex: 14, size: 1, color: '#8a6a3a',
    attacks: [{ name: 'Morningstar', hit: 4, damage: '2d8+2', type: 'piercing' }, { name: 'Javelin', hit: 4, damage: '1d6+2', type: 'piercing' }],
    notes: 'Surprise Attack: +2d6 damage against a surprised creature.' },
  // ---- The Voices Beneath the Hour (module-specific) ----
  { id: 'echo-husk', name: 'Echo Husk', cr: '1/4', ac: 12, hp: 11, speed: 30, dex: 13, size: 1, color: '#4a5a8a', module: 'voices',
    attacks: [{ name: 'Echo Touch', hit: 4, damage: '1d6+2', type: 'necrotic' }],
    notes: 'Menyerang target terdekat, tidak mengejar keluar bangunan. Saat jatuh, pecah menjadi debu dan memutar kata “bawah”.' },
  { id: 'echo-warden', name: 'Echo Warden', cr: '2', ac: 13, hp: 42, speed: 30, dex: 14, size: 1, color: '#3a6ab0', module: 'voices',
    attacks: [
      { name: 'Echo Strike', hit: 4, damage: '1d6+2', type: 'necrotic', note: 'Multiattack: 2×' },
      { name: 'Borrowed Moment', save: 'WIS', saveDC: 12, recharge: '5–6', note: 'Gagal: speed 0 sampai awal giliran berikutnya, mendengar suara masa lalunya.' }
    ],
    notes: 'Resist necrotic · immune charmed · darkvision 60 ft · Wis save +3. Reaksi Repeated Gesture (1/ronde): kurangi damage 3 saat terkena serangan.' },
  { id: 'ogre', name: 'Ogre', cr: '2', ac: 11, hp: 59, speed: 40, dex: 8, size: 2, color: '#9a7a4a',
    attacks: [{ name: 'Greatclub', hit: 6, damage: '2d8+4', type: 'bludgeoning' }, { name: 'Javelin', hit: 6, damage: '2d6+4', type: 'piercing' }] }
];

export const monsterById = Object.fromEntries(monsters.map((m) => [m.id, m]));
