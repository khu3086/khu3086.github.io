/*
  Generated cover art, so every post gets its own graphic without an image file.
  Three kinds, each drawn as SVG from the post's slug (same slug, same picture):

    silk   soft fields of colour with a fold of light running across them
    orb    the same field with one glassy sphere resting in the middle
    title  a dark room, a beam of dust-lit light, and a few large words

  Palettes come in two moods. Set window.COVER_MOOD in posts.js:
    "muted"  your film palette: taupe, olive, clay, linen, charcoal
    "vivid"  brighter, closer to OpenAI's: lilac, coral, teal, sky, mint
*/
(function () {
  const PALETTES = {
    // muted
    dawn:  { stops: ["#3b342b", "#8c7d6b", "#d8c4a3"], light: "#f6ead4", deep: "#241e18", night: "#15130f" },
    olive: { stops: ["#2c2c23", "#5f5e48", "#aca887"], light: "#ebe4c8", deep: "#1a1a14", night: "#121210" },
    ember: { stops: ["#36261c", "#8a5f45", "#cfa684"], light: "#f6dcc0", deep: "#20150e", night: "#140e0a" },
    linen: { stops: ["#7d6f5e", "#c3b095", "#ece3d3"], light: "#fffaf1", deep: "#4f3f31", night: "#1b1915" },
    dusk:  { stops: ["#1c1b18", "#45433a", "#8c7d6b"], light: "#dccaa9", deep: "#100f0d", night: "#0f0e0c" },
    // vivid
    lilac: { stops: ["#6d62dc", "#9888ef", "#cbbaf8"], light: "#f4f0ff", deep: "#3f39b8", night: "#0b1030" },
    coral: { stops: ["#c24a36", "#ec865d", "#ffc6a6"], light: "#fff2e8", deep: "#9a3326", night: "#1e0d0a" },
    teal:  { stops: ["#0c6479", "#1a9fae", "#82e2d4"], light: "#e9fffb", deep: "#063f4e", night: "#04161c" },
    sky:   { stops: ["#1b66d8", "#3c9ff2", "#93d8fc"], light: "#f0faff", deep: "#123f9c", night: "#061433" },
    mint:  { stops: ["#11896d", "#41c48b", "#b6f1c7"], light: "#f3fff6", deep: "#085c49", night: "#04170f" }
  };
  const VIVID = { dawn: "lilac", olive: "mint", ember: "coral", linen: "sky", dusk: "teal" };

  function hash(str) { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
  function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  let uid = 0;

  function palette(name, mood) {
    const m = mood || window.COVER_MOOD || "vivid";
    const key = m === "vivid" && VIVID[name] ? VIVID[name] : name;
    return PALETTES[key] || PALETTES.dawn;
  }

  function defs(id) {
    return `
      <filter id="${id}b1" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1000" height="1000"><feGaussianBlur stdDeviation="46"/></filter>
      <filter id="${id}b2" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1000" height="1000"><feGaussianBlur stdDeviation="20"/></filter>
      <filter id="${id}b3" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1000" height="1000"><feGaussianBlur stdDeviation="2.4"/></filter>
      <filter id="${id}g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 0"/></filter>`;
  }
  const grain = (id, o) => `<rect width="400" height="400" filter="url(#${id}g)" opacity="${o}" style="mix-blend-mode:overlay"/>`;

  function silkField(r, p, id) {
    const a = r() * 360;
    let s = `
      <linearGradient id="${id}lg" gradientTransform="rotate(${a.toFixed(1)} .5 .5)">
        <stop offset="0" stop-color="${p.stops[0]}"/><stop offset=".55" stop-color="${p.stops[1]}"/><stop offset="1" stop-color="${p.stops[2]}"/>
      </linearGradient>`;
    let body = `<rect width="400" height="400" fill="url(#${id}lg)"/>`;
    // soft blooms of colour
    for (let i = 0; i < 3; i++) {
      const c = [p.stops[2], p.stops[0], p.light][i];
      body += `<ellipse cx="${(r() * 400).toFixed(0)}" cy="${(r() * 400).toFixed(0)}" rx="${(110 + r() * 120).toFixed(0)}" ry="${(80 + r() * 110).toFixed(0)}" fill="${c}" opacity="${(i === 2 ? 0.28 : 0.55).toFixed(2)}" filter="url(#${id}b1)"/>`;
    }
    // the fold: a bright crest with a shadow just below it
    const y0 = 40 + r() * 320, y1 = 40 + r() * 320, c1 = r() * 400, c2 = r() * 400;
    const d = `M -60 ${y0.toFixed(0)} C 120 ${c1.toFixed(0)}, 280 ${c2.toFixed(0)}, 460 ${y1.toFixed(0)}`;
    const w = 50 + r() * 70;
    body += `<path d="${d}" stroke="${p.deep}" stroke-width="${(w * 1.3).toFixed(0)}" fill="none" opacity=".38" filter="url(#${id}b1)" transform="translate(0 ${(w * 0.75).toFixed(0)})"/>`;
    body += `<path d="${d}" stroke="${p.light}" stroke-width="${w.toFixed(0)}" fill="none" opacity=".5" filter="url(#${id}b2)"/>`;
    if (r() > 0.4) {
      const d2 = `M -60 ${(y0 + 120).toFixed(0)} C 140 ${(c1 + 140).toFixed(0)}, 260 ${(c2 + 90).toFixed(0)}, 460 ${(y1 + 150).toFixed(0)}`;
      body += `<path d="${d2}" stroke="${p.light}" stroke-width="${(w * 0.5).toFixed(0)}" fill="none" opacity=".22" filter="url(#${id}b2)"/>`;
    }
    return { defs: s, body };
  }

  function silk(r, p, id) {
    const f = silkField(r, p, id);
    return `<defs>${defs(id)}${f.defs}</defs>${f.body}${grain(id, 0.22)}`;
  }

  function orb(r, p, id) {
    const f = silkField(r, p, id);
    const cx = 200, cy = 196, R = 62 + r() * 10;
    return `<defs>${defs(id)}${f.defs}
        <radialGradient id="${id}o" cx=".36" cy=".32" r=".75">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
          <stop offset=".18" stop-color="${p.light}" stop-opacity=".55"/>
          <stop offset=".6" stop-color="${p.stops[1]}" stop-opacity=".25"/>
          <stop offset="1" stop-color="${p.deep}" stop-opacity=".55"/>
        </radialGradient>
        <radialGradient id="${id}or" cx=".5" cy=".5" r=".5">
          <stop offset=".82" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/>
        </radialGradient>
      </defs>
      ${f.body}
      <ellipse cx="${cx + 14}" cy="${cy + R + 16}" rx="${R * 0.95}" ry="${R * 0.22}" fill="${p.deep}" opacity=".5" filter="url(#${id}b2)"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${id}o)"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${id}or)"/>
      <ellipse cx="${cx - R * 0.34}" cy="${cy - R * 0.42}" rx="${R * 0.26}" ry="${R * 0.13}" fill="#fff" opacity=".75" transform="rotate(-28 ${cx - R * 0.34} ${cy - R * 0.42})" filter="url(#${id}b3)"/>
      <path d="M ${cx - R * 0.7} ${cy + R * 0.35} A ${R * 0.8} ${R * 0.8} 0 0 0 ${cx + R * 0.55} ${cy + R * 0.6}" stroke="${p.light}" stroke-width="3" fill="none" opacity=".55" filter="url(#${id}b3)"/>
      ${grain(id, 0.2)}`;
  }

  function title(r, p, id, text) {
    // a beam of light falling from the upper right, with dust caught in it
    const ax = 250 + r() * 120, spread = 70 + r() * 40;
    let dust = "";
    for (let i = 0; i < 170; i++) {
      const t = r();                        // distance down the beam
      const x = ax - t * 360 + (r() - 0.5) * spread * (0.4 + t);
      const y = -20 + t * 430 + (r() - 0.5) * 60;
      const big = r() > 0.93;
      dust += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(big ? 1.6 + r() * 1.4 : 0.5 + r() * 0.9).toFixed(2)}" fill="${p.light}" opacity="${(0.25 + r() * 0.7).toFixed(2)}"${big ? ` filter="url(#${id}b3)"` : ""}/>`;
    }
    const lines = String(text || "").split("\n");
    const size = Math.max(...lines.map(l => l.length)) > 9 ? 46 : 64;
    const y0 = 214 - ((lines.length - 1) * size * 0.98) / 2 + size * 0.34;
    const words = lines.map((l, i) => `<tspan x="200" y="${(y0 + i * size * 0.98).toFixed(0)}">${esc(l)}</tspan>`).join("");
    return `<defs>${defs(id)}
        <linearGradient id="${id}beam" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${p.light}" stop-opacity=".55"/><stop offset=".7" stop-color="${p.stops[2]}" stop-opacity=".08"/><stop offset="1" stop-color="${p.stops[2]}" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${id}glow" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${p.stops[1]}" stop-opacity=".35"/><stop offset="1" stop-color="${p.night}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="400" height="400" fill="${p.night}"/>
      <rect width="400" height="400" fill="url(#${id}glow)"/>
      <polygon points="${ax - 30},-20 ${ax + spread},-20 ${ax + spread - 360},420 ${ax - 30 - 420},420" fill="url(#${id}beam)" filter="url(#${id}b2)"/>
      ${dust}
      <text text-anchor="middle" font-family="Geist, Inter, Helvetica, Arial, sans-serif" font-weight="500" font-size="${size}" letter-spacing="${(-size * 0.04).toFixed(1)}" fill="#fff">${words}</text>
      ${grain(id, 0.25)}`;
  }

  function coverArt(post, mood) {
    const c = post.cover || {};
    const id = "cv" + (uid++) + "_";
    const r = rng(hash(post.slug + (c.seed || "")));
    const p = palette(c.palette || "dawn", mood);
    const inner = c.art === "orb" ? orb(r, p, id) : c.art === "title" ? title(r, p, id, c.text || post.title) : silk(r, p, id);
    return `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="presentation">${inner}</svg>`;
  }

  window.CoverArt = { coverArt, PALETTES, VIVID };
})();
