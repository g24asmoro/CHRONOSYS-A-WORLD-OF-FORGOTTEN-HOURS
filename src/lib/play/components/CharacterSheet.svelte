<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { pregenById } from '../data/pregens.js';
  import { classes } from '../data/classes.js';
  import { ABILITIES, CONDITIONS, derive, attackBonus, damageNotation, signed, effectTotals, damageWithEffects } from '../rules.js';
  import { EFFECTS, effectsFor } from '../data/effects.js';

  let { charId, editable = true } = $props();

  const t = $derived(i18n.t.play);
  const c = $derived(pregenById[charId]);
  const cl = $derived(classes[c.class]);
  const s = $derived(game.doc?.chars?.[charId]);
  const d = $derived(derive(c));
  const fx = $derived(effectTotals(c, d, s?.effects ?? []));
  const who = $derived(game.heroName(charId));
  const myEffects = $derived(effectsFor(c));
  let editingName = $state(false);
  let nameDraft = $state('');

  // Advantage from effects (e.g. Rage on Strength) unless the tray says disadvantage.
  const modeFor = (a) => (fx.advOn(a) ? (game.advMode === 'dis' ? null : 'adv') : undefined);
  const weaponHit = (atk) => attackBonus(c, d, atk) + (atk.spell ? 0 : fx.hitBonus);
  const weaponDmg = (atk) => damageWithEffects(damageNotation(c, d, atk), fx, atk);
  const spellDmg = (sp) => (sp.damage ? damageWithEffects(sp.damage, fx, { ...sp, spell: true }) : null);
  const boosted = (atk) => fx.list.length > 0 && (weaponDmg(atk) !== damageNotation(c, d, atk) || (!atk.spell && fx.hitBonus));

  function describe(e) {
    const m = e.mods, out = [];
    if (m.dmg) out.push(`+${m.dmg.amount} ${m.dmg.melee ? 'melee ' : ''}damage`);
    if (m.extraDice) out.push(`+${m.extraDice} damage`);
    if (m.hitBonus) out.push(`+${m.hitBonus} to hit`);
    if (m.hitDice) out.push(`+${m.hitDice} attacks & saves`);
    if (m.ac) out.push(`+${m.ac} AC`);
    if (m.acSet) out.push(`AC ${m.acSet(c, d)}`);
    if (m.acMin) out.push(`AC min ${m.acMin}`);
    if (m.adv) out.push(`advantage ${m.adv.map((x) => x.toUpperCase()).join('/')} checks & saves`);
    if (m.resist) out.push(`resist ${m.resist}`);
    if (m.tempHp) out.push(`${m.tempHp} temp HP`);
    if (m.speed) out.push(`+${m.speed} ft speed`);
    return out.join(' · ') + (e.duration ? ` (${e.duration})` : '');
  }
  function saveName() {
    game.act({ type: 'rename', charId, name: nameDraft });
    editingName = false;
  }

  let tab = $state('actions');
  let amount = $state('');

  const hpPct = $derived(s ? Math.max(0, Math.min(100, (s.hp / c.hp) * 100)) : 0);
  const hpColor = $derived(hpPct > 60 ? '#5fbf6a' : hpPct > 30 ? '#e0a63c' : '#d9503c');

  const tabs = $derived([
    ['actions', t.actions, 'swords'],
    ...(c.spells ? [['spells', t.spells, 'star']] : []),
    ['skills', t.skills, 'compass'],
    ['features', t.features, 'scroll'],
    ['gear', t.inventory, 'pack']
  ]);

  const spellLevels = $derived.by(() => {
    const g = {};
    for (const sp of c.spells ?? []) (g[sp.level] ??= []).push(sp);
    return Object.entries(g).map(([l, list]) => [+l, list]).sort((a, b) => a[0] - b[0]);
  });
  const slotLevels = $derived(Object.keys(c.slots ?? {}).map(Number).sort((a, b) => a - b));
  const canCast = (level) => level === 0 || slotLevels.some((l) => l >= level && (s?.slots?.[l] ?? 0) < c.slots[l]);

  const abilityName = (a) => (i18n.lang === 'id' ? { str: 'KEK', dex: 'KET', con: 'KTH', int: 'KCD', wis: 'KBJ', cha: 'KAR' }[a] : a.toUpperCase());

  function applyAmount(sign) {
    const n = parseInt(amount, 10);
    if (!n || !editable) return;
    game.act({ type: 'damage', charId, amount: sign * Math.abs(n) });
    amount = '';
  }

  function attack(atk) {
    const dmg = weaponDmg(atk);
    if (atk.noHit) {
      if (dmg) game.act({ type: 'roll', label: `${atk.name}${atk.saveDC ? ` (DC ${atk.saveDC} ${atk.save.toUpperCase()})` : ''}`, notation: dmg, who });
      return;
    }
    game.attack(atk.name, weaponHit(atk), weaponDmg(atk), { critOn: atk.crit ?? 20, dtype: atk.type, who, hitDice: fx.hitDice });
  }

  function cast(sp) {
    let then = null;
    if (sp.attack) then = { type: 'attack', label: sp.name, hit: d.spellAttack, damage: spellDmg(sp), dtype: sp.type, mode: game.advMode, who, hitDice: fx.hitDice };
    else if (sp.damage) then = { type: 'roll', label: `${sp.name}${sp.save ? ` (DC ${d.spellDC} ${sp.save.toUpperCase()})` : ''}`, notation: sp.damage, who };
    else if (sp.heal) then = { type: 'roll', label: `${sp.name} ♥`, notation: sp.heal, kind: 'heal', who };
    if (sp.level === 0) { if (then) game.act(then); return; }
    game.act({ type: 'cast', charId, level: sp.level, spell: sp.name, then });
  }

  const pips = (n) => Array.from({ length: n }, (_, i) => i);
</script>

{#if c && s}
  <article class="sheet" style="--c:{cl.color}">
    <!-- Header -->
    <header class="top">
      <div class="portrait"><img src={c.portrait} alt="" /><span class="lvl">{c.level}</span></div>
      <div class="ident">
        {#if editingName}
          <form class="rename" onsubmit={(e) => { e.preventDefault(); saveName(); }}>
            <input bind:value={nameDraft} maxlength="28" placeholder={c.name} />
            <button type="submit" aria-label="Save">✓</button>
          </form>
        {:else}
          <h2>
            {who}
            {#if editable}<button class="pen" aria-label={t.rename} title={t.rename} onclick={() => { nameDraft = s.name ?? ''; editingName = true; }}>✎</button>{/if}
          </h2>
          {#if s.name}<p class="orig">{c.name}</p>{/if}
        {/if}
        <p class="sub"><span class="cls"><Icon name={cl.icon} size={13} /> {cl.name}</span> · {c.species} · {c.subclass}</p>
        <div class="hpbar" title={t.hp}>
          <div class="fill" style="width:{hpPct}%;background:{hpColor}"></div>
          {#if s.temp}<div class="tempfill" style="width:{Math.min(100, (s.temp / c.hp) * 100)}%"></div>{/if}
          <span class="hptext"><span><b>{s.hp}</b> / {c.hp}{#if s.temp} <em>+{s.temp}</em>{/if}</span></span>
        </div>
        {#if editable}
          <div class="hpctl">
            <input type="number" inputmode="numeric" placeholder="0" bind:value={amount} aria-label={t.dmgHeal} onkeydown={(e) => e.key === 'Enter' && applyAmount(1)} />
            <button class="dmg" onclick={() => applyAmount(1)}>− {t.damage}</button>
            <button class="heal" onclick={() => applyAmount(-1)}>+ {t.heal}</button>
            <label class="temp">{t.temp}
              <input type="number" min="0" value={s.temp} onchange={(e) => game.act({ type: 'hp', charId, temp: +e.currentTarget.value })} />
            </label>
          </div>
        {/if}
      </div>
    </header>

    <!-- Core badges -->
    <div class="badges">
      <div class="badge shield" class:up={fx.ac !== c.ac} title={c.acNote}><Icon name="shield" size={50} stroke={1.2} /><b>{fx.ac}</b><span>AC</span></div>
      <button class="badge" onclick={() => game.rollCheck(`${t.init}`, d.initiative, { who })}><b>{signed(d.initiative)}</b><span>{t.init}</span></button>
      <div class="badge" class:up={fx.speed !== c.speed}><b>{fx.speed}</b><span>{t.speed}</span></div>
      <div class="badge"><b>+{d.pb}</b><span>{t.prof}</span></div>
      <div class="badge"><b>{d.passive}</b><span>{t.passive}</span></div>
    </div>

    <!-- Abilities -->
    <div class="abilities" title={t.checkSave}>
      {#each ABILITIES as a}
        <button
          class="hex"
          class:saveprof={c.saves.includes(a)}
          class:adv={fx.advOn(a)}
          onclick={() => game.rollCheck(`${abilityName(a)} check`, d.mods[a], { who, mode: modeFor(a) })}
          oncontextmenu={(e) => { e.preventDefault(); game.rollCheck(`${abilityName(a)} save`, d.saves[a], { who, mode: modeFor(a), dice: fx.saveDice }); }}
        >
          <span class="ab">{abilityName(a)}</span>
          <b>{signed(d.mods[a])}</b>
          <span class="score">{c.abilities[a]}</span>
        </button>
      {/each}
    </div>
    <div class="saves">
      <span class="lbl">{t.saves}</span>
      {#each ABILITIES as a}
        <button class="save" class:on={c.saves.includes(a)} onclick={() => game.rollCheck(`${abilityName(a)} save`, d.saves[a], { who, mode: modeFor(a), dice: fx.saveDice })}>
          <i></i>{abilityName(a)} <b>{signed(d.saves[a])}</b>
        </button>
      {/each}
    </div>

    {#if s.hp === 0}
      <div class="death">
        <span class="lbl"><Icon name="gate" size={16} /> {t.deathSaves}</span>
        <div class="ds">
          <span>{t.success}</span>
          {#each pips(3) as i}<button aria-label="{t.success} {i + 1}" class="pip ok" class:on={s.death.s > i} disabled={!editable} onclick={() => game.act({ type: 'death', charId, s: s.death.s > i ? i : i + 1, f: s.death.f })}></button>{/each}
        </div>
        <div class="ds">
          <span>{t.failure}</span>
          {#each pips(3) as i}<button aria-label="{t.failure} {i + 1}" class="pip bad" class:on={s.death.f > i} disabled={!editable} onclick={() => game.act({ type: 'death', charId, s: s.death.s, f: s.death.f > i ? i : i + 1 })}></button>{/each}
        </div>
        <button class="mini" onclick={() => game.act({ type: 'roll', label: t.deathSaves, notation: '1d20', who })}>{t.roll} d20</button>
      </div>
    {/if}

    <!-- Active effects -->
    <div class="effects">
      <span class="lbl"><Icon name="flame" size={14} /> {t.effects}</span>
      <div class="fxlist">
        {#each myEffects as id}
          {@const e = EFFECTS[id]}
          {@const on = (s.effects ?? []).includes(id)}
          {@const res = e.resource ? c.resources.find((r) => r.name === e.resource) : null}
          {@const left = res ? res.max - (s.resources[e.resource] ?? 0) : null}
          <button
            class="fx"
            class:on
            class:ally={e.universal}
            style="--fx:{e.color}"
            disabled={!editable || (!on && res && left <= 0)}
            title={describe(e)}
            onclick={() => game.act({ type: 'effect', charId, id, on: !on })}
          >
            <Icon name={e.icon} size={15} />
            <span>{e.name}</span>
            {#if res}<small>{left}/{res.max}</small>{/if}
          </button>
        {/each}
      </div>
      {#if fx.list.length}
        <p class="fxsum">{fx.list.map((e) => `${e.name}: ${describe(e)}`).join('  ·  ')}</p>
      {/if}
    </div>

    <!-- Conditions -->
    <div class="conds">
      {#each CONDITIONS as cond}
        {@const on = s.conditions.includes(cond)}
        {#if on || editable}
          <button class="cond" class:on disabled={!editable} onclick={() => game.act({ type: 'condition', charId, cond, on: !on })}>{cond}</button>
        {/if}
      {/each}
    </div>

    <!-- Tabs -->
    <nav class="tabs">
      {#each tabs as [id, label, icon]}
        <button class:active={tab === id} onclick={() => (tab = id)}><Icon name={icon} size={16} /> {label}</button>
      {/each}
    </nav>

    <div class="panel">
      {#if tab === 'actions'}
        <div class="cards">
          {#each c.attacks as atk}
            {@const dmg = weaponDmg(atk)}
            <div class="card" class:boost={boosted(atk)}>
              <div class="ctop">
                <strong>{atk.name}</strong>
                {#if atk.range}<span class="range">{atk.range}</span>{/if}
              </div>
              <div class="cbtns">
                {#if !atk.noHit}
                  <button class="roll hit" onclick={() => attack(atk)}><Icon name="sword" size={15} /> {signed(weaponHit(atk))}{#if fx.hitDice}+{fx.hitDice}{/if} <small>{t.toHit}</small></button>
                {:else if atk.saveDC}
                  <span class="dc">DC {atk.saveDC} {atk.save.toUpperCase()}</span>
                {/if}
                {#if dmg}
                  <button class="roll dmgb" onclick={() => (atk.noHit ? attack(atk) : game.act({ type: 'roll', label: `${atk.name} ${t.dmg}`, notation: dmg, who }))}>
                    {dmg} <small>{atk.type}</small>
                  </button>
                {/if}
              </div>
              {#if atk.notes}<p class="note">{atk.notes}</p>{/if}
            </div>
          {/each}
        </div>
        {#if c.resources.length}
          <h3>{t.resources}</h3>
          <div class="res">
            {#each c.resources as r}
              {@const used = s.resources[r.name] ?? 0}
              <div class="resrow">
                <span class="rname">{r.name} <small>· {t.recharge[r.recharge]}</small></span>
                {#if r.max <= 6}
                  <span class="pips">
                    {#each pips(r.max) as i}
                      <button aria-label="{r.name} {i + 1}" class="pip" class:on={i >= used} disabled={!editable} onclick={() => game.act({ type: 'resource', charId, name: r.name, used: i >= used ? used + 1 : used - 1 })}></button>
                    {/each}
                  </span>
                {:else}
                  <span class="pool">
                    <button class="mini" disabled={!editable} onclick={() => game.act({ type: 'resource', charId, name: r.name, used: used + 1 })}>−</button>
                    <b>{r.max - used}</b>/{r.max}
                    <button class="mini" disabled={!editable} onclick={() => game.act({ type: 'resource', charId, name: r.name, used: used - 1 })}>+</button>
                  </span>
                {/if}
                {#if r.roll}<button class="mini" onclick={() => game.act({ type: 'roll', label: r.name, notation: r.roll, kind: r.heal ? 'heal' : null, who })}>{r.roll}</button>{/if}
              </div>
            {/each}
          </div>
        {/if}
      {:else if tab === 'spells'}
        <div class="spellhead">
          <span>{t.spellDC} <b>{d.spellDC}</b></span>
          <span>{t.spellAtk} <b>{signed(d.spellAttack)}</b></span>
        </div>
        {#each spellLevels as [lvl, list]}
          <div class="slvl">
            <h3>
              {lvl === 0 ? t.cantrips : t.level(lvl)}
              {#if lvl > 0 && c.slots?.[lvl]}
                <span class="pips slots">
                  {#each pips(c.slots[lvl]) as i}
                    {@const used = s.slots[lvl] ?? 0}
                    <button aria-label="{t.level(lvl)} slot {i + 1}" class="pip" class:on={i >= used} disabled={!editable} onclick={() => game.act({ type: 'slot', charId, level: lvl, used: i >= used ? used + 1 : used - 1 })}></button>
                  {/each}
                </span>
              {/if}
            </h3>
            {#each list as sp}
              <div class="spell">
                <div class="sinfo">
                  <strong>{sp.name}</strong>
                  <span class="meta">{sp.range}{#if sp.save} · DC {d.spellDC} {sp.save.toUpperCase()}{/if}{#if sp.damage} · {sp.attack ? spellDmg(sp) : sp.damage} {sp.type}{/if}{#if sp.heal} · ♥ {sp.heal}{/if}</span>
                  {#if sp.text}<span class="stext">{sp.text}</span>{/if}
                </div>
                {#if sp.attack || sp.damage || sp.heal || sp.level > 0}
                  <button class="roll cast" disabled={!editable || !canCast(sp.level)} onclick={() => cast(sp)}>
                    {#if sp.attack}{signed(d.spellAttack)}{:else}{t.cast}{/if}
                  </button>
                {/if}
              </div>
            {/each}
          </div>
        {/each}
        {#if c.pact}<p class="note">{t.pactSlots}: {t.recharge.short}</p>{/if}
      {:else if tab === 'skills'}
        <div class="skills">
          {#each Object.entries(d.skills) as [name, sk]}
            <button class="skill" onclick={() => game.rollCheck(name, sk.bonus, { who, mode: modeFor(sk.ability) })}>
              <span class="dots"><i class:on={sk.level >= 1}></i><i class:on={sk.level >= 2}></i></span>
              <span class="sname">{name}</span>
              <span class="sab">{abilityName(sk.ability)}</span>
              <b>{signed(sk.bonus)}</b>
            </button>
          {/each}
        </div>
      {:else if tab === 'features'}
        <ul class="feats">
          {#each c.features as f}<li><strong>{f.name}</strong><span>{f.text}</span></li>{/each}
        </ul>
        {#if c.darkvision}<p class="note">Darkvision {c.darkvision} ft</p>{/if}
      {:else}
        <ul class="gear">
          {#each c.inventory as item}<li>{item}</li>{/each}
        </ul>
        <p class="gold"><span class="coin">GP</span> {c.gold}</p>
      {/if}
    </div>

    {#if editable}
      <div class="rests">
        <button class="mini" onclick={() => game.act({ type: 'rest', charId, kind: 'short' })}><Icon name="loop" size={14} /> {t.shortRest}</button>
        <button class="mini" onclick={() => game.act({ type: 'rest', charId, kind: 'long' })}><Icon name="sun" size={14} /> {t.longRest}</button>
      </div>
    {/if}
  </article>
{/if}

<style>
  .sheet {
    display: flex; flex-direction: column; gap: 12px; padding: 14px; border-radius: 14px;
    background: radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--c) 18%, transparent), transparent 50%), linear-gradient(180deg, #1c1622, #0f0b13);
    border: 1px solid color-mix(in srgb, var(--c) 45%, rgba(217, 180, 90, 0.3));
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  }
  /* header */
  .top { display: grid; grid-template-columns: 84px 1fr; gap: 12px; align-items: center; }
  .portrait { position: relative; width: 84px; height: 84px; border-radius: 50%; padding: 3px; background: conic-gradient(from 200deg, var(--c), #f4d98b, var(--c)); box-shadow: 0 0 18px color-mix(in srgb, var(--c) 45%, transparent); }
  .portrait img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: 50% 18%; display: block; border: 2px solid #120c18; }
  .lvl { position: absolute; right: -2px; bottom: -2px; width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; font-family: var(--display); font-weight: 700; font-size: 0.85rem; color: #2a1a0c; background: radial-gradient(circle at 35% 30%, #fff0b8, #e2b45c 55%, #a07a30); border: 2px solid #120c18; }
  .ident { min-width: 0; }
  h2 { font-size: 1.3rem; margin: 0; color: #f6ead0; line-height: 1.1; }
  .sub { margin: 2px 0 8px; font-size: 0.95rem; color: var(--muted); line-height: 1.2; }
  .cls { display: inline-flex; align-items: center; gap: 4px; color: var(--c); font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; }
  .hpbar { position: relative; height: 26px; border-radius: 6px; overflow: hidden; background: #0a070d; border: 1px solid rgba(217, 180, 90, 0.4); box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.7); }
  .fill { position: absolute; inset: 0 auto 0 0; transition: width 0.4s ease, background 0.4s; box-shadow: inset 0 -6px 10px rgba(0, 0, 0, 0.25), inset 0 2px 0 rgba(255, 255, 255, 0.25); }
  .tempfill { position: absolute; top: 0; bottom: 0; right: 0; background: repeating-linear-gradient(45deg, rgba(127, 211, 230, 0.55) 0 6px, rgba(127, 211, 230, 0.3) 6px 12px); }
  .hptext { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--display); font-size: 0.9rem; color: #fff; text-shadow: 0 1px 3px #000; }
  .hptext b { font-size: 1.05rem; }
  .hptext em { font-style: normal; color: #9fe6f5; }
  .hpctl { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; align-items: center; }
  .hpctl input { width: 64px; padding: 5px 8px; border-radius: 6px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.4); color: var(--text); font: inherit; font-size: 1rem; }
  .hpctl button { padding: 5px 10px; border-radius: 6px; cursor: pointer; font-family: var(--display); font-size: 0.7rem; letter-spacing: 0.04em; border: 1px solid; }
  .dmg { background: rgba(217, 80, 60, 0.15); border-color: rgba(217, 80, 60, 0.6) !important; color: #f3a594; }
  .heal { background: rgba(95, 191, 106, 0.15); border-color: rgba(95, 191, 106, 0.6) !important; color: #a6e5ad; }
  .temp { display: inline-flex; align-items: center; gap: 4px; font-family: var(--display); font-size: 0.66rem; color: #9fe6f5; letter-spacing: 0.08em; text-transform: uppercase; }
  .temp input { width: 52px; }

  /* badges */
  .badges { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
  .badge { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px 2px; min-height: 58px; border-radius: 8px; background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(217, 180, 90, 0.25); color: inherit; }
  button.badge { cursor: pointer; }
  button.badge:hover { border-color: var(--gold); }
  .badge b { font-family: var(--display); font-size: 1.25rem; color: #f6ead0; line-height: 1; }
  .badge span { font-family: var(--display); font-size: 0.52rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); margin-top: 4px; text-align: center; line-height: 1.1; }
  .badge.shield :global(svg) { position: absolute; left: 50%; top: 50%; translate: -50% -50%; color: color-mix(in srgb, var(--c) 60%, var(--gold)); opacity: 0.22; }
  .badge.shield span { position: relative; }
  .badge.shield b { position: relative; }

  /* abilities */
  .abilities { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
  .hex {
    display: flex; flex-direction: column; align-items: center; padding: 8px 0 6px; cursor: pointer; color: inherit; border: 0;
    clip-path: polygon(50% 0, 100% 22%, 100% 78%, 50% 100%, 0 78%, 0 22%);
    background: linear-gradient(180deg, color-mix(in srgb, var(--c) 30%, #2a2030), #140f19);
    transition: transform 0.15s, filter 0.15s;
  }
  .hex:hover { transform: translateY(-2px); filter: brightness(1.25); }
  .hex .ab { font-family: var(--display); font-size: 0.58rem; letter-spacing: 0.1em; color: var(--gold); }
  .hex b { font-family: var(--display); font-size: 1.35rem; color: #fff6dc; line-height: 1.1; }
  .hex .score { font-size: 0.85rem; color: var(--muted); }
  .saves { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
  .lbl { font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin-right: 4px; display: inline-flex; gap: 6px; align-items: center; }
  .save { display: inline-flex; align-items: center; gap: 4px; padding: 3px 7px; border-radius: 5px; cursor: pointer; color: var(--muted); background: rgba(0, 0, 0, 0.25); border: 1px solid var(--line); font-family: var(--display); font-size: 0.62rem; }
  .save b { color: #f4e6c4; }
  .save i { width: 7px; height: 7px; border-radius: 50%; border: 1px solid var(--gold); }
  .save.on i { background: var(--gold); }
  .save:hover { border-color: var(--gold); }

  /* death */
  .death { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(217, 80, 60, 0.5); background: rgba(217, 80, 60, 0.08); }
  .ds { display: inline-flex; gap: 5px; align-items: center; font-size: 0.9rem; color: var(--muted); }

  /* effects */
  .effects { display: grid; gap: 6px; }
  .fxlist { display: flex; flex-wrap: wrap; gap: 5px; }
  .fx { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 8px; cursor: pointer; color: #b3a891; background: rgba(0, 0, 0, 0.3); border: 1px solid color-mix(in srgb, var(--fx) 45%, transparent); font-family: var(--display); font-size: 0.68rem; letter-spacing: 0.03em; transition: all 0.2s; }
  .fx :global(svg) { color: var(--fx); }
  .fx small { opacity: 0.7; font-size: 0.6rem; }
  .fx.ally { border-style: dashed; }
  .fx.on { color: #1a1208; background: var(--fx); border-color: #fff8; box-shadow: 0 0 14px color-mix(in srgb, var(--fx) 70%, transparent); animation: fxpulse 2s ease-in-out infinite; }
  .fx.on :global(svg) { color: #1a1208; }
  .fx:disabled { opacity: 0.4; cursor: not-allowed; }
  @keyframes fxpulse { 50% { box-shadow: 0 0 22px color-mix(in srgb, var(--fx) 90%, transparent); } }
  .fxsum { margin: 0; font-size: 0.86rem; color: #e9c9a0; line-height: 1.35; }
  .badge.up b { color: #9fe6f5; text-shadow: 0 0 8px rgba(127, 211, 230, 0.7); }
  .hex.adv { filter: drop-shadow(0 0 6px #e0503c); }
  .card.boost { border-color: rgba(224, 80, 60, 0.6); box-shadow: inset 0 0 18px rgba(224, 80, 60, 0.12); }
  .pen { margin-left: 6px; padding: 0 4px; font-size: 0.9rem; cursor: pointer; color: var(--muted); background: none; border: 0; vertical-align: middle; }
  .pen:hover { color: var(--gold-2); }
  .orig { margin: 0; font-size: 0.8rem; color: #8f846f; font-style: italic; }
  .rename { display: flex; gap: 6px; }
  .rename input { flex: 1; min-width: 0; padding: 4px 8px; border-radius: 6px; border: 1px solid var(--gold); background: rgba(0, 0, 0, 0.4); color: #f6ead0; font-family: var(--display); font-size: 1.05rem; }
  .rename button { padding: 0 10px; border-radius: 6px; cursor: pointer; color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border: 1px solid #f4d98b; }

  /* conditions */
  .conds { display: flex; flex-wrap: wrap; gap: 4px; }
  .cond { padding: 2px 8px; border-radius: 999px; cursor: pointer; text-transform: capitalize; font-size: 0.85rem; color: #8f846f; background: transparent; border: 1px dashed rgba(217, 180, 90, 0.25); }
  .cond.on { color: #2a1a0c; background: #e0a63c; border: 1px solid #f4d98b; }
  .cond:disabled { cursor: default; }

  /* tabs */
  .tabs { display: flex; gap: 2px; border-bottom: 1px solid rgba(217, 180, 90, 0.3); overflow-x: auto; scrollbar-width: none; }
  .tabs button { display: inline-flex; align-items: center; gap: 5px; padding: 8px 10px; cursor: pointer; white-space: nowrap; background: none; border: 0; border-bottom: 2px solid transparent; color: var(--muted); font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.06em; }
  .tabs button.active { color: var(--gold-2); border-bottom-color: var(--gold); }
  .panel { min-height: 120px; }
  h3 { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 12px 0 6px; }

  /* action cards */
  .cards { display: grid; gap: 8px; }
  .card { padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(217, 180, 90, 0.28); background: linear-gradient(135deg, rgba(255, 255, 255, 0.04), rgba(0, 0, 0, 0.2)); }
  .ctop { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
  .ctop strong { color: #f4e6c4; font-size: 1.05rem; }
  .range { font-size: 0.85rem; color: var(--muted); white-space: nowrap; }
  .cbtns { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
  .roll { display: inline-flex; align-items: center; gap: 5px; padding: 6px 12px; border-radius: 7px; cursor: pointer; font-family: var(--display); font-weight: 700; font-size: 0.82rem; border: 1px solid; transition: transform 0.12s, filter 0.12s; }
  .roll:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.15); }
  .roll:disabled { opacity: 0.4; cursor: not-allowed; }
  .roll small { font-weight: 400; font-size: 0.62rem; opacity: 0.8; text-transform: lowercase; }
  .hit { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
  .dmgb { color: #f3c6b9; background: rgba(217, 80, 60, 0.14); border-color: rgba(217, 80, 60, 0.55); }
  .cast { color: #d8c6ff; background: rgba(138, 90, 196, 0.18); border-color: rgba(160, 120, 220, 0.6); min-width: 56px; justify-content: center; }
  .dc { padding: 6px 10px; border-radius: 7px; font-family: var(--display); font-size: 0.78rem; color: #f4e6c4; border: 1px dashed rgba(217, 180, 90, 0.5); }
  .note { margin: 6px 0 0; font-size: 0.9rem; color: #9c8f75; font-style: italic; }

  /* resources & pips */
  .res { display: grid; gap: 6px; }
  .resrow { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-radius: 8px; background: rgba(0, 0, 0, 0.25); }
  .rname { color: #e9dfc8; font-size: 1rem; }
  .rname small { color: var(--muted); }
  .pips { display: inline-flex; gap: 5px; }
  .pip { width: 16px; height: 16px; padding: 0; cursor: pointer; transform: rotate(45deg); border-radius: 3px; border: 1.5px solid var(--gold); background: transparent; }
  .pip.on { background: radial-gradient(circle at 35% 30%, #fff0b8, #e2b45c 60%, #a07a30); box-shadow: 0 0 6px rgba(244, 217, 139, 0.6); }
  .pip.ok.on { background: #5fbf6a; border-color: #a6e5ad; }
  .pip.bad.on { background: #d9503c; border-color: #f3a594; }
  .pip:disabled { cursor: default; }
  .pool { display: inline-flex; align-items: center; gap: 6px; color: var(--muted); }
  .pool b { font-family: var(--display); color: #f6ead0; }
  .mini { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 6px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.68rem; letter-spacing: 0.04em; }
  .mini:hover:not(:disabled) { border-color: var(--gold); }
  .mini:disabled { opacity: 0.4; cursor: default; }

  /* spells */
  .spellhead { display: flex; gap: 10px; flex-wrap: wrap; }
  .spellhead span { padding: 5px 10px; border-radius: 6px; font-family: var(--display); font-size: 0.72rem; color: var(--muted); border: 1px solid rgba(160, 120, 220, 0.4); background: rgba(138, 90, 196, 0.1); }
  .spellhead b { color: #e6d8ff; font-size: 0.95rem; }
  .slots .pip { border-color: #b896e8; }
  .slots .pip.on { background: radial-gradient(circle at 35% 30%, #f1e6ff, #a07ad8 60%, #5a3a8a); box-shadow: 0 0 6px rgba(184, 150, 232, 0.6); }
  .spell { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 7px 10px; border-radius: 8px; background: rgba(0, 0, 0, 0.22); margin-bottom: 5px; }
  .sinfo { display: flex; flex-direction: column; min-width: 0; line-height: 1.25; }
  .sinfo strong { color: #efe4ff; }
  .meta { font-size: 0.85rem; color: #a99bc4; }
  .stext { font-size: 0.88rem; color: var(--muted); }

  /* skills */
  .skills { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
  .skill { display: grid; grid-template-columns: auto 1fr auto auto; gap: 6px; align-items: center; padding: 5px 8px; border-radius: 6px; cursor: pointer; text-align: left; color: #ddd2bb; background: rgba(0, 0, 0, 0.22); border: 1px solid transparent; font-size: 0.95rem; text-transform: capitalize; }
  .skill:hover { border-color: rgba(217, 180, 90, 0.5); }
  .dots { display: inline-flex; gap: 2px; }
  .dots i { width: 7px; height: 7px; border-radius: 50%; border: 1px solid rgba(217, 180, 90, 0.5); }
  .dots i.on { background: var(--gold); border-color: var(--gold); }
  .sab { font-family: var(--display); font-size: 0.55rem; color: #8f846f; }
  .skill b { font-family: var(--display); color: #f6ead0; font-size: 0.9rem; }

  /* features & gear */
  .feats, .gear { list-style: none; margin: 0; padding: 0; display: grid; gap: 7px; }
  .feats li { display: flex; flex-direction: column; padding: 8px 10px; border-radius: 8px; background: rgba(0, 0, 0, 0.22); border-left: 3px solid var(--c); line-height: 1.35; }
  .feats strong { color: #f4e6c4; }
  .feats span { color: #cfc3a8; font-size: 0.95rem; }
  .gear li { padding: 6px 10px; border-radius: 6px; background: rgba(0, 0, 0, 0.22); color: #ddd2bb; }
  .gold { display: flex; align-items: center; gap: 8px; margin: 10px 0 0; font-family: var(--display); color: #f4e6c4; }
  .coin { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; font-size: 0.55rem; color: #2a1a0c; background: radial-gradient(circle at 35% 30%, #fff0b8, #e2b45c 55%, #a07a30); }
  .rests { display: flex; gap: 8px; justify-content: flex-end; border-top: 1px solid rgba(217, 180, 90, 0.2); padding-top: 10px; }
</style>
