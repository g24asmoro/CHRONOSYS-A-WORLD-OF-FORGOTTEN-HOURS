// Online table state + peer-to-peer networking (PeerJS / WebRTC).
//
// The DM's browser is the HOST and owns the shared document (`doc`). Players
// send intents; the host checks permissions, applies them, then sends every
// player a filtered copy of the document. Dice are always rolled on the host.

import Peer from 'peerjs';
import { roll as rollDice, breakdown, d20 } from './dice.js';
import { derive } from './rules.js';
import { pregenById } from './data/pregens.js';
import { monsterById } from './data/monsters.js';
import { EFFECTS, effectsFor, effectForSpell } from './data/effects.js';
import { maps } from './modules/maps.js';
import { idb } from './idb.js';

const PREFIX = 'chronosys-v1-';
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const LOG_MAX = 120;
const store = {
  get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} }
};
const uid = () => Math.random().toString(36).slice(2, 10);
export const newCode = () => Array.from({ length: 5 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join('');
export const normCode = (s) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);

/** The client's stable identity (survives refreshes, so claimed characters stay claimed). */
function clientId() {
  let id = store.get('chronosys-client');
  if (!id) { id = uid() + uid(); store.set('chronosys-client', id); }
  return id;
}

function freshDoc(code) {
  return {
    code,
    players: {},            // clientId -> { name, charId, online }
    chars: {},              // charId -> runtime state of a pre-made character
    tokens: [],             // map tokens
    map: { cols: 30, rows: 20, preset: 'stone', bgId: null, fog: [], fogOn: false, layout: null },
    handout: null,          // scene card shown to players { id, title, text, image }
    module: { id: null, scene: null },
    initiative: { list: [], turn: 0, round: 1 },
    log: []
  };
}

function charState(c) {
  const slots = {};
  for (const lvl of Object.keys(c.slots ?? {})) slots[lvl] = 0; // used
  const resources = {};
  for (const r of c.resources ?? []) resources[r.name] = 0;
  return { hp: c.hp, temp: 0, slots, resources, conditions: [], death: { s: 0, f: 0 }, effects: [], name: null };
}

class Game {
  // ---- reactive state -------------------------------------------------------
  role = $state(null);           // 'dm' | 'player' | null
  status = $state('idle');       // idle | connecting | online | reconnecting | error
  error = $state('');
  doc = $state(null);            // the shared document (filtered for players)
  bg = $state(null);             // uploaded map background (data URL)
  me = $state({ id: clientId(), name: store.get('chronosys-name') ?? '' });
  pings = $state([]);            // transient pings [{id,x,y,color}]
  templates = $state([]);        // transient area templates shown to everyone
  lastRoll = $state(null);       // latest visible roll, for the dice animation
  advMode = $state(null);        // 'adv' | 'dis' | null — the dice-tray toggle
  hiddenRolls = $state(false);   // DM: roll secretly

  #peer = null;
  #conns = new Map();            // host: clientId -> DataConnection
  #hostConn = null;              // player: connection to host
  #retry = null;
  #code = null;

  get code() { return this.#code; }
  get isDM() { return this.role === 'dm'; }
  get myChar() { return this.doc?.players?.[this.me.id]?.charId ?? null; }

  setName(n) { this.me.name = n.trim().slice(0, 24); store.set('chronosys-name', this.me.name); }

  // ---- hosting --------------------------------------------------------------
  host(code = newCode()) {
    this.#code = code;
    this.role = 'dm';
    const saved = store.get('chronosys-room-' + code);
    this.doc = saved ?? freshDoc(code);
    this.bg = store.get('chronosys-bg-' + code);
    idb.get('room-bg:' + code).then((data) => {
      if (data && this.#code === code && this.role === 'dm') {
        this.bg = data;
        for (const c of this.#conns.values()) this.#send(c, { t: 'bg', data, id: this.doc.map.bgId });
      }
    });
    for (const p of Object.values(this.doc.players)) p.online = false;
    for (const ch of Object.values(this.doc.chars)) { ch.effects ??= []; ch.name ??= null; }
    this.doc.map.layout ??= null;
    this.doc.handout ??= null;
    this.doc.module ??= { id: null, scene: null };
    store.set('chronosys-last-host', code);
    this.#openHostPeer(0);
    return code;
  }

  #openHostPeer(attempt) {
    this.status = attempt ? 'reconnecting' : 'connecting';
    this.#peer?.destroy();
    const peer = new Peer(PREFIX + this.#code, { debug: 0 });
    this.#peer = peer;
    peer.on('open', () => { this.status = 'online'; this.error = ''; });
    peer.on('connection', (conn) => this.#acceptPlayer(conn));
    peer.on('error', (e) => {
      // After a refresh the old id can stay reserved for a little while: retry.
      if (e.type === 'unavailable-id' || e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error') {
        this.status = 'reconnecting';
        clearTimeout(this.#retry);
        this.#retry = setTimeout(() => this.#openHostPeer(attempt + 1), Math.min(2000 * (attempt + 1), 10000));
      } else {
        this.error = e.type;
      }
    });
    peer.on('disconnected', () => { if (!peer.destroyed) peer.reconnect(); });
  }

  #acceptPlayer(conn) {
    let id = null;
    conn.on('data', (msg) => {
      if (msg?.t === 'hello') {
        id = String(msg.clientId).slice(0, 40);
        const old = this.#conns.get(id);
        if (old && old !== conn) old.close();
        this.#conns.set(id, conn);
        const p = this.doc.players[id] ?? { charId: null };
        this.doc.players[id] = { ...p, name: String(msg.name || 'Player').slice(0, 24), online: true };
        this.#send(conn, { t: 'welcome' });
        if (this.bg) this.#send(conn, { t: 'bg', data: this.bg, id: this.doc.map.bgId });
        this.#commit();
      } else if (msg?.t === 'intent' && id) {
        this.#apply(id, msg.intent);
      }
    });
    conn.on('close', () => {
      if (id && this.#conns.get(id) === conn) {
        this.#conns.delete(id);
        if (this.doc.players[id]) this.doc.players[id].online = false;
        this.#commit();
      }
    });
  }

  // ---- joining --------------------------------------------------------------
  join(code, name) {
    this.#code = normCode(code);
    this.role = 'player';
    this.setName(name);
    store.set('chronosys-last-join', { code: this.#code, name: this.me.name });
    this.#peer?.destroy();
    this.#peer = new Peer({ debug: 0 });
    this.status = 'connecting';
    this.#peer.on('open', () => this.#connect(0));
    this.#peer.on('error', (e) => {
      if (e.type === 'peer-unavailable') {
        this.status = 'reconnecting';
        this.error = 'host-offline';
        this.#scheduleReconnect();
      } else if (e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error') {
        this.status = 'reconnecting';
        this.#scheduleReconnect();
      } else this.error = e.type;
    });
    this.#peer.on('disconnected', () => { if (!this.#peer.destroyed) this.#peer.reconnect(); });
  }

  #attempt = 0;
  #scheduleReconnect() {
    clearTimeout(this.#retry);
    this.#attempt++;
    this.#retry = setTimeout(() => this.#connect(this.#attempt), Math.min(1500 * this.#attempt, 8000));
  }

  #connect(attempt) {
    if (!this.#peer || this.#peer.destroyed) return;
    if (this.#peer.disconnected) { this.#peer.reconnect(); return this.#scheduleReconnect(); }
    this.#hostConn?.close();
    const conn = this.#peer.connect(PREFIX + this.#code, { reliable: true });
    this.#hostConn = conn;
    conn.on('open', () => {
      this.#attempt = 0;
      this.error = '';
      this.status = 'online';
      conn.send({ t: 'hello', clientId: this.me.id, name: this.me.name });
    });
    conn.on('data', (msg) => this.#onHostMessage(msg));
    conn.on('close', () => {
      if (this.#hostConn !== conn) return;
      this.status = 'reconnecting';
      this.#scheduleReconnect();
    });
    conn.on('error', () => {});
  }

  #onHostMessage(msg) {
    if (msg?.t === 'state') this.doc = msg.doc;
    else if (msg?.t === 'bg') this.bg = msg.data;
    else if (msg?.t === 'ping') this.#showPing(msg.ping);
    else if (msg?.t === 'template') this.#showTemplate(msg.tpl);
    else if (msg?.t === 'roll') this.lastRoll = msg.entry;
    else if (msg?.t === 'kicked') { this.leave(); this.error = 'kicked'; }
  }

  leave() {
    clearTimeout(this.#retry);
    this.#hostConn?.close();
    for (const c of this.#conns.values()) c.close();
    this.#conns.clear();
    this.#peer?.destroy();
    this.#peer = null;
    this.role = null;
    this.doc = null;
    this.bg = null;
    this.status = 'idle';
  }

  // ---- intents --------------------------------------------------------------
  /** Do something at the table. Hosts apply it directly; players send it to the host. */
  act(intent) {
    if (this.isDM) this.#apply(this.me.id, intent);
    else if (this.#hostConn?.open) this.#hostConn.send({ t: 'intent', intent });
  }

  /** Convenience: roll dice with the current advantage toggle applied to d20 checks. */
  rollCheck(label, bonus, extra = {}) {
    const { mode, dice, ...rest } = extra;
    const n = d20(bonus, mode === undefined ? this.advMode : mode) + (dice ? `+${dice}` : '');
    this.act({ type: 'roll', label, notation: n, ...rest });
  }

  /** Weapon or spell attack: to-hit + damage, using the advantage toggle. */
  attack(label, hit, damage, extra = {}) {
    this.act({ type: 'attack', label, hit, damage, mode: this.advMode, ...extra });
  }

  /** The name players gave their hero (falls back to the pre-made name). */
  heroName(charId) {
    return this.doc?.chars?.[charId]?.name || pregenById[charId]?.name || '';
  }

  #apply(from, it) {
    const doc = this.doc;
    if (!doc || !it || typeof it.type !== 'string') return;
    const dm = from === this.me.id && this.isDM;
    const player = doc.players[from];
    const ownsChar = (charId) => dm || (player && player.charId === charId);
    const tokenOwner = (t) => dm || (t && t.kind === 'pc' && player?.charId === t.ref);
    const who = dm ? 'DM' : player?.name ?? '?';

    switch (it.type) {
      case 'claim': {
        const c = pregenById[it.charId];
        if (!c || (!dm && !player)) return;
        const taken = Object.entries(doc.players).some(([pid, p]) => p.charId === it.charId && pid !== from);
        if (taken) return;
        if (player) player.charId = it.charId;
        doc.chars[it.charId] ??= charState(c);
        this.#ensureToken(it.charId);
        break;
      }
      case 'release': {
        const target = dm && it.clientId ? doc.players[it.clientId] : player;
        if (target) target.charId = null;
        break;
      }
      case 'kick': {
        if (!dm) return;
        const conn = this.#conns.get(it.clientId);
        if (conn) { this.#send(conn, { t: 'kicked' }); setTimeout(() => conn.close(), 200); }
        delete doc.players[it.clientId];
        break;
      }
      case 'move': {
        const t = doc.tokens.find((x) => x.id === it.id);
        if (!t || !tokenOwner(t)) return;
        t.x = clamp(Math.round(it.x), 0, doc.map.cols - t.size);
        t.y = clamp(Math.round(it.y), 0, doc.map.rows - t.size);
        break;
      }
      case 'roll': {
        let result;
        try { result = rollDice(it.notation, { crit: !!it.crit }); } catch { return; }
        const entry = {
          id: uid(), t: Date.now(), by: from, who: it.who || who, label: String(it.label ?? '').slice(0, 80),
          notation: result.notation, total: result.total, text: breakdown(result), natural: result.natural,
          critOn: it.critOn ?? 20, kind: it.kind ?? null, hidden: dm && (it.hidden ?? this.hiddenRolls)
        };
        doc.log.push(entry);
        if (doc.log.length > LOG_MAX) doc.log.splice(0, doc.log.length - LOG_MAX);
        this.#broadcastRoll(entry);
        break;
      }
      case 'attack': {
        // Roll to-hit only. Damage is rolled afterwards from the log (button), crits double the dice.
        let hitRoll;
        try { hitRoll = rollDice(d20(+it.hit || 0, it.mode ?? null) + (it.hitDice ? `+${it.hitDice}` : '')); } catch { return; }
        const crit = hitRoll.natural !== null && hitRoll.natural >= (it.critOn ?? 20);
        let pending = null;
        if (it.damage) { try { rollDice(it.damage); pending = { notation: String(it.damage), type: it.dtype ?? '', crit }; } catch {} }
        const entry = {
          id: uid(), t: Date.now(), by: from, who: it.who || who, label: String(it.label ?? '').slice(0, 80),
          notation: hitRoll.notation, total: hitRoll.total, text: breakdown(hitRoll), natural: hitRoll.natural,
          critOn: it.critOn ?? 20, kind: 'attack', hidden: dm && (it.hidden ?? this.hiddenRolls),
          dmgPending: pending, dmg: null
        };
        doc.log.push(entry);
        if (doc.log.length > LOG_MAX) doc.log.splice(0, doc.log.length - LOG_MAX);
        this.#broadcastRoll(entry);
        break;
      }
      case 'attack-damage': {
        const e = doc.log.find((x) => x.id === it.id);
        if (!e || !e.dmgPending || e.dmg) return;
        if (!(dm || e.by === from)) return;
        let r;
        try { r = rollDice(e.dmgPending.notation, { crit: e.dmgPending.crit }); } catch { return; }
        e.dmg = { total: r.total, text: breakdown(r), notation: r.notation, crit: e.dmgPending.crit, type: e.dmgPending.type };
        this.#broadcastRoll({ ...e, id: e.id + '-dmg', kind: 'damage', label: e.label, total: r.total, natural: null, text: breakdown(r) });
        break;
      }
      case 'cast': {
        // Spend the lowest available slot at or above the spell's level, then roll.
        if (!ownsChar(it.charId)) return;
        const c = pregenById[it.charId];
        const s = doc.chars[it.charId];
        const levels = Object.keys(c.slots ?? {}).map(Number).sort((a, b) => a - b);
        const lvl = levels.find((l) => l >= it.level && (s.slots[l] ?? 0) < c.slots[l]);
        if (lvl === undefined) return;
        s.slots[lvl] = (s.slots[lvl] ?? 0) + 1;
        const fxId = effectForSpell(c, it.spell);
        if (fxId) this.#setEffect(it.charId, fxId, true, false);
        if (it.then && it.then.type !== 'cast') this.#apply(from, it.then);
        break;
      }
      case 'hp': {
        if (it.charId) {
          if (!ownsChar(it.charId)) return;
          const s = doc.chars[it.charId];
          const max = pregenById[it.charId].hp;
          if (it.hp !== undefined) s.hp = clamp(Math.round(it.hp), 0, max);
          if (it.temp !== undefined) s.temp = clamp(Math.round(it.temp), 0, 999);
          if (s.hp > 0) s.death = { s: 0, f: 0 };
        } else if (dm) {
          const t = doc.tokens.find((x) => x.id === it.tokenId);
          if (t) t.hp = clamp(Math.round(it.hp), 0, t.maxHp);
        }
        break;
      }
      case 'damage': {
        // Apply damage/healing (negative amount = heal), temp HP absorbs damage first.
        const amount = Math.round(it.amount);
        if (it.charId) {
          if (!ownsChar(it.charId)) return;
          const s = doc.chars[it.charId];
          const max = pregenById[it.charId].hp;
          if (amount >= 0) {
            const fromTemp = Math.min(s.temp, amount);
            s.temp -= fromTemp;
            s.hp = clamp(s.hp - (amount - fromTemp), 0, max);
          } else s.hp = clamp(s.hp - amount, 0, max);
          if (s.hp > 0) s.death = { s: 0, f: 0 };
        } else if (dm) {
          const t = doc.tokens.find((x) => x.id === it.tokenId);
          if (t) t.hp = clamp(t.hp - amount, 0, t.maxHp);
        }
        break;
      }
      case 'slot': {
        if (!ownsChar(it.charId)) return;
        const s = doc.chars[it.charId];
        const max = pregenById[it.charId].slots?.[it.level] ?? 0;
        s.slots[it.level] = clamp(it.used, 0, max);
        break;
      }
      case 'resource': {
        if (!ownsChar(it.charId)) return;
        const r = pregenById[it.charId].resources.find((x) => x.name === it.name);
        if (r) doc.chars[it.charId].resources[it.name] = clamp(it.used, 0, r.max);
        break;
      }
      case 'death': {
        if (!ownsChar(it.charId)) return;
        doc.chars[it.charId].death = { s: clamp(it.s, 0, 3), f: clamp(it.f, 0, 3) };
        break;
      }
      case 'condition': {
        let list;
        if (it.charId) { if (!ownsChar(it.charId)) return; list = doc.chars[it.charId].conditions; }
        else if (dm) list = doc.tokens.find((x) => x.id === it.tokenId)?.conditions;
        if (!list) return;
        const i = list.indexOf(it.cond);
        if (it.on && i < 0) list.push(it.cond);
        if (!it.on && i >= 0) list.splice(i, 1);
        break;
      }
      case 'rest': {
        if (!ownsChar(it.charId)) return;
        const c = pregenById[it.charId];
        const s = doc.chars[it.charId];
        for (const r of c.resources) {
          if (it.kind === 'long' || r.recharge === 'short') s.resources[r.name] = 0;
        }
        if (it.kind === 'long' || c.pact) for (const l of Object.keys(s.slots)) s.slots[l] = 0;
        if (it.kind === 'long') { s.hp = c.hp; s.temp = 0; s.death = { s: 0, f: 0 }; }
        s.effects = [];
        break;
      }
      case 'effect': {
        if (!ownsChar(it.charId) || !EFFECTS[it.id]) return;
        if (!effectsFor(pregenById[it.charId]).includes(it.id)) return;
        if (!this.#setEffect(it.charId, it.id, !!it.on, true)) return;
        break;
      }
      case 'rename': {
        if (!ownsChar(it.charId)) return;
        const name = String(it.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 28);
        doc.chars[it.charId].name = name || null;
        const tk = doc.tokens.find((x) => x.kind === 'pc' && x.ref === it.charId);
        if (tk) tk.name = name || pregenById[it.charId].name;
        break;
      }
      case 'template': {
        const tpl = { id: uid(), shape: String(it.shape), a: it.a, b: it.b, who, color: it.color ?? '#f4d98b' };
        this.#showTemplate(tpl);
        for (const c of this.#conns.values()) this.#send(c, { t: 'template', tpl });
        return; // like pings, templates don't change the document
      }
      case 'ping': {
        const ping = { id: uid(), x: +it.x, y: +it.y, color: it.color ?? '#f4d98b', who };
        this.#showPing(ping);
        for (const c of this.#conns.values()) this.#send(c, { t: 'ping', ping });
        return; // pings don't change the document
      }

      // ---- DM only ----
      case 'spawn': {
        if (!dm) return;
        const m = monsterById[it.monsterId];
        if (!m) return;
        this.#spawn(m, it.x, it.y, it.hp);
        break;
      }
      case 'spawn-group': {
        if (!dm) return;
        const before = new Set(doc.tokens.map((t) => t.id));
        for (const [mid, x, y, hp] of it.monsters ?? []) { const m = monsterById[mid]; if (m) this.#spawn(m, x, y, hp); }
        // An encounter starts combat: roll initiative (or add the newcomers to the running order).
        if (it.rollInit !== false) {
          const fresh = doc.tokens.filter((t) => !before.has(t.id)).map((t) => t.id);
          this.#rollInitiative(from, doc.initiative.list.length ? fresh : null);
        }
        break;
      }
      case 'load-map': {
        if (!dm) return;
        const L = maps[it.mapId];
        if (!L) return;
        const cm = it.custom; // the DM's own map image for this scene (stored only in the DM's browser)
        if (cm?.data) {
          Object.assign(doc.map, {
            cols: clamp(cm.cols, 8, 60), rows: clamp(cm.rows, 6, 40), layout: null, fog: [], fogOn: false,
            bgAspect: cm.aspect ?? null, bgX: cm.bgX ?? 0, bgY: cm.bgY ?? 0, bgScale: cm.bgScale ?? 1, gridOn: cm.gridOn ?? true,
            customKey: it.key ?? null, sceneMap: L.id
          });
          this.#setBg(cm.data);
        } else {
          Object.assign(doc.map, { cols: L.cols, rows: L.rows, layout: L.id, fog: [], fogOn: false, customKey: null, sceneMap: L.id });
          if (this.bg) this.#setBg(null);
        }
        if (it.clearMonsters !== false) {
          const gone = new Set(doc.tokens.filter((t) => t.kind === 'monster').map((t) => t.id));
          doc.tokens = doc.tokens.filter((t) => !gone.has(t.id));
          doc.initiative.list = doc.initiative.list.filter((e) => !gone.has(e.id));
        }
        // Gather the heroes around the map's starting point (scaled to a custom map's grid).
        const sx = Math.round((L.start[0] / L.cols) * doc.map.cols), sy = Math.round((L.start[1] / L.rows) * doc.map.rows);
        const spots = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [2, 1], [0, 2], [1, 2], [2, 2]];
        doc.tokens.filter((t) => t.kind === 'pc').forEach((t, i) => {
          const [dx, dy] = spots[i % spots.length];
          t.x = clamp(sx + dx, 0, doc.map.cols - 1);
          t.y = clamp(sy + dy, 0, doc.map.rows - 1);
        });
        break;
      }
      case 'handout': {
        if (!dm) return;
        doc.handout = it.title || it.text ? { id: uid(), title: String(it.title ?? '').slice(0, 120), text: String(it.text ?? '').slice(0, 4000), image: it.image ?? null } : null;
        break;
      }
      case 'module-scene': {
        if (!dm) return;
        doc.module = { id: it.id ?? null, scene: it.scene ?? null };
        break;
      }
      case 'token': {
        if (!dm) return;
        const t = doc.tokens.find((x) => x.id === it.id);
        if (!t) return;
        for (const k of ['name', 'hidden', 'hpHidden', 'size']) if (it.patch?.[k] !== undefined) t[k] = it.patch[k];
        break;
      }
      case 'remove-token': {
        if (!dm) return;
        doc.tokens = doc.tokens.filter((t) => t.id !== it.id);
        doc.initiative.list = doc.initiative.list.filter((e) => e.id !== it.id);
        break;
      }
      case 'fog': {
        if (!dm) return;
        const set = new Set(doc.map.fog);
        for (const cell of it.cells ?? []) it.hide ? set.add(cell) : set.delete(cell);
        doc.map.fog = [...set];
        break;
      }
      case 'fog-all': {
        if (!dm) return;
        const { cols, rows } = doc.map;
        doc.map.fog = it.hide ? Array.from({ length: cols * rows }, (_, i) => i) : [];
        break;
      }
      case 'fog-on': { if (dm) doc.map.fogOn = !!it.on; break; }
      case 'map': {
        if (!dm) return;
        if (it.preset) doc.map.layout = null;
        if (it.cols) doc.map.cols = clamp(it.cols, 8, 60);
        if (it.rows) doc.map.rows = clamp(it.rows, 6, 40);
        if (it.preset) doc.map.preset = it.preset;
        // Grid alignment for uploaded maps: when the width in squares changes, rows follow the image's shape.
        if (it.cols && doc.map.bgAspect && !it.rows) doc.map.rows = clamp(Math.round(doc.map.cols / doc.map.bgAspect), 6, 40);
        for (const k of ['bgX', 'bgY']) if (it[k] !== undefined) doc.map[k] = clamp(+it[k], -2, 2);
        if (it.bgScale !== undefined) doc.map.bgScale = clamp(+it.bgScale, 0.7, 1.3);
        if (it.gridOn !== undefined) doc.map.gridOn = !!it.gridOn;
        doc.map.fog = doc.map.fog.filter((i) => i < doc.map.cols * doc.map.rows);
        if (it.preset) doc.map.customKey = null;
        if (doc.map.customKey) {
          const m = doc.map, key = m.customKey;
          clearTimeout(this.#alignTimer);
          this.#alignTimer = setTimeout(() => idb.patch(key, { cols: m.cols, rows: m.rows, bgX: m.bgX ?? 0, bgY: m.bgY ?? 0, bgScale: m.bgScale ?? 1, gridOn: m.gridOn !== false }), 400);
        }
        break;
      }
      case 'bg': {
        if (!dm) return;
        Object.assign(doc.map, { bgX: 0, bgY: 0, bgScale: 1, gridOn: true, bgAspect: it.data && +it.aspect > 0 ? +it.aspect : null, customKey: null });
        if (it.data) doc.map.layout = null;
        if (doc.map.bgAspect) doc.map.rows = clamp(Math.round(doc.map.cols / doc.map.bgAspect), 6, 40);
        this.#setBg(it.data || null);
        break;
      }
      case 'init-roll': {
        if (!dm) return;
        this.#rollInitiative(from, null);
        break;
      }
      case 'init-next': {
        if (!dm || !doc.initiative.list.length) return;
        const ini = doc.initiative;
        ini.turn += it.back ? -1 : 1;
        if (ini.turn >= ini.list.length) { ini.turn = 0; ini.round++; }
        if (ini.turn < 0) { ini.turn = ini.list.length - 1; ini.round = Math.max(1, ini.round - 1); }
        break;
      }
      case 'init-set': {
        if (!dm) return;
        const e = doc.initiative.list.find((x) => x.id === it.id);
        if (e) { e.value = +it.value || 0; doc.initiative.list.sort((a, b) => b.value - a.value); }
        break;
      }
      case 'init-clear': { if (dm) doc.initiative = { list: [], turn: 0, round: 1 }; break; }
      case 'clear-log': { if (dm) doc.log = []; break; }
      default:
        return;
    }
    this.#commit();
  }

  /** Switch an effect on/off. Spends its resource when switched on manually. Returns false if refused. */
  #setEffect(charId, id, on, spend) {
    const c = pregenById[charId];
    const s = this.doc.chars[charId];
    const e = EFFECTS[id];
    s.effects ??= [];
    const has = s.effects.includes(id);
    if (on === has) return true;
    if (!on) {
      s.effects = s.effects.filter((x) => x !== id);
      if (e.concentration) s.conditions = s.conditions.filter((x) => x !== 'concentrating');
      return true;
    }
    if (spend && e.resource) {
      const r = c.resources.find((x) => x.name === e.resource);
      const used = s.resources[e.resource] ?? 0;
      if (!r || used >= r.max) return false;
      s.resources[e.resource] = used + 1;
    }
    if (e.concentration) {
      // Only one concentration effect at a time.
      s.effects = s.effects.filter((x) => !EFFECTS[x].concentration);
      if (!s.conditions.includes('concentrating')) s.conditions.push('concentrating');
    }
    s.effects.push(id);
    if (e.mods.tempHp) s.temp = Math.max(s.temp, e.mods.tempHp);
    return true;
  }

  /** Roll initiative for every token (ids = null) or add just these tokens to the running order. */
  #rollInitiative(from, ids) {
    const doc = this.doc;
    const rollFor = (t) => {
      const bonus = t.kind === 'pc' ? derive(pregenById[t.ref]).initiative : Math.floor(((monsterById[t.ref]?.dex ?? 10) - 10) / 2);
      return { id: t.id, name: t.name, value: rollDice(d20(bonus)).total, bonus };
    };
    const byOrder = (a, b) => b.value - a.value || b.bonus - a.bonus;
    let rolled;
    if (!ids) {
      rolled = doc.tokens.map(rollFor).sort(byOrder);
      doc.initiative = { list: rolled, turn: 0, round: 1 };
    } else {
      const current = doc.initiative.list[doc.initiative.turn]?.id;
      rolled = doc.tokens.filter((t) => ids.includes(t.id)).map(rollFor);
      const list = [...doc.initiative.list, ...rolled].sort(byOrder);
      doc.initiative.list = list;
      doc.initiative.turn = Math.max(0, list.findIndex((e) => e.id === current));
    }
    if (!rolled.length) return;
    doc.log.push({ id: uid(), t: Date.now(), by: from, who: 'DM', label: 'Initiative', notation: '', total: null,
      text: rolled.sort(byOrder).map((e) => `${e.name} ${e.value}`).join(' · '), natural: null, kind: 'info', hidden: false });
  }

  #alignTimer = null;

  /** Set (or clear) the map background image, remember it for this room and send it to everyone. */
  #setBg(data) {
    this.bg = data || null;
    this.doc.map.bgId = data ? uid() : null;
    store.del('chronosys-bg-' + this.#code);
    if (data) idb.set('room-bg:' + this.#code, data); else idb.del('room-bg:' + this.#code);
    for (const c of this.#conns.values()) this.#send(c, { t: 'bg', data: this.bg, id: this.doc.map.bgId });
  }

  #spawn(m, x, y, hp) {
    const doc = this.doc;
    const n = doc.tokens.filter((t) => t.ref === m.id).length + 1;
    const maxHp = Number.isFinite(+hp) && +hp > 0 ? +hp : m.hp;
    doc.tokens.push({
      id: uid(), kind: 'monster', ref: m.id, name: `${m.name} ${n}`, size: m.size,
      x: clamp(x ?? 2, 0, doc.map.cols - m.size), y: clamp(y ?? 2, 0, doc.map.rows - m.size),
      hp: maxHp, maxHp, color: m.color, conditions: [], hidden: false, hpHidden: true
    });
  }

  #ensureToken(charId) {
    const doc = this.doc;
    if (doc.tokens.some((t) => t.kind === 'pc' && t.ref === charId)) return;
    const c = pregenById[charId];
    const used = new Set(doc.tokens.map((t) => `${t.x},${t.y}`));
    let x = 1, y = 1;
    while (used.has(`${x},${y}`)) { x++; if (x > 8) { x = 1; y++; } }
    doc.tokens.push({ id: 'pc-' + charId, kind: 'pc', ref: charId, name: doc.chars[charId]?.name || c.name, size: 1, x, y, conditions: [], hidden: false });
  }

  #broadcastRoll(entry) {
    if (!entry.hidden || this.isDM) this.lastRoll = entry;
    for (const [id, c] of this.#conns) {
      if (!entry.hidden || id === entry.by) this.#send(c, { t: 'roll', entry });
    }
  }

  #showTemplate(tpl) {
    this.templates = [...this.templates.filter((x) => x.who !== tpl.who), tpl];
    setTimeout(() => (this.templates = this.templates.filter((x) => x.id !== tpl.id)), 6000);
  }

  #showPing(ping) {
    this.pings = [...this.pings, ping];
    setTimeout(() => (this.pings = this.pings.filter((p) => p.id !== ping.id)), 2200);
  }

  #saveTimer = null;
  #commit() {
    // Persist (debounced) and send each player their filtered view.
    clearTimeout(this.#saveTimer);
    this.#saveTimer = setTimeout(() => store.set('chronosys-room-' + this.#code, $state.snapshot(this.doc)), 300);
    const snap = $state.snapshot(this.doc);
    for (const [id, c] of this.#conns) this.#send(c, { t: 'state', doc: this.#viewFor(snap, id) });
  }

  /** What a given player is allowed to see. */
  #viewFor(doc, id) {
    const fog = new Set(doc.map.fogOn ? doc.map.fog : []);
    const visible = (t) => {
      if (t.hidden) return false;
      if (t.kind === 'pc') return true;
      for (let dx = 0; dx < t.size; dx++)
        for (let dy = 0; dy < t.size; dy++) if (!fog.has((t.y + dy) * doc.map.cols + t.x + dx)) return true;
      return false;
    };
    return {
      ...doc,
      tokens: doc.tokens.filter(visible).map((t) => (t.kind === 'monster' && t.hpHidden ? { ...t, hp: null, maxHp: null } : t)),
      initiative: { ...doc.initiative, list: doc.initiative.list },
      log: doc.log.filter((e) => !e.hidden || e.by === id)
    };
  }

  #send(conn, msg) {
    try { if (conn.open) conn.send(msg); } catch {}
  }

  // ---- saved sessions -------------------------------------------------------
  lastHosted() { return store.get('chronosys-last-host'); }
  lastJoined() { return store.get('chronosys-last-join'); }
  forgetRoom(code) {
    store.del('chronosys-room-' + code);
    store.del('chronosys-bg-' + code);
    idb.del('room-bg:' + code);
    if (store.get('chronosys-last-host') === code) store.del('chronosys-last-host');
  }
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number.isFinite(+v) ? +v : lo));

export const game = new Game();
