<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import HeroPicker from './HeroPicker.svelte';
  import CharacterSheet from './CharacterSheet.svelte';
  import BattleMap from './BattleMap.svelte';
  import DiceTray from './DiceTray.svelte';
  import RollLog from './RollLog.svelte';
  import Initiative from './Initiative.svelte';
  import DMPanel from './DMPanel.svelte';
  import RollToast from './RollToast.svelte';
  import HandoutCard from './HandoutCard.svelte';

  const t = $derived(i18n.t.play);
  let selected = $state(null);
  let viewChar = $state(null);
  let mtab = $state('map');
  let copied = $state(false);
  let mapRef = $state();

  // Show/hide the side panels (and the DM's blocks) to give the map more room. Remembered per browser.
  const PKEY = 'chronosys-panels';
  const loadPanels = () => { try { return { left: true, right: true, tools: true, sheet: true, ...JSON.parse(localStorage.getItem(PKEY) || '{}') }; } catch { return { left: true, right: true, tools: true, sheet: true }; } };
  let panels = $state(loadPanels());
  function toggle(k) {
    panels[k] = !panels[k];
    try { localStorage.setItem(PKEY, JSON.stringify(panels)); } catch {}
    if (k === 'left' || k === 'right') setTimeout(() => mapRef?.fit(), 60);
  }

  const sheetChar = $derived(game.isDM ? viewChar : game.myChar);
  const players = $derived(Object.values(game.doc?.players ?? {}));
  const needHero = $derived(!game.isDM && game.doc && !game.myChar);

  function copyLink() {
    const url = `${location.origin}${location.pathname}#${game.code}`;
    navigator.clipboard?.writeText(url);
    copied = true;
    setTimeout(() => (copied = false), 1600);
  }
  function leave() {
    game.leave();
    history.replaceState(null, '', location.pathname);
  }
</script>

<div class="table">
  <header class="bar">
    <div class="room">
      <span class="lbl">{t.roomCode}</span>
      <b class="code">{game.code}</b>
      <button class="mini" onclick={copyLink}><Icon name="external" size={14} /> {copied ? t.copied : t.copyLink}</button>
    </div>
    <span class="status s-{game.status}"><i></i>{t.status[game.status]}{#if game.isDM} · {t.dm}{/if}</span>
    <div class="presence">
      {#each players as p}
        <span class="pp" class:on={p.online} title={p.name}>{p.name.slice(0, 1).toUpperCase()}</span>
      {/each}
    </div>
    <div class="ptoggles">
      <button class="mini" class:off={!panels.left} onclick={() => toggle('left')} title={t.panelLeft}><Icon name="users" size={14} /> {panels.left ? t.hidePanel : t.showPanel} {t.panelLeft}</button>
      <button class="mini" class:off={!panels.right} onclick={() => toggle('right')} title={t.panelRight}><Icon name="dice" size={14} /> {panels.right ? t.hidePanel : t.showPanel} {t.panelRight}</button>
    </div>
    {#if !game.isDM && game.myChar}
      <button class="mini" onclick={() => game.act({ type: 'release' })}>{t.release}</button>
    {/if}
    <button class="mini dim" onclick={leave}><Icon name="close" size={14} /> {t.leave}</button>
  </header>

  {#if game.status === 'reconnecting' && !game.isDM && game.error === 'host-offline'}
    <p class="notice">{t.hostOffline}</p>
  {/if}

  {#if !game.doc}
    <p class="wait">{t.status.connecting}</p>
  {:else if needHero}
    <HeroPicker />
  {:else}
    <nav class="mtabs">
      <button class:active={mtab === 'map'} onclick={() => (mtab = 'map')}><Icon name="compass" size={16} /> {t.tabMap}</button>
      <button class:active={mtab === 'sheet'} onclick={() => (mtab = 'sheet')}><Icon name="users" size={16} /> {t.tabSheet}</button>
      <button class:active={mtab === 'log'} onclick={() => (mtab = 'log')}><Icon name="dice" size={16} /> {t.tabLog}</button>
    </nav>

    <div class="grid" class:noleft={!panels.left} class:noright={!panels.right}>
      <aside class="left" class:show={mtab === 'sheet'}>
        {#if game.isDM}
          <button class="fold" class:closed={!panels.tools} onclick={() => toggle('tools')} aria-expanded={panels.tools}>
            <Icon name="crown" size={14} /> {t.dmTools} <small>{panels.tools ? t.hidePanel : t.showPanel}</small>
          </button>
          {#if panels.tools}<div class="box"><DMPanel bind:selected bind:viewChar /></div>{/if}
        {/if}
        {#if sheetChar}
          {#if game.isDM}
            <button class="fold" class:closed={!panels.sheet} onclick={() => toggle('sheet')} aria-expanded={panels.sheet}>
              <Icon name="users" size={14} /> {t.sheetTitle} <small>{panels.sheet ? t.hidePanel : t.showPanel}</small>
            </button>
          {/if}
          {#if !game.isDM || panels.sheet}<CharacterSheet charId={sheetChar} editable={true} />{/if}
        {/if}
      </aside>

      <main class="center" class:show={mtab === 'map'}>
        {#if !panels.left}<button class="edge l" onclick={() => toggle('left')} title={t.panelLeft}>›</button>{/if}
        {#if !panels.right}<button class="edge r" onclick={() => toggle('right')} title={t.panelRight}>‹</button>{/if}
        <BattleMap bind:this={mapRef} bind:selected />
      </main>

      <aside class="right" class:show={mtab === 'log'}>
        <div class="box"><Initiative /></div>
        <div class="box"><DiceTray /></div>
        <div class="box logbox"><RollLog /></div>
      </aside>
    </div>
  {/if}
</div>

<RollToast />
<HandoutCard />

<style>
  .table { width: min(1680px, 100% - 24px); margin: 0 auto; padding: 10px 0 20px; }
  .bar {
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 8px 12px; margin-bottom: 10px; border-radius: 10px;
    background: linear-gradient(180deg, #1f1826, #120e18); border: 1px solid rgba(217, 180, 90, 0.4);
  }
  .room { display: flex; align-items: center; gap: 8px; }
  .lbl { font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
  .code { font-family: var(--display); font-size: 1.25rem; letter-spacing: 0.25em; color: #f6ead0; }
  .status { display: inline-flex; align-items: center; gap: 6px; font-size: 0.92rem; color: var(--muted); }
  .status i { width: 9px; height: 9px; border-radius: 50%; background: #6f6656; }
  .s-online i { background: #5fbf6a; box-shadow: 0 0 8px #5fbf6a; }
  .s-connecting i, .s-reconnecting i { background: #e0a63c; animation: blink 1s infinite; }
  @keyframes blink { 50% { opacity: 0.3; } }
  .presence { display: flex; gap: 4px; margin-left: auto; }
  .pp { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-family: var(--display); font-size: 0.72rem; color: #8f846f; background: rgba(0, 0, 0, 0.4); border: 1px solid #4a4250; }
  .pp.on { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
  .mini { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 6px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.04em; }
  .mini.dim { color: var(--muted); }
  .notice, .wait { text-align: center; color: #f1c9a8; padding: 8px; }
  .wait { color: var(--muted); padding: 60px; font-style: italic; }

  .mtabs { display: none; }
  .grid { display: grid; grid-template-columns: 370px minmax(0, 1fr) 300px; gap: 10px; height: calc(100vh - 170px); min-height: 560px; }
  .left, .right { display: flex; flex-direction: column; gap: 10px; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(217, 180, 90, 0.5) transparent; padding-right: 2px; }
  .center { position: relative; min-height: 0; }
  .ptoggles { display: flex; gap: 6px; }
  .mini.off { color: var(--muted); border-style: dashed; }
  .fold { display: flex; align-items: center; gap: 7px; width: 100%; padding: 7px 12px; border-radius: 9px; cursor: pointer; text-align: left; color: var(--gold-2); background: linear-gradient(180deg, #1f1826, #140f19); border: 1px solid rgba(217, 180, 90, 0.35); font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.1em; text-transform: uppercase; }
  .fold small { margin-left: auto; font-family: var(--body); font-size: 0.85rem; letter-spacing: 0; text-transform: none; color: var(--muted); }
  .fold.closed { border-style: dashed; color: var(--muted); }
  .edge { position: absolute; top: 50%; z-index: 4; translate: 0 -50%; width: 22px; height: 64px; padding: 0; cursor: pointer; color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border: 1px solid #f4d98b; font-size: 1.1rem; font-weight: 700; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5); }
  .edge.l { left: -6px; border-radius: 0 8px 8px 0; }
  .edge.r { right: -6px; border-radius: 8px 0 0 8px; }
  @media (min-width: 1201px) {
    .grid.noleft { grid-template-columns: minmax(0, 1fr) 300px; }
    .grid.noright { grid-template-columns: 370px minmax(0, 1fr); }
    .grid.noleft.noright { grid-template-columns: minmax(0, 1fr); }
    .grid.noleft .left, .grid.noright .right { display: none; }
  }
  .box { padding: 12px; border-radius: 12px; background: linear-gradient(180deg, #1c1622, #100c14); border: 1px solid rgba(217, 180, 90, 0.3); }
  .logbox { flex: 1; min-height: 200px; display: flex; flex-direction: column; }
  .logbox :global(.log) { flex: 1; min-height: 0; }
  .logbox :global(ol) { flex: 1; }

  @media (min-width: 861px) and (max-width: 1200px) {
    .grid.noleft { grid-template-columns: minmax(0, 1fr) !important; }
    .grid.noleft .left, .grid.noright .right { display: none !important; }
  }
  @media (max-width: 1200px) {
    .grid { grid-template-columns: 340px minmax(0, 1fr); }
    .right { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr 1fr; overflow: visible; }
    .grid { height: auto; }
    .center { height: 70vh; }
    .left { max-height: 70vh; }
  }
  @media (max-width: 860px) {
    .mtabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin-bottom: 8px; position: sticky; top: 70px; z-index: 5; }
    .mtabs button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 9px 4px; border-radius: 8px; cursor: pointer; color: var(--muted); background: #150f1a; border: 1px solid var(--line); font-family: var(--display); font-size: 0.7rem; }
    .mtabs button.active { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
    .grid { display: block; height: auto; }
    .left, .right, .center { display: none; }
    .left.show, .right.show { display: flex; max-height: none; overflow: visible; }
    .right.show { flex-direction: column; }
    .center.show { display: block; height: calc(100vh - 210px); min-height: 420px; }
    .presence { margin-left: 0; }
    .ptoggles, .edge { display: none; }
  }
</style>
