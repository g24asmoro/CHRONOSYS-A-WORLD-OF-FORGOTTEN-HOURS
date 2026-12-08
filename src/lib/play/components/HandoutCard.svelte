<script>
  // Scene card the DM shows to everyone. Docked on the right edge; it slides
  // out of the way to a small tab so it never blocks the map.
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';

  const t = $derived(i18n.t.play);
  const h = $derived(game.doc?.handout);
  let open = $state(true);
  let imgOk = $state(true);
  let lastId = null;

  // A new card from the DM slides open automatically.
  $effect(() => {
    const id = h?.id;
    if (id && id !== lastId) { lastId = id; open = true; imgOk = true; }
  });
</script>

{#if h}
  <aside class="drawer" class:open aria-label={h.title}>
    <button class="tab" onclick={() => (open = !open)} aria-expanded={open} title={open ? t.hideNotes : h.title}>
      <Icon name="scroll" size={16} />
      <span>{open ? '›' : '‹'}</span>
    </button>
    <div class="card">
      {#if h.image && imgOk}
        <div class="art"><img src={h.image} alt="" onerror={() => (imgOk = false)} /></div>
      {/if}
      <div class="body">
        <div class="head">
          {#if h.title}<h3>{h.title}</h3>{/if}
          <button class="x" onclick={() => (open = false)} aria-label={t.close}>›</button>
        </div>
        <p>{h.text}</p>
        {#if game.isDM}<span class="tag">{t.handoutShown}</span>{/if}
      </div>
    </div>
  </aside>
{/if}

<style>
  .drawer {
    position: fixed; z-index: 55; right: 0; top: 150px; width: min(400px, calc(100vw - 48px)); max-height: calc(100vh - 180px);
    display: flex; align-items: flex-start;
    transform: translateX(100%); transition: transform 0.35s cubic-bezier(.3, .9, .3, 1);
  }
  .drawer.open { transform: translateX(0); }
  .tab {
    position: absolute; right: 100%; top: 18px; display: flex; flex-direction: column; align-items: center; gap: 4px;
    padding: 10px 6px; border-radius: 10px 0 0 10px; cursor: pointer; color: #2a1a0c;
    background: linear-gradient(180deg, #f6dc92, #c99a45); border: 1px solid #f4d98b; border-right: 0;
    box-shadow: -6px 6px 16px rgba(0, 0, 0, 0.45); font-weight: 700;
  }
  .drawer:not(.open) .tab { animation: nudge 2.4s ease-in-out 3; }
  @keyframes nudge { 50% { transform: translateX(-5px); } }
  .card {
    width: 100%; max-height: calc(100vh - 180px); overflow: auto; border-radius: 12px 0 0 12px;
    border: 1px solid var(--gold); border-right: 0; background: #120e18;
    box-shadow: -14px 18px 50px rgba(0, 0, 0, 0.65), 0 0 30px rgba(217, 180, 90, 0.2);
  }
  .art { aspect-ratio: 16 / 9; overflow: hidden; border-bottom: 1px solid rgba(217, 180, 90, 0.5); }
  .art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .body { padding: 14px 16px 12px; color: #3b2a18; background: radial-gradient(ellipse at 30% 20%, #f3e6c6, #dcc28f); }
  .head { display: flex; align-items: flex-start; gap: 8px; }
  h3 { flex: 1; margin: 0 0 6px; font-size: 1.1rem; color: #2e1f10; }
  .x { flex: none; width: 28px; height: 28px; border-radius: 6px; cursor: pointer; font-size: 1.1rem; color: #f6ead0; background: #2a1f30; border: 1px solid #8a5a1e; }
  p { margin: 0; white-space: pre-line; font-size: 1.05rem; line-height: 1.5; font-style: italic; color: #3b2a18; }
  .tag { display: block; margin-top: 10px; font-family: var(--display); font-size: 0.58rem; letter-spacing: 0.12em; text-transform: uppercase; color: #8a5a1e; }
  @media (max-width: 860px) { .drawer { top: 130px; } }
</style>
