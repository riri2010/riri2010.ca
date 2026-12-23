// Skating in a walking scene: between skate.js (how blades behave, nothing else) and hybrid.js (the scene, him, the picture). Asked for only by a scene with `ice`, once he has skates on.
// Four parts: when he skates and when he walks, his hands, his body, and the lines his blades leave.
'use strict';
const Skating = (() => {
const ICE_Y = SC.ice.y, LINES = SC.ice.lines !== false, k = Skate.make({}); let trip = null, on = false, clock = 0, waded = 0, brake = 0, tapAt = -9;
// ---- the ice: what he stands on, how deep the snow lies, how far the edge is and which way
const deepAt = (x, z) => { const c = cell(x, z); return c < 0 ? 0 : Math.max(0, GR.cm[c] / GR.u + GR.y0 - ICE_Y); };
const world = {room:SC.ice.room, kind:kindAt, deep:deepAt, edge:(x, z) => { const e = (a, b) => { if(Object.values(SC.exits || {}).some(q => inside(q.zone, a, b))) return 2; const c = cell(a, b); return c < 0 ? 0 : GR.edge[c] / 25; }, s = .5, d0 = e(x, z);      // (a way out isn't an edge)
 
  if(outward(x, z, k.vx, k.vz)) return [d0, 0, 0];      // nor where the way out is
  if(d0 < 1.6 && k.v > .3){ const a = k.vx / k.v, b = k.vz / k.v; if(Math.max(e(x + b * 1.5, z - a * 1.5), e(x - b * 1.5, z + a * 1.5)) < (SC.ice.room < 6 ? 1.7 : .7)) for(const o of [0, .2, -.2, .4, -.4, .6, -.6, .8, -.8]){      // in a narrow way (a creek, a swept path) he doesn't turn from its sides but follows it, if it goes on ahead
    const h = Math.atan2(a, b) + o, p = Math.sin(h), q = Math.cos(h); let free = e(x + p * 3, z + q * 3) > d0 * .7; for(let t = .5; free && t < 3; t += .5) free = e(x + p * t, z + q * t) > .35; if(free){ k.yaw += o / 20; return [d0, 0, 0]; } } }
  const dx = e(x - s, z) - e(x + s, z), dz = e(x, z - s) - e(x, z + s), l = Math.hypot(dx, dz) || 1; return [e(x, z), dx / l, dz / l]; }};
const norm2 = (x, z) => { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; };
function outward(x, z, vx, vz){ const v = Math.hypot(vx, vz); return v > .2 && Object.values(SC.exits || {}).some(q => inside(q.zone, x, z) && (vx * Math.sin(q.out) + vz * Math.cos(q.out)) / v > .6); }
const icy = (x, z) => { const t = kindAt(x, z); return t === 2 || t === 3; }, solid = () => { const c = cell(me.x, me.z); return c < 0 || GR.edge[c] === 0; };

// ---- when: he skates from the moment he's on ice with skates on, and wades through drifts and over the rim of a rink with them. A couple of metres up a bank, or on his way to a hotspot, he walks (not while a key is down: they'd suddenly mean something else)
function step(dt){
  clock += dt; if(!on){ if(!icy(me.x, me.z) || me.down > 0 || me.errand) return false; begin(); }
  const off = me.errand && k.v < 1.7 || waded > (SC.ice.bank ?? 2.5) && k.v < 1.3 && !keys.size; if(off && k.down <= 0){ end(); return false; }
  const inp = me.errand ? {stop:1} : hands(); Skate.step(k, dt, inp, world); if(!me.errand && SC.exits) ways(dt, k.v < .3 && inp.stop > .5 ? norm2(-cam.F[0], -cam.F[2]) : inp.push > .3 || inp.dir ? [Math.sin(k.yaw), Math.cos(k.yaw)] : null);      // skating on out, or, standing, a step back out of the picture
  backed = !me.errand && !trip && k.v < .3 && inp.stop > .5 && keys.size ? backed + dt : 0; if(backed > .45){ backed = 0; const w = outs().find(w => w.back && !w.hidden); if(w?.spot){ if(Math.hypot(w.at[0] - me.x, w.at[1] - me.z) < 4.5) goOut(SC.spots[w.spot].leave); } else if(w){ toward(w.go, w.to); trip.held = true; } }      // standing, with the key toward you still held: back the way he came
  const deep = kindAt(k.x, k.z) === 1 ? Math.min(1, deepAt(k.x, k.z)) : 0;
  waded = kindAt(k.x, k.z) === 1 && solid() ? waded + k.v * dt : 0; Object.assign(me, {x:k.x, z:k.z, yaw:k.yaw, want:k.yaw, vx:k.vx, vz:k.vz, down:Math.max(0, k.down), y:ICE_Y + deep, sink:deep * .2, sp:0, spin:0}); if(k.down > 0) standStill(); if(LINES) blades(); snow(dt); return true;
}
function begin(){ const v = Math.hypot(me.vx, me.vz); Object.assign(k, Skate.make({x:me.x, z:me.z, yaw:me.yaw, vx:me.vx, vz:me.vz, v})); on = true; waded = 0; me.path = null; me.spin = 0; FPS = 30; }
function end(){ on = false; FPS = 20; me.vx *= .7; me.vz *= .7; me.y = height(me.x, me.z); me.want = me.yaw; standStill(); flush(0); flush(1); if(held && !held.spot) held.moved = true; if(me.errand && me.goal){ const e = me.errand; walkTo(me.goal, true); me.errand = e; } }

// ---- hands: a held finger is where to go, and he keeps coming round it; lifting it lets him glide. Tapping twice stops him. Keys lean him left and right, push and stop, as in the ride
let backed = 0; function toward(go, to){ const p = route(me.x, me.z, ...go); trip = {path:p.length ? p : [go], to, t:0}; }
function onIce(px, py){ const u = px / W * 2 - 1 + cam.s[0], v = 1 - py / H * 2 + cam.s[1], d = cam.F.map((f, i) => f + cam.R[i] * u * cam.t[0] + cam.U[i] * v * cam.t[1]), t = d[1] < -.004 ? (ICE_Y - cam.E[1]) / d[1] : 300; return [cam.E[0] + d[0] * Math.min(t, 300), cam.E[2] + d[2] * Math.min(t, 300)]; }
const good = (x, z) => { const c = cell(x, z); return c >= 0 && GR.sheet[c] && GR.edge[c] > SC.ice.shy; };
function aims(){ if(cam.aims) return cam.aims; const o = []; for(let y = 6; y < H; y += 8) for(let x = 4; x < W; x += 8){ const [a, b] = onIce(x, y); if(good(a, b)) o.push([x, y, a, b]); } return cam.aims = o; }
function aimAt(px, py){ const [x, z] = onIce(px, py); if(good(x, z)) return [x, z]; let best = null, d = 1e9; for(const o of aims()){ const q = (o[0] - px) ** 2 + (o[1] - py) ** 2 * 1.6; if(q < d){ d = q; best = o; } } return best ? [best[2], best[3]] : [x, z]; }      // a finger on the sky or the bank means the nearest ice to it that can be seen
function hands(){
  let x = 0, y = 0; for(const c of keys){ x += KEY[c][0]; y += KEY[c][1]; } if(navigator.getGamepads) for(const g of navigator.getGamepads()){ if(!g) continue; const a = g.axes[0] || 0, b = g.axes[1] || 0, B = i => g.buttons[i]?.pressed ? 1 : 0; if(Math.abs(a) > .2) x += a; if(Math.abs(b) > .2) y -= b; x += B(15) - B(14); y += B(12) - B(13); }
  const inp = {push:clamp(y, 0, 1), steer:clamp(x, -1, 1), stop:clamp(-y, 0, 1), dir:null}, f = held && !held.spot && held.q ? held : null;
  if(f){ if(f.latched && world.room < 6 && clock - f.since > 1.2) f.latched = null;      // on a pond there's no room to go on that way for long
    if(f.latched){ inp.dir = f.latched; inp.cap = 9; } else { const [ax, az] = aimAt(f.q[0] + X0, f.q[1] + Y0), dx = ax - me.x, dz = az - me.z, d = Math.hypot(dx, dz) || 1; if(d > .7) f.dir = [dx / d, dz / d]; const eu = f.q[0] + X0, ev = f.q[1] + Y0; if(d < 3 && f.dir && (ev > H - 16 || eu < 12 || eu > W - 12)){ f.latched = f.dir; f.from = f.q; f.since = clock; } inp.dir = f.dir || null; inp.back = d > 7; inp.cap = clamp(1.7 + Math.hypot(dx, dz) * .6, 2.7, 9); } me.goal = trip = null; }
  else if(trip && !x && (!y || trip.held && y < 0)){ inp.stop = 0; trip.t += 1 / 60; while(trip.path.length > 1 && Math.hypot(trip.path[0][0] - me.x, trip.path[0][1] - me.z) < 2.4) trip.path.shift(); const [a, b] = trip.path[0] || [me.x, me.z], dx = a - me.x, dz = b - me.z, d = Math.hypot(dx, dz) || 1; if(cam.k === trip.to ? (trip.in_ = (trip.in_ || 0) + 1 / 60) > .9 : trip.path.length < 2 && d < 1.5 || trip.t > 25) trip = null; else { inp.dir = [dx / d, dz / d]; inp.back = d > 7; inp.cap = clamp(2.2 + d * .5, 2.7, 6.5); } }      // sent through a way out: on into the next frame, and then he glides
  else if(me.goal && !x && !y){ const dx = me.goal[0] - me.x, dz = me.goal[1] - me.z, d = Math.hypot(dx, dz); if(d < 1.4) me.goal = null; else { inp.dir = [dx / d, dz / d]; inp.cap = clamp(.8 + d * .6, 1.4, 9); } }      // he was walking to a place on the ice: the last of the way he glides
  if(brake > 0){ inp.stop = 1; inp.dir = null; brake = k.v > .3 ? brake - 1 / 60 : 0; } return inp;
}
const tap = () => { if(clock - tapAt < .32) brake = 1.2; tapAt = clock; };
function cut(){ if(held?.dir && !held.latched){ held.latched = held.dir; held.from = held.q; held.since = clock; } }      // a new frame: the way he was sent goes on counting, until the finger moves
const idle = () => !trip && k.v < .02 && !held && !brake && !keys.size && !dust.length && k.down <= 0 && Math.abs(k.lean) < .01 && k.glide < .02;

// ---- body: the ride's skating stroke, glide and hockey stop, tipped into the turn about the ice, on the lower blade
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const qrot = (q, v) => { const u = [q[0], q[1], q[2]], t = mul(cross(u, v), 2); return add(add(v, mul(t, q[3])), cross(u, t)); }, qfromto = (a, b) => { a = norm(a); b = norm(b); const c = cross(a, b), d = dot(a, b); if(d < -.999999) return [1, 0, 0, 0]; const q = [...c, 1 + d], l = Math.hypot(...q); return q.map(v => v / l); };
function bone(rg, q, root, b){ const path = []; for(let i = b; i >= 0; i = rg.parent[i]) path.push(i); const h = rg.head; let R = [0, 0, 0, 1], P = [root[0], root[1], root[2]], prev = -1; for(let n = path.length - 1; n >= 0; n--){ const i = path[n]; if(prev >= 0) P = add(P, qrot(R, [h[i * 3] - h[prev * 3], h[i * 3 + 1] - h[prev * 3 + 1], h[i * 3 + 2] - h[prev * 3 + 2]])); R = qmul(R, [q[i * 4], q[i * 4 + 1], q[i * 4 + 2], q[i * 4 + 3]]); prev = i; } return [R, P]; }
function limb(rg, A, foot, at, [i1, i2, i3]){      // the leg put back so its foot is where the blend of the two poses wants it
  const h = rg.head, q = A.q, hv = (a, b) => [h[b * 3] - h[a * 3], h[b * 3 + 1] - h[a * 3 + 1], h[b * 3 + 2] - h[a * 3 + 2]], [Wp] = bone(rg, q, A.p, rg.parent[i1]), [W1, h1] = bone(rg, q, A.p, i1), u = qrot(W1, hv(i1, i2)), l1 = Math.hypot(...hv(i1, i2)), l2 = Math.hypot(...hv(i2, i3)), d = sub(at, h1), dl = Math.hypot(...d), t = mul(d, 1 / dl), a = Math.min(dl, (l1 + l2) * .999);
  let pp = sub(u, mul(t, dot(u, t))); if(Math.hypot(...pp) < 1e-6) return; pp = norm(pp); const ca = clamp((l1 * l1 + a * a - l2 * l2) / (2 * l1 * a), -1, 1), sa = Math.sqrt(1 - ca * ca), knee = add(h1, add(mul(t, l1 * ca), mul(pp, l1 * sa))), end = add(h1, mul(t, a));
  const N1 = qmul(qfromto(u, sub(knee, h1)), W1), W2 = qmul(N1, [q[i2 * 4], q[i2 * 4 + 1], q[i2 * 4 + 2], q[i2 * 4 + 3]]), N2 = qmul(qfromto(qrot(W2, hv(i2, i3)), sub(end, knee)), W2), cj = w => [-w[0], -w[1], -w[2], w[3]]; q.set(qmul(cj(Wp), N1), i1 * 4); q.set(qmul(cj(N1), N2), i2 * 4); q.set(qmul(cj(N2), foot), i3 * 4);
}
let A = null, B = null, legsOf, arm, pushing = 0, shown_ = 0, hard = 0, lastPush = 9; const four = new Float32Array(4);
function pose_(dt){
  const m = BODY, rg = m.rig, nb = rg.bones.length, c = m.clips; if(!A){ A = rigPose(nb); B = rigPose(nb); legsOf = ['L', 'R'].map(n => ['thigh', 'shin', 'foot'].map(b => rg.bones.indexOf(b + n))); arm = rg.bones.map(b => /^(uarm|farm|hand)/.test(b)); }
  lastPush = Math.abs(k.push) > .08 ? 0 : lastPush + dt; const go = lastPush < .28 && k.stop < .3 ? 1 : 0; shown_ += (go - shown_) * (1 - Math.exp(-dt * 10)); hard += (go * (1 - .7 * smooth(1.5, Skate.P.top, k.v)) - hard) * (1 - Math.exp(-dt * 3));      // full strokes from slow, narrower ones at speed
  const w = shown_ * (.45 + .55 * hard) * (1 - k.stop), wa = w * (.35 + .65 * hard); clipAt(c.skateloop, (k.stroke % 2) / 2, B); clipAt(c.skatestop, k.stop, A);
  const feet = legsOf.map(ch => { const [Rb, Pb] = bone(rg, B.q, B.p, ch[2]), [Ra, Pa] = bone(rg, A.q, A.p, ch[2]); qslerp(Ra, 0, Rb, 0, w, four, 0); return [Array.from(four), Pa.map((v, i) => mix(v, Pb[i], w))]; });
  for(let b = 0; b < nb; b++) qslerp(A.q, b * 4, B.q, b * 4, arm[b] ? wa : w, A.q, b * 4); for(let i = 0; i < 3; i++) A.p[i] = mix(A.p[i], B.p[i], w); if(w > .001) legsOf.forEach((ch, i) => limb(rg, A, ...feet[i], ch));
  const rest = (1 - w) * (1 - k.glide) * (1 - k.stop); if(rest > .005){ clipAt(c.rest, 0, B); poseMix(A, B, rest, A); }
  skin(m, A); let lo = 9; for(const [s, pts] of rg.blade){ const S = m.S; for(let i = 0; i < pts.length; i += 3) lo = Math.min(lo, S[s + 4] * pts[i] + S[s + 5] * pts[i + 1] + S[s + 6] * pts[i + 2] + S[s + 7]); }
  const sn = Math.sin(k.yaw), cs = Math.cos(k.yaw), cl = Math.cos(k.lean), sl = Math.sin(k.lean), T = TALL, up = -lo * T, y = me.y - me.sink; M.set([cs * cl * T, sl * T, -sn * cl * T, 0, -cs * sl * T, cl * T, sn * sl * T, 0, sn * T, 0, cs * T, 0, me.x - cs * sl * up, y + cl * up, me.z + sn * sl * up, 1]);
  ['footL', 'footR'].forEach((b, i) => { const j = rg.bones.indexOf(b) * 3, x = m.H[j], h = m.H[j + 1] - .172 - .08, z = m.H[j + 2] + .04; FEET[i] = [0, 1, 2].map(a => M[a] * x + M[4 + a] * h + M[8 + a] * z + M[12 + a]); }); me.dnPrev = 0; me.look = 0;
}

// ---- lines: kept as places on the ice, and drawn into a copy of the frame's own picture, in its alpha, where the scene's shader finds them. A new frame gets a fresh copy with all of them
const MOST = 40000, seg = new Float32Array(MOST * 6), run = [null, null]; let nseg = 0, fresh = 0, layer = null, laid = null; const lbuf = gl.createBuffer();
function blades(){ let i = 0; for(const [a, b, c, d, h, w] of k.cuts) line(k.cuts.length === 2 ? i++ : k.push > 0 ? 0 : 1, a, b, c, d, h, w === 'scrape' ? 1 : 0); if(!k.cuts.length){ flush(0); flush(1); } }
function line(foot, x0, z0, x1, z1, hard, kind){      // short steps joined while they run straight
  const r = run[foot]; if(r && r[5] === kind && Math.hypot(r[2] - x0, r[3] - z0) < .02){ const ax = r[2] - r[0], az = r[3] - r[1], bx = x1 - r[0], bz = z1 - r[1], l = Math.hypot(ax, az), m = Math.hypot(bx, bz); if(l < (kind ? .06 : .30) && Math.abs(ax * bz - az * bx) < .035 * l * m + 1e-5){ r[2] = x1; r[3] = z1; r[4] = Math.max(r[4], hard); return; } flush(foot); }
  run[foot] = [x0, z0, x1, z1, hard, kind];
}
function flush(f){ const r = run[f]; run[f] = null; if(!r) return; seg.set(r, nseg++ % MOST * 6); fresh++; }
const CUT = LINES && program('attribute vec3 a; varying float h; void main(){ gl_Position = vec4(a.xy, 0., 1.); h = a.z; }', 'varying float h; void main(){ gl_FragColor = vec4(0., 0., 0., h); }', ['a']), COPY = LINES && program(FULLSCREEN, 'uniform sampler2D P; void main(){ gl_FragColor = vec4(texture2D(P, gl_FragCoord.xy / vec2(1280., 700.)).rgb, 1.); }', ['a']);
function engrave(from, count){      // thin strips, never thinner than a point of the picture, only fainter
  const v = [], y = ICE_Y; for(let q = 0; q < count; q++){ const o = (from + q) % MOST * 6, x0 = seg[o], z0 = seg[o + 1], x1 = seg[o + 2], z1 = seg[o + 3], hard = seg[o + 4], kind = seg[o + 5], a = camAt(x0, y, z0), b = camAt(x1, y, z1); if(a[2] < .4 || b[2] < .4 || (a[0] < -20 && b[0] < -20) || (a[0] > W + 20 && b[0] > W + 20) || (a[1] > H + 20 && b[1] > H + 20)) continue;
    const l = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / l, nz = (x1 - x0) / l, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L, real = kind ? .07 : .030, end = (c, x, z) => { const s = camAt(x + nx * real / 2, y, z + nz * real / 2), t = camAt(x - nx * real / 2, y, z - nz * real / 2), w = Math.hypot(s[0] - t[0], s[1] - t[1]); return [c, Math.max(w, 1.15) / 2, clamp(hard * (kind ? .42 : 1.5), 0, 1) * clamp(.62 + .38 * w / 1.15, 0, 1)]; }, E0 = end(a, x0, z0), E1 = end(b, x1, z1), P = ([c, s, h], g) => [(c[0] + px * s * g) / W * 2 - 1, (c[1] + py * s * g) / H * 2 - 1, h], p0 = P(E0, 1), p1 = P(E0, -1), p2 = P(E1, -1), p3 = P(E1, 1); v.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3); }
  if(!v.length) return; gl.useProgram(CUT.p); gl.bindBuffer(gl.ARRAY_BUFFER, lbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.colorMask(false, false, false, true); gl.enable(gl.BLEND); gl.blendFunc(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.TRIANGLES, 0, v.length / 3); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true);
}
function ground_(){      // the frame's picture with the lines in it (alpha 1: no line)
  if(!LINES || !nseg) return cam.P; layer ??= target(W * 2, H * 2, gl.LINEAR); const again = laid !== cam.P; if(!again && !fresh) return layer.t; gl.bindFramebuffer(gl.FRAMEBUFFER, layer.f); gl.viewport(0, 0, W * 2, H * 2);
  if(again){ laid = cam.P; use(COPY, {P:cam.P}); cover(); engrave(Math.max(0, nseg - MOST), Math.min(nseg, MOST)); } else { const n = Math.min(fresh, MOST); engrave(nseg - n, n); } fresh = 0; return layer.t;
}
const clean = () => { nseg = fresh = 0; run[0] = run[1] = null; laid = null; };

// ---- snow off the blades
const dust = [], dbuf = gl.createBuffer(), DUST = program('attribute vec4 a; varying float h; void main(){ gl_Position = vec4(a.xy, 0., 1.); gl_PointSize = a.z; h = a.w; }', 'varying float h; uniform float day; void main(){ vec2 d = gl_PointCoord - .5; gl_FragColor = vec4(vec3(.93, .96, 1.) * day, h * smoothstep(.5, .15, length(d))); }', ['a']);
function snow(dt){
  if(k.spray){ const [x, z, vx, vz, n] = k.spray, m = k.event ? 1 : .6; for(let q = 0; q < 7 * n * m; q++){ const s = Math.random() - .5; dust.push([x + (Math.random() - .5) * .5, ICE_Y + .03, z + (Math.random() - .5) * .5, vx * (.5 + Math.random() * .6) + s * vz * .5, .5 + Math.random() * 1.5 * n, vz * (.5 + Math.random() * .6) - s * vx * .5, .35 + Math.random() * .5, .02 + Math.random() * .05]); } }
  for(let q = dust.length - 1; q >= 0; q--){ const d = dust[q]; d[6] -= dt; if(d[6] <= 0 || d[1] < ICE_Y - .02){ dust.splice(q, 1); continue; } d[4] -= 6 * dt; const f = 1 - 2.2 * dt; d[3] *= f; d[5] *= f; d[0] += d[3] * dt; d[1] += d[4] * dt; d[2] += d[5] * dt; }
}
function spray(){      // over the picture, before the colours
  if(!dust.length) return; const v = []; for(const d of dust){ const c = camAt(d[0], d[1], d[2]); if(c[2] > .4) v.push((c[0] - X0) / PW * 2 - 1, (c[1] - Y0) / PH * 2 - 1, clamp(d[7] * 350 / c[2], 1, 20), clamp(d[6] * 2.2, 0, .8)); } if(!v.length) return;
  gl.useProgram(DUST.p); gl.uniform1f(DUST.day, SC.day ?? 1); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.drawArrays(gl.POINTS, 0, v.length / 4); gl.disable(gl.BLEND);
}
return {step, pose:pose_, toward, tap, cut, idle, ground:ground_, spray, clean, k, world, hands, get on(){ return on; }, stop(){ if(on) end(); }, get lines(){ return Math.min(nseg, MOST); }};
})();
