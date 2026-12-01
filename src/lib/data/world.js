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
    text: 'A grand experiment by the Architects ended in catastrophe—a calamity that destroyed the heart of their civilization and left behind temporal anomalies. Historical records contradict one another, some were lost, some censored, and others may have been deliberately altered.'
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
      ['Stonebridge', 'A strategic town at the crossing of a river and major road, vital to trade and troop movement.'],
      ['Thornwick', 'A woodcutters’ village on the forest edge northeast of Asterra, known for its charcoal, hunters, and old boundary stones.']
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
      ['Deepvault', 'An extensive mining and storage complex, with some sections believed to predate the Dominion.'],
      ['Copperhollow', 'A foothill mining village on the road down to Valdoria, where dwarven ore is traded for human grain.']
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
      ['Whispergrove', 'A sacred woodland holding stories, rituals, and mysterious natural phenomena.'],
      ['Mossharbor', 'The Concord’s only harbor, where timber, herbs, and rare woods leave the forest under the wardens’ watch.']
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
      ['Blackharbor', 'A port whose reputation is shadowed by smuggling, secret dealings, and rival factions.'],
      ['Gullreach', 'A quiet fishing village on the southern cliffs, where the Free Cities buy their salt, fish, and gossip.'],
      ['Cape Lantern', 'A lone watchtower on the western cape whose beacon guides ships into Meridia’s waters—and warns the Council of who is coming.']
    ]
  },
  {
    id: 'ashen',
    name: 'The Ashen Frontier',
    short: 'Ashen Frontier',
    meta: [
      ['Stronghold', 'Ashspire'],
      ['Government', 'No centralized authority']
    ],
    color: '#8a7f86',
    text: 'A vast region of war scars, ruins, barren lands, and settlements struggling to survive. Maps are often unreliable; roads may shift, and rumors of vanished places persist.',
    places: [
      ['Cinderwatch', 'A watchpost and settlement offering a relative haven to travelers.'],
      ['The Hollow Lands', 'A region of ruins and strange phenomena, avoided by many.'],
      ["Drake's Rest", 'A frontier settlement built near dangerous routes and rocky territory.'],
      ['The Shardpeaks', 'A jagged range of black stone where the land still cracks and shifts; old Architect ruins lie half-buried in its passes.']
    ]
  }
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

export const closing = {
  title: 'A world waiting to be explored.',
  text: 'Behind every ruin lies a story. Behind every story, something forgotten. And in Chronosys, the forgotten do not always remain silent.'
};
