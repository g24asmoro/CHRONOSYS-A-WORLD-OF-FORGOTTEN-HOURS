<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { factions, gods } from '../data/world.js';

</script>

<section id="factions">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">Organizations &amp; Factions</span>
      <h2 class="section-title">Powers Behind the Kingdoms</h2>
      <p>Guilds, wardens, scholars, and shadows—each with its own idea of what Elarion should become.</p>
    </div>
    <div class="factions">
      {#each factions as f, i}
        <article class="card faction" class:veiled={f.name === 'The Veiled Hand'} use:reveal={(i % 3) * 90}>
          <svg class="banner" viewBox="0 0 80 100" aria-hidden="true">
            <path d="M6 4 H74 V80 L40 96 L6 80Z" fill="#2a1f3a" stroke="#d9b45a" stroke-width="2" />
            <path d="M12 10 H68 V76 L40 89 L12 76Z" fill="none" stroke="#d9b45a" stroke-opacity=".4" />
          </svg>
          <span class="emblem"><Icon name={f.icon} size={30} /></span>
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
      <span class="eyebrow">The Divine Six</span>
      <h2 class="section-title">Gods of Elarion</h2>
      <p>Six major deities worshiped across Elarion, whose names and traditions may vary by region.</p>
    </div>
    <div class="gods">
      {#each gods as g, i}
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
            <span class="sym"><Icon name={g.symbol} size={40} stroke={1.4} /></span>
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
  .faction { position: relative; padding: 28px 24px 24px 110px; min-height: 170px; transition: transform 0.3s, border-color 0.3s; }
  .faction:hover { transform: translateY(-4px); border-color: var(--gold); }
  .banner { position: absolute; left: 20px; top: 22px; width: 70px; }
  .emblem { position: absolute; left: 40px; top: 46px; color: var(--gold-2); }
  .faction h3 { font-size: 1.2rem; }
  .faction p { margin: 0; color: var(--muted); font-size: 1.08rem; line-height: 1.45; }
  .veiled { background: linear-gradient(135deg, rgba(0, 0, 0, 0.5), var(--panel)); }
  .veiled h3, .veiled p { filter: blur(0.4px); transition: filter 0.3s; }
  .veiled:hover h3, .veiled:hover p { filter: none; }

  .gods-sec { background: radial-gradient(ellipse at center, rgba(217, 180, 90, 0.07), transparent 70%); }
  .gods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px 18px; }
  .god { text-align: center; padding: 12px; }
  .medallion { position: relative; width: 150px; height: 150px; margin: 0 auto 14px; display: grid; place-items: center; transition: transform 0.4s; }
  .god:hover .medallion { transform: scale(1.06); }
  .medallion svg { position: absolute; inset: 0; }
  .medallion::before { content: ''; position: absolute; inset: 22px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--c) 35%, transparent), transparent 70%); filter: blur(6px); }
  .sym { color: var(--c); position: relative; filter: drop-shadow(0 0 10px var(--c)); }
  .spin { transform-origin: 50px 50px; animation: spin 40s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .god h3 { font-size: 1.5rem; margin-bottom: 4px; color: var(--c); }
  .god p { color: var(--muted); font-style: italic; margin: 0; }


  @media (max-width: 960px) {
    .gods { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 560px) {
    .gods { grid-template-columns: 1fr; }
    .faction { padding-left: 24px; padding-top: 120px; }
    .banner { left: 24px; }
    .emblem { left: 44px; }
  }
</style>
