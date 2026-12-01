// ─────────────────────────────────────────────────────────────────────────────
//  THE CHRONICLE: game sessions played in Chronosys, recorded as canon.
//
//  OPTION A: GOOGLE SHEET (no code; the site updates within a few minutes)
//    1. Import docs/chronicle-template.csv into a Google Sheet (File → Import),
//       one row per session. Columns: Session, Title, Date, Location, Party,
//       Summary, Canon. Inside a cell, Alt+Enter = new line:
//         Party   → one character per line: Name, Species, Class, Player
//         Summary → leave an empty line between paragraphs
//         Canon   → one change per line
//    2. File → Share → Publish to web → choose the sheet → "Comma-separated
//       values (.csv)" → Publish, then paste the link below.
//    The sheet stays in your own Google account; the site only reads the link.
//    Everyone can read a published sheet, so keep DM secrets elsewhere.
//
//  OPTION B: THIS FILE
//    Copy the template below into `sessions`, fill it in,
//  then run `npm run build` (or push to GitHub, which builds automatically).
//  Order doesn't matter; the page sorts by session number, newest first.
//
//  {
//    n: 2,                              // session number
//    title: 'Session title',
//    date: '2026-12-19',                // date played (YYYY-MM-DD)
//    location: 'Greymoor',              // a place on the Elarion map (see list below)
//    party: [
//      { name: 'Character', species: 'Human', class: 'Fighter', player: 'Player name (optional)' }
//    ],
//    summary: [
//      'First paragraph of what happened.',
//      'Second paragraph…'
//    ],
//    canon: [
//      'Something that is now permanently true in the world.'
//    ]
//  },
//
//  Places on the map: Asterra, Eldermere, Greymoor, Stonebridge, Thornwick,
//  Karak Varn, Emberfall, Deepvault, Copperhollow, Letharis, Evershade,
//  Whispergrove, Mossharbor, Meridia, Port Azure, Blackharbor, Gullreach,
//  Cape Lantern, Ashspire, Cinderwatch, The Hollow Lands, Drake's Rest,
//  The Shardpeaks. Any other text also works; it just won't get a realm colour.
//
//  Species must match a name in the Species section (Human, Half-Elf, Tabaxi…).
// ─────────────────────────────────────────────────────────────────────────────

export const SHEET_CSV_URL = '';

export const sessions = [
  // Add your first session here (copy the template above).
];
