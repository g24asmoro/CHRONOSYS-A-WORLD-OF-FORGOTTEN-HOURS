<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { regions } from '../data/world.js';

  const shapes = {
    valdoria: '120,250 170,180 260,200 340,230 380,300 400,390 360,470 280,520 190,500 130,430 95,340',
    ironhold: '170,180 210,110 320,80 450,70 560,95 600,150 560,210 470,240 380,300 340,230 260,200',
    sylvan: '380,300 470,240 560,210 640,250 700,330 660,420 560,440 470,430 400,390',
    meridia: '400,390 470,430 560,440 660,420 700,470 640,560 520,610 400,600 300,560 280,520 360,470',
    ashen: '600,150 700,120 820,150 900,230 910,350 860,460 760,500 700,470 660,420 700,330 640,250 560,210'
  };
  const labels = {
    valdoria: [205, 268],
    ironhold: [390, 108],
    sylvan: [560, 268],
    meridia: [500, 580],
    ashen: [790, 205]
  };
  const places = [
    { r: 'valdoria', n: 'Asterra', x: 240, y: 320, cap: true },
    { r: 'valdoria', n: 'Eldermere', x: 150, y: 385, home: true },
    { r: 'valdoria', n: 'Greymoor', x: 210, y: 455 },
    { r: 'valdoria', n: 'Stonebridge', x: 320, y: 410 },
    { r: 'ironhold', n: 'Karak Varn', x: 430, y: 150, cap: true },
    { r: 'ironhold', n: 'Emberfall', x: 530, y: 180 },
    { r: 'ironhold', n: 'Deepvault', x: 290, y: 150 },
    { r: 'sylvan', n: 'Letharis', x: 565, y: 320, cap: true },
    { r: 'sylvan', n: 'Evershade', x: 470, y: 355 },
    { r: 'sylvan', n: 'Whispergrove', x: 610, y: 395 },
    { r: 'meridia', n: 'Meridia', x: 520, y: 515, cap: true },
    { r: 'meridia', n: 'Port Azure', x: 625, y: 535 },
    { r: 'meridia', n: 'Blackharbor', x: 380, y: 555 },
    { r: 'ashen', n: 'Cinderwatch', x: 725, y: 270 },
    { r: 'ashen', n: 'The Hollow Lands', x: 815, y: 345 },
    { r: 'ashen', n: "Drake's Rest", x: 790, y: 430 }
  ];
  const mountains = [[230, 140], [270, 120], [330, 115], [370, 95], [470, 105], [510, 130], [560, 130], [350, 160], [410, 200], [490, 215]];
  const trees = [[420, 310], [450, 330], [500, 300], [520, 380], [590, 290], [620, 340], [660, 360], [440, 380], [540, 410], [600, 420], [480, 280], [650, 300]];

  let selected = $state('valdoria');
  let hovered = $state(null);
  const region = $derived(regions.find((r) => r.id === selected));
</script>

<section id="elarion">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">The Continent</span>
      <h2 class="section-title">Elarion</h2>
      <p>Royal plains, mountain ranges, ancient forests, port cities, and frontier lands yet to be fully mapped. Select a realm to learn more.</p>
    </div>

    <div class="tabs" role="tablist" aria-label="Realms of Elarion">
      {#each regions as r}
        <button role="tab" aria-selected={selected === r.id} class:active={selected === r.id} style="--c:{r.color}" onclick={() => (selected = r.id)}>
          <span class="dot"></span>{r.short}
        </button>
      {/each}
    </div>

    <div class="layout">
      <div class="map card" use:reveal>
        <svg viewBox="40 40 920 620" role="group" aria-label="Illustrated map of Elarion">
          <defs>
            <pattern id="waves" width="60" height="30" patternUnits="userSpaceOnUse">
              <path d="M0 15 q15 -10 30 0 t30 0" fill="none" stroke="#3f8fb0" stroke-opacity=".18" stroke-width="1.5" />
            </pattern>
            <filter id="coast" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="18" />
            </filter>
            <radialGradient id="seaGrad" cx="50%" cy="50%" r="70%">
              <stop offset="0" stop-color="#14233a" />
              <stop offset="1" stop-color="#090d18" />
            </radialGradient>
          </defs>

          <rect x="40" y="40" width="920" height="620" fill="url(#seaGrad)" />
          <rect x="40" y="40" width="920" height="620" fill="url(#waves)" />

          <!-- land -->
          <g filter="url(#coast)">
            {#each regions as r}
              <polygon points={shapes[r.id]} fill={r.color} stroke="#d9b45a" stroke-opacity=".2" stroke-width="14" opacity=".25" />
            {/each}
            {#each regions as r}
              <polygon
                points={shapes[r.id]}
                fill={r.color}
                fill-opacity={selected === r.id ? 0.62 : hovered === r.id ? 0.48 : 0.32}
                stroke="#1a1208"
                stroke-width="2.5"
                stroke-dasharray="6 4"
                class="region"
                role="button"
                tabindex="0"
                aria-label={r.name}
                aria-pressed={selected === r.id}
                onclick={() => (selected = r.id)}
                onkeydown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), (selected = r.id))}
                onmouseenter={() => (hovered = r.id)}
                onmouseleave={() => (hovered = null)}
              />
            {/each}
          </g>

          <!-- terrain glyphs -->
          <g pointer-events="none">
            {#each mountains as [x, y]}
              <path d="M{x - 16} {y + 12} L{x} {y - 12} L{x + 16} {y + 12}Z" fill="#3a2a22" fill-opacity=".6" stroke="#f4e3c0" stroke-opacity=".5" />
              <path d="M{x - 5} {y - 4} L{x} {y - 12} L{x + 5} {y - 4}Z" fill="#f4ecd8" opacity=".7" />
            {/each}
            {#each trees as [x, y]}
              <circle cx={x} cy={y} r="9" fill="#1f4a2a" fill-opacity=".75" />
              <circle cx={x + 8} cy={y + 5} r="7" fill="#2a5e36" fill-opacity=".75" />
            {/each}
            {#each [[140, 300], [170, 330], [260, 470], [300, 360]] as [x, y]}
              <path d="M{x} {y} h26 M{x + 3} {y + 6} h26 M{x + 6} {y + 12} h26" stroke="#f4d98b" stroke-opacity=".35" />
            {/each}
            {#each [[760, 220], [850, 280], [760, 380], [870, 400]] as [x, y]}
              <path d="M{x} {y} l10 -14 l6 8 l10 -12 M{x + 4} {y + 6} l14 0" stroke="#e0d0d8" stroke-opacity=".35" fill="none" />
            {/each}
            <!-- ships -->
            {#each [[690, 600], [300, 630], [960, 520]] as [x, y]}
              <path d="M{x - 14} {y} h28 l-6 7 h-16z M{x} {y} v-22 l12 16z" fill="#d9b45a" fill-opacity=".55" />
            {/each}
          </g>

          <!-- places -->
          <g pointer-events="none">
            {#each places as p}
              {@const on = selected === p.r}
              {#if p.home}
                <circle cx={p.x} cy={p.y} r="14" fill="none" stroke="#7fd3e6" stroke-width="2" class="ping" />
              {/if}
              {#if p.cap}
                <path d="M{p.x} {p.y - 9} l2.6 6 6.4.6-4.8 4.3 1.4 6.3-5.6-3.3-5.6 3.3 1.4-6.3-4.8-4.3 6.4-.6z" fill="#f4d98b" stroke="#1a1208" />
              {:else}
                <circle cx={p.x} cy={p.y} r={p.home ? 6 : 4.5} fill={p.home ? '#7fd3e6' : '#efe3c6'} stroke="#1a1208" stroke-width="1.5" />
              {/if}
              <text x={p.x} y={p.y + 24} text-anchor="middle" class="place-label" class:dim={!on && !p.home} class:home={p.home}>{p.n}</text>
            {/each}
            {#each regions as r}
              <text x={labels[r.id][0]} y={labels[r.id][1]} text-anchor="middle" class="region-label" class:on={selected === r.id}>{r.short.toUpperCase()}</text>
            {/each}
          </g>

          <!-- compass -->
          <g transform="translate(110 580)" pointer-events="none" class="compass">
            <circle r="38" fill="none" stroke="#d9b45a" stroke-opacity=".5" />
            <path d="M0 -44 L7 0 L0 44 L-7 0Z" fill="#d9b45a" fill-opacity=".8" />
            <path d="M-44 0 L0 -7 L44 0 L0 7Z" fill="#d9b45a" fill-opacity=".45" />
            <text y="-50" text-anchor="middle" fill="#f4d98b" font-family="Cinzel" font-size="14">N</text>
          </g>
          <text x="940" y="645" text-anchor="end" fill="#b3a891" font-size="13" font-style="italic" font-family="Cormorant Garamond">Illustrative map — maps of Elarion are often unreliable.</text>
        </svg>
      </div>

      {#key selected}
        <aside class="panel card" style="--c:{region.color}" aria-live="polite">
          <span class="eyebrow">Realm</span>
          <h3>{region.name}</h3>
          <dl>
            {#each region.meta as [k, v]}
              <div><dt>{k}</dt><dd>{v}</dd></div>
            {/each}
          </dl>
          <p>{region.text}</p>
          <h4>Notable Places</h4>
          <ul>
            {#each region.places as [n, t]}
              <li>
                <Icon name="pin" size={18} />
                <div><strong>{n}</strong><span>{t}</span></div>
              </li>
            {/each}
          </ul>
        </aside>
      {/key}
    </div>
  </div>
</section>

<style>
  .tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 24px; }
  .tabs button {
    display: inline-flex; align-items: center; gap: 8px; cursor: pointer;
    padding: 8px 16px; border-radius: 999px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.3);
    font-family: var(--display); font-size: 0.82rem; letter-spacing: 0.08em; color: var(--muted);
    transition: all 0.2s;
  }
  .tabs button:hover { color: var(--parchment); border-color: var(--c); }
  .tabs button.active { color: #1a1208; background: var(--c); border-color: var(--c); }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.3); }

  .layout { display: grid; grid-template-columns: 1.6fr 1fr; gap: 24px; align-items: start; }
  .map { padding: 10px; overflow: hidden; }
  .map svg { display: block; width: 100%; height: auto; border-radius: 10px; }
  .region { cursor: pointer; transition: fill-opacity 0.25s; outline: none; }
  .region:focus-visible { stroke: #7fd3e6; stroke-width: 4; stroke-dasharray: none; }
  .place-label { font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 15px; fill: #f4ecd8; paint-order: stroke; stroke: #0b0912; stroke-width: 4px; transition: opacity 0.3s; }
  .place-label.dim { opacity: 0.45; }
  .place-label.home { fill: #7fd3e6; font-size: 17px; }
  .region-label { font-family: Cinzel, serif; font-size: 19px; letter-spacing: 3px; fill: #f4d98b; opacity: 0.6; paint-order: stroke; stroke: #0b0912; stroke-width: 4px; }
  .region-label.on { opacity: 1; }
  .ping { transform-box: fill-box; transform-origin: center; animation: ping 2.2s ease-out infinite; }
  @keyframes ping { from { transform: scale(0.6); opacity: 1; } to { transform: scale(2.2); opacity: 0; } }

  .panel { border-top: 4px solid var(--c); animation: in 0.45s ease; position: sticky; top: 90px; }
  @keyframes in { from { opacity: 0; transform: translateX(12px); } }
  .panel h3 { font-size: 1.6rem; margin-top: 8px; }
  dl { display: grid; gap: 6px; margin: 0 0 16px; }
  dl div { display: flex; gap: 10px; font-size: 1.08rem; }
  dt { color: var(--gold); min-width: 92px; font-family: var(--display); font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; padding-top: 4px; }
  dd { margin: 0; color: var(--parchment); }
  .panel > p { color: #d8ceb8; }
  h4 { font-size: 0.9rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-top: 8px; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
  li { display: flex; gap: 10px; color: var(--c); }
  li div { display: flex; flex-direction: column; color: var(--text); line-height: 1.35; }
  li span { color: var(--muted); font-size: 1.05rem; }

  @media (max-width: 960px) {
    .layout { grid-template-columns: 1fr; }
    .panel { position: static; }
  }
  @media (max-width: 640px) {
    .place-label:not(.home) { display: none; }
    .region-label { font-size: 26px; }
    .compass { display: none; }
  }
</style>
