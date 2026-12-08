<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';
  import { pregenById } from '../data/pregens.js';
  import { classes } from '../data/classes.js';
  import { EFFECTS } from '../data/effects.js';
  import { maps } from '../modules/maps.js';
  import MapArt from './MapArt.svelte';
  import { template as makeTemplate, SHAPES } from '../templates.js';

  let { selected = $bindable(null) } = $props();

  const CELL = 56;
  const t = $derived(i18n.t.play);
  const map = $derived(game.doc.map);
  const W = $derived(map.cols * CELL);
  const H = $derived(map.rows * CELL);
  const fog = $derived(new Set(map.fogOn ? map.fog : []));
  const activeId = $derived(game.doc.initiative.list[game.doc.initiative.turn]?.id);

  let tool = $state('move');
  let view = $state({ x: 20, y: 20, z: 1 });
  let vp;                         // viewport element
  let drag = $state(null);        // { id, x, y } token being dragged (cell units, fractional)
  let measure = $state(null);     // { a:[x,y], b:[x,y] } in cells
  let shape = $state('ruler');    // measure shape: ruler | circle | cone | cube | line
  const live = $derived(measure ? makeTemplate(shape, measure.a, measure.b, map.cols, map.rows) : null);
  // Label box sized from its text (Cinzel caps ≈ 9.5px per character at 14px).
  const boxW = (txt) => Math.round(String(txt).length * 9.5 + 22);
  const tplText = (tp) => (tp.who ? `${tp.label} · ${tp.who}` : tp.label);
  const dragText = () => `${moveFt(drag.sx, drag.sy, drag.x, drag.y)} ${t.ft}`;
  const labelX = (tp) => (tp.shape === 'ruler' ? tp.line[1][0] : tp.a[0]) * CELL + 14;
  const labelY = (tp) => (tp.shape === 'ruler' ? tp.line[1][1] : tp.a[1]) * CELL - 14;
  // 5e movement: every square (diagonals too) costs 5 ft.
  const moveFt = (x1, y1, x2, y2) => Math.max(Math.abs(Math.round(x2) - x1), Math.abs(Math.round(y2) - y1)) * 5;

  // Movement trails: whenever a token's square changes, show the path and distance for a moment.
  let trails = $state([]);
  const lastPos = new Map();
  $effect(() => {
    for (const tk of game.doc.tokens) {
      const prev = lastPos.get(tk.id);
      if (prev && (prev.x !== tk.x || prev.y !== tk.y)) {
        const tr = { id: tk.id + '-' + Date.now(), from: [prev.x, prev.y], to: [tk.x, tk.y], size: tk.size, ft: moveFt(prev.x, prev.y, tk.x, tk.y) };
        trails = [...trails.filter((x) => !x.id.startsWith(tk.id + '-')), tr];
        setTimeout(() => (trails = trails.filter((x) => x.id !== tr.id)), 2600);
      }
      lastPos.set(tk.id, { x: tk.x, y: tk.y });
    }
  });

  const shared = $derived(game.templates.map((tp) => ({ ...makeTemplate(tp.shape, tp.a, tp.b, map.cols, map.rows), who: tp.who, id: tp.id })));
  let paint = $state(null);       // Set of cells being painted with fog
  let pan = null;
  const pointers = new Map();
  let pinch = null;

  const tools = $derived([
    ['move', t.tools.move, 'hand'],
    ['measure', t.tools.measure, 'compass'],
    ['ping', t.tools.ping, 'pin'],
    ...(game.isDM ? [['fog-hide', t.tools.fogHide, 'lock'], ['fog-reveal', t.tools.fogReveal, 'unlock']] : [])
  ]);

  // ---- helpers ---------------------------------------------------------------
  const toCell = (e) => {
    const r = vp.getBoundingClientRect();
    return [(e.clientX - r.left - view.x) / view.z / CELL, (e.clientY - r.top - view.y) / view.z / CELL];
  };
  const canMove = (tk) => game.isDM || (tk.kind === 'pc' && tk.ref === game.myChar);
  const cellIndex = (x, y) => y * map.cols + x;
  const inFog = (tk) => {
    for (let dx = 0; dx < tk.size; dx++) for (let dy = 0; dy < tk.size; dy++) if (!fog.has(cellIndex(tk.x + dx, tk.y + dy))) return false;
    return true;
  };
  // 5e default: every square (diagonals included) is 5 ft.
  const feet = (a, b) => Math.max(Math.abs(Math.floor(b[0]) - Math.floor(a[0])), Math.abs(Math.floor(b[1]) - Math.floor(a[1]))) * 5;

  export function fit() {
    if (!vp) return;
    const r = vp.getBoundingClientRect();
    const z = Math.max(0.25, Math.min(2, Math.min((r.width - 20) / W, (r.height - 20) / H)));
    view = { z, x: (r.width - W * z) / 2, y: (r.height - H * z) / 2 };
  }
  $effect(() => { W; H; queueMicrotask(fit); });

  // ---- pointer handling --------------------------------------------------------
  function down(e) {
    try { vp.setPointerCapture(e.pointerId); } catch {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      pinch = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), z: view.z, cx: (p1.x + p2.x) / 2, cy: (p1.y + p2.y) / 2, vx: view.x, vy: view.y };
      drag = null; pan = null; measure = null; paint = null;
      return;
    }
    const [cx, cy] = toCell(e);
    const tokenEl = e.target.closest?.('[data-token]');
    const tk = tokenEl && game.doc.tokens.find((x) => x.id === tokenEl.dataset.token);

    if (e.button === 2 || e.button === 1) { pan = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y }; return; }
    if (tool === 'move' && tk) {
      selected = tk.id;
      if (canMove(tk)) drag = { id: tk.id, ox: cx - tk.x, oy: cy - tk.y, x: tk.x, y: tk.y, sx: tk.x, sy: tk.y, size: tk.size };
      return;
    }
    if (tool === 'move') { selected = tk?.id ?? null; pan = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y }; return; }
    if (tool === 'measure') { measure = { a: [cx, cy], b: [cx, cy] }; return; }
    if (tool === 'ping') { game.act({ type: 'ping', x: cx, y: cy }); return; }
    if (tool.startsWith('fog')) { paint = new Set(); addPaint(cx, cy); }
  }

  function move(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      const z = Math.max(0.25, Math.min(3, pinch.z * (Math.hypot(p1.x - p2.x, p1.y - p2.y) / pinch.d)));
      const r = vp.getBoundingClientRect();
      const ox = pinch.cx - r.left, oy = pinch.cy - r.top;
      view = { z, x: ox - ((ox - pinch.vx) * z) / pinch.z, y: oy - ((oy - pinch.vy) * z) / pinch.z };
      return;
    }
    if (pan) { view = { ...view, x: pan.vx + e.clientX - pan.sx, y: pan.vy + e.clientY - pan.sy }; return; }
    const [cx, cy] = toCell(e);
    if (drag) { drag = { ...drag, x: cx - drag.ox, y: cy - drag.oy }; return; }
    if (measure) { measure = { ...measure, b: [cx, cy] }; return; }
    if (paint) addPaint(cx, cy);
  }

  function up(e) {
    pointers.delete(e.pointerId);
    if (pinch) { if (pointers.size < 2) pinch = null; return; }
    if (drag) {
      game.act({ type: 'move', id: drag.id, x: Math.round(drag.x), y: Math.round(drag.y) });
      drag = null;
    }
    if (paint) {
      if (paint.size) game.act({ type: 'fog', cells: [...paint], hide: tool === 'fog-hide' });
      paint = null;
    }
    pan = null;
    if (measure) {
      const m = measure;
      measure = null;
      // Share what was measured so everyone sees the area for a few seconds.
      if (Math.hypot(m.b[0] - m.a[0], m.b[1] - m.a[1]) > 0.4) game.act({ type: 'template', shape, a: m.a, b: m.b });
    }
  }

  function addPaint(cx, cy) {
    const x = Math.floor(cx), y = Math.floor(cy);
    if (x < 0 || y < 0 || x >= map.cols || y >= map.rows) return;
    // 3x3 brush
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < map.cols && ny < map.rows) paint.add(cellIndex(nx, ny));
    }
    paint = new Set(paint);
  }

  function wheel(e) {
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    const ox = e.clientX - r.left, oy = e.clientY - r.top;
    const z = Math.max(0.25, Math.min(3, view.z * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
    view = { z, x: ox - ((ox - view.x) * z) / view.z, y: oy - ((oy - view.y) * z) / view.z };
  }

  const tokenPos = (tk) => (drag?.id === tk.id ? { x: drag.x, y: drag.y } : { x: tk.x, y: tk.y });
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const hpFrac = (tk) => {
    if (tk.kind === 'pc') { const s = game.doc.chars[tk.ref]; return s ? s.hp / pregenById[tk.ref].hp : null; }
    return tk.hp == null ? null : tk.hp / tk.maxHp;
  };
  const tokenConds = (tk) => (tk.kind === 'pc' ? game.doc.chars[tk.ref]?.conditions ?? [] : tk.conditions);
  const tokenFx = (tk) => (tk.kind === 'pc' ? (game.doc.chars[tk.ref]?.effects ?? []).map((id) => ({ id, ...EFFECTS[id] })).filter((e) => e.name) : []);
  const ringColor = (tk) => (tk.kind === 'pc' ? classes[pregenById[tk.ref].class].color : tk.color);
</script>

<div class="mapwrap">
  <div class="toolbar">
    {#each tools as [id, label, icon]}
      <button class:active={tool === id} onclick={() => (tool = id)} title={label}><Icon name={icon} size={18} /><span>{label}</span></button>
    {/each}
    {#if tool === 'measure'}
      <span class="shapes">
        {#each SHAPES as sh}
          <button class="shape" class:active={shape === sh} onclick={() => (shape = sh)} title={t.shapes[sh]}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              {#if sh === 'ruler'}<path d="M3 17L17 3M5 15l2 2M8 12l2 2M11 9l2 2M14 6l2 2" />
              {:else if sh === 'circle'}<circle cx="10" cy="10" r="7" />
              {:else if sh === 'cone'}<path d="M3 10L17 3V17Z" />
              {:else if sh === 'cube'}<rect x="3.5" y="3.5" width="13" height="13" />
              {:else}<rect x="2" y="8" width="16" height="4" />{/if}
            </svg>
            <span>{t.shapes[sh]}</span>
          </button>
        {/each}
      </span>
    {/if}
    <div class="sep"></div>
    <button onclick={fit} title="Fit"><Icon name="search" size={18} /></button>
  </div>

  <div
    class="viewport tool-{tool}"
    bind:this={vp}
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    onwheel={wheel}
    oncontextmenu={(e) => e.preventDefault()}
    role="application"
    aria-label="Battle map"
  >
    <div class="plane preset-{map.preset}" style="width:{W}px;height:{H}px;transform:translate({view.x}px,{view.y}px) scale({view.z})">
      {#if map.layout && maps[map.layout]}<MapArt layout={maps[map.layout]} cell={CELL} />{/if}
      {#if game.bg}<div class="bgclip">      <img class="bg" src={game.bg} alt="" draggable="false" style="left:{(map.bgX ?? 0) * CELL}px;top:{(map.bgY ?? 0) * CELL}px;width:{W * (map.bgScale ?? 1)}px;height:{H * (map.bgScale ?? 1)}px" /></div>{/if}

      <svg class="grid" width={W} height={H}>
        <defs>
          <pattern id="cell" width={CELL} height={CELL} patternUnits="userSpaceOnUse">
            <path d="M {CELL} 0 L 0 0 0 {CELL}" fill="none" stroke={map.layout ? "rgba(0,0,0,0.22)" : "rgba(0,0,0,0.35)"} stroke-width="1" />
          </pattern>
        </defs>
        {#if map.gridOn !== false}<rect width={W} height={H} fill="url(#cell)" />{/if}
      </svg>

      <!-- tokens -->
      {#each game.doc.tokens as tk (tk.id)}
        {@const p = tokenPos(tk)}
        {@const frac = hpFrac(tk)}
        {@const pc = tk.kind === 'pc' ? pregenById[tk.ref] : null}
          <div
            class="token"
            class:mine={pc && tk.ref === game.myChar}
            class:sel={selected === tk.id}
            class:active={activeId === tk.id}
            class:dragging={drag?.id === tk.id}
            class:ghost={game.isDM && (tk.hidden || (map.fogOn && inFog(tk)))}
            class:down={frac === 0}
            class:raging={tokenFx(tk).some((e) => e.id === 'rage')}
            data-token={tk.id}
            style="left:{p.x * CELL}px;top:{p.y * CELL}px;width:{tk.size * CELL}px;height:{tk.size * CELL}px;--ring:{ringColor(tk)}"
          >
            <div class="disc">
              {#if pc}<img src={pc.portrait} alt="" draggable="false" />{:else}<span class="mono" style="background:{tk.color}">{initials(tk.name)}</span>{/if}
            </div>
            {#if frac !== null}
              <svg class="hpring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5" pathLength="100" stroke-dasharray="{Math.max(0, frac * 100)} 100" stroke={frac > 0.5 ? '#5fbf6a' : frac > 0.25 ? '#e0a63c' : '#d9503c'} /></svg>
            {/if}
            {#if tokenConds(tk).length}<span class="conds">{tokenConds(tk).length}</span>{/if}
            {#if tokenFx(tk).length}
              <span class="fxmarks">
                {#each tokenFx(tk) as e (e.id)}<i title={e.name} style="--fx:{e.color}"><Icon name={e.icon} size={11} stroke={2.2} /></i>{/each}
              </span>
            {/if}
            <span class="label">{tk.name.split(' ')[0]}{tk.kind === 'monster' ? ' ' + (tk.name.split(' ').at(-1) ?? '') : ''}</span>
          </div>
      {/each}

      <!-- fog -->
      {#if map.fogOn || paint}
        <svg class="fog" class:dm={game.isDM} width={W} height={H}>
          {#if map.fogOn}
            {#each map.fog as i}<rect x={(i % map.cols) * CELL} y={Math.floor(i / map.cols) * CELL} width={CELL + 0.5} height={CELL + 0.5} />{/each}
          {/if}
          {#if paint}
            {#each [...paint] as i}<rect class="paint" class:reveal={tool === 'fog-reveal'} x={(i % map.cols) * CELL} y={Math.floor(i / map.cols) * CELL} width={CELL} height={CELL} />{/each}
          {/if}
        </svg>
      {/if}

      <!-- measure + pings -->
      <svg class="overlay" width={W} height={H}>
        {#each [...shared, ...(live ? [{ ...live, id: 'live', who: '' }] : [])] as tp (tp.id)}
          <g class="tpl" class:live={tp.id === 'live'}>
            {#each tp.cells as c}<rect x={(c % map.cols) * CELL} y={Math.floor(c / map.cols) * CELL} width={CELL} height={CELL} class="hit" />{/each}
            {#if tp.shape === 'ruler'}
              <line x1={tp.line[0][0] * CELL} y1={tp.line[0][1] * CELL} x2={tp.line[1][0] * CELL} y2={tp.line[1][1] * CELL} class="ruler" />
              <circle cx={tp.line[0][0] * CELL} cy={tp.line[0][1] * CELL} r="6" class="rdot" /><circle cx={tp.line[1][0] * CELL} cy={tp.line[1][1] * CELL} r="6" class="rdot" />
            {:else if tp.circle}
              <circle cx={tp.circle.cx * CELL} cy={tp.circle.cy * CELL} r={tp.circle.r * CELL} class="area" />
            {:else if tp.rect}
              <rect x={tp.rect.x * CELL} y={tp.rect.y * CELL} width={tp.rect.w * CELL} height={tp.rect.h * CELL} class="area" />
            {:else if tp.poly}
              <polygon points={tp.poly.map(([x, y]) => `${x * CELL},${y * CELL}`).join(' ')} class="area" />
            {/if}
            <circle cx={tp.a[0] * CELL} cy={tp.a[1] * CELL} r="5" class="rdot" />
            <g transform="translate({labelX(tp)} {labelY(tp)})">
              <rect x="0" y="-14" width={boxW(tplText(tp))} height="28" rx="6" class="rlabel" />
              <text x={boxW(tplText(tp)) / 2} y="0" text-anchor="middle" dominant-baseline="central" class="rtext">{tplText(tp)}</text>
            </g>
          </g>
        {/each}
        {#each trails as tr (tr.id)}
          {@const h = tr.size / 2}
          <g class="trail">
            <line x1={(tr.from[0] + h) * CELL} y1={(tr.from[1] + h) * CELL} x2={(tr.to[0] + h) * CELL} y2={(tr.to[1] + h) * CELL} class="tline" />
            <circle cx={(tr.from[0] + h) * CELL} cy={(tr.from[1] + h) * CELL} r="7" class="tdot" />
            <g transform="translate({(tr.to[0] + h) * CELL + 18} {(tr.to[1] + h) * CELL - 26})">
              <rect x="0" y="-13" width={boxW(`${tr.ft} ${t.ft}`)} height="26" rx="6" class="rlabel" /><text x={boxW(`${tr.ft} ${t.ft}`) / 2} y="0" text-anchor="middle" dominant-baseline="central" class="rtext">{tr.ft} {t.ft}</text>
            </g>
          </g>
        {/each}
        {#if drag}
          {@const h = drag.size / 2}
          {@const ex = Math.round(drag.x)}
          {@const ey = Math.round(drag.y)}
          <g class="dragpath">
            <rect x={ex * CELL} y={ey * CELL} width={drag.size * CELL} height={drag.size * CELL} class="dest" />
            <line x1={(drag.sx + h) * CELL} y1={(drag.sy + h) * CELL} x2={(ex + h) * CELL} y2={(ey + h) * CELL} class="ruler" />
            <circle cx={(drag.sx + h) * CELL} cy={(drag.sy + h) * CELL} r="6" class="rdot" />
            <g transform="translate({(ex + h) * CELL + 20} {(ey + h) * CELL - 28})">
              <rect x="0" y="-14" width={boxW(dragText())} height="28" rx="6" class="rlabel" /><text x={boxW(dragText()) / 2} y="0" text-anchor="middle" dominant-baseline="central" class="rtext">{dragText()}</text>
            </g>
          </g>
        {/if}
        {#each game.pings as pg (pg.id)}
          <g transform="translate({pg.x * CELL} {pg.y * CELL})">
            <circle r="10" class="ping" style="--pc:{pg.color}" />
            <circle r="10" class="ping late" style="--pc:{pg.color}" />
            <text y="-18" text-anchor="middle" class="ptext">{pg.who}</text>
          </g>
        {/each}
      </svg>
    </div>
  </div>
</div>

<style>
  .mapwrap { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; border-radius: 12px; overflow: hidden; border: 1px solid rgba(217, 180, 90, 0.45); background: #07060b; box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.8); }
  .toolbar { display: flex; gap: 4px; padding: 6px; background: linear-gradient(180deg, #1c1622, #120e18); border-bottom: 1px solid rgba(217, 180, 90, 0.3); overflow-x: auto; scrollbar-width: none; }
  .toolbar button { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 7px; cursor: pointer; white-space: nowrap; color: var(--muted); background: rgba(0, 0, 0, 0.3); border: 1px solid transparent; font-family: var(--display); font-size: 0.68rem; letter-spacing: 0.04em; }
  .toolbar button.active { color: #2a1a0c; background: linear-gradient(180deg, #f6dc92, #c99a45); border-color: #f4d98b; }
  .toolbar button:hover:not(.active) { color: var(--gold-2); border-color: var(--line); }
  .sep { flex: 1; }
  .viewport { position: relative; flex: 1; min-height: 0; overflow: hidden; touch-action: none; cursor: grab; user-select: none; }
  .viewport.tool-measure, .viewport.tool-ping { cursor: crosshair; }
  .viewport.tool-fog-hide, .viewport.tool-fog-reveal { cursor: cell; }
  .plane { position: absolute; left: 0; top: 0; transform-origin: 0 0; box-shadow: 0 0 0 2px rgba(217, 180, 90, 0.4), 0 20px 60px rgba(0, 0, 0, 0.8); }
  .preset-stone { background-color: #4a4650; background-image: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.06), transparent 60%), repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.18) 0 2px, transparent 2px 112px), repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.18) 0 2px, transparent 2px 168px), linear-gradient(135deg, #57525e, #3c3842); }
  .preset-parchment { background: radial-gradient(ellipse at 30% 20%, #efe0bd, #d9c08e 60%, #b89a62); }
  .preset-grass { background: radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.07), transparent 40%), radial-gradient(circle at 80% 70%, rgba(0, 0, 0, 0.18), transparent 45%), linear-gradient(135deg, #4f7a3a, #3b5e2c); }
  .preset-dark { background: radial-gradient(ellipse at 50% 50%, #26222c, #121016); }
  .bg { position: absolute; max-width: none; object-fit: fill; pointer-events: none; }
  .bgclip { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .grid, .fog, .overlay { position: absolute; inset: 0; pointer-events: none; }

  .token { position: absolute; padding: 4px; touch-action: none; transition: left 0.18s ease, top 0.18s ease; z-index: 2; }
  .token.dragging { transition: none; z-index: 5; filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.7)); }
  .disc { width: 100%; height: 100%; border-radius: 50%; overflow: hidden; border: 3px solid var(--ring); background: #120c18; box-shadow: 0 3px 8px rgba(0, 0, 0, 0.7); cursor: pointer; }
  .disc img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 15%; display: block; pointer-events: none; }
  .mono { display: grid; place-items: center; width: 100%; height: 100%; font-family: var(--display); font-weight: 700; color: #fff; font-size: 0.9rem; text-shadow: 0 1px 2px #000; }
  .token.mine .disc { box-shadow: 0 0 0 2px #fff, 0 3px 8px rgba(0, 0, 0, 0.7); }
  .token.sel .disc { box-shadow: 0 0 0 3px #7fd3e6, 0 0 14px #7fd3e6; }
  .token.active .disc { animation: glow 1.4s ease-in-out infinite; }
  @keyframes glow { 50% { box-shadow: 0 0 0 4px #f4d98b, 0 0 22px #f4d98b; } }
  .token.ghost { opacity: 0.45; }
  .token.down .disc { filter: grayscale(1) brightness(0.6); }
  .hpring { position: absolute; inset: 1px; width: calc(100% - 2px); height: calc(100% - 2px); transform: rotate(-90deg); pointer-events: none; }
  .hpring circle { fill: none; stroke-width: 3; stroke-linecap: round; }
  .conds { position: absolute; top: 0; right: 0; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; display: grid; place-items: center; font-size: 0.7rem; font-weight: 700; color: #2a1a0c; background: #e0a63c; border: 1px solid #120c18; }
  .token.raging .disc { border-color: #ff5a3c; animation: rage 1.1s ease-in-out infinite; }
  @keyframes rage { 50% { box-shadow: 0 0 0 3px rgba(255, 90, 60, 0.6), 0 0 22px #ff5a3c; } }
  .fxmarks { position: absolute; left: -2px; top: -2px; display: flex; gap: 1px; pointer-events: none; }
  .fxmarks i { display: grid; place-items: center; width: 17px; height: 17px; border-radius: 50%; color: #1a1208; background: var(--fx); border: 1px solid #120c18; box-shadow: 0 0 6px var(--fx); }
  .label { position: absolute; left: 50%; bottom: -10px; translate: -50% 0; white-space: nowrap; padding: 0 6px; border-radius: 4px; font-family: var(--display); font-size: 0.62rem; color: #fff; background: rgba(0, 0, 0, 0.7); pointer-events: none; }

  .fog rect { fill: #050407; }
  .fog.dm rect { fill: rgba(10, 8, 20, 0.55); }
  .fog rect.paint { fill: rgba(0, 0, 0, 0.45); stroke: rgba(244, 217, 139, 0.6); stroke-width: 1; }
  .fog rect.paint.reveal { fill: rgba(244, 217, 139, 0.25); }

  .ruler { stroke: #f4d98b; stroke-width: 4; stroke-dasharray: 10 6; stroke-linecap: round; filter: drop-shadow(0 0 3px #000); }
  .rdot { fill: #f4d98b; stroke: #2a1a0c; stroke-width: 2; }
  .rlabel { fill: rgba(16, 12, 20, 0.92); stroke: #f4d98b; }
  .rtext { fill: #f6ead0; font-family: var(--display); font-size: 14px; font-weight: 700; }
  .tline { stroke: #7fd3e6; stroke-width: 3; stroke-dasharray: 6 6; stroke-linecap: round; }
  .tdot { fill: none; stroke: #7fd3e6; stroke-width: 2.5; }
  .trail { animation: tplfade 2.6s ease forwards; }
  .dest { fill: rgba(127, 211, 230, 0.18); stroke: #7fd3e6; stroke-width: 2; stroke-dasharray: 5 4; }
  .tpl .hit { fill: rgba(224, 112, 90, 0.28); stroke: rgba(255, 170, 140, 0.55); stroke-width: 1; }
  .tpl .area { fill: rgba(244, 217, 139, 0.12); stroke: #f4d98b; stroke-width: 3; stroke-dasharray: 9 5; filter: drop-shadow(0 0 3px #000); }
  .tpl:not(.live) { animation: tplfade 6s ease forwards; }
  @keyframes tplfade { 0%, 75% { opacity: 1; } 100% { opacity: 0; } }
  .shapes { display: inline-flex; gap: 2px; padding: 2px; margin-left: 4px; border-radius: 8px; background: rgba(0, 0, 0, 0.35); border: 1px solid var(--line); }
  .shape { display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px !important; }
  .shape svg * { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }
  .shape.active svg * { fill: rgba(42, 26, 12, 0.25); }
  .ping { fill: none; stroke: var(--pc); stroke-width: 4; animation: ping 1.1s ease-out 2; transform-box: fill-box; transform-origin: center; }
  .ping.late { animation-delay: 0.35s; }
  @keyframes ping { from { transform: scale(0.4); opacity: 1; } to { transform: scale(4); opacity: 0; } }
  .ptext { fill: #fff; font-family: var(--display); font-size: 13px; paint-order: stroke; stroke: #000; stroke-width: 3px; }

  @media (max-width: 640px) { .toolbar span { display: none; } }
</style>
