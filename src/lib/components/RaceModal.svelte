<script>
  import Icon from './Icon.svelte';
  import Portrait from './Portrait.svelte';
  import { sourceNames, raceUrl } from '../data/raceLore.js';

  let { races, index = $bindable(-1) } = $props();

  let dialog;
  let sub = $state(0);
  const race = $derived(index >= 0 ? races[index] : null);

  $effect(() => {
    if (!dialog) return;
    if (race && !dialog.open) dialog.showModal();
    if (!race && dialog.open) dialog.close();
  });

  $effect(() => {
    index;
    sub = 0;
  });

  const close = () => (index = -1);
  const step = (d) => (index = (index + d + races.length) % races.length);
  const onKey = (e) => {
    if (!race) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
</script>

<svelte:window onkeydown={onKey} />

<dialog bind:this={dialog} onclose={close} onclick={(e) => e.target === dialog && close()} aria-labelledby="race-title">
  {#if race}
    <div class="sheet">
      <button class="x" onclick={close} aria-label="Close"><Icon name="close" /></button>

      <div class="left">
        {#key race.name}<div class="pic"><Portrait look={race.look} title={race.name} /></div>{/key}
        <table>
          <tbody>
            <tr><th>Ability Scores</th><td>{race.ability}</td></tr>
            <tr><th>Size</th><td>{race.size}</td></tr>
            <tr><th>Speed</th><td>{race.speed}</td></tr>
            <tr><th>Darkvision</th><td>{race.darkvision ? `${race.darkvision} ft.` : '—'}</td></tr>
            <tr><th>Source</th><td>{sourceNames[race.source] ?? race.source}</td></tr>
          </tbody>
        </table>
        <a class="btn btn-ghost full" href={raceUrl(race.name, race.source)} target="_blank" rel="noopener">
          Full rules on 5e.tools <Icon name="external" size={16} />
        </a>
      </div>

      <div class="right">
        <span class="eyebrow">{race.group === 'common' ? 'Common People' : 'Other People'}</span>
        <h2 id="race-title">{race.name}</h2>
        <p class="blurb">{race.blurb}</p>

        <h3>Racial Traits</h3>
        {#if race.traits.length}
          <ul class="traits">
            {#each race.traits as t}
              <li><strong>{t.name}.</strong> {t.text}</li>
            {/each}
          </ul>
        {:else}
          <p class="muted">No special base traits beyond ability scores — {race.subraces.length ? 'defining features come from the subrace or variant below.' : 'versatility is their gift.'}</p>
        {/if}

        {#if race.subraces.length}
          <h3>{race.name === 'Human' ? 'Variant' : 'Subraces'}</h3>
          <div class="subtabs" role="tablist">
            {#each race.subraces as s, i}
              <button role="tab" aria-selected={sub === i} class:active={sub === i} onclick={() => (sub = i)}>{s.name}</button>
            {/each}
          </div>
          {@const s = race.subraces[sub] ?? race.subraces[0]}
          <div class="subbox">
            <p class="asi"><span>Ability Scores</span> {s.ability}</p>
            <ul class="traits">
              {#each s.traits as t}
                <li><strong>{t.name}.</strong> {t.text}</li>
              {/each}
            </ul>
          </div>
        {/if}

        <div class="nav">
          <button class="btn btn-ghost" onclick={() => step(-1)}>← {races[(index - 1 + races.length) % races.length].name}</button>
          <button class="btn btn-ghost" onclick={() => step(1)}>{races[(index + 1) % races.length].name} →</button>
        </div>
      </div>
    </div>
  {/if}
</dialog>

<style>
  dialog {
    padding: 0; border: 1px solid var(--gold); border-radius: 20px; background: var(--panel-solid); color: var(--text);
    width: min(980px, calc(100% - 24px)); max-height: calc(100dvh - 32px);
    box-shadow: 0 30px 120px rgba(0, 0, 0, 0.8), 0 0 60px rgba(217, 180, 90, 0.15);
  }
  dialog[open] { animation: open 0.35s ease; }
  dialog::backdrop { background: rgba(5, 4, 10, 0.78); backdrop-filter: blur(4px); }
  @keyframes open { from { opacity: 0; transform: translateY(20px) scale(0.98); } }

  .sheet { display: grid; grid-template-columns: 300px 1fr; gap: 32px; padding: 32px; position: relative; }
  .x { position: absolute; top: 14px; right: 14px; background: rgba(0, 0, 0, 0.4); border: 1px solid var(--line); border-radius: 50%; width: 40px; height: 40px; display: grid; place-items: center; cursor: pointer; color: var(--gold); z-index: 2; }
  .x:hover { border-color: var(--gold); }
  .pic { animation: fade 0.4s ease; }
  @keyframes fade { from { opacity: 0; } }
  table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 1.05rem; }
  th { text-align: left; font-family: var(--display); font-weight: 500; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); padding: 8px 8px 8px 0; vertical-align: top; }
  td { padding: 6px 0; border-bottom: 1px solid var(--line); }
  tr:last-child td { border-bottom: 0; }
  th { border-bottom: 1px solid var(--line); }
  tr:last-child th { border-bottom: 0; }
  .full { width: 100%; justify-content: center; font-size: 0.75rem; }

  h2 { font-size: clamp(2rem, 4vw, 2.8rem); margin: 6px 0 8px; }
  .blurb { font-size: 1.25rem; font-style: italic; color: var(--parchment); }
  h3 { font-size: 0.9rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin: 22px 0 10px; }
  .traits { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
  .traits li { padding-left: 18px; position: relative; line-height: 1.45; color: #d8ceb8; }
  .traits li::before { content: '◆'; position: absolute; left: 0; top: 1px; color: var(--gold); font-size: 0.7rem; }
  .traits strong { color: var(--parchment); }
  .muted { color: var(--muted); font-style: italic; }
  .subtabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .subtabs button { cursor: pointer; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: none; font-family: var(--display); font-size: 0.78rem; color: var(--muted); }
  .subtabs button.active { background: var(--arcane); color: #0b1a20; border-color: var(--arcane); }
  .subbox { padding: 16px 18px; border-radius: 12px; background: rgba(127, 211, 230, 0.05); border: 1px solid rgba(127, 211, 230, 0.25); }
  .asi { margin: 0 0 10px; }
  .asi span { font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--arcane); margin-right: 8px; }
  .nav { display: flex; justify-content: space-between; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
  .nav .btn { font-size: 0.72rem; padding: 10px 16px; }

  @media (max-width: 760px) {
    .sheet { grid-template-columns: 1fr; padding: 22px 18px; gap: 8px; }
    .pic { max-width: 220px; margin: 0 auto; }
  }
</style>
