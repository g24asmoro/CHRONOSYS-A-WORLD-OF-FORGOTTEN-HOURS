<script>
  import Icon from './Icon.svelte';
  import Portrait from './Portrait.svelte';
  import RaceModal from './RaceModal.svelte';
  import { reveal } from '../reveal.js';
  import races from '../data/races.json';
  import { raceLore } from '../data/raceLore.js';

  const all = races.map((r) => ({ ...r, ...raceLore[r.name] }));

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

  const filters = [
    ['all', 'All Peoples'],
    ['common', 'Common Peoples'],
    ['other', 'Other Peoples']
  ];
</script>

<section id="peoples">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">Peoples &amp; Races</span>
      <h2 class="section-title">Who Walks Elarion</h2>
      <p>Nineteen peoples for player characters and NPCs. Rules follow D&amp;D 5e (2014); tap any portrait for traits and subraces.</p>
    </div>

    <div class="controls">
      <div class="seg" role="radiogroup" aria-label="Filter peoples">
        {#each filters as [id, label]}
          <button role="radio" aria-checked={filter === id} class:active={filter === id} onclick={() => (filter = id)}>{label}</button>
        {/each}
      </div>
      <label class="search">
        <Icon name="search" size={18} />
        <input type="search" placeholder="Search race or trait…" bind:value={query} aria-label="Search races or traits" />
      </label>
    </div>

    {#if list.length}
      <div class="grid">
        {#each list as r (r.name)}
          <button class="race" onclick={() => (openIndex = all.indexOf(r))} aria-label="View {r.name} details">
            <div class="art"><Portrait look={r.look} title={r.name} /></div>
            <div class="info">
              <div class="top">
                <h3>{r.name}</h3>
                <span class="tag" class:other={r.group === 'other'}>{r.group === 'common' ? 'Common' : 'Other'}</span>
              </div>
              <p>{r.blurb}</p>
              <div class="stats">
                <span title="Ability Score Increase">{r.ability}</span>
                <span title="Speed">{r.speed}</span>
                <span title="Size">{r.size}</span>
              </div>
            </div>
          </button>
        {/each}
      </div>
    {:else}
      <p class="empty">No peoples match “{query}”. The Hollow Hours may have swallowed them.</p>
    {/if}

    <p class="note">
      Rules data sourced from <a href="https://2014.5e.tools/races.html" target="_blank" rel="noopener">5e.tools (2014)</a>. Portraits are original illustrations made for Chronosys.
    </p>
  </div>
</section>

<RaceModal races={all} bind:index={openIndex} />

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
  .art { padding: 14px 14px 0; transition: transform 0.4s; }
  .race:hover .art { transform: scale(1.03); }
  .info { padding: 14px 18px 18px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
  .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  h3 { margin: 0; font-size: 1.3rem; }
  .tag { font-family: var(--display); font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 3px 8px; border-radius: 6px; background: rgba(217, 180, 90, 0.15); color: var(--gold-2); }
  .tag.other { background: rgba(127, 211, 230, 0.12); color: var(--arcane); }
  .info p { margin: 0; color: var(--muted); font-size: 1.05rem; line-height: 1.4; flex: 1; }
  .stats { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .stats span { font-size: 0.9rem; padding: 2px 8px; border-radius: 6px; border: 1px solid var(--line); color: var(--parchment); }
  .empty { text-align: center; color: var(--muted); font-style: italic; padding: 40px 0; }
  .note { text-align: center; color: var(--muted); font-size: 1rem; margin-top: 32px; }
</style>
