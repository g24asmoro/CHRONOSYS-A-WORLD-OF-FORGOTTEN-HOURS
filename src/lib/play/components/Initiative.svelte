<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { pregenById } from '../data/pregens.js';

  const t = $derived(i18n.t.play);
  const ini = $derived(game.doc.initiative);
  const tokenOf = (id) => game.doc.tokens.find((x) => x.id === id);
</script>

<div class="ini">
  <div class="head">
    <h3>{t.initiative}{#if ini.list.length} · <span>{t.round(ini.round)}</span>{/if}</h3>
    {#if game.isDM}
      <div class="ctl">
        <button class="mini gold" onclick={() => game.act({ type: 'init-roll' })}><Icon name="dice" size={14} /> {t.rollInit}</button>
      </div>
    {/if}
  </div>
  {#if ini.list.length}
    <ol>
      {#each ini.list as e, i (e.id)}
        {@const tk = tokenOf(e.id)}
        {@const pc = tk?.kind === 'pc' ? pregenById[tk.ref] : null}
        <li class:now={i === ini.turn} class:pc>
          <span class="val">
            {#if game.isDM}
              <input type="number" value={e.value} onchange={(ev) => game.act({ type: 'init-set', id: e.id, value: ev.currentTarget.value })} />
            {:else}{e.value}{/if}
          </span>
          {#if pc}<img src={pc.portrait} alt="" />{:else}<i class="dot" style="background:{tk?.color ?? '#888'}"></i>{/if}
          <span class="nm">{tk?.name ?? e.name}</span>
        </li>
      {/each}
    </ol>
    {#if game.isDM}
      <div class="turn">
        <button class="mini" onclick={() => game.act({ type: 'init-next', back: true })}>‹ {t.prev}</button>
        <button class="mini gold" onclick={() => game.act({ type: 'init-next' })}>{t.next} ›</button>
        <button class="mini dim" onclick={() => game.act({ type: 'init-clear' })}>{t.clearInit}</button>
      </div>
    {/if}
  {:else}
    <p class="empty">{t.noInit}</p>
  {/if}
</div>

<style>
  .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  h3 { font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 0; }
  h3 span { color: var(--gold-2); }
  ol { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 4px; max-height: 220px; overflow-y: auto; scrollbar-width: thin; }
  li { display: grid; grid-template-columns: 44px 26px 1fr; align-items: center; gap: 8px; padding: 4px 8px; border-radius: 7px; background: rgba(0, 0, 0, 0.28); border: 1px solid transparent; }
  li.now { border-color: var(--gold); background: linear-gradient(90deg, rgba(217, 180, 90, 0.22), rgba(0, 0, 0, 0.28)); box-shadow: 0 0 12px rgba(217, 180, 90, 0.25); }
  .val { font-family: var(--display); font-weight: 700; color: #f6ead0; text-align: center; }
  .val input { width: 44px; padding: 2px 4px; text-align: center; border-radius: 5px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.4); color: inherit; font: inherit; }
  img, .dot { width: 26px; height: 26px; border-radius: 50%; object-fit: cover; object-position: 50% 15%; border: 1px solid var(--gold); }
  .dot { display: block; }
  .nm { color: #e9dfc8; font-size: 0.98rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .turn { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
  .mini { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 6px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.04em; }
  .mini.gold { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
  .mini.dim { color: var(--muted); margin-left: auto; }
  .empty { margin: 6px 0 0; color: var(--muted); font-style: italic; font-size: 0.95rem; }
</style>
