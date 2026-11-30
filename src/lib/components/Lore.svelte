<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { i18n } from '../i18n.svelte.js';

  // Sun rays for Aurelion's sigil: 16 alternating long/short spikes.
  const rays = Array.from({ length: 16 }, (_, k) => {
    const a = (k / 16) * Math.PI * 2;
    const r1 = 12.5, r2 = k % 2 ? 18 : 22.5, w = k % 2 ? 0.1 : 0.13;
    const p = (r, t) => `${(24 + Math.cos(t) * r).toFixed(2)},${(24 + Math.sin(t) * r).toFixed(2)}`;
    return `${p(r1, a - w)} ${p(r2, a)} ${p(r1, a + w)}`;
  });

</script>

<section id="factions">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.factionsEyebrow}</span>
      <h2 class="section-title">{i18n.t.factionsTitle}</h2>
      <p>{i18n.t.factionsIntro}</p>
    </div>
    <div class="factions">
      {#each i18n.w.factions as f, i}
        <article class="card faction" use:reveal={(i % 3) * 90}>
          <div class="crest" aria-hidden="true">
            <svg class="banner" viewBox="0 0 90 112">
              <defs>
                <linearGradient id="fgold{i}" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stop-color="#fff0c0" /><stop offset=".45" stop-color="#e2b45c" /><stop offset="1" stop-color="#8a6428" />
                </linearGradient>
                <radialGradient id="ffield{i}" cx="50%" cy="38%" r="70%">
                  <stop offset="0" stop-color="#4a3658" /><stop offset=".65" stop-color="#241a30" /><stop offset="1" stop-color="#120c18" />
                </radialGradient>
              </defs>
              <!-- hanging rod with finials -->
              <rect x="4" y="5" width="82" height="5" rx="2.5" fill="url(#fgold{i})" />
              <circle cx="4" cy="7.5" r="4" fill="url(#fgold{i})" /><circle cx="86" cy="7.5" r="4" fill="url(#fgold{i})" />
              <!-- banner body -->
              <path d="M11 10 H79 V84 L45 106 L11 84Z" fill="url(#fgold{i})" />
              <path d="M14.5 12 H75.5 V82 L45 101.5 L14.5 82Z" fill="url(#ffield{i})" />
              <path d="M19 16 H71 V79.5 L45 96 L19 79.5Z" fill="none" stroke="#e2b45c" stroke-opacity=".55" stroke-width="1" />
              <path d="M45 96 l4 5 -4 5 -4 -5z" fill="#f4d98b" />
              <circle cx="45" cy="50" r="21" fill="none" stroke="#e2b45c" stroke-opacity=".35" stroke-dasharray="2 4" />
            </svg>
            <span class="emblem"><Icon name={f.icon} size={26} stroke={1.8} /></span>
          </div>
          <h3>{f.name}</h3>
          <p>{f.text}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="gods" class="gods-sec">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.godsEyebrow}</span>
      <h2 class="section-title">{i18n.t.godsTitle}</h2>
      <p>{i18n.t.godsIntro}</p>
    </div>
    <div class="gods">
      {#each i18n.w.gods as g, i}
        <article class="god" style="--c:{g.color}" use:reveal={(i % 3) * 90}>
          <div class="medallion">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="var(--c)" stroke-opacity=".6" stroke-width="2" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--c)" stroke-opacity=".3" stroke-dasharray="2 5" class="spin" />
              {#each Array(12) as _, k}
                {@const a = (k / 12) * Math.PI * 2}
                <circle cx={50 + Math.cos(a) * 46} cy={50 + Math.sin(a) * 46} r="2" fill="var(--c)" />
              {/each}
            </svg>
            <span class="sym">
              <svg viewBox="0 0 48 48" width="66" height="66" aria-hidden="true">
                <defs>
                  <linearGradient id="gsh{i}" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#fff" stop-opacity=".55" /><stop offset=".5" stop-color="#fff" stop-opacity="0" />
                  </linearGradient>
                </defs>
                <g fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                  {#if g.symbol === 'sun'}
                    {#each rays as pts}<polygon points={pts} stroke="none" />{/each}
                    <circle cx="24" cy="24" r="10.5" fill="none" stroke-width="1.3" />
                    <circle cx="24" cy="24" r="7.5" stroke="none" />
                    <circle cx="24" cy="24" r="7.5" fill="url(#gsh{i})" stroke="none" />
                  {:else if g.symbol === 'wheat'}
                    <path d="M24 45 V8" fill="none" stroke-width="1.6" />
                    {#each [13, 19, 25, 31] as y}
                      <ellipse cx="20" cy={y} rx="2.8" ry="5.4" transform="rotate(-32 20 {y})" stroke="none" />
                      <ellipse cx="28" cy={y} rx="2.8" ry="5.4" transform="rotate(32 28 {y})" stroke="none" />
                    {/each}
                    <ellipse cx="24" cy="7.5" rx="2.5" ry="5" stroke="none" />
                    <path d="M24 40 C17 40 11 36 8.5 30 C15 30 20 33 24 37Z" stroke="none" />
                    <path d="M24 40 C31 40 37 36 39.5 30 C33 30 28 33 24 37Z" stroke="none" />
                    <path d="M14 22 L24 8 L34 22" fill="url(#gsh{i})" stroke="none" />
                  {:else if g.symbol === 'gate'}
                    <path d="M9 41 V22 a15 15 0 0 1 30 0 V41 h-6.5 V23 a8.5 8.5 0 0 0 -17 0 V41Z" stroke="none" />
                    <path d="M21.5 5.5 h5 l1.2 5.5 h-7.4Z" stroke="none" />
                    <rect x="6" y="41" width="36" height="3" rx="1" stroke="none" />
                    <rect x="9" y="37" width="30" height="1.6" stroke="none" opacity=".6" />
                    <path d="M24 26.5 l1.6 3.4 3.4 1.6 -3.4 1.6 -1.6 3.4 -1.6 -3.4 -3.4 -1.6 3.4 -1.6Z" stroke="none" />
                    <path d="M9 22 a15 15 0 0 1 30 0" fill="none" stroke="url(#gsh{i})" stroke-width="3" />
                  {:else if g.symbol === 'bolt'}
                    <path d="M28 3 L11 27 H22 L17.5 45 L37.5 18.5 H26 L31.5 3Z" stroke="none" />
                    <path d="M28 3 L11 27 H22 L26 18.5 H26 L31.5 3Z" fill="url(#gsh{i})" stroke="none" />
                    <path d="M5 16 a9 9 0 0 1 11 -7" fill="none" stroke-width="1.6" />
                    <path d="M43 32 a9 9 0 0 1 -9 9" fill="none" stroke-width="1.6" />
                    <path d="M7 21 a5 5 0 0 1 5 -4" fill="none" stroke-width="1.2" opacity=".7" />
                  {:else if g.symbol === 'eye'}
                    {#each [-60, -30, 0, 30, 60] as d}
                      <line x1="24" y1="9" x2="24" y2="4" transform="rotate({d} 24 24)" stroke-width="1.6" />
                    {/each}
                    <path d="M3 25 C11 13 37 13 45 25 C37 37 11 37 3 25Z" fill="none" stroke-width="2.2" />
                    <circle cx="24" cy="25" r="7.5" stroke="none" />
                    <circle cx="24" cy="25" r="3.2" fill="#120c18" stroke="none" />
                    <circle cx="26.4" cy="22.6" r="1.6" fill="#fff" stroke="none" />
                    <path d="M7 25 C14 17 34 17 41 25" fill="none" stroke="url(#gsh{i})" stroke-width="2" />
                  {:else if g.symbol === 'sword'}
                    <path d="M12 41 Q5 28 12 14" fill="none" stroke-width="1.5" />
                    <path d="M36 41 Q43 28 36 14" fill="none" stroke-width="1.5" />
                    {#each [20, 27, 34] as y}
                      <ellipse cx="9.6" cy={y} rx="1.6" ry="3" transform="rotate(-25 9.6 {y})" stroke="none" />
                      <ellipse cx="38.4" cy={y} rx="1.6" ry="3" transform="rotate(25 38.4 {y})" stroke="none" />
                    {/each}
                    <path d="M24 3 L27.6 9.5 V31 H20.4 V9.5Z" stroke="none" />
                    <path d="M24 10 V29.5" fill="none" stroke="#120c18" stroke-opacity=".55" stroke-width="1.2" />
                    <path d="M13 31 H35 l-2.2 3.6 H15.2Z" stroke="none" />
                    <rect x="22" y="34.6" width="4" height="6.4" rx="1" stroke="none" />
                    <circle cx="24" cy="43.4" r="2.8" stroke="none" />
                    <path d="M24 3 L27.6 9.5 V20 H24Z" fill="url(#gsh{i})" stroke="none" />
                  {/if}
                </g>
              </svg>
            </span>
          </div>
          <h3>{g.name}</h3>
          <p>{g.domain}</p>
        </article>
      {/each}
    </div>
  </div>
</section>


<style>
  .factions { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px; }
  .faction { position: relative; padding: 28px 24px 24px 118px; min-height: 180px; transition: transform 0.3s, border-color 0.3s; }
  .faction:hover { transform: translateY(-4px); border-color: var(--gold); }
  .crest {
    position: absolute; left: 20px; top: 16px; width: 78px; height: 97px;
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 10px rgba(217, 180, 90, 0.18));
    transition: transform 0.35s, filter 0.35s;
  }
  .faction:hover .crest { transform: translateY(-3px) rotate(-2deg); filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.6)) drop-shadow(0 0 16px rgba(217, 180, 90, 0.4)); }
  .banner { display: block; width: 100%; height: 100%; }
  .emblem :global(svg) { display: block; }
  .emblem {
    position: absolute; left: 50%; top: 44.64%; translate: -50% -50%;
    display: grid; place-items: center; width: 26px; height: 26px; line-height: 0;
    color: #ffe7a3; filter: drop-shadow(0 0 6px rgba(255, 214, 120, 0.7));
  }
  .faction h3 { font-size: 1.2rem; }
  .faction p { margin: 0; color: var(--muted); font-size: 1.08rem; line-height: 1.45; }

  .gods-sec { background: radial-gradient(ellipse at center, rgba(217, 180, 90, 0.07), transparent 70%); }
  .gods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px 18px; }
  .god { text-align: center; padding: 12px; }
  .medallion { position: relative; width: 150px; height: 150px; margin: 0 auto 14px; display: grid; place-items: center; transition: transform 0.4s; }
  .god:hover .medallion { transform: scale(1.06); }
  .medallion > svg { position: absolute; inset: 0; }
  .medallion::before { content: ''; position: absolute; inset: 22px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--c) 35%, transparent), transparent 70%); filter: blur(6px); }
  .sym { color: var(--c); position: relative; line-height: 0; filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 10px var(--c)); }
  .spin { transform-origin: 50px 50px; animation: spin 40s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .god h3 { font-size: 1.5rem; margin-bottom: 4px; color: var(--c); }
  .god p { color: var(--muted); font-style: italic; margin: 0; }


  @media (max-width: 960px) {
    .gods { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 640px) {
    .factions { grid-template-columns: 1fr 1fr; gap: 12px; }
    .faction { padding: 108px 12px 16px; min-height: 0; text-align: center; }
    .crest { left: 50%; top: 12px; width: 70px; height: 87px; margin-left: -35px; }
    .faction h3 { font-size: 0.98rem; }
    .faction p { font-size: 0.92rem; line-height: 1.35; }
    .gods { gap: 18px 10px; }
    .god { padding: 4px; }
    .medallion { width: 110px; height: 110px; }
    .god h3 { font-size: 1.2rem; }
    .god p { font-size: 0.95rem; }
  }
</style>
