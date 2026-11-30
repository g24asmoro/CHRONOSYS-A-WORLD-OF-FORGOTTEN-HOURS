# Chronosys — A World of Forgotten Hours

Landing page for **Chronosys**, a fantasy campaign setting for Dungeons & Dragons 5th Edition (2014).
Built with [Svelte 5](https://svelte.dev) + [Vite](https://vite.dev).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## What's inside

- **Hero**: an animated scene of the shattered clock over Elarion
- **World & History**: the four ages, from the Era Before Time to the Era of Kingdoms
- **Elarion**: an interactive map of the five realms
- **Species**: the 19 species from the setting, with a filter, search, and a detail dialog (traits and subraces)
- **Factions and the Divine Six**
- **EN / ID language switch** (choice is remembered in the browser)

## Structure

```
src/
  App.svelte
  app.css
  lib/
    components/   # page sections + Portrait (parametric SVG characters)
    data/
      world.js    # setting lore
      raceLore.js # race flavor + portrait settings
      races.json  # D&D 5e (2014) rules data
```

## Credits

Species rules follow D&D 5e (2014): PHB, VGM, EEPC, TTP, and ERLW.
All illustrations are original SVG art. Dungeons & Dragons is a trademark of Wizards of the Coast. This is unofficial fan content.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages via
[.github/workflows/deploy.yml](.github/workflows/deploy.yml).
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
