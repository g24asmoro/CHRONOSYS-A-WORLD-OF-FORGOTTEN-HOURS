<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { pregens, pregenById } from '../data/pregens.js';
  import { monsters, monsterById } from '../data/monsters.js';
  import { CONDITIONS } from '../rules.js';
  import ModulePanel from './ModulePanel.svelte';

  let { selected = $bindable(null), viewChar = $bindable(null) } = $props();

  const t = $derived(i18n.t.play);
  const map = $derived(game.doc.map);
  const tk = $derived(game.doc.tokens.find((x) => x.id === selected));
  const mon = $derived(tk?.kind === 'monster' ? monsterById[tk.ref] : null);
  let section = $state('module');
  let amount = $state('');

  $effect(() => {
    if (tk?.kind === 'pc') viewChar = tk.ref;
    else if (tk) section = 'token';
  });

  function spawn(m) {
    // Drop new monsters in a free spot near the middle of the map.
    const used = new Set(game.doc.tokens.map((x) => `${x.x},${x.y}`));
    let x = Math.floor(map.cols / 2), y = Math.floor(map.rows / 2);
    for (let r = 0; used.has(`${x},${y}`) && r < 200; r++) { x = Math.floor(map.cols / 2) + ((r % 7) - 3); y = Math.floor(map.rows / 2) + (Math.floor(r / 7) - 3); }
    game.act({ type: 'spawn', monsterId: m.id, x, y });
  }

  function hpApply(sign) {
    const n = parseInt(amount, 10);
    if (!n || !tk) return;
    game.act({ type: 'damage', tokenId: tk.id, amount: sign * Math.abs(n) });
    amount = '';
  }

  async function upload(e) {
    const input = e.currentTarget; // currentTarget is gone after the first await
    const file = input.files?.[0];
    if (!file) return;
    const img = new Image();
    img.src = URL.createObjectURL(file);
    await img.decode();
    const scale = Math.min(1, 2400 / Math.max(img.width, img.height));
    const cv = document.createElement('canvas');
    cv.width = Math.round(img.width * scale);
    cv.height = Math.round(img.height * scale);
    cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
    game.act({ type: 'bg', data: cv.toDataURL('image/webp', 0.82), aspect: img.width / img.height });
    URL.revokeObjectURL(img.src);
    input.value = '';
  }

  const players = $derived(Object.entries(game.doc.players));
</script>

<div class="dm">
  <nav class="seg">
    <button class:active={section === 'module'} onclick={() => (section = 'module')}><Icon name="book" size={14} /> {t.module}</button>
    <button class:active={section === 'token'} onclick={() => (section = 'token')}><Icon name="pin" size={14} /> Token</button>
    <button class:active={section === 'monsters'} onclick={() => (section = 'monsters')}><Icon name="swords" size={14} /> {t.monsters}</button>
    <button class:active={section === 'map'} onclick={() => (section = 'map')}><Icon name="compass" size={14} /> Map</button>
    <button class:active={section === 'players'} onclick={() => (section = 'players')}><Icon name="users" size={14} /> {t.players}</button>
  </nav>

  {#if section === 'module'}
    <ModulePanel />
  {:else if section === 'token'}
    {#if !tk}
      <p class="empty">{t.selectToken}</p>
    {:else if tk.kind === 'pc'}
      <p class="empty">{t.viewSheet}: <b>{tk.name}</b></p>
    {:else}
      <div class="mon">
        <div class="mhead">
          <span class="mono" style="background:{tk.color}">{tk.name.slice(0, 2).toUpperCase()}</span>
          <div>
            <input class="mname" value={tk.name} onchange={(e) => game.act({ type: 'token', id: tk.id, patch: { name: e.currentTarget.value.slice(0, 30) } })} />
            <span class="cr">CR {mon.cr} · AC {mon.ac} · {mon.speed} ft</span>
          </div>
        </div>
        <div class="hp">
          <div class="bar"><div style="width:{(tk.hp / tk.maxHp) * 100}%"></div><span>{tk.hp} / {tk.maxHp}</span></div>
          <div class="row">
            <input type="number" inputmode="numeric" placeholder="0" bind:value={amount} onkeydown={(e) => e.key === 'Enter' && hpApply(1)} />
            <button class="b red" onclick={() => hpApply(1)}>− {t.damage}</button>
            <button class="b green" onclick={() => hpApply(-1)}>+ {t.heal}</button>
          </div>
        </div>
        <div class="atks">
          {#each mon.attacks as a}
            {#if a.save}
              <button class="atk save" onclick={() => game.act({ type: 'roll', label: `${a.name} — recharge ${a.recharge}`, notation: '1d6', who: tk.name })} title={a.note}>
                <b>{a.name}</b><span>DC {a.saveDC} {a.save} · recharge {a.recharge}</span>
              </button>
            {:else}
              <button class="atk" onclick={() => game.attack(a.name, a.hit, a.damage, { who: tk.name, dtype: a.type })} title={a.note}>
                <b>{a.name}{#if a.note} <small>({a.note})</small>{/if}</b><span>+{a.hit} · {a.damage} {a.type}</span>
              </button>
            {/if}
          {/each}
        </div>
        {#if mon.notes}<p class="notes">{mon.notes}</p>{/if}
        <div class="conds">
          {#each CONDITIONS as cond}
            {@const on = tk.conditions.includes(cond)}
            <button class="cond" class:on onclick={() => game.act({ type: 'condition', tokenId: tk.id, cond, on: !on })}>{cond}</button>
          {/each}
        </div>
        <label class="chk"><input type="checkbox" checked={tk.hidden} onchange={(e) => game.act({ type: 'token', id: tk.id, patch: { hidden: e.currentTarget.checked } })} /> {t.hideToken}</label>
        <label class="chk"><input type="checkbox" checked={tk.hpHidden} onchange={(e) => game.act({ type: 'token', id: tk.id, patch: { hpHidden: e.currentTarget.checked } })} /> {t.hideHp}</label>
        <button class="b red full" onclick={() => { game.act({ type: 'remove-token', id: tk.id }); selected = null; }}><Icon name="close" size={14} /> {t.remove}</button>
      </div>
    {/if}
  {:else if section === 'monsters'}
    <div class="mlist">
      {#each monsters as m}
        <button class="mitem" onclick={() => spawn(m)} title={t.addMonster}>
          <span class="mono sm" style="background:{m.color}">{m.name.slice(0, 2).toUpperCase()}</span>
          <span class="mi"><b>{m.name}</b><small>CR {m.cr} · AC {m.ac} · HP {m.hp}</small></span>
          <Icon name="up" size={14} />
        </button>
      {/each}
    </div>
  {:else if section === 'map'}
    <div class="mapset">
      <span class="lbl">{t.background}</span>
      <div class="presets">
        {#each Object.entries(t.presets) as [id, label]}
          <button class="preset p-{id}" class:active={map.preset === id && !game.bg} onclick={() => { game.act({ type: 'map', preset: id }); if (game.bg) game.act({ type: 'bg', data: null }); }}>{label}</button>
        {/each}
      </div>
      <label class="b upload"><Icon name="up" size={14} /> {t.upload}<input type="file" accept="image/*" onchange={upload} hidden /></label>
      {#if game.bg}
        <button class="b" onclick={() => game.act({ type: 'bg', data: null })}>{t.removeBg}</button>
        <div class="align">
          <span class="lbl">{t.alignGrid}</span>
          <p class="hint">{t.alignHint}</p>
          <label class="arow">{t.squaresAcross}
            <span class="step">
              <button class="mini" onclick={() => game.act({ type: 'map', cols: map.cols - 1 })}>−</button>
              <input type="number" min="8" max="60" value={map.cols} onchange={(e) => game.act({ type: 'map', cols: +e.currentTarget.value })} />
              <button class="mini" onclick={() => game.act({ type: 'map', cols: map.cols + 1 })}>+</button>
            </span>
            <small>× {map.rows}</small>
          </label>
          <label class="arow">{t.shiftX}<input type="range" min="-1" max="1" step="0.02" value={map.bgX ?? 0} oninput={(e) => game.act({ type: 'map', bgX: +e.currentTarget.value })} /></label>
          <label class="arow">{t.shiftY}<input type="range" min="-1" max="1" step="0.02" value={map.bgY ?? 0} oninput={(e) => game.act({ type: 'map', bgY: +e.currentTarget.value })} /></label>
          <label class="arow">{t.zoomImg}<input type="range" min="0.8" max="1.2" step="0.005" value={map.bgScale ?? 1} oninput={(e) => game.act({ type: 'map', bgScale: +e.currentTarget.value })} /></label>
          <label class="chk"><input type="checkbox" checked={map.gridOn !== false} onchange={(e) => game.act({ type: 'map', gridOn: e.currentTarget.checked })} /> {t.showGrid}</label>
          <button class="b" onclick={() => game.act({ type: 'map', bgX: 0, bgY: 0, bgScale: 1 })}>{t.resetAlign}</button>
        </div>
      {/if}

      <span class="lbl">{t.gridSize}</span>
      <div class="row">
        <input type="number" min="8" max="60" value={map.cols} onchange={(e) => game.act({ type: 'map', cols: +e.currentTarget.value })} /> ×
        <input type="number" min="6" max="40" value={map.rows} onchange={(e) => game.act({ type: 'map', rows: +e.currentTarget.value })} />
      </div>

      <span class="lbl">{t.fog}</span>
      <label class="chk"><input type="checkbox" checked={map.fogOn} onchange={(e) => game.act({ type: 'fog-on', on: e.currentTarget.checked })} /> {t.fog}</label>
      <div class="row">
        <button class="b" onclick={() => game.act({ type: 'fog-all', hide: true })}>{t.fogAll}</button>
        <button class="b" onclick={() => game.act({ type: 'fog-all', hide: false })}>{t.fogNone}</button>
      </div>
    </div>
  {:else}
    <ul class="plist">
      {#each players as [id, p]}
        <li>
          <i class="pres" class:on={p.online}></i>
          <span class="pn"><b>{p.name}</b><small>{p.charId ? game.heroName(p.charId) : t.noHero}</small></span>
          {#if p.charId}<button class="mini" onclick={() => game.act({ type: 'release', clientId: id })}>{t.release}</button>{/if}
          <button class="mini dim" onclick={() => game.act({ type: 'kick', clientId: id })}>{t.kick}</button>
        </li>
      {:else}
        <li class="empty">—</li>
      {/each}
    </ul>
    <span class="lbl">{t.chooseHero}</span>
    <div class="dmheroes">
      {#each pregens as p}
        {@const inGame = !!game.doc.chars[p.id]}
        <button class="mini" class:in={inGame} onclick={() => (inGame ? (viewChar = p.id) : game.act({ type: 'claim', charId: p.id }))}>
          {inGame ? '' : '+ '}{p.name.split(' ')[0]}
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .dm { display: grid; gap: 10px; }
  .seg { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; }
  .seg button { display: inline-flex; align-items: center; justify-content: center; gap: 4px; padding: 6px 4px; border-radius: 6px; cursor: pointer; color: var(--muted); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.6rem; letter-spacing: 0.03em; }
  .seg button.active { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
  .empty { margin: 4px 0; color: var(--muted); font-style: italic; font-size: 0.95rem; }
  .empty b { color: var(--gold-2); font-style: normal; }
  .lbl { font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin-top: 4px; }
  .mono { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; flex: none; font-family: var(--display); font-weight: 700; color: #fff; border: 2px solid var(--gold); text-shadow: 0 1px 2px #000; }
  .mono.sm { width: 32px; height: 32px; font-size: 0.72rem; border-width: 1px; }
  .mon { display: grid; gap: 8px; }
  .mhead { display: flex; gap: 10px; align-items: center; }
  .mname { width: 100%; padding: 2px 6px; border-radius: 5px; border: 1px solid transparent; background: transparent; color: #f6ead0; font-family: var(--display); font-size: 1.05rem; }
  .mname:hover, .mname:focus { border-color: var(--line); outline: none; }
  .cr { font-size: 0.88rem; color: var(--muted); padding-left: 6px; }
  .bar { position: relative; height: 22px; border-radius: 5px; overflow: hidden; background: #0a070d; border: 1px solid rgba(217, 180, 90, 0.4); }
  .bar div { position: absolute; inset: 0 auto 0 0; background: linear-gradient(180deg, #e0705a, #a83a2a); transition: width 0.3s; }
  .bar span { position: absolute; inset: 0; display: grid; place-items: center; font-family: var(--display); font-size: 0.82rem; color: #fff; text-shadow: 0 1px 2px #000; }
  .row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; color: var(--muted); }
  .row input, .hp input { width: 64px; padding: 5px 8px; border-radius: 6px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.4); color: var(--text); font: inherit; }
  .hp .row { margin-top: 6px; }
  .b { display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 6px 10px; border-radius: 6px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.04em; }
  .b.red { color: #f3a594; border-color: rgba(217, 80, 60, 0.55); background: rgba(217, 80, 60, 0.12); }
  .b.green { color: #a6e5ad; border-color: rgba(95, 191, 106, 0.55); background: rgba(95, 191, 106, 0.12); }
  .b.full { width: 100%; }
  .upload { width: 100%; }
  .atks { display: grid; gap: 5px; }
  .atk { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 10px; border-radius: 7px; cursor: pointer; text-align: left; color: inherit; background: rgba(217, 80, 60, 0.1); border: 1px solid rgba(217, 80, 60, 0.4); }
  .atk:hover { background: rgba(217, 80, 60, 0.2); }
  .atk b { color: #f4e6c4; }
  .atk b small { color: var(--muted); font-weight: 400; }
  .atk.save { background: rgba(127, 150, 230, 0.1); border-color: rgba(127, 150, 230, 0.45); }
  .atk.save span { color: #c6cff3; }
  .atk span { font-size: 0.85rem; color: #f3c6b9; }
  .notes { margin: 0; font-size: 0.9rem; color: var(--muted); font-style: italic; }
  .conds { display: flex; flex-wrap: wrap; gap: 3px; }
  .cond { padding: 1px 7px; border-radius: 999px; cursor: pointer; text-transform: capitalize; font-size: 0.8rem; color: #8f846f; background: transparent; border: 1px dashed rgba(217, 180, 90, 0.25); }
  .cond.on { color: #2a1a0c; background: #e0a63c; border: 1px solid #f4d98b; }
  .chk { display: flex; gap: 6px; align-items: center; font-size: 0.92rem; color: #cfc3a8; }
  .mlist { display: grid; gap: 4px; max-height: 360px; overflow-y: auto; scrollbar-width: thin; }
  .mitem { display: flex; align-items: center; gap: 8px; padding: 5px 8px; border-radius: 7px; cursor: pointer; text-align: left; color: var(--gold); background: rgba(0, 0, 0, 0.25); border: 1px solid transparent; }
  .mitem:hover { border-color: var(--gold); }
  .mi { flex: 1; display: flex; flex-direction: column; line-height: 1.2; }
  .mi b { color: #f4e6c4; }
  .mi small { color: var(--muted); font-size: 0.82rem; }
  .mapset { display: grid; gap: 6px; }
  .align { display: grid; gap: 6px; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(127, 211, 230, 0.35); background: rgba(127, 211, 230, 0.06); }
  .hint { margin: 0; font-size: 0.86rem; color: var(--muted); font-style: italic; }
  .arow { display: grid; grid-template-columns: 92px 1fr auto; align-items: center; gap: 6px; font-size: 0.88rem; color: #cfc3a8; }
  .arow input[type='range'] { width: 100%; accent-color: #e8c66e; }
  .step { display: inline-flex; gap: 4px; align-items: center; }
  .step input { width: 52px; padding: 3px 4px; text-align: center; border-radius: 5px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.4); color: var(--text); font: inherit; }
  .arow small { color: var(--muted); }
  .presets { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
  .preset { height: 44px; border-radius: 7px; cursor: pointer; color: #fff; font-family: var(--display); font-size: 0.6rem; text-shadow: 0 1px 3px #000; border: 2px solid transparent; }
  .preset.active { border-color: var(--gold-2); box-shadow: 0 0 10px rgba(217, 180, 90, 0.5); }
  .p-stone { background: linear-gradient(135deg, #57525e, #3c3842); }
  .p-parchment { background: radial-gradient(ellipse at 30% 20%, #efe0bd, #b89a62); }
  .p-grass { background: linear-gradient(135deg, #4f7a3a, #3b5e2c); }
  .p-dark { background: radial-gradient(ellipse, #26222c, #121016); }
  .plist { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
  .plist li { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 7px; background: rgba(0, 0, 0, 0.25); }
  .pres { width: 9px; height: 9px; border-radius: 50%; background: #6f6656; flex: none; }
  .pres.on { background: #5fbf6a; box-shadow: 0 0 6px #5fbf6a; }
  .pn { flex: 1; display: flex; flex-direction: column; line-height: 1.2; min-width: 0; }
  .pn b { color: #f4e6c4; }
  .pn small { color: var(--muted); }
  .mini { padding: 3px 8px; border-radius: 5px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.6rem; }
  .mini.dim { color: #f3a594; }
  .dmheroes { display: flex; flex-wrap: wrap; gap: 4px; }
  .dmheroes .mini.in { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
</style>
