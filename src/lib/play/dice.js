// Dice notation parser + roller.
// Supports: 2d6+3, d20, 1d20adv / 1d20dis, 4d6kh3 / 2d20kl1, 1d8+1d6+2, d100, d%.

const rand = (sides) => {
  // Unbiased integer in [1, sides] using crypto when available.
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const max = Math.floor(0xffffffff / sides) * sides;
    const buf = new Uint32Array(1);
    let x;
    do {
      crypto.getRandomValues(buf);
      x = buf[0];
    } while (x >= max);
    return (x % sides) + 1;
  }
  return 1 + Math.floor(Math.random() * sides);
};

const TERM = /([+-])?\s*(?:(\d*)d(\d+|%)(adv|dis|kh\d+|kl\d+)?|(\d+))/gi;

/** Parse "2d6+3" into terms. Throws on invalid input. */
export function parse(notation) {
  const src = String(notation).replace(/\s+/g, '').toLowerCase();
  if (!src) throw new Error('empty');
  const terms = [];
  let consumed = 0;
  for (const m of src.matchAll(TERM)) {
    if (m.index !== consumed) throw new Error('bad notation');
    consumed += m[0].length;
    const sign = m[1] === '-' ? -1 : 1;
    if (m[5] !== undefined) {
      terms.push({ sign, flat: +m[5] });
      continue;
    }
    let count = m[2] === '' ? 1 : +m[2];
    const sides = m[3] === '%' ? 100 : +m[3];
    let keep = null;
    const mod = m[4];
    if (mod === 'adv') { count = Math.max(2, count); keep = { hi: true, n: 1 }; }
    else if (mod === 'dis') { count = Math.max(2, count); keep = { hi: false, n: 1 }; }
    else if (mod?.startsWith('kh')) keep = { hi: true, n: +mod.slice(2) };
    else if (mod?.startsWith('kl')) keep = { hi: false, n: +mod.slice(2) };
    if (count < 1 || count > 100 || sides < 2 || sides > 1000) throw new Error('out of range');
    terms.push({ sign, count, sides, keep });
  }
  if (consumed !== src.length || !terms.length) throw new Error('bad notation');
  return terms;
}

/**
 * Roll a notation. `crit` doubles the number of dice (for critical damage).
 * Returns { total, parts:[{sides, rolls:[{v, kept}] , sign} | {flat, sign}], natural }
 * `natural` is the kept d20 value when the roll is a single d20 term (for nat 1 / nat 20).
 */
export function roll(notation, { crit = false } = {}) {
  const terms = parse(notation);
  let total = 0;
  const parts = [];
  let natural = null;
  const d20s = terms.filter((t) => t.sides === 20);
  for (const t of terms) {
    if (t.flat !== undefined) {
      total += t.sign * t.flat;
      parts.push({ sign: t.sign, flat: t.flat });
      continue;
    }
    const count = crit && !t.keep ? t.count * 2 : t.count;
    const rolls = Array.from({ length: count }, () => ({ v: rand(t.sides), kept: true }));
    if (t.keep) {
      const order = [...rolls].sort((a, b) => (t.keep.hi ? b.v - a.v : a.v - b.v));
      order.forEach((r, i) => (r.kept = i < t.keep.n));
    }
    const sum = rolls.filter((r) => r.kept).reduce((s, r) => s + r.v, 0);
    total += t.sign * sum;
    parts.push({ sign: t.sign, sides: t.sides, rolls });
    if (t.sides === 20 && d20s.length === 1 && rolls.filter((r) => r.kept).length === 1) {
      natural = rolls.find((r) => r.kept).v;
    }
  }
  return { notation: String(notation), total, parts, natural };
}

/** "1d20+5" with advantage state applied: 'adv' | 'dis' | null */
export const d20 = (bonus = 0, mode = null) => {
  const die = mode === 'adv' ? '1d20adv' : mode === 'dis' ? '1d20dis' : '1d20';
  return bonus ? `${die}${bonus > 0 ? '+' : ''}${bonus}` : die;
};

/** Human-readable breakdown: "[14, ~~6~~] + 5" style text (strikethrough marked with ~). */
export function breakdown(result) {
  return result.parts
    .map((p, i) => {
      const s = i === 0 ? (p.sign < 0 ? '−' : '') : p.sign < 0 ? ' − ' : ' + ';
      if (p.flat !== undefined) return s + p.flat;
      return s + '[' + p.rolls.map((r) => (r.kept ? r.v : `~${r.v}~`)).join(', ') + ']';
    })
    .join('');
}
