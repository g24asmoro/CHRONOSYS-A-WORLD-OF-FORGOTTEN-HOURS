<script>
  import Icon from './Icon.svelte';
  import { reveal } from '../reveal.js';
  import { i18n } from '../i18n.svelte.js';

  let showTop = $state(false);
  $effect(() => {
    const f = () => (showTop = window.scrollY > 900);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  });
</script>

<footer>
  <div class="container">
    <h2>Chronosys</h2>
    <p class="tl">{i18n.w.closing.title}</p>
    <p class="cl">{i18n.w.closing.text}</p>
    <div class="divider">✦</div>
    <p class="fine">{i18n.t.fine}</p>
  </div>
</footer>

<a href="#top" class="to-top" class:show={showTop} aria-label={i18n.t.backToTop}><Icon name="up" size={20} /></a>

<style>
  footer { padding: 90px 0 60px; text-align: center; border-top: 1px solid var(--line); background: linear-gradient(180deg, transparent, #050409); }
  footer h2 { font-size: clamp(2.2rem, 7vw, 4rem); letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); margin-bottom: 4px; }
  .tl { font-family: var(--display); letter-spacing: 0.2em; text-transform: uppercase; color: var(--parchment); }
  .cl { max-width: 620px; margin: 0 auto 28px; font-style: italic; font-size: 1.3rem; color: var(--muted); }
  .fine { font-size: 0.95rem; color: #8a816f; max-width: 700px; margin: 28px auto 0; }

  .to-top {
    position: fixed; right: 18px; bottom: 18px; z-index: 40; width: 46px; height: 46px; border-radius: 50%;
    display: grid; place-items: center; background: var(--gold); color: #1a1208; box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5);
    opacity: 0; pointer-events: none; transform: translateY(10px); transition: all 0.3s;
  }
  .to-top.show { opacity: 1; pointer-events: auto; transform: none; }

</style>
