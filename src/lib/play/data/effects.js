// Toggleable effects (buffs). While active they change the numbers on the sheet
// and are added to rolls automatically, and they show as a marker on the token.
//
// mods:
//   dmg:        { amount, melee? }   flat damage added to weapon attacks (melee only if set)
//   dmgAbility: 'str'                only for attacks using this ability
//   extraDice:  '1d6'                extra damage dice on hits ('weapon' or 'any' via extraOn)
//   hitBonus:   n                    added to weapon attack rolls
//   hitDice / saveDice: '1d4'        added to attack rolls / saving throws (Bless)
//   ac / acSet(c,d) / acMin          AC bonus, replacement AC, minimum AC
//   adv:        ['str']              advantage on checks and saves with these abilities
//   speed:      n                    extra speed
//   tempHp:     n                    temporary HP gained when switched on
//   resist:     text                 shown as a reminder
export const EFFECTS = {
  rage: {
    name: 'Rage', icon: 'flame', color: '#e0503c', resource: 'Rage', duration: '1 min',
    mods: { dmg: { amount: 2, melee: true }, dmgAbility: 'str', adv: ['str'], resist: 'bludgeoning, piercing, slashing' }
  },
  huntersMark: {
    name: "Hunter's Mark", icon: 'compass', color: '#5fbf6a', spell: "Hunter's Mark", concentration: true, duration: '1 h',
    mods: { extraDice: '1d6', extraOn: 'weapon' }
  },
  hex: {
    name: 'Hex', icon: 'eye', color: '#a25ad8', spell: 'Hex', concentration: true, duration: '1 h',
    mods: { extraDice: '1d6', extraOn: 'any', extraType: 'necrotic' }
  },
  shield: { name: 'Shield', icon: 'shield', color: '#7fd3e6', spell: 'Shield', duration: 'until your next turn', mods: { ac: 5 } },
  mageArmor: {
    name: 'Mage Armor', icon: 'rune', color: '#4f86c6', spell: 'Mage Armor', duration: '8 h',
    mods: { acSet: (c, d) => 13 + d.mods.dex }
  },
  barkskin: { name: 'Barkskin', icon: 'leaf', color: '#8a6a3a', spell: 'Barkskin', concentration: true, duration: '1 h', mods: { acMin: 16 } },
  sacredWeapon: {
    name: 'Sacred Weapon', icon: 'sun', color: '#f0d47a', resource: 'Channel Divinity', duration: '1 min',
    mods: { hitBonus: 2 }
  },
  armorOfAgathys: { name: 'Armor of Agathys', icon: 'shield', color: '#9fd0f0', spell: 'Armor of Agathys', duration: '1 h', mods: { tempHp: 10 } },
  shifting: { name: 'Shifting', icon: 'hand', color: '#b08a5a', resource: 'Shifting', duration: '1 min', mods: { tempHp: 5, speed: 10 } },
  // Buffs usually cast by an ally — available to every hero.
  blessed: { name: 'Blessed', icon: 'star', color: '#f4d98b', duration: '1 min', universal: true, mods: { hitDice: '1d4', saveDice: '1d4' } },
  shieldOfFaith: { name: 'Shield of Faith', icon: 'shield', color: '#e8c66e', duration: '10 min', universal: true, mods: { ac: 2 } }
};

const UNIVERSAL = Object.keys(EFFECTS).filter((k) => EFFECTS[k].universal);

/** Effects a character can switch on: their own plus the universal ally buffs. */
export const effectsFor = (c) => [...new Set([...(c.effects ?? []), ...UNIVERSAL])];

/** Which of a character's effects is cast by this spell (if any). */
export const effectForSpell = (c, spellName) => effectsFor(c).find((id) => EFFECTS[id].spell === spellName) ?? null;
