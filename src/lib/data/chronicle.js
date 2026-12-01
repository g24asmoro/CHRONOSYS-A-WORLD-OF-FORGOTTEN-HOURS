// ─────────────────────────────────────────────────────────────────────────────
//  THE CHRONICLE: completed campaigns played in Chronosys, recorded as canon.
//
//  MAIN WAY: GOOGLE SHEET (no code; the site updates within a few minutes)
//    One row per campaign. Header names (EN or ID, any order):
//      Campaign / Kampanye   campaign name
//      Sessions / Sesi       how many sessions it took (a number)
//      Players / Pemain      one per line (Alt+Enter in a cell):
//                              Character, Species, Class, Player
//                            or just a name per line
//      Summary / Ringkasan   leave an empty line between paragraphs
//      Canon                 one world change per line
//      Completed / Selesai   date finished, best as YYYY-MM-DD
//      Location / Lokasi     optional: a place on the Elarion map
//    Template: docs/chronicle-template.csv (File → Import in Google Sheets).
//    The sheet must stay shared as "Anyone with the link → Viewer".
//    Anyone with the link can read it, so keep DM secrets in another file.
//
//  BACKUP WAY: add objects to `sessions` below (needs a build + push):
//    { title: 'Campaign name', sessions: 8, date: '2026-12-12',
//      location: 'Eldermere',
//      party: [{ name: 'Aria', species: 'Half-Elf', class: 'Rogue', player: 'Dika' }],
//      summary: ['Paragraph…'], canon: ['World change…'] }
//
//  Places on the map: Asterra, Eldermere, Greymoor, Stonebridge, Thornwick,
//  Karak Varn, Emberfall, Deepvault, Copperhollow, Letharis, Evershade,
//  Whispergrove, Mossharbor, Meridia, Port Azure, Blackharbor, Gullreach,
//  Cape Lantern, Ashspire, Cinderwatch, The Hollow Lands, Drake's Rest,
//  The Shardpeaks.
// ─────────────────────────────────────────────────────────────────────────────

// Google Sheet shared as "Anyone with the link → Viewer"; read live as CSV.
export const SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1XSOTEWPKuLEQBcsc4998ZbE9ikDen1vklOiPl5ZUhC4/gviz/tq?tqx=out:csv';

export const sessions = [
  // Campaigns added here appear alongside the ones from the sheet.
];
