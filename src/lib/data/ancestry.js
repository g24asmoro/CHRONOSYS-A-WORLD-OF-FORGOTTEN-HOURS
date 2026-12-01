// Dragonborn — Draconic Ancestry table (PHB 2014).
// [dragon, colour, damage type, breath area, saving throw]
export const ancestry = [
  ['Black', '#3a3a44', 'Acid', 'line', 'DEX'],
  ['Blue', '#3f7fd6', 'Lightning', 'line', 'DEX'],
  ['Brass', '#c9a24a', 'Fire', 'line', 'DEX'],
  ['Bronze', '#a8703a', 'Lightning', 'line', 'DEX'],
  ['Copper', '#c4683a', 'Acid', 'line', 'DEX'],
  ['Gold', '#e8c04a', 'Fire', 'cone', 'DEX'],
  ['Green', '#3f9a5a', 'Poison', 'cone', 'CON'],
  ['Red', '#c9352f', 'Fire', 'cone', 'DEX'],
  ['Silver', '#c4ccd6', 'Cold', 'cone', 'CON'],
  ['White', '#eef2f6', 'Cold', 'cone', 'CON']
];

export const ancestryId = {
  dragons: { Black: 'Hitam', Blue: 'Biru', Brass: 'Kuningan', Bronze: 'Perunggu', Copper: 'Tembaga', Gold: 'Emas', Green: 'Hijau', Red: 'Merah', Silver: 'Perak', White: 'Putih' },
  damage: { Acid: 'Asam', Lightning: 'Petir', Fire: 'Api', Poison: 'Racun', Cold: 'Dingin' }
};
