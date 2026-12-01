<script>
  import { i18n } from '../i18n.svelte.js';

  // Glowing motes drifting over the painting. Seeded so they're identical each load.
  function rng(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }
  const r = rng(7);
  const motes = Array.from({ length: 28 }, () => ({
    x: r() * 100,
    y: 30 + r() * 70,
    s: 2 + r() * 3,
    d: r() * 10,
    t: 9 + r() * 10
  }));
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
</script>

<section class="hero" id="top">
  <div class="bg" aria-hidden="true"></div>
  <div class="veil" aria-hidden="true"></div>
  <div class="motes" aria-hidden="true">
    {#each motes as m}
      <span style="left:{m.x}%;top:{m.y}%;width:{m.s}px;height:{m.s}px;animation-delay:-{m.d}s;animation-duration:{m.t}s"></span>
    {/each}
  </div>

  <div class="content">
    <p class="eyebrow kicker fade" style="--d:.05s">{i18n.t.heroEyebrow}</p>
    <div class="title-wrap fade" style="--d:.15s">
      <!-- hourglass-and-dial emblem behind the wordmark -->
      <svg class="emblem" viewBox="-200 -200 400 400" aria-hidden="true">
        <circle r="172" fill="rgba(8, 8, 22, 0.35)" />
        <g class="spin">
          <circle r="170" fill="none" stroke="#f1d58d" stroke-opacity=".9" stroke-width="2.5" />
          <circle r="160" fill="none" stroke="#e8c66e" stroke-opacity=".55" stroke-width="1" />
          {#each Array(60) as _, i}
            {@const a = (i / 60) * Math.PI * 2}
            <line x1={Math.cos(a) * 160} y1={Math.sin(a) * 160} x2={Math.cos(a) * (i % 5 ? 153 : 144)} y2={Math.sin(a) * (i % 5 ? 153 : 144)} stroke="#f1d58d" stroke-opacity={i % 5 ? 0.5 : 0.95} stroke-width={i % 5 ? 1 : 2.2} />
          {/each}
          {#each numerals as n, i}
            {@const a = (i / 12) * Math.PI * 2 - Math.PI / 2}
            <text x={Math.cos(a) * 124} y={Math.sin(a) * 124 + 7} text-anchor="middle" fill="#f6dc92" fill-opacity=".9" font-family="Cinzel, serif" font-weight="700" font-size="20">{n}</text>
          {/each}
        </g>
        <g class="spin-rev">
          <circle r="100" fill="none" stroke="#e8c66e" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="3 7" />
          <circle r="92" fill="none" stroke="#e8c66e" stroke-opacity=".35" stroke-width="1" />
        </g>
        <path d="M0 -198 L10 -176 L0 -166 L-10 -176Z" fill="#f4d98b" />
        <g stroke="#e8c66e" stroke-width="3" fill="none" opacity=".6">
          <path d="M-30 -70 H30 M-30 70 H30" stroke-linecap="round" />
          <path d="M-24 -70 C-24 -20 24 -20 0 0 C-24 20 -24 70 -24 70 M24 -70 C24 -20 -24 -20 0 0 C24 20 24 70 24 70" stroke-width="2" />
        </g>
        <path d="M-14 50 Q0 30 14 50 L18 66 H-18Z" fill="#f4d98b" opacity=".6" />
      </svg>
      <h1>Chronosys</h1>
    </div>

    <p class="tagline fade" style="--d:.35s">{i18n.w.tagline}</p>
    <div class="ornament fade" style="--d:.45s" aria-hidden="true">✦</div>
    <blockquote class="fade" style="--d:.6s">“{i18n.w.openingQuote}”</blockquote>
    <div class="cta fade" style="--d:.8s">
      <a class="btn-plaque" href="#world">{i18n.t.enterWorld} <span aria-hidden="true">›</span></a>
      <a class="btn-plaque dark" href="./species.html">{i18n.t.meetSpecies}</a>
    </div>
  </div>

  <a href="#world" class="scroll-hint" aria-label={i18n.t.scrollHint}>
    <span class="mouse"><span></span></span>
    <svg viewBox="0 0 20 10" width="18" aria-hidden="true"><path d="M2 2l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
  </a>
</section>

<style>
  .hero {
    min-height: 100svh;
    display: grid;
    align-items: center;
    padding: 88px 0 80px;
    overflow: hidden;
    isolation: isolate;
    position: relative;
  }
  .bg {
    position: absolute; inset: -2%; z-index: -3;
    background: #1a1530 url('/hero.webp') 50% 100% / cover no-repeat;
    animation: drift 40s ease-in-out infinite alternate;
  }
  @keyframes drift { from { transform: scale(1.02); } to { transform: scale(1.05) translateX(-0.6%); } }

  /* Dark gradient pooled behind the centred copy so the gold title reads
     against the bright sky; fades into the page at top and bottom. */
  .veil {
    position: absolute; inset: 0; z-index: -2;
    background:
      radial-gradient(ellipse 42% 50% at 50% 54%, rgba(6, 6, 18, 0.8) 0%, rgba(6, 6, 18, 0.6) 50%, rgba(6, 6, 18, 0.18) 82%, transparent 100%),
      linear-gradient(180deg, rgba(8, 7, 14, 0.6) 0%, transparent 18%, transparent 78%, var(--night) 100%);
  }

  .motes { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
  .motes span {
    position: absolute; border-radius: 50%;
    background: #ffe7a3; box-shadow: 0 0 8px 2px rgba(255, 214, 120, 0.7);
    opacity: 0; animation: mote linear infinite;
  }
  @keyframes mote {
    0% { opacity: 0; transform: translate(0, 0); }
    15% { opacity: 0.9; }
    85% { opacity: 0.6; }
    100% { opacity: 0; transform: translate(40px, -160px); }
  }

  .content {
    width: min(680px, 100% - 32px);
    margin-inline: auto;
    text-align: center;
  }

  .title-wrap { --clock: clamp(220px, 23vw, 330px); position: relative; display: grid; place-items: center; min-height: var(--clock); margin: 8px 0 10px; }
  .emblem {
    position: absolute; top: 50%; translate: 0 -50%; width: var(--clock); height: auto; z-index: -1;
    filter: drop-shadow(0 0 6px rgba(255, 214, 120, 0.55)) drop-shadow(0 0 22px rgba(217, 180, 90, 0.35));
  }
  .spin { animation: spin 120s linear infinite; transform-origin: 0 0; }
  .spin-rev { animation: spin 80s linear infinite reverse; transform-origin: 0 0; }
  @keyframes spin { to { transform: rotate(360deg); } }

  h1 {
    margin: 0;
    padding: 0;
    font-size: clamp(2.8rem, 8.5vw, 6.6rem);
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 1;
    background: linear-gradient(180deg, #fffaea 0%, #ffe6a3 35%, #e2b45c 65%, #b07f34 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 2px 0 #2a1808) drop-shadow(0 0 2px #000) drop-shadow(0 0 28px rgba(255, 210, 120, 0.45)) drop-shadow(0 8px 28px rgba(0, 0, 0, 0.85));
  }
  .tagline {
    font-family: var(--display);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #e9d9b0;
    font-size: clamp(0.85rem, 2.2vw, 1.3rem);
    margin: 0 0 10px;
    text-shadow: 0 2px 10px #000;
  }
  .ornament { font-size: 0.8rem; }
  blockquote {
    max-width: 460px;
    margin: 12px auto 22px;
    font-style: italic;
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    line-height: 1.45;
    color: #efe3c6;
    text-shadow: 0 2px 12px #000;
  }
  .cta { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
  .kicker { font-size: 0.68rem; margin: 0; text-shadow: 0 1px 6px #000; }

  .fade { opacity: 0; transform: translateY(16px); animation: rise 1s ease forwards; animation-delay: var(--d); }
  @keyframes rise { to { opacity: 1; transform: none; } }

  .scroll-hint {
    position: absolute; bottom: 22px; left: 50%; translate: -50% 0;
    display: grid; justify-items: center; gap: 6px; color: var(--gold); opacity: 0.8;
  }
  .mouse { position: relative; width: 24px; height: 38px; border: 1.5px solid currentColor; border-radius: 12px; }
  .mouse span {
    position: absolute; left: 50%; top: 7px; width: 3px; height: 7px; margin-left: -1.5px;
    background: currentColor; border-radius: 2px; animation: wheel 1.8s ease-in-out infinite;
  }
  @keyframes wheel { 0% { opacity: 0; transform: translateY(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translateY(12px); } }

  @media (max-width: 860px) {
    .bg { background-position: 58% 100%; }
    .veil {
      background:
        radial-gradient(ellipse 80% 55% at 50% 48%, rgba(10, 10, 26, 0.75), rgba(10, 10, 26, 0.35) 75%, transparent),
        linear-gradient(180deg, rgba(8, 7, 14, 0.55) 0%, transparent 18%, transparent 72%, var(--night) 100%);
    }
  }
</style>
