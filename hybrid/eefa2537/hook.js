'use strict';
const Hook = window.Hook = (() => {
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], len = a => Math.hypot(...a), part = (v, n) => norm(sub(v, mul(n, dot(v, n)))), lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const ease = t => smooth(0, 1, t), UP = [0, 1, 0];
let C = null, props = null, S = null;
let BOOTS = null;
function turned(v, [a, b, c]){ let [x, y, z] = v; [y, z] = [y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)]; [x, z] = [x * Math.cos(b) + z * Math.sin(b), -x * Math.sin(b) + z * Math.cos(b)]; [x, y] = [x * Math.cos(c) - y * Math.sin(c), x * Math.sin(c) + y * Math.cos(c)]; return [x, z, -y]; }
const GRIP = .085;
let rig = null;
function arms(){
  const R = BODY.rig, at = b => [R.head[b * 3], R.head[b * 3 + 1], R.head[b * 3 + 2]], frame = (a, h) => [a, h, cross(a, h)], to = (A, B) => { const r = []; for(let i = 0; i < 3; i++) for(let j = 0; j < 3; j++) r.push(A[0][i] * B[0][j] + A[1][i] * B[1][j] + A[2][i] * B[2][j]); return r; }, hinge = d => norm(cross(d, [0, 0, 1]));
  return {frame, to, head:R.bones.indexOf('head'), chest:R.bones.indexOf('chest'), side:['R', 'L'].map(n => { const U = R.bones.indexOf('uarm' + n), F = R.bones.indexOf('farm' + n), D = R.bones.indexOf('hand' + n), u0 = sub(at(F), at(U)), f0 = sub(at(D), at(F)), du = norm(u0), df = norm(f0), Z = part([0, 0, 1], df);
    return {U, F, D, s:n === 'L' ? 1 : -1, l1:len(u0), l2:len(f0), RU:frame(du, hinge(du)), RF:frame(df, hinge(df)), RD:frame(Z, df), rest:add(at(D), mul(df, GRIP)), w:0, P:[0, 0, 0], axis:[0, 1, 0], N:null, miss:0, got:[0, 0, 0]}; })};
}
function quat(r){ const t = r[0] + r[4] + r[8]; let q; if(t > 0){ const s = Math.sqrt(t + 1) * 2; q = [(r[7] - r[5]) / s, (r[2] - r[6]) / s, (r[3] - r[1]) / s, s / 4]; } else if(r[0] > r[4] && r[0] > r[8]){ const s = Math.sqrt(1 + r[0] - r[4] - r[8]) * 2; q = [s / 4, (r[1] + r[3]) / s, (r[2] + r[6]) / s, (r[7] - r[5]) / s]; } else if(r[4] > r[8]){ const s = Math.sqrt(1 + r[4] - r[0] - r[8]) * 2; q = [(r[1] + r[3]) / s, s / 4, (r[5] + r[7]) / s, (r[2] - r[6]) / s]; } else { const s = Math.sqrt(1 + r[8] - r[0] - r[4]) * 2; q = [(r[2] + r[6]) / s, (r[5] + r[7]) / s, s / 4, (r[3] - r[1]) / s]; } const l = Math.hypot(...q); return q.map(v => v / l); }
const mat = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
function between(A, B, t){ if(t >= 1) return B; const a = quat(A); let b = quat(B), d = a.reduce((s, v, i) => s + v * b[i], 0); if(d < 0){ d = -d; b = b.map(v => -v); } let p = 1 - t, q = t; if(d < .9995){ const h = Math.acos(d), s = Math.sin(h); p = Math.sin(p * h) / s; q = Math.sin(q * h) / s; } const c = a.map((v, i) => v * p + b[i] * q), l = Math.hypot(...c); return mat(c.map(v => v / l)); }
const own_ = w => { const d = sub(w, [M[12], M[13], M[14]]); return [0, 1, 2].map(i => (d[0] * M[i * 4] + d[1] * M[i * 4 + 1] + d[2] * M[i * 4 + 2]) / (TALL * TALL)); }, ownDir = v => norm([0, 1, 2].map(i => v[0] * M[i * 4] + v[1] * M[i * 4 + 1] + v[2] * M[i * 4 + 2]));
const world = p => [0, 1, 2].map(r => M[r] * p[0] + M[4 + r] * p[1] + M[8 + r] * p[2] + M[12 + r]), worldDir = p => norm([0, 1, 2].map(r => M[r] * p[0] + M[4 + r] * p[1] + M[8 + r] * p[2]));
function solve(a, shoulder){
  const P = own_(a.P), axis = ownDir(a.axis), pole = [a.s * .62, -.70, -.35], k = a.l1 + a.l2;
  let d = part(a.d ?? sub(P, shoulder), axis), u, f, miss = 0, elbow_;
  for(let i = 0; i < 40; i++){ const T = sub(sub(P, mul(d, GRIP)), shoulder), L0 = len(T), L = clamp(L0, Math.abs(a.l1 - a.l2) + .03, k * .99), n = norm(T), c = Math.acos(clamp((a.l1 * a.l1 + L * L - a.l2 * a.l2) / (2 * a.l1 * L), -1, 1)), e = a.e ? norm(add(mul(part(pole, n), .3), mul(part(a.e, n), .7))) : part(pole, n); elbow_ = e; u = add(mul(n, Math.cos(c)), mul(e, Math.sin(c))); f = norm(sub(mul(n, L), mul(u, a.l1))); miss = Math.abs(L0 - L); d = part(norm(add(mul(d, 3), part(norm(sub(P, add(shoulder, mul(u, a.l1)))), axis))), axis); }
  const h = norm(cross(u, f)), g = rig; a.miss = miss; a.d = d; a.e = elbow_; a.N = {[a.U]:g.to(g.frame(u, h), a.RU), [a.F]:g.to(g.frame(f, h), a.RF), [a.D]:g.to(g.frame(axis, d), a.RD)}; a.elbow = Math.acos(clamp(dot(u, f), -1, 1));
}
function tilt(R, o, t){ const c = Math.cos(t), s = Math.sin(t); for(let i = 0; i < 3; i++){ const y = R[o + i * 3 + 1], z = R[o + i * 3 + 2]; R[o + i * 3 + 1] = y * c + z * s; R[o + i * 3 + 2] = z * c - y * s; } }
function bone(b, H, R){
  if(!S) return; const o = b * 9;
  if(b === rig.head){ if(S.nod) tilt(R, o, S.nod); return; }
  if(b === rig.chest && S.lean) tilt(R, o, S.lean);
  for(const a of rig.side){ if(!(a.w > 0) || b !== a.U && b !== a.F && b !== a.D) continue; if(b === a.U) solve(a, [H[b * 3], H[b * 3 + 1], H[b * 3 + 2]]); R.set(a.w < 1 ? between(Array.from(R.slice(o, o + 9)), a.N[b], a.w) : a.N[b], o); }
}
function fist(a){ const s = BODY.S, o = a.D * 12, p = a.rest; return world([0, 1, 2].map(r => s[o + r * 4] * p[0] + s[o + r * 4 + 1] * p[1] + s[o + r * 4 + 2] * p[2] + s[o + r * 4 + 3])); }
const stick = (P, U, B, at) => { U = norm(U); return {P, U, B:part(B, U), at}; };
const along = (s, z, x = 0) => add(s.P, add(mul(s.U, z - s.at), mul(s.B, x)));
const blend = (a, b, t) => stick(lerp(a.P, b.P, t), lerp(a.U, b.U, t), lerp(a.B, b.B, t), mix(a.at, b.at, t));
const mine_ = (p, u, b, at) => stick(world(p), worldDir(u), worldDir(b), at);
const standing = (lift = 0, at = .80) => { const O = [C.stick[0], C.base - .03 + lift, C.stick[1]], U = turned([0, 0, 1], C.turn), B = turned([1, 0, 0], C.turn); return stick(add(O, mul(U, at)), U, B, at); };
function reaching(tip){
  const P = world([-.06, 1.45, .27]),
   ahead = worldDir([0, 0, 1]), flat = norm([tip[0] - P[0], 0, tip[2] - P[2]]); let U = norm(sub(tip, P)), B = part(dot(U, UP) > .9 ? flat : ahead, U);
  for(let i = 0; i < 3; i++){ U = norm(sub(sub(tip, mul(B, .08)), P)); B = part(B, U); }
  return stick(P, U, B, clamp(1.38 - len(sub(sub(tip, mul(B, .08)), P)), -.30, .55));
}
const HANG = [1, -1].map(() => ({a:0, va:0, b:0, vb:0}));
function swing(dt){ HANG.forEach((q, i) => { const k = i ? 24 : 21;
  q.va += (-k * q.a - 1.3 * q.va) * dt; q.a += q.va * dt; q.vb += (-(k + 3) * q.b - 1.5 * q.vb) * dt; q.b += q.vb * dt; }); }
const kick = (x, z) => { HANG.forEach((q, i) => { q.va += x * (i ? .85 : 1); q.vb += z * (i ? .8 : 1); }); };
const basis = (X, Y, Z, p, k = 1) => new Float32Array([X[0] * k, X[1] * k, X[2] * k, 0, Y[0] * k, Y[1] * k, Y[2] * k, 0, Z[0] * k, Z[1] * k, Z[2] * k, 0, p[0], p[1], p[2], 1]);
const about = (v, n, t) => { const c = Math.cos(t), s = Math.sin(t), k = dot(n, v) * (1 - c), x = cross(n, v); return [v[0] * c + x[0] * s + n[0] * k, v[1] * c + x[1] * s + n[1] * k, v[2] * c + x[2] * s + n[2] * k]; };
function things(){
  if(!S) return []; const s = S.stick, p = props.parts[0], out = [{m:props, first:p.first, count:p.count, tex:props.tex, M:basis(s.B, cross(s.U, s.B), s.U, along(s, 0)), at:along(s, .8)}];
  if(S.knot){ const Z = S.face, X = cross(UP, Z); BOOTS.parts.forEach((part, i) => { const q = HANG[i], turned_ = v => about(about(v, Z, q.a), X, q.b); out.push({m:BOOTS, first:part.first, count:part.count, tex:BOOTS.tex, M:basis(turned_(X), turned_(UP), turned_(Z), S.knot), at:add(S.knot, turned_(add(mul(X, part.middle[0]), add(mul(UP, part.middle[1]), mul(Z, part.middle[2])))))}); }); }
  return out;
}
const RIM = [.3, 1.0, 1.4, 0, .5, 1.0];
const SIDES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], WARM = [1, .84, .60];
const FRONT = [1, 0, .45, 0, 1, 0];
function seen(amb){ const [k, f] = C.fill || [1, 0]; let m = 0; for(let i = 0; i < 18; i++) m += amb[i] / 18; return amb.map((v, i) => v * k + Math.max(m, .07) * f * FRONT[i / 3 | 0]); }
function lit(at, lift){
  const amb = seen(light(at[0], at[2], at[1] - height(at[0], at[2]))); if(LAMP?.S.on && HOLD?.shown){ const q = LAMP.lampAt(), to = sub(q.at, at), d = len(to), n = mul(to, 1 / (d || 1)); let c = clamp((-dot(n, q.dir) - q.cone[0]) / (q.cone[1] - q.cone[0]), 0, 1); c = c * c * (3 - 2 * c); c *= .35 + .65 * c; let l = q.power * c / (9 + d * d * .42); l /= 1 + l * .3; l *= .3;
    for(let i = 0; i < 18; i++) amb[i] += WARM[i % 3] * l * clamp(dot(SIDES[i / 3 | 0], n) * .8 + .2, 0, 1); }
  if(lift && C.lift){ const [k, f] = C.lift, m = Math.max(.02, amb.reduce((a, v) => a + v, 0) / 18); for(let i = 0; i < 18; i++) amb[i] = amb[i] * k + Math.min(f, m * 1.2) * RIM[i / 3 | 0]; }
  return amb;
}
function emit(u, q, M_){
  const m = q.m; gl.uniformMatrix4fv(u.M, false, M_); gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  if(u === HIM){ gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.tex); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ARRAY_BUFFER, m.ub); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0); } else { gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); }
  gl.drawArrays(gl.TRIANGLES, q.first || 0, q.count ?? m.count);
}
function draw(u, mirror){
  for(const q of things()){ const M_ = q.M.slice(); if(mirror){ for(const i of [1, 5, 9, 13]) M_[i] *= -1; M_[13] += 2 * SC.mirror; }
    const at = q.at, roofed = C.roof && at[0] > C.roof[0] && at[0] < C.roof[1] && at[2] > C.roof[2] && at[2] < C.roof[3];
    gl.uniform3fv(u.amb, lit(at, q.m === BOOTS)); gl.uniform3fv(u.sunCol, roofed ? [0, 0, 0] : SC.sunlight); gl.uniform1f(u.feet, height(at[0], at[2])); emit(u, q, M_); }
}
function shadow(u){ for(const q of things()) emit(u, q, q.M); }
function path(from){
  const P = [from, ...C.path, C.stand], seg = [], pt = (i, t) => [0, 1].map(j => { const a = P[Math.max(0, i - 1)][j], b = P[i][j], c = P[i + 1][j], d = P[Math.min(P.length - 1, i + 2)][j]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); });
  const line = [P[0]]; let total = 0; for(let i = 0; i + 1 < P.length; i++) for(let n = 1; n <= 16; n++) line.push(pt(i, n / 16)); for(let i = 1; i < line.length; i++){ total += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]); seg.push(total); }
  return {total, at(s){ let i = 0; while(i < seg.length - 1 && seg[i] < s) i++; const s0 = i ? seg[i - 1] : 0, t = clamp((s - s0) / (seg[i] - s0 || 1), 0, 1), a = line[i], b = line[i + 1]; return [mix(a[0], b[0], t), mix(a[1], b[1], t), Math.atan2(b[0] - a[0], b[1] - a[1])]; }};
}
const toward = (x, z) => Math.atan2(x - me.x, z - me.z);
function turn(yaw, dt, most = 4.5){ me.yaw += clamp(turnTo(me.yaw, yaw) * Math.min(1, dt * 10), -most * dt, most * dt); me.want = me.yaw; }
function floor_(x, z){
  const P = C.pin; let best = 1e9, h = 0; for(let i = 0; i + 1 < P.length; i++){ const [x0, z0, a] = P[i], [x1, z1, b] = P[i + 1], dx = x1 - x0, dz = z1 - z0, t = clamp(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz), 0, 1), d = Math.hypot(x - x0 - dx * t, z - z0 - dz * t); if(d < best){ best = d; h = mix(a, b, t * t * (3 - 2 * t) * .5 + t * .5); } } return h;
}
function moveTo(x, z, dt){ const vx = dt ? (x - me.x) / dt : 0, vz = dt ? (z - me.z) / dt : 0; Object.assign(me, {x, z, vx, vz, sp:Math.hypot(vx, vz)}); if(C.pin){ me.y = floor_(x, z); me.sink = 0; return; } me.y = height(x, z); me.sink += (sinkAt(x, z) - me.sink) * Math.min(1, dt * 7); }
const target = () => [C.spike[0], C.spike[1] - .08, C.spike[2]], atSpike = () => toward(C.spike[0], C.spike[2]);
const arm = () => rig.side[S.near], far_ = () => rig.side[1 - S.near];
function grip(a, P, axis, w){ a.P = P; a.axis = axis; a.w = w; }
const on = (a, s, z, w) => grip(a, along(s, z), s.U, w);
const stood = (lift, h) => standing(lift, h);
const low = () => clamp(me.y - me.sink + .80 - C.base, .30, .80);
function carried(){
  const s = S.near ? 1 : -1, sway = clamp(((BOOT[0].x - BOOT[1].x) * Math.sin(me.yaw) + (BOOT[0].z - BOOT[1].z) * Math.cos(me.yaw)) / .6, -1, 1) * s;
  return mine_([s * .34, .84 + .015 * Math.abs(sway), .07 + .07 * sway], [s * .03, -.13 + .03 * sway, 1], [-s * .25, -1, 0], .62);
}
const rested = () => { const s = S.near ? 1 : -1, P = world([-s * .34, 1.04, .17]); return stick(P, worldDir([s * .04, 1, .05]), worldDir([0, 0, 1]), clamp(P[1] - (me.y - me.sink) - .36, .3, .9)); };
const caught = () => world([(S.near ? 1 : -1) * .17, 1.34, .42]), shown = () => world([(S.near ? 1 : -1) * .31, 1.44, .40]);
const look = p => clamp(-Math.atan2(p[1] - (me.y - me.sink + 1.55), Math.max(.3, Math.hypot(p[0] - me.x, p[2] - me.z))), -.75, .5);
const eyes = (q, to, dt, rate = 9) => { q.nod += (to - q.nod) * Math.min(1, dt * rate); };
function snow(n){ for(let i = 0; i < n && flakes.length < 60; i++) flakes.push([C.stick[0] + (Math.random() - .5) * .3, C.base + .02 + Math.random() * .2, C.stick[1] + (Math.random() - .5) * .3, .2 + Math.random() * .4]); }
const bump = (k, a, b) => k <= a || k >= b ? 0 : Math.sin(Math.PI * (k - a) / (b - a));
const PACE = 1.65, EASE = .35, UPAT = .36;
const STEPS_ = {
  come:{T:q => q.walk, run(q, k, dt){
    const e = ease(k); moveTo(mix(q.from[0], C.take[0], e), mix(q.from[1], C.take[1], e), dt); turn(toward(...C.stick), dt, 7); q.stick = stood(0, low()); on(arm(), q.stick, q.stick.at, 0); on(far_(), q.stick, q.stick.at + .28, 0); }},
  grab:{T:() => .50, run(q, k, dt){
    moveTo(...C.take, dt); turn(toward(...C.stick), dt); me.duck = .80 * ease(k / .75); const s = q.stick = stood(0, q.low); on(arm(), s, s.at, ease((k - .25) / .55)); on(far_(), s, s.at + .28, ease((k - .35) / .55)); eyes(q, .35, dt); }},
  strain:{T:() => .48, run(q, k, dt){
    moveTo(...C.take, dt); const t = bump(k, .08, .80), shiver = Math.sin(k * 44) * t; me.duck = .80 - .45 * t; q.lean = -.30 * t + .035 * shiver; const s = q.stick = stood(.075 * t + .012 * shiver, q.low); on(arm(), s, s.at + .09 * t, 1); on(far_(), s, s.at + .28 + .06 * t, 1); eyes(q, .35 - .2 * t, dt); }},
  give:{T:() => .57, run(q, k, dt){
    const e = ease((k - .2) / .6), m = ease((k - .3) / .7); moveTo(mix(C.take[0], q.back[0], m), mix(C.take[1], q.back[1], m), dt); me.duck = k < .2 ? mix(.80, .92, ease(k / .2)) : .92 * (1 - e); q.lean = -.34 * bump(k, .2, 1);
    if(k > .28 && !q.snowed){ q.snowed = true; snow(22); }
    const s = stood(.50 * e, q.low); s.P = add(s.P, [(me.x - C.take[0]) * .9, 0, (me.z - C.take[1]) * .9]); q.stick = s; on(arm(), s, s.at, 1); on(far_(), s, s.at + .28, 1); eyes(q, .35 - .25 * e, dt); }},
  ready:{T:() => .52, run(q, k, dt){
    moveTo(...q.back, dt); turn(q.road.at(.35)[2], dt, 2.6); const e = ease(k), s = q.stick = blend(mine_(...q.pulled), carried(), e); on(arm(), s, mix(q.was.at, s.at, e), 1); on(far_(), s, mix(q.was.at + .28, s.at + .30, e), 1 - ease(k / .65)); eyes(q, .05, dt); }},
  go:{T:q => q.road.total / PACE + EASE, run(q, k, dt){
    const T = q.road.total / PACE + EASE, t = k * T, s = q.road.total * (t < EASE ? t * t / (2 * EASE) : t > T - EASE ? T - EASE - (T - t) * (T - t) / (2 * EASE) : t - EASE / 2) / (T - EASE), [x, z, yaw] = q.road.at(s);
    moveTo(x, z, dt); turn(k > .88 ? atSpike() : yaw, dt, 3.2); const s_ = q.stick = carried(); on(arm(), s_, s_.at, 1); far_().w = 0; eyes(q, k > .75 ? look(C.spike) * .7 : .05, dt, 5); }},
  up:{T:() => .42, run(q, k, dt){
    moveTo(...C.stand, dt); turn(atSpike(), dt); const s = q.stick = carried(); on(arm(), s, s.at, 1); far_().w = 0; eyes(q, look(C.spike), dt, 7); }},
  raise:{T:() => .52, run(q, k, dt){
    moveTo(...C.stand, dt); turn(atSpike(), dt); const e = ease(k), up = reaching(add(target(), q.side(.16, -.36))), s = q.stick = blend(carried(), up, e); on(arm(), s, mix(.62, up.at, e), 1); on(far_(), s, mix(.62, up.at, e) + mix(.40, .21, e), ease((k - .1) / .6)); eyes(q, look(C.spike), dt); }},
  miss:{T:() => .44, run(q, k, dt){
    moveTo(...C.stand, dt); turn(atSpike(), dt); const y = k < .6 ? mix(-.36, -.14, ease(k / .6)) : mix(-.14, -.30, ease((k - .6) / .4)), x = k < .6 ? mix(.16, .09, ease(k / .6)) : mix(.09, .03, ease((k - .6) / .4)); aloft(q, q.side(x, y)); if(k >= .5 && !q.nudged){ q.nudged = true; kick(2.6, -1.6); } eyes(q, look(C.spike), dt); }},
  hook:{T:() => .45, run(q, k, dt){
    moveTo(...C.stand, dt); turn(atSpike(), dt); const e = ease(k / .75); aloft(q, lerp(q.side(.03, -.30), [0, .02, 0], e)); eyes(q, look(C.spike), dt); }},
  yank:{T:() => .42, run(q, k, dt){
    moveTo(...C.stand, dt); const t = target(), back = norm([me.x - t[0], 0, me.z - t[2]]), e = k < .25 ? -.15 * ease(k / .25) : k < .6 ? mix(-.15, 1, ease((k - .25) / .35)) : q.free ? 1 : mix(1, 0, ease((k - .6) / .4));
    aloft(q, add(mul(back, .20 * e), [0, .02 - .16 * e, 0])); q.lean = -.10 * Math.max(0, e); me.duck = .18 * Math.max(0, e);
    q.knot = add(C.spike, add(mul(back, .06 * Math.max(0, e)), [0, -.035 * Math.max(0, e), 0])); if(k >= .45 && !q.jerked){ q.jerked = true; kick(-3.0, 2.0); } eyes(q, look(q.knot), dt); }},
  fall:{T:() => .55, run(q, k, dt){
    moveTo(...C.stand, dt); turn(atSpike(), dt); const e = ease(k / .85), r = rested(), s = q.stick = blend(q.was, r, e); me.duck = q.wasDuck * (1 - ease(k * 2)); q.lean *= Math.exp(-dt * 8);
    on(far_(), s, mix(q.was.at + .21, s.at, e), 1); const c = caught(), m = ease(k / .7); grip(arm(), lerp(q.wasP, c, m), norm(lerp(q.was.U, UP, m)), 1);
    q.knot = [mix(q.from_[0], c[0], k), mix(q.from_[1], c[1], k * k), mix(q.from_[2], c[2], k)]; eyes(q, look(q.knot), dt, 16); }},
  hold:{T:() => .80, run(q, k, dt){
    moveTo(...C.stand, dt); const s = q.stick = rested(); on(far_(), s, s.at, 1); if(!q.landed){ q.landed = true; kick(1.6, -2.2); me.duck = 0; } me.duck = .12 * bump(k, 0, .35); const e = ease((k - .2) / .5); grip(arm(), lerp(caught(), shown(), e), UP, 1); eyes(q, look(add(arm().got, [0, -.25, 0])), dt, 7); }},
  lower:{T:() => .60, run(q, k, dt){ moveTo(...C.stand, dt); const e = ease(k), s = q.stick = blend(q.was, rested(), e); me.duck = q.wasDuck * (1 - e); q.lean *= Math.exp(-dt * 8); on(far_(), s, mix(q.was.at + .21, s.at, e), 1); on(arm(), s, q.was.at, 1 - e); eyes(q, look(C.spike), dt); }},
  sorry:{T:() => 1.2, run(q, k, dt){ moveTo(...C.stand, dt); const s = q.stick = rested(); on(far_(), s, s.at, 1); arm().w = 0; eyes(q, look(C.spike), dt); }},
};
function aloft(q, off){ const s = q.stick = reaching(add(target(), off)); on(arm(), s, s.at, 1); on(far_(), s, s.at + .21, 1); }
const NEXT = {come:'grab', grab:'strain', strain:'give', give:'ready', ready:'go', go:'up', up:'raise', raise:'miss', miss:'hook', hook:'yank', fall:'hold'};
function view(q){
  const s = C.spike, mid = (a, b, t) => [mix(a[0], b[0], t), me.y + 1, mix(a[1], b[1], t)];
  if(['come', 'grab', 'strain', 'give'].includes(q.step)) return mid([me.x, me.z], C.stick, .5);
  if(q.step === 'ready' || q.step === 'go'){ const sp = q.road.total - Math.hypot(me.x - C.stand[0], me.z - C.stand[1]), t = ease(sp / q.road.total * 1.6 - .1), ahead = q.road.at(Math.min(q.road.total, sp + 1.3)); return mid(lerp2([me.x, me.z], [ahead[0], ahead[1]], 1), [(me.x + s[0]) / 2, (me.z + s[2]) / 2], t); }
  if(['hold', 'sorry'].includes(q.step)) return mid([me.x, me.z], [s[0], s[2]], .15);
  return mid([me.x, me.z], [s[0], s[2]], .5);
}
const lerp2 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
function spring(q, to, dt){ const w = 4.2; for(let i = 0; i < 3; i++){ q.eyeV[i] += (w * w * (to[i] - q.eye[i]) - 2 * w * q.eyeV[i]) * dt; q.eye[i] += q.eyeV[i] * dt; } }
function prepare(cfg, stick_, boots){
  C = cfg; props = stick_; BOOTS = boots; rig ??= arms();
}
function nearSide(){ const dx = C.stand[0] - C.take[0], dz = C.stand[1] - C.take[1], E = cam.E; return (E[0] - (C.stand[0] + C.take[0]) / 2) * dz - (E[2] - (C.stand[1] + C.take[1]) / 2) * dx > 0 ? 1 : 0; }
function start(q){
  const off = Math.hypot(me.x - C.take[0], me.z - C.take[1]); HANG.forEach(h => { h.a = h.va = h.b = h.vb = 0; });
  const away = norm([C.take[0] - C.stick[0], 0, C.take[1] - C.stick[1]]), back = [C.take[0] + away[0] * .30, C.take[1] + away[2] * .30];
  S = {o:q, step:'come', t:0, clock:0, from:[me.x, me.z], walk:clamp(off / .8, .12, .5), back, road:path(back), knot:[...C.spike], nod:0, lean:0, asked:null, answer:null, skip:false, done:false, near:nearSide(), eyeV:[0, 0, 0]};
  const toCam = S.face = norm([cam.E[0] - C.spike[0], 0, cam.E[2] - C.spike[2]]);
  S.side = (x, y) => add(mul(norm(cross(UP, toCam)), x), [0, y, 0]);
  me.duck = 0; if(C.pin){ me.y = floor_(me.x, me.z); me.sink = 0; } S.low = low(); S.stick = standing(0, S.low); standStill(); if(C.pin) for(const b of BOOT) b.y = floor_(b.x, b.z); for(const a of rig.side) a.d = a.e = null; on(arm(), S.stick, S.low, 0); on(far_(), S.stick, S.low + .28, 0); S.eye = view(S);
}
const need = () => { const q = S; if(q.asked) return; q.asked = Promise.resolve().then(q.o.take).then(ok => { q.answer = !!ok; }, e => { console.warn(e); q.answer = false; }); };
function next(step){ const q = S; q.step = step; q.t = 0; q.was = q.stick; q.wasP = [...arm().P]; q.wasDuck = me.duck; if(step === 'ready') q.pulled = [own_(q.stick.P), ownDir(q.stick.U), ownDir(q.stick.B), q.stick.at]; if(step === 'go') S.low = .62; }
function tick(dt){
  const q = S; if(!q || q.done) return true; q.clock += dt; q.t += dt;
  if(q.skip){ need(); if(q.answer !== null || q.clock > 14) return q.done = true; }
  const step = STEPS_[q.step], k = clamp(q.t / step.T(q), 0, 1); step.run(q, k, dt); swing(dt); boots(dt, false); if(C.pin) for(const b of BOOT) b.y = floor_(b.x, b.z); if(flakes.length) flurry(dt); spring(q, view(q), dt);
  if(k >= 1){
    if(q.step === 'raise') need();
    if(q.step === 'hook'){ q.free = q.answer === true; q.tugs = 1; next('yank'); }
    else if(q.step === 'yank'){ if(q.free){ q.from_ = [...q.knot]; next('fall'); } else if(q.answer === false && q.tugs >= 2){ q.knot = [...C.spike]; next('lower'); } else if(q.clock < 14){ q.tugs++; q.free = q.answer === true; q.jerked = false; next('yank'); } else return q.done = true; }
    else if(q.step === 'fall'){ next('hold'); q.o.say(); } else if(q.step === 'lower'){ next('sorry'); q.o.full(); } else if(NEXT[q.step]) next(NEXT[q.step]); else return q.done = true;
  }
  return false;
}
function settle(){ const q = S; if(!q) return; for(const a of rig.side) if(a.w > 0) a.got = fist(a); if(q.step === 'hold') q.knot = add(arm().got, [0, -.02, 0]); }
const where = n => { const b = BODY.rig.bones.indexOf(n) * 3, H = BODY.H; return world([H[b], H[b + 1], H[b + 2]]).map(v => +v.toFixed(3)); };
return {prepare, start, tick, settle, seen, bone, draw, shadow, skip(){ if(S) S.skip = true; }, stop(){ S = null; me.duck = 0; if(rig) for(const a of rig.side) a.w = 0; },
  focus(){ return S ? S.eye : [me.x, me.y + .9, me.z]; },
  aim(){ if(!S) return null; const q = S; return ['come', 'grab', 'strain', 'give'].includes(q.step) ? [C.stick[0], C.base - .3, C.stick[1]] : q.step === 'ready' || q.step === 'go' ? [me.x + Math.sin(me.yaw) * 2.5, me.y - .1, me.z + Math.cos(me.yaw) * 2.5] : q.step === 'hold' ? [me.x + Math.sin(me.yaw) * .55, me.y, me.z + Math.cos(me.yaw) * .55] : C.spike; },
  get state(){ if(!S) return null; const [r, l] = rig.side; return {step:S.step, clock:+S.clock.toFixed(3), answer:S.answer, asked:!!S.asked, knot:S.knot, miss:[r, l].map(a => a.w >= 1 ? +len(sub(a.got, a.P)).toFixed(4) : null), elbow:[r.elbow, l.elbow], x:me.x, z:me.z, y:+me.y.toFixed(3), sink:+me.sink.toFixed(3), yaw:me.yaw, tip:+len(sub(along(S.stick, 1.38, .08), target())).toFixed(3), feet:BOOT.map(f => [+f.x.toFixed(3), +f.z.toFixed(3), +f.lift.toFixed(3)]),
    joints:Object.fromEntries(['pelvis', 'chest', 'head', 'farmL', 'handL', 'farmR', 'handR', 'shinL', 'footL', 'shinR', 'footR'].map(n => [n, where(n)])), stick:along(S.stick, 1.3).map(v => +v.toFixed(3)), butt:along(S.stick, -.35).map(v => +v.toFixed(3)), eye:S.eye.map(v => +v.toFixed(3))}; }};
})();
