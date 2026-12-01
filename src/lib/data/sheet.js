// Read Chronicle sessions from a published Google Sheet (CSV). No dependencies.

/** RFC-4180 CSV parser: quoted cells, embedded commas, "" escapes, multi-line cells. */
export function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

// Header aliases (lower-case), English and Indonesian.
const COLS = {
  n: ['no', '#', 'number', 'nomor'],
  title: ['campaign', 'campaign name', 'kampanye', 'nama kampanye', 'title', 'judul'],
  sessions: ['sessions', 'session', 'total sessions', 'session count', 'sesi', 'jumlah sesi'],
  date: ['completed', 'completed on', 'end date', 'finished', 'date', 'selesai', 'tanggal selesai', 'tanggal'],
  location: ['location', 'lokasi', 'place', 'tempat'],
  party: ['players', 'pemain', 'party', 'characters', 'karakter'],
  summary: ['summary', 'ringkasan', 'story', 'cerita'],
  canon: ['canon', 'canon changes', 'perubahan canon']
};

const lines = (s) => (s ?? '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

/** Turn sheet rows (first row = headers) into Chronicle session objects. */
export function rowsToSessions(rows) {
  if (!rows.length) return [];
  // Ignore stray symbols around header names (e.g. a leading ` from an import).
  const head = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9# ]/g, '').trim());
  const idx = {};
  for (const [key, names] of Object.entries(COLS)) idx[key] = head.findIndex((h) => names.includes(h));
  const get = (r, key) => (idx[key] >= 0 ? (r[idx[key]] ?? '').trim() : '');

  return rows
    .slice(1)
    .map((r, i) => {
      const title = get(r, 'title');
      if (!title) return null;
      const n = parseInt(get(r, 'n'), 10);
      const sessions = parseInt(get(r, 'sessions'), 10);
      return {
        n: Number.isFinite(n) ? n : i + 1,
        title,
        sessions: Number.isFinite(sessions) ? sessions : 0,
        date: get(r, 'date'),
        location: get(r, 'location'),
        party: lines(get(r, 'party')).map((l) => {
          const [name = '', species = '', cls = '', player = ''] = l.split(',').map((x) => x.trim());
          return { name, species, class: cls, ...(player && { player }) };
        }),
        summary: get(r, 'summary')
          .split(/\r?\n\s*\r?\n/)
          .map((p) => p.trim())
          .filter(Boolean),
        canon: lines(get(r, 'canon'))
      };
    })
    .filter(Boolean);
}
