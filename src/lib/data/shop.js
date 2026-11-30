// Equipment price lists for the Shop section.
// Each weapon row: [name, damage, damageType, properties, mastery, weight, cost]
export const weapons = [
  {
    id: 'simpleMelee',
    items: [
      ['Club', '1d4', 'Bludgeoning', 'Light', 'Slow', '2 lb.', '1 SP'],
      ['Dagger', '1d4', 'Piercing', 'Finesse, Light, Thrown (Range 20/60)', 'Nick', '1 lb.', '2 GP'],
      ['Greatclub', '1d8', 'Bludgeoning', 'Two-Handed', 'Push', '10 lb.', '2 SP'],
      ['Handaxe', '1d6', 'Slashing', 'Light, Thrown (Range 20/60)', 'Vex', '2 lb.', '5 GP'],
      ['Javelin', '1d6', 'Piercing', 'Thrown (Range 30/120)', 'Slow', '2 lb.', '5 SP'],
      ['Light Hammer', '1d4', 'Bludgeoning', 'Light, Thrown (Range 20/60)', 'Nick', '2 lb.', '2 GP'],
      ['Mace', '1d6', 'Bludgeoning', '—', 'Sap', '4 lb.', '5 GP'],
      ['Quarterstaff', '1d6', 'Bludgeoning', 'Versatile (1d8)', 'Topple', '4 lb.', '2 SP'],
      ['Sickle', '1d4', 'Slashing', 'Light', 'Nick', '2 lb.', '1 GP'],
      ['Spear', '1d6', 'Piercing', 'Thrown (Range 20/60), Versatile (1d8)', 'Sap', '3 lb.', '1 GP']
    ]
  },
  {
    id: 'simpleRanged',
    items: [
      ['Dart', '1d4', 'Piercing', 'Finesse, Thrown (Range 20/60)', 'Vex', '1/4 lb.', '5 CP'],
      ['Light Crossbow', '1d8', 'Piercing', 'Ammunition (Range 80/320; Bolt), Loading, Two-Handed', 'Slow', '5 lb.', '25 GP'],
      ['Shortbow', '1d6', 'Piercing', 'Ammunition (Range 80/320; Arrow), Two-Handed', 'Vex', '2 lb.', '25 GP'],
      ['Sling', '1d4', 'Bludgeoning', 'Ammunition (Range 30/120; Bullet)', 'Slow', '—', '1 SP']
    ]
  },
  {
    id: 'martialMelee',
    items: [
      ['Battleaxe', '1d8', 'Slashing', 'Versatile (1d10)', 'Topple', '4 lb.', '10 GP'],
      ['Flail', '1d8', 'Bludgeoning', '—', 'Sap', '2 lb.', '10 GP'],
      ['Glaive', '1d10', 'Slashing', 'Heavy, Reach, Two-Handed', 'Graze', '6 lb.', '20 GP'],
      ['Greataxe', '1d12', 'Slashing', 'Heavy, Two-Handed', 'Cleave', '7 lb.', '30 GP'],
      ['Greatsword', '2d6', 'Slashing', 'Heavy, Two-Handed', 'Graze', '6 lb.', '50 GP'],
      ['Halberd', '1d10', 'Slashing', 'Heavy, Reach, Two-Handed', 'Cleave', '6 lb.', '20 GP'],
      ['Lance', '1d10', 'Piercing', 'Heavy, Reach, Two-Handed (unless mounted)', 'Topple', '6 lb.', '10 GP'],
      ['Longsword', '1d8', 'Slashing', 'Versatile (1d10)', 'Sap', '3 lb.', '15 GP'],
      ['Maul', '2d6', 'Bludgeoning', 'Heavy, Two-Handed', 'Topple', '10 lb.', '10 GP'],
      ['Morningstar', '1d8', 'Piercing', '—', 'Sap', '4 lb.', '15 GP'],
      ['Pike', '1d10', 'Piercing', 'Heavy, Reach, Two-Handed', 'Push', '18 lb.', '5 GP'],
      ['Rapier', '1d8', 'Piercing', 'Finesse', 'Vex', '2 lb.', '25 GP'],
      ['Scimitar', '1d6', 'Slashing', 'Finesse, Light', 'Nick', '3 lb.', '25 GP'],
      ['Shortsword', '1d6', 'Piercing', 'Finesse, Light', 'Vex', '2 lb.', '10 GP'],
      ['Trident', '1d8', 'Piercing', 'Thrown (Range 20/60), Versatile (1d10)', 'Topple', '4 lb.', '5 GP'],
      ['Warhammer', '1d8', 'Bludgeoning', 'Versatile (1d10)', 'Push', '5 lb.', '15 GP'],
      ['War Pick', '1d8', 'Piercing', 'Versatile (1d10)', 'Sap', '2 lb.', '5 GP'],
      ['Whip', '1d4', 'Slashing', 'Finesse, Reach', 'Slow', '3 lb.', '2 GP']
    ]
  },
  {
    id: 'martialRanged',
    items: [
      ['Blowgun', '1', 'Piercing', 'Ammunition (Range 25/100; Needle), Loading', 'Vex', '1 lb.', '10 GP'],
      ['Hand Crossbow', '1d6', 'Piercing', 'Ammunition (Range 30/120; Bolt), Light, Loading', 'Vex', '3 lb.', '75 GP'],
      ['Heavy Crossbow', '1d10', 'Piercing', 'Ammunition (Range 100/400; Bolt), Heavy, Loading, Two-Handed', 'Push', '18 lb.', '50 GP'],
      ['Longbow', '1d8', 'Piercing', 'Ammunition (Range 150/600; Arrow), Heavy, Two-Handed', 'Slow', '2 lb.', '50 GP'],
      ['Musket', '1d12', 'Piercing', 'Ammunition (Range 40/120; Bullet), Loading, Two-Handed', 'Slow', '10 lb.', '500 GP'],
      ['Pistol', '1d10', 'Piercing', 'Ammunition (Range 30/90; Bullet), Loading', 'Vex', '3 lb.', '250 GP']
    ]
  }
];

// [name, weight, cost, magical?]
export const gear = [
  ['Acid', '1 lb.', '25 GP'],
  ["Alchemist's Fire", '1 lb.', '50 GP'],
  ['Ammunition', 'Varies', 'Varies'],
  ['Antitoxin', '—', '50 GP'],
  ['Arcane Focus', 'Varies', 'Varies'],
  ['Backpack', '5 lb.', '2 GP'],
  ['Ball Bearings', '2 lb.', '1 GP'],
  ['Barrel', '70 lb.', '2 GP'],
  ['Basket', '2 lb.', '4 SP'],
  ['Bedroll', '7 lb.', '1 GP'],
  ['Bell', '—', '1 GP'],
  ['Blanket', '3 lb.', '5 SP'],
  ['Block and Tackle', '5 lb.', '1 GP'],
  ['Book', '5 lb.', '25 GP'],
  ['Bottle, Glass', '2 lb.', '2 GP'],
  ['Bucket', '2 lb.', '5 CP'],
  ["Burglar's Pack", '42 lb.', '16 GP'],
  ['Caltrops', '2 lb.', '1 GP'],
  ['Candle', '—', '1 CP'],
  ['Case, Crossbow Bolt', '1 lb.', '1 GP'],
  ['Case, Map or Scroll', '1 lb.', '1 GP'],
  ['Chain', '10 lb.', '5 GP'],
  ['Chest', '25 lb.', '5 GP'],
  ["Climber's Kit", '12 lb.', '25 GP'],
  ['Clothes, Fine', '6 lb.', '15 GP'],
  ["Clothes, Traveler's", '4 lb.', '2 GP'],
  ['Component Pouch', '2 lb.', '25 GP'],
  ['Costume', '4 lb.', '5 GP'],
  ['Crowbar', '5 lb.', '2 GP'],
  ["Diplomat's Pack", '39 lb.', '39 GP'],
  ['Druidic Focus', 'Varies', 'Varies'],
  ["Dungeoneer's Pack", '55 lb.', '12 GP'],
  ["Entertainer's Pack", '58½ lb.', '40 GP'],
  ["Explorer's Pack", '55 lb.', '10 GP'],
  ['Flask', '1 lb.', '2 CP'],
  ['Grappling Hook', '4 lb.', '2 GP'],
  ["Healer's Kit", '3 lb.', '5 GP'],
  ['Holy Symbol', 'Varies', 'Varies'],
  ['Holy Water', '1 lb.', '25 GP'],
  ['Hunting Trap', '25 lb.', '5 GP'],
  ['Ink', '—', '10 GP'],
  ['Ink Pen', '—', '2 CP'],
  ['Jug', '4 lb.', '2 CP'],
  ['Ladder', '25 lb.', '1 SP'],
  ['Lamp', '1 lb.', '5 SP'],
  ['Lantern, Bullseye', '2 lb.', '10 GP'],
  ['Lantern, Hooded', '2 lb.', '5 GP'],
  ['Lock', '1 lb.', '10 GP'],
  ['Magnifying Glass', '—', '100 GP'],
  ['Manacles', '6 lb.', '2 GP'],
  ['Map', '—', '1 GP'],
  ['Mirror', '1/2 lb.', '5 GP'],
  ['Net', '3 lb.', '1 GP'],
  ['Oil', '1 lb.', '1 SP'],
  ['Paper', '—', '2 SP'],
  ['Parchment', '—', '1 SP'],
  ['Perfume', '—', '5 GP'],
  ['Poison, Basic', '—', '100 GP'],
  ['Pole', '7 lb.', '5 CP'],
  ['Pot, Iron', '10 lb.', '2 GP'],
  ['Potion of Healing', '1/2 lb.', '50 GP', true],
  ['Pouch', '1 lb.', '5 SP'],
  ["Priest's Pack", '29 lb.', '33 GP'],
  ['Quiver', '1 lb.', '1 GP'],
  ['Ram, Portable', '35 lb.', '4 GP'],
  ['Rations', '2 lb.', '5 SP'],
  ['Robe', '4 lb.', '1 GP'],
  ['Rope', '5 lb.', '1 GP'],
  ['Sack', '1/2 lb.', '1 CP'],
  ["Scholar's Pack", '22 lb.', '40 GP'],
  ['Shovel', '5 lb.', '2 GP'],
  ['Signal Whistle', '—', '5 CP'],
  ['Spell Scroll (Cantrip)', '—', '30 GP', true],
  ['Spell Scroll (Level 1)', '—', '50 GP', true],
  ['Spikes, Iron', '5 lb.', '1 GP'],
  ['Spyglass', '1 lb.', '1,000 GP'],
  ['String', '—', '1 SP'],
  ['Tent', '20 lb.', '2 GP'],
  ['Tinderbox', '1 lb.', '5 SP'],
  ['Torch', '1 lb.', '1 CP'],
  ['Vial', '—', '1 GP'],
  ['Waterskin', '5 lb. (full)', '2 SP']
];

// [name, armorClass, strength, stealth, weight, cost]
export const armor = [
  {
    id: 'light',
    items: [
      ['Padded Armor', '11 + Dex modifier', '—', 'Disadvantage', '8 lb.', '5 GP'],
      ['Leather Armor', '11 + Dex modifier', '—', '—', '10 lb.', '10 GP'],
      ['Studded Leather Armor', '12 + Dex modifier', '—', '—', '13 lb.', '45 GP']
    ]
  },
  {
    id: 'medium',
    items: [
      ['Hide Armor', '12 + Dex modifier (max 2)', '—', '—', '12 lb.', '10 GP'],
      ['Chain Shirt', '13 + Dex modifier (max 2)', '—', '—', '20 lb.', '50 GP'],
      ['Scale Mail', '14 + Dex modifier (max 2)', '—', 'Disadvantage', '45 lb.', '50 GP'],
      ['Breastplate', '14 + Dex modifier (max 2)', '—', '—', '20 lb.', '400 GP'],
      ['Half Plate Armor', '15 + Dex modifier (max 2)', '—', 'Disadvantage', '40 lb.', '750 GP']
    ]
  },
  {
    id: 'heavy',
    items: [
      ['Ring Mail', '14', '—', 'Disadvantage', '40 lb.', '30 GP'],
      ['Chain Mail', '16', 'Str 13', 'Disadvantage', '55 lb.', '75 GP'],
      ['Splint Armor', '17', 'Str 15', 'Disadvantage', '60 lb.', '200 GP'],
      ['Plate Armor', '18', 'Str 15', 'Disadvantage', '65 lb.', '1,500 GP']
    ]
  },
  {
    id: 'shield',
    items: [['Shield', '+2', '—', '—', '6 lb.', '10 GP']]
  }
];
