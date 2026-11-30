<script>
  import Icon from './Icon.svelte';
  import Portrait from './Portrait.svelte';
  import { reveal } from '../reveal.js';
  import { eldermere, npcs } from '../data/world.js';
  import { raceLore } from '../data/raceLore.js';

  const lookOf = (l) => (l.preset ? { ...raceLore[l.preset].look, ...l } : l);
</script>

<section id="eldermere" class="eldermere">
  <div class="container">
    <div class="intro">
      <div use:reveal>
        <span class="eyebrow">The Starting Town</span>
        <h2 class="section-title">Eldermere</h2>
        <p class="lead">{eldermere.intro}</p>
        <div class="facts">
          <div><span>Population</span><strong>~8,000</strong></div>
          <div><span>Realm</span><strong>Western Valdoria</strong></div>
          <div><span>Leader</span><strong>{eldermere.leader}</strong></div>
          <div><span>Rule</span><strong>{eldermere.structure}</strong></div>
        </div>
      </div>

      <svg class="town" viewBox="0 0 400 260" aria-hidden="true" use:reveal={150}>
        <defs>
          <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#1d1838" />
            <stop offset="1" stop-color="#8a4a3a" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" rx="16" fill="url(#dusk)" />
        <circle cx="300" cy="70" r="26" fill="#f4d98b" opacity=".85" />
        <path d="M0 170 Q100 130 200 160 T400 150 V260 H0Z" fill="#2a2140" />
        <!-- clock tower: The Broken Hour -->
        <rect x="180" y="70" width="40" height="120" fill="#120e22" />
        <path d="M174 72 L200 34 L226 72Z" fill="#120e22" />
        <circle cx="200" cy="96" r="13" fill="#efe3c6" />
        <path d="M200 96 v-8 M200 96 l6 4 M193 90 l14 12" stroke="#120e22" stroke-width="2" />
        {#each [[40, 150, 50, 50], [100, 160, 46, 40], [240, 150, 54, 50], [300, 165, 44, 35], [350, 158, 40, 45], [140, 150, 34, 50]] as [x, y, w, h], i}
          <rect x={x} y={y} width={w} height={h} fill="#120e22" />
          <path d="M{x - 6} {y} L{x + w / 2} {y - 22} L{x + w + 6} {y}Z" fill="#1a1430" />
          <rect x={x + w / 2 - 5} y={y + 14} width="9" height="11" fill="#f4c86b" class="win" style="animation-delay:{i * 0.6}s" />
        {/each}
        <path d="M0 210 Q200 190 400 214 V260 H0Z" fill="#0b0814" />
        <path d="M0 232 Q150 214 220 226 T400 222" stroke="#6b5a4a" stroke-width="10" fill="none" opacity=".6" />
        <text x="16" y="248" fill="#d9b45a" font-family="Cinzel" font-size="12" letter-spacing="2">BLACKSTONE ROAD</text>
      </svg>
    </div>

    <h3 class="sub" use:reveal>Places of Interest</h3>
    <div class="places">
      {#each eldermere.places as p, i}
        <article class="card place" use:reveal={(i % 4) * 70}>
          <div class="ph">
            <span class="ic"><Icon name={p.icon} size={26} /></span>
            <span class="kind">{p.kind}</span>
          </div>
          <h4>{p.name}</h4>
          <p>{p.text}</p>
          {#if p.npc}<span class="chip">{p.npc}</span>{/if}
        </article>
      {/each}
    </div>

    <h3 class="sub" use:reveal>Notable Folk</h3>
    <div class="npcs">
      {#each npcs as n, i}
        <figure use:reveal={(i % 4) * 70}>
          <Portrait look={lookOf(n.look)} title={n.name} />
          <figcaption><strong>{n.name}</strong><span>{n.role}</span></figcaption>
        </figure>
      {/each}
    </div>

    <h3 class="sub" use:reveal>Beyond the Walls</h3>
    <div class="nearby card" use:reveal>
      {#each eldermere.nearby as [n, t], i}
        <div class="rumor">
          <span class="num">{String(i + 1).padStart(2, '0')}</span>
          <div><strong>{n}</strong><p>{t}</p></div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .eldermere { background: linear-gradient(180deg, transparent, rgba(58, 42, 30, 0.25) 30%, rgba(58, 42, 30, 0.25) 70%, transparent); }
  .intro { display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: center; margin-bottom: 64px; }
  .lead { font-size: 1.3rem; color: var(--parchment); }
  .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
  .facts div { padding: 12px 16px; border-left: 2px solid var(--gold); background: rgba(217, 180, 90, 0.06); border-radius: 0 10px 10px 0; display: flex; flex-direction: column; }
  .facts span { font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); }
  .facts strong { font-weight: 600; font-size: 1.15rem; }
  .town { width: 100%; height: auto; border-radius: 16px; border: 1px solid var(--line); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5); }
  .win { animation: flick 3s ease-in-out infinite; }
  @keyframes flick { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }

  .sub { font-size: 1.6rem; text-align: center; margin: 56px 0 28px; }
  .sub::after { content: '✦'; display: block; color: var(--gold); font-size: 0.9rem; margin-top: 8px; }

  .places { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
  .place { padding: 22px; transition: transform 0.3s, border-color 0.3s; }
  .place:hover { transform: translateY(-4px); border-color: var(--gold); }
  .ph { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
  .ic { color: var(--gold); display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 12px; background: rgba(217, 180, 90, 0.1); border: 1px solid var(--line); }
  .kind { font-family: var(--display); font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); }
  .place h4 { font-size: 1.15rem; margin-bottom: 6px; }
  .place p { color: var(--muted); font-size: 1.08rem; line-height: 1.45; margin-bottom: 12px; }

  .npcs { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 18px; }
  figure { margin: 0; text-align: center; transition: transform 0.3s; }
  figure:hover { transform: translateY(-6px) rotate(-1deg); }
  figcaption { display: flex; flex-direction: column; margin-top: 10px; line-height: 1.3; }
  figcaption strong { font-family: var(--display); font-size: 0.95rem; color: var(--parchment); }
  figcaption span { color: var(--muted); font-size: 1rem; font-style: italic; }

  .nearby { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 8px 28px; padding: 28px; }
  .rumor { display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px dashed var(--line); }
  .num { font-family: var(--display); color: var(--gold); font-size: 1.3rem; opacity: 0.7; }
  .rumor strong { font-family: var(--display); font-size: 1rem; color: var(--parchment); }
  .rumor p { margin: 2px 0 0; color: var(--muted); font-size: 1.05rem; line-height: 1.4; }

  @media (max-width: 900px) {
    .intro { grid-template-columns: 1fr; }
  }
  @media (max-width: 420px) {
    .facts { grid-template-columns: 1fr; }
    .npcs { grid-template-columns: 1fr 1fr; }
  }
</style>
