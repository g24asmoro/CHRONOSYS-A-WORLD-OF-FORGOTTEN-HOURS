<script>
  // Big animated result of the latest roll, shown to everyone for a moment.
  import { i18n } from '../../i18n.svelte.js';
  import { game } from '../game.svelte.js';

  const t = $derived(i18n.t.play);
  let shown = $state(null);
  let phase = $state('');
  let timer;

  $effect(() => {
    const r = game.lastRoll;
    if (!r || r.kind === 'info') return;
    shown = r;
    phase = 'tumble';
    clearTimeout(timer);
    setTimeout(() => (phase = 'show'), 550);
    timer = setTimeout(() => (shown = null), 3200);
  });

  const nat = $derived(shown && shown.natural != null ? (shown.natural >= (shown.critOn ?? 20) ? 'crit' : shown.natural === 1 ? 'fumble' : null) : null);
</script>

{#if shown}
  {#key shown.id}
    <div class="toast" class:crit={nat === 'crit'} class:fumble={nat === 'fumble'} aria-live="polite">
      <div class="die" class:tumble={phase === 'tumble'}>
        <svg viewBox="0 0 40 40" aria-hidden="true"><polygon points="20,2 36,11 36,29 20,38 4,29 4,11" /></svg>
        <b>{phase === 'show' ? shown.total : '?'}</b>
      </div>
      <div class="txt">
        <strong>{shown.who}</strong>
        <span>{shown.label}{#if shown.kind === 'damage'} — {t.dmg}{/if}</span>
        {#if phase === 'show' && shown.dmg}<span class="dmg">{t.dmg}: <b>{shown.dmg.total}</b> {shown.dmg.type}{#if shown.dmg.crit} · {t.crit}!{/if}</span>{/if}
        {#if phase === 'show' && nat === 'crit'}<em>{t.nat20}</em>{:else if phase === 'show' && nat === 'fumble'}<em>{t.nat1}</em>{/if}
      </div>
    </div>
  {/key}
{/if}

<style>
  .toast {
    position: fixed; left: 50%; bottom: 28px; z-index: 60; translate: -50% 0;
    display: flex; align-items: center; gap: 14px; padding: 12px 22px 12px 14px; border-radius: 14px;
    background: linear-gradient(180deg, rgba(31, 24, 38, 0.97), rgba(16, 12, 20, 0.97)); border: 1px solid var(--gold);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(217, 180, 90, 0.25);
    animation: pop 0.35s cubic-bezier(.3, 1.5, .5, 1);
    pointer-events: none;
  }
  @keyframes pop { from { opacity: 0; transform: translateY(20px) scale(0.9); } }
  .toast.crit { border-color: #8fe39a; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), 0 0 40px rgba(95, 191, 106, 0.55); }
  .toast.fumble { border-color: #f3a594; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6), 0 0 40px rgba(217, 80, 60, 0.5); }
  .die { position: relative; width: 64px; height: 64px; display: grid; place-items: center; }
  .die svg { position: absolute; inset: 0; }
  .die polygon { fill: rgba(217, 180, 90, 0.18); stroke: var(--gold); stroke-width: 2; }
  .crit .die polygon { fill: rgba(95, 191, 106, 0.3); stroke: #8fe39a; }
  .fumble .die polygon { fill: rgba(217, 80, 60, 0.3); stroke: #f3a594; }
  .die b { position: relative; font-family: var(--display); font-size: 1.6rem; color: #fff6dc; text-shadow: 0 2px 6px #000; }
  .tumble { animation: tumble 0.55s ease-out; }
  @keyframes tumble { 0% { transform: rotate(0) scale(0.6); } 60% { transform: rotate(540deg) scale(1.1); } 100% { transform: rotate(720deg) scale(1); } }
  .txt { display: flex; flex-direction: column; line-height: 1.25; }
  .txt strong { font-family: var(--display); color: #f6ead0; }
  .txt span { color: var(--muted); text-transform: capitalize; }
  .txt .dmg { color: #f3c6b9; text-transform: none; }
  .txt .dmg b { color: #fff; }
  .txt em { font-family: var(--display); font-style: normal; font-size: 0.72rem; letter-spacing: 0.1em; color: var(--gold-2); }
  .crit .txt em { color: #a6e5ad; }
  .fumble .txt em { color: #f3a594; }
</style>
