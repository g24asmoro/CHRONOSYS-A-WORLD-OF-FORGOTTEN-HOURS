<script>
  import Icon from './Icon.svelte';
  import { sourceNames } from '../data/raceLore.js';
  import { i18n } from '../i18n.svelte.js';
  import { ancestry, ancestryId } from '../data/ancestry.js';

  let { races, index = $bindable(-1) } = $props();

  let dialog;
  let sub = $state(0);
  let drake = $state(7); // Red by default
  const tr = (map, v) => (i18n.lang === 'id' ? ancestryId[map][v] ?? v : v);
  const dragon = $derived(ancestry[drake]);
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
      <button class="x" onclick={close} aria-label={i18n.t.close}><Icon name="close" /></button>

      <div class="left">
        {#key race.name}<div class="pic"><img onerror={(e) => e.currentTarget.parentElement.classList.add('noart')} src={race.imgLg} alt={race.name} width="960" height="1280" decoding="async" style="background: center / cover url({race.img})" /></div>{/key}
        <table>
          <tbody>
            <tr><th>{i18n.t.abilityScores}</th><td>{race.ability}</td></tr>
            <tr><th>{i18n.t.size}</th><td>{race.size}</td></tr>
            <tr><th>{i18n.t.speed}</th><td>{race.speed}</td></tr>
            <tr><th>{i18n.t.darkvision}</th><td>{race.darkvision ? `${race.darkvision} ${i18n.lang === 'id' ? 'kaki' : 'ft.'}` : '—'}</td></tr>
            <tr><th>{i18n.t.source}</th><td>{sourceNames[race.source] ?? race.source}</td></tr>
          </tbody>
        </table>
      </div>

      <div class="right">
        <span class="eyebrow">{race.group === 'common' ? i18n.t.commonSpecies : i18n.t.otherSpecies}</span>
        <h2 id="race-title">{race.name}</h2>
        <p class="blurb">{race.blurb}</p>

        <h3>{i18n.t.speciesTraits}</h3>
        {#if race.traits.length}
          <ul class="traits">
            {#each race.traits as t}
              <li><strong>{t.name}.</strong> {t.text}</li>
            {/each}
          </ul>
        {:else}
          <p class="muted">{race.subraces.length ? i18n.t.noBaseTraitsSub : i18n.t.noBaseTraits}</p>
        {/if}

        {#if race.name === 'Dragonborn'}
          <h3>{i18n.t.ancestryTitle}</h3>
          <p class="hint">{i18n.t.ancestryHint}</p>
          <div class="drakes" role="radiogroup" aria-label={i18n.t.ancestryTitle}>
            {#each ancestry as [name, color], i}
              <button
                role="radio" aria-checked={drake === i} class:active={drake === i}
                style="--dc:{color}" title={i18n.t.ancestryDragon(tr('dragons', name))}
                onclick={() => (drake = i)}
              ><span class="scale"></span>{tr('dragons', name)}</button>
            {/each}
          </div>
          {#key drake}
            <div class="drake-card" style="--dc:{dragon[1]}">
              <span class="scale big"></span>
              <div class="dc-body">
                <strong>{i18n.t.ancestryDragon(tr('dragons', dragon[0]))}</strong>
                <dl>
                  <div><dt>{i18n.t.ancestryDamage}</dt><dd>{tr('damage', dragon[2])}</dd></div>
                  <div><dt>{i18n.t.ancestryBreath}</dt><dd>{dragon[3] === 'line' ? i18n.t.ancestryLine : i18n.t.ancestryCone}</dd></div>
                  <div><dt>{i18n.t.ancestrySave}</dt><dd>{dragon[4]}</dd></div>
                  <div><dt>{i18n.t.ancestryResist}</dt><dd>{tr('damage', dragon[2])}</dd></div>
                </dl>
              </div>
            </div>
          {/key}
        {/if}

        {#if race.subraces.length}
          <h3>{race.name === 'Human' ? i18n.t.variant : i18n.t.subraces}</h3>
          <div class="subtabs" role="tablist">
            {#each race.subraces as s, i}
              <button role="tab" aria-selected={sub === i} class:active={sub === i} onclick={() => (sub = i)}>{s.name}</button>
            {/each}
          </div>
          {@const s = race.subraces[sub] ?? race.subraces[0]}
          <div class="subbox">
            <p class="asi"><span>{i18n.t.abilityScores}</span> {s.ability}</p>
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
  .pic { animation: fade 0.4s ease; overflow: hidden; border-radius: 12px; border: 1px solid rgba(217, 180, 90, 0.6); box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.45), 0 12px 30px rgba(0, 0, 0, 0.5); aspect-ratio: 3 / 4; background: #1a1424; }
  .pic:global(.noart) { position: relative; background: radial-gradient(circle at 50% 42%, #3a2a48, #120c18 75%); }
  .pic:global(.noart) img { visibility: hidden; }
  .pic:global(.noart)::before { content: ''; position: absolute; inset: 22%; background: url('/logo-lg.webp') center / contain no-repeat; opacity: 0.55; }
  .pic img { display: block; width: 100%; height: 100%; object-fit: cover; }
  @keyframes fade { from { opacity: 0; } }
  table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 1.05rem; }
  th { text-align: left; font-family: var(--display); font-weight: 500; font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); padding: 8px 8px 8px 0; vertical-align: top; }
  td { padding: 6px 0; border-bottom: 1px solid var(--line); }
  tr:last-child td { border-bottom: 0; }
  th { border-bottom: 1px solid var(--line); }
  tr:last-child th { border-bottom: 0; }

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
  .hint { margin: -4px 0 12px; color: var(--muted); font-style: italic; font-size: 1.05rem; }
  .drakes { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-bottom: 12px; }
  .drakes button {
    display: flex; align-items: center; gap: 7px; cursor: pointer; padding: 7px 9px; border-radius: 8px;
    border: 1px solid var(--line); background: rgba(0, 0, 0, 0.25);
    font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.04em; color: #d9cdb2;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
  }
  .drakes button:hover { border-color: var(--dc); color: var(--parchment); }
  .drakes button.active { border-color: var(--dc); background: color-mix(in srgb, var(--dc) 18%, transparent); color: var(--parchment); box-shadow: 0 0 12px color-mix(in srgb, var(--dc) 40%, transparent); }
  .scale {
    flex: none; width: 14px; height: 14px; transform: rotate(45deg); border-radius: 2px 50% 2px 50%;
    background: radial-gradient(circle at 30% 30%, #fff9, var(--dc) 45%, color-mix(in srgb, var(--dc) 55%, #000));
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.5);
  }
  .scale.big { width: 46px; height: 46px; margin: 6px; box-shadow: 0 0 0 2px rgba(217, 180, 90, 0.5), 0 0 18px color-mix(in srgb, var(--dc) 55%, transparent); }
  .drake-card {
    display: flex; align-items: center; gap: 18px; padding: 14px 18px; border-radius: 12px;
    border: 1px solid color-mix(in srgb, var(--dc) 55%, var(--line));
    background: linear-gradient(135deg, color-mix(in srgb, var(--dc) 14%, transparent), rgba(0, 0, 0, 0.2));
    animation: fade 0.35s ease;
  }
  .dc-body { flex: 1; min-width: 0; }
  .dc-body strong { display: block; font-family: var(--display); color: var(--parchment); font-size: 1.05rem; margin-bottom: 6px; }
  .dc-body dl { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin: 0; }
  .dc-body dl div { display: flex; flex-direction: column; }
  .dc-body dt { font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); }
  .dc-body dd { margin: 0; color: #e9dfc8; }
  .nav { display: flex; justify-content: space-between; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
  .nav .btn { font-size: 0.72rem; padding: 10px 16px; }

  @media (max-width: 760px) {
    .sheet { grid-template-columns: 1fr; padding: 22px 18px; gap: 8px; }
    .pic { max-width: 220px; margin: 0 auto; }
    .drakes { grid-template-columns: repeat(2, 1fr); }
    .drake-card { gap: 10px; padding: 12px; }
    .scale.big { width: 34px; height: 34px; }
  }
</style>
