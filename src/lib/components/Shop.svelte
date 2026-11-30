<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { i18n } from '../i18n.svelte.js';
  import { weapons, gear, armor } from '../data/shop.js';

  const tabs = [
    { id: 'weapons', icon: 'sword' },
    { id: 'gear', icon: 'pack' },
    { id: 'armor', icon: 'shield' }
  ];

  let tab = $state('weapons');
  let query = $state('');

  const q = $derived(query.trim().toLowerCase());
  const hit = (row) => !q || row.join(' ').toLowerCase().includes(q);

  const weaponGroups = $derived(weapons.map((g) => ({ ...g, items: g.items.filter(hit) })).filter((g) => g.items.length));
  const armorGroups = $derived(armor.map((g) => ({ ...g, items: g.items.filter(hit) })).filter((g) => g.items.length));
  const gearItems = $derived(gear.filter(hit));

  const counts = $derived({
    weapons: weaponGroups.reduce((n, g) => n + g.items.length, 0),
    gear: gearItems.length,
    armor: armorGroups.reduce((n, g) => n + g.items.length, 0)
  });
  const empty = $derived(counts[tab] === 0);

  // "1,500 GP" -> { amount: '1,500', coin: 'gp' }
  const coin = (cost) => {
    const m = cost.match(/^([\d,]+)\s*(CP|SP|GP)$/);
    return m ? { amount: m[1], coin: m[2].toLowerCase() } : { amount: cost, coin: '' };
  };
</script>

{#snippet price(cost)}
  {@const c = coin(cost)}
  <span class="price {c.coin}">{c.amount}{#if c.coin}<span class="coin" title={c.coin.toUpperCase()}>{c.coin.toUpperCase()}</span>{/if}</span>
{/snippet}

<section id="shop" class="shop">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.shopEyebrow}</span>
      <h2 class="section-title">{i18n.t.shopTitle}</h2>
      <p>{i18n.t.shopIntro}</p>
    </div>

    <div class="tabs" role="tablist" aria-label={i18n.t.shopLabel}>
      {#each tabs as t}
        <button role="tab" aria-selected={tab === t.id} class:active={tab === t.id} onclick={() => (tab = t.id)}>
          <span class="tic"><Icon name={t.icon} size={22} /></span>
          <span class="tl">{i18n.t.shopTabs[t.id]}</span>
          <span class="count">{counts[t.id]}</span>
        </button>
      {/each}
    </div>

    <label class="search">
      <Icon name="search" size={18} />
      <input type="search" placeholder={i18n.t.shopSearch} bind:value={query} aria-label={i18n.t.shopSearch} />
    </label>

    <div class="board" role="tabpanel">
      {#if empty}
        <p class="empty">{i18n.t.shopNoMatch(query)}</p>
      {:else if tab === 'weapons'}
        {#key tab}
          <div class="pane">
            {#each weaponGroups as g}
              <div class="group">
                <h3 class="gh">{i18n.t.shopGroups[g.id]}</h3>
                <div class="table weapons">
                  <div class="row head" aria-hidden="true">
                    <span>{i18n.t.colName}</span><span>{i18n.t.colDamage}</span><span>{i18n.t.colProps}</span>
                    <span>{i18n.t.colMastery}</span><span class="r">{i18n.t.colWeight}</span><span class="r">{i18n.t.colCost}</span>
                  </div>
                  {#each g.items as [name, dmg, type, props, mastery, weight, cost]}
                    <div class="row">
                      <span class="name">{name}</span>
                      <span class="dmg"><b>{dmg}</b> <span class="type {type.toLowerCase()}">{type}</span></span>
                      <span class="props">{props}</span>
                      <span class="mastery"><span class="chip">{mastery}</span></span>
                      <span class="weight r">{weight}</span>
                      <span class="cost r">{@render price(cost)}</span>
                    </div>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        {/key}
      {:else if tab === 'gear'}
        <div class="pane gear">
          {#each gearItems as [name, weight, cost, magic]}
            <div class="item" class:magic>
              <span class="name">{name}</span>
              <span class="meta"><span class="weight">{weight}</span>{@render price(cost)}</span>
            </div>
          {/each}
        </div>
      {:else}
        <div class="pane">
          {#each armorGroups as g}
            <div class="group">
              <h3 class="gh">{i18n.t.shopGroups[g.id]}{#if i18n.t.shopDon[g.id]}<em>{i18n.t.shopDon[g.id]}</em>{/if}</h3>
              <div class="table armor">
                <div class="row head" aria-hidden="true">
                  <span>{i18n.t.colArmor}</span><span>{i18n.t.colAC}</span><span>{i18n.t.colStr}</span>
                  <span>{i18n.t.colStealth}</span><span class="r">{i18n.t.colWeight}</span><span class="r">{i18n.t.colCost}</span>
                </div>
                {#each g.items as [name, ac, str, stealth, weight, cost]}
                  <div class="row">
                    <span class="name">{name}</span>
                    <span class="ac"><Icon name="shield" size={16} /> {ac}</span>
                    <span class="str" class:dim={str === '—'}>{str}</span>
                    <span class="stealth" class:dis={stealth !== '—'} class:dim={stealth === '—'}>{stealth}</span>
                    <span class="weight r">{weight}</span>
                    <span class="cost r">{@render price(cost)}</span>
                  </div>
                {/each}
              </div>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .shop {
    background:
      radial-gradient(ellipse at 50% 0%, rgba(217, 180, 90, 0.08), transparent 60%),
      linear-gradient(180deg, transparent, rgba(20, 15, 26, 0.85) 18%, rgba(20, 15, 26, 0.85) 82%, transparent);
  }

  /* Category tabs */
  .tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-width: 860px; margin: 0 auto 18px; }
  .tabs button {
    position: relative; display: flex; align-items: center; justify-content: center; gap: 10px;
    padding: 14px 18px; cursor: pointer; border: 0;
    background: linear-gradient(180deg, #221a28, #120e18);
    clip-path: polygon(14px 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 14px 100%, 0 50%);
    font-family: var(--display); font-size: 0.95rem; letter-spacing: 0.05em; color: #d9cdb2;
    transition: color 0.2s, background 0.2s, transform 0.2s;
  }
  .tabs button::before {
    content: ''; position: absolute; inset: 0; pointer-events: none; clip-path: inherit;
    border-top: 1px solid rgba(217, 180, 90, 0.55); border-bottom: 1px solid rgba(217, 180, 90, 0.55);
  }
  .tabs button:hover { color: var(--gold-2); transform: translateY(-1px); }
  .tabs button.active { color: #2a1a0c; font-weight: 700; background: linear-gradient(180deg, #f6dc92, #c99a45); box-shadow: 0 0 20px rgba(217, 180, 90, 0.5); }
  .tic { display: grid; place-items: center; color: var(--gold); }
  .active .tic { color: #2a1a0c; }
  .count {
    font-size: 0.7rem; min-width: 26px; padding: 2px 7px; border-radius: 999px;
    background: rgba(217, 180, 90, 0.15); color: var(--gold-2); font-variant-numeric: lining-nums;
  }
  .active .count { background: rgba(42, 26, 12, 0.2); color: #2a1a0c; }

  .search {
    display: flex; align-items: center; gap: 8px; max-width: 460px; margin: 0 auto 24px; padding: 0 16px;
    border-radius: 999px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.35); color: var(--muted);
  }
  .search:focus-within { border-color: var(--gold); }
  .search input { flex: 1; min-width: 0; padding: 11px 0; border: 0; outline: none; background: none; color: var(--text); font: inherit; font-size: 1.1rem; }

  /* Ledger board */
  .board {
    position: relative; padding: clamp(14px, 2.4vw, 28px);
    border: 1px solid rgba(217, 180, 90, 0.5); border-radius: 6px;
    outline: 1px solid rgba(217, 180, 90, 0.18); outline-offset: 5px;
    background: radial-gradient(ellipse at 20% 0%, rgba(217, 180, 90, 0.07), transparent 55%), linear-gradient(180deg, #1c1622, #100c14);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55);
  }
  .pane { animation: in 0.35s ease; }
  @keyframes in { from { opacity: 0; transform: translateY(8px); } }
  .group + .group { margin-top: 28px; }
  .gh {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 14px;
    font-size: 0.95rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold);
    padding-bottom: 10px; margin: 0 0 4px; border-bottom: 1px solid rgba(217, 180, 90, 0.35);
  }
  .gh em { font-family: var(--body); font-size: 1rem; letter-spacing: 0; text-transform: none; color: var(--muted); }

  .row { display: grid; align-items: center; gap: 12px; padding: 10px 10px; border-radius: 6px; }
  .row:not(.head):nth-child(even) { background: rgba(255, 255, 255, 0.025); }
  .row:not(.head):hover { background: rgba(217, 180, 90, 0.08); }
  .row.head {
    padding-top: 8px; padding-bottom: 8px;
    font-family: var(--display); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: #9c8f75;
  }
  .weapons .row { grid-template-columns: 1.15fr 1.25fr 2.6fr 0.8fr 0.65fr 0.75fr; }
  .armor .row { grid-template-columns: 1.4fr 1.7fr 0.8fr 1fr 0.65fr 0.8fr; }
  .r { text-align: right; justify-self: end; }
  .name { color: #f4e6c4; font-weight: 600; font-size: 1.12rem; }
  .props { color: #cfc3a8; font-size: 1.02rem; line-height: 1.35; }
  .weight { color: var(--muted); font-size: 1rem; white-space: nowrap; }
  .dim { color: #6f6656; }

  .dmg b { font-weight: 700; font-size: 1.12rem; color: #f6dc92; }
  .type { font-size: 0.98rem; }
  .type.bludgeoning { color: #d6a77a; }
  .type.piercing { color: #9cc7d8; }
  .type.slashing { color: #e08a7a; }
  .chip {
    display: inline-block; padding: 2px 9px; border-radius: 4px;
    font-family: var(--display); font-size: 0.66rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--gold-2); border: 1px solid rgba(217, 180, 90, 0.45); background: rgba(217, 180, 90, 0.08);
  }
  .ac { display: flex; align-items: center; gap: 6px; color: #f4e6c4; }
  .ac :global(svg) { color: var(--gold); flex: none; }
  .stealth.dis { color: #e08a7a; font-style: italic; }

  /* Coins */
  .price { display: inline-flex; align-items: center; gap: 6px; font-family: var(--display); font-weight: 700; font-size: 0.95rem; color: #f4e6c4; white-space: nowrap; }
  .coin {
    display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
    font-size: 0.52rem; letter-spacing: 0.02em; color: #2a1a0c;
    box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 3px rgba(0, 0, 0, 0.5);
  }
  .gp .coin { background: radial-gradient(circle at 35% 30%, #fff0b8, #e2b45c 55%, #a07a30); }
  .sp .coin { background: radial-gradient(circle at 35% 30%, #ffffff, #c9cdd4 55%, #8a9099); }
  .cp .coin { background: radial-gradient(circle at 35% 30%, #ffd2a8, #c47a45 55%, #874a22); color: #fff3e6; }

  /* Gear grid */
  .gear { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 8px 14px; }
  .item {
    display: flex; flex-direction: column; gap: 4px; padding: 11px 14px; border-radius: 6px;
    background: rgba(255, 255, 255, 0.025); border: 1px solid rgba(217, 180, 90, 0.14);
    transition: border-color 0.2s, background 0.2s;
  }
  .item:hover { border-color: rgba(217, 180, 90, 0.5); background: rgba(217, 180, 90, 0.06); }
  .item .name { font-size: 1.08rem; }
  .item.magic .name { font-style: italic; color: #b9d9ff; }
  .item.magic { border-color: rgba(127, 170, 230, 0.35); }
  .meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; }

  .empty { text-align: center; color: var(--muted); font-style: italic; padding: 30px 0; margin: 0; }

  @media (max-width: 860px) {
    .row.head { display: none; }
    .row { gap: 4px 10px; padding: 12px 10px; }
    .weapons .row {
      grid-template-columns: 1fr auto;
      grid-template-areas: 'name cost' 'dmg mastery' 'props weight';
    }
    .weapons .name { grid-area: name; }
    .weapons .cost { grid-area: cost; }
    .weapons .dmg { grid-area: dmg; }
    .weapons .mastery { grid-area: mastery; justify-self: end; }
    .weapons .props { grid-area: props; font-size: 0.95rem; }
    .weapons .weight { grid-area: weight; align-self: end; }
    .armor .row {
      grid-template-columns: 1fr auto;
      grid-template-areas: 'name cost' 'ac weight' 'stealth str';
    }
    .armor .name { grid-area: name; }
    .armor .cost { grid-area: cost; }
    .armor .ac { grid-area: ac; }
    .armor .weight { grid-area: weight; }
    .armor .stealth { grid-area: stealth; font-size: 0.95rem; }
    .armor .str { grid-area: str; justify-self: end; font-size: 0.95rem; }
    .armor .str.dim, .armor .stealth.dim { visibility: hidden; }
  }
  @media (max-width: 640px) {
    .tabs { gap: 6px; }
    .tabs button { flex-direction: column; gap: 4px; padding: 10px 14px; font-size: 0.72rem; }
    .count { display: none; }
    .gear { grid-template-columns: 1fr 1fr; gap: 8px; }
    .item { padding: 9px 10px; }
    .item .name { font-size: 0.98rem; }
    .meta { flex-direction: column; align-items: flex-start; gap: 2px; }
    .weight { font-size: 0.9rem; }
  }
</style>
