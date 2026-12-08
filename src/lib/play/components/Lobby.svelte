<script>
  import Icon from '../../components/Icon.svelte';
  import { i18n } from '../../i18n.svelte.js';
  import { game, normCode } from '../game.svelte.js';

  const t = $derived(i18n.t.play);

  const fromHash = normCode(location.hash.slice(1));
  const lastJoin = game.lastJoined();
  let code = $state(fromHash || lastJoin?.code || '');
  let name = $state(game.me.name || lastJoin?.name || '');
  let lastHost = $state(game.lastHosted());

  const canJoin = $derived(normCode(code).length === 5 && name.trim().length > 0);

  function host(resume) {
    const c = game.host(resume || undefined);
    history.replaceState(null, '', '#' + c);
  }
  function join(e) {
    e?.preventDefault();
    if (!canJoin) return;
    game.join(code, name);
    history.replaceState(null, '', '#' + normCode(code));
  }
  function forget() {
    game.forgetRoom(lastHost);
    lastHost = null;
  }
</script>

<section class="lobby">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">{t.eyebrow}</span>
      <h1 class="section-title">{t.title}</h1>
      <p>{t.intro}</p>
    </div>

    {#if game.error === 'kicked'}
      <p class="notice">{t.kicked}</p>
    {/if}

    <div class="doors">
      <article class="door frame">
        <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
        <div class="sigil"><Icon name="crown" size={34} /></div>
        <h2>{t.host}</h2>
        <p>{t.hostText}</p>
        <button class="btn-plaque" onclick={() => host()}>{t.hostBtn}</button>
        {#if lastHost}
          <div class="resume">
            <button class="link" onclick={() => host(lastHost)}><Icon name="loop" size={16} /> {t.resume(lastHost)}</button>
            <button class="link dim" onclick={forget}>{t.forget}</button>
          </div>
        {/if}
      </article>

      <form class="door frame" onsubmit={join}>
        <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
        <div class="sigil"><Icon name="dice" size={34} /></div>
        <h2>{t.join}</h2>
        <p>{t.joinText}</p>
        <label>
          <span>{t.code}</span>
          <input class="code" bind:value={code} maxlength="7" autocomplete="off" spellcheck="false" placeholder="7K2QX" oninput={() => (code = normCode(code))} />
        </label>
        <label>
          <span>{t.yourName}</span>
          <input bind:value={name} maxlength="24" autocomplete="nickname" />
        </label>
        <button class="btn-plaque" type="submit" disabled={!canJoin}>{t.joinBtn}</button>
      </form>
    </div>

    <p class="note"><Icon name="rune" size={16} /> {t.p2pNote}</p>
  </div>
</section>

<style>
  .lobby { padding-bottom: 60px; }
  .doors { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; max-width: 900px; margin: 0 auto; }
  .door {
    display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px;
    padding: 34px 30px 30px; background: radial-gradient(ellipse at 50% 0%, rgba(217, 180, 90, 0.1), transparent 60%), linear-gradient(180deg, #1c1622, #100c14);
  }
  .sigil {
    display: grid; place-items: center; width: 74px; height: 74px; border-radius: 50%; color: var(--gold-2);
    background: radial-gradient(circle at 35% 30%, #4a3652, #1c1420 70%); border: 2px solid var(--gold);
    box-shadow: 0 0 0 6px rgba(217, 180, 90, 0.08), 0 0 24px rgba(217, 180, 90, 0.3);
  }
  h2 { font-size: 1.6rem; margin: 6px 0 0; }
  .door p { color: var(--muted); margin: 0 0 6px; }
  label { display: grid; gap: 4px; width: 100%; text-align: left; }
  label span { font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
  input {
    width: 100%; padding: 11px 14px; border-radius: 8px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.35);
    color: var(--text); font: inherit; font-size: 1.15rem; outline: none;
  }
  input:focus { border-color: var(--gold); }
  .code { font-family: var(--display); font-size: 1.6rem; letter-spacing: 0.4em; text-align: center; text-transform: uppercase; }
  .btn-plaque { margin-top: 8px; }
  .btn-plaque:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }
  .resume { display: flex; gap: 14px; align-items: center; margin-top: 4px; }
  .link { display: inline-flex; align-items: center; gap: 6px; background: none; border: 0; color: var(--gold-2); cursor: pointer; font-size: 1.05rem; padding: 4px; }
  .link.dim { color: var(--muted); font-size: 0.95rem; }
  .note { display: flex; gap: 8px; align-items: flex-start; max-width: 760px; margin: 26px auto 0; color: var(--muted); font-size: 1rem; font-style: italic; }
  .note :global(svg) { flex: none; margin-top: 4px; color: var(--gold); }
  .notice { max-width: 560px; margin: 0 auto 20px; padding: 10px 14px; text-align: center; border-radius: 6px; color: #f1c9a8; border: 1px solid rgba(224, 112, 90, 0.4); background: rgba(224, 112, 90, 0.08); }
  @media (max-width: 760px) { .doors { grid-template-columns: 1fr; } }
</style>
