<script>
  // Draws a battle map from a layout (modules/maps.js). Everything is in grid-cell units.
  let { layout, cell = 56 } = $props();
  const L = $derived(layout);
  const uid = 'm' + Math.random().toString(36).slice(2, 7);
  const id = (n) => `${uid}-${n}`;
  const fillFor = (f) => `url(#${id('p-' + f)})`;

  // deterministic pseudo-random for scattered details
  const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const chairsFor = (o) => {
    const n = o.chairs ?? 0, out = [];
    if (!n) return out;
    if (o.round) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        out.push([o.w / 2 + Math.cos(a) * (o.w / 2 + 0.28) - 0.2, o.h / 2 + Math.sin(a) * (o.h / 2 + 0.28) - 0.2]);
      }
    } else {
      const per = Math.ceil(n / 2);
      for (let i = 0; i < per; i++) out.push([((i + 0.5) / per) * o.w - 0.2, -0.5]);
      for (let i = 0; i < n - per; i++) out.push([((i + 0.5) / (n - per)) * o.w - 0.2, o.h + 0.1]);
    }
    return out;
  };
  const rubble = (o) => { const r = rnd(Math.round(o.x * 97 + o.y * 31) + 7); return Array.from({ length: 9 }, () => [r() * o.w, r() * o.h, 0.12 + r() * 0.22, r() * 360]); };
  const fencePosts = (o) => {
    const out = [];
    for (let i = 0; i < o.pts.length - 1; i++) {
      const [ax, ay] = o.pts[i], [bx, by] = o.pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay)));
      for (let k = 0; k <= n; k++) out.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
    }
    return out;
  };
  const papers = (o) => { const r = rnd(Math.round(o.x * 13 + o.y * 7) + 3); return Array.from({ length: 6 }, () => [r() * (o.w - 0.4), r() * (o.h - 0.3), r() * 70 - 35]); };
</script>

{#if L}
  <svg class="mapart" width={L.cols * cell} height={L.rows * cell} viewBox="0 0 {L.cols} {L.rows}" aria-hidden="true">
    <defs>
      <!-- floor patterns -->
      <pattern id={id('p-wood')} width="2" height="1" patternUnits="userSpaceOnUse">
        <rect width="2" height="1" fill="#7a5232" />
        <rect y="0" width="2" height="0.25" fill="#82593a" /><rect y="0.5" width="2" height="0.25" fill="#835a37" />
        <path d="M0 .25H2M0 .5H2M0 .75H2M0 1H2" stroke="#4e321c" stroke-width="0.025" />
        <path d="M.7 0V.25M1.6 .25V.5M.3 .5V.75M1.2 .75V1" stroke="#4e321c" stroke-width="0.025" />
      </pattern>
      <pattern id={id('p-wood-dark')} width="2" height="1" patternUnits="userSpaceOnUse">
        <rect width="2" height="1" fill="#55392a" />
        <path d="M0 .33H2M0 .66H2M0 1H2" stroke="#33221a" stroke-width="0.03" />
        <path d="M.9 0V.33M.4 .33V.66M1.5 .66V1" stroke="#33221a" stroke-width="0.03" />
      </pattern>
      <pattern id={id('p-flag')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#6f6b72" />
        <rect x=".03" y=".03" width=".44" height=".44" fill="#7a767d" /><rect x=".53" y=".03" width=".44" height=".44" fill="#726e75" />
        <rect x=".03" y=".53" width=".44" height=".44" fill="#757178" /><rect x=".53" y=".53" width=".44" height=".44" fill="#7c7880" />
      </pattern>
      <pattern id={id('p-flag-old')} width="2" height="2" patternUnits="userSpaceOnUse">
        <rect width="2" height="2" fill="#4c4852" />
        <rect x=".04" y=".04" width=".92" height=".92" fill="#55515b" /><rect x="1.04" y=".04" width=".92" height=".92" fill="#4f4b55" />
        <rect x=".04" y="1.04" width=".92" height=".92" fill="#524e58" /><rect x="1.04" y="1.04" width=".92" height=".92" fill="#58545e" />
        <path d="M.2 .3L.5 .55L.45 .8M1.3 1.2L1.6 1.5M1.7 .2L1.5 .5" stroke="#2c2930" stroke-width="0.03" fill="none" />
        <circle cx="1.4" cy=".7" r=".08" fill="#3e5a34" opacity=".6" /><circle cx=".6" cy="1.6" r=".1" fill="#3e5a34" opacity=".5" />
      </pattern>
      <pattern id={id('p-tile')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#3a3746" /><rect width=".5" height=".5" fill="#433f52" /><rect x=".5" y=".5" width=".5" height=".5" fill="#433f52" />
      </pattern>
      <pattern id={id('p-core')} width="2" height="2" patternUnits="userSpaceOnUse">
        <rect width="2" height="2" fill="#262c40" />
        <rect x=".04" y=".04" width=".92" height=".92" fill="#2c3349" /><rect x="1.04" y="1.04" width=".92" height=".92" fill="#2e354c" />
        <rect x="1.04" y=".04" width=".92" height=".92" fill="#283045" /><rect x=".04" y="1.04" width=".92" height=".92" fill="#2a3147" />
      </pattern>
      <pattern id={id('p-cobble')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#55525a" />
        <rect x=".04" y=".05" width=".42" height=".38" rx=".12" fill="#6b6870" /><rect x=".52" y=".02" width=".44" height=".42" rx=".12" fill="#636068" />
        <rect x=".02" y=".52" width=".36" height=".42" rx=".12" fill="#67646c" /><rect x=".43" y=".5" width=".53" height=".45" rx=".12" fill="#6e6b73" />
      </pattern>
      <pattern id={id('p-grass')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#4a6b37" />
        <path d="M.2 .3l.04-.12M.24 .3l.06-.1M.7 .7l.03-.12M.74 .7l.06-.1M.55 .2l.02-.1M.15 .8l.04-.1" stroke="#5d8245" stroke-width="0.03" />
        <circle cx=".85" cy=".25" r=".05" fill="#3f5c2f" /><circle cx=".35" cy=".65" r=".06" fill="#3f5c2f" />
      </pattern>
      <pattern id={id('p-grass-dark')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#3a5530" />
        <path d="M.2 .3l.04-.12M.7 .7l.03-.12M.5 .15l.03-.1" stroke="#4b6a3a" stroke-width="0.03" />
        <circle cx=".75" cy=".3" r=".07" fill="#2f4628" />
      </pattern>
      <pattern id={id('p-dirt')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#86683f" />
        <circle cx=".2" cy=".3" r=".04" fill="#6f5532" /><circle cx=".7" cy=".6" r=".05" fill="#6f5532" /><circle cx=".5" cy=".9" r=".03" fill="#9a7a4a" />
      </pattern>
      <pattern id={id('p-field')} width="1" height=".5" patternUnits="userSpaceOnUse">
        <rect width="1" height=".5" fill="#7a6b3c" /><path d="M0 .25H1" stroke="#5f5230" stroke-width="0.08" />
        <path d="M.2 .12l.03-.08M.6 .38l.03-.08" stroke="#8f8250" stroke-width="0.03" />
      </pattern>
      <pattern id={id('p-void')} width="1" height="1" patternUnits="userSpaceOnUse">
        <rect width="1" height="1" fill="#0c0b11" /><circle cx=".3" cy=".4" r=".02" fill="#1c1a24" />
      </pattern>
      <radialGradient id={id('fire')}><stop offset="0" stop-color="#ffe7a0" /><stop offset=".45" stop-color="#f08a2c" /><stop offset="1" stop-color="#7a2a10" stop-opacity="0" /></radialGradient>
      <radialGradient id={id('glow')}><stop offset="0" stop-color="#ffe7a0" stop-opacity=".9" /><stop offset="1" stop-color="#ffe7a0" stop-opacity="0" /></radialGradient>
      <radialGradient id={id('blue')}><stop offset="0" stop-color="#c8f4ff" /><stop offset=".4" stop-color="#5fb8e8" stop-opacity=".8" /><stop offset="1" stop-color="#2a5ab0" stop-opacity="0" /></radialGradient>
      <radialGradient id={id('tree')} cx=".4" cy=".35"><stop offset="0" stop-color="#6e9a4a" /><stop offset=".7" stop-color="#3e6a30" /><stop offset="1" stop-color="#2c4e22" /></radialGradient>
      <linearGradient id={id('stairs-dark')} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5660" /><stop offset="1" stop-color="#0c0b11" /></linearGradient>
      <filter id={id('shadow')} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0.06" dy="0.08" stdDeviation="0.06" flood-color="#000" flood-opacity=".55" /></filter>
      <filter id={id('blur')}><feGaussianBlur stdDeviation="0.25" /></filter>
    </defs>

    <!-- base + floors -->
    <rect width={L.cols} height={L.rows} fill={fillFor(L.base)} />
    {#each L.areas as a}<rect x={a.x} y={a.y} width={a.w} height={a.h} fill={fillFor(a.floor)} />{/each}
    {#if L.base === 'void'}{#each L.areas as a}<rect x={a.x} y={a.y} width={a.w} height={a.h} fill="none" stroke="#000" stroke-opacity=".6" stroke-width=".35" />{/each}{/if}

    <!-- objects -->
    {#each L.objects as o}
      {#if o.t === 'fence'}
        <polyline points={o.pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#6a4a2a" stroke-width=".12" stroke-dasharray=".7 .25" />
        {#each fencePosts(o) as [fx, fy]}<rect x={fx - 0.07} y={fy - 0.07} width=".14" height=".14" fill="#4a3018" />{/each}
      {:else}
        <g transform="translate({o.x} {o.y})" filter={['tree', 'rug', 'roots', 'papers', 'rings', 'shade', 'field'].includes(o.t) ? undefined : `url(#${id('shadow')})`}>
          {#if o.t === 'table'}
            {#each chairsFor(o) as [cx, cy]}<rect x={cx} y={cy} width=".4" height=".4" rx=".06" fill="#5a3a20" stroke="#2a1a0c" stroke-width=".03" />{/each}
            {#if o.round}<ellipse cx={o.w / 2} cy={o.h / 2} rx={o.w / 2} ry={o.h / 2} fill="#8a5a32" stroke="#3a2410" stroke-width=".05" />
            {:else}<rect width={o.w} height={o.h} rx=".06" fill={o.stone ? '#6a6670' : '#8a5a32'} stroke={o.stone ? '#2a2830' : '#3a2410'} stroke-width=".05" transform={o.broken ? `rotate(12 ${o.w / 2} ${o.h / 2})` : ''} />{/if}
            {#if o.stone}<rect x=".2" y=".2" width={o.w - 0.4} height={o.h - 0.4} fill="none" stroke="#f4d98b" stroke-opacity=".35" stroke-width=".04" />{/if}
          {:else if o.t === 'bar'}
            <rect width={o.w} height={o.h} rx=".08" fill="#6a4022" stroke="#2a1a0c" stroke-width=".05" /><rect x=".05" y=".06" width={o.w - 0.1} height=".18" fill="#8a5a32" />
            {#each [1.2, 3, 5.2, 7] as m}{#if m < o.w}<circle cx={m} cy={o.h * 0.6} r=".11" fill="#c9a24a" />{/if}{/each}
          {:else if o.t === 'shelf'}
            <rect width={o.w} height={o.h} fill="#4e321c" stroke="#24160a" stroke-width=".04" transform={o.broken ? `rotate(6 ${o.w / 2} 0)` : ''} />
            {#each Array(Math.floor(Math.max(o.w, o.h) / 0.28)) as _, i}
              {#if o.w > o.h}<rect x={0.06 + i * 0.28} y=".07" width=".2" height={o.h - 0.14} fill={['#7a2a2a', '#2a4a7a', '#4a6a2a', '#8a6a2a'][i % 4]} />
              {:else}<rect x=".07" y={0.06 + i * 0.28} width={o.w - 0.14} height=".2" fill={['#7a2a2a', '#2a4a7a', '#4a6a2a', '#8a6a2a'][i % 4]} />{/if}
            {/each}
          {:else if o.t === 'barrel'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#7a4a22" stroke="#2a1a0c" stroke-width=".05" />
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2 - 0.12} fill="none" stroke="#4a4a50" stroke-width=".05" /><circle cx={o.w / 2} cy={o.h / 2} r=".08" fill="#4a2a10" />
          {:else if o.t === 'crate'}
            <rect width={o.w} height={o.h} fill="#8a6a3a" stroke="#3a2a10" stroke-width=".05" /><path d="M0 0L{o.w} {o.h}M{o.w} 0L0 {o.h}" stroke="#5a4220" stroke-width=".06" />
          {:else if o.t === 'fireplace'}
            <rect width={o.w} height={o.h} fill="#55515a" stroke="#22202a" stroke-width=".06" />
            <ellipse cx={o.w / 2} cy={o.h / 2} rx={Math.max(o.w, o.h) * 0.45} ry={Math.max(o.w, o.h) * 0.45} fill={`url(#${id('fire')})`} class="flicker" />
            <circle cx={o.w / 2} cy={o.h / 2} r={Math.max(o.w, o.h) * 1.3} fill={`url(#${id('glow')})`} opacity=".25" />
          {:else if o.t === 'rug'}
            <rect width={o.w} height={o.h} rx=".1" fill="#6a2424" /><rect x=".15" y=".15" width={o.w - 0.3} height={o.h - 0.3} fill="none" stroke="#c9a24a" stroke-width=".06" />
            <rect x=".35" y=".35" width={o.w - 0.7} height={o.h - 0.7} fill="none" stroke="#c9a24a" stroke-opacity=".5" stroke-width=".04" />
          {:else if o.t === 'stairs'}
            <rect width={o.w} height={o.h} fill={o.dark ? `url(#${id('stairs-dark')})` : '#6a5a48'} stroke="#2a2018" stroke-width=".05" />
            {#each Array(7) as _, i}
              {#if o.dir === 'n' || o.dir === 's'}<path d="M0 {(i + 1) * (o.h / 8)}H{o.w}" stroke="#000" stroke-opacity=".45" stroke-width=".04" />
              {:else}<path d="M{(i + 1) * (o.w / 8)} 0V{o.h}" stroke="#000" stroke-opacity=".45" stroke-width=".04" />{/if}
            {/each}
          {:else if o.t === 'bed'}
            <rect width={o.w} height={o.h} rx=".08" fill="#5a3a20" /><rect x=".08" y=".5" width={o.w - 0.16} height={o.h - 0.6} fill="#6a5a8a" /><rect x=".12" y=".1" width={o.w - 0.24} height=".35" rx=".08" fill="#e9dfc8" />
          {:else if o.t === 'chair'}
            <rect width={o.w} height={o.h} rx=".1" fill="#5a3a20" stroke="#2a1a0c" stroke-width=".04" />
          {:else if o.t === 'lamp' || o.t === 'candle'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.t === 'lamp' ? 1.6 : 0.8} fill={`url(#${id('glow')})`} opacity=".45" class="flicker" />
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#2a2420" stroke="#c9a24a" stroke-width=".04" /><circle cx={o.w / 2} cy={o.h / 2} r={o.w / 4} fill="#ffe7a0" />
          {:else if o.t === 'cobweb'}
            <path d="M0 0L{o.w} {o.h}M0 0L{o.w} {o.h * 0.3}M0 0L{o.w * 0.3} {o.h}M{o.w * 0.3} 0Q{o.w * 0.25} {o.h * 0.25} 0 {o.h * 0.3}M{o.w * 0.6} 0Q{o.w * 0.5} {o.h * 0.5} 0 {o.h * 0.6}" stroke="#d8d2c8" stroke-opacity=".5" stroke-width=".025" fill="none" />
          {:else if o.t === 'stall'}
            <rect width={o.w} height={o.h} fill="#8a6a3a" />
            {#each Array(Math.ceil(o.w / 0.4)) as _, i}<rect x={i * 0.4} width=".2" height={o.h * 0.55} fill={o.color} /><rect x={i * 0.4 + 0.2} width=".2" height={o.h * 0.55} fill="#efe3c6" />{/each}
            <rect width={o.w} height={o.h} fill="none" stroke="#2a1a0c" stroke-width=".05" />
          {:else if o.t === 'cart'}
            <g transform={o.broken ? `rotate(-18 ${o.w / 2} ${o.h / 2})` : ''}>
              <rect width={o.w} height={o.h} fill="#7a5232" stroke="#2a1a0c" stroke-width=".05" />
              <path d="M.2 .2H{o.w - 0.2}M.2 {o.h - 0.2}H{o.w - 0.2}" stroke="#4e321c" stroke-width=".05" />
              <rect x=".3" y="-.15" width=".5" height=".15" fill="#2a1a0c" /><rect x={o.w - 0.8} y={o.h} width=".5" height=".15" fill="#2a1a0c" opacity={o.broken ? 0 : 1} />
              <rect x={o.w} y={o.h / 2 - 0.05} width=".7" height=".1" fill="#4e321c" />
            </g>
          {:else if o.t === 'well'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#6a6670" stroke="#2a2830" stroke-width=".06" />
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2 - 0.25} fill="#0e1a24" /><circle cx={o.w / 2 - 0.1} cy={o.h / 2 - 0.1} r=".12" fill="#4a7a9a" opacity=".5" />
            <rect x="-.1" y={o.h / 2 - 0.05} width={o.w + 0.2} height=".1" fill="#5a3a20" />
          {:else if o.t === 'tree'}
            <ellipse cx={o.w / 2 + 0.15} cy={o.h / 2 + 0.2} rx={o.w / 2} ry={o.h / 2} fill="#000" opacity=".3" />
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill={`url(#${id('tree')})`} stroke="#22401a" stroke-width=".05" />
            <circle cx={o.w * 0.32} cy={o.h * 0.38} r={o.w * 0.22} fill="#7aa652" opacity=".35" /><circle cx={o.w * 0.62} cy={o.h * 0.62} r={o.w * 0.2} fill="#2c4e22" opacity=".4" />
          {:else if o.t === 'bush'}
            <ellipse cx={o.w / 2} cy={o.h / 2} rx={o.w / 2} ry={o.h / 2} fill="#3e6a30" stroke="#22401a" stroke-width=".04" />
            <circle cx={o.w * 0.3} cy={o.h * 0.4} r={o.h * 0.25} fill="#4e7a3a" />
          {:else if o.t === 'rock'}
            <ellipse cx={o.w / 2} cy={o.h / 2} rx={o.w / 2} ry={o.h / 2} fill="#7a767d" stroke="#3a3840" stroke-width=".05" /><ellipse cx={o.w * 0.4} cy={o.h * 0.35} rx={o.w * 0.2} ry={o.h * 0.15} fill="#9a969d" />
          {:else if o.t === 'scarecrow'}
            <path d="M.5 0V1M.05 .35H.95" stroke="#6a4a2a" stroke-width=".1" /><circle cx=".5" cy=".18" r=".17" fill="#c9a24a" /><path d="M.25 .35L.75 .35L.65 .75L.35 .75Z" fill="#6a4a5a" />
          {:else if o.t === 'pillar'}
            {#if o.broken}<path d="M.1 .5L.3 .1L.7 .15L.9 .5L.7 .9L.25 .85Z" transform="scale({o.w})" fill="#6a6670" stroke="#2a2830" stroke-width=".05" />
            {:else}<circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#7a767d" stroke="#2a2830" stroke-width=".06" /><circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2 - 0.12} fill="none" stroke="#9a969d" stroke-width=".04" />{/if}
          {:else if o.t === 'rubble'}
            {#each rubble(o) as [rx, ry, s, a]}<rect x={rx} y={ry} width={s} height={s * 0.8} fill="#6a6670" stroke="#2a2830" stroke-width=".02" transform="rotate({a} {rx} {ry})" />{/each}
          {:else if o.t === 'roots'}
            <path d="M0 {o.h * 0.2}C{o.w * 0.4} {o.h * 0.1} {o.w * 0.3} {o.h * 0.6} {o.w} {o.h * 0.5}M{o.w * 0.1} {o.h}C{o.w * 0.3} {o.h * 0.7} {o.w * 0.7} {o.h * 0.9} {o.w * 0.9} {o.h * 0.2}M0 {o.h * 0.6}C{o.w * 0.3} {o.h * 0.5} {o.w * 0.5} {o.h * 0.3} {o.w * 0.6} 0" stroke="#4a3018" stroke-width=".12" fill="none" stroke-linecap="round" opacity=".9" />
          {:else if o.t === 'clock'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#2a2420" stroke="#c9a24a" stroke-width=".07" />
            {#each Array(12) as _, i}<path d="M{o.w / 2} {0.12}V{0.28}" stroke="#c9a24a" stroke-width=".05" transform="rotate({i * 30} {o.w / 2} {o.h / 2})" />{/each}
          {:else if o.t === 'papers'}
            {#each papers(o) as [px, py, a]}<rect x={px} y={py} width=".4" height=".3" fill="#e9dfc8" opacity=".85" transform="rotate({a} {px + 0.2} {py + 0.15})" />{/each}
          {:else if o.t === 'badge'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#e8c66e" stroke="#7a5a20" stroke-width=".05" /><circle cx={o.w / 2} cy={o.h / 2} r={o.w} fill={`url(#${id('glow')})`} opacity=".5" class="flicker" />
          {:else if o.t === 'bell'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w / 2} fill="#a8783a" stroke="#4a3010" stroke-width=".06" /><circle cx={o.w / 2} cy={o.h / 2} r={o.w / 4} fill="#6a4a1a" />
          {:else if o.t === 'pedestal'}
            <rect width={o.w} height={o.h} fill="#5a5660" stroke="#2a2830" stroke-width=".05" />
            {#if o.item === 'toy'}<rect x=".3" y=".45" width=".55" height=".25" fill="#b0703e" /><circle cx=".85" cy=".42" r=".12" fill="#b0703e" /><circle cx=".38" cy=".78" r=".06" fill="#3a2410" /><circle cx=".76" cy=".78" r=".06" fill="#3a2410" />
            {:else if o.item === 'coat'}<path d="M.35 .2L.6 .3L.85 .2L.95 .95H.25Z" fill="#3a4a6a" stroke="#c9a24a" stroke-width=".03" /><circle cx=".6" cy=".55" r=".06" fill="#e8c66e" />
            {:else if o.item === 'cup'}<path d="M.35 .35H.85L.78 .9H.42Z" fill="#d8d2c8" /><path d="M.55 .4L.62 .6L.55 .8" stroke="#3a3840" stroke-width=".03" fill="none" />
            {:else}<path d="M.35 .4H.6V.75H.95V.9H.35Z" fill="#6a4a3a" />{/if}
          {:else if o.t === 'rings'}
            {#each [0.5, 0.36, 0.22] as k, i}
              <circle cx={o.w / 2} cy={o.h / 2} r={o.w * k} fill="none" stroke="#c9a24a" stroke-opacity={0.85 - i * 0.15} stroke-width=".08" stroke-dasharray={i === 1 ? '.5 .2' : 'none'} />
            {/each}
          {:else if o.t === 'crystal'}
            <circle cx={o.w / 2} cy={o.h / 2} r={o.w * 1.8} fill={`url(#${id('blue')})`} opacity=".55" class="pulse" />
            <path d="M{o.w / 2} 0L{o.w} {o.h / 2}L{o.w / 2} {o.h}L0 {o.h / 2}Z" fill="#8fdcff" stroke="#e6faff" stroke-width=".05" />
            <path d="M{o.w / 2} 0L{o.w / 2} {o.h}M0 {o.h / 2}L{o.w} {o.h / 2}" stroke="#2a6ab0" stroke-opacity=".5" stroke-width=".03" />
          {:else if o.t === 'shade'}
            <ellipse cx={o.w / 2} cy={o.h * 0.75} rx={o.w * 0.45} ry={o.h * 0.35} fill="#0a0c18" opacity=".55" filter={`url(#${id('blur')})`} />
            <circle cx={o.w / 2} cy={o.h * 0.25} r={o.w * 0.22} fill="#0a0c18" opacity=".55" filter={`url(#${id('blur')})`} />
          {/if}
        </g>
      {/if}
    {/each}

    <!-- walls & doors -->
    {#each L.walls as [x1, y1, x2, y2]}
      <line {x1} {y1} {x2} {y2} stroke="#1a1612" stroke-width=".26" stroke-linecap="square" />
      <line {x1} {y1} {x2} {y2} stroke="#5a5048" stroke-width=".08" stroke-linecap="square" />
    {/each}
    {#each L.doors as d}
      {@const w = d.dir === 'h' ? d.len : 0.26}
      {@const h = d.dir === 'h' ? 0.26 : d.len}
      {@const x = d.dir === 'h' ? d.x : d.x - 0.13}
      {@const y = d.dir === 'h' ? d.y - 0.13 : d.y}
      {#if d.kind === 'door'}
        <rect x={x + (d.dir === 'h' ? 0.08 : 0.03)} y={y + (d.dir === 'h' ? 0.03 : 0.08)} width={w - (d.dir === 'h' ? 0.16 : 0.06)} height={h - (d.dir === 'h' ? 0.06 : 0.16)} fill="#8a5a32" stroke="#2a1a0c" stroke-width=".04" />
      {:else if d.kind === 'iron'}
        <rect {x} {y} width={w} height={h} fill="#4a4a54" stroke="#16161c" stroke-width=".05" />
        {#each [0.25, 0.75] as k}<circle cx={d.dir === 'h' ? x + w * k : x + w / 2} cy={d.dir === 'h' ? y + h / 2 : y + h * k} r=".05" fill="#9a9aa8" />{/each}
      {:else if d.kind === 'round'}
        <path d={d.dir === 'h' ? `M${d.x} ${d.y}A${d.len / 2} ${d.len / 2} 0 0 1 ${d.x + d.len} ${d.y}` : ''} fill="#3a4a2a" stroke="#c9a24a" stroke-width=".07" />
        <rect {x} {y} width={w} height={h} fill="#4a5a34" stroke="#c9a24a" stroke-width=".05" />
      {:else if d.kind === 'crack'}
        <path d={d.dir === 'v' ? `M${d.x} ${d.y}l.1 .25l-.12 .25l.1 .25l-.08 .25` : `M${d.x} ${d.y}l.25 .1l.25 -.12l.25 .1l.25 -.08`} stroke="#1a1612" stroke-width=".06" fill="none" />
      {:else if d.kind === 'arch'}
        <rect x={x - (d.dir === 'v' ? 0.05 : 0.12)} y={y - (d.dir === 'v' ? 0.12 : 0.05)} width=".36" height=".36" fill="#5a5048" /><rect x={d.dir === 'v' ? x - 0.05 : x + w - 0.24} y={d.dir === 'v' ? y + h - 0.24 : y - 0.05} width=".36" height=".36" fill="#5a5048" />
      {/if}
    {/each}

    <!-- labels -->
    {#each L.labels as lb}
      <text x={lb.x} y={lb.y} text-anchor="middle" class="lbl">{lb.text}</text>
    {/each}
  </svg>
{/if}

<style>
  .mapart { position: absolute; inset: 0; pointer-events: none; }
  .lbl { font-family: Cinzel, serif; font-size: 0.42px; letter-spacing: 0.04px; fill: #f6ead0; fill-opacity: 0.85; paint-order: stroke; stroke: #120c06; stroke-width: 0.1px; stroke-opacity: 0.85; }
  .flicker { animation: flicker 2.6s ease-in-out infinite; }
  @keyframes flicker { 50% { opacity: 0.7; } }
  .pulse { animation: pulse 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  @keyframes pulse { 50% { opacity: 0.85; transform: scale(1.12); } }
</style>
