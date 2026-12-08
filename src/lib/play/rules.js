import { EFFECTS } from './data/effects.js';

// D&D 5e (2014) rule helpers. Everything here is derived, nothing hard-coded per character.

export const ABILITIES = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const ABILITY_NAMES = {
  en: { str: 'Strength', dex: 'Dexterity', con: 'Constitution', int: 'Intelligence', wis: 'Wisdom', cha: 'Charisma' },
  id: { str: 'Kekuatan', dex: 'Ketangkasan', con: 'Ketahanan', int: 'Kecerdasan', wis: 'Kebijaksanaan', cha: 'Karisma' }
};

export const SKILLS = {
  acrobatics: 'dex', 'animal handling': 'wis', arcana: 'int', athletics: 'str', deception: 'cha',
  history: 'int', insight: 'wis', intimidation: 'cha', investigation: 'int', medicine: 'wis',
  nature: 'int', perception: 'wis', performance: 'cha', persuasion: 'cha', religion: 'int',
  'sleight of hand': 'dex', stealth: 'dex', survival: 'wis'
};

export const CONDITIONS = [
  'blinded', 'charmed', 'deafened', 'frightened', 'grappled', 'incapacitated', 'invisible',
  'paralyzed', 'petrified', 'poisoned', 'prone', 'restrained', 'stunned', 'unconscious', 'concentrating'
];

export const mod = (score) => Math.floor((score - 10) / 2);
export const prof = (level) => 2 + Math.floor((Math.max(1, level) - 1) / 4);
export const signed = (n) => (n >= 0 ? `+${n}` : `−${Math.abs(n)}`);

/** All derived numbers for a character sheet. */
export function derive(c) {
  const pb = prof(c.level);
  const m = Object.fromEntries(ABILITIES.map((a) => [a, mod(c.abilities[a])]));
  const saves = Object.fromEntries(ABILITIES.map((a) => [a, m[a] + (c.saves.includes(a) ? pb : 0)]));
  const skills = Object.fromEntries(
    Object.entries(SKILLS).map(([s, a]) => {
      const level = c.expertise?.includes(s) ? 2 : c.skills.includes(s) ? 1 : 0;
      return [s, { ability: a, level, bonus: m[a] + pb * level }];
    })
  );
  const castMod = c.spellcasting ? m[c.spellcasting] : null;
  return {
    pb,
    mods: m,
    saves,
    skills,
    initiative: m.dex + (c.initiativeBonus ?? 0),
    passive: 10 + skills.perception.bonus,
    spellAttack: castMod === null ? null : castMod + pb,
    spellDC: castMod === null ? null : 8 + castMod + pb
  };
}

/** Attack to-hit for a weapon/attack entry: uses explicit `hit` or ability + proficiency. */
export function attackBonus(c, d, atk) {
  if (atk.hit !== undefined) return atk.hit;
  if (atk.spell) return d.spellAttack;
  return d.mods[atk.ability] + d.pb + (atk.magic ?? 0);
}

/** Damage notation with ability modifier added when `addMod` (default true for weapons). */
export function damageNotation(c, d, atk) {
  if (!atk.damage) return null;
  if (atk.addMod === false || atk.spell) return atk.damage;
  const bonus = d.mods[atk.ability] + (atk.magic ?? 0) + (atk.dmgBonus ?? 0);
  return bonus ? `${atk.damage}${bonus > 0 ? '+' : ''}${bonus}` : atk.damage;
}

// ---- Active effects ---------------------------------------------------------
const isMelee = (atk) => !atk.spell && /^(5|10) ft|touch/i.test(atk.range ?? '5 ft');

/** Combine the active effects of a character into the numbers the sheet needs. */
export function effectTotals(c, d, active = []) {
  const list = active.map((id) => EFFECTS[id]).filter(Boolean);
  let ac = c.ac;
  for (const e of list) if (e.mods.acSet) ac = Math.max(ac, e.mods.acSet(c, d));
  for (const e of list) if (e.mods.acMin) ac = Math.max(ac, e.mods.acMin);
  for (const e of list) ac += e.mods.ac ?? 0;
  const adv = new Set(list.flatMap((e) => e.mods.adv ?? []));
  const join = (key) => list.map((e) => e.mods[key]).filter(Boolean).join('+') || null;
  return {
    list,
    ac,
    speed: c.speed + list.reduce((s, e) => s + (e.mods.speed ?? 0), 0),
    hitBonus: list.reduce((s, e) => s + (e.mods.hitBonus ?? 0), 0),
    hitDice: join('hitDice'),
    saveDice: join('saveDice'),
    advOn: (ability) => adv.has(ability),
    /** Flat damage + extra dice an attack gets from the active effects. */
    damageFor(atk) {
      let flat = 0;
      const dice = [];
      for (const e of list) {
        const m = e.mods;
        if (m.dmg && !atk.spell && (!m.dmg.melee || isMelee(atk)) && (!m.dmgAbility || m.dmgAbility === atk.ability)) flat += m.dmg.amount;
        if (m.extraDice && (m.extraOn === 'any' || !atk.spell)) dice.push(m.extraDice);
      }
      return { flat, dice };
    }
  };
}

/** Damage notation including effect bonuses (e.g. Rage +2, Hunter's Mark +1d6). */
export function damageWithEffects(base, fx, atk) {
  if (!base || !fx) return base;
  const { flat, dice } = fx.damageFor(atk);
  const parts = [base, ...dice];
  let s = parts.join('+');
  if (flat) s += `+${flat}`;
  return s;
}
