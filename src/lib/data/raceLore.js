// Chronosys flavor + portrait settings for each playable people.
// Rules data (ability scores, traits, subraces) lives in races.json,
// extracted from the 5e.tools 2014 dataset.

export const raceLore = {
  Human: {
    group: 'common',
    blurb: 'Widespread, building many kingdoms, cities, and communities shaped by diverse cultures.',
    look: { skin: '#d8a47f', hair: '#4a2f1d', hairStyle: 'short', eyes: '#4b6b8a', cloak: '#6b2f3a', bg: '#3a2a1e', beard: 'stubble' }
  },
  Elf: {
    group: 'common',
    blurb: 'Known for tradition, artistry, and their ties to forests and long histories.',
    look: { skin: '#f1d3b5', hair: '#e8d08a', hairStyle: 'long', ears: 'pointed', eyes: '#3f9a6b', cloak: '#2f5a3a', bg: '#1d3324', headW: 0.92, headH: 1.06 }
  },
  Dwarf: {
    group: 'common',
    blurb: 'Masters of craftsmanship, mining, construction, and clan traditions.',
    look: { skin: '#d79b76', hair: '#9a4a22', hairStyle: 'short', beard: 'braided', eyes: '#3a2a1a', ears: 'round', cloak: '#5a5a66', bg: '#33261e', headW: 1.12, headH: 0.96, nose: 'big', armor: true }
  },
  Halfling: {
    group: 'common',
    blurb: 'Small communities with strong bonds of family, travel, and simple living.',
    look: { skin: '#e7b993', hair: '#6b3d1e', hairStyle: 'curly', eyes: '#5a3a1a', ears: 'pointed', cloak: '#7a6a2e', bg: '#33301c', headW: 1.02, headH: 0.94, freckles: true }
  },
  Gnome: {
    group: 'common',
    blurb: 'Inventors, researchers, artisans, and curious experimenters.',
    look: { skin: '#e9c09c', hair: '#e8e8e8', hairStyle: 'wild', eyes: '#3f7fb0', ears: 'pointed', nose: 'big', cloak: '#7a3a6b', bg: '#2e1f33', headW: 1.04, headH: 0.95, goggles: true }
  },
  Dragonborn: {
    group: 'common',
    blurb: 'A people bearing draconic heritage and traditions of honor.',
    look: { skin: '#b5463a', hair: 'none', hairStyle: 'bald', eyes: '#f2c94c', snout: 'dragon', horns: 'dragon', scales: true, cloak: '#2e2e3a', bg: '#3a1a14', headW: 1.06, armor: true }
  },
  Tiefling: {
    group: 'common',
    blurb: 'Individuals with infernal heritage who may face prejudice, though each follows their own path.',
    look: { skin: '#a8414f', hair: '#1c1426', hairStyle: 'long', eyes: '#f5d061', eyeGlow: true, horns: 'ram', ears: 'pointed', cloak: '#2a1a33', bg: '#2a1020' }
  },
  'Half-Orc': {
    group: 'common',
    blurb: 'Diverse communities with varied cultures, strength, and histories.',
    look: { skin: '#8aa171', hair: '#1d1d1d', hairStyle: 'topknot', eyes: '#b5562e', ears: 'pointed', tusks: 'small', cloak: '#5a3a24', bg: '#23301c', headW: 1.1, brow: true }
  },
  Aasimar: {
    group: 'other',
    blurb: 'Mortals touched by celestial light—carrying a quiet radiance and a sense of purpose.',
    look: { skin: '#f3dcc0', hair: '#f6e7b0', hairStyle: 'long', eyes: '#fff2b3', eyeGlow: true, halo: true, cloak: '#e6dcc0', bg: '#3d351c' }
  },
  Tabaxi: {
    group: 'other',
    blurb: 'Feline wanderers driven by curiosity, drawn to stories, secrets, and lost treasures.',
    look: { skin: '#d99a48', hair: 'none', hairStyle: 'bald', eyes: '#9fd66b', ears: 'cat', cat: true, stripes: true, cloak: '#2e4a5a', bg: '#1e2a33' }
  },
  Firbolg: {
    group: 'other',
    blurb: 'Gentle forest giants-kin who keep to the deep woods and guard them quietly.',
    look: { skin: '#8fa3b8', hair: '#c47a3a', hairStyle: 'long', beard: 'braided', eyes: '#3a2a1a', ears: 'droop', nose: 'cow', cloak: '#4a6b3a', bg: '#1c2e22', headW: 1.12, headH: 1.04 }
  },
  Kenku: {
    group: 'other',
    blurb: 'Raven-like folk who speak in borrowed voices and remember every sound they hear.',
    look: { skin: '#2a2a33', hair: '#1a1a22', hairStyle: 'feathers', eyes: '#e8e0c8', beak: true, cloak: '#4a2e2e', bg: '#1a1a24' }
  },
  Goblin: {
    group: 'other',
    blurb: 'Small, quick, and underestimated—survivors who thrive where others give up.',
    look: { skin: '#7fa04a', hair: '#1d1d1d', hairStyle: 'bald', eyes: '#f2c94c', ears: 'wide', nose: 'pointy', tusks: 'tiny', cloak: '#5a3a24', bg: '#22301a', headW: 0.98, headH: 0.9 }
  },
  Orc: {
    group: 'other',
    blurb: 'Strong-willed clans of fierce endurance, shaped by hardship and loyalty.',
    look: { skin: '#6f8f55', hair: '#121212', hairStyle: 'mohawk', eyes: '#d24a2e', ears: 'pointed', tusks: 'big', cloak: '#3a2a1e', bg: '#1f2a17', headW: 1.14, brow: true }
  },
  Goliath: {
    group: 'other',
    blurb: 'Towering mountain folk who measure themselves by deeds and fair competition.',
    look: { skin: '#9aa0a6', hair: 'none', hairStyle: 'bald', eyes: '#5ab0d0', marks: true, cloak: '#4a4a5a', bg: '#22262e', headW: 1.1, headH: 1.04, brow: true }
  },
  Genasi: {
    group: 'other',
    blurb: 'Elemental-blooded people whose air, earth, fire, or water heritage shows plainly.',
    look: { skin: '#d06a3a', hair: '#ffb347', hairStyle: 'flame', eyes: '#ffe28a', eyeGlow: true, cloak: '#3a1a14', bg: '#3a160c' }
  },
  Tortle: {
    group: 'other',
    blurb: 'Patient shelled wanderers who carry their home on their backs.',
    look: { skin: '#6f9a6a', hair: 'none', hairStyle: 'bald', eyes: '#2a2a2a', shell: true, beakMouth: true, cloak: '#7a6a3a', bg: '#1c2e2a', headW: 1.06, headH: 0.98 }
  },
  Lizardfolk: {
    group: 'other',
    blurb: 'Cold-eyed pragmatists of marsh and river who see the world in terms of survival.',
    look: { skin: '#4f8a6a', hair: 'none', hairStyle: 'bald', eyes: '#f2d04c', snout: 'lizard', frill: true, scales: true, cloak: '#3a3a24', bg: '#15261e' }
  },
  Shifter: {
    group: 'other',
    blurb: 'Folk with a touch of the beast, able to let their wild nature rise to the surface.',
    look: { skin: '#c9946b', hair: '#6b5a4a', hairStyle: 'wild', beard: 'sideburns', eyes: '#e0b43a', ears: 'pointed', tusks: 'fangs', cloak: '#4a3a2a', bg: '#2a2218', brow: true }
  }
};

export const sourceNames = {
  PHB: "Player's Handbook",
  VGM: "Volo's Guide to Monsters",
  EEPC: "Elemental Evil Player's Companion",
  TTP: 'The Tortle Package',
  ERLW: 'Eberron: Rising from the Last War'
};

export const raceUrl = (name, source) =>
  `https://2014.5e.tools/races.html#${name.toLowerCase().replace(/\s+/g, '%20')}_${source.toLowerCase()}`;
