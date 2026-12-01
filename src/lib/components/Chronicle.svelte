<script>
  import Icon from './Icon.svelte';
  import { i18n } from '../i18n.svelte.js';
  import { sessions as localSessions, SHEET_CSV_URL } from '../data/chronicle.js';
  import { parseCSV, rowsToSessions } from '../data/sheet.js';

  // Local sessions show immediately; rows from the Google Sheet are merged in
  // when they arrive (sheet wins when both have the same session number).
  let sessions = $state(localSessions);
  let loading = $state(!!SHEET_CSV_URL);
  let sheetError = $state(false);

  $effect(() => {
    if (!SHEET_CSV_URL) return;
    fetch(SHEET_CSV_URL, { cache: 'no-store' })
      .then((r) => {
        // A wrong link often returns an HTML page (e.g. a Google sign-in page) instead of CSV.
        if (!r.ok || (r.headers.get('content-type') ?? '').includes('text/html')) throw new Error(r.status);
        return r.text();
      })
      .then((text) => {
        const fromSheet = rowsToSessions(parseCSV(text));
        const nums = new Set(fromSheet.map((s) => s.n));
        sessions = [...fromSheet, ...localSessions.filter((s) => !nums.has(s.n))];
      })
      .catch(() => (sheetError = true))
      .finally(() => (loading = false));
  });

  // place name -> realm, so each session's location gets its realm colour
  const realmOf = $derived.by(() => {
    const m = {};
    for (const r of i18n.w.regions) {
      const cap = r.meta[0]?.[1];
      if (cap) m[cap] = r;
      for (const [n] of r.places) m[n] = r;
    }
    return m;
  });

  // Campaigns are numbered in the order they were completed (by date, then row).
  const iso = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d ?? '') ? d : '');
  const ordered = $derived(
    [...sessions]
      .sort((a, b) => (iso(a.date) || '9999').localeCompare(iso(b.date) || '9999') || a.n - b.n)
      .map((s, i) => ({ ...s, k: i + 1 }))
  );
  const sorted = $derived([...ordered].reverse());

  let realm = $state('all');
  let query = $state('');
  const q = $derived(query.trim().toLowerCase());

  const realmsUsed = $derived(i18n.w.regions.filter((r) => sessions.some((s) => s.location && realmOf[s.location]?.id === r.id)));

  const list = $derived(
    sorted.filter((s) => {
      if (realm !== 'all' && realmOf[s.location]?.id !== realm) return false;
      if (!q) return true;
      const hay = [s.title, s.location ?? '', ...s.party.flatMap((p) => [p.name, p.species, p.class, p.player ?? '']), ...s.summary, ...s.canon]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    })
  );

  const ledger = $derived(ordered.flatMap((s) => s.canon.map((c) => ({ n: s.k, text: c, example: s.example }))));

  const stats = $derived([
    [sessions.length, i18n.t.chronStatCampaigns],
    [sessions.reduce((t, s) => t + (s.sessions || 0), 0), i18n.t.chronStatPlayed],
    [new Set(sessions.flatMap((s) => s.party.map((p) => p.player || p.name))).size, i18n.t.chronStatPlayers]
  ]);

  const fmtDate = (d) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d ?? '')) return d;
    const t = new Date(d + 'T00:00:00');
    if (isNaN(t)) return d;
    return t.toLocaleDateString(i18n.lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  };
</script>

<section id="chronicle" class="chronicle">
  <div class="container wide">
    <div class="section-head">
      <span class="eyebrow">{i18n.t.chronEyebrow}</span>
      <h1 class="section-title">{i18n.t.chronTitle}</h1>
      <p>{i18n.t.chronIntro}</p>
    </div>

    <div class="stats">
      {#each stats as [num, label]}
        <div class="stat"><b>{num}</b><span>{label}</span></div>
      {/each}
    </div>

    {#if sheetError}
      <p class="notice">{i18n.t.chronSheetError}</p>
    {/if}

    {#if loading && sessions.length === 0}
      <p class="empty big loading">{i18n.t.chronLoading}</p>
    {:else if sessions.length === 0}
      <p class="empty big">{i18n.t.chronEmpty}</p>
    {:else}
      <div class="controls">
        <div class="realms" role="radiogroup" aria-label={i18n.t.chronAll}>
          <button role="radio" aria-checked={realm === 'all'} class:active={realm === 'all'} onclick={() => (realm = 'all')}>{i18n.t.chronAll}</button>
          {#each realmsUsed as r}
            <button role="radio" aria-checked={realm === r.id} class:active={realm === r.id} style="--c:{r.color}" onclick={() => (realm = r.id)}>
              <span class="gem"></span>{r.short}
            </button>
          {/each}
        </div>
        <label class="search">
          <Icon name="search" size={18} />
          <input type="search" placeholder={i18n.t.chronSearch} bind:value={query} aria-label={i18n.t.chronSearch} />
        </label>
      </div>

      <div class="layout">
        <ol class="timeline">
          {#each list as s (s.k)}
            {@const r = s.location ? realmOf[s.location] : null}
            <li>
              <div class="marker"><span>{s.k}</span></div>
              <article class="session frame" style="--c:{r?.color ?? 'var(--gold)'}">
                <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
                <header>
                  <div class="meta">
                    <span class="num">{i18n.t.chronCampaign(s.k)}</span>
                    {#if s.sessions}<span class="dot">◆</span><span>{i18n.t.chronSessions(s.sessions)}</span>{/if}
                    {#if s.date}<span class="dot">◆</span><time datetime={iso(s.date) || undefined}>{i18n.t.chronCompleted(fmtDate(s.date))}</time>{/if}
                    {#if s.example}<span class="example">{i18n.t.chronExample}</span>{/if}
                  </div>
                  <h2>{s.title}</h2>
                  {#if s.location}
                    <a class="loc" href="./index.html#elarion" title={i18n.t.chronOnMap}>
                      <Icon name="pin" size={16} />
                      <span>{s.location}</span>
                      {#if r}<em>{r.short}</em>{/if}
                    </a>
                  {/if}
                </header>

                {#if s.party.length}
                  <div class="party">
                    <h3>{i18n.t.chronParty}</h3>
                    <ul>
                      {#each s.party as p}
                        <li>
                          <strong>{p.name}</strong>
                          {#if p.species || p.class}<span>{#if p.species}<a href="./species.html">{p.species}</a>{/if} {p.class}</span>{/if}
                          {#if p.player}<span class="player">{i18n.t.chronPlayer(p.player)}</span>{/if}
                        </li>
                      {/each}
                    </ul>
                  </div>
                {/if}

                <div class="summary">
                  {#each s.summary as para}<p>{para}</p>{/each}
                </div>

                {#if s.canon.length}
                  <div class="canon">
                    <h3><span>✦</span> {i18n.t.chronCanon}</h3>
                    <ul>
                      {#each s.canon as c}<li>{c}</li>{/each}
                    </ul>
                  </div>
                {/if}
              </article>
            </li>
          {:else}
            <p class="empty">{i18n.t.chronNoMatch}</p>
          {/each}
        </ol>

        <aside class="ledger frame">
          <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
          <h2><Icon name="scroll" size={22} /> {i18n.t.chronLedger}</h2>
          <p class="li-intro">{i18n.t.chronLedgerIntro}</p>
          <ol>
            {#each ledger as e}
              <li class:example={e.example}><span class="sn">{e.n}</span><span>{e.text}</span></li>
            {/each}
          </ol>
        </aside>
      </div>
    {/if}
  </div>
</section>

<style>
  .wide { width: min(1240px, 100% - 32px); }
  .section-title { font-size: clamp(2.2rem, 5.5vw, 3.6rem); }

  .stats { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin: -6px 0 28px; }
  .stat {
    min-width: 150px; padding: 12px 22px; text-align: center; border-radius: 6px;
    border: 1px solid rgba(217, 180, 90, 0.4); background: linear-gradient(180deg, #1f1826, #120e18);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  }
  .stat b { display: block; font-family: var(--display); font-size: 2rem; line-height: 1.1; color: var(--gold-2); }
  .stat span { font-family: var(--display); font-size: 0.7rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted); }

  .controls { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 26px; }
  .realms { display: flex; flex-wrap: wrap; gap: 8px; }
  .realms button {
    display: inline-flex; align-items: center; gap: 8px; cursor: pointer; padding: 8px 16px; border-radius: 999px;
    border: 1px solid var(--line); background: rgba(0, 0, 0, 0.3);
    font-family: var(--display); font-size: 0.78rem; letter-spacing: 0.05em; color: #d9cdb2;
  }
  .realms button.active { background: linear-gradient(180deg, #f6dc92, #c99a45); color: #2a1a0c; border-color: #f4d98b; font-weight: 700; }
  .gem { width: 9px; height: 9px; transform: rotate(45deg); background: var(--c); box-shadow: 0 0 6px var(--c); }
  .search {
    display: flex; align-items: center; gap: 8px; min-width: min(340px, 100%); padding: 0 14px;
    border-radius: 999px; border: 1px solid var(--line); background: rgba(0, 0, 0, 0.35); color: var(--muted);
  }
  .search:focus-within { border-color: var(--gold); }
  .search input { flex: 1; min-width: 0; padding: 10px 0; border: 0; outline: none; background: none; color: var(--text); font: inherit; font-size: 1.08rem; }

  .layout { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 32px; align-items: start; }

  /* Timeline */
  .timeline { list-style: none; margin: 0; padding: 0; position: relative; }
  .timeline::before {
    content: ''; position: absolute; left: 27px; top: 12px; bottom: 12px; width: 2px;
    background: linear-gradient(180deg, transparent, var(--gold) 4%, var(--gold) 96%, transparent); opacity: 0.5;
  }
  .timeline > li { display: grid; grid-template-columns: 56px 1fr; gap: 22px; margin-bottom: 34px; }
  .marker {
    position: relative; z-index: 1; width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center;
    background: radial-gradient(circle at 35% 30%, #4a3652, #1c1420 70%); border: 2px solid var(--gold);
    font-family: var(--display); font-weight: 700; font-size: 1.2rem; color: var(--gold-2);
    box-shadow: 0 0 0 6px var(--night), 0 0 18px rgba(217, 180, 90, 0.35);
  }

  .session {
    padding: 26px 28px 24px;
    background: radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--c) 14%, transparent), transparent 55%), linear-gradient(180deg, #1c1622, #100c14);
    border-top: 3px solid var(--c);
  }
  .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-family: var(--display); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); }
  .meta time { color: var(--muted); letter-spacing: 0.08em; }
  .dot { font-size: 0.5rem; opacity: 0.6; }
  .example { margin-left: 4px; padding: 2px 8px; border-radius: 4px; background: rgba(127, 211, 230, 0.12); color: var(--arcane); border: 1px solid rgba(127, 211, 230, 0.35); }
  .session h2 { font-size: clamp(1.5rem, 3vw, 2rem); margin: 8px 0 10px; color: #f6ead0; }
  .loc {
    display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px 4px 10px; border-radius: 999px; text-decoration: none;
    border: 1px solid color-mix(in srgb, var(--c) 60%, transparent); background: color-mix(in srgb, var(--c) 14%, transparent);
    color: #f4e6c4; font-weight: 600; font-size: 1.05rem;
  }
  .loc :global(svg) { color: var(--c); }
  .loc em { font-style: normal; font-family: var(--display); font-size: 0.65rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); }
  .loc:hover { border-color: var(--c); }

  .session h3 { font-family: var(--display); font-size: 0.78rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); margin: 20px 0 10px; }
  .party ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .party li {
    display: flex; flex-direction: column; padding: 8px 14px; border-radius: 6px; line-height: 1.25;
    border: 1px solid rgba(217, 180, 90, 0.3); background: rgba(255, 255, 255, 0.03);
  }
  .party strong { color: #f4e6c4; font-size: 1.08rem; }
  .party span { color: var(--muted); font-size: 0.98rem; }
  .party a { color: var(--gold-2); text-decoration: none; }
  .party .player { font-style: italic; font-size: 0.92rem; color: #9c8f75; }
  .party a:hover { text-decoration: underline; }

  .summary { margin-top: 18px; }
  .summary p { color: #ddd2bb; font-size: 1.15rem; line-height: 1.6; margin: 0 0 12px; }
  .summary p:first-child::first-letter { float: left; font-family: var(--display); font-size: 3.2rem; line-height: 0.85; padding: 4px 8px 0 0; color: var(--gold); }

  .canon {
    margin-top: 10px; padding: 4px 18px 14px; border-radius: 8px;
    border: 1px solid rgba(217, 180, 90, 0.45); background: linear-gradient(135deg, rgba(217, 180, 90, 0.1), rgba(0, 0, 0, 0.15));
  }
  .canon h3 { margin-top: 14px; }
  .canon h3 span { color: var(--gold-2); }
  .canon ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  .canon li { position: relative; padding-left: 20px; color: #f1e6cb; line-height: 1.45; }
  .canon li::before { content: '✦'; position: absolute; left: 0; top: 0; color: var(--gold); font-size: 0.85rem; }

  /* Ledger */
  .ledger { position: sticky; top: 96px; padding: 22px 22px 20px; background: linear-gradient(180deg, #1c1622, #100c14); }
  .ledger h2 { display: flex; align-items: center; gap: 10px; font-size: 1.15rem; letter-spacing: 0.06em; margin: 0 0 4px; color: var(--gold-2); }
  .li-intro { color: var(--muted); font-style: italic; font-size: 1rem; margin: 0 0 14px; }
  .ledger ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; max-height: 60vh; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(217, 180, 90, 0.5) transparent; }
  .ledger li { display: grid; grid-template-columns: 28px 1fr; gap: 10px; align-items: start; color: #ddd2bb; font-size: 1.02rem; line-height: 1.4; }
  .ledger li.example { opacity: 0.8; }
  .sn {
    display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%;
    font-family: var(--display); font-size: 0.72rem; font-weight: 700; color: #2a1a0c;
    background: radial-gradient(circle at 35% 30%, #fff0b8, #e2b45c 55%, #a07a30);
  }

  .empty { text-align: center; color: var(--muted); font-style: italic; padding: 30px 0; }
  .empty.big { font-size: 1.4rem; padding: 60px 0; }
  .loading { animation: breathe 1.6s ease-in-out infinite; }
  @keyframes breathe { 50% { opacity: 0.45; } }
  .notice {
    max-width: 560px; margin: 0 auto 20px; padding: 8px 14px; text-align: center; border-radius: 6px;
    color: #f1c9a8; font-size: 1rem; border: 1px solid rgba(224, 112, 90, 0.4); background: rgba(224, 112, 90, 0.08);
  }

  @media (max-width: 1000px) {
    .layout { grid-template-columns: 1fr; }
    .ledger { position: static; }
    .ledger ol { max-height: none; }
  }
  @media (max-width: 640px) {
    .stat { min-width: 0; flex: 1; padding: 10px 8px; }
    .stat b { font-size: 1.5rem; }
    .stat span { font-size: 0.58rem; }
    .search { width: 100%; }
    .timeline::before { left: 19px; }
    .timeline > li { grid-template-columns: 40px 1fr; gap: 12px; }
    .marker { width: 40px; height: 40px; font-size: 1rem; }
    .session { padding: 20px 16px 18px; }
    .summary p { font-size: 1.05rem; }
  }
</style>
