<script>
  import Nav from '../lib/components/Nav.svelte';
  import Lobby from '../lib/play/components/Lobby.svelte';
  import Table from '../lib/play/components/Table.svelte';
  import { game } from '../lib/play/game.svelte.js';
</script>

<Nav page="play" />
<main id="top" class="subpage play">
  {#if game.role}
    <Table />
  {:else}
    <Lobby />
  {/if}
</main>

<style>
  .play { padding-top: 84px; }
</style>
