<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { factions, gods, magic, artifactsText, secrets } from '../data/world.js';

  let unsealed = $state(false);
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

<section id="magic">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">Magic in Chronosys</span>
      <h2 class="section-title">The Four Currents</h2>
    </div>
    <div class="magic">
      {#each magic as m, i}
        <article class="card school" class:rare={m.rare} use:reveal={i * 90}>
          <span class="mi"><Icon name={m.icon} size={32} /></span>
          <h3>{m.name} {#if m.rare}<span class="chip rare-chip">Rare</span>{/if}</h3>
          <p>{m.text}</p>
        </article>
      {/each}
    </div>

    <div class="artifacts card" use:reveal>
      <svg viewBox="0 0 120 120" aria-hidden="true" class="relic">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#d9b45a" stroke-opacity=".4" />
        <path d="M60 18 L96 60 L60 102 L24 60Z" fill="rgba(127,211,230,.12)" stroke="#7fd3e6" stroke-width="2" />
        <path d="M60 34 L80 60 L60 86 L40 60Z" fill="none" stroke="#d9b45a" stroke-width="1.5" />
        <circle cx="60" cy="60" r="7" fill="#7fd3e6" class="core" />
      </svg>
      <div>
        <span class="eyebrow">Artifacts</span>
        <h3>Relics of the Architects</h3>
        <p>{artifactsText}</p>
      </div>
    </div>

    <div class="secrets" class:unsealed use:reveal>
      <div class="seal-head">
        <span class="lock"><Icon name={unsealed ? 'unlock' : 'lock'} size={26} /></span>
        <div>
          <h3>Dungeon Master Secrets</h3>
          <p>DM-only material. Do not share with players until the time is right.</p>
        </div>
        <button class="btn {unsealed ? 'btn-ghost' : 'btn-primary'}" onclick={() => (unsealed = !unsealed)} aria-expanded={unsealed} aria-controls="secret-list">
          {unsealed ? 'Reseal' : 'Break the Seal'}
        </button>
      </div>
      <div id="secret-list" class="secret-list" aria-hidden={!unsealed} inert={!unsealed}>
        {#each secrets as s}
          <article>
            <h4>{s.name}</h4>
            <p>{s.text}</p>
          </article>
        {/each}
      </div>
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

  .magic { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .school { transition: transform 0.3s; }
  .school:hover { transform: translateY(-4px); }
  .mi { color: var(--gold); }
  .school h3 { font-size: 1.25rem; margin-top: 12px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .school p { margin: 0; color: var(--muted); font-size: 1.08rem; line-height: 1.45; }
  .rare { border-color: rgba(127, 211, 230, 0.55); background: linear-gradient(160deg, rgba(127, 211, 230, 0.12), var(--panel)); box-shadow: 0 0 40px rgba(127, 211, 230, 0.12); }
  .rare .mi, .rare h3 { color: var(--arcane); }
  .rare-chip { font-size: 0.7rem; color: var(--arcane); border-color: rgba(127, 211, 230, 0.4); background: rgba(127, 211, 230, 0.08); font-family: var(--display); letter-spacing: 0.1em; }

  .artifacts { display: grid; grid-template-columns: 120px 1fr; gap: 28px; align-items: center; margin-top: 28px; }
  .artifacts h3 { font-size: 1.5rem; margin-top: 8px; }
  .artifacts p { margin: 0; color: #d8ceb8; }
  .relic { animation: bob 5s ease-in-out infinite; }
  .core { animation: glow 2.4s ease-in-out infinite; }
  @keyframes bob { 50% { transform: translateY(-6px); } }
  @keyframes glow { 50% { opacity: 0.4; } }

  .secrets { margin-top: 28px; border-radius: var(--radius); border: 1px dashed rgba(224, 112, 90, 0.6); background: repeating-linear-gradient(45deg, rgba(224, 112, 90, 0.04) 0 12px, transparent 12px 24px), var(--panel); padding: 24px; }
  .seal-head { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
  .seal-head > div { flex: 1; min-width: 220px; }
  .seal-head h3 { margin: 0 0 2px; font-size: 1.35rem; color: var(--ember); }
  .seal-head p { margin: 0; color: var(--muted); }
  .lock { color: var(--ember); width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(224, 112, 90, 0.5); background: rgba(224, 112, 90, 0.1); }
  .secret-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; margin-top: 20px; filter: blur(8px); opacity: 0.35; user-select: none; max-height: 120px; overflow: hidden; transition: filter 0.6s, opacity 0.6s, max-height 0.6s; }
  .unsealed .secret-list { filter: none; opacity: 1; user-select: auto; max-height: 1200px; }
  .secret-list article { padding: 16px; border-radius: 12px; background: rgba(0, 0, 0, 0.3); border: 1px solid rgba(224, 112, 90, 0.3); }
  .secret-list h4 { color: var(--parchment); font-size: 1.05rem; }
  .secret-list p { margin: 0; color: var(--muted); font-size: 1.05rem; line-height: 1.45; }

  @media (max-width: 960px) {
    .magic { grid-template-columns: 1fr 1fr; }
    .gods { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 560px) {
    .magic, .gods { grid-template-columns: 1fr; }
    .artifacts { grid-template-columns: 1fr; justify-items: center; text-align: center; }
    .faction { padding-left: 24px; padding-top: 120px; }
    .banner { left: 24px; }
    .emblem { left: 44px; }
  }
</style>
