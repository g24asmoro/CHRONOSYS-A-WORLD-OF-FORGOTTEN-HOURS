<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { i18n } from '../i18n.svelte.js';
</script>

<section id="world">
  <div class="container parchment">
    <svg class="dial" viewBox="-100 -100 200 200" aria-hidden="true">
      <circle r="96" fill="none" stroke="currentColor" stroke-width="2" />
      <circle r="84" fill="none" stroke="currentColor" stroke-width=".6" />
      {#each ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'] as n, i}
        {@const a = (i / 12) * Math.PI * 2 - Math.PI / 2}
        <text x={Math.cos(a) * 70} y={Math.sin(a) * 70 + 5} text-anchor="middle" fill="currentColor" font-family="Cinzel, serif" font-size="14">{n}</text>
      {/each}
      <path d="M0 0 L-18 -52 M0 0 L44 18" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      <circle r="4" fill="currentColor" />
    </svg>
  <div class="about">
    <div use:reveal>
      <span class="eyebrow">{i18n.t.aboutEyebrow}</span>
      <h2 class="section-title">{i18n.t.aboutTitle}</h2>
      {#each i18n.w.about as p, i}
        <p class:lead={i === 0}>{p}</p>
      {/each}
    </div>
    <div class="anomalies">
      {#each i18n.w.anomalies as a, i}
        <article class="card anomaly" use:reveal={i * 100}>
          <span class="ic"><Icon name={a.icon} size={28} /></span>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
        </article>
      {/each}
    </div>
  </div>
  </div>
</section>

<section id="history" class="history">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">{i18n.t.historyEyebrow}</span>
      <h2 class="section-title">{i18n.t.historyTitle}</h2>
      <p>{i18n.t.historyIntro}</p>
    </div>

    <ol class="timeline">
      {#each i18n.w.eras as era, i}
        <li use:reveal={i * 80}>
          <div class="marker"><span>{era.numeral}</span></div>
          <article class="card">
            <h3>{era.name}</h3>
            <p>{era.text}</p>
          </article>
        </li>
      {/each}
    </ol>
  </div>
</section>

<style>
  .parchment {
    position: relative; overflow: hidden;
    padding: clamp(28px, 5vw, 56px);
    color: #3b2a18;
    background:
      radial-gradient(ellipse at 15% 20%, rgba(255, 250, 230, 0.55), transparent 55%),
      radial-gradient(ellipse at 85% 90%, rgba(150, 100, 40, 0.28), transparent 60%),
      radial-gradient(ellipse at 50% 50%, #f0dfb8, #dcc28f 75%, #c6a46a);
    border-radius: 4px;
    box-shadow: inset 0 0 60px rgba(110, 70, 20, 0.45), inset 0 0 0 1px rgba(110, 70, 20, 0.35), 0 20px 60px rgba(0, 0, 0, 0.55);
    clip-path: polygon(0 1.5%, 6% 0, 18% 1%, 33% 0, 52% 1.2%, 70% 0, 86% 1%, 100% 0, 99.4% 30%, 100% 62%, 99.2% 100%, 80% 98.8%, 61% 100%, 40% 99%, 22% 100%, 4% 98.8%, 0 100%, .6% 66%, 0 33%);
  }
  .dial { position: absolute; right: -90px; bottom: -110px; width: 380px; color: #7a5424; opacity: 0.16; pointer-events: none; }
  .parchment :global(.eyebrow) { color: #8a5a1e; }
  .parchment :global(.eyebrow::before), .parchment :global(.eyebrow::after) { background: #8a5a1e; }
  .parchment h2 { color: #2e1f10; }
  .parchment p { color: #4a3620; }
  .about { position: relative; display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; align-items: center; }
  .parchment .lead { font-size: 1.35rem; color: #2e1f10; }
  .lead::first-letter {
    float: left; font-family: var(--display); font-size: 4.2rem; line-height: 0.8;
    padding: 6px 10px 0 0; color: #8a5a1e;
  }
  .anomalies { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .anomaly {
    position: relative;
    padding: 22px;
    border-radius: 12px;
    background: linear-gradient(160deg, #fbf3dc 0%, #f1e2bd 55%, #e6d1a2 100%);
    border: 1px solid #b08a4a;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.85),
      inset 0 0 0 4px rgba(255, 250, 235, 0.35),
      inset 0 0 0 5px rgba(160, 115, 50, 0.28),
      0 1px 2px rgba(60, 35, 10, 0.35),
      0 6px 14px rgba(70, 40, 10, 0.28),
      0 18px 34px -10px rgba(60, 35, 10, 0.45);
    backdrop-filter: none;
    transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  }
  .anomaly:hover {
    transform: translateY(-4px);
    border-color: #8a5a1e;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.85),
      inset 0 0 0 4px rgba(255, 250, 235, 0.35),
      inset 0 0 0 5px rgba(160, 115, 50, 0.4),
      0 2px 4px rgba(60, 35, 10, 0.35),
      0 12px 24px rgba(70, 40, 10, 0.32),
      0 28px 44px -12px rgba(60, 35, 10, 0.5);
  }
  .anomaly h3 { font-size: 1.05rem; margin: 14px 0 6px; color: #2a1a0b; letter-spacing: 0.03em; }
  .parchment .anomaly p { margin: 0; color: #4f3a22; font-size: 1.08rem; line-height: 1.45; }
  .parchment .ic {
    color: #f6dc92;
    background: radial-gradient(circle at 35% 30%, #4a3652, #1c1420 70%);
    border: 1.5px solid #c99a45;
    box-shadow: 0 0 0 3px rgba(201, 154, 69, 0.22), 0 4px 10px rgba(40, 20, 5, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.15);
  }
  .ic { display: inline-grid; place-items: center; width: 50px; height: 50px; border-radius: 50%; color: var(--arcane); background: rgba(127, 211, 230, 0.1); border: 1px solid rgba(127, 211, 230, 0.35); }

  .history { background: linear-gradient(180deg, transparent, rgba(20, 16, 31, 0.8) 20%, rgba(20, 16, 31, 0.8) 80%, transparent); }
  .timeline { list-style: none; padding: 0; margin: 0 auto; max-width: 860px; position: relative; }
  .timeline::before {
    content: ''; position: absolute; left: 31px; top: 10px; bottom: 10px; width: 2px;
    background: linear-gradient(180deg, transparent, var(--gold) 6%, var(--gold) 94%, transparent);
    opacity: 0.5;
  }
  .timeline li { display: grid; grid-template-columns: 64px 1fr; gap: 24px; margin-bottom: 28px; }
  .marker {
    width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center;
    background: var(--panel-solid); border: 2px solid var(--gold); position: relative; z-index: 1;
    font-family: var(--display); color: var(--gold-2); font-size: 1.15rem;
    box-shadow: 0 0 0 6px var(--night);
  }
  .timeline h3 { font-size: 1.4rem; }
  .timeline p { margin: 0; color: #d8ceb8; }

  @media (max-width: 900px) {
    .about { grid-template-columns: 1fr; gap: 32px; }
  }
  @media (max-width: 520px) {
    .anomalies { gap: 10px; }
    .anomaly { padding: 14px 12px; }
    .anomaly h3 { font-size: 0.9rem; }
    .parchment .anomaly p { font-size: 0.95rem; line-height: 1.35; }
    .ic { width: 40px; height: 40px; }
    .timeline li { grid-template-columns: 48px 1fr; gap: 14px; }
    .marker { width: 48px; height: 48px; font-size: 0.95rem; }
    .timeline::before { left: 23px; }
  }
</style>
