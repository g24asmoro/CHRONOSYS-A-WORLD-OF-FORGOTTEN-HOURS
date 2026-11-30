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
- **Eldermere**: the starting town, its places, notable folk, and nearby locations
- **Peoples**: the 19 races from the setting, with a filter, search, and a detail dialog (traits and subraces)
- **Factions, the Divine Six, and Magic**: plus a sealed *DM Secrets* panel
- **Campaign Seed**: *The Lost Hour*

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
      races.json  # rules data extracted from 5e.tools (2014)
```

## Credits

Race rules data comes from [5e.tools (2014)](https://2014.5e.tools/races.html), using PHB, VGM, EEPC, TTP, and ERLW sources.
All illustrations are original SVG art. Dungeons & Dragons is a trademark of Wizards of the Coast. This is unofficial fan content.
