<script>
  // Parametric, fully original SVG character portrait.
  let { look = {}, title = '', size = '100%' } = $props();
  const uid = $props.id();

  const L = $derived({
    skin: '#d8a47f', hair: '#3a2a1e', hairStyle: 'short', eyes: '#4b6b8a', cloak: '#5a3a2a', bg: '#2a2218',
    headW: 1, headH: 1, ears: 'none', ...look
  });

  const cx = 100;
  const cy = 98;
  const rx = $derived(44 * L.headW);
  const ry = $derived(54 * L.headH);
  const top = $derived(cy - ry);
  const ink = 'rgba(20,10,5,.55)';
  const shade = 'rgba(0,0,0,.22)';
  const slit = $derived(L.cat || L.snout || L.horns === 'ram');
  const mirror = 'translate(200,0) scale(-1,1)';

  const curls = $derived(
    Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI * (1.08 + (i / 8) * 0.84);
      return { x: cx + Math.cos(a) * (rx + 1), y: cy - 8 + Math.sin(a) * (ry + 2) };
    })
  );

  const spikes = $derived.by(() => {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * (1 + i / 14);
      const r = i % 2 ? 1.28 : 1.02;
      pts.push(`${cx + Math.cos(a) * (rx + 2) * (i % 2 ? 1.12 : 1)},${cy - 6 + Math.sin(a) * (ry + 2) * r}`);
    }
    return pts.join(' ');
  });

  const frill = $derived.by(() => {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * (0.95 + (i / 12) * 1.1);
      const r = i % 2 ? 1.45 : 1.12;
      pts.push(`${cx + Math.cos(a) * rx * r},${cy + Math.sin(a) * ry * r}`);
    }
    return pts.join(' ');
  });
</script>

<svg viewBox="0 0 200 220" width={size} role="img" aria-label={title || 'Character portrait'} class="portrait">
  <defs>
    <radialGradient id="bg-{uid}" cx="50%" cy="38%" r="70%">
      <stop offset="0%" stop-color={L.bg} stop-opacity="1" />
      <stop offset="100%" stop-color="#07060b" />
    </radialGradient>
    <radialGradient id="face-{uid}" cx="40%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#fff" stop-opacity=".22" />
      <stop offset="60%" stop-color="#fff" stop-opacity="0" />
      <stop offset="100%" stop-color="#000" stop-opacity=".25" />
    </radialGradient>
    <filter id="glow-{uid}" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3" />
    </filter>
    <clipPath id="clip-{uid}"><rect width="200" height="220" rx="14" /></clipPath>
  </defs>

  <g clip-path="url(#clip-{uid})">
    <rect width="200" height="220" fill="url(#bg-{uid})" />
    <!-- drifting motes -->
    {#each [[30, 40], [168, 60], [150, 24], [44, 120], [176, 140]] as [x, y], i}
      <circle cx={x} cy={y} r={1.4 + (i % 2)} fill="#f4d98b" opacity=".5" class="mote" style="animation-delay:{i * 0.9}s" />
    {/each}

    {#if L.halo}
      <ellipse cx={cx} cy={top - 10} rx="36" ry="9" fill="none" stroke="#ffe9a0" stroke-width="6" filter="url(#glow-{uid})" />
      <ellipse cx={cx} cy={top - 10} rx="34" ry="8" fill="none" stroke="#fff3c4" stroke-width="2.5" />
    {/if}

    {#if L.shell}
      <ellipse cx="100" cy="196" rx="96" ry="62" fill="#6b5a32" stroke="#3a2e18" stroke-width="3" />
      <path d="M40 170 L70 150 L100 158 L130 150 L160 170 M70 150 L66 128 M130 150 L134 128 M100 158 L100 200 M40 170 L30 205 M160 170 L170 205" stroke="#3a2e18" stroke-width="3" fill="none" />
    {/if}

    <!-- hair behind head -->
    {#if L.hairStyle === 'long' || L.hairStyle === 'flame'}
      <path
        d="M{cx - rx - 8} {cy - 6} Q{cx - rx - 16} {cy + 70} {cx - rx + 4} {cy + 84} L{cx + rx - 4} {cy + 84} Q{cx + rx + 16} {cy + 70} {cx + rx + 8} {cy - 6} Q{cx} {top - 34} {cx - rx - 8} {cy - 6}Z"
        fill={L.hair}
        class={L.hairStyle === 'flame' ? 'flame' : ''}
      />
    {/if}
    {#if L.hairStyle === 'hood'}
      <ellipse cx={cx} cy={cy - 4} rx={rx + 16} ry={ry + 16} fill={L.cloak} />
      <ellipse cx={cx} cy={cy - 4} rx={rx + 16} ry={ry + 16} fill="url(#face-{uid})" />
    {/if}
    {#if L.frill}
      <polygon points={frill} fill="#2f6b50" stroke="#1d4232" stroke-width="2" />
    {/if}

    <!-- body -->
    <path d="M14 222 C20 172 58 156 100 156 C142 156 180 172 186 222 Z" fill={L.cloak} />
    <path d="M14 222 C20 172 58 156 100 156 C142 156 180 172 186 222 Z" fill="url(#face-{uid})" opacity=".6" />
    <path d="M78 158 L100 196 L122 158" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="3" />
    {#if L.armor}
      <ellipse cx="42" cy="178" rx="30" ry="18" fill="#7d8592" stroke="#3a3f48" stroke-width="2" />
      <ellipse cx="158" cy="178" rx="30" ry="18" fill="#7d8592" stroke="#3a3f48" stroke-width="2" />
      <path d="M22 178 Q42 166 62 178 M138 178 Q158 166 178 178" stroke="#c9ced6" stroke-width="2" fill="none" opacity=".6" />
    {/if}
    <circle cx="100" cy="170" r="6" fill="#d9b45a" stroke="#6b5524" stroke-width="1.5" />
    <rect x={cx - 15} y={cy + ry - 22} width="30" height="34" fill={L.skin} />
    <rect x={cx - 15} y={cy + ry - 22} width="30" height="34" fill={shade} />

    <!-- ears -->
    {#each [false, true] as flip}
      <g transform={flip ? mirror : ''}>
        {#if L.ears === 'round'}
          <ellipse cx={cx - rx + 2} cy={cy + 4} rx="9" ry="13" fill={L.skin} stroke={shade} stroke-width="2" />
        {:else if L.ears === 'pointed'}
          <path d="M{cx - rx + 6} {cy - 8} L{cx - rx - 18} {cy - 26} Q{cx - rx - 10} {cy + 4} {cx - rx + 4} {cy + 16} Z" fill={L.skin} stroke={shade} stroke-width="2" />
        {:else if L.ears === 'wide'}
          <path d="M{cx - rx + 6} {cy - 10} L{cx - rx - 38} {cy - 16} Q{cx - rx - 20} {cy + 10} {cx - rx + 4} {cy + 14} Z" fill={L.skin} stroke={shade} stroke-width="2" />
          <path d="M{cx - rx} {cy - 4} L{cx - rx - 26} {cy - 10}" stroke="rgba(120,40,60,.45)" stroke-width="4" stroke-linecap="round" />
        {:else if L.ears === 'droop'}
          <path d="M{cx - rx + 6} {cy - 10} Q{cx - rx - 26} {cy - 6} {cx - rx - 30} {cy + 18} Q{cx - rx - 8} {cy + 18} {cx - rx + 4} {cy + 12} Z" fill={L.skin} stroke={shade} stroke-width="2" />
        {:else if L.ears === 'cat'}
          <path d="M{cx - rx + 4} {top + 30} L{cx - rx + 2} {top - 20} L{cx - 10} {top + 6} Z" fill={L.skin} stroke={shade} stroke-width="2" />
          <path d="M{cx - rx + 10} {top + 22} L{cx - rx + 9} {top - 6} L{cx - 18} {top + 10} Z" fill="#e8a0a0" opacity=".8" />
        {/if}
      </g>
    {/each}

    {#if L.horns === 'dragon'}
      {#each [false, true] as flip}
        <path transform={flip ? mirror : ''} d="M{cx - 22} {top + 14} Q{cx - rx - 8} {top - 18} {cx - rx - 14} {top - 40} Q{cx - rx + 6} {top - 6} {cx - 34} {top + 24} Z" fill="#e8dcc0" stroke="#7a6a4a" stroke-width="2" />
      {/each}
    {/if}

    <!-- head -->
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={L.skin} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#face-{uid})" />

    {#if L.snout}
      {@const sw = L.snout === 'lizard' ? 26 : 32}
      {@const sh = L.snout === 'lizard' ? 30 : 26}
      <ellipse cx={cx} cy={cy + 30} rx={sw} ry={sh} fill={L.skin} stroke={shade} stroke-width="2" />
      <ellipse cx={cx} cy={cy + 30} rx={sw} ry={sh} fill="url(#face-{uid})" />
      <circle cx={cx - 8} cy={cy + 22} r="2.6" fill={ink} />
      <circle cx={cx + 8} cy={cy + 22} r="2.6" fill={ink} />
      <path d="M{cx - sw + 6} {cy + 38} Q{cx} {cy + 48} {cx + sw - 6} {cy + 38}" stroke={ink} stroke-width="2.5" fill="none" />
      <path d="M{cx - 14} {cy + 41} l3 6 l3 -5 M{cx + 8} {cy + 42} l3 5 l3 -6" stroke="#f4ecd8" stroke-width="1.6" fill="none" />
    {/if}

    {#if L.scales}
      {#each [[-14, -38], [0, -42], [14, -38], [-7, -30], [7, -30], [-30, 14], [30, 14], [-26, 26], [26, 26]] as [dx, dy]}
        <path d="M{cx + dx - 5} {cy + dy} q5 6 10 0" stroke="rgba(0,0,0,.28)" stroke-width="1.8" fill="none" />
      {/each}
    {/if}

    {#if L.stripes}
      <path d="M{cx} {top + 4} l-4 16 M{cx - 12} {top + 8} l-2 12 M{cx + 12} {top + 8} l2 12 M{cx - rx + 4} {cy + 6} l14 4 M{cx - rx + 6} {cy + 18} l12 0 M{cx + rx - 4} {cy + 6} l-14 4 M{cx + rx - 6} {cy + 18} l-12 0" stroke="#5a3214" stroke-width="3.5" stroke-linecap="round" />
    {/if}

    {#if L.marks}
      <path d="M{cx - 30} {cy - 30} q10 8 4 22 M{cx + 30} {cy - 30} q-10 8 -4 22 M{cx} {top + 6} v14 M{cx - 26} {cy + 22} l8 6 M{cx + 26} {cy + 22} l-8 6" stroke="#3a4048" stroke-width="3" stroke-linecap="round" fill="none" />
      <circle cx={cx - 18} cy={top + 18} r="2.5" fill="#3a4048" />
      <circle cx={cx + 18} cy={top + 18} r="2.5" fill="#3a4048" />
    {/if}

    <!-- eyes -->
    <g class="eyes">
      {#each [-1, 1] as s}
        {@const ex = cx + s * 17 * L.headW}
        {@const ey = cy - 4}
        {#if L.beak}
          <circle cx={ex} cy={ey} r="6" fill="#111" />
          <circle cx={ex} cy={ey} r="3.6" fill={L.eyes} />
          <circle cx={ex + 1.2} cy={ey - 1.2} r="1.2" fill="#fff" />
        {:else}
          {#if L.eyeGlow}
            <ellipse cx={ex} cy={ey} rx="9" ry="6" fill={L.eyes} filter="url(#glow-{uid})" opacity=".9" />
          {/if}
          <ellipse cx={ex} cy={ey} rx="8.5" ry="5.6" fill={L.cat || L.snout ? L.eyes : '#f6efe2'} />
          {#if L.cat || L.snout}
            <ellipse cx={ex} cy={ey} rx="1.5" ry="5" fill="#111" />
          {:else}
            <circle cx={ex} cy={ey} r="4" fill={L.eyes} />
            <circle cx={ex} cy={ey} r={L.eyeGlow ? 1.4 : 2} fill={L.eyeGlow ? '#fff' : '#120c08'} />
          {/if}
          <circle cx={ex + 1.6} cy={ey - 1.6} r="1.2" fill="#fff" opacity=".9" />
          <path d="M{ex - 9} {ey - 1} Q{ex} {ey - 8} {ex + 9} {ey - 1}" stroke={ink} stroke-width="1.8" fill="none" />
        {/if}
      {/each}
    </g>

    <!-- brows -->
    {#if !L.beak && !L.snout}
      {#each [-1, 1] as s}
        {@const ex = cx + s * 17 * L.headW}
        <path
          d="M{ex - 10} {cy - (L.brow ? 13 : 15)} Q{ex} {cy - (L.brow ? 17 : 20)} {ex + 10} {cy - (L.brow ? 12 : 15)}"
          transform={s > 0 ? `translate(${2 * ex},0) scale(-1,1)` : ''}
          stroke={L.hair !== 'none' && L.hairStyle !== 'flame' ? L.hair : 'rgba(0,0,0,.35)'}
          stroke-width={L.brow ? 5 : 3}
          stroke-linecap="round"
          fill="none"
        />
      {/each}
    {/if}

    <!-- nose -->
    {#if L.cat}
      <path d="M{cx - 6} {cy + 14} L{cx + 6} {cy + 14} L{cx} {cy + 21} Z" fill="#c9686e" />
      <path d="M{cx} {cy + 21} v6 M{cx - 9} {cy + 30} Q{cx - 4} {cy + 33} {cx} {cy + 27} Q{cx + 4} {cy + 33} {cx + 9} {cy + 30}" stroke={ink} stroke-width="2" fill="none" />
      <path d="M{cx - 14} {cy + 22} l-30 -4 M{cx - 14} {cy + 26} l-30 4 M{cx + 14} {cy + 22} l30 -4 M{cx + 14} {cy + 26} l30 4" stroke="rgba(255,255,255,.7)" stroke-width="1.2" />
    {:else if L.beak}
      <path d="M{cx - 14} {cy + 4} L{cx + 14} {cy + 4} L{cx} {cy + 46} Z" fill="#c9a24a" stroke="#6b5524" stroke-width="2" />
      <path d="M{cx - 14} {cy + 4} L{cx} {cy + 22} L{cx + 14} {cy + 4}" fill="none" stroke="#6b5524" stroke-width="1.5" />
    {:else if L.beakMouth}
      <path d="M{cx - 4} {cy + 14} h8" stroke={ink} stroke-width="2.5" stroke-linecap="round" />
      <path d="M{cx - 22} {cy + 26} Q{cx} {cy + 40} {cx + 22} {cy + 26} Q{cx} {cy + 32} {cx - 22} {cy + 26}" fill="rgba(0,0,0,.3)" />
    {:else if !L.snout}
      {#if L.nose === 'big'}
        <ellipse cx={cx} cy={cy + 14} rx="9" ry="10" fill={L.skin} stroke={shade} stroke-width="2" />
        <ellipse cx={cx - 2} cy={cy + 10} rx="3" ry="4" fill="#fff" opacity=".25" />
      {:else if L.nose === 'cow'}
        <ellipse cx={cx} cy={cy + 18} rx="14" ry="9" fill="#c9b0b8" stroke={shade} stroke-width="2" />
        <circle cx={cx - 5} cy={cy + 19} r="2.2" fill={ink} />
        <circle cx={cx + 5} cy={cy + 19} r="2.2" fill={ink} />
      {:else if L.nose === 'pointy'}
        <path d="M{cx - 4} {cy + 2} L{cx + 5} {cy + 22} L{cx - 5} {cy + 18} Z" fill={L.skin} stroke={shade} stroke-width="2" />
      {:else}
        <path d="M{cx + 1} {cy + 2} Q{cx - 6} {cy + 16} {cx} {cy + 18} Q{cx + 4} {cy + 19} {cx + 6} {cy + 16}" stroke={shade} stroke-width="2.4" fill="none" stroke-linecap="round" />
      {/if}
      <!-- mouth -->
      <path d="M{cx - 11} {cy + 31} Q{cx} {cy + 37} {cx + 11} {cy + 31}" stroke={ink} stroke-width="2.4" fill="none" stroke-linecap="round" />
    {/if}

    {#if L.freckles}
      {#each [[-24, 12], [-19, 16], [-27, 18], [24, 12], [19, 16], [27, 18]] as [dx, dy]}
        <circle cx={cx + dx} cy={cy + dy} r="1.3" fill="#9a5a34" opacity=".7" />
      {/each}
    {/if}

    <!-- tusks & fangs -->
    {#if L.tusks === 'big'}
      <path d="M{cx - 14} {cy + 34} L{cx - 11} {cy + 16} L{cx - 7} {cy + 33} Z M{cx + 14} {cy + 34} L{cx + 11} {cy + 16} L{cx + 7} {cy + 33} Z" fill="#f4ecd8" stroke="#8a7a5a" stroke-width="1.2" />
    {:else if L.tusks === 'small' || L.tusks === 'tiny'}
      {@const h = L.tusks === 'small' ? 10 : 6}
      <path d="M{cx - 11} {cy + 33} L{cx - 9} {cy + 33 - h} L{cx - 6} {cy + 33} Z M{cx + 11} {cy + 33} L{cx + 9} {cy + 33 - h} L{cx + 6} {cy + 33} Z" fill="#f4ecd8" stroke="#8a7a5a" stroke-width="1" />
    {:else if L.tusks === 'fangs'}
      <path d="M{cx - 7} {cy + 33} l2 6 l2 -5 M{cx + 3} {cy + 34} l2 5 l2 -6" fill="#f4ecd8" stroke="#8a7a5a" stroke-width="1" />
    {/if}

    <!-- beards -->
    {#if L.beard === 'stubble'}
      <path d="M{cx - rx + 8} {cy + 14} Q{cx - rx + 14} {cy + ry - 4} {cx} {cy + ry} Q{cx + rx - 14} {cy + ry - 4} {cx + rx - 8} {cy + 14} Q{cx} {cy + 30} {cx - rx + 8} {cy + 14}Z" fill={L.hair} opacity=".22" />
    {:else if L.beard === 'sideburns'}
      {#each [false, true] as flip}
        <path transform={flip ? mirror : ''} d="M{cx - rx + 2} {cy - 10} Q{cx - rx} {cy + 30} {cx - rx + 18} {cy + 44} L{cx - rx + 16} {cy + 20} L{cx - rx + 10} {cy - 10}Z" fill={L.hair} />
      {/each}
    {:else if L.beard}
      {@const len = L.beard === 'short' ? 22 : 62}
      <path
        d="M{cx - rx + 4} {cy + 2} Q{cx - rx + 2} {cy + ry + len * 0.5} {cx} {cy + ry + len} Q{cx + rx - 2} {cy + ry + len * 0.5} {cx + rx - 4} {cy + 2} Q{cx + rx - 12} {cy + 30} {cx + 14} {cy + 38} Q{cx} {cy + 42} {cx - 14} {cy + 38} Q{cx - rx + 12} {cy + 30} {cx - rx + 4} {cy + 2}Z"
        fill={L.hair}
      />
      <path d="M{cx - 20} {cy + 28} Q{cx - 10} {cy + 22} {cx} {cy + 27} Q{cx + 10} {cy + 22} {cx + 20} {cy + 28} Q{cx + 10} {cy + 30} {cx} {cy + 30} Q{cx - 10} {cy + 30} {cx - 20} {cy + 28}Z" fill={L.hair} />
      <path d="M{cx - 12} {cy + 33} Q{cx} {cy + 38} {cx + 12} {cy + 33}" stroke={ink} stroke-width="2" fill="none" />
      {#if L.beard === 'braided'}
        {#each [0, 1, 2, 3] as i}
          <path d="M{cx - 10} {cy + ry + 14 + i * 11} h20" stroke="#d9b45a" stroke-width={i === 3 ? 4 : 2} opacity={i === 3 ? 1 : 0.5} />
        {/each}
      {/if}
      <path d="M{cx - 18} {cy + ry} q4 14 0 26 M{cx + 18} {cy + ry} q-4 14 0 26 M{cx} {cy + ry + 6} v20" stroke="rgba(0,0,0,.25)" stroke-width="1.5" fill="none" />
    {/if}

    <!-- front hair -->
    {#if ['short', 'long', 'curly', 'wild', 'flame'].includes(L.hairStyle) || L.hairStyle === 'hood'}
      {@const fill = L.hairStyle === 'hood' ? L.cloak : L.hair}
      {#if L.hairStyle === 'curly'}
        {#each curls as c}
          <circle cx={c.x} cy={c.y} r="12" fill={L.hair} />
          <circle cx={c.x - 3} cy={c.y - 3} r="4" fill="#fff" opacity=".12" />
        {/each}
      {:else if L.hairStyle === 'wild'}
        <polygon points={spikes} fill={L.hair} />
      {:else}
        <path
          d="M{cx - rx - 3} {cy - 6} C{cx - rx - 3} {top - 20} {cx + rx + 3} {top - 20} {cx + rx + 3} {cy - 6} C{cx + rx - 6} {top + 16} {cx + 12} {top + 22} {cx} {top + 24} C{cx - 16} {top + 20} {cx - rx + 6} {top + 18} {cx - rx - 3} {cy - 6}Z"
          {fill}
          class={L.hairStyle === 'flame' ? 'flame' : ''}
        />
        {#if L.hairStyle === 'flame'}
          {#each [-30, -12, 8, 26] as dx, i}
            <path d="M{cx + dx - 10} {top + 4} Q{cx + dx - 6} {top - 30 - (i % 2) * 14} {cx + dx + 2} {top - 40 - (i % 2) * 10} Q{cx + dx + 4} {top - 18} {cx + dx + 12} {top + 2}Z" fill={i % 2 ? '#ffd36b' : '#ff7a2e'} class="flame" style="animation-delay:{i * 0.2}s" />
          {/each}
        {/if}
        <path d="M{cx - rx + 10} {top + 6} Q{cx - 10} {top - 6} {cx + 14} {top + 2}" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none" />
      {/if}
    {:else if L.hairStyle === 'topknot'}
      <ellipse cx={cx} cy={top - 4} rx="13" ry="11" fill={L.hair} />
      <path d="M{cx - 8} {top + 2} h16" stroke="#d9b45a" stroke-width="3" />
      <path d="M{cx - rx + 4} {cy - 20} C{cx - rx + 6} {top - 6} {cx + rx - 6} {top - 6} {cx + rx - 4} {cy - 20} C{cx + 20} {top + 10} {cx - 20} {top + 10} {cx - rx + 4} {cy - 20}Z" fill={L.hair} opacity=".85" />
    {:else if L.hairStyle === 'mohawk'}
      <path d="M{cx - 8} {top + 18} L{cx - 10} {top - 6} L{cx - 4} {top - 22} L{cx} {top - 8} L{cx + 4} {top - 24} L{cx + 10} {top - 6} L{cx + 8} {top + 18}Z" fill={L.hair} />
    {:else if L.hairStyle === 'feathers'}
      {#each [-24, -12, 0, 12, 24] as dx, i}
        <path d="M{cx + dx - 6} {top + 16} Q{cx + dx * 1.6} {top - 24 - (2 - Math.abs(i - 2)) * 6} {cx + dx + 6} {top + 16}Z" fill={L.hair} stroke="#3a3a48" stroke-width="1" />
      {/each}
    {/if}

    {#if L.hairStyle === 'hood'}
      <path d="M{cx - rx - 10} {cy + 30} Q{cx - rx - 14} {top - 24} {cx} {top - 22} Q{cx + rx + 14} {top - 24} {cx + rx + 10} {cy + 30}" stroke={L.cloak} stroke-width="10" fill="none" />
      <path d="M{cx - rx - 6} {cy + 20} Q{cx - rx - 8} {top - 16} {cx} {top - 16} Q{cx + rx + 8} {top - 16} {cx + rx + 6} {cy + 20}" stroke="#d9b45a" stroke-width="2" fill="none" opacity=".8" />
    {/if}

    {#if L.goggles}
      <path d="M{cx - rx} {top + 26} Q{cx} {top + 18} {cx + rx} {top + 26}" stroke="#4a3220" stroke-width="6" fill="none" />
      <circle cx={cx - 15} cy={top + 22} r="10" fill="#7fd3e6" stroke="#b08a3a" stroke-width="3.5" opacity=".95" />
      <circle cx={cx + 15} cy={top + 22} r="10" fill="#7fd3e6" stroke="#b08a3a" stroke-width="3.5" opacity=".95" />
      <path d="M{cx - 19} {top + 18} l5 -2 M{cx + 11} {top + 18} l5 -2" stroke="#fff" stroke-width="2" />
    {/if}
    {#if L.glasses}
      <circle cx={cx - 17} cy={cy - 4} r="10" fill="none" stroke="#c9a24a" stroke-width="2" />
      <circle cx={cx + 17} cy={cy - 4} r="10" fill="none" stroke="#c9a24a" stroke-width="2" />
      <path d="M{cx - 7} {cy - 5} Q{cx} {cy - 9} {cx + 7} {cy - 5}" stroke="#c9a24a" stroke-width="2" fill="none" />
    {/if}

    {#if L.horns === 'ram'}
      {#each [false, true] as flip}
        <path transform={flip ? mirror : ''} d="M{cx - 16} {top + 14} C{cx - 30} {top - 24} {cx - rx - 26} {top - 6} {cx - rx - 16} {top + 26} C{cx - rx - 10} {top + 44} {cx - rx + 6} {top + 36} {cx - rx + 2} {top + 24}" stroke="#2a2026" stroke-width="10" fill="none" stroke-linecap="round" />
        <path transform={flip ? mirror : ''} d="M{cx - 18} {top + 10} C{cx - 30} {top - 18} {cx - rx - 20} {top - 4} {cx - rx - 14} {top + 22}" stroke="#6b5560" stroke-width="2.5" fill="none" />
      {/each}
    {/if}
  </g>
  <rect x="1.5" y="1.5" width="197" height="217" rx="13" fill="none" stroke="#d9b45a" stroke-opacity=".55" stroke-width="2" />
</svg>

<style>
  .portrait {
    display: block;
    height: auto;
  }
  .eyes {
    transform-box: fill-box;
    transform-origin: center;
    animation: blink 7s infinite;
  }
  .flame {
    transform-box: fill-box;
    transform-origin: bottom center;
    animation: flicker 1.4s ease-in-out infinite alternate;
  }
  .mote {
    animation: drift 6s ease-in-out infinite;
  }
  @keyframes blink {
    0%, 95%, 100% { transform: scaleY(1); }
    97% { transform: scaleY(0.1); }
  }
  @keyframes flicker {
    from { transform: scaleY(1) skewX(0deg); }
    to { transform: scaleY(1.08) skewX(-3deg); }
  }
  @keyframes drift {
    0%, 100% { transform: translateY(0); opacity: 0.2; }
    50% { transform: translateY(-8px); opacity: 0.7; }
  }
  @media (prefers-reduced-motion: reduce) {
    .eyes, .flame, .mote { animation: none; }
  }
</style>
