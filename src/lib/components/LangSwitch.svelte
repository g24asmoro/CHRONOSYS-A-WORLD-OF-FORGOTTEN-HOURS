<script>
  import { i18n, LANGS } from '../i18n.svelte.js';
</script>

<div class="lang" role="radiogroup" aria-label={i18n.t.langLabel}>
  <span class="thumb" class:right={i18n.lang === 'id'} aria-hidden="true"></span>
  {#each LANGS as l}
    <button
      role="radio"
      aria-checked={i18n.lang === l}
      class:active={i18n.lang === l}
      lang={l}
      title={l === 'en' ? 'English' : 'Bahasa Indonesia'}
      onclick={() => i18n.set(l)}
    >
      {l.toUpperCase()}
    </button>
  {/each}
</div>

<style>
  .lang {
    position: relative;
    display: inline-grid;
    grid-template-columns: 1fr 1fr;
    padding: 3px;
    border-radius: 999px;
    border: 1px solid rgba(217, 180, 90, 0.55);
    background: rgba(0, 0, 0, 0.35);
    flex: none;
  }
  .thumb {
    position: absolute;
    top: 3px;
    bottom: 3px;
    left: 3px;
    width: calc(50% - 3px);
    border-radius: 999px;
    background: var(--gold);
    box-shadow: 0 0 14px rgba(217, 180, 90, 0.4);
    transition: transform 0.25s ease;
  }
  .thumb.right { transform: translateX(100%); }
  button {
    position: relative;
    z-index: 1;
    border: 0;
    background: none;
    cursor: pointer;
    padding: 5px 11px;
    font-family: var(--display);
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    color: var(--muted);
    transition: color 0.2s;
  }
  button:hover { color: var(--parchment); }
  button.active { color: #1a1208; font-weight: 700; }
</style>
