'use strict';
const Passer = window.Passer = (() => {
const P = SC.pass, HOLD_ = 1, IN = 4.2, OUT = 2.75, LEAST_ = 1.3, FAR_ = 10, gears = P.gears, got = {}; let st = null, at = null, on = false, k = P.a, since_ = 9, away = 9, spot = null, from = null, stroke = 0, still_ = 0, offer = false, mine = {}, taken = false, asking = false, first = false, ready = false, S = null; const has_ = {};
document.body.classList.add('drawn'); say(''); const up = document.createElement('button'); up.id = 'lookup'; up.type = 'button'; up.hidden = true; up.setAttribute('aria-label', 'Look up'); up.append(new Image()); up.firstChild.alt = ''; up.firstChild.src = ARROWS['go-up']; up.onclick = () => look(); stage.append(up);
let T = null; function set(o){ const f = (P.down ?? P.yaw) - o.yaw; T = {at:o.at, stick:o.stick, f, s:Math.sin(f), c:Math.cos(f)}; }
function here_(q){ const dx = q.x - T.at[0], dz = q.z - T.at[1], x = dx * T.c + dz * T.s, z = dz * T.c - dx * T.s, a = Math.sin(P.yaw), b = Math.cos(P.yaw), vx = q.vx * T.c + q.vz * T.s, vz = q.vz * T.c - q.vx * T.s; return {x:P.at[0] + x, z:P.at[1] + z, yaw:q.yaw + T.f, vx, vz, s:x * a + z * b, d:-x * b + z * a, vs:vx * a + vz * b, v:Math.hypot(vx, vz)}; }
const reach = n => Math.hypot(CAMS[n].E[0] - P.at[0], CAMS[n].E[2] - P.at[1]), inView = (n, o, near) => { const [u, v, w] = camAt(o.x, height(o.x, o.z), o.z, CAMS[n]); return w > near && u > 8 && u < W - 8 && Math.abs(o.d) < (P.wide || 9); };
function want(q, dt){
  st = q; const o = here_(q), was = on; at = o; if(!on && !play) park(); if(ready && q.gear === 'sled' && got.sled?.done) fetchGear(q.foot || 'walk'); since_ += dt; away += dt; fetchGear(q.gear); if(ready && mine.item && !hk && hkCan() && ['walk', 'shoe'].includes(q.gear) && Math.hypot(o.x - HK.stand[0], o.z - HK.stand[1]) < (HK.load || 16)) loadHook();
  if(!ready || !gears.includes(q.gear) || !got[q.gear]?.done || q.busy || !q.low || q.down > 0 && !on) return false;
  if(q.gear !== gear){ if(was && q.gear !== 'sled') held_ = [o.x, o.z]; fresh = q.gear === 'sled'; gear = q.gear; from = null; since_ = 0; } if(!on && !parkOk(o)) return false; if(gear === 'sled') return oneView(o, was);
  if(held_ && Math.hypot(o.x - held_[0], o.z - held_[1]) > 1.5) held_ = null;
  let to = on ? k : o.s < 0 ? P.a : P.b; if(!on && !has_[to]) return false; const other = to === P.a ? P.b : P.a, over = to === P.a ? o.s : -o.s;
  if(on){ if(inView(k, o, OUT)){ const out = (to === P.a ? 1 : -1) * o.vs, room_ = reach(other) - OUT - over; if(room_ < .1) return false; if(has_[other] && !held_ && over > .6 && since_ > HOLD_ && inView(other, o, IN) && (out < .5 || room_ / out > .7)) to = other; } else if(has_[other] && inView(other, o, OUT) && over > -.3) to = other; else return false; }
  else { const inward = (o.s < 0 ? 1 : -1) * o.vs, lies = Math.abs(o.s); if(away < HOLD_ || !inView(to, o, IN) || !(inward > .25 || lies < 3.5)) return false; const [, , w] = camAt(o.x, height(o.x, o.z), o.z, CAMS[to]), far = reach(other); if((lies + far - OUT) / Math.max(o.v, .1) < LEAST_ || w > 30) return false; }
  return show_(to, was);
}
function show_(to, was){ if(to !== k || !was){ since_ = 0; k = to; first = !was; cam = CAMS[k]; if(!first) follow(true); }
  return true;
}
let gear = null, fresh = false, held_ = null; const past_ = (n, o) => n === P.a ? o.s : -o.s;
function oneView(o, was){
  if(was){ let to = k; if(fresh){ fresh = false; const n = Math.cos(o.yaw - P.yaw) > 0 ? P.a : P.b; if(n !== k && has_[n] && inView(n, o, OUT) && past_(n, o) < FAR_ - 4) to = n; }
    return inView(to, o, OUT) && past_(to, o) < FAR_ ? show_(to, was) : false; }
  fresh = false; const to = o.vs > 0 ? P.a : P.b, p = past_(to, o); if(away < HOLD_ || o.v < .8 || Math.abs(o.vs) < o.v * .35 || !has_[to] || !inView(to, o, 6.2) || p > 3 || (FAR_ - p) / o.v < .8) return false; return show_(to, was);
}
function parkOk(o){ const q = st.sled; return !q || !!PARKED || Math.hypot(q.x - T.at[0], q.z - T.at[1]) > 30; }
function park(){
  const q = st?.sled; if(!q || st.gear === 'sled'){ PARKED = null; return; } if(Math.hypot(q.x - T.at[0], q.z - T.at[1]) > 30){ PARKED = null; return; } fetchGear('sled'); if(!window.__sled?.ready) return; const o = here_({...q, vx:0, vz:0});
  if(!PARKED || Math.abs(PARKED.x - o.x) + Math.abs(PARKED.z - o.z) > .02 || Math.abs(turnTo(PARKED.yaw, o.yaw)) > .02) PARKED = window.__sled.still(o); const w = camAt(o.x, height(o.x, o.z) + .5, o.z)[2]; PARKED.hidden = w > -2 && w < (play ? 3.4 : 1.7);
}
const STICK_IN = [P.a];
let line = null; function stickLine(){
  const C = HK, [a, b, c] = C.turn, turned = ([x, y, z]) => { [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]; [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)]; [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)]; return [x, z, -y]; }, U = turned([0, 0, 1]), B = turned([1, 0, 0]);
  line = {}; SC.spots = {...SC.spots, stick:{name:'The old stick', in:{}}};
  for(const n of STICK_IN){ const L = line[n] = [[.03, 0], [1.36, 0], [1.44, .27]].map(([z, x]) => camAt(C.stick[0] + U[0] * z + B[0] * x, C.base - .03 + U[1] * z + B[1] * x, C.stick[1] + U[2] * z + B[2] * x, CAMS[n]).slice(0, 2)), off = (p, q, s) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / d * s, (q[0] - p[0]) / d * s]; }, e = off(L[0], L[1], .8), f = off(L[1], L[2], .8), P2 = [[L[0][0] + e[0], L[0][1] + e[1]], [L[1][0] + e[0], L[1][1] + e[1]], [L[2][0] + f[0], L[2][1] + f[1]], [L[2][0] - f[0], L[2][1] - f[1]], [L[1][0] - e[0], L[1][1] - e[1]], [L[0][0] - e[0], L[0][1] - e[1]]]; SC.spots.stick.in[n] = {hit:P2, edge:P2}; }
}
const stickHere = () => { if(!on || play || Pub.room || !HK || !T?.stick || !T.stick.ready()) return null; if(!line) stickLine(); const L = line[k]; return L && L[1][0] > X0 + 3 && L[1][0] < X0 + PW - 3 ? L : null; };
function onStick(x, y, touch){ const L = stickHere(); if(!L) return false; const r = canvas.getBoundingClientRect(), u = (x - r.left) / SCALE + X0, v = (y - r.top) / SCALE + Y0; let d = 1e9; for(let i = 0; i < 2; i++){ const [ax, ay] = L[i], dx = L[i + 1][0] - ax, dy = L[i + 1][1] - ay, t = clamp(((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy), 0, 1); d = Math.min(d, Math.hypot(u - ax - dx * t, v - ay - dy * t)); } return d * SCALE < (touch ? 30 : 12); }
let down_ = null; addEventListener('pointerdown', e => { if(T?.stick && e.pointerType !== 'mouse'){ T.stick.touch = true; T.stick.mouse = null; } down_ = !e.button && e.target.closest('button') === null && onStick(e.clientX, e.clientY, e.pointerType !== 'mouse') ? {id:e.pointerId, x:e.clientX, y:e.clientY, t:performance.now()} : null; });
addEventListener('pointerup', e => { const q = down_; down_ = null; if(q && q.id === e.pointerId && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 12 && performance.now() - q.t < 700 && onStick(e.clientX, e.clientY, e.pointerType !== 'mouse')) T.stick.go(); }); addEventListener('pointercancel', () => { down_ = null; });
addEventListener('pointermove', e => { if(T?.stick && e.pointerType === 'mouse'){ T.stick.mouse = [e.clientX, e.clientY]; T.stick.touch = false; if(!Pub.room) point_(); } }); document.documentElement.addEventListener('pointerleave', () => { if(T?.stick) T.stick.mouse = null; });
let beat = 0; function point_(){ const m = T?.stick?.mouse, over = !!m && onStick(...m); stage.classList.toggle('hand', over); return over; }
function sign(dt){
  { if(on && !play && HK && !line && T?.stick) stickLine(); const L = on && !play && !Pub.room && T?.stick?.ready() && line?.[k]; LEAN = L ? [L[0][0] - 8, L[2][0] + 8, 1] : null; }
  const over = point_(), show = over || !!T?.stick?.touch && !!stickHere(); beat = show ? beat + dt : 0; pointed_ = show ? 'stick' : null; BEAT = over || !show ? 1 : .62 - .38 * Math.cos(beat * 2.6);
}
function start(){ on = true; still_ = 0; first = true; standStill(); from = null; place(0); follow(true); draw(); running = false; wake(); }
function stop(){ stage.classList.remove('hand'); down_ = null; on = false; away = 0; offer = false; up.hidden = true; running = false; }
function place(dt){
  const o = at, q = st, g = q.gear, w = from ? turnTo(from.yaw, o.yaw) / Math.max(dt, .01) : 0, iced = kindAt(o.x, o.z) === ICE; park(); if(from && dt) mine.w = mix(mine.w || 0, clamp(w, -3, 3), .4); else mine.w = 0;
  if(from && Math.hypot(o.x - from.x, o.z - from.z) > 2) standStill(); Object.assign(me, {x:o.x, z:o.z, y:height(o.x, o.z), yaw:o.yaw, want:o.yaw + clamp(mine.w * .25, -.6, .6), vx:o.vx, vz:o.vz, sp:Math.hypot(o.vx, o.vz), spin:0, down:q.down || 0, skates:g === 'skate', shoes:g === 'shoe'}); if(!from) standStill();
  RIDE = g === 'sled' ? window.__sled : null; if(RIDE){ RIDE.on = true; RIDE.follow({...o, w:mine.w, steer:q.steer || 0, first:!from}, from ? dt : 0); }
  Pub.skating = g === 'skate' && iced && !!SKATING && !(q.down > 0); if(Pub.skating){ const b = SKATING.k, ds = ((q.stroke ?? 0) - stroke + 2) % 2, c = b.stroke % 1, e = r => 1 - Math.exp(-Math.max(dt, .001) * r); stroke = q.stroke ?? 0; const go = ds > .001 && ds < 1.5; b.stroke = stroke; b.push += ((go ? (stroke >= 1 ? -1 : 1) * Math.max(0, Math.sin(Math.min(1, stroke % 1 / .82) * Math.PI)) : 0) - b.push) * e(16);
    b.stop += ((q.stop > .3 ? 1 : 0) - b.stop) * e(11); b.lean += (clamp(-Math.atan(mine.w * o.v / 9.8) * .95, -.5, .5) - b.lean) * e(7); b.glide += (clamp(o.v / 1.6, 0, 1) - b.glide) * e(6); Object.assign(b, {x:o.x, z:o.z, yaw:o.yaw, v:o.v, down:0}); me.sink = 0; }
  else if(!RIDE){ me.sink += (sinkAt(o.x, o.z) * (me.shoes ? .35 : 1) - me.sink) * (from ? Math.min(1, dt * 6) : 1); const n = Math.max(1, Math.round(dt * 60)); if(dt && !(q.down > 0)) for(let i = 0; i < n; i++) boots(dt / n, iced && !me.shoes); }
  from = {x:o.x, z:o.z, yaw:o.yaw}; pose(dt);
}
function tick(dt){
  if(play) return hookTick(dt); if(!on || !at) return void (running = false); place(dt); follow(); sign(dt); dimming(dt); draw(); still_ = at.v < .15 ? still_ + dt : 0;
  const U = P.up; offer = !Pub.room && !!U && !!mine.item && st.gear !== 'sled' && still_ > .6 && Math.abs(at.s) < U.s && Math.abs(at.d) < U.d; if(offer){ getRooms(U.room).catch(() => {}); const [u, v] = camAt(me.x, me.y + 2.05, me.z), n = Math.max(52, 30 * SCALE); Object.assign(up.style, {left:parseFloat(canvas.style.left) + clamp(u - X0, 24, PW - 24) * SCALE + 'px', top:Math.max(n + 4, parseFloat(canvas.style.top) + (v - Y0) * SCALE) + 'px', width:n + 'px', height:n + 'px'}); } up.hidden = !offer;
}
const gone_ = () => { taken = true; for(const n of [P.a, P.b]) if(has_[n]) clear_(n); }; let gone = 0; async function look(){ if(!offer || turning || asking || mode === 'room') return; mine.asked = mine.told = false; offer = false; up.hidden = true; asking = true; Pub.room = true; document.body.classList.add('up'); clearTimeout(gone); await goIn({go:P.up.room, stand:[me.x, me.z], face:0}, 'up'); asking = false; }
async function take(q){ if(!mine.item || mine.told) return; if(q.first && !mine.asked){ mine.asked = true; passing(q.first); return; } mine.told = true; passing(q.far); clearTimeout(gone); gone = setTimeout(leave, 2600); }
function leave(){ clearTimeout(gone); if(mode === 'room' && !turning && !asking) turnTo_('out'); }
function back(words){ mode = 'walk'; document.body.classList.remove('up'); say(''); from = null; still_ = 0; place(0); fit(); fade(1, .2); Pub.room = false; if(words) console.warn(words); running = false; wake(); }
function key(code){ if(mode !== 'room') return; if(['Enter', 'KeyE', 'Space'].includes(code)){ const q = Object.keys(ROOMS.rooms[room].spots)[0]; q ? act(q) : leave(); } else leave(); }
for(const t of ['keydown', 'keyup']) addEventListener(t, e => { e.preventDefault(); parent.dispatchEvent(new KeyboardEvent(t, {code:e.code, key:e.key, repeat:e.repeat, cancelable:true})); });
addEventListener('pointerup', () => parent.focus()); addEventListener('mousedown', e => e.preventDefault()); canvas.addEventListener('webglcontextlost', () => { ready = false; Pub.lost = true; });
const rest = () => new Promise(ok => setTimeout(ok, 24));
const HK = P.hook; let hk = null, play = null, done = null, veil = null, quiet = 0;
const hkCan = () => !!HK && !!SC.cams[HK.frame] && hk !== 'failed';
async function closeLight(c){
  const at = c.fine; if(!at || c.near) return;
  const [film, raw] = await Promise.all([image(pic(`${c.k}-film.png`)), fetch(pic(`${c.k}-light.gz`)).then(r => { if(!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(unpack)]);
  const unit = new DataView(raw.buffer, raw.byteOffset).getFloat32(0, true), v = new Uint16Array(raw.slice(4).buffer), o = new Float32Array(v.length); for(let i = 0; i < v.length; i++) o[i] = v[i] / unit;
  c.filmPic = film; c.film = picture(film, gl.LINEAR); c.near = {...at, v:o};
}
function loadHook(){ if(hk || !hkCan()) return; hk = 'loading'; (async () => { await script('hook.js'); await rest(); const things_ = await Promise.all(['stick.glb', 'hang_skates.glb'].map(f => loadProp(eng(f)))); await rest(); await loadCam(HK.frame, true); await closeLight(CAMS[HK.frame]); while(!ready && !Pub.lost) await rest(); await rest(); window.Hook.prepare(HK, ...things_);
  if(!on && !Pub.room){ const c = cam; cam = CAMS[HK.frame]; try { pose(0); fit(); gl.flush(); } finally { cam = c; } }
  hk = 'ready'; Pub.hookReady = true; })().catch(e => { console.warn(e); hk = 'failed'; setTimeout(() => { if(hk === 'failed') hk = null; }, 30000); }); }
function dissolve(secs){
  veil?.remove(); draw(); const v = veil = document.createElement('canvas'); v.width = canvas.width; v.height = canvas.height; v.getContext('2d').drawImage(canvas, 0, 0); for(const k of ['left', 'top', 'width', 'height']) v.style[k] = canvas.style[k];
  v.style.cssText += `;position:absolute;pointer-events:none;image-rendering:pixelated;transition:opacity ${secs}s linear;opacity:1`; canvas.after(v); v.getBoundingClientRect(); v.style.opacity = 0; setTimeout(() => { v.remove(); if(veil === v) veil = null; }, secs * 1000 + 120); }
function view_(n){ k = n; cam = CAMS[n]; fit(); follow(true); }
function hook(q){
  if(play) return 'yes'; if(!hkCan() || Pub.lost || mine.item === false || q.down > 0 || !['walk', 'shoe'].includes(q.gear) || !gears.includes(q.gear)) return 'no';
  fetchGear(q.gear); loadHook(); if(!(ready && got[q.gear]?.done && hk === 'ready' && mine.item && CAMS[HK.frame].ready && !Pub.room)) return 'wait';
  st = q; const o = here_(q), far = Math.hypot(o.x - HK.take[0], o.z - HK.take[1]);
  const near = far < .4 && !(HK.block || []).some(([x, z, r]) => { for(let i = 0; i <= 10; i++) if(Math.hypot(mix(o.x, HK.take[0], i / 10) - x, mix(o.z, HK.take[1], i / 10) - z) < r) return true; return false; });
  const seen = on; if(!on){ at = o; from = null; view_(HK.frame); }
  if(seen) dissolve(.35);
  at = o; from = null; place(0); if(!near) Object.assign(me, {x:HK.take[0], z:HK.take[1], y:height(...HK.take), yaw:Math.atan2(HK.stick[0] - HK.take[0], HK.stick[1] - HK.take[1])}), me.want = me.yaw, me.sink = sinkAt(...HK.take);
  Object.assign(me, {vx:0, vz:0, sp:0, spin:0, look:0, down:0, duck:0, reach:0}); standStill(); Pub.skating = false; RIDE = null; on = true; offer = false; up.hidden = true; gone = 0; say('');
  window.Hook.start({take:async () => { const ok = await Pub.onTake?.(HK.item || 'skates'); return ok; }, say:() => passing(HK.say), full:() => passing(HK.full)});
  ACT = window.Hook; clearTimeout(quiet); document.body.classList.add('acting'); stage.classList.remove('hand'); pointed_ = null; BEAT = 1; if(HOLD) HOLD.clip = true; play = {t:0, ok:false}; Pub.playing = true; view_(HK.frame); park(); if(HOLD) HOLD.aim = ACT.aim(); pose(0); ACT.settle(); follow(true); draw(); running = false; wake(); return 'yes';
}
function hookTick(dt, by){
  if(Pub.manual && !by) return; play.t += dt; let over = false;
  try { over = ACT.tick(dt); if(HOLD) HOLD.aim = ACT.aim(); pose(dt); ACT.settle(); follow(); dimming(dt); draw(); } catch(e){ console.warn(e); over = true; }
  if(over || play.t > 20) hookEnd();
}
function hookEnd(){
  if(!play) return; quiet = setTimeout(() => { if(!play){ document.body.classList.remove('acting'); say(''); } }, 2600); try { dissolve(.45); } catch(e){ console.warn(e); } ACT?.stop(); ACT = null; if(HOLD){ HOLD.clip = false; HOLD.aim = null; }
  const [x, z] = HK.end, yaw = HK.endYaw ?? Math.atan2(HK.spike[0] - x, HK.spike[2] - z), a = Math.sin(P.yaw), b = Math.cos(P.yaw), dx = x - P.at[0], dz = z - P.at[1];
  done = {x:T.at[0] + dx * T.c - dz * T.s, z:T.at[1] + dx * T.s + dz * T.c, yaw:yaw - T.f}; const q = {...st, ...done, vx:0, vz:0, down:0}; at = here_(q); from = null; st = q; play = null; Pub.playing = false; since_ = 0; first = true; view_(P.a); place(0); follow(true); draw(); still_ = 0; running = false; wake();
}
function fetchGear(g){ if(got[g] || !gears.includes(g)) return got[g]; const o = got[g] = {done:false, at:0}; (async () => { if(g === 'skate'){ await laceUp(); await compiled(); } if(g === 'shoe') SHOES ??= await loadProp(own('snowshoes.glb')); if(g === 'sled'){ if(!window.__sled) await script('sled_module.js'); await window.__sled.load(); await compiled(); } while(!ready && !Pub.lost) await rest(); if(at && !on){ for(let i = 0; i < 3; i++){ from = null; place(.033); draw(); from && place(.033); gl.flush(); await rest(); if(on) break; } from = null; } o.done = true; })().catch(e => { console.warn(e); setTimeout(() => delete got[g], 5000); }); return o; }
(async () => { const t = {}, T0 = performance.now(), near = cam.k, order = [near, near === P.a ? P.b : P.a];
  for(const n of order){ await rest(); await loadCam(n, true); await rest(); if(taken) await clear_(n); if(!on && !Pub.room){ const c = cam, m = performance.now(); cam = CAMS[n]; pose(0); fit(); gl.flush(); t[n] = +(performance.now() - m).toFixed(1); if(ready) cam = c; } has_[n] = true; if(!ready){ FPS = 30; ready = true; Pub.warm = {...t, frames:Math.round(performance.now() - T0), first:Math.round(performance.now())}; } }
  Object.assign(Pub.warm, t, {all:Math.round(performance.now())}); Pub.both = true; })().catch(e => { console.warn(e); if(!ready) Pub.lost = true; });
const Pub = PASS = {tick, back, take, hook, manual:false, step(dt){ if(play) hookTick(dt, true); }, skip(){ if(play) window.Hook.skip(); }, playing:false, hookReady:false, get done(){ const d = done; done = null; return d; }, get hookState(){ return hk; }, get act(){ return play ? window.Hook.state : null; }, skating:false, room:false, lost:false, onTake:null, warm:null, set, want, start, stop, look, key, get on(){ return on || Pub.room; }, get ready(){ return ready && !!got[st?.gear]?.done; }, get loaded(){ return ready; }, get offer(){ return offer; }, get view(){ return k; }, get where(){ return at; }, gearReady(n){ return !!got[n]?.done; }, get parked(){ return PARKED && {x:PARKED.x, z:PARKED.z, yaw:PARKED.yaw, hidden:!!PARKED.hidden}; }, get stickAt(){ const L = stickHere(), r = canvas.getBoundingClientRect(); return L && {x:r.left + ((L[0][0] + L[1][0]) / 2 - X0) * SCALE, y:r.top + ((L[0][1] + L[1][1]) / 2 - Y0) * SCALE}; }, has(n, yes){ if(n !== P.up?.item) return; mine.item = !yes; if(yes) gone_(); }}; return Pub;
})();
