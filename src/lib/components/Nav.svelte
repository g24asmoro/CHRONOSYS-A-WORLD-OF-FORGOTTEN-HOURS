<script>
  import Icon from './Icon.svelte';
  import LangSwitch from './LangSwitch.svelte';
  import { i18n } from '../i18n.svelte.js';

  let { page = 'home' } = $props();
  const home = $derived(page === 'home');

  // One link per page. "World" is the landing page (history, map, factions, gods).
  const links = [
    { id: 'world', href: './index.html' },
    { id: 'species', href: './species.html' },
    { id: 'shop', href: './shop.html' },
    { id: 'chronicle', href: './chronicle.html' },
    { id: 'play', href: './play.html' }
  ];
  const active = $derived(page === 'home' ? 'world' : page);
  const hrefOf = (l) => (l.id === 'world' && home ? '#top' : l.href);

  let scrolled = $state(false);
  let open = $state(false);

  $effect(() => {
    const onScroll = () => (scrolled = window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<header class:scrolled class:open>
  <div class="bar">
    <a href={home ? '#top' : './index.html'} class="brand" onclick={() => (open = false)}>
      <img src="./logo.webp" alt="" width="54" height="54" />
      <span>Chronosys</span>
    </a>

    <nav aria-label={i18n.t.navLabel}>
      <ul>
        {#each links as l}
          <li><a href={hrefOf(l)} class:active={active === l.id} aria-current={active === l.id ? 'page' : undefined} onclick={() => (open = false)}>{i18n.t.nav[l.id]}</a></li>
        {/each}
      </ul>
    </nav>

    <div class="right">
      <LangSwitch />
      <button class="toggle" aria-label={open ? i18n.t.closeMenu : i18n.t.openMenu} aria-expanded={open} onclick={() => (open = !open)}>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
    </div>
  </div>
  <span class="rule" aria-hidden="true"></span>
</header>

<style>
  header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 50;
    background: linear-gradient(180deg, rgba(8, 7, 14, 0.92), rgba(8, 7, 14, 0.55));
    backdrop-filter: blur(6px);
    transition: background 0.3s;
  }
  header.scrolled, header.open { background: rgba(10, 8, 16, 0.95); }

  /* gold rule with a centre diamond, as in the mockups */
  .rule {
    position: absolute; left: 0; right: 0; bottom: 0; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(217, 180, 90, 0.7) 15%, rgba(217, 180, 90, 0.7) 85%, transparent);
  }
  .rule::after {
    content: ''; position: absolute; left: 50%; top: -4px; width: 8px; height: 8px;
    background: var(--gold); transform: translateX(-50%) rotate(45deg);
    box-shadow: 0 0 10px rgba(217, 180, 90, 0.8);
  }

  .bar {
    width: min(1320px, 100% - 32px); margin-inline: auto;
    display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 16px;
    height: 76px;
  }
  .brand {
    display: flex; align-items: center; gap: 12px;
    text-decoration: none;
    font-family: var(--display); font-weight: 700; font-size: 1.55rem; letter-spacing: 0.04em;
    background: linear-gradient(180deg, #fff1c8, #d9b45a 60%, #9c7631);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .brand img { width: 54px; height: 54px; filter: drop-shadow(0 0 10px rgba(217, 180, 90, 0.35)); }

  nav { justify-self: center; }
  ul { list-style: none; display: flex; align-items: center; gap: 2px; margin: 0; padding: 0; }
  li + li::before {
    content: '✦'; color: var(--gold); opacity: 0.45; font-size: 0.55rem; margin: 0 4px;
  }
  li { display: flex; align-items: center; }
  nav a {
    position: relative; display: block; padding: 9px 20px;
    font-family: var(--display); font-size: 0.98rem; letter-spacing: 0.06em;
    color: #d9cdb2; text-decoration: none; transition: color 0.2s;
  }
  nav a:hover { color: var(--gold-2); }
  nav a.active {
    color: var(--gold-2);
    background: linear-gradient(180deg, rgba(217, 180, 90, 0.25), rgba(80, 56, 20, 0.35));
    clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);
    text-shadow: 0 0 12px rgba(244, 217, 139, 0.6);
  }
  nav a.active::before {
    content: ''; position: absolute; inset: 1px;
    clip-path: inherit;
    border-top: 1px solid var(--gold); border-bottom: 1px solid var(--gold);
  }

  .right { display: flex; align-items: center; gap: 12px; justify-self: end; }
  .toggle { display: none; background: none; border: 1px solid var(--line); border-radius: 10px; padding: 6px; color: var(--gold); cursor: pointer; }

  @media (max-width: 760px) {
    .bar { grid-template-columns: 1fr auto; height: 68px; }
    .brand { font-size: 1.3rem; }
    .brand img { width: 46px; height: 46px; }
    .toggle { display: inline-flex; }
    nav {
      position: fixed; top: 68px; left: 0; right: 0; justify-self: stretch;
      background: rgba(10, 8, 16, 0.98);
      backdrop-filter: blur(10px);
      max-height: 0; overflow: hidden; transition: max-height 0.35s ease;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
    }
    header.open nav { max-height: calc(100svh - 68px); border-bottom: 1px solid rgba(217, 180, 90, 0.55); }
    ul { flex-direction: column; align-items: stretch; gap: 0; padding: 8px 16px 14px; }
    li { display: block; }
    li + li { border-top: 1px solid rgba(217, 180, 90, 0.15); }
    li + li::before { display: none; }
    nav a { font-size: 1rem; padding: 14px 10px; text-align: center; }
    nav a.active { clip-path: none; background: rgba(217, 180, 90, 0.12); border-radius: 6px; }
    nav a.active::before { display: none; }
  }
</style>
