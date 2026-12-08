import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

const page = (f) => fileURLToPath(new URL(f, import.meta.url));

export default defineConfig({
  plugins: [svelte()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        species: page('./species.html'),
        shop: page('./shop.html'),
        chronicle: page('./chronicle.html'),
        play: page('./play.html')
      }
    }
  }
});
