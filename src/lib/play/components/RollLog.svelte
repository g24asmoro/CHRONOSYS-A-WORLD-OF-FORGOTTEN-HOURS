<script>
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';

  const t = $derived(i18n.t.play);
  const entries = $derived([...(game.doc?.log ?? [])].reverse());
  const nat = (e) => (e.natural === null || e.natural === undefined ? null : e.natural >= (e.critOn ?? 20) ? 'crit' : e.natural === 1 ? 'fumble' : null);
  const time = (ms) => new Date(ms).toLocaleTimeString(i18n.lang === 'id' ? 'id-ID' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  const strike = (s) => s.split(/(~\d+~)/).map((p) => (p.startsWith('~') ? { x: p.slice(1, -1) } : { v: p }));
</script>

<div class="log">
  <div class="head">
    <h3>{t.log}</h3>
    {#if game.isDM && entries.length}<button class="clear" onclick={() => game.act({ type: 'clear-log' })}>{t.clear}</button>{/if}
  </div>
  <ol>
    {#each entries as e (e.id)}
      {@const n = nat(e)}
      <li class:crit={n === 'crit'} class:fumble={n === 'fumble'} class:secret={e.hidden} class:info={e.kind === 'info'} class:heal={e.kind === 'heal'}>
        <div class="who"><b>{e.who}</b> <span>{e.label}</span>{#if e.hidden} <em>({t.secret})</em>{/if}<time>{time(e.t)}</time></div>
        {#if e.kind === 'info'}
          <div class="text">{e.text}</div>
        {:else}
          <div class="res">
            <span class="total">{e.total}</span>
            <span class="bd">{#each strike(e.text) as p}{#if p.x}<s>{p.x}</s>{:else}{p.v}{/if}{/each}</span>
            {#if n === 'crit'}<span class="tag">{t.nat20}</span>{:else if n === 'fumble'}<span class="tag">{t.nat1}</span>{/if}
          </div>
          {#if e.dmgPending && !e.dmg && (e.by === game.me.id || game.isDM)}
            <button class="dmgbtn" class:crit={e.dmgPending.crit} onclick={() => game.act({ type: 'attack-damage', id: e.id })}>
              🎲 {t.rollDamage} <b>{e.dmgPending.notation}</b> {e.dmgPending.type}{#if e.dmgPending.crit} · {t.crit}! ×2{/if}
            </button>
          {:else if e.dmgPending && !e.dmg}
            <div class="waiting">{t.damagePending}</div>
          {/if}
          {#if e.dmg}
            <div class="res dmg">
              <span class="total">{e.dmg.total}</span>
              <span class="bd">{e.dmg.type} · {e.dmg.text}</span>
              {#if e.dmg.crit}<span class="tag">{t.crit}!</span>{/if}
            </div>
          {/if}
        {/if}
      </li>
    {/each}
  </ol>
</div>

<style>
  .log { display: flex; flex-direction: column; min-height: 0; }
  .head { display: flex; justify-content: space-between; align-items: center; }
  h3 { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 0 0 6px; }
  .clear { background: none; border: 0; color: var(--muted); cursor: pointer; font-size: 0.85rem; }
  ol { list-style: none; margin: 0; padding: 0 2px 0 0; display: grid; gap: 6px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(217, 180, 90, 0.5) transparent; }
  li { padding: 7px 10px; border-radius: 8px; background: rgba(0, 0, 0, 0.28); border-left: 3px solid rgba(217, 180, 90, 0.5); animation: in 0.3s ease; }
  @keyframes in { from { opacity: 0; transform: translateX(8px); } }
  li.crit { border-left-color: #5fbf6a; background: linear-gradient(90deg, rgba(95, 191, 106, 0.15), rgba(0, 0, 0, 0.28)); }
  li.fumble { border-left-color: #d9503c; background: linear-gradient(90deg, rgba(217, 80, 60, 0.15), rgba(0, 0, 0, 0.28)); }
  li.secret { border-left-style: dashed; opacity: 0.85; }
  li.info { border-left-color: var(--arcane); }
  li.heal .total { color: #a6e5ad; }
  .who { display: flex; flex-wrap: wrap; gap: 4px; align-items: baseline; font-size: 0.92rem; color: var(--muted); line-height: 1.2; }
  .who b { color: #f4e6c4; }
  .who span { text-transform: capitalize; }
  .who em { color: var(--arcane); font-size: 0.8rem; }
  time { margin-left: auto; font-size: 0.75rem; color: #6f6656; }
  .res { display: flex; align-items: center; gap: 8px; margin-top: 3px; flex-wrap: wrap; }
  .total { min-width: 34px; padding: 2px 8px; text-align: center; border-radius: 6px; font-family: var(--display); font-weight: 700; font-size: 1.15rem; color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); }
  .dmg .total { color: #fff; background: linear-gradient(180deg, #e0705a, #a83a2a); }
  .bd { font-size: 0.88rem; color: #b3a891; }
  .bd s { opacity: 0.5; }
  .tag { font-family: var(--display); font-size: 0.6rem; letter-spacing: 0.06em; padding: 2px 6px; border-radius: 4px; background: rgba(255, 255, 255, 0.08); color: #f4e6c4; }
  .dmgbtn { display: inline-flex; align-items: center; gap: 5px; margin-top: 6px; padding: 5px 10px; border-radius: 6px; cursor: pointer; font-size: 0.9rem; color: #f3c6b9; background: rgba(217, 80, 60, 0.16); border: 1px solid rgba(217, 80, 60, 0.6); transition: filter 0.15s; }
  .dmgbtn:hover { filter: brightness(1.25); }
  .dmgbtn b { color: #fff; font-family: var(--display); font-size: 0.8rem; }
  .dmgbtn.crit { border-color: #8fe39a; box-shadow: 0 0 10px rgba(95, 191, 106, 0.5); }
  .waiting { margin-top: 4px; font-size: 0.82rem; color: #8f846f; font-style: italic; }
  .text { margin-top: 3px; font-size: 0.9rem; color: #cfc3a8; }
</style>
