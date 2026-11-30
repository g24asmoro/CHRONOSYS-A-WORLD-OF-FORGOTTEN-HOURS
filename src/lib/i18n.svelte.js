// Language store (EN / ID). The choice is remembered in localStorage.
import * as worldEn from './data/world.js';
import * as worldId from './data/world.id.js';
import { ui } from './data/ui.js';

export const LANGS = ['en', 'id'];

function initialLang() {
  try {
    const saved = localStorage.getItem('chronosys-lang');
    if (LANGS.includes(saved)) return saved;
  } catch {}
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
}

class I18n {
  lang = $state(initialLang());

  /** Lore content for the active language. */
  get w() {
    return this.lang === 'id' ? worldId : worldEn;
  }

  /** UI strings for the active language. */
  get t() {
    return ui[this.lang];
  }

  set(lang) {
    if (!LANGS.includes(lang)) return;
    this.lang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('chronosys-lang', lang);
    } catch {}
  }
}

export const i18n = new I18n();
if (typeof document !== 'undefined') document.documentElement.lang = i18n.lang;
