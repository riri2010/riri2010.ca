// The dash of the old bus, close up: the key, the choke and the gas, and an engine that has to be talked into it. The page loads this once somebody goes in at the bus's door (busEnter).
// It shares the page's names (load, layer, say, hit, point, rooms, inBus ...). The picture is a room like the others; what moves is drawn into it before the 256 colours. Places are in picture pixels, 640 x 350.
// How hard it is lives in engine() above, and nowhere else.
var BUSD = (() => {
// The old engine, on its own: no picture, no page. step(dt, {key, choke, gas}) moves it on; key 0 off, 1 on, 2 crank; choke 0 in .. 1 all the way out; gas 0..1. Returns what happened: cough, catch, die, flood, clear, ready, stop, tired.
// T how warm it is (0 stone cold .. 1), F how much fuel is in there, wet: flooded, B the battery, fire: how near it is to catching, h: how well it runs (0 dies .. 1), fails: it gets a little kinder each time.
const mixed = (a, b, k) => a + (b - a) * k, bound = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
function engine({on = false, warm = false} = {}){
  const e = {T: on ? .8 : warm ? .65 : 0, F: warm || on ? .36 : .04, B: 1, fire: 0, h: on ? 1 : 0, running: on, ready: on, wet: false, cranking: false, fails: 0, rpm: on ? 1 : 0, rich: 0, still: 0, cough: 0, since: 0, tiredSaid: false};
  e.step = (dt, {key, choke, gas = 0}) => {
    const out = [], c = bound(choke), cold = 1 - e.T; e.cranking = key === 2 && !e.running; e.since += dt; e.rich = 0;
    if(e.running){
      if(key === 0){ e.running = e.ready = false; e.fire = 0; e.F = .36; out.push('stop'); return out; }
      e.T = bound(e.T + .115 * dt); e.B = bound(e.B + .2 * dt);
      const best = .6 * bound(1 - e.T / .5), kind = Math.min(.4, e.fails * .06), off = c - best - gas * .12, over = off > 0 ? off - (.36 + kind) : -off - (.36 + kind) - gas * .35;
      e.rich = off; e.h = bound(e.h + (over < 0 ? .75 : -(.30 + 1.6 * over)) * dt);
      if(e.h <= 0){ e.running = e.ready = false; e.fails++; e.fire = 0; e.F = off > 0 ? .95 : .25; e.T = Math.max(e.T, Math.min(.7, .12 * e.fails)); out.push('die'); return out; }
      e.still = e.T > .42 && c < Math.min(.4, .12 + e.fails * .03) && e.h > .75 ? e.still + dt : 0; if(!e.ready && e.still > .5){ e.ready = true; out.push('ready'); }
      e.rpm += (mixed(.55, 1, e.h) + gas * .7 - e.rpm) * Math.min(1, dt * 5); return out;
    }
    e.still = 0; e.T = bound(e.T - .003 * dt);
    if(e.cranking){
      const power = bound((e.B - .16) / .35, .12, 1); e.rpm += (.24 * mixed(.45, 1, power) - e.rpm) * Math.min(1, dt * 8);
      e.B = Math.max(.18, e.B - .085 * dt);
      if(e.wet) e.F -= dt * (c < .3 ? .30 + gas * .25 : -.04); else e.F += dt * (mixed(.05, .17, e.T) + .56 * c ** 1.4 + .10 * gas - e.F * (.12 + .30 * (1 - c)));
      const want = mixed(.62, .30, e.T), d = e.F - want, hit = e.wet ? 0 : Math.exp(-((d / (d > 0 ? .24 : .15) / (1 + .12 * Math.min(8, e.fails))) ** 2));
      e.fire = bound(e.fire + dt * (hit > .25 ? hit * power * mixed(.95, 1.7, e.T) : -.25));
      if(!e.wet && e.F > 1.02){ e.wet = true; e.fails++; e.T = Math.max(e.T, Math.min(.7, .1 * e.fails)); e.F = 1.02; e.fire = 0; out.push('flood'); }
      if(e.wet && e.F < .62){ e.wet = false; e.T = Math.max(e.T, .3); e.fire = .3; out.push('clear'); }
      if(e.fire > .34 && (e.cough -= dt) <= 0){ e.cough = mixed(.42, .20, e.fire); e.T = bound(e.T + .012); out.push('cough'); }      // every cough warms it a little
      if(e.fire >= 1){ e.running = true; e.h = .6; e.T = Math.max(e.T, .06); e.cranking = false; e.since = 0; out.push('catch'); }
      if(e.B < .34 && !e.tiredSaid){ e.tiredSaid = true; e.fails++; e.T = Math.max(e.T, Math.min(.6, .07 * e.fails)); out.push('tired'); }
    } else {
      e.rpm += (0 - e.rpm) * Math.min(1, dt * 6); e.B = bound(e.B + .11 * dt); if(e.B > .6) e.tiredSaid = false; e.fire = bound(e.fire - .06 * dt); e.cough = Math.min(e.cough, .1);
      e.F = Math.max(.02, e.F - dt * (e.wet ? (c < .3 ? .11 : .05) : .012)); if(e.wet && e.F < .62){ e.wet = false; e.T = Math.max(e.T, .3); out.push('clear'); }
    }
    return out;
  };
  e.pump = () => { if(!e.running && !e.wet) e.F += .06; };
  return e;
}

  const img = {}, FILES = ['key', 'choke', 'pedal'], KEY = 80, CHOKE = 78, held = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, calm = still;
  let info = null, d = null, line = '', lampK = 1, dark = false;
  const ready = Promise.all([busData(), ...[...FILES, 'red'].map(async f => { img[f] = flat(await load(`scenes/bus/${f}.webp?${PICS}`)); if(TOD !== 'noon' && f !== 'red') dimAt(img[f], flat(await load(`scenes/bus/${f}-light.webp?${PICS}`)), 0, 0); }), hearing()])
    .then(([i]) => { info = i; dark = KEEP[TOD][1] < .3; lampK = 1 - (1 - i.at.day) * KEEP[TOD][1]; });

  // ---- Sounds. None are made here: the ride's own list says which of the bus's it has (bus-start, bus-idle, bus-stop, and any of the names below); what isn't there stays silent
  const STAND = {'bus-key':['click', .6], 'bus-idle-in':['bus-idle', .5], 'bus-off':['bus-stop', .6], 'bus-die':['bus-stop', .6]}, going = {};
  async function hearing(){ try { const all = await (await fetch(`games/snowmobile/sounds/sounds.json?${PICS}`)).json(); for(const [n, [len, vol]] of Object.entries(all)) if(n.startsWith('bus-')){ SOUNDS[n] ??= [len, vol]; tracks[n] ??= again(() => fetch(`games/snowmobile/sounds/${n}.wav?${PICS}`).then(r => { if(!r.ok) throw Error(r.status); return r.arrayBuffer(); })).then(b => ears.decodeAudioData(b)); } } catch {} }
  const named = n => SOUNDS[n] ? [n, 1] : STAND[n] && SOUNDS[STAND[n][0]] ? STAND[n] : null, once = (n, level = 1) => { const s = named(n); if(s) sound(s[0], level * s[1]); };
  function loop(n, on, level = 1){      // a loop that comes and goes at once: starter, idle, gas
    const s = named(n), had = going[n]; if(!s || !ears) return; const v = on && !quiet ? level * s[1] * SOUNDS[s[0]][1] : 0;
    if(!had){ if(!v) return; const g = going[n] = ears.createGain(); g.gain.value = 0; g.connect(master); track(s[0]).then(b => { const o = g.from = ears.createBufferSource(), [a, len] = span(s[0], b); o.buffer = b; o.loop = true; o.loopStart = a; o.loopEnd = a + len; o.connect(g); if(going[n] === g) o.start(0, a); }).catch(() => {}); }
    if(going[n].level !== v){ going[n].level = v; going[n].gain.setTargetAtTime(v, ears.currentTime, .05); }
  }
  function silence(){ for(const n in going){ const g = going[n]; delete going[n]; g.gain.setTargetAtTime(0, ears.currentTime, .05); setTimeout(() => { try { g.from?.stop(); } catch {} g.disconnect(); }, 400); } }
  const shake = p => { try { if(navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(p); } catch {} };

  // ---- He sits down to it, and gets up again
  function enter(){
    if(d || !inBus) return; const e = engine(inBus), on = inBus.on; if(on) e.since = 9;
    d = {e, key:on ? 1 : 0, choke:0, want:null, gas:0, turn:on ? 4 : 0, ped:0, needB:0, needT:0, lamp:0, lit:on ? 1 : 0, jolt:0, t:0, puffs:[], puffIn:0, pressed:0, heldAt:0, saidAt:-9, dry:0, slid:0, buzz:0, grind:0, seen:'', shapes:{}};
    speak(busHow(), true); shape();
  }
  function leave(){ if(!d) return; letGo(); d = null; line = ''; silence(); free(); document.body.classList.remove('holding'); }
  const speak = (s, sure) => { if(s === line || (!sure && d.t - d.saidAt < 1.6)) return; line = s; d.saidAt = d.t; if(here === 'busdash') say(s); };
  function keep(){ const e = d.e; inBus.on = e.running; inBus.warm ||= e.running || e.T > .3; busKeep(); }

  // ---- Drawn over the room's own picture
  const strip = (g, name, k, x0, y0, w, h) => g.drawImage(img[name], k * w, 0, w, h, x0, y0, w, h);
  function needle(g, n, v){
    const a = (205 + 130 * held(v, -.04, 1.04)) * Math.PI / 180, at = r => [n.c[0] + (n.right[0] * Math.cos(a) - n.up[0] * Math.sin(a)) * r, n.c[1] + (n.right[1] * Math.cos(a) - n.up[1] * Math.sin(a)) * r], [x, y] = at(-.16), [X, Y] = at(.8);
    g.lineCap = 'round'; for(const [c, w, o] of [['rgba(20,14,10,.35)', 2.6, 1.4], [dark ? '#96200f' : '#b8281a', 2.2, 0]]){ g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x + o, y + o); g.lineTo(X + o, Y + o); g.stroke(); } g.fillStyle = '#1c1613'; g.beginPath(); g.arc(...n.c, 3.4, 0, 7); g.fill();
  }
  const area = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.clip(); };
  function draw(g, room){
    if(!d || !info) return; const {box, batt, heat} = info.at, {jolt, t} = d, sx = calm.matches ? 0 : Math.round(Math.sin(t * 71) * jolt * .6), sy = calm.matches ? 0 : Math.round(Math.sin(t * 93 + 1) * jolt), B = n => [box[n][0], box[n][1], box[n][2] - box[n][0], box[n][3] - box[n][1]];
    g.translate(-120, -50); g.save(); area(g, [152, 0], [640, 0], [640, 33], [152, 21]);      // his smoke goes past the windshield
    for(const p of d.puffs){ if(p.age < 0) continue; const k = p.age / p.life, a = Math.min(1, k * 5) * (1 - k) * p.dark, col = dark ? (p.black ? '40,36,40' : '96,96,108') : p.black ? '58,54,56' : '104,107,116', f = g.createRadialGradient(0, 0, 0, 0, 0, 1); f.addColorStop(0, `rgba(${col},${a})`); f.addColorStop(.45, `rgba(${col},${a * .6})`); f.addColorStop(1, `rgba(${col},0)`); g.save(); g.translate(p.x, p.y); g.scale(p.r * (2.6 + k * 2), p.r * (1.3 + k)); g.fillStyle = f; g.fillRect(-1, -1, 2, 2); g.restore(); }
    g.restore(); if(sx || sy){ g.save(); area(g, [0, 17], [640, 34], [640, 350], [0, 350]); g.drawImage(room.img, sx, sy); g.restore(); }      // the dash shakes, outside stands still
    g.translate(sx, sy); needle(g, batt, d.needB); needle(g, heat, d.needT);
    const {pd, kf, cf} = places(); if(pd) strip(g, 'pedal', pd, ...B('pedal')); if(kf) strip(g, 'key', kf, ...B('key')); if(cf) strip(g, 'choke', cf, ...B('choke'));      // a strip's frame also holds what shows where the thing stood before
    g.globalCompositeOperation = 'lighter'; if(d.lit > .02 && room.on){ g.globalAlpha = d.lit * lampK; g.drawImage(room.on, 0, 0); } if(d.lamp > .02){ g.globalAlpha = d.lamp; g.drawImage(img.red, box.red[0], box.red[1]); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  const places = () => ({pd:Math.round(d.ped * 3), kf:Math.round(d.turn), cf:Math.round(d.choke * 16)});
  function shape(){      // what can be taken hold of, and what glows, is where the thing stands now
    const room = rooms.busdash && rooms.now, {kf, cf} = places();      // (the pedal: as much of it as the choke, pulled out, leaves in view)
     if(!room || shown !== 'busdash') return;
    for(const [n, k] of [['key', kf], ['choke', cf], ['pedal', cf]]) if(room.spots[n]?.n !== k){ const all = info.moves[n], i = Math.min(k, all.length - 1), s = d.shapes[n + i] ??= outline(all[i]); s.n = k; room.spots[n] = s; }
  }

  // ---- What the engine does to the dash, and what he thinks of it
  function hear(x){
    const e = d.e;
    if(x === 'cough'){ d.jolt = 3.2; d.lamp *= .25; once('bus-cough'); shake(35); puff(3, e.F > .7); if(e.fire > .4) speak('There. Almost.'); }
    if(x === 'catch'){ d.jolt = 4; once('bus-catch'); shake([60, 40, 40]); puff(6, d.choke > .5); speak(d.choke > .15 ? "It's running. Choke in now, slowly." : "It's running.", true); }
    if(x === 'die'){ d.jolt = 3; once('bus-die'); shake(90); speak(e.rich > 0 ? 'Drowned it. Choke in, then again.' : 'Too soon. It wanted a bit more choke.', true); }
    if(x === 'flood'){ once('bus-wet'); shake([20, 60, 20]); speak('I can smell gas. Choke in, and let it sit.', true); }
    if(x === 'clear') speak("That's better. Again.", true);
    if(x === 'tired') speak("The battery's tired. Let it rest a bit.", true);
    if(x === 'ready') speak('There we go.', true);
    if(x === 'stop'){ d.jolt = 2; once('bus-off'); speak('Quiet again.', true); }
    keep();
  }
  function puff(k, black){ for(let i = 0; i < k; i++) d.puffs.push({x:560 + Math.random() * 90, y:6 + Math.random() * 18, r:7 + Math.random() * 8, v:90 + Math.random() * 60, age:-i * .07, life:2.4 + Math.random(), dark:black ? .75 : .45, black}); }
  function press(){ if(d.e.running){ if(d.e.since > .8 && !d.grind){ d.key = 0; once('bus-key'); } return; } d.pressed = 'key'; if(!d.key){ d.key = 1; once('bus-key'); d.heldAt = d.t + .16; } else d.heldAt = d.t; }
  function letGo(){ if(!d) return; if(d.key === 2){ d.key = 1; once('bus-key'); } if(d.pressed === 'key') d.pressed = 0; d.grind = 0; }
  const slide = v => { v = held(v); d.slid += Math.abs(v - d.choke); if(d.slid > .16){ d.slid = 0; once('bus-choke', .7); shake(6); } d.choke = v; };
  const pump = on => { if(on && !d.gas){ d.e.pump(); once('bus-pedal'); shake(12); } d.gas = on ? 1 : 0; };
  function tick(dt){
    const e = d.e, t = d.t += dt, choke = d.choke;
    if(d.pressed === 'key' && d.key === 1 && !e.running && t >= d.heldAt) d.key = 2; if(d.want !== null){ const o = d.want - choke; if(Math.abs(o) < .03){ slide(d.want); d.want = null; } else slide(choke + Math.sign(o) * Math.min(Math.abs(o), dt * 3)); } if(ck) slide(d.choke + ck * dt * 1.1);
    for(let k = dt; k > 0; k -= 1 / 60) for(const x of e.step(Math.min(k, 1 / 60), d)) hear(x);
    const cr = e.cranking; d.dry = cr && e.fire < .2 && !e.wet ? d.dry + dt : 0; if(d.dry > 1.5) speak(d.choke < .3 ? 'It turns, but nothing. It wants the choke.' : e.B < .34 ? "The battery's tired. Let it rest a bit." : 'Come on...');
    if(e.wet && cr && d.choke > .3) speak('Still soaked. Choke all the way in.'); if(e.running && !e.ready && e.since > 1.2) speak(e.rich > .3 ? 'Running rich. A little more in.' : e.rich < -.3 ? "It's starving. A little back out." : d.choke > .12 ? 'Warming up. Ease the choke in.' : 'Give it a moment.'); if(e.ready && d.choke > .3 && e.h < .8) speak('No choke now. It’s warm.');
    d.grind = e.running && d.key === 2 ? d.grind + dt : 0; loop('bus-starter', cr, .3 + .7 * e.B); loop('bus-idle-in', e.running, .5 + .5 * e.h); loop('bus-rev', e.running && d.gas > 0, d.gas); loop('bus-grind', d.grind > .35);
    const go = (v, to, k) => Math.abs(to - v) < .004 ? to : v + (to - v) * Math.min(1, dt * k), to = d.key === 2 ? 7 : d.key === 1 ? 4 : 0; d.turn = Math.abs(to - d.turn) < .5 ? to : go(d.turn, to, 22); d.ped = go(d.ped, d.gas, 18); d.needB = go(d.needB, !d.key ? 0 : cr ? .1 + e.B * .34 : e.running ? .86 : .12 + e.B * .54, 7); d.needT = go(d.needT, d.key ? .04 + e.T * .62 : 0, 5); d.lamp = go(d.lamp, !d.key || e.running ? 0 : cr ? .35 + e.B * .35 : .45 + e.B * .55, 14); d.lit = go(d.lit, e.running ? .72 + .28 * e.h - (1 - e.h) * .3 * (Math.sin(t * 23) > .2) : 0, 9);
    d.jolt = Math.max(go(d.jolt, 0, 6), cr ? 1 + .8 * Math.max(0, Math.sin(t * 15)) * e.B : e.running ? (1 - e.h) * 2.4 + (e.h > .85 ? .52 : 0) + d.gas * .8 : 0); if(cr && t > d.buzz){ d.buzz = t + .11 + (1 - e.B) * .12; shake(18); }
    d.puffIn -= dt; if(e.running && d.puffIn <= 0){ const rich = e.rich > .2; d.puffIn = rich ? .1 : .34; puff(rich ? 2 : 1, rich); } for(const p of d.puffs){ p.age += dt; if(p.age > 0){ p.x -= p.v * dt; p.y += Math.sin(p.age * 3 + p.r) * .15; } } d.puffs = d.puffs.filter(p => p.age < p.life);
    const {pd, kf, cf} = places(), sees = [pd, kf, cf, d.needB.toFixed(3), d.needT.toFixed(3), d.lamp.toFixed(2), d.lit.toFixed(2), d.puffs.length || (d.jolt > .4 && !calm.matches) ? t : 0].join(); if(sees !== d.seen){ d.seen = sees; shape(); repaint?.(); }      // drawn again only when something moved
  }

  // ---- Hands: a mouse, one finger or two, keys, a gamepad
  const P = new Map(), live = () => d && inBus && !inBus.leaving && here === 'busdash' && shown === 'busdash' && !playing && $('mapview').hidden, at = e => { const r = $('view').getBoundingClientRect(); return [(e.clientX - r.left) / DOT + X0, (e.clientY - r.top) / DOT + Y0]; };
  const near = ([x, y]) => { const [a, b] = info.at.choke, c = [a[0] + (b[0] - a[0]) * d.choke, a[1] + (b[1] - a[1]) * d.choke], K = info.at.key, dk = Math.hypot(x - K[0], (y - K[1] - 4) * .85), dc = Math.hypot(x - c[0], (y - c[1]) * .85); if(Math.min(dk, dc) < 40) return dk < dc ? 'key' : 'choke'; const p = info.at.box.pedal; return x > p[0] - 14 && x < p[2] + 14 && y > 246 ? 'pedal' : null; };      // a finger may miss by a bit
  const stage = $('stage'), stopIt = e => { e.stopPropagation(); e.preventDefault(); }, listen = (n, f) => stage.addEventListener(n, f, {capture:true, passive:false}); let upAt = -1e9;
  listen('pointerdown', e => {
    if(!live() || e.button || e.target.closest('.nav')) return; const k = hit(e) || (e.pointerType === 'mouse' ? null : near(at(e))); if(!k) return; if(aiming) lookWith(false); stopIt(e); try { $('view').setPointerCapture(e.pointerId); } catch {}
    P.set(e.pointerId, {k, y:at(e)[1], c:d.choke, far:0}); point(k, false); document.body.classList.add('holding'); if(k === 'key') press(); if(k === 'pedal') pump(true); if(k === 'choke') d.want = null;
  });
  const far = (n, f) => addEventListener(n, f, {capture:true, passive:false});      // once a hand is on something it is followed anywhere on the page: the browser may let go of a capture by itself, in the middle of a drag
  far('pointermove', e => { const o = P.get(e.pointerId); if(!o || !d) return; stopIt(e); if(e.pointerType === 'mouse' && !e.buttons) return up(e); if(o.k === 'choke'){ const [a, b] = info.at.choke, m = (at(e)[1] - o.y) / (b[1] - a[1]); o.far = Math.max(o.far, Math.abs(m)); if(o.far > .06) slide(o.c + m); } });
  function up(e){ const o = P.get(e.pointerId); if(!o) return; P.delete(e.pointerId); if(!P.size) document.body.classList.remove('holding'); if(!d) return; upAt = performance.now(); e.stopPropagation(); if(o.k === 'key') letGo(); if(o.k === 'pedal') pump(false); if(o.k === 'choke' && o.far <= .06 && e.type === 'pointerup') d.want = d.choke < .1 ? 1 : Math.max(0, d.choke - .3); if(e.pointerType !== 'mouse') point(null); }      // a plain press on the knob: out, or a bit in
  for(const n of ['pointerup', 'pointercancel']) far(n, up);
  listen('click', e => { if(d && performance.now() - upAt < 500 && !e.target.closest('.nav')) stopIt(e); });      // the hand has done it already
  listen('contextmenu', e => { if(live() && !e.target.closest('.nav')) e.preventDefault(); });
  listen('wheel', e => { if(!live()) return; stopIt(e); d.want = null; slide(d.choke + Math.sign(e.deltaY) * .07); });
  const KEYS = {' ':'key', Enter:'key', e:'key', ArrowDown:'out', s:'out', ArrowUp:'in', w:'in', g:'gas', Shift:'gas'}, dn = {}, named_ = e => KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; let ck = 0;
  addEventListener('keydown', e => {
    if(!live() || e.altKey || e.ctrlKey || e.metaKey) return; let k = named_(e); const on = e.target.closest?.('button, a, input'); if(!k || (k === 'key' && e.key !== 'e' && on && !on.dataset.spot)) return; e.preventDefault(); e.stopImmediatePropagation(); wake();
    if(k === 'key' && e.key !== 'e' && on?.dataset.spot === 'pedal') k = 'gas'; if(k === 'key' && e.key !== 'e' && on?.dataset.spot === 'choke'){ if(!e.repeat) d.want = d.choke < .1 ? 1 : Math.max(0, d.choke - .3); return; }      // with one of them picked by Tab, Space works that one
    if(e.repeat || dn[k]) return; dn[k] = e.key; if(k === 'key') press(); if(k === 'gas') pump(true); ck = (dn.out ? 1 : 0) - (dn.in ? 1 : 0);
  }, true);
  addEventListener('keyup', e => { for(const k in dn) if(dn[k] && dn[k].toLowerCase() === e.key.toLowerCase()){ dn[k] = 0; if(d && k === 'key') letGo(); if(d && k === 'gas') pump(false); } ck = (dn.out ? 1 : 0) - (dn.in ? 1 : 0); if(live() && named_(e) === 'key' && e.target.dataset?.spot) e.preventDefault(); }, true);
  function free(){ P.clear(); for(const k in dn) dn[k] = 0; ck = 0; if(d){ letGo(); d.gas = 0; } document.body.classList.remove('holding'); }
  addEventListener('blur', free); document.addEventListener('visibilitychange', () => { if(document.hidden) free(); });
  // The gamepad, in every view of the bus: he came in with it in his hands. A: on to the dash, there the key; B: out; left and right: turn round; at the dash the right trigger is the gas, the stick the choke
  let was = null;
  function pads(dt){
    const p = navigator.getGamepads && [...navigator.getGamepads()].find(p => p?.connected); if(!p){ was = null; return; } const b = i => !!p.buttons[i]?.pressed, now_ = {a:b(0), b:b(1), g:b(7), l:b(14) || p.axes[0] < -.6, r:b(15) || p.axes[0] > .6}, old = was ?? now_, hitNow = k => now_[k] && !old[k]; was = now_; if(inBus.leaving || busy(here) || !$('mapview').hidden) return;
    if(hitNow('b')) return busOut();
    if(live()){ if(now_.a !== old.a) now_.a ? press() : letGo(); if(now_.g !== old.g) pump(now_.g); const y = p.axes[1] ?? 0, v = (Math.abs(y) > .2 ? y : 0) + (b(13) ? 1 : 0) - (b(12) ? 1 : 0); if(v){ d.want = null; slide(d.choke + v * dt * 1.1); } return; }
    if(hitNow('a')) here === 'busback' ? busOut() : busGo('busdash'); else if(hitNow('l') || hitNow('r')) now.left && busGo(now.left);
  }
  let before = 0; function beat(at){ if(!inBus){ before = 0; was = null; return; } requestAnimationFrame(beat); if(before && at - before < 26) return; const dt = Math.min(.05, before ? (at - before) / 1000 : 0); before = at; pads(dt); if(d && info && inBus && !inBus.leaving && here === 'busdash' && shown === 'busdash') tick(dt); }
  function tap(k){      // clicked without a hand on it (a screen reader does that): a turn of the key, the choke out or a bit in, a push on the gas
    if(!live()) return; if(k === 'choke') d.want = d.choke < .1 ? 1 : Math.max(0, d.choke - .3); if(k === 'key'){ press(); setTimeout(letGo, 2500); } if(k === 'pedal'){ pump(true); setTimeout(() => d && pump(false), 400); }
  }
  return {ready, enter, leave, draw, tap, go(){ if(!before) requestAnimationFrame(beat); }, get line(){ return line; }, get now(){ return d; }};
})();
