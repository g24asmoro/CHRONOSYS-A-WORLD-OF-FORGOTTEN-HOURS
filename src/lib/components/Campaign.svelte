<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { themes, campaign, closing } from '../data/world.js';

  let showTop = $state(false);
  $effect(() => {
    const f = () => (showTop = window.scrollY > 900);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  });
</script>

<section id="campaign">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">Adventure Themes</span>
      <h2 class="section-title">Roads Worth Walking</h2>
      <p>Adventurers' reputation grows through their actions, choices, and relationships. Journeys may involve weather, logistics, rumors, and decisions that shape the world.</p>
    </div>
    <div class="themes">
      {#each themes as [t, d], i}
        <div class="theme" use:reveal={(i % 4) * 60}>
          <span class="n">{['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i]}</span>
          <strong>{t}</strong>
          <span class="d">{d}</span>
        </div>
      {/each}
    </div>

    <article class="seed" use:reveal>
      <div class="seed-art" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="86" fill="none" stroke="#d9b45a" stroke-width="3" />
          <circle cx="100" cy="100" r="74" fill="none" stroke="#d9b45a" stroke-opacity=".35" stroke-dasharray="3 6" />
          {#each Array(12) as _, i}
            {@const a = (i / 12) * Math.PI * 2}
            <line x1={100 + Math.cos(a) * 64} y1={100 + Math.sin(a) * 64} x2={100 + Math.cos(a) * 74} y2={100 + Math.sin(a) * 74} stroke="#d9b45a" stroke-width={i % 3 ? 2 : 4} opacity={i === 4 ? 0.1 : 1} />
          {/each}
          <path d="M100 100 L100 50" stroke="#f4d98b" stroke-width="5" stroke-linecap="round" />
          <path d="M100 100 L138 120" stroke="#f4d98b" stroke-width="3" stroke-linecap="round" class="lost" />
          <path d="M134 44 a70 70 0 0 1 28 36" stroke="#7fd3e6" stroke-width="10" fill="none" opacity=".5" class="gap" />
          <circle cx="100" cy="100" r="7" fill="#f4d98b" />
        </svg>
      </div>
      <div class="seed-body">
        <span class="eyebrow">Campaign Seed</span>
        <h2>{campaign.title}</h2>
        <dl>
          {#each campaign.facts as [k, v]}
            <div><dt>{k}</dt><dd>{v}</dd></div>
          {/each}
        </dl>
        {#each campaign.text as p}<p>{p}</p>{/each}
        <p class="soon"><Icon name="scroll" size={18} /> Encounters, dungeon maps, rewards, and the ending will arrive in a separate adventure guide.</p>
        <a class="btn btn-primary" href="#eldermere"><Icon name="dice" size={18} /> Begin in Eldermere</a>
      </div>
    </article>
  </div>
</section>

<footer>
  <div class="container">
    <h2>Chronosys</h2>
    <p class="tl">{closing.title}</p>
    <p class="cl">{closing.text}</p>
    <div class="divider">✦</div>
    <p class="fine">
      Chronosys is a homebrew campaign setting for Dungeons &amp; Dragons 5th Edition (2014). Race rules data from
      <a href="https://2014.5e.tools/races.html" target="_blank" rel="noopener">5e.tools</a>. Dungeons &amp; Dragons is a trademark of Wizards of the Coast. This is unofficial fan content.
    </p>
  </div>
</footer>

<a href="#top" class="to-top" class:show={showTop} aria-label="Back to top"><Icon name="up" size={20} /></a>

<style>
  .themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; margin-bottom: 56px; }
  .theme { display: grid; grid-template-columns: 44px 1fr; grid-template-rows: auto auto; column-gap: 12px; padding: 16px 18px; border-radius: 12px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.25); transition: border-color 0.2s, background 0.2s; }
  .theme:hover { border-color: var(--gold); background: rgba(217, 180, 90, 0.06); }
  .n { grid-row: span 2; font-family: var(--display); color: var(--gold); font-size: 1.1rem; align-self: center; text-align: center; }
  .theme strong { font-family: var(--display); font-size: 0.95rem; color: var(--parchment); }
  .d { color: var(--muted); font-size: 1.05rem; line-height: 1.35; }

  .seed {
    display: grid; grid-template-columns: 260px 1fr; gap: 40px; align-items: center;
    padding: 40px; border-radius: 24px; border: 1px solid var(--gold);
    background: radial-gradient(circle at 15% 50%, rgba(127, 211, 230, 0.12), transparent 50%), linear-gradient(135deg, #241b33, #15111f);
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
  }
  .seed-art svg { width: 100%; height: auto; filter: drop-shadow(0 0 24px rgba(217, 180, 90, 0.3)); }
  .gap { animation: gap 3s ease-in-out infinite; }
  .lost { transform-origin: 100px 100px; animation: lost 6s steps(1) infinite; }
  @keyframes gap { 50% { opacity: 0.1; } }
  @keyframes lost { 0% { transform: rotate(0); } 40% { transform: rotate(30deg); } 41% { transform: rotate(-20deg); } 80% { transform: rotate(10deg); } }
  .seed h2 { font-size: clamp(2rem, 5vw, 3rem); margin: 8px 0 16px; }
  dl { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 20px; }
  dl div { padding: 6px 12px; border-radius: 10px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.3); }
  dt { font-family: var(--display); font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
  dd { margin: 0; font-weight: 600; }
  .seed-body p { color: #d8ceb8; }
  .soon { display: flex; gap: 10px; align-items: flex-start; font-style: italic; color: var(--muted) !important; }
  .soon :global(svg) { flex: none; margin-top: 4px; color: var(--gold); }

  footer { padding: 90px 0 60px; text-align: center; border-top: 1px solid var(--line); background: linear-gradient(180deg, transparent, #050409); }
  footer h2 { font-size: clamp(2.2rem, 7vw, 4rem); letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); margin-bottom: 4px; }
  .tl { font-family: var(--display); letter-spacing: 0.2em; text-transform: uppercase; color: var(--parchment); }
  .cl { max-width: 620px; margin: 0 auto 28px; font-style: italic; font-size: 1.3rem; color: var(--muted); }
  .fine { font-size: 0.95rem; color: #8a816f; max-width: 700px; margin: 28px auto 0; }

  .to-top {
    position: fixed; right: 18px; bottom: 18px; z-index: 40; width: 46px; height: 46px; border-radius: 50%;
    display: grid; place-items: center; background: var(--gold); color: #1a1208; box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
    opacity: 0; pointer-events: none; transform: translateY(10px); transition: all 0.3s;
  }
  .to-top.show { opacity: 1; pointer-events: auto; transform: none; }

  @media (max-width: 820px) {
    .seed { grid-template-columns: 1fr; padding: 28px 20px; text-align: left; }
    .seed-art { max-width: 180px; margin: 0 auto; }
  }
</style>
