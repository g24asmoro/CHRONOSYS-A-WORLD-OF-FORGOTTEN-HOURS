<script>
  // DM tool: run an adventure module scene by scene.
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { modules, moduleById } from '../modules/voices.js';
  import { maps } from '../modules/maps.js';
  import { idb } from '../idb.js';

  const t = $derived(i18n.t.play);
  const mod = $derived(moduleById[game.doc.module?.id] ?? null);
  const sceneId = $derived(game.doc.module?.scene);
  let view = $state('scenes');
  let openSession = $state(null);
  // DM notes stay collapsed unless the DM opens them (safe when sharing the screen).
  const readPref = () => { try { return localStorage.getItem('chronosys-dm-notes') === '1'; } catch { return false; } };
  let showNotes = $state(readPref());
  function toggleNotes() {
    showNotes = !showNotes;
    try { localStorage.setItem('chronosys-dm-notes', showNotes ? '1' : '0'); } catch {}
  }

  const allScenes = $derived(mod ? mod.sessions.flatMap((s) => s.scenes.map((sc) => ({ ...sc, session: s }))) : []);
  const scene = $derived(allScenes.find((s) => s.id === sceneId) ?? null);
  const idx = $derived(allScenes.findIndex((s) => s.id === sceneId));
  const img = (name) => (name ? `./modules/${mod.id}/${name}.webp` : null);

  $effect(() => { if (scene) openSession = scene.session.id; });

  // The DM's own map images per scene map — kept only in this browser (IndexedDB).
  const keyFor = (mapId) => `custom-map:${mod.id}:${mapId}`;
  let customs = $state({});
  let busy = $state(false);
  $effect(() => {
    if (!mod) return;
    const ids = [...new Set(mod.sessions.flatMap((s) => s.scenes.map((sc) => sc.map)).filter(Boolean))];
    Promise.all(ids.map(async (id) => [id, !!(await idb.get(keyFor(id)))])).then((r) => (customs = Object.fromEntries(r)));
  });
  const isLoaded = (mapId) => game.doc.map.sceneMap === mapId && (game.doc.map.layout === mapId || game.doc.map.customKey === keyFor(mapId));

  async function loadMap(mapId) {
    const custom = await idb.get(keyFor(mapId));
    game.act({ type: 'load-map', mapId, custom: custom ?? null, key: keyFor(mapId) });
  }
  async function uploadOwn(e, mapId) {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    busy = true;
    try {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      await img.decode();
      const scale = Math.min(1, 2400 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * scale);
      cv.height = Math.round(img.height * scale);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      const aspect = img.width / img.height;
      const cols = maps[mapId].cols;
      await idb.set(keyFor(mapId), {
        data: cv.toDataURL('image/webp', 0.85), aspect, cols, rows: Math.max(6, Math.min(40, Math.round(cols / aspect))),
        bgX: 0, bgY: 0, bgScale: 1, gridOn: true, name: file.name
      });
      customs = { ...customs, [mapId]: true };
      await loadMap(mapId);
    } finally {
      busy = false;
      input.value = '';
    }
  }
  async function removeOwn(mapId) {
    await idb.del(keyFor(mapId));
    customs = { ...customs, [mapId]: false };
    if (isLoaded(mapId) || game.doc.map.customKey === keyFor(mapId)) game.act({ type: 'load-map', mapId });
  }

  const pick = (id) => game.act({ type: 'module-scene', id: mod?.id ?? id, scene: null });
  const go = (sc) => game.act({ type: 'module-scene', id: mod.id, scene: sc.id });
  const show = (title, text, image) => game.act({ type: 'handout', title, text, image });
  const shownNow = (title) => game.doc.handout?.title === title;
</script>

<div class="mod">
  {#if !mod}
    <h4>{t.pickModule}</h4>
    {#each modules as m}
      <button class="mpick" onclick={() => game.act({ type: 'module-scene', id: m.id, scene: null })}>
        <span class="cover" style="background-image:url('./modules/{m.id}/{m.cover}.webp'), url('./hero.webp')"></span>
        <span class="mi"><b>{m.title}</b><small>{m.meta}</small></span>
      </button>
    {/each}
  {:else}
    <div class="mhead">
      <div><b>{mod.title}</b><small>{mod.meta}</small></div>
      <button class="mini dim" title="✕" onclick={() => game.act({ type: 'module-scene', id: null, scene: null })}><Icon name="close" size={12} /></button>
    </div>
    <nav class="seg3">
      <button class:active={view === 'scenes'} onclick={() => (view = 'scenes')}>{t.scenes}</button>
      <button class:active={view === 'npcs'} onclick={() => (view = 'npcs')}>{t.npcs}</button>
      <button class:active={view === 'checks'} onclick={() => (view = 'checks')}>{t.checks}</button>
    </nav>

    {#if view === 'scenes'}
      {#if scene}
        <article class="scene">
          <div class="nav">
            <button class="mini" disabled={idx <= 0} onclick={() => go(allScenes[idx - 1])}>‹</button>
            <span class="where">{scene.session.title.split('—')[0].trim()} · {idx + 1}/{allScenes.length}</span>
            <button class="mini" disabled={idx >= allScenes.length - 1} onclick={() => go(allScenes[idx + 1])}>›</button>
            <button class="mini dim" onclick={() => game.act({ type: 'module-scene', id: mod.id, scene: null })}>☰</button>
          </div>
          <h3>{scene.title}</h3>
          <p class="time">{scene.time}</p>

          <div class="actions">
            {#if scene.map}
              <button class="act" class:on={isLoaded(scene.map)} onclick={() => loadMap(scene.map)}>
                <Icon name="compass" size={14} /> {isLoaded(scene.map) ? t.mapLoaded : t.loadMap(maps[scene.map].name.split('—')[0].trim())}
              </button>
            {/if}
            {#each scene.encounter?.options ?? [] as opt}
              <button class="act red" onclick={() => game.act({ type: 'spawn-group', monsters: opt.monsters })}><Icon name="swords" size={14} /> {opt.label}</button>
            {/each}
          </div>

          {#if scene.map}
            <div class="own" class:has={customs[scene.map]}>
              {#if customs[scene.map]}
                <span class="ownbadge"><Icon name="pin" size={13} /> {t.ownMapActive}</span>
                <label class="act small">{t.replaceMap}<input type="file" accept="image/*" hidden disabled={busy} onchange={(e) => uploadOwn(e, scene.map)} /></label>
                <button class="act small" onclick={() => removeOwn(scene.map)}>{t.useBuiltIn}</button>
              {:else}
                <label class="act small"><Icon name="up" size={13} /> {busy ? '…' : t.ownMap}<input type="file" accept="image/*" hidden disabled={busy} onchange={(e) => uploadOwn(e, scene.map)} /></label>
              {/if}
              <p class="ownhint">{t.ownMapHint}</p>
            </div>
          {/if}

          {#if scene.read}
            <div class="read">
              <span class="tag">{t.readAloud}</span>
              <p>{scene.read}</p>
              <button class="act gold" onclick={() => (shownNow(scene.title) ? show('', '') : show(scene.title, scene.read, img(scene.image)))}>
                <Icon name="eye" size={14} /> {shownNow(scene.title) ? t.hideHandout : t.showPlayers}
              </button>
            </div>
          {/if}

          {#if scene.handout}
            <div class="read note">
              <span class="tag">{scene.handout.title}</span>
              <p class="pre">{scene.handout.text}</p>
              <button class="act gold" onclick={() => (shownNow(scene.handout.title) ? show('', '') : show(scene.handout.title, scene.handout.text, null))}>
                <Icon name="scroll" size={14} /> {shownNow(scene.handout.title) ? t.hideHandout : t.showPlayers}
              </button>
            </div>
          {/if}

          {#if scene.checks?.length}
            <ul class="checks">
              {#each scene.checks as c}<li><span class="dc">{c.dc ? `DC ${c.dc}` : t.noDC}</span><b>{c.skill}</b><span>{c.result}</span></li>{/each}
            </ul>
          {/if}

          {#if scene.locations}
            <h5>{t.locations}</h5>
            {#each scene.locations as loc}
              <div class="loc">
                <b>{loc.name}</b>
                <p>{loc.text}</p>
                <ul class="checks">
                  {#each loc.checks as c}<li><span class="dc">DC {c.dc}</span><b>{c.skill}</b><span>{c.result}</span></li>{/each}
                </ul>
              </div>
            {/each}
          {/if}

          {#if scene.notes?.length}
            <button class="notes-toggle" class:open={showNotes} aria-expanded={showNotes} onclick={toggleNotes}>
              <Icon name={showNotes ? 'unlock' : 'lock'} size={13} />
              <span>{t.dmNotes}</span>
              <small>{showNotes ? t.hideNotes : t.showNotes(scene.notes.length)}</small>
            </button>
            {#if showNotes}
              <ul class="notes">{#each scene.notes as n}<li class:dm={n.startsWith('RAHASIA')}>{n}</li>{/each}</ul>
            {/if}
          {/if}
        </article>
      {:else}
        <p class="premise">{mod.premise}</p>
        {#each mod.sessions as s}
          <div class="sess">
            <button class="shead" class:open={openSession === s.id} onclick={() => (openSession = openSession === s.id ? null : s.id)}>
              <span>{s.title}</span><Icon name="up" size={12} />
            </button>
            {#if openSession === s.id}
              <p class="goal"><b>{t.goal}:</b> {s.goal}</p>
              <ol class="slist">
                {#each s.scenes as sc}
                  <li><button onclick={() => go(sc)}><b>{sc.title}</b><small>{sc.time}{sc.encounter ? ' · ⚔' : ''}{sc.map ? ' · ' + maps[sc.map].name.split('—')[0].trim() : ''}</small></button></li>
                {/each}
              </ol>
            {/if}
          </div>
        {/each}
        <h5>{t.rules}</h5>
        <ul class="notes">{#each mod.rules as r}<li>{r}</li>{/each}</ul>
      {/if}
    {:else if view === 'npcs'}
      {#each mod.npcs as n}
        <div class="npc">
          <div class="nh"><span class="ini">{n.name[0]}</span><div><b>{n.name}</b><small>{n.role}</small></div></div>
          <p class="q">“{n.quote}”</p>
          <p><i>{n.attitude}.</i> {n.goal}</p>
          {#if n.voice}<p class="muted">{n.voice}</p>{/if}
          <p class="muted"><b>Info:</b> {n.info}</p>
        </div>
      {/each}
    {:else}
      <table class="ctable">
        <tbody>
          {#each mod.checkTable as [skill, dc, ok, fail]}
            <tr><td><b>{skill}</b><span class="dc">DC {dc}</span></td><td><span class="ok">✓ {ok}</span><span class="fail">✗ {fail}</span></td></tr>
          {/each}
        </tbody>
      </table>
      <h5>{t.branches}</h5>
      <ul class="notes">{#each mod.branches as [when, what]}<li><b>{when}:</b> {what}</li>{/each}</ul>
    {/if}
  {/if}
</div>

<style>
  .mod { display: grid; gap: 8px; }
  h4, h5 { font-family: var(--display); font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin: 6px 0 2px; display: flex; gap: 6px; align-items: center; }
  .notes-toggle {
    display: flex; align-items: center; gap: 7px; width: 100%; padding: 8px 10px; border-radius: 8px; cursor: pointer; text-align: left;
    color: #e0a0a0; background: rgba(160, 60, 60, 0.12); border: 1px dashed rgba(224, 160, 160, 0.45);
    font-family: var(--display); font-size: 0.64rem; letter-spacing: 0.12em; text-transform: uppercase;
  }
  .notes-toggle small { margin-left: auto; font-family: var(--body); font-size: 0.85rem; letter-spacing: 0; text-transform: none; color: var(--muted); }
  .notes-toggle.open { border-style: solid; background: rgba(160, 60, 60, 0.18); }
  .mpick { display: flex; gap: 10px; align-items: center; padding: 8px; border-radius: 10px; cursor: pointer; text-align: left; color: inherit; background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(217, 180, 90, 0.4); }
  .mpick:hover { border-color: var(--gold); }
  .cover { width: 60px; height: 60px; flex: none; border-radius: 8px; background-size: cover; background-position: center; border: 1px solid var(--gold); }
  .mi { display: flex; flex-direction: column; line-height: 1.25; }
  .mi b { font-family: var(--display); color: #f6ead0; font-size: 0.95rem; }
  .mi small, .mhead small { color: var(--muted); font-size: 0.82rem; }
  .mhead { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
  .mhead b { display: block; font-family: var(--display); color: #f6ead0; font-size: 0.95rem; }
  .seg3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
  .seg3 button { padding: 5px; border-radius: 6px; cursor: pointer; color: var(--muted); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.62rem; }
  .seg3 button.active { color: #2a1a0c; background: #e9dfc8; border-color: #fff; }
  .premise { margin: 0; font-size: 0.95rem; color: #cfc3a8; font-style: italic; }
  .sess { border-radius: 8px; background: rgba(0, 0, 0, 0.25); }
  .shead { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 8px 10px; cursor: pointer; background: none; border: 0; color: #f4e6c4; font-family: var(--display); font-size: 0.74rem; text-align: left; }
  .shead :global(svg) { transform: rotate(180deg); transition: transform 0.2s; color: var(--gold); }
  .shead.open :global(svg) { transform: none; }
  .goal { margin: 0 10px 6px; font-size: 0.9rem; color: var(--muted); }
  .slist { list-style: none; margin: 0; padding: 0 6px 8px; display: grid; gap: 3px; }
  .slist button { display: flex; flex-direction: column; width: 100%; padding: 6px 8px; border-radius: 6px; cursor: pointer; text-align: left; color: #e9dfc8; background: rgba(255, 255, 255, 0.03); border: 1px solid transparent; line-height: 1.25; }
  .slist button:hover { border-color: rgba(217, 180, 90, 0.5); }
  .slist small { color: var(--muted); font-size: 0.8rem; }
  .scene { display: grid; gap: 8px; }
  .nav { display: flex; align-items: center; gap: 4px; }
  .where { flex: 1; text-align: center; font-family: var(--display); font-size: 0.62rem; color: var(--muted); letter-spacing: 0.06em; }
  .scene h3 { margin: 0; font-size: 1.1rem; color: #f6ead0; }
  .time { margin: -6px 0 0; font-size: 0.85rem; color: var(--muted); }
  .actions { display: flex; flex-wrap: wrap; gap: 5px; }
  .act { display: inline-flex; align-items: center; gap: 5px; padding: 6px 10px; border-radius: 7px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.03em; text-align: left; }
  .own { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; padding: 6px 8px; border-radius: 8px; border: 1px dashed rgba(127, 211, 230, 0.35); }
  .own.has { border-style: solid; background: rgba(127, 211, 230, 0.06); }
  .ownbadge { display: inline-flex; align-items: center; gap: 4px; font-family: var(--display); font-size: 0.62rem; color: #9fe6f5; letter-spacing: 0.04em; }
  .act.small { padding: 4px 8px; font-size: 0.58rem; cursor: pointer; }
  .ownhint { flex-basis: 100%; margin: 0; font-size: 0.8rem; color: var(--muted); font-style: italic; }
  .act.on { color: #a6e5ad; border-color: rgba(95, 191, 106, 0.6); }
  .act.red { color: #f3a594; border-color: rgba(217, 80, 60, 0.55); background: rgba(217, 80, 60, 0.1); }
  .act.gold { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; justify-self: start; }
  .read { display: grid; gap: 6px; padding: 10px 12px; border-radius: 8px; color: #3b2a18; background: radial-gradient(ellipse at 30% 20%, #f3e6c6, #dcc28f); box-shadow: inset 0 0 18px rgba(110, 70, 20, 0.35); }
  .read.note { background: radial-gradient(ellipse at 30% 20%, #e9e4d8, #c9bfa8); }
  .read .tag { font-family: var(--display); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: #8a5a1e; }
  .read p { margin: 0; font-size: 0.98rem; line-height: 1.45; font-style: italic; }
  .pre { white-space: pre-line; }
  .checks { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .checks li { display: grid; grid-template-columns: auto 1fr; gap: 2px 8px; padding: 6px 8px; border-radius: 6px; background: rgba(0, 0, 0, 0.25); font-size: 0.9rem; line-height: 1.3; }
  .checks li span:last-child { grid-column: 1 / -1; color: #cfc3a8; }
  .dc { display: inline-block; padding: 1px 6px; border-radius: 4px; font-family: var(--display); font-size: 0.6rem; color: #2a1a0c; background: #e8c66e; align-self: start; white-space: nowrap; }
  .checks b { color: #f4e6c4; }
  .loc { padding: 8px; border-radius: 8px; border-left: 3px solid var(--gold); background: rgba(0, 0, 0, 0.2); display: grid; gap: 4px; }
  .loc b { color: #f4e6c4; }
  .loc p { margin: 0; font-size: 0.92rem; color: #cfc3a8; }
  .notes { margin: 0; padding-left: 18px; display: grid; gap: 4px; font-size: 0.9rem; color: #cfc3a8; line-height: 1.35; }
  .notes li.dm { color: #f0c0c0; }
  .npc { padding: 10px; border-radius: 8px; background: rgba(0, 0, 0, 0.25); display: grid; gap: 4px; }
  .nh { display: flex; gap: 8px; align-items: center; }
  .ini { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-family: var(--display); color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); }
  .nh b { display: block; color: #f4e6c4; }
  .nh small { color: var(--muted); }
  .npc p { margin: 0; font-size: 0.9rem; color: #cfc3a8; }
  .q { font-style: italic; color: #f1e6cb !important; }
  .muted { color: var(--muted) !important; }
  .ctable { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
  .ctable td { padding: 6px 4px; border-bottom: 1px solid var(--line); vertical-align: top; }
  .ctable td:first-child { width: 34%; }
  .ctable td b { display: block; color: #f4e6c4; }
  .ok, .fail { display: block; }
  .ok { color: #a6e5ad; }
  .fail { color: #e0a0a0; }
  .mini { padding: 3px 8px; border-radius: 5px; cursor: pointer; color: var(--gold-2); background: rgba(0, 0, 0, 0.3); border: 1px solid var(--line); font-family: var(--display); font-size: 0.7rem; }
  .mini:disabled { opacity: 0.35; }
  .mini.dim { color: var(--muted); }
</style>
