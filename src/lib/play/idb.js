// Tiny IndexedDB key/value store for large things that don't fit in localStorage
// (map images). Everything stays in this browser only — nothing is uploaded anywhere.
const DB = 'chronosys';
const STORE = 'files';
let dbp = null;

function open() {
  if (dbp) return dbp;
  dbp = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no indexedDB'));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbp;
}

async function run(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = () => reject(tx.error);
  });
}

export const idb = {
  get: (key) => run('readonly', (s) => s.get(key)).catch(() => undefined),
  set: (key, value) => run('readwrite', (s) => s.put(value, key)).catch(() => undefined),
  del: (key) => run('readwrite', (s) => s.delete(key)).catch(() => undefined),
  /** Merge fields into an existing object record. */
  async patch(key, fields) {
    const cur = await idb.get(key);
    if (cur) await idb.set(key, { ...cur, ...fields });
  }
};
