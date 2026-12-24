'use strict';
const Passer = window.Passer = (() => {
const P = SC.pass, HOLD_ = 1, IN = 4.2, OUT = 2.75, LEAST_ = 1.3, dark = DARK.includes(LOOK), gears = P.gears.filter(g => g !== 'sled' || !dark), got = {}; let st = null, at = null, on = false, k = P.a, since_ = 9, away = 9, spot = null, from = null, stroke = 0, still_ = 0, offer = false, mine = {}, taken = false, asking = false, first = false, ready = false, S = null; const has_ = {};
document.body.classList.add('drawn'); say(''); const up = document.createElement('button'); up.id = 'lookup'; up.type = 'button'; up.hidden = true; up.setAttribute('aria-label', 'Look up'); up.append(new Image()); up.firstChild.alt = ''; up.firstChild.src = ARROWS['go-up']; up.onclick = () => look(); stage.append(up);
let T = null; function set(o){ const f = (P.down ?? P.yaw) - o.yaw; T = {at:o.at, f, s:Math.sin(f), c:Math.cos(f)}; }
function here_(q){ const dx = q.x - T.at[0], dz = q.z - T.at[1], x = dx * T.c + dz * T.s, z = dz * T.c - dx * T.s, a = Math.sin(P.yaw), b = Math.cos(P.yaw), vx = q.vx * T.c + q.vz * T.s, vz = q.vz * T.c - q.vx * T.s; return {x:P.at[0] + x, z:P.at[1] + z, yaw:q.yaw + T.f, vx, vz, s:x * a + z * b, d:-x * b + z * a, vs:vx * a + vz * b, v:Math.hypot(vx, vz)}; }
const reach = n => Math.hypot(CAMS[n].E[0] - P.at[0], CAMS[n].E[2] - P.at[1]), inView = (n, o, near) => { const [u, v, w] = camAt(o.x, height(o.x, o.z), o.z, CAMS[n]); return w > near && u > 8 && u < W - 8 && Math.abs(o.d) < (P.wide || 9); };
function want(q, dt){
  st = q; const o = here_(q), was = on; at = o; since_ += dt; away += dt; fetchGear(q.gear); if(ready && mine.item && !hk && hkCan() && ['walk', 'shoe'].includes(q.gear) && Math.hypot(o.x - HK.stand[0], o.z - HK.stand[1]) < (HK.load || 16)) loadHook();
  if(!ready || !gears.includes(q.gear) || !got[q.gear]?.done || q.busy || !q.low || q.down > 0 && !on) return false;
  let to = on ? k : o.s < 0 ? P.a : P.b; if(!on && !has_[to]) return false; const other = to === P.a ? P.b : P.a, over = to === P.a ? o.s : -o.s;
  if(on){ if(inView(k, o, OUT)){ const out = (to === P.a ? 1 : -1) * o.vs, room_ = reach(other) - OUT - over; if(room_ < .1) return false; if(has_[other] && over > .6 && since_ > HOLD_ && inView(other, o, IN) && (out < .5 || room_ / out > .7)) to = other; } else if(has_[other] && inView(other, o, OUT) && over > -.3) to = other; else return false; }
  else { const inward = (o.s < 0 ? 1 : -1) * o.vs, lies = Math.abs(o.s); if(away < HOLD_ || !inView(to, o, IN) || !(inward > .25 || lies < 3.5)) return false; const [, , w] = camAt(o.x, height(o.x, o.z), o.z, CAMS[to]), far = reach(other); if((lies + far - OUT) / Math.max(o.v, .1) < LEAST_ || w > 30) return false; }
  if(to !== k || !was){ since_ = 0; k = to; first = !was; cam = CAMS[k]; if(!first) follow(true); }
  return true;
}
function start(){ on = true; still_ = 0; first = true; standStill(); from = null; place(0); follow(true); draw(); running = false; wake(); }
function stop(){ on = false; away = 0; offer = false; up.hidden = true; running = false; }
function place(dt){
  const o = at, q = st, g = q.gear, w = from ? turnTo(from.yaw, o.yaw) / Math.max(dt, .01) : 0, iced = kindAt(o.x, o.z) === ICE; if(from && dt) mine.w = mix(mine.w || 0, clamp(w, -3, 3), .4); else mine.w = 0;
  if(from && Math.hypot(o.x - from.x, o.z - from.z) > 2) standStill(); Object.assign(me, {x:o.x, z:o.z, y:height(o.x, o.z), yaw:o.yaw, want:o.yaw + clamp(mine.w * .25, -.6, .6), vx:o.vx, vz:o.vz, sp:Math.hypot(o.vx, o.vz), spin:0, down:q.down || 0, skates:g === 'skate', shoes:g === 'shoe'}); if(!from) standStill();
  RIDE = g === 'sled' ? window.__sled : null; if(RIDE){ RIDE.on = true; RIDE.follow({...o, w:mine.w, steer:q.steer || 0, first:!from}, from ? dt : 0); }
  Pub.skating = g === 'skate' && iced && !!SKATING && !(q.down > 0); if(Pub.skating){ const b = SKATING.k, ds = ((q.stroke ?? 0) - stroke + 2) % 2, c = b.stroke % 1, e = r => 1 - Math.exp(-Math.max(dt, .001) * r); stroke = q.stroke ?? 0; const go = ds > .001 && ds < 1.5; b.stroke = stroke; b.push += ((go ? (stroke >= 1 ? -1 : 1) * Math.max(0, Math.sin(Math.min(1, stroke % 1 / .82) * Math.PI)) : 0) - b.push) * e(16);
    b.stop += ((q.stop > .3 ? 1 : 0) - b.stop) * e(11); b.lean += (clamp(-Math.atan(mine.w * o.v / 9.8) * .95, -.5, .5) - b.lean) * e(7); b.glide += (clamp(o.v / 1.6, 0, 1) - b.glide) * e(6); Object.assign(b, {x:o.x, z:o.z, yaw:o.yaw, v:o.v, down:0}); me.sink = 0; }
  else if(!RIDE){ me.sink += (sinkAt(o.x, o.z) * (me.shoes ? .35 : 1) - me.sink) * (from ? Math.min(1, dt * 6) : 1); const n = Math.max(1, Math.round(dt * 60)); if(dt && !(q.down > 0)) for(let i = 0; i < n; i++) boots(dt / n, iced && !me.shoes); }
  from = {x:o.x, z:o.z, yaw:o.yaw}; pose(dt);
}
function tick(dt){
  if(play) return hookTick(dt); if(!on || !at) return void (running = false); place(dt); follow(); dimming(dt); draw(); still_ = at.v < .15 ? still_ + dt : 0;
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
  ACT = window.Hook; clearTimeout(quiet); document.body.classList.add('acting'); if(HOLD) HOLD.clip = true; play = {t:0, ok:false}; Pub.playing = true; view_(HK.frame); if(HOLD) HOLD.aim = ACT.aim(); pose(0); ACT.settle(); follow(true); draw(); running = false; wake(); return 'yes';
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
const Pub = PASS = {tick, back, take, hook, manual:false, step(dt){ if(play) hookTick(dt, true); }, skip(){ if(play) window.Hook.skip(); }, playing:false, hookReady:false, get done(){ const d = done; done = null; return d; }, get hookState(){ return hk; }, get act(){ return play ? window.Hook.state : null; }, skating:false, room:false, lost:false, onTake:null, warm:null, set, want, start, stop, look, key, get on(){ return on || Pub.room; }, get ready(){ return ready && !!got[st?.gear]?.done; }, get loaded(){ return ready; }, get offer(){ return offer; }, get view(){ return k; }, get where(){ return at; }, has(n, yes){ if(n !== P.up?.item) return; mine.item = !yes; if(yes) gone_(); }}; return Pub;
})();
