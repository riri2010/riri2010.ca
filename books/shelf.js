// ---- The shelf: titles on the spines of the books that are posts --------------------------------
// The books were rendered once, with nothing on them. SLOTS says where each one's title may go (its left, middle and right at the top and at the bottom, in the picture's own dots), how bright
// that part of the spine is at noon, and whether it takes gold or dark letters. The letters are stamped into the picture before its 256 colours: worn, bent round the spine, and lit as the spine is.
window.Shelf = (() => {
const SLOTS = [{"slot":1,"ink":"gold","ref":64.8,"cloth":62.2,"area":[[[155.1,128.5],[165.2,127.3],[181,128.5]],[[153.2,234.5],[163.4,235.4],[179.5,234.5]]]},{"slot":2,"ink":"gold","ref":67.4,"cloth":66.5,"area":[[[181.9,146.4],[192.5,145.6],[207.8,146.4]],[[180.7,226.6],[191.4,227.3],[206.8,226.6]]]},{"slot":3,"ink":"dark","ref":182.4,"cloth":173,"area":[[[208.2,124.7],[219.3,123.4],[234.2,124.7]],[[206.9,233.8],[218.1,234.7],[233.2,233.8]]]},{"slot":4,"ink":"dark","ref":140.7,"cloth":135,"area":[[[234.7,137.2],[247.2,136.3],[262.4,137.2]],[[233.8,235.8],[246.4,236.7],[261.8,235.8]]]},{"slot":5,"ink":"gold","label":"dark","ref":78.5,"cloth":74.1,"area":[[[263,128.5],[275,127.4],[288.7,128.5]],[[262.4,224.8],[274.6,225.4],[288.4,224.8]]]},{"slot":6,"ink":"dark","ref":140.3,"cloth":130.1,"area":[[[289.2,143.6],[301.5,142.8],[314.4,143.6]],[[288.9,236.7],[301.3,237.6],[314.4,236.7]]]},{"slot":7,"ink":"gold","ref":97.9,"cloth":92.4,"area":[[[343.5,127.3],[356.1,126.1],[367.5,127.3]],[[343.8,234],[356.6,234.8],[368,234]]]},{"slot":8,"ink":"gold","ref":82.6,"cloth":79.6,"area":[[[368.1,142.7],[382.6,141.8],[394.7,142.7]],[[368.6,225.6],[383.2,226.3],[395.4,225.6]]]},{"slot":9,"ink":"gold","ref":65.9,"cloth":66.1,"area":[[[395.1,121.7],[408.8,120.5],[419.3,121.7]],[[396,233.2],[409.9,234],[420.5,233.2]]]},{"slot":10,"ink":"gold","ref":57.4,"cloth":56.1,"area":[[[420.5,146.2],[435.7,145.4],[446.6,146.2]],[[421.4,226.8],[436.7,227.5],[447.6,226.8]]]},{"slot":11,"ink":"dark","label":"pale","ref":153.8,"cloth":144.4,"area":[[[446.4,135.3],[461.5,134.3],[471.4,135.3]],[[447.6,226.3],[462.9,227],[472.8,226.3]]]},{"slot":12,"ink":"gold","ref":100.9,"cloth":95.7,"area":[[[472.6,134.7],[487.7,133.7],[496.8,134.7]],[[474.3,235.6],[489.6,236.5],[498.7,235.6]]]}];
// "look" in posts/list.json: another colour for the binding
const LOOKS = {red:[128, 46, 42], green:[72, 88, 60], teal:[58, 96, 104], blue:[52, 66, 104], brown:[104, 72, 52], black:[52, 46, 44], purple:[92, 60, 84], orange:[164, 92, 48], yellow:[190, 150, 78], tan:[176, 142, 104], cream:[186, 170, 140], grey:[136, 132, 124]}, ALSO = {gray:'grey', navy:'blue', plum:'purple', white:'cream', gold:'yellow', beige:'tan', rust:'orange'};
  const lum = (r, g, b) => .3 * r + .59 * g + .11 * b, ease = v => (v = Math.min(1, Math.max(0, v)), v * v * (3 - 2 * v));
  const speck = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); }, noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return (speck(i, j, s) * (1 - u) + speck(i + 1, j, s) * u) * (1 - v) + (speck(i, j + 1, s) * (1 - u) + speck(i + 1, j + 1, s) * u) * v; };
  const K = 4, FACE = 'Georgia, "Noto Serif", "Times New Roman", serif';
  // the title in capitals, as big as fits: on one line, else on two, else without its last words
  function layout(g, title, L, W){
    const words = title.toUpperCase().split(/\s+/).filter(Boolean), wide = (t, cap) => { g.font = `bold ${cap / .69}px ${FACE}`; return g.measureText(t).width + (t.length - 1) * cap * .11; };
    for(let n = words.length; n; n--){
      const all = words.slice(0, n), one = all.join(' '); for(let cap = Math.min(9.4, W * .35); cap >= 7; cap -= .2) if(wide(one, cap) <= L * .95) return {cap, lines:[one]};
      if(n > 1){ let best = null; for(let k = 1; k < n; k++){ const two = [all.slice(0, k).join(' '), all.slice(k).join(' ')], w = Math.max(wide(two[0], 6), wide(two[1], 6)); if(!best || w < best.w) best = {w, two}; } for(let cap = Math.min(7.4, W * .27); cap >= 6; cap -= .2) if(Math.max(...best.two.map(t => wide(t, cap))) <= L) return {cap, lines:best.two}; }
      if(n === 1){ for(const slim of [.92, .84, .76]) for(let cap = 7.4; cap >= 6; cap -= .2) if(wide(one, cap) * slim <= L * .97) return {cap, slim, lines:[one]};      // one long word: a narrower letter before a smaller one
        let t = one; for(let cap = 7; cap >= 5.6; cap -= .2) if(wide(t, cap) <= L) return {cap, lines:[t]}; while(t.length > 3 && wide(t, 6) > L) t = t.slice(0, -1); return {cap:6, lines:[t]}; }
    }
    return null;
  }
  function stamp(ctx, slot, title, ink){
    const [[a, b, c], [d, e, f]] = slot.area, W = (c[0] - a[0] + f[0] - d[0]) / 2, L = d[1] - a[1], g = layer(Math.ceil(L * K), Math.ceil(W * K)), fit = layout(g, title, L, W); if(!fit || !fit.lines[0]) return;
    g.setTransform(K, 0, 0, K, 0, 0); g.font = `bold ${fit.cap / .69}px ${FACE}`; g.textBaseline = 'alphabetic'; const gap = fit.cap * .11, step = fit.cap * 1.5;
    const slim = fit.slim ?? 1; g.setTransform(K * slim, 0, 0, K, 0, 0);
    fit.lines.forEach((t, i) => { let x = (L / slim - g.measureText(t).width - (t.length - 1) * gap) / 2; const y = W / 2 + fit.cap / 2 + (i - (fit.lines.length - 1) / 2) * step; for(const ch of t){ g.fillText(ch, x, y); x += g.measureText(ch).width + gap; } });
    const x0 = Math.floor(Math.min(a[0], d[0])), y0 = Math.floor(Math.min(a[1], b[1], c[1])), x1 = Math.ceil(Math.max(c[0], f[0])), y1 = Math.ceil(Math.max(d[1], e[1], f[1])), w = x1 - x0, h = y1 - y0;
    if(!readable){ ctx.save(); ctx.translate((a[0] + c[0]) / 2, (a[1] + d[1]) / 2); ctx.rotate(Math.PI / 2); ctx.globalAlpha = .9; ctx.globalCompositeOperation = ink === 'gold' ? 'source-over' : 'multiply'; g.globalCompositeOperation = 'source-in'; g.fillStyle = ink === 'gold' ? '#c79a55' : '#3a2616'; g.fillRect(0, 0, L, W); ctx.drawImage(g.canvas, -L / 2, -W / 2, L, W); ctx.restore(); return; }
    const T = g.getImageData(0, 0, g.canvas.width, g.canvas.height), TW = T.width, TH = T.height, cover = (x, y) => {      // how much of the letters is at this point of the picture, 0 to 1
      const v0 = (y - a[1]) / (d[1] - a[1]), xl = a[0] + (d[0] - a[0]) * v0, xr = c[0] + (f[0] - c[0]) * v0, u = (x - xl) / (xr - xl), sag = 4 * u * (1 - u) * ((b[1] - (a[1] + c[1]) / 2) * (1 - v0) + (e[1] - (d[1] + f[1]) / 2) * v0), v = (y - sag - a[1] - (c[1] - a[1]) * u) / (d[1] - a[1]);
      const s = u + .022 * Math.sin(2 * Math.PI * u), tx = v * TW | 0, ty = (1 - s) * TH | 0; return tx < 0 || ty < 0 || tx >= TW || ty >= TH ? 0 : T.data[(ty * TW + tx) * 4 + 3] / 255; };
    const part = (x, y) => { let n = 0; for(let j = 0; j < 4; j++) for(let i = 0; i < 4; i++) n += cover(x + (i + .5) / 4, y + (j + .5) / 4); return n / 16; }, P = ctx.getImageData(x0, y0, w, h), p = P.data, seed = slot.slot * 13;
    if(slot.label) for(let y = 0, i = 0; y < h; y++) for(let x = 0; x < w; x++, i += 4){      // a label pasted on, for the books that have one: only together with a title
      const u = (x0 + x + .5 - (a[0] + d[0]) / 2) / W, v = (y + .5) / h, edge = Math.min(u - .1, .9 - u) * W + (noise(y * .3, u > .5 ? 7 : 3, seed) - .5) * .9, end = Math.min(v, 1 - v) * h + (noise(x * .4, v > .5 ? 7 : 3, seed) - .5) * .9, on = Math.min(1, Math.max(0, edge + .5)) * Math.min(1, Math.max(0, end + .5)); if(on <= 0) continue;
      const lit = Math.min(1.5, lum(p[i], p[i + 1], p[i + 2]) / slot.ref), rubbed = noise(x * .3, y * .3, seed + 3) * .5 + noise(x * 1.1, y * .9, seed + 4) * .5, to = slot.label === 'pale' ? [186, 170, 138] : [50, 38, 34]; for(let n = 0; n < 3; n++) p[i + n] += (to[n] * (.9 + .2 * rubbed) * lit - p[i + n]) * on * .96;
    }
    const base = slot.label === 'pale' ? 168 : slot.label ? 40 : slot.ref;
    for(let y = 0, i = 0; y < h; y++) for(let x = 0; x < w; x++, i += 4){
      const k = part(x0 + x, y0 + y), under = ink === 'gold' ? part(x0 + x - .7, y0 + y - .7) : 0; if(k < .02 && under < .02) continue;
      const lit = Math.min(1.5, lum(p[i], p[i + 1], p[i + 2]) / base), wear = noise(x * .42, y * .22, seed) * .6 + noise(x * 1.3, y * 1.1, seed + 5) * .4, on = Math.min(1, k * 1.25) * (.35 + .65 * ease((wear - .2) / .16));
      for(let n = 0; n < 3; n++){ let v = p[i + n] * (1 - .45 * under * (1 - on)); const shine = ease(.25 + .75 * noise(x * .5, y * .16, seed + 9)), to = ink === 'gold' ? ([122, 86, 38][n] + ([232, 190, 112][n] - [122, 86, 38][n]) * shine) * (.42 + .66 * lit) : [44, 28, 16][n] * (.35 + .65 * lit); p[i + n] = v + (to - v) * on * (ink === 'gold' ? .97 : .88); }
    }
    ctx.putImageData(P, x0, y0);
  }
  async function dress(room, posts){      // every post on its book, in the list's order
    const ctx = room.img.getContext('2d'), mine = posts.slice(0, SLOTS.length), odd = mine.some(p => LOOKS[ALSO[p.look] ?? p.look]); let cloth = null;
    if(odd && readable) cloth = await load(`scenes/books-cloth.webp?${PICS}`).then(i => flat(i).getContext('2d').getImageData(0, 0, 640, 350).data, () => null);
    mine.forEach((post, n) => {
      const slot = SLOTS[n], look = LOOKS[ALSO[post.look] ?? post.look]; let ink = slot.ink;
      if(look && cloth){      // the cloth takes the new colour, and keeps its wear and shadows
        const box = room.spots['b' + slot.slot].box, P = ctx.getImageData(...box), p = P.data, light = lum(...look); if(!slot.label) ink = light > 118 ? 'dark' : 'gold';
        for(let y = 0, i = 0; y < box[3]; y++) for(let x = 0; x < box[2]; x++, i += 4){ if(cloth[((y + box[1]) * 640 + x + box[0]) * 4] !== slot.slot * 5) continue; const r = Math.min(2.2, lum(p[i], p[i + 1], p[i + 2]) / slot.cloth); for(let k = 0; k < 3; k++) p[i + k] = look[k] * (r > 1 ? 1 + (r - 1) * .8 * (1 - light / 260) : r); }
        ctx.putImageData(P, box[0], box[1]); stamp(ctx, slot.label ? slot : {...slot, ref:light}, post.spine || post.title, ink);
      } else stamp(ctx, slot, post.spine || post.title, ink);
    });
    return mine.map((post, n) => ['b' + SLOTS[n].slot, post]);
  }
  return {dress, slots:SLOTS.length, layout};
})();
