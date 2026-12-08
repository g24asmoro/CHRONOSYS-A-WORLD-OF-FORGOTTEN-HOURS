<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { pregens } from '../data/pregens.js';
  import { classes } from '../data/classes.js';

  const t = $derived(i18n.t.play);
  const takenBy = $derived.by(() => {
    const m = {};
    for (const [id, p] of Object.entries(game.doc?.players ?? {})) if (p.charId) m[p.charId] = { id, name: p.name };
    return m;
  });
</script>

<section class="picker">
  <div class="head">
    <h2>{t.chooseHero}</h2>
    <p>{t.chooseHeroText}</p>
  </div>
  <div class="grid">
    {#each pregens as c (c.id)}
      {@const cl = classes[c.class]}
      {@const owner = takenBy[c.id]}
      {@const mine = owner?.id === game.me.id}
      <button
        class="hero"
        class:taken={owner && !mine}
        class:mine
        style="--c:{cl.color}"
        disabled={owner && !mine}
        onclick={() => game.act({ type: 'claim', charId: c.id })}
      >
        <span class="art"><img src={c.portrait} alt="" loading="lazy" /></span>
        <span class="cls"><Icon name={cl.icon} size={14} /> {cl.name}</span>
        <strong>{game.doc?.chars?.[c.id]?.name || c.name}</strong>
        <span class="sub">{c.species} · {c.subclass}</span>
        <span class="stats"><b>HP {c.hp}</b><b>AC {c.ac}</b><b>Lv {c.level}</b></span>
        {#if owner && !mine}<span class="badge">{t.taken(owner.name)}</span>{/if}
        {#if mine}<span class="badge gold">{t.yours}</span>{/if}
      </button>
    {/each}
  </div>
</section>

<style>
  .picker { padding: 10px 0 30px; }
  .head { text-align: center; margin-bottom: 20px; }
  .head h2 { font-size: clamp(1.6rem, 3vw, 2.2rem); margin: 0 0 4px; }
  .head p { color: var(--muted); margin: 0; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; }
  .hero {
    position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 10px 10px 12px;
    text-align: left; cursor: pointer; border-radius: 12px; color: inherit;
    border: 1px solid rgba(217, 180, 90, 0.3); background: linear-gradient(180deg, #1f1826, #120e18);
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  }
  .hero:hover:not(:disabled) { transform: translateY(-4px); border-color: var(--c); box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 18px color-mix(in srgb, var(--c) 35%, transparent); }
  .hero.mine { border-color: var(--gold-2); box-shadow: 0 0 0 2px var(--gold), 0 0 24px rgba(217, 180, 90, 0.4); }
  .hero.taken { opacity: 0.45; cursor: not-allowed; filter: grayscale(0.6); }
  .art { width: 100%; aspect-ratio: 3 / 4; overflow: hidden; border-radius: 8px; border: 1px solid color-mix(in srgb, var(--c) 60%, transparent); margin-bottom: 4px; }
  .art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cls { display: inline-flex; align-items: center; gap: 5px; font-family: var(--display); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c); }
  strong { font-family: var(--display); font-size: 1.02rem; color: #f4e6c4; line-height: 1.2; }
  .sub { color: var(--muted); font-size: 0.92rem; line-height: 1.2; }
  .stats { display: flex; gap: 6px; margin-top: 4px; }
  .stats b { font-family: var(--display); font-size: 0.66rem; padding: 2px 7px; border-radius: 4px; border: 1px solid rgba(217, 180, 90, 0.35); color: var(--gold-2); }
  .badge { position: absolute; top: 16px; left: 16px; padding: 3px 9px; border-radius: 4px; font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.06em; background: rgba(0, 0, 0, 0.75); color: #e9dfc8; border: 1px solid var(--line); }
  .badge.gold { background: linear-gradient(180deg, #f6dc92, #c99a45); color: #2a1a0c; border-color: #f4d98b; }
  @media (max-width: 640px) { .grid { grid-template-columns: 1fr 1fr; gap: 10px; } }
</style>
