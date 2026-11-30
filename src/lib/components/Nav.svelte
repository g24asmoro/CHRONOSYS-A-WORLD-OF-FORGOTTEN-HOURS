<script>
  import Icon from './Icon.svelte';
  import LangSwitch from './LangSwitch.svelte';
  import { i18n } from '../i18n.svelte.js';

  const links = ['world', 'history', 'elarion', 'species', 'factions', 'gods'];

  let scrolled = $state(false);
  let open = $state(false);
  let active = $state('');

  $effect(() => {
    const onScroll = () => (scrolled = window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) active = e.target.id;
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  });
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<header class:scrolled class:open>
  <div class="container bar">
    <a href="#top" class="brand" onclick={() => (open = false)}>
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="2" />
        <path d="M16 7v9l6 4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" />
        <path d="M6 22l5-4 2 3 4-5" stroke="var(--arcane)" stroke-width="1.5" fill="none" />
      </svg>
      <span>Chronosys</span>
    </a>

    <div class="right">
    <nav aria-label={i18n.t.navLabel}>
      <ul>
        {#each links as id}
          <li><a href="#{id}" class:active={active === id} onclick={() => (open = false)}>{i18n.t.nav[id]}</a></li>
        {/each}
      </ul>
    </nav>
    <LangSwitch />

    <button class="toggle" aria-label={open ? i18n.t.closeMenu : i18n.t.openMenu} aria-expanded={open} onclick={() => (open = !open)}>
      <Icon name={open ? 'close' : 'menu'} />
    </button>
    </div>
  </div>
</header>

<style>
  header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
    border-bottom: 1px solid transparent;
  }
  header.scrolled, header.open {
    background: rgba(11, 9, 18, 0.82);
    backdrop-filter: blur(10px);
    border-bottom-color: var(--line);
  }
  .bar { display: flex; align-items: center; justify-content: space-between; height: 68px; }
  .brand {
    display: flex; align-items: center; gap: 10px;
    color: var(--gold); text-decoration: none;
    font-family: var(--display); font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; font-size: 1rem;
  }
  .right { display: flex; align-items: center; gap: 12px; }
  ul { list-style: none; display: flex; gap: 4px; margin: 0; padding: 0; }
  nav a {
    display: block; padding: 8px 12px; border-radius: 999px;
    font-family: var(--display); font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--muted); text-decoration: none; transition: color 0.2s, background 0.2s;
  }
  nav a:hover { color: var(--parchment); }
  nav a.active { color: var(--gold-2); background: rgba(217, 180, 90, 0.12); }
  .toggle { display: none; background: none; border: 1px solid var(--line); border-radius: 10px; padding: 6px; color: var(--gold); cursor: pointer; }

  @media (max-width: 980px) {
    .toggle { display: inline-flex; }
    nav {
      position: absolute; top: 68px; left: 0; right: 0;
      background: rgba(11, 9, 18, 0.96);
      border-bottom: 1px solid var(--line);
      max-height: 0; overflow: hidden; transition: max-height 0.35s ease;
    }
    header.open nav { max-height: 520px; }
    ul { flex-direction: column; padding: 12px 16px 20px; }
    nav a { font-size: 0.95rem; padding: 12px 14px; }
  }
</style>
