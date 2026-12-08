// The 12 PHB (2014) classes: hit die, saving throws and a colour/icon for the UI.
export const classes = {
  barbarian: { name: 'Barbarian', hitDie: 12, saves: ['str', 'con'], color: '#c9533c', icon: 'swords' },
  bard: { name: 'Bard', hitDie: 8, saves: ['dex', 'cha'], color: '#c56bb5', icon: 'star' },
  cleric: { name: 'Cleric', hitDie: 8, saves: ['wis', 'cha'], color: '#e8c66e', icon: 'sun' },
  druid: { name: 'Druid', hitDie: 8, saves: ['int', 'wis'], color: '#6fa85a', icon: 'leaf' },
  fighter: { name: 'Fighter', hitDie: 10, saves: ['str', 'con'], color: '#b0703e', icon: 'shield' },
  monk: { name: 'Monk', hitDie: 8, saves: ['str', 'dex'], color: '#5fb3a5', icon: 'hand' },
  paladin: { name: 'Paladin', hitDie: 10, saves: ['wis', 'cha'], color: '#f0d47a', icon: 'crown' },
  ranger: { name: 'Ranger', hitDie: 10, saves: ['str', 'dex'], color: '#4f8a4c', icon: 'compass' },
  rogue: { name: 'Rogue', hitDie: 8, saves: ['dex', 'int'], color: '#7a7f8c', icon: 'lock' },
  sorcerer: { name: 'Sorcerer', hitDie: 6, saves: ['con', 'cha'], color: '#e0703f', icon: 'bolt' },
  warlock: { name: 'Warlock', hitDie: 8, saves: ['wis', 'cha'], color: '#8a5ac4', icon: 'eye' },
  wizard: { name: 'Wizard', hitDie: 6, saves: ['int', 'wis'], color: '#4f86c6', icon: 'book' }
};
