<script>
  import { tagline, openingQuote } from '../data/world.js';

  // Seeded PRNG so the scene is identical on every load.
  function rng(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }
  const r = rng(42);
  const stars = Array.from({ length: 160 }, () => ({ x: r() * 1600, y: r() * 560, s: r() * 1.6 + 0.3, d: r() * 5 }));
  const trees = Array.from({ length: 46 }, (_, i) => ({ x: 980 + i * 14 + r() * 10, h: 40 + r() * 50 }));
  const lights = Array.from({ length: 22 }, () => ({ x: 560 + r() * 360, y: 770 + r() * 50 }));
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const shards = [
    { p: '0,0 34,-8 22,26', x: 1010, y: 210, d: 0 },
    { p: '0,0 26,4 8,30', x: 1040, y: 300, d: 1.2 },
    { p: '0,0 18,-12 30,10 12,20', x: 560, y: 190, d: 0.6 },
    { p: '0,0 22,6 4,22', x: 600, y: 420, d: 2 },
    { p: '0,0 14,-6 20,12', x: 1070, y: 420, d: 1.6 },
    { p: '0,0 12,-4 10,14', x: 520, y: 300, d: 2.6 }
  ];
</script>

<section class="hero" id="top">
  <svg class="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#07060c" />
        <stop offset=".45" stop-color="#171331" />
        <stop offset=".75" stop-color="#3b2846" />
        <stop offset="1" stop-color="#6b3f3a" />
      </linearGradient>
      <radialGradient id="clockGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#7fd3e6" stop-opacity=".35" />
        <stop offset=".6" stop-color="#7fd3e6" stop-opacity=".06" />
        <stop offset="1" stop-color="#7fd3e6" stop-opacity="0" />
      </radialGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="fog" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="18" /></filter>
    </defs>

    <rect width="1600" height="900" fill="url(#sky)" />
    {#each stars as s}
      <circle cx={s.x} cy={s.y} r={s.s} fill="#fff" class="twinkle" style="animation-delay:{s.d}s" />
    {/each}

    <!-- The shattered clock -->
    <g transform="translate(800 320)">
      <circle r="330" fill="url(#clockGlow)" />
      <g class="spin-slow">
        <circle r="230" fill="none" stroke="#d9b45a" stroke-opacity=".5" stroke-width="2" />
        <circle r="214" fill="none" stroke="#d9b45a" stroke-opacity=".25" stroke-width="1" stroke-dasharray="2 8" />
        {#each numerals as n, i}
          {@const a = (i / 12) * Math.PI * 2 - Math.PI / 2}
          <text x={Math.cos(a) * 190} y={Math.sin(a) * 190 + 8} text-anchor="middle" fill="#d9b45a" fill-opacity=".55" font-family="Cinzel, serif" font-size="24">{n}</text>
        {/each}
      </g>
      <g class="spin-rev">
        <circle r="150" fill="none" stroke="#7fd3e6" stroke-opacity=".35" stroke-width="1.5" />
        {#each Array(60) as _, i}
          {@const a = (i / 60) * Math.PI * 2}
          <line x1={Math.cos(a) * 140} y1={Math.sin(a) * 140} x2={Math.cos(a) * (i % 5 ? 146 : 134)} y2={Math.sin(a) * (i % 5 ? 146 : 134)} stroke="#7fd3e6" stroke-opacity=".45" />
        {/each}
      </g>
      <!-- hands frozen at the lost hour -->
      <line x1="0" y1="0" x2="-40" y2="-118" stroke="#f4d98b" stroke-width="5" stroke-linecap="round" opacity=".75" />
      <line x1="0" y1="0" x2="96" y2="40" stroke="#f4d98b" stroke-width="3" stroke-linecap="round" opacity=".75" class="tick" />
      <circle r="9" fill="#f4d98b" />
      <!-- cracks -->
      <path d="M0 0 L60 -40 L84 -30 L130 -110 L170 -150 M84 -30 L140 -10 L230 20 M0 0 L-50 60 L-40 110 L-110 190 M-40 110 L10 160" stroke="#7fd3e6" stroke-width="2.5" fill="none" opacity=".85" class="crack" />
      <path d="M0 0 L60 -40 L84 -30 L130 -110 L170 -150 M84 -30 L140 -10 L230 20 M0 0 L-50 60 L-40 110 L-110 190" stroke="#7fd3e6" stroke-width="10" fill="none" opacity=".25" filter="url(#soft)" />
    </g>
    {#each shards as s}
      <polygon points={s.p} transform="translate({s.x} {s.y})" fill="#d9b45a" fill-opacity=".18" stroke="#f4d98b" stroke-opacity=".7" class="shard" style="animation-delay:{s.d}s" />
    {/each}

    <!-- far mountains -->
    <path d="M0 640 L120 540 L210 590 L330 470 L430 560 L520 500 L640 600 L760 520 L880 610 L1000 500 L1100 560 L1240 450 L1360 560 L1480 500 L1600 570 L1600 900 L0 900Z" fill="#2a2140" />
    <path d="M330 470 L360 500 L345 498 L330 520 L318 496 L300 500Z M1240 450 L1272 486 L1254 482 L1240 500 L1226 482 L1206 486Z" fill="#cfc4e0" opacity=".35" />
    <ellipse cx="800" cy="590" rx="900" ry="34" fill="#c9b8e0" opacity=".12" filter="url(#fog)" class="mist" />

    <!-- mid hills + castle (Asterra, far west) -->
    <path d="M0 720 Q200 610 420 680 T860 690 T1300 650 T1600 690 L1600 900 L0 900Z" fill="#1b1530" />
    <g transform="translate(170 600)" fill="#120e22">
      <rect x="0" y="20" width="120" height="70" />
      <rect x="-14" y="-10" width="30" height="100" />
      <rect x="104" y="-10" width="30" height="100" />
      <rect x="44" y="-40" width="34" height="130" />
      <path d="M-18 -10 L1 -40 L20 -10Z M100 -10 L119 -40 L138 -10Z M40 -40 L61 -78 L82 -40Z" />
      {#each [0, 12, 24, 36, 48, 60, 72, 84, 96, 108] as x}<rect x={x} y="12" width="7" height="9" />{/each}
      <rect x="57" y="-20" width="7" height="12" fill="#f4c86b" class="window" />
      <rect x="-3" y="20" width="6" height="10" fill="#f4c86b" class="window" style="animation-delay:1s" />
      <path d="M61 -78 v-22 l18 6 l-18 6" fill="#d9b45a" />
    </g>
    <ellipse cx="800" cy="690" rx="900" ry="28" fill="#c9b8e0" opacity=".1" filter="url(#fog)" class="mist mist2" />

    <!-- forest (east) -->
    {#each trees as t}
      <path d="M{t.x} {740 - t.h} L{t.x + 12} {744} L{t.x - 12} {744}Z" fill="#100c1c" />
    {/each}

    <!-- foreground with Eldermere lights -->
    <path d="M0 790 Q400 740 800 770 T1600 760 L1600 900 L0 900Z" fill="#0b0814" />
    {#each lights as l, i}
      <rect x={l.x} y={l.y} width="4" height="5" fill="#f4c86b" class="window" style="animation-delay:{(i % 7) * 0.7}s" />
    {/each}
    <path d="M0 860 Q500 820 900 850 T1600 840 L1600 900 L0 900Z" fill="#07050d" />
  </svg>

  <div class="veil"></div>

  <div class="content container">
    <p class="eyebrow fade" style="--d:.1s">A campaign setting for D&amp;D 5e (2014)</p>
    <h1 class="fade" style="--d:.25s">Chronosys</h1>
    <p class="tagline fade" style="--d:.45s">{tagline}</p>
    <blockquote class="fade" style="--d:.65s">“{openingQuote}”</blockquote>
    <div class="cta fade" style="--d:.85s">
      <a class="btn btn-primary" href="#world">Enter the World</a>
      <a class="btn btn-ghost" href="#species">Meet the Species</a>
    </div>
  </div>

  <a href="#world" class="scroll-hint" aria-label="Scroll to explore">
    <span></span>
  </a>
</section>

<style>
  .hero {
    min-height: 100svh;
    display: grid;
    place-items: center;
    padding: 110px 0 90px;
    overflow: hidden;
    isolation: isolate;
  }
  .scene { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -2; }
  .veil {
    position: absolute; inset: 0; z-index: -1;
    background: radial-gradient(ellipse at 50% 42%, rgba(7, 6, 12, 0.15), rgba(7, 6, 12, 0.55) 70%),
      linear-gradient(180deg, transparent 70%, var(--night));
  }
  .content { text-align: center; }
  h1 {
    font-size: clamp(2.1rem, 11vw, 9rem);
    font-weight: 900;
    letter-spacing: 0.08em;
    margin: 12px 0 4px;
    background: linear-gradient(180deg, #fff3cf 10%, #e8c66e 55%, #a8812f);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 4px 30px rgba(217, 180, 90, 0.35));
    text-transform: uppercase;
  }
  @media (max-width: 520px) { h1 { letter-spacing: 0.03em; } }
  .tagline {
    font-family: var(--display);
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--parchment);
    font-size: clamp(0.85rem, 2.4vw, 1.25rem);
  }
  blockquote {
    max-width: 640px;
    margin: 28px auto 36px;
    font-style: italic;
    font-size: clamp(1.15rem, 2.6vw, 1.5rem);
    color: #ddd0b4;
    text-shadow: 0 2px 12px #000;
  }
  .cta { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

  .fade { opacity: 0; transform: translateY(16px); animation: rise 1s ease forwards; animation-delay: var(--d); }
  @keyframes rise { to { opacity: 1; transform: none; } }

  .twinkle { animation: twinkle 4s ease-in-out infinite; }
  @keyframes twinkle { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }

  .spin-slow { animation: spin 240s linear infinite; }
  .spin-rev { animation: spin 160s linear infinite reverse; }
  .tick { transform-origin: 0 0; animation: stutter 4s steps(1) infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes stutter { 0% { transform: rotate(0); } 50% { transform: rotate(6deg); } 75% { transform: rotate(-4deg); } }

  .crack { animation: pulse 3.5s ease-in-out infinite; }
  @keyframes pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }

  .shard { transform-box: fill-box; animation: float 7s ease-in-out infinite; }
  @keyframes float { 0%, 100% { translate: 0 0; rotate: 0deg; } 50% { translate: 0 -18px; rotate: 12deg; } }

  .mist { animation: mist 18s ease-in-out infinite alternate; }
  .mist2 { animation-duration: 24s; }
  @keyframes mist { from { transform: translateX(-120px); } to { transform: translateX(120px); } }

  .window { animation: flick 3s ease-in-out infinite; }
  @keyframes flick { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }

  .scroll-hint {
    position: absolute; bottom: 26px; left: 50%; translate: -50% 0;
    width: 26px; height: 42px; border: 2px solid var(--gold); border-radius: 14px; opacity: 0.7;
  }
  .scroll-hint span {
    position: absolute; left: 50%; top: 8px; width: 4px; height: 8px; margin-left: -2px;
    background: var(--gold); border-radius: 2px; animation: wheel 1.8s ease-in-out infinite;
  }
  @keyframes wheel { 0% { opacity: 0; transform: translateY(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translateY(14px); } }
</style>
