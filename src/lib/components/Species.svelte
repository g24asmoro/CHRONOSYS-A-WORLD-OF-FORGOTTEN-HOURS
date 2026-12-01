<script>
  import Icon from './Icon.svelte';
  import SpeciesModal from './SpeciesModal.svelte';
  import { reveal } from '../reveal.js';
  import races from '../data/races.json';
  import { raceLore } from '../data/raceLore.js';
  import { localizeSpecies } from '../data/species.id.js';
  import { i18n } from '../i18n.svelte.js';

  const base = races.map((r) => ({ ...r, ...raceLore[r.name], img: `./species/${r.name.toLowerCase()}-sm.webp`, imgLg: `./species/${r.name.toLowerCase()}.webp` }));
  const all = $derived(base.map((r) => localizeSpecies(r, i18n.lang)));

  let filter = $state('all');
  let query = $state('');
  let openIndex = $state(-1);

  const list = $derived(
    all.filter(
      (r) =>
        (filter === 'all' || r.group === filter) &&
        (!query ||
          (r.name + ' ' + r.traits.map((t) => t.name).join(' ') + ' ' + r.subraces.map((s) => s.name).join(' '))
            .toLowerCase()
            .includes(query.toLowerCase()))
    )
  );

  const filters = $derived([
    ['all', i18n.t.filterAll],
    ['common', i18n.t.filterCommon],
    ['other', i18n.t.filterOther]
  ]);
</script>

<section id="species">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.speciesEyebrow}</span>
      <h2 class="section-title">{i18n.t.speciesTitle}</h2>
      <p>{i18n.t.speciesIntro}</p>
    </div>

    <div class="controls">
      <div class="seg" role="radiogroup" aria-label={i18n.t.filterLabel}>
        {#each filters as [id, label]}
          <button role="radio" aria-checked={filter === id} class:active={filter === id} onclick={() => (filter = id)}>{label}</button>
        {/each}
      </div>
      <label class="search">
        <Icon name="search" size={18} />
        <input type="search" placeholder={i18n.t.searchPlaceholder} bind:value={query} aria-label={i18n.t.searchLabel} />
      </label>
    </div>

    {#if list.length}
      <div class="grid">
        {#each list as r (r.name)}
          <button class="race" onclick={() => (openIndex = all.indexOf(r))} aria-label={i18n.t.viewDetails(r.name)}>
            <div class="art"><img src={r.img} alt="" width="540" height="720" loading="lazy" decoding="async" onerror={(e) => e.currentTarget.parentElement.classList.add('noart')} /></div>
            <div class="info">
              <div class="top">
                <h3>{r.name}</h3>
                <span class="tag" class:other={r.group === 'other'}>{r.group === 'common' ? i18n.t.common : i18n.t.other}</span>
              </div>
              <p>{r.blurb}</p>
              <div class="stats">
                <span title={i18n.t.asi}>{r.ability}</span>
                <span title={i18n.t.speed}>{r.speed}</span>
                <span title={i18n.t.size}>{r.size}</span>
              </div>
            </div>
          </button>
        {/each}
      </div>
    {:else}
      <p class="empty">{i18n.t.noMatch(query)}</p>
    {/if}

    <p class="note">
      {i18n.t.speciesNote}
    </p>
  </div>
</section>

<SpeciesModal races={all} bind:index={openIndex} />

<style>
  .controls { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; margin-bottom: 28px; }
  .seg { display: inline-flex; padding: 4px; border-radius: 999px; background: rgba(0, 0, 0, 0.35); border: 1px solid var(--line); flex-wrap: wrap; }
  .seg button {
    border: 0; background: none; cursor: pointer; padding: 8px 16px; border-radius: 999px;
    font-family: var(--display); font-size: 0.8rem; letter-spacing: 0.08em; color: var(--muted); transition: all 0.2s;
  }
  .seg button.active { background: var(--gold); color: #1a1208; }
  .search {
    display: flex; align-items: center; gap: 8px; padding: 0 14px; border-radius: 999px;
    border: 1px solid var(--line); background: rgba(0, 0, 0, 0.35); color: var(--muted); min-width: min(320px, 100%);
  }
  .search:focus-within { border-color: var(--arcane); }
  .search input { flex: 1; background: none; border: 0; outline: none; color: var(--text); font: inherit; font-size: 1.1rem; padding: 10px 0; min-width: 0; }

  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 18px; }
  .race {
    text-align: left; cursor: pointer; padding: 0; overflow: hidden;
    background: var(--panel); border: 1px solid var(--line); border-radius: var(--radius);
    display: flex; flex-direction: column; transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
    animation: pop 0.4s ease both;
  }
  @keyframes pop { from { opacity: 0; transform: scale(0.96); } }
  .race:hover { transform: translateY(-6px); border-color: var(--gold); box-shadow: 0 18px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(217, 180, 90, 0.15); }
  .art {
    position: relative; margin: 12px 12px 0; aspect-ratio: 3 / 4; overflow: hidden;
    border-radius: 10px; border: 1px solid rgba(217, 180, 90, 0.55);
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.45), 0 8px 20px rgba(0, 0, 0, 0.45);
    background: #1a1424;
  }
  .art::after {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(180deg, transparent 65%, rgba(12, 9, 18, 0.55));
    box-shadow: inset 0 0 0 1px rgba(255, 236, 190, 0.12);
  }
  .art:global(.noart) { background: radial-gradient(circle at 50% 42%, #3a2a48, #120c18 75%); }
  .art:global(.noart) img { display: none; }
  .art:global(.noart)::before {
    content: ''; position: absolute; inset: 22%; background: url('/logo-lg.webp') center / contain no-repeat;
    opacity: 0.55; filter: grayscale(0.3) drop-shadow(0 0 18px rgba(217, 180, 90, 0.35));
  }
  .art img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
  .race:hover .art img { transform: scale(1.05); }
  .info { padding: 14px 18px 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  h3 { margin: 0; font-size: 1.3rem; }
  .tag { font-family: var(--display); font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 3px 8px; border-radius: 6px; background: rgba(217, 180, 90, 0.15); color: var(--gold-2); }
  .tag.other { background: rgba(127, 211, 230, 0.12); color: var(--arcane); }
  .info p { margin: 0; color: var(--muted); font-size: 1.05rem; line-height: 1.4; flex: 1; }
  .stats { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .stats span {
    font-family: var(--display); font-weight: 700; font-size: 0.7rem; letter-spacing: 0.06em;
    font-variant-numeric: lining-nums tabular-nums;
    padding: 4px 9px; border-radius: 4px; line-height: 1.2;
    border: 1px solid rgba(217, 180, 90, 0.45); background: rgba(217, 180, 90, 0.08); color: var(--gold-2);
  }
  .empty { text-align: center; color: var(--muted); font-style: italic; padding: 40px 0; }
  .note { text-align: center; color: var(--muted); font-size: 1rem; margin-top: 32px; }

  @media (max-width: 640px) {
    .controls { justify-content: center; }
    .seg { width: 100%; justify-content: center; }
    .seg button { padding: 7px 10px; font-size: 0.7rem; }
    .search { width: 100%; }
    .grid { grid-template-columns: 1fr 1fr; gap: 12px; }
    .art { margin: 8px 8px 0; }
    .info { padding: 10px 10px 12px; gap: 4px; }
    .top { flex-direction: column; align-items: flex-start; gap: 4px; }
    h3 { font-size: 1.05rem; }
    .tag { font-size: 0.55rem; padding: 2px 6px; }
    .info p { font-size: 0.92rem; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .stats { gap: 4px; margin-top: 4px; }
    .stats span { font-size: 0.68rem; padding: 3px 6px; }
  }
</style>
