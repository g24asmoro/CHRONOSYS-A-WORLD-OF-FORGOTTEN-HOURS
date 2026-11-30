<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { about, anomalies, eras } from '../data/world.js';
</script>

<section id="world">
  <div class="container about">
    <div use:reveal>
      <span class="eyebrow">About the World</span>
      <h2 class="section-title">Time Bears an Old Wound</h2>
      {#each about as p, i}
        <p class:lead={i === 0}>{p}</p>
      {/each}
    </div>
    <div class="anomalies">
      {#each anomalies as a, i}
        <article class="card anomaly" use:reveal={i * 100}>
          <span class="ic"><Icon name={a.icon} size={28} /></span>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="history" class="history">
  <div class="container">
    <div class="section-head" use:reveal>
      <span class="eyebrow">History of the World</span>
      <h2 class="section-title">Four Ages of Elarion</h2>
      <p>Records contradict one another. Some were lost, some censored—and some may have been deliberately altered.</p>
    </div>

    <ol class="timeline">
      {#each eras as era, i}
        <li class:sundering={era.id === 'sundering'} use:reveal={i * 80}>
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
  .about { display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; align-items: center; }
  .lead { font-size: 1.35rem; color: var(--parchment); }
  .lead::first-letter {
    float: left; font-family: var(--display); font-size: 4.2rem; line-height: 0.8;
    padding: 6px 10px 0 0; color: var(--gold);
  }
  .anomalies { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .anomaly { padding: 22px; transition: transform 0.3s, border-color 0.3s; }
  .anomaly:hover { transform: translateY(-4px); border-color: var(--arcane); }
  .anomaly h3 { font-size: 1.05rem; margin: 12px 0 6px; }
  .anomaly p { margin: 0; color: var(--muted); font-size: 1.08rem; line-height: 1.45; }
  .ic { display: inline-grid; place-items: center; width: 50px; height: 50px; border-radius: 50%; color: var(--arcane); background: rgba(127, 211, 230, 0.1); border: 1px solid rgba(127, 211, 230, 0.35); }

  .history { background: linear-gradient(180deg, transparent, rgba(20, 16, 31, 0.8) 20%, rgba(20, 16, 31, 0.8) 80%, transparent); }
  .timeline { list-style: none; padding: 0; margin: 0 auto; max-width: 860px; position: relative; }
  .timeline::before {
    content: ''; position: absolute; left: 31px; top: 10px; bottom: 10px; width: 2px;
    background: linear-gradient(180deg, var(--gold), var(--arcane) 55%, var(--gold));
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
  .sundering .marker { border-color: var(--arcane); color: var(--arcane); animation: glitch 4s infinite; }
  .sundering .card {
    border-color: rgba(127, 211, 230, 0.5);
    background: linear-gradient(135deg, rgba(127, 211, 230, 0.08), var(--panel));
    clip-path: polygon(0 0, 100% 0, 100% 78%, 96% 84%, 100% 90%, 100% 100%, 0 100%, 0 30%, 2% 26%, 0 22%);
  }
  .sundering h3 { color: var(--arcane); }
  @keyframes glitch {
    0%, 92%, 100% { transform: none; box-shadow: 0 0 0 6px var(--night); }
    94% { transform: translate(2px, -1px); box-shadow: 0 0 0 6px var(--night), -3px 0 0 6px rgba(127, 211, 230, 0.5); }
    96% { transform: translate(-2px, 1px); }
  }

  @media (max-width: 900px) {
    .about { grid-template-columns: 1fr; gap: 32px; }
  }
  @media (max-width: 520px) {
    .anomalies { grid-template-columns: 1fr; }
    .timeline li { grid-template-columns: 48px 1fr; gap: 14px; }
    .marker { width: 48px; height: 48px; font-size: 0.95rem; }
    .timeline::before { left: 23px; }
  }
</style>
