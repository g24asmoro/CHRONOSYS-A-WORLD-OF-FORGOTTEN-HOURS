<script>
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { parse } from '../dice.js';

  const t = $derived(i18n.t.play);
  const DICE = [4, 6, 8, 10, 12, 20, 100];
  let custom = $state('');
  let bad = $state(false);
  const who = $derived(game.isDM ? 'DM' : game.heroName(game.myChar));

  function rollDie(sides) {
    const n = sides === 20 && game.advMode ? `1d20${game.advMode}` : `1d${sides}`;
    game.act({ type: 'roll', label: `d${sides}`, notation: n, who });
  }
  function rollCustom(e) {
    e.preventDefault();
    try { parse(custom); } catch { bad = true; return; }
    game.act({ type: 'roll', label: custom, notation: custom, who });
    custom = '';
  }
</script>

<div class="tray">
  <div class="dice">
    {#each DICE as s}
      <button class="die d{s}" onclick={() => rollDie(s)} title="d{s}">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {#if s === 4}<polygon points="20,4 37,34 3,34" />
          {:else if s === 6}<rect x="6" y="6" width="28" height="28" rx="4" />
          {:else if s === 8}<polygon points="20,3 36,20 20,37 4,20" />
          {:else if s === 10}<polygon points="20,3 37,16 30,36 10,36 3,16" />
          {:else if s === 12}<polygon points="20,3 33,9 37,23 29,36 11,36 3,23 7,9" />
          {:else if s === 20}<polygon points="20,2 36,11 36,29 20,38 4,29 4,11" />
          {:else}<circle cx="20" cy="20" r="16" />{/if}
          <!-- centroid of each shape (the triangle's centre sits lower) -->
          <text x="20" y={s === 4 ? 25.5 : s === 10 ? 21.5 : 20.5} text-anchor="middle" dominant-baseline="central" class="num" class:small={s >= 10}>{s === 100 ? '%' : s}</text>
        </svg>
      </button>
    {/each}
  </div>

  <form class="custom" onsubmit={rollCustom}>
    <input bind:value={custom} placeholder={t.custom} class:bad oninput={() => (bad = false)} spellcheck="false" />
    <button type="submit">{t.roll}</button>
  </form>

  <div class="modes" role="radiogroup">
    <button role="radio" aria-checked={game.advMode === 'dis'} class:on={game.advMode === 'dis'} class="dis" onclick={() => (game.advMode = game.advMode === 'dis' ? null : 'dis')}>{t.dis}</button>
    <button role="radio" aria-checked={game.advMode === null} class:on={game.advMode === null} onclick={() => (game.advMode = null)}>{t.normal}</button>
    <button role="radio" aria-checked={game.advMode === 'adv'} class:on={game.advMode === 'adv'} class="adv" onclick={() => (game.advMode = game.advMode === 'adv' ? null : 'adv')}>{t.adv}</button>
  </div>
  {#if game.isDM}
    <label class="secret"><input type="checkbox" bind:checked={game.hiddenRolls} /> {t.hidden}</label>
  {/if}
</div>

<style>
  .tray { display: grid; gap: 8px; }
  .dice { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
  .die { position: relative; aspect-ratio: 1; padding: 0; cursor: pointer; background: none; border: 0; display: grid; place-items: center; transition: transform 0.15s; }
  .die svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .die svg :is(polygon, rect, circle) { fill: rgba(217, 180, 90, 0.1); stroke: var(--gold); stroke-width: 1.6; }
  .die svg .num { fill: #f6ead0; stroke: none; font-family: var(--display); font-weight: 700; font-size: 13px; }
  .die svg .num.small { font-size: 11px; }
  .die:hover { transform: translateY(-2px) rotate(-6deg); }
  .die:hover svg :is(polygon, rect, circle) { fill: rgba(217, 180, 90, 0.25); }
  .d20 svg :is(polygon, rect, circle) { fill: rgba(217, 180, 90, 0.22); stroke-width: 2; }
  .custom { display: flex; gap: 6px; }
  .custom input { flex: 1; min-width: 0; padding: 7px 10px; border-radius: 6px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.35); color: var(--text); font: inherit; font-size: 1rem; }
  .custom input.bad { border-color: #d9503c; }
  .custom button { padding: 7px 14px; border-radius: 6px; cursor: pointer; font-family: var(--display); font-size: 0.72rem; color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border: 1px solid #f4d98b; }
  .modes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
  .modes button { padding: 5px 4px; border-radius: 6px; cursor: pointer; font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.04em; color: var(--muted); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); }
  .modes button.on { color: #2a1a0c; background: #e9dfc8; border-color: #fff; }
  .modes .adv.on { background: #5fbf6a; border-color: #a6e5ad; }
  .modes .dis.on { background: #d9503c; border-color: #f3a594; color: #fff; }
  .secret { display: inline-flex; gap: 6px; align-items: center; font-size: 0.92rem; color: var(--muted); }
</style>
