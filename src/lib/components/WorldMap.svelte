<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { i18n } from '../i18n.svelte.js';
  import { placeRaces } from '../data/placeRaces.js';

  const regions = $derived(i18n.w.regions);

  // The illustrated map is 1080×666; coordinates below are in that space,
  // offset by (10, 9) so they line up with the viewBox.
  const MAP = { x: 10, y: 9, w: 1080, h: 666 };
  // Shown area, trimmed a little so the source image's edge ornaments are hidden.
  const VIEW = '20 18 1060 646';

  // Hit areas traced over the painted realms.
  const shapes = {
    ironhold: '180,140 240,60 330,30 480,8 600,40 700,80 745,112 660,150 560,170 470,200 380,215 300,195 220,175',
    ashen: '660,150 745,112 840,58 950,40 1060,110 1090,240 1045,330 990,370 880,330 800,262 720,200 640,180',
    valdoria: '38,262 80,220 150,190 220,175 300,195 380,215 470,200 520,250 480,330 470,400 400,432 320,482 240,494 150,445 60,335',
    sylvan: '470,200 560,170 640,180 720,200 800,262 880,330 990,370 1000,392 950,432 840,452 720,422 600,402 520,392 470,400 480,330 520,250',
    meridia: '300,500 400,432 470,400 520,392 600,402 720,422 840,452 862,520 800,562 650,562 625,612 520,622 400,582 290,545'
  };

  // Notable places, by index into each region's `places` list — each sits on
  // the town/landmark actually painted on the map.
  const pins = {
    valdoria: [[207, 350], [280, 432], [370, 360], [440, 225]], // Eldermere, Greymoor, Stonebridge, Thornwick
    ironhold: [[590, 124], [300, 82], [339, 176]], // Emberfall, Deepvault, Copperhollow
    sylvan: [[652, 262], [866, 330], [893, 400]], // Evershade (under the great tree), Whispergrove, Mossharbor
    meridia: [[810, 490], [490, 420], [545, 594], [368, 493]], // Port Azure (lighthouse harbour), Blackharbor, Gullreach, Cape Lantern
    ashen: [[980, 270], [888, 236], [1025, 190], [771, 183]] // Cinderwatch, The Hollow Lands, Drake's Rest, The Shardpeaks
  };
  // Seats of power (for the Ashen Frontier: its largest stronghold, Ashspire).
  const capitals = {
    valdoria: [270, 236], // Asterra
    ironhold: [430, 62], // Karak Varn
    sylvan: [748, 358], // Letharis
    meridia: [660, 465], // Meridia
    ashen: [885, 152] // Ashspire
  };

  const emblems = { valdoria: 'sun', ironhold: 'anvil', sylvan: 'leaf', meridia: 'coin', ashen: 'rune' };

  let selected = $state('valdoria');
  let hovered = $state(null);
  let focusPin = $state(-1);
  const region = $derived(regions.find((r) => r.id === selected));
  const capitalName = $derived(region.meta[0]?.[1]);

  // A thumbnail is the map itself, zoomed and centred on the place.
  const TW = 96, TH = 64, ZOOM = 3.4;
  const thumb = ([x, y]) => {
    const bw = TW * ZOOM;
    const bh = bw * (MAP.h / MAP.w);
    const cx = ((x - MAP.x) / MAP.w) * bw;
    const cy = ((y - MAP.y) / MAP.h) * bh;
    const ox = Math.min(0, Math.max(TW - bw, TW / 2 - cx));
    const oy = Math.min(0, Math.max(TH - bh, TH / 2 - cy));
    return `background-size:${bw}px ${bh}px;background-position:${ox}px ${oy}px`;
  };

  // Dev helper: Shift+click on the map (npm run dev only) shows and copies the
  // coordinates of that spot, ready to paste into `pins` / `capitals` above.
  let pick = $state(null);
  function devPick(e) {
    if (!import.meta.env.DEV || !e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    const svg = e.currentTarget;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    pick = [Math.round(pt.x), Math.round(pt.y)];
    navigator.clipboard?.writeText(`[${pick[0]}, ${pick[1]}]`).catch(() => {});
  }

  function choose(id) {
    selected = id;
    focusPin = -1;
  }
</script>

{#snippet peoples(name)}
  {#if placeRaces[name]}
    <span class="peoples">
      {#each placeRaces[name] as r, k}
        <span class="race-chip" class:majority={k === 0} title={k === 0 ? i18n.t.majority : undefined}>{#if k === 0}★ {/if}{r}</span>
      {/each}
    </span>
  {/if}
{/snippet}

<section id="elarion" class="elarion">
  <div class="container wide">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.mapEyebrow}</span>
      <h2 class="section-title">Elarion</h2>
      <p class="sub ornament"><em>{i18n.t.exploreRealm}</em></p>
    </div>

    <div class="tabs" role="tablist" aria-label={i18n.t.realmsLabel}>
      {#each regions as r}
        <button role="tab" aria-selected={selected === r.id} class:active={selected === r.id} style="--c:{r.color}" onclick={() => choose(r.id)}>
          <span class="gem"></span>{r.short}
        </button>
      {/each}
    </div>

    <div class="layout">
      <div class="map frame" use:reveal>
        <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
        <svg viewBox={VIEW} role="group" aria-label={i18n.t.mapLabel} onclickcapture={devPick}>
          <defs>
            <filter id="soften" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14" /></filter>
            <filter id="glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4" /></filter>
            <mask id="spot">
              <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill="#fff" />
              <polygon points={shapes[selected]} fill="#000" filter="url(#soften)" class="spot-poly" />
            </mask>
          </defs>

          <image href="./elarion-map.webp" x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} preserveAspectRatio="none" />

          <!-- dim everything except the chosen realm -->
          <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill="#05040a" opacity=".42" mask="url(#spot)" pointer-events="none" />

          <!-- glowing border on the chosen realm -->
          {#key selected}
            <g pointer-events="none" class="outline">
              <polygon points={shapes[selected]} fill="none" stroke="#f4d98b" stroke-width="8" opacity=".35" filter="url(#glow)" />
              <polygon points={shapes[selected]} fill="none" stroke="#f4d98b" stroke-width="1.6" stroke-dasharray="7 6" opacity=".85" />
            </g>
          {/key}

          {#each regions as r}
            <polygon
              points={shapes[r.id]}
              class="hit"
              class:hover={hovered === r.id && selected !== r.id}
              role="button"
              tabindex="0"
              aria-label={r.name}
              aria-pressed={selected === r.id}
              onclick={() => choose(r.id)}
              onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), choose(r.id))}
              onmouseenter={() => (hovered = r.id)}
              onmouseleave={() => (hovered = null)}
            />
          {/each}

          <!-- pins for the chosen realm -->
          {#key selected}
            <g pointer-events="none">
              {#if capitals[selected]}
                <g transform="translate({capitals[selected][0]} {capitals[selected][1]})" class="pin cap">
                  <circle r="20" fill="#f4d98b" opacity=".3" class="pulse" />
                  <circle r="12" fill="#1c1420" stroke="#f4d98b" stroke-width="2" />
                  <path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" transform="translate(-8.4 -8.6) scale(.7)" fill="#f4d98b" />
                  {#if capitalName}
                    <text y="-20" text-anchor="middle" class="pin-label cap-label">{capitalName}</text>
                  {/if}
                </g>
              {/if}
              {#each region.places as [name], i}
                {@const p = pins[selected][i]}
                {#if p}
                  <g transform="translate({p[0]} {p[1]})" class="pin" class:focus={focusPin === i} style="animation-delay:{0.08 * (i + 1)}s">
                    <circle r="12" fill="#7fd3e6" opacity=".22" class="pulse" />
                    <circle r="5.5" fill="#efe3c6" stroke="#2a1a0c" stroke-width="1.6" />
                    <text y="-14" text-anchor="middle" class="pin-label">{name}</text>
                  </g>
                {/if}
              {/each}
            </g>
          {/key}
          {#if pick}
            <g transform="translate({pick[0]} {pick[1]})" pointer-events="none">
              <circle r="7" fill="none" stroke="#ff4fd8" stroke-width="2.5" />
              <text x="12" y="5" class="pin-label" style="fill:#ff4fd8">[{pick[0]}, {pick[1]}] copied</text>
            </g>
          {/if}
        </svg>
        <ul class="legend" aria-hidden="true">
          <li><span class="lg-cap"><svg viewBox="0 0 24 24" width="11" height="11"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" fill="#f4d98b" /></svg></span>{i18n.t.legendCapital}</li>
          <li><span class="lg-pin"></span>{i18n.t.legendPlace}</li>
        </ul>
      </div>

      {#key selected}
        <aside class="panel frame" style="--c:{region.color}" aria-live="polite">
          <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
          <div class="banner" aria-hidden="true"><Icon name={emblems[selected]} size={40} stroke={1.4} /></div>

          <div class="scroll">
          <span class="eyebrow">{i18n.t.realm}</span>
          <h3>{region.name}</h3>
          <div class="sep" aria-hidden="true"></div>
          <dl>
            {#each region.meta as [k, v]}
              <div><dt>{k}</dt><dd>{v}</dd></div>
            {/each}
            {#if placeRaces[capitalName]}
              <div><dt>{i18n.t.peoples}</dt><dd>{@render peoples(capitalName)}</dd></div>
            {/if}
          </dl>
          <div class="sep" aria-hidden="true"></div>
          <p>{region.text}</p>
          <div class="sep" aria-hidden="true"></div>
          <h4>{i18n.t.notablePlaces}</h4>
          <ul>
            {#each region.places as [n, t], i}
              {@const p = pins[selected][i] ?? capitals[selected]}
              <li
                class:focus={focusPin === i}
                onmouseenter={() => (focusPin = i)}
                onmouseleave={() => (focusPin = -1)}
              >
                <span class="thumb" style={thumb(p)}><span class="dotmark"></span></span>
                <div><strong>{n}</strong><span>{t}</span>{@render peoples(n)}</div>
              </li>
            {/each}
          </ul>
          </div>
        </aside>
      {/key}
    </div>
  </div>
</section>

<style>
  .elarion {
    background:
      radial-gradient(ellipse at 50% 0%, rgba(60, 80, 140, 0.18), transparent 60%),
      linear-gradient(180deg, transparent, rgba(12, 14, 28, 0.85) 15%, rgba(12, 14, 28, 0.85) 85%, transparent);
  }
  .wide { width: min(1320px, 100% - 32px); }
  .section-head { margin-bottom: 18px; }
  .sub { margin: 4px 0 0; font-size: 1.35rem; color: #e7d9b8; }

  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 30px; }
  .tabs button {
    position: relative;
    display: inline-flex; align-items: center; gap: 10px; cursor: pointer;
    padding: 10px 26px; border: 0;
    background: linear-gradient(180deg, #221a28, #120e18);
    clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 12px 100%, 0 50%);
    font-family: var(--display); font-size: 0.92rem; letter-spacing: 0.06em; color: #d9cdb2;
    transition: color 0.2s, background 0.2s, transform 0.2s;
  }
  .tabs button::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    clip-path: inherit;
    border-top: 1px solid rgba(217, 180, 90, 0.55); border-bottom: 1px solid rgba(217, 180, 90, 0.55);
  }
  .tabs button:hover { color: var(--gold-2); transform: translateY(-1px); }
  .tabs button.active {
    color: #2a1a0c; font-weight: 700;
    background: linear-gradient(180deg, #f6dc92, #c99a45);
    box-shadow: 0 0 20px rgba(217, 180, 90, 0.5);
  }
  .gem {
    width: 11px; height: 11px; transform: rotate(45deg);
    background: linear-gradient(135deg, #fff8, var(--c) 45%, #0006);
    box-shadow: 0 0 6px var(--c);
  }
  .tabs button.active .gem { background: #2a1a0c; box-shadow: none; }

  .layout { display: grid; grid-template-columns: minmax(0, 2fr) minmax(300px, 1fr); gap: 28px; align-items: stretch; }

  .map { padding: 6px; background: #0a0a12; }
  .map svg { display: block; width: 100%; height: auto; }
  .map { position: relative; }
  .legend {
    position: absolute; right: 18px; bottom: 18px;
    display: flex; gap: 14px; margin: 0; padding: 6px 14px; list-style: none;
    background: rgba(12, 9, 16, 0.78); border: 1px solid rgba(217, 180, 90, 0.5); border-radius: 6px;
    font-size: 0.95rem; color: #efe3c6; pointer-events: none;
  }
  .legend li { display: flex; align-items: center; gap: 7px; padding: 0; margin: 0; }
  .lg-cap { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: #1c1420; border: 1.5px solid #f4d98b; }
  .lg-pin { width: 10px; height: 10px; border-radius: 50%; background: #efe3c6; border: 1.5px solid #2a1a0c; box-shadow: 0 0 0 3px rgba(127, 211, 230, 0.35); }

  .hit { fill: transparent; cursor: pointer; outline: none; transition: fill 0.25s; }
  .hit.hover { fill: rgba(255, 240, 200, 0.1); }
  .hit:focus-visible { stroke: #7fd3e6; stroke-width: 3; }

  .spot-poly { transition: all 0.4s; }
  .outline { animation: fadein 0.5s ease; }
  @keyframes fadein { from { opacity: 0; } }

  .pin { animation: drop 0.45s cubic-bezier(.3, 1.6, .5, 1) both; }
  @keyframes drop { from { opacity: 0; translate: 0 -14px; } }
  .pulse { transform-box: fill-box; transform-origin: center; animation: pulse 2.4s ease-out infinite; }
  @keyframes pulse { 0% { transform: scale(0.6); opacity: 0.5; } 100% { transform: scale(1.8); opacity: 0; } }
  .pin.focus circle:not(.pulse) { r: 8; fill: #7fd3e6; }
  .pin.focus .pin-label { fill: #7fd3e6; }
  .cap-label { fill: #f4d98b; font-size: 21px; }
  .pin-label {
    font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 19px;
    fill: #fff4d8; paint-order: stroke; stroke: #120c06; stroke-width: 4px; stroke-linejoin: round;
  }

  /* Realm panel */
  /* Panel is exactly as tall as the map; its content scrolls inside. */
  .panel {
    position: relative; min-height: 0;
    padding: 0;
    background:
      radial-gradient(ellipse at 20% 0%, rgba(217, 180, 90, 0.08), transparent 55%),
      linear-gradient(180deg, #1c1622, #100c14);
    animation: in 0.45s ease;
  }
  .scroll {
    position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain;
    padding: 28px 22px 26px 26px;
    scrollbar-width: thin; scrollbar-color: rgba(217, 180, 90, 0.55) transparent;
    -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 28px), transparent);
            mask-image: linear-gradient(180deg, #000 calc(100% - 28px), transparent);
  }
  .scroll::-webkit-scrollbar { width: 6px; }
  .scroll::-webkit-scrollbar-thumb { background: rgba(217, 180, 90, 0.5); border-radius: 3px; }
  .banner { z-index: 2; }
  @keyframes in { from { opacity: 0; transform: translateX(12px); } }
  .banner {
    position: absolute; top: -6px; right: 22px; width: 72px; height: 112px;
    display: grid; place-items: start center; padding-top: 22px;
    color: #fff3cc;
    background: linear-gradient(180deg, color-mix(in srgb, var(--c) 80%, #fff 10%), color-mix(in srgb, var(--c) 70%, #000));
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%);
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.5));
    box-shadow: inset 0 0 0 2px rgba(255, 230, 160, 0.6);
  }
  .panel .eyebrow { font-size: 0.75rem; }
  .panel h3 { font-size: clamp(1.5rem, 2.4vw, 2rem); margin: 10px 0 0; padding-right: 80px; color: #f6ead0; }
  .sep {
    position: relative; height: 1px; margin: 16px 0;
    background: linear-gradient(90deg, transparent, rgba(217, 180, 90, 0.6), transparent);
  }
  .sep::after {
    content: ''; position: absolute; left: 50%; top: -3px; width: 6px; height: 6px;
    background: var(--gold); transform: translateX(-50%) rotate(45deg);
  }
  dl { display: grid; gap: 8px; margin: 0; }
  dl div { display: grid; grid-template-columns: 120px 1fr; gap: 10px; font-size: 1.15rem; }
  dt { color: var(--gold); font-family: var(--display); font-size: 0.85rem; letter-spacing: 0.08em; text-transform: uppercase; padding-top: 3px; }
  dd { margin: 0; color: var(--parchment); }
  .scroll > p { color: #ddd2bb; margin: 0; font-size: 1.15rem; }
  h4 { font-size: 0.88rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); margin: 0 0 12px; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
  li { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: center; }
  .thumb {
    position: relative;
    width: 96px; height: 64px; border-radius: 6px;
    background-color: #0a0a12;
    background-image: url('/elarion-map.webp');
    background-repeat: no-repeat;
    border: 1px solid rgba(217, 180, 90, 0.6);
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.6), 0 6px 14px rgba(0, 0, 0, 0.5);
  }
  .dotmark {
    position: absolute; left: 50%; top: 50%; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px;
    border-radius: 50%; background: #efe3c6; border: 1.5px solid #2a1a0c;
    box-shadow: 0 0 0 3px rgba(127, 211, 230, 0.35);
  }
  li { padding: 6px; margin: -6px; border-radius: 8px; transition: background 0.2s; }
  li.focus { background: rgba(217, 180, 90, 0.08); }
  li.focus .thumb { border-color: var(--gold-2); }
  li div { display: flex; flex-direction: column; line-height: 1.3; }
  li strong { color: #f4d98b; font-size: 1.12rem; }
  li div > span:not(.peoples) { color: var(--muted); font-size: 1.02rem; }

  .peoples { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
  li .peoples { margin-top: 7px; }
  .race-chip {
    display: inline-block; padding: 2px 7px; border-radius: 4px; line-height: 1.25;
    font-family: var(--display); font-size: 0.62rem; letter-spacing: 0.05em; font-weight: 700;
    color: #cbbf9f; border: 1px solid rgba(217, 180, 90, 0.22); background: rgba(255, 255, 255, 0.03);
  }
  .race-chip.majority {
    color: #2a1a0c; border-color: #f4d98b;
    background: linear-gradient(180deg, #f6dc92, #c99a45);
    box-shadow: 0 0 10px rgba(217, 180, 90, 0.35);
  }
  dd .peoples { margin-top: 2px; }
  @media (max-width: 1000px) {
    .layout { grid-template-columns: 1fr; }
    .scroll { position: static; overflow: visible; -webkit-mask-image: none; mask-image: none; }
  }
  @media (max-width: 640px) {
    .tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .tabs button { justify-content: center; padding: 10px 12px; font-size: 0.78rem; }
    .tabs button:last-child:nth-child(odd) { grid-column: 1 / -1; justify-self: center; width: calc(50% - 4px); }
    .pin.focus circle:not(.pulse) { r: 8; fill: #7fd3e6; }
  .pin.focus .pin-label { fill: #7fd3e6; }
  .cap-label { fill: #f4d98b; font-size: 21px; }
  .pin-label { font-size: 24px; }
    dl div { grid-template-columns: 96px 1fr; }
  }
</style>
