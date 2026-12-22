// The Christmas tree game. The page loads this in the weeks around Christmas, when somebody goes to the tree or has decorated it before.
// It shares the page's names (layer, load, say, sound, rooms ...). Everything here is drawn into the picture before the 256 colours, like the rest of the cabin.
// Places are in picture pixels, 640 x 350. The things themselves are one sheet of small pictures (scenes/xmas/items.webp), each hanging from its hook.
var XT = (() => {
const CELL = 64, COLS = 6, HOOK = [32, 3.2], BASE = [32, 57.6], SMALL = .45, W = FULL[0], H = FULL[1];      // SMALL: how big a thing from the sheet is once it hangs on the tree
// cell in the sheet, how many there are, name, what's said the first time it's hung, where it lies in the box (its middle), how big and how tilted there
const KINDS = {
  red:[0, 3, 'Red glass ball', '', [40, 37], .68, -.3], gold:[1, 3, 'Gold glass ball', '', [74, 33], .7, .2], cone:[7, 3, 'Pine cone', 'Back where it came from, more or less.', [106, 37], .68, -.2],
  top:[14, 1, 'Tin star', '', [138, 38], .8, .16], green:[3, 3, 'Green glass drop', '', [170, 34], .68, .5], silver:[4, 3, 'Silver glass ball', '', [201, 34], .7, -.2],
  jay:[11, 2, 'Whiskeyjack', 'The real ones would be after the popcorn.', [221, 58], .68, .05],
  heart:[6, 2, 'Salt dough heart', "Salt dough. Don't.", [35, 65], .68, -.25], sled:[9, 1, 'Tiny snowmobile', 'This one starts every time.', [72, 60], .84, .02], cabin:[10, 1, 'Little log cabin', 'The stove is on in this one too.', [113, 65], .8, .04],
  blue:[2, 3, 'Blue glass ball', '', [151, 63], .7, .3], star:[5, 3, 'Wooden star', 'Whittled on some long evening.', [186, 64], .68, -.12], bell:[12, 2, 'Sleigh bell', '', [215, 84], .66, .25],
  lights:[16, 3, 'String of lights', 'The switch is on the end of the cord.', [57, 88], .86, .05], cane:[8, 4, 'Candy cane', "Peppermint, probably. It's been in that box a while.", [100, 90], .66, 1.25], slice:[13, 2, 'Slice of birch', '', [141, 88], .62, .1],
  corn:[15, 2, 'Popcorn string', 'Popcorn on a thread. The mice will hear about this.', [178, 88], .68, 0]};
const MANY = {red:'red glass balls', gold:'gold glass balls', cone:'pine cones', green:'green glass drops', silver:'silver glass balls', jay:'whiskeyjacks', heart:'salt dough hearts', blue:'blue glass balls', star:'wooden stars', bell:'sleigh bells', lights:'strings of lights', cane:'candy canes', slice:'slices of birch', corn:'popcorn strings'};
const STRINGS = {lights:{long:290, step:11.5, sag:.15}, corn:{long:250, step:3.1, sag:.2}}, BULBS = [[255, 66, 36], [255, 176, 64], [96, 232, 110], [92, 140, 255], [255, 214, 150]];
const BOXW = 256, BOXROWS = 152, DOWN = 175, FULLTREE = 27, SAVE = 'xmastree', FLIPS = ['sled', 'jay', 'cane', 'cone', 'star'];
let A = null;      // the pictures, once they're in
let hung = [], strings = [], mode = 0, up = true, hand = null, flying = [], needles = [], said = {}, asked = false, over = null, focus = null;      // mode: 0 off, 1 on, 2 taking turns, 3 twinkling
let slide = 0, slideTo = 0, dirty = true, relight = true, lastStep = 0, dropped = 0, told = false, glass = false, slim = false, bx = 0, by = 0, version = 1;      // slide: how far the box has been pushed down out of the way
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), quietly = () => still.matches, day = () => (KEEP[TOD][0] + KEEP[TOD][1] + KEEP[TOD][2]) / 3;
const lights = () => strings.some(s => s.k === 'lights'), count = (list, k) => list.filter(h => h.k === k).length, left = k => KINDS[k][1] - count(hung, k) - count(strings, k) - count(flying, k) - (hand?.k === k ? 1 : 0);

// ---- what's on the tree, kept in this browser. A new Christmas starts with a new tree.
function store(){
  version++;
  try { if(!hung.length && !strings.length) localStorage.removeItem(SAVE); else localStorage[SAVE] = JSON.stringify({year:XMASYEAR, mode, hung:hung.map(h => [h.k, Math.round(h.x), Math.round(h.y), h.f]), strings:strings.map(s => ({k:s.k, p:s.p.map(q => q.map(Math.round)), out:s.out}))}); } catch {}
}
function recall(){
  let d = null; try { d = JSON.parse(localStorage[SAVE]); } catch {} if(!d || d.year !== XMASYEAR) return;
  const more = {}, takes = k => Object.hasOwn(KINDS, k) && (more[k] = (more[k] ?? KINDS[k][1]) - 1) >= 0, num = Number.isFinite;
  for(const h of Array.isArray(d.hung) ? d.hung : []) if(Array.isArray(h) && !STRINGS[h[0]] && num(h[1]) && num(h[2]) && takes(h[0])) hung.push({k:h[0], x:h[1], y:h[2], f:h[3] < 0 ? -1 : 1, a:0, v:0});
  for(const s of Array.isArray(d.strings) ? d.strings : []) if(s && Object.hasOwn(STRINGS, s.k) && Array.isArray(s.p) && s.p.length > 1 && s.p.length < 400 && s.p.every(q => num(q?.[0]) && num(q?.[1])) && takes(s.k)) strings.push({k:s.k, p:s.p, out:Number.isInteger(s.out) ? s.out : -1});
  mode = lights() && [1, 2, 3].includes(d.mode) ? d.mode : 0;
}

// ---- the pictures
const ready = (async () => {
  const get = async n => flat(await load('xmas' + n)), [info, items, itemsL, box, boxL, deep, glowPic, nobox, noboxL] = await Promise.all([xmasInfo(), ...['items', 'items-light', 'box', 'box-light', 'deep', 'glow', 'nobox', 'nobox-light'].map(get)]);
  const noon = flat(items); if(TOD !== 'noon') for(const [c, l] of [[items, itemsL], [box, boxL], [nobox, noboxL]]) dimAt(c, l, 0, 0);
  const px = deep.getContext('2d').getImageData(0, 0, deep.width, deep.height).data, D = new Uint8Array(W * H), [dx, dy] = info.at.deep;      // how near each bit of the tree is: 0 is no tree, 255 nearest, 4.8 mm a step
  for(let y = 0; y < deep.height; y++) for(let x = 0; x < deep.width; x++) D[(y + dy) * W + x + dx] = px[(y * deep.width + x) * 4];
  const front = layer(W, H), f = front.createImageData(W, H), mean = blurred(D, 5); for(let i = 0; i < W * H; i++) if(D[i]) f.data[i * 4 + 3] = 235 * smooth((D[i] - mean[i] - 4) / 7); front.putImageData(f, 0, 0);      // branches that stick out toward you: strings go behind these
  const a = items.getContext('2d').getImageData(0, 0, 384, 64).data, b = noon.getContext('2d').getImageData(0, 0, 384, 64).data, s = [0, 0, 0], q = [1, 1, 1];      // how lit a thing is here now, next to how it looks by day: for what is drawn by hand
  for(let i = 0; i < a.length; i += 4) if(b[i + 3] > 200) for(let c = 0; c < 3; c++){ s[c] += a[i + c]; q[c] += b[i + c]; }
  A = {info, items, noon, box, D, front:front.canvas, glow:glowPic, nobox, amb:s.map((v, c) => v / q[c]), tip:info.tip}; recall(); strings.forEach(spread); dressAll();
})();
function blurred(D, r){      // the mean of the tree's own depths within r pixels
  const sum = new Float32Array(W * H), cnt = new Float32Array(W * H), out = new Uint8Array(W * H);
  for(let y = 0; y < H; y++) for(let x = 0, s = 0, k = 0; x < W + r; x++){ const p = D[y * W + x], m = x - 2 * r - 1 >= 0 ? D[y * W + x - 2 * r - 1] : 0; if(x < W && p){ s += p; k++; } if(m){ s -= m; k--; } if(x >= r){ sum[y * W + x - r] = s; cnt[y * W + x - r] = k; } }
  for(let x = 0; x < W; x++) for(let y = 0, s = 0, k = 0; y < H + r; y++){ if(y < H){ s += sum[y * W + x]; k += cnt[y * W + x]; } if(y - 2 * r - 1 >= 0){ s -= sum[(y - 2 * r - 1) * W + x]; k -= cnt[(y - 2 * r - 1) * W + x]; } if(y >= r && k > .5) out[(y - r) * W + x] = s / k; }
  return out;
}
const near = (x, y) => { x = Math.round(x); y = Math.round(y); return x >= 0 && y >= 0 && x < W && y < H ? A.D[y * W + x] : 0; };
function onTree(x, y, r = 0){ if(near(x, y)) return true; for(let d = 2; d <= r; d += 2) for(let a = 0; a < 12; a++) if(near(x + Math.cos(a * .524) * d, y + Math.sin(a * .524) * d)) return true; return false; }
function catchOn(x, y, r, pull){ let best = -1e9, at = null; for(let v = -r; v <= r; v++) for(let u = -r; u <= r; u++){ const d = near(x + u, y + v), w = d - (u * u + v * v) * pull; if(d && w > best){ best = w; at = [Math.round(x) + u, Math.round(y) + v]; } } return at; }      // the branch to hang it on: near, and sticking out

// ---- lights and popcorn: a line drawn over the tree, caught on the branches, hanging a little in between
function spread(s){
  const K = STRINGS[s.k], at = [], line = []; let run = 0, last = null;
  for(const [x, y] of s.p){ if(last) run += Math.hypot(x - last[0], y - last[1]); if(!at.length || run >= 21){ const q = catchOn(x, y, 7, .8); if(q){ at.push(q); run = 0; } } last = [x, y]; }
  if(run > 5 && at.length){ const q = catchOn(...last, 7, .8); if(q) at.push(q); } s.line = at; s.beads = []; if(at.length < 2) return s;
  for(let i = 0; i < at.length - 1; i++){ const [a, b] = [at[i], at[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, sag = (d * K.sag + 1) * (.35 + .65 * Math.abs(b[0] - a[0]) / d), n = Math.max(2, Math.round(d / 1.5)); for(let j = i ? 1 : 0; j <= n; j++){ const u = j / n; line.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 4 * sag * u * (1 - u)]); } }
  s.line = line; for(let i = 1, go = K.step * .5; i < line.length; i++){ const [a, b] = [line[i - 1], line[i]]; go -= Math.hypot(b[0] - a[0], b[1] - a[1]); if(go <= 0){ go += K.step; s.beads.push({x:b[0], y:b[1], c:s.beads.length, t:(rnd(i * 3.1 + s.p.length) - .5) * 1.1}); } }
  return s;
}
const hue = (s, b) => (b.c + strings.indexOf(s) * 2 + 10) % 5, bulbs = () => strings.flatMap(s => s.k === 'lights' ? s.beads.filter((b, j) => j !== s.out).map(b => ({x:b.x - Math.sin(b.t) * 3.4, y:b.y + 3.4, c:hue(s, b), g:b.c % 3})) : []);
const tone = (c, k = 1, F = [0, 0, 0]) => `rgb(${c.map((v, i) => Math.round(clamp(v * (A.amb[i] * k + .02 + F[i] * .5), 0, 255))).join()})`;
function drawStrings(g, list){
  g.lineCap = g.lineJoin = 'round'; const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for(const s of list){
    if(s.line.length < 2) continue; const path = (dx, dy, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); s.line.forEach(([x, y], i) => i ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy)); g.stroke(); };
    if(s.k === 'lights'){
      path(.8, 1.2, 'rgb(0 0 0/.35)', 1.6); path(0, 0, tone([30, 92, 50]), 1.3);
      for(const b of s.beads){ g.save(); g.translate(b.x, b.y); g.rotate(b.t); g.fillStyle = tone([22, 70, 38]); g.fillRect(-1, 0, 2, 2); g.fillStyle = tone(BULBS[hue(s, b)].map(v => v * .62)); g.beginPath(); g.ellipse(0, 3.6, 1.65, 2.5, 0, 0, 7); g.fill(); g.fillStyle = tone([255, 255, 255], .5); g.fillRect(-.9, 2.2, .9, 1); g.restore(); }
    } else {
      g.fillStyle = 'rgb(0 0 0/.3)'; for(const b of s.beads) g.fillRect(b.x - .8, b.y + .6, 3, 2.6);
      for(const b of s.beads){ const j = (rnd(b.c * 1.7) - .5), F = fieldAt(b.x, b.y); if(b.c % 6 === 5){ dot(b.x, b.y, 1.7, tone([170, 24, 26], 1, F)); g.fillStyle = tone([255, 190, 180], 1, F); g.fillRect(b.x - .9, b.y - 1.1, .8, .8); } else { dot(b.x + j, b.y + .5, 1.9, tone([196, 164, 104], 1, F)); dot(b.x + j * 1.6 - .3, b.y - .4, 1.45, tone([248, 238, 208], 1, F)); } }
    }
  }
}

// ---- the light of the bulbs: how much of each colour falls where, at a quarter of the size. It tints a render of the tree lit by nothing but its own lights.
const field = layer(160, 88), sum = layer(160, 88), glows = [0, 1, 2].map(() => layer(W, H)), shone = [0, 1, 2].map(() => layer(W, H)); let fieldNow = null, halos = null;
const soft = (r, c, stops) => sprite(r * 2, r * 2, g => { const q = g.createRadialGradient(r, r, 0, r, r, r); for(const [p, a] of stops) q.addColorStop(p, `rgb(${c.map(Math.round).join(' ')}/${a})`); g.fillStyle = q; g.fillRect(0, 0, r * 2, r * 2); });
const warm = c => [lerp(c[0], 255, .34), lerp(c[1], 172, .34), lerp(c[2], 84, .34)], black = (g, w, h) => { g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; };
function lightUp(){
  halos ??= BULBS.map(c => ({wide:soft(24, warm(c), [[0, .115], [.25, .06], [.6, .018], [1, 0]]), tight:soft(9, warm(c), [[0, .44], [.25, .2], [.55, .06], [1, 0]]), halo:soft(8, c, [[0, .85], [.22, .42], [.5, .13], [1, 0]])}));
  const all = bulbs(), k = lerp(1, .42, day()), at = A.info.at.glow; black(sum, 160, 88);
  for(let n = 0; n < 3; n++){
    const mine = all.filter(b => b.g === n), g = glows[n]; black(field, 160, 88);
    for(const b of mine){ const p = halos[b.c]; field.drawImage(p.wide, b.x / 4 - 24, b.y / 4 - 24); field.drawImage(p.tight, b.x / 4 - 9, b.y / 4 - 9); } sum.drawImage(field.canvas, 0, 0);
    black(g, W, H); g.drawImage(A.glow, ...at); g.globalAlpha = .7; g.drawImage(A.glow, ...at); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(field.canvas, 0, 0, W, H + 2);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = .55 * k + .1; for(const b of mine) g.drawImage(halos[b.c].halo, b.x - 8, b.y - 8); g.globalAlpha = 1;
    for(const b of mine){ g.fillStyle = `rgb(${BULBS[b.c].map(v => Math.round(v * .75)).join()})`; g.beginPath(); g.ellipse(b.x, b.y + .6, 1.7, 2.5, 0, 0, 7); g.fill(); g.fillStyle = 'rgb(255 236 200)'; g.fillRect(b.x - .7, b.y - .6, 1.4, 2.2); }
    if(k < 1){ g.globalCompositeOperation = 'multiply'; const v = Math.round(255 * lerp(k, 1, .25)); g.fillStyle = `rgb(${v} ${v} ${v})`; g.fillRect(0, 0, W, H); }
  }
  fieldNow = sum.getImageData(0, 0, 160, 88).data; relight = false;
}
const fieldAt = (x, y) => { if(!fieldNow || !mode) return [0, 0, 0]; const i = (clamp(y / 4 | 0, 0, 87) * 160 + clamp(x / 4 | 0, 0, 159)) * 4, k = lerp(1.15, .4, day()) / 255; return [fieldNow[i] * k, fieldNow[i + 1] * k, fieldNow[i + 2] * k]; };
const beatOf = (i, t) => mode === 2 ? .2 + .8 * smooth(.5 + .75 * Math.sin(t * .7 + i * 2.094)) : .5 + .5 * wob(t * 1.9, 31 + i * 7);      // taking turns, slowly; or twinkling
function lightOn(g, t){ g.globalCompositeOperation = 'lighter'; for(let i = 0; i < 3; i++){ g.globalAlpha = t === undefined ? 1 : beatOf(i, t); g.drawImage(shone[i].canvas, 0, 0); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }

// ---- one thing on the tree: its picture there, shaded for how deep it hangs, lit by the bulbs around it, with the nearest needles in front of it and its shadow behind
const SW = 52, SH = 56, SX = 26;
const cellOf = k => KINDS[k]?.[0] ?? 17, foot = k => k === 'top' ? BASE : HOOK;
function put(g, sheet, k, s, f = 1){ const c = cellOf(k), [hx, hy] = foot(k); g.scale(f * s, s); g.drawImage(sheet, c % COLS * CELL, Math.floor(c / COLS) * CELL, CELL, CELL, -hx, -hy, CELL, CELL); }
function dress(h){
  const top = h.k === 'top', oy = top ? 44 : 12, size = SMALL * (.94 + .12 * clamp((near(h.x, h.y) - 90) / 110)) * (top ? 1.12 : 1), take = sheet => { const g = layer(SW, SH); g.imageSmoothingQuality = 'high'; g.translate(SX, oy); put(g, sheet, h.k, size, h.f); return g.getImageData(0, 0, SW, SH).data; };
  const a = take(A.items), b = take(A.noon), out = layer(SW, SH), o = out.createImageData(SW, SH), d = o.data, x0 = Math.round(h.x) - SX, y0 = Math.round(h.y) - oy, dep = [], F = fieldAt(h.x, h.y + (top ? -14 : 14));
  for(let i = 0; i < SW * SH; i++) if(a[i * 4 + 3] > 90) dep.push(near(x0 + i % SW, y0 + (i / SW | 0))); dep.sort((p, q) => p - q);
  const mid = dep[dep.length >> 1] || 0, lim = Math.max(mid + 9, dep[Math.floor(dep.length * .87)] || 0), shade = top ? 1 : .66 + .34 * smooth((Math.max(mid, near(h.x, h.y)) - 70) / 100);
  for(let y = 0, i = 0; y < SH; y++) for(let x = 0; x < SW; x++, i++){
    const v = near(x0 + x, y0 + y), j = i * 4; let al = a[j + 3] / 255, sh = 0; if(al && !top) al *= 1 - .92 * smooth((v - lim) / 5);
    if(v && x > 2 && y > 3) sh = (a[(i - SW * 3 - 2) * 4 + 3] + a[(i - SW * 3 - 3) * 4 + 3] + a[(i - SW * 4 - 2) * 4 + 3] + a[(i - SW * 2 - 1) * 4 + 3]) / 1020 * .42;
    const t = al + sh * (1 - al); if(!t) continue; for(let c = 0; c < 3; c++) d[j + c] = 255 * (1 - Math.exp(-(a[j + c] * shade + b[j + c] * F[c] * .42) / 255 * 1.12)) * al / t; d[j + 3] = t * 255;
  }
  out.putImageData(o, 0, 0); h.pic = out.canvas; h.oy = oy; return h;
}
function dressAll(){ if(mode && relight) lightUp(); hung.forEach(dress); }
function hang(g, h){ g.save(); g.translate(Math.round(h.x), Math.round(h.y)); if(h.a) g.rotate(h.a); g.drawImage(h.pic, -SX, -h.oy); g.restore(); }
const order = () => [...hung].sort((p, q) => near(p.x, p.y) - near(q.x, q.y) || p.y - q.y);

// ---- the whole picture, made again only when something in it changes
const deck = layer(W, H), wires = layer(W, H);      // deck: only the decorations, on nothing. The room and the window use it too, smaller
function decorate(){      // everything on the tree that hangs still
  if(relight && mode) dressAll();
  wires.globalCompositeOperation = 'source-over'; wires.clearRect(0, 0, W, H); drawStrings(wires, strings); wires.globalCompositeOperation = 'destination-out'; wires.drawImage(A.front, 0, 0);
  deck.clearRect(0, 0, W, H); deck.drawImage(wires.canvas, 0, 0); for(const h of order()) if(!h.loose){ hang(deck, h); if(glass){ deck.globalCompositeOperation = 'lighter'; deck.globalAlpha = .45; hang(deck, h); deck.globalCompositeOperation = 'source-over'; deck.globalAlpha = 1; } } if(lights()) drawSwitch(deck);
  if(mode) shone.forEach((g, i) => { g.globalAlpha = 1; g.globalCompositeOperation = 'copy'; g.drawImage(glows[i].canvas, 0, 0); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = .8; for(const h of hung) if(!h.loose) hang(g, h); });      // the things on the tree already have the light on them
}
const LID = new Path2D('M277 296L342 283V350H277Z');      // the front of the box when it stands on the floor
const atRest = () => !hand && !flying.length && slide === slideTo && !hung.some(h => h.loose) && (mode < 2 || quietly());
function bake(room){
  if(!room.bare){ room.bare = flat(room.img); const b = room.bare.getContext('2d'); b.globalCompositeOperation = 'lighter'; b.globalAlpha = lerp(.2, .07, day()); b.drawImage(A.glow, ...A.info.at.glow); }      // a little light on the tree from this side, or after dark it's only a shape
  const g = room.img.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(room.bare, 0, 0); if(up) g.drawImage(A.nobox, ...A.info.at.nobox);
  decorate(); g.drawImage(deck.canvas, 0, 0); if(mode === 1 || (mode && quietly())) lightOn(g); if(!up && (glass || over?.small)){ g.globalAlpha = .24; g.fillStyle = `rgb(${GLOW})`; g.fill(LID); g.globalAlpha = 1; } room.rest = atRest(); if(room.rest) drawBox(g); dirty = false;
}
// Where the box is held: beside the tree if there's room. On a narrow screen (slim) it's low down in front, so three quarters of the tree is always clear,
// with its tag hung out beside it and the back arrow in the corner under that; and it ducks while your hands are full.
function placeBox(){
  slim = X0 + 4 + BOXW >= 285; bx = X0 + (slim ? 2 : 4); by = Y0 + PH - (slim ? 104 : BOXROWS); document.body.classList.toggle('xmasslim', slim); slideTo = !up ? DOWN : !slim ? 0 : hand && !hand.overBox || secs() - dropped < .8 && hung.some(h => h.loose) ? 80 : 0;
}
function drawBox(g){ if(slide > DOWN - 5) return; const y = by + slide; if(slim){ g.drawImage(A.box, 0, 8, BOXW, 152, bx, y + 8, BOXW, 152); hangTag(g); } else g.drawImage(A.box, bx, y); for(const [k, [,,,, [cx, cy], s, a]] of Object.entries(KINDS)) if(left(k) > 0){ g.globalAlpha = .2; g.fillStyle = '#000'; for(const e of [0, 2.5, 5]){ g.beginPath(); g.ellipse(bx + cx + 2, y + cy + 5, 11 + e, 8 + e * .8, 0, 0, 7); g.fill(); } g.globalAlpha = 1; lay(g, k, bx + cx, y + cy, s, a, glass || k === (over?.box ?? focus?.box)); } }
const TAG = new Path2D('M157.5 121L164 114.5H241.5L240 134.5H163.5L157.5 128Z'), tagAt = () => slim ? [bx + BOXW + 8, by + 12] : [bx + A.info.tag[0], by + slide + A.info.tag[1]];
function hangTag(g){      // on a longer string, beside the box. It swings out of the way when the box ducks
  const [x, y] = tagAt(), o = slide * 1.4; if(o > 110) return; g.save(); g.translate(x + o, y); g.strokeStyle = tone([176, 134, 84]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(-15 - o, 18); g.quadraticCurveTo(-6, 26, 4, 12.5); g.stroke();
  g.translate(-A.info.tag[0], -A.info.tag[1]); g.save(); g.translate(1.5, 2.5); g.fillStyle = 'rgb(0 0 0/.35)'; g.fill(TAG); g.restore(); g.clip(TAG); g.drawImage(A.box, 0, 0); if(glass){ g.globalAlpha = .22; g.fillStyle = `rgb(${GLOW})`; g.fill(TAG); } g.restore();
}
function lay(g, k, x, y, s, a, bright){ g.save(); g.translate(x, y); g.rotate(a); g.translate(0, (foot(k)[1] - (STRINGS[k] ? 36 : 33)) * s); g.imageSmoothingQuality = 'high'; put(g, A.items, k, s); if(bright) shine(g, k); g.restore(); }
function shine(g, k){ const c = cellOf(k), [hx, hy] = foot(k); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5; g.drawImage(A.items, c % COLS * CELL, Math.floor(c / COLS) * CELL, CELL, CELL, -hx, -hy, CELL, CELL); }
function drawSwitch(g){      // it hangs beside the tree, where the box never covers it, on a bit of cord from the nearest branch
  const [x, y] = A.info.sw, [u, v] = A.hook ??= catchOn(x - 22, y - 6, 9, .6) ?? [x - 20, y - 6]; g.lineCap = 'round'; for(const [d, c, w] of [[1, 'rgb(0 0 0/.35)', 1.7], [0, tone([30, 92, 50]), 1.4]]){ g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(u, v + d); g.bezierCurveTo(u + 5, v + 12 + d, x - 3, y - 9 + d, x, y + 1.5 + d); g.stroke(); }
  g.save(); g.translate(x, y); g.imageSmoothingQuality = 'high'; put(g, A.items, 'switch', .5); if(glass || over?.sw || focus?.sw) shine(g, 'switch'); g.restore(); }

// ---- each moment while something moves
function step(){
  const at = secs(), dt = clamp(at - lastStep, .001, .05); lastStep = at;
  for(const h of hung) if(h.loose){ h.v += (-58 * h.a - 3.4 * h.v) * dt; h.a += h.v * dt; if(quietly() || (Math.abs(h.a) < .012 && Math.abs(h.v) < .08)){ h.loose = false; h.a = h.v = 0; dirty = true; } }
  placeBox(); if(slide !== slideTo){ slide = quietly() ? slideTo : lerp(slide, slideTo, Math.min(1, dt * 14)); if(Math.abs(slide - slideTo) < 1){ slide = slideTo; dirty = true; } }
  if(hand && !hand.path){ hand.v += (-70 * hand.a - 7 * hand.v) * dt - (hand.x - (hand.px ?? hand.x)) * .035; hand.px = hand.x; hand.a = clamp(hand.a + hand.v * dt, -.6, .6); if(quietly()) hand.a = hand.v = 0; }
  for(const f of flying) f.t += dt / f.long; if(flying.some(f => f.t >= 1 || quietly())){ flying = flying.filter(f => f.t < 1 && !quietly()); dirty = true; names(); }
  for(const n of needles){ n.vy = (n.vy + 60 * dt) * .97; n.x += (n.vx + Math.sin(at * 5 + n.s) * 6) * dt; n.y += n.vy * dt; } needles = needles.filter(n => n.y < n.end);
}
const busy = () => !!A && (slide !== slideTo || !!hand && !hand.path && (hand.moving || Math.abs(hand.a) > .01 || Math.abs(hand.v) > .05) || flying.length > 0 || needles.length > 0 || hung.some(h => h.loose) || mode > 1 && !quietly());
EFFECTS.xmastree = (g, t, room) => {
  if(!A) return; if(glass !== spotsOn()){ glass = !glass; dirty = true; } step(); if(busy()) Promise.resolve().then(() => stir()); if(dirty || room.rest !== atRest()) bake(room); g.translate(-120, -50); g.drawImage(room.img, 0, 0); if(room.rest) return fall(g);
  for(const h of order()) if(h.loose) hang(g, h); if(mode > 1 && !quietly()) lightOn(g, t);
  if(hand?.path){ const s = spread({k:hand.k, p:hand.path}); strings.push(s); drawStrings(g, [s]); strings.pop(); }
  fall(g); drawBox(g);
  for(const f of flying){ const u = smooth(f.t), [,,,, [cx, cy], s, a] = KINDS[f.k]; lay(g, f.k, lerp(f.x, bx + cx, u), lerp(f.y, by + slide + cy, u) - Math.sin(u * Math.PI) * 22, lerp(f.s, s, u), a * u); }
  if(hand && !hand.path) carry(g);
};
function fall(g){ g.fillStyle = tone([58, 96, 44], 1.1); for(const n of needles) g.fillRect(Math.round(n.x), Math.round(n.y), n.s % 2 < 1 ? 2 : 1, 1); }
function shed(x, y, n){ if(!quietly()) for(let i = 0; i < n; i++) needles.push({x:x + (Math.random() - .5) * 14, y:y + Math.random() * 8, vx:(Math.random() - .5) * 10, vy:8 + Math.random() * 14, s:Math.random() * 9, end:A.info.foot[1] - 2 - Math.random() * 8}); }
function carry(g){      // in your hand it's nearer, so bigger; it gets as small as the rest over the tree
  const want = hand.y > by + slide - 12 && hand.x < bx + BOXW ? .74 : onTree(hand.x, hand.y, 18) ? SMALL * 1.08 : .6; hand.big = quietly() ? want : lerp(hand.big ?? .7, want, .25); hand.moving = Math.abs(hand.big - want) > .01;
  g.save(); g.translate(hand.x, hand.y); g.rotate(hand.a); g.imageSmoothingQuality = 'high'; put(g, A.items, hand.k, hand.big, hand.f); g.restore();
}
const wakeUp = () => { repaint?.(); hurry(); }, change = () => { dirty = true; wakeUp(); };

// ---- what is at this point of the picture: {box:kind}, {tag}, {lid}, {sw}, {bulb}, {thing}, {string} or {small}. r: how far off it may be
function find(x, y, r = 0){
  const u = x - bx, v = y - by - slide, [tx, ty] = tagAt(), [,, tw, th] = A.info.tag; if(up && slide < 40 && x > tx - r && x < tx + tw + r && y > ty - r && y < ty + th + r) return {tag:1};
  if(up && slide < 40 && u > 2 && v > 0 && u < BOXW - 2){
    if(v > 104) return {lid:1};
    let best = 21 + r, k = null; for(const [n, [,,,, [cx, cy]]] of Object.entries(KINDS)){ const d = Math.hypot(u - cx, (v - cy) * 1.15); if(d < best && left(n) > 0){ best = d; k = n; } } if(k) return {box:k}; if(v > 14) return {lid:1};
  }
  if(lights()){ const [sx, sy] = A.info.sw; if(Math.abs(x - sx) < 8 + r && y > sy + 4 - r && y < sy + 36 + r) return {sw:1}; }
  let pick = null, far = 11 + r; for(const h of order().reverse()){ const d = Math.hypot(x - h.x, y - (h.k === 'top' ? h.y - 20 : h.y + 15)); if(d < far){ far = d; pick = h; } }
  if(mode) for(const s of strings){ const b = s.beads[s.out]; if(b && Math.hypot(x - b.x, y - b.y - 3) < Math.min(6 + r, far)) return {bulb:s}; }
  if(pick) return {thing:pick};
  let str = null; far = 4 + r * .6; for(const s of strings) for(const [a, b] of s.line){ const d = Math.hypot(x - a, y - b - 1); if(d < far){ far = d; str = s; } } if(str) return {string:str};
  const [nx, ny] = A.info.at.nobox; return !up && x > nx && x < nx + A.nobox.width && y > ny && y < ny + A.nobox.height ? {small:1} : null;
}
const nextMode = () => ['Turn on the lights', 'Make the lights take turns', 'Make the lights twinkle', 'Turn off the lights'][mode];
const nameOf = t => !t ? null : t.box ? KINDS[t.box][2] : t.tag ? 'Put everything back in the box' : t.lid ? 'Set the box down' : t.small ? 'Pick up the box' : t.sw ? nextMode() : t.bulb ? 'This one is out' : KINDS[(t.thing ?? t.string).k][2];

// ---- what hands do
function grab(k, x, y, more){ asked = false; over = null; hand = {k, x, y, a:0, v:0, f:FLIPS.includes(k) && Math.random() < .5 ? -1 : 1, moving:true, ...more}; say(STRINGS[k] ? `${KINDS[k][2]}. Draw it over the tree.` : KINDS[k][2] + '.'); if(k === 'bell') sound('keys', .25); change(); names(); }
function letGo(back){      // whatever is in your hand goes on the tree if it's over it, and otherwise back in the box
  const h = hand; if(!h) return; hand = null;
  if(h.path && h.taken && !onTree(h.x, h.y, 12)) return home(h);      // a string taken off the tree and dropped beside it
  if(h.path){
    const s = spread({k:h.k, p:h.path.filter((q, i) => i % 2 === 0 || i === h.path.length - 1).slice(0, 390), out:-1}), end = h.path.at(-1);
    if(back || s.beads.length < (h.k === 'lights' ? 3 : 9)){ say(back ? idle() : 'Draw a longer line, and it will hold.'); return home({...h, x:end[0], y:end[1]}, !back); }
    if(h.k === 'lights' && !lights() && !said.tap){ s.out = Math.round(s.beads.length * .4); said.tap = 1; } strings.push(s); relight = true; if(mode) dressAll(); shed(...end, 2); first(h.k); return done();
  }
  if(back || STRINGS[h.k]) return home(h);
  let [x, y] = A.tip, words = null; if(h.k === 'top' && Math.hypot(h.x - x, (h.y - 8 - y) * .8) < 34){ y += 3; words = "That's better."; } else { const at = catchOn(h.x, h.y, 12, 1.3); if(!at) return home(h); [x, y] = at; if(h.k === 'top') words = 'It would rather be at the very top.'; }
  dropped = secs(); hung.push(dress({k:h.k, x, y, f:h.f, a:quietly() ? 0 : clamp(h.a + h.v * .02 + (Math.random() < .5 ? -.17 : .17), -.4, .4), v:0, loose:!quietly()})); if(Math.random() < .55) shed(x, y, 1 + (Math.random() * 3 | 0)); if(h.k === 'bell') sound('keys', .3); if(words) say(words); else first(h.k); done();
}
function first(k){ const w = KINDS[k][3]; if(w && !said[k]){ said[k] = 1; say(w); } else say(idle()); }
function done(){ store(); if(hung.length + strings.length >= FULLTREE && !told){ told = true; say("There's still a tree in there somewhere."); } names(); change(); }
function home(h, words){ if(!quietly()) flying.push({k:h.k, x:h.x, y:h.y + (h.k === 'top' ? -14 : 14), s:h.big ?? SMALL, t:0, long:.38}); store(); if(!words) say(idle()); names(); change(); }
function lift(t, x, y, more){ if(t.thing){ hung = hung.filter(o => o !== t.thing); shed(t.thing.x, t.thing.y, 1); grab(t.thing.k, x, y, {f:t.thing.f, ...more}); } else { strings = strings.filter(o => o !== t.string); relight = true; if(!lights()) mode = 0; dressAll(); grab(t.string.k, x, y, {taken:true, ...more}); } store(); }
function push(){ mode = (mode + 1) % 4; sound('click', .7); if(mode === 1) relight = true; dressAll(); store(); say(['Lights out.', 'The lights are on.', 'The lights take turns.', 'They twinkle, a little.'][mode]); names(); change(); }
function tap(s){ s.out = -1; relight = true; dressAll(); store(); sound('click', .5); say('A little tap, and it comes on.'); names(); change(); }
function setBox(on){ up = on; asked = false; over = null; sound(on ? 'page' : 'log', on ? .5 : .25); say(on ? idle() : 'You set the box down.'); names(); change(); }
function nudge(h){ h.loose = !quietly(); h.v = 2.2; if(h.k === 'bell') sound('keys', .3); say(KINDS[h.k][2]); change(); }
function allBack(){
  if(!hung.length && !strings.length) return say('Nothing to put back yet.'); if(!asked){ asked = true; return say("Put everything back in the box? Click the tag again if you're sure."); }
  asked = false; mode = 0; const gone = hung; hung = []; strings = []; if(!quietly()) flying = gone.slice(0, 14).map((h, i) => ({k:h.k, x:h.x, y:h.y + 14, s:SMALL, t:-i * .12, long:.45})); relight = true; told = false; said = {}; store(); sound('page', .8); say('Everything is back in the box. The needles stay on the floor.'); shed(A.tip[0], 180, 6); names(); change();
}

// ---- the mouse and fingers
const V = $('view'), here_ = () => A && !aiming && here === 'xmastree' && shown === 'xmastree' && !nightfall, mouse = e => e.pointerType === 'mouse', hover = on => document.body.classList.toggle('xmaspoint', on);
const y_ = e => spot(e)[1], spot = e => { const q = V.getBoundingClientRect(); return [(e.clientX - q.left) / DOT + X0, (e.clientY - q.top) / DOT + Y0]; }, lifted = e => mouse(e) ? 3 : (hand?.k === 'top' ? 28 : STRINGS[hand?.k] ? 30 : 62) / DOT;      // it's held above the fingertip, so a finger doesn't hide it
let press = null;
function follow(e){ const [x, y] = spot(e); hand.x = x; hand.y = y - lifted(e); hand.moving = true; hand.overBox = up && y > by + 2 && x > bx && x < bx + BOXW && !onTree(hand.x, hand.y + 8, 12); }
// Straight from the box, the way up to where the line should begin isn't part of it: that starts when the hand turns to go across the tree.
function startLine(){
  const at = [hand.x, hand.y], was = hand.trail?.at(-1); if(!hand.fresh){ hand.path = [at]; hand.run = 0; return; } if(!was){ hand.trail = [at]; return; }
  const dx = Math.abs(at[0] - was[0]), dy = Math.abs(at[1] - was[1]); if(dx + dy < 2) return; if(dx > dy * .8) hand.trail.push(at); else hand.trail = [at]; if(Math.abs(at[0] - hand.trail[0][0]) < 10) return;
  hand.path = hand.trail; hand.run = Math.hypot(at[0] - hand.trail[0][0], at[1] - hand.trail[0][1]); hand.trail = null;
}
function down(e){
  if(!here_() || e.button || press || e.target.closest?.('.nav')) return; e.preventDefault(); const [x, y] = spot(e), t = hand ? null : find(x, y, mouse(e) ? 0 : 9 / DOT); try { V.setPointerCapture(e.pointerId); } catch {}
  press = {x, y, t, id:e.pointerId, cx:e.clientX, cy:e.clientY}; if(asked && !t?.tag) asked = false;
  if(hand){ follow(e); hand.held = true; if(STRINGS[hand.k] && onTree(hand.x, hand.y, 10)) startLine(); wakeUp(); } else if(t?.box){ grab(t.box, x, y, {held:true, fresh:true}); hand.y -= lifted(e); }
}
function move(e){
  if(!here_() || press && press.id !== e.pointerId) return; const [x, y] = spot(e);
  if(!hand && (press?.t?.thing || press?.t?.string) && Math.hypot(x - press.x, y - press.y) > 5) lift(press.t, x, y, {held:true});
  if(hand && (hand.held || mouse(e) && !hand.keys)){
    follow(e); const p = hand.path, K = STRINGS[hand.k];
    if(K && hand.held && onTree(hand.x, hand.y, 12)){ if(!p) startLine(); else { const d = Math.hypot(hand.x - p.at(-1)[0], hand.y - p.at(-1)[1]); if(d >= 3 && hand.run + d < K.long){ hand.run += d; p.push([hand.x, hand.y]); } else if(d >= 3 && !hand.end){ hand.end = true; say("That's the end of that string."); } } }
    return wakeUp();
  }
  if(!mouse(e)) return; const t = find(x, y), key = o => o && [Object.keys(o)[0], o.box, o.thing && hung.indexOf(o.thing), o.string && strings.indexOf(o.string)].join(); if(key(t) === key(over)) return;
  const was = over; over = t; if(!asked) say(nameOf(t) ?? idle()); hover(!!t); if(t?.box || was?.box || t?.sw || was?.sw || t?.small || was?.small) change();
}
function lose(e){
  if(!press || press.id !== e.pointerId) return; const {t} = press, kept = Math.hypot(e.clientX - press.cx, e.clientY - press.cy) < 7, off = e.type === 'pointercancel'; press = null; if(!A || here !== 'xmastree') return;
  if(hand){ hand.held = false; if(off) return letGo(true); if(hand.fresh && kept){ hand.fresh = false; hand.y = Math.min(hand.y, by - 10); hand.moving = true; return wakeUp(); }      // a click or a tap, not a drag: it stays in your hand, and the next click hangs it
    if(hand.path && kept){ hand.path = null; hand.moving = true; return wakeUp(); } return letGo(false); }
  // on a narrow screen, a tap past the box puts it down
  if(off || !kept) return; if(!t){ if(slim && up && y_(e) < by) setBox(false); return; } if(t.tag) allBack(); else if(t.lid) setBox(false); else if(t.small) setBox(true); else if(t.sw) push(); else if(t.bulb) tap(t.bulb); else if(t.thing) nudge(t.thing);
}
for(const [n, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', lose], ['pointercancel', lose]]) V.addEventListener(n, f, true);
V.addEventListener('pointerleave', () => { if(here === 'xmastree' && over){ over = null; hover(false); if(!hand) say(idle()); change(); } });

// ---- the keyboard, and names for anyone who can't see the picture: a button for each thing, out of sight
const keys = Object.assign(document.createElement('div'), {id:'xmaskeys', hidden:true}); keys.setAttribute('role', 'group'); keys.setAttribute('aria-label', 'Decorating the tree'); V.append(keys); let listed = '';
const whereIs = h => { const l = clamp((h.x - 260) / 180), v = clamp((h.y - A.tip[1]) / 250); return `${v < .22 ? 'near the top' : v < .5 ? 'halfway up' : v < .78 ? 'in the lower half' : 'near the bottom'}${l < .36 ? ', left' : l > .64 ? ', right' : ''}`; };
function names(){
  const list = [], add = (id, label, act, at) => list.push({id, label, act, at});
  if(up) for(const k of Object.keys(KINDS)){ const n = left(k); if(n > 0) add('box-' + k, `Take ${n > 1 ? `one of ${n} ${MANY[k]}` : `the ${(KINDS[k][1] > 1 ? 'last ' : '') + KINDS[k][2].toLowerCase()}`} from the box`, () => take_(k), {box:k}); } else add('small', 'Pick up the box', () => setBox(true));
  if(lights()) add('sw', nextMode(), push, {sw:1}); strings.forEach((s, i) => { if(s.out >= 0 && mode) add('bulb' + i, 'Tap the bulb that is out', () => tap(s)); });
  hung.forEach((h, i) => add(`on-${i}`, `${KINDS[h.k][2]}, ${whereIs(h)}. Take it off.`, () => { if(hand) letGo(true); lift({thing:h}, h.x, h.y, {keys:true}); tellKeys(); })); strings.forEach((s, i) => add(`str-${i}`, `${KINDS[s.k][2]}, on the tree. Take it off.`, () => { if(hand) letGo(true); lift({string:s}, A.tip[0], 180, {keys:true}); letGo(true); }));
  if(hung.length || strings.length) add('tag', 'Put everything back in the box', allBack); if(up) add('lid', 'Set the box down', () => setBox(false));
  const now_ = list.map(l => l.id + l.label).join('|'), had = keys.contains(document.activeElement) ? document.activeElement.dataset.key : null; if(now_ === listed) return; listed = now_;
  keys.replaceChildren(...list.map(l => { const b = document.createElement('button'); b.type = 'button'; b.dataset.key = l.id; b.dataset.quiet = ''; b.setAttribute('aria-label', l.label); b.onclick = l.act; b.onfocus = () => { if(b.matches(':focus-visible')){ focus = l.at ?? null; if(!hand && !had) say(l.label); change(); } }; b.onblur = () => { if(focus){ focus = null; change(); } }; return b; }));
  if(had) (keys.querySelector(`[data-key="${had}"]`) ?? keys.firstChild)?.focus({preventScroll:true});
}
const tellKeys = () => say(`${KINDS[hand.k][2]}. Move it with the arrow keys, Enter to hang it, Escape to put it back.`);
function take_(k){
  if(hand) letGo(true); const [tx, ty] = A.tip; if(STRINGS[k]){ const n = count(strings, k); grab(k, tx, 200, {keys:true}); hand.path = wind(k, n); return letGo(false); }      // from the keyboard, a string winds itself round the tree
  const n = hung.length, y = k === 'top' ? ty + 6 : ty + 60 + n * 47 % 170; grab(k, k === 'top' ? tx : tx + ((n * 31 % 9) / 8 - .5) * (y - ty) * .55, y, {keys:true}); tellKeys();
}
function wind(k, n){ const p = [], [tx, ty] = A.tip, y0 = ty + [112, 58, 168][n % 3] + (k === 'corn' ? 26 : 0); let run = 0; for(let i = 0; i <= 100; i++){ const u = i / 100, y = y0 + u * 52, q = [tx + Math.sin(u * 7 + n) * (y - ty) * .29, y + Math.sin(u * 14) * 3]; if(i) run += Math.hypot(q[0] - p.at(-1)[0], q[1] - p.at(-1)[1]); if(run > STRINGS[k].long) break; p.push(q); } return p; }
addEventListener('keydown', e => {
  if(here !== 'xmastree' || !hand || e.altKey || e.ctrlKey || e.metaKey) return; const d = {ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, -1], ArrowDown:[0, 1]}[e.key];
  if(d){ const n = e.shiftKey ? 2 : 7; hand.x = clamp(hand.x + d[0] * n, X0 + 6, X0 + PW - 6); hand.y = clamp(hand.y + d[1] * n, Y0 + 4, Y0 + PH - 10); hand.moving = true; wakeUp(); } else if(e.key === 'Enter' || e.key === ' ') letGo(false); else if(e.key === 'Escape') letGo(true); else return; e.preventDefault(); e.stopImmediatePropagation();
}, true);

// ---- the same tree, smaller: in the room by the door, at the desk, and through the window from outside. info.fit turns places in this picture into places in that one.
const half = layer(W / 2, H / 2);
function small(g, src, m, a = 1){ half.globalCompositeOperation = 'copy'; half.imageSmoothingQuality = 'high'; half.drawImage(src, 0, 0, W / 2, H / 2); g.save(); g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.transform(m[0] * 2, m[3] * 2, m[1] * 2, m[4] * 2, m[2], m[5]); g.drawImage(half.canvas, 0, 0); g.restore(); }
function trim(room, name){      // the room's picture, with the tree as it is decorated now
  const m = A?.info.fit[name], any = hung.length || strings.length; if(!m || room.trimmed === version || !any && !room.plainTree) return;
  const g = room.img.getContext('2d'); if(room.plainTree) g.drawImage(room.plainTree, 0, 0); else room.plainTree = flat(room.img); room.trimmed = version; if(!any) return;
  for(const h of hung){ h.loose = false; h.a = h.v = 0; } decorate(); dirty = true;
  if(name === 'outside'){      // only what shows through its pane, and a little of the light around it
    const [x, y, w, h] = A.info.pane; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); small(g, deck.canvas, m, .5);
    if(mode) bulbs().forEach((b, i) => { if(b.c === 4 || i % 2) return; g.fillStyle = `rgb(${BULBS[b.c].join(' ')}/.9)`; g.fillRect(Math.round(m[0] * b.x + m[1] * b.y + m[2]), Math.round(m[3] * b.x + m[4] * b.y + m[5]), 1, 1); }); g.restore(); if(mode) glow(g, x + w / 2, y + h / 2 + 2, 15, .1 + .16 * (1 - day())); return;
  }
  // the chair stays in front
  const q = layer(W, H); small(q, deck.canvas, m); if(room.front){ q.globalCompositeOperation = 'destination-out'; q.drawImage(...room.front); } g.drawImage(q.canvas, 0, 0); if(!mode) return; g.save(); g.globalCompositeOperation = 'lighter'; for(const l of shone) small(g, l.canvas, m, lerp(.95, .6, day())); g.restore();
}
function enter(){ hand = press = over = focus = null; asked = false; up = true; slide = slideTo = 0; placeBox(); slide = slideTo; listed = ''; keys.hidden = false; document.body.classList.add('xmasin'); if(innerWidth <= 600) $('line').style.minHeight = '64px';      // room for two lines, or the picture would shift under a finger whenever the words change
  dirty = true; lastStep = secs(); names(); if(hung.length + strings.length && $('line').textContent.startsWith('A spruce')) say(idle()); }
function leave(){ hand = press = over = null; flying = []; needles = []; keys.hidden = true; $('line').style.minHeight = ''; hover(false); document.body.classList.remove('xmasin', 'xmasslim'); for(const h of hung){ h.loose = false; h.a = h.v = 0; } }
return {ready, busy, trim, enter, leave, idle:() => hand ? KINDS[hand.k][2] + '.' : null, decorated:() => hung.length + strings.length, look:() => ({A, hung, strings, mode, up, hand, slide, bx, by, flying, left, find, KINDS, needles, slim, tag:[...tagAt(), ...A.info.tag.slice(2)]})};
})();
