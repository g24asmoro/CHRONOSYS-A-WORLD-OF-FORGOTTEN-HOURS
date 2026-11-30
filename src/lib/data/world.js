// All lore below is taken from the Chronosys World Setting document.

export const tagline = 'A World of Forgotten Hours';
export const openingQuote =
  'Time is not a river that flows. It is something that once shattered—and the world lives among its fragments.';

export const about = [
  'Chronosys is a fantasy world built upon the remnants of ancient civilizations, rival kingdoms, forests that conceal secrets, and magic that sometimes exceeds the bounds of nature. Beneath everyday life, time itself bears an old wound. Certain places experience events that should not be possible: echoes of the past, days that repeat, objects that age in an instant, or memories belonging to no one.',
  'This world is a stage for adventures that may begin with something simple—a village, a rumor, or a request for help—yet gradually reveal secrets far greater than anyone imagined.'
];

export const anomalies = [
  { icon: 'echo', title: 'Echoes of the Past', text: 'Voices and scenes long gone replay where they once happened.' },
  { icon: 'loop', title: 'Days That Repeat', text: 'Some places live the same day twice—or more.' },
  { icon: 'hourglass', title: 'Sudden Aging', text: 'Objects wither, rust, or crumble in an instant.' },
  { icon: 'memory', title: 'Orphan Memories', text: 'Recollections that belong to no one at all.' }
];

export const eras = [
  {
    id: 'before',
    numeral: 'I',
    name: 'The Era Before Time',
    text: 'Legends speak of an age when the world had no calendars, kingdoms, or borders. Primordial forces shaped the land, seas, sky, life, and the laws of nature. The stories told by different peoples vary, but all describe an age so ancient that it cannot be measured by ordinary history.'
  },
  {
    id: 'arcanum',
    numeral: 'II',
    name: 'The Era of Arcanum',
    text: 'A civilization known as The Architects rose to become a center of knowledge and magic. They studied an energy called Chronos—not merely time, but the structure binding events, memories, and possibilities. Their legacy survives in ruins, mysterious machines, and artifacts scattered across Elarion.'
  },
  {
    id: 'sundering',
    numeral: 'III',
    name: 'The Sundering of Hours',
    text: 'A grand experiment by the Architects ended in catastrophe—a calamity that destroyed the heart of their civilization and left behind temporal anomalies. Historical records contradict one another; some were lost, some censored, and others may have been deliberately altered.'
  },
  {
    id: 'kingdoms',
    numeral: 'IV',
    name: 'The Era of Kingdoms',
    text: 'The surviving peoples rebuilt their world. Kingdoms, trading cities, forest communities, and mountain strongholds rose from the ruins. Knowledge of Chronos became taboo, dangerous, or little more than legend. Yet ancient artifacts continue to surface, and temporal anomalies still occur.'
  }
];

export const regions = [
  {
    id: 'valdoria',
    name: 'The Kingdom of Valdoria',
    short: 'Valdoria',
    meta: [
      ['Capital', 'Asterra'],
      ['Ruler', 'King Aldric III']
    ],
    color: '#c9a24a',
    text: 'A human kingdom known for stone roads, fortified towns, royal law, and flourishing trade networks. Its influence reaches across many towns and villages in western Elarion.',
    places: [
      ['Eldermere', 'The starting town of many tales—home to some 8,000 people.'],
      ['Greymoor', 'A small town amid farmland and misty fields, known for its market and travel routes.'],
      ['Stonebridge', 'A strategic town at the crossing of a river and major road, vital to trade and troop movement.']
    ]
  },
  {
    id: 'ironhold',
    name: 'The Ironhold Dominion',
    short: 'Ironhold',
    meta: [
      ['Capital', 'Karak Varn'],
      ['Ruler', 'High Thane Borik Stonevein']
    ],
    color: '#b5643c',
    text: 'A dominion of mountain fortresses and dwarf communities, renowned for metallurgy, mines, underground routes, and clan traditions.',
    places: [
      ['Emberfall', 'An industrial district and smelting center working with ore and subterranean energy sources.'],
      ['Deepvault', 'An extensive mining and storage complex, with some sections believed to predate the Dominion.']
    ]
  },
  {
    id: 'sylvan',
    name: 'The Sylvan Concord',
    short: 'Sylvan Concord',
    meta: [
      ['Capital', 'Letharis'],
      ['Government', 'Elder Circle']
    ],
    color: '#5d9a5b',
    text: 'A confederation of forest communities that safeguards nature and tradition. They do not always reject outsiders, but place great value on agreements, respect for territory, and caution.',
    places: [
      ['Evershade', 'A settlement beneath an ancient canopy, where wardens and healers gather.'],
      ['Whispergrove', 'A sacred woodland holding stories, rituals, and mysterious natural phenomena.']
    ]
  },
  {
    id: 'meridia',
    name: 'The Free Cities of Meridia',
    short: 'Meridia',
    meta: [
      ['Center', 'Meridia'],
      ['Government', 'Merchant Council — the Seven Seats']
    ],
    color: '#3f8fb0',
    text: 'A collection of independent cities sustained by trade, diplomacy, contracts, and naval power. Political influence often depends on wealth, networks, and information.',
    places: [
      ['Port Azure', 'A bustling harbor receiving merchant vessels from across the world.'],
      ['Blackharbor', 'A port whose reputation is shadowed by smuggling, secret dealings, and rival factions.']
    ]
  },
  {
    id: 'ashen',
    name: 'The Ashen Frontier',
    short: 'Ashen Frontier',
    meta: [['Government', 'No centralized authority']],
    color: '#8a7f86',
    text: 'A vast region of war scars, ruins, barren lands, and settlements struggling to survive. Maps are often unreliable; roads may shift, and rumors of vanished places persist.',
    places: [
      ['Cinderwatch', 'A watchpost and settlement offering a relative haven to travelers.'],
      ['The Hollow Lands', 'A region of ruins and strange phenomena, avoided by many.'],
      ["Drake's Rest", 'A frontier settlement built near dangerous routes and rocky territory.']
    ]
  }
];

export const eldermere = {
  intro:
    'Eldermere is a small town in western Valdoria, home to approximately 8,000 people. It lies along routes connecting farming villages, forests, and roads leading farther afield. Its livelihood depends on local trade, artisans, travelers, and the town guard.',
  leader: 'Mayor Edric Halvern',
  structure: 'Local council',
  places: [
    { name: 'The Broken Hour', kind: 'Tavern', icon: 'tankard', npc: 'Mara Venn', text: 'A tavern where travelers and adventurers gather.' },
    { name: "Adventurers' Registry", kind: 'Guild hall', icon: 'scroll', npc: null, text: 'A place to accept jobs, register adventurers, and post notices.' },
    { name: 'Iron & Ember', kind: 'Smithy', icon: 'anvil', npc: 'Borin Ashforge', text: 'A smithy serving townsfolk and adventurers alike.' },
    { name: 'The Wandering Flask', kind: 'Travel supplies', icon: 'flask', npc: 'Nib Tallow', text: 'Everything you need before the road gets long.' },
    { name: 'Sanctum of Dawn', kind: 'Temple', icon: 'sun', npc: 'Sister Elowen', text: 'A place of worship and community service.' },
    { name: 'Eldermere Watch', kind: 'Town guard', icon: 'shield', npc: 'Captain Garrick Holt', text: 'Keeps the peace within the walls and on nearby roads.' },
    { name: 'The Old Archive', kind: 'Records', icon: 'book', npc: 'Oren Vale', text: 'A room of records and collections—some older than they should be.' }
  ],
  nearby: [
    ['Whispering Woods', 'A forest providing timber, herbs, and tales of strange sounds.'],
    ['Old Mill', 'An old mill near a stream; its work sometimes stops due to local troubles.'],
    ['The Sunken Chapel', 'A partially submerged chapel with an uncertain history.'],
    ['Ruins of Caer Veyra', 'Stone ruins believed to date back to before the modern kingdoms.'],
    ['Blackstone Road', 'An important road linking Eldermere to other regions, though not always safe.']
  ]
};

// Portrait presets for Eldermere's notable people (illustrative only).
export const npcs = [
  { name: 'Edric Halvern', role: 'Mayor of Eldermere', look: { skin: '#e0b48f', hair: '#8d8d8d', hairStyle: 'short', beard: 'short', eyes: '#4b6b8a', cloak: '#6b2f3a', bg: '#3a2a1e' } },
  { name: 'Mara Venn', role: 'Keeper of The Broken Hour', look: { skin: '#c98e68', hair: '#7a2e1c', hairStyle: 'long', eyes: '#3d5a3a', cloak: '#7a5a2e', bg: '#3b2414' } },
  { name: 'Borin Ashforge', role: 'Smith of Iron & Ember', look: { preset: 'Dwarf', hair: '#2f2a26', cloak: '#5a3a24', bg: '#40200f' } },
  { name: 'Nib Tallow', role: 'The Wandering Flask', look: { preset: 'Halfling', hair: '#a5682f', cloak: '#4a6b3a', bg: '#2a3320' } },
  { name: 'Sister Elowen', role: 'Sanctum of Dawn', look: { skin: '#f0cfae', hair: '#e8d9b0', hairStyle: 'hood', eyes: '#6b8fb0', cloak: '#e6dcc0', bg: '#4a3d1c', halo: true } },
  { name: 'Garrick Holt', role: 'Captain of the Watch', look: { skin: '#a8714f', hair: '#1f1a17', hairStyle: 'short', beard: 'stubble', eyes: '#3a2a1a', cloak: '#3d4a5c', bg: '#1d2533', armor: true } },
  { name: 'Oren Vale', role: 'Archivist of the Old Archive', look: { skin: '#d9a982', hair: '#cfcfcf', hairStyle: 'bald', beard: 'long', eyes: '#6a5a8a', cloak: '#3a2f5a', bg: '#231c33', glasses: true } }
];

export const factions = [
  { name: "Adventurers' Guild", icon: 'swords', text: 'A network connecting adventurers, job-givers, and communities. The Guild helps manage contracts, reputation, and assignments, though each local branch has its own policies.' },
  { name: "Crown's Wardens", icon: 'crown', text: "Guardians of the Crown's interests, including road security, investigations, and protection of Valdorian territory." },
  { name: 'The Veiled Hand', icon: 'hand', text: 'A secretive organization operating behind information, influence, and hidden agendas. Its members and goals are not easily uncovered.' },
  { name: 'Arcanum Collegium', icon: 'star', text: "A group of scholars and magical practitioners researching arcane phenomena. Their views on the Architects' relics vary." },
  { name: 'Golden Ledger', icon: 'coin', text: 'A network of merchants, financiers, and business owners influential in trade and contracts.' },
  { name: 'Circle of Verdance', icon: 'leaf', text: 'A group of nature guardians and primal traditions seeking to protect natural places from exploitation.' }
];

export const gods = [
  { name: 'Aurelion', domain: 'God of light, life, and hope', symbol: 'sun', color: '#f2c94c' },
  { name: 'Nymara', domain: 'Goddess of nature, growth, and harvest', symbol: 'wheat', color: '#7bc47f' },
  { name: 'Vorthane', domain: 'God of death, passage, and ancestors', symbol: 'gate', color: '#9b8fb5' },
  { name: 'Kaelus', domain: 'God of storms, sky, and freedom', symbol: 'bolt', color: '#6fb7e0' },
  { name: 'Solmira', domain: 'Goddess of knowledge, magic, and truth', symbol: 'eye', color: '#c58fe0' },
  { name: 'Drazeth', domain: 'God of war, strength, and honor', symbol: 'sword', color: '#e0705a' }
];

export const magic = [
  { name: 'Arcane', icon: 'rune', text: 'Magic studied through theory, practice, symbols, experimentation, and an understanding of magical structures.' },
  { name: 'Divine', icon: 'sun', text: 'Magic tied to faith, divine power, vows, or a connection to sacred entities.' },
  { name: 'Primal', icon: 'leaf', text: "Magic arising from a connection to nature, life, the elements, and the world's forces." },
  { name: 'Chronomancy', icon: 'hourglass', rare: true, text: 'A rare and controversial field of magic involving the perception, manipulation, or anomalies of time. Not every temporal phenomenon is Chronomancy, and reliable knowledge of it is scarce.' }
];

export const artifactsText =
  'Ancient relics may possess powers, functions, or purposes that remain unknown. Some are dangerous because their users do not understand the consequences of activation.';

export const secrets = [
  { name: 'Chronos Core', text: 'A mysterious source or structure tied to Chronos and the Sundering. Its true nature remains unknown to much of the world.' },
  { name: 'The Architects', text: 'The Architects may not have been entirely wiped out. Evidence and relics suggest that some of their projects, consciousnesses, or purposes may still persist.' },
  { name: 'Hollow Hours', text: 'A phenomenon that may erase, distort, or disrupt the relationship between events and memories. They are inconsistent and difficult to predict.' },
  { name: 'Seven Seals', text: 'Seven seals associated with containing or safeguarding something connected to Chronos. Their existence, purpose, and locations are all mysteries.' },
  { name: 'The First Dragon', text: 'Legends of the first dragon are connected to the primordial age. Different records regard it as a creature, a symbol, or a witness to far older history.' }
];

export const themes = [
  ['Exploration', 'Travel into unmapped regions.'],
  ['Monster Hunting', 'Threats troubling settlements.'],
  ['Escort', 'People, goods, or important documents.'],
  ['Investigation', 'Mysteries, rumors, and temporal phenomena.'],
  ['Dungeon Delving', 'Ruins, underground chambers, and ancient sites.'],
  ['Intrigue', 'Diplomacy and factional rivalries.'],
  ['Relic Hunting', 'Seeking or recovering artifacts.']
];

export const campaign = {
  title: 'The Lost Hour',
  facts: [
    ['Players', '5'],
    ['Rules', 'D&D 5e (2014)'],
    ['Levels', '1–3'],
    ['Duration', '3–4 sessions'],
    ['Start', 'Eldermere']
  ],
  text: [
    "A strange occurrence begins to trouble Eldermere. Records, testimonies, and small events no longer seem to agree. Some residents feel they have lost time; others remember something that never happened. As adventurers investigate, they discover that a local problem may be tied to something buried deep beneath the town's history.",
    'The Lost Hour is designed as an introduction to Chronosys: presenting Eldermere, several NPCs, a local conflict, exploration, and clues leading toward the mystery of Chronos.'
  ]
};

export const closing = {
  title: 'A world waiting to be explored.',
  text: 'Behind every ruin lies a story. Behind every story, something forgotten. And in Chronosys, the forgotten do not always remain silent.'
};
