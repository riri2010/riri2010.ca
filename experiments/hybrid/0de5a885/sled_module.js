// The snowmobile in a walking scene that lets it in (`sled` in scene.txt): he comes on it (?with=sled), rides to the barrier, leaves it standing and goes on on foot; or, with ?debug=1, calls it up with a button.
// It sits on top of hybrid.js and only uses window.Hybrid. Its models and sounds are fetched when it's needed.
'use strict';
(() => {
const Hy = window.Hybrid; if(!Hy) return;
const BASE = new URL('.', document.currentScript.src).href + 'sled/', {gl, W, H, me, M, FEET} = Hy;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const $ = id => document.getElementById(id);

// ---- the models: snowmobile.glb split into body, skis, bars and windshield as the ride does it; rider.glb seated, with its four baked poses
const SM = {scale:1.25, at:[0, -.42, .25], skiPivot:[.29, 0, .58], barPivot:[0, .76, .07]};
function glb(buf){ const dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3, VEC4:4}[a.type], T = {5126:Float32Array, 5123:Uint16Array, 5125:Uint32Array}[a.componentType]; return new T(buf.slice(o, o + n * T.BYTES_PER_ELEMENT)); };
  const img = async m => { const t = J.materials[m].pbrMetallicRoughness.baseColorTexture; if(!t) return null; const im = J.images[J.textures[t.index].source], v = J.bufferViews[im.bufferView], link = URL.createObjectURL(new Blob([new Uint8Array(buf, bin + (v.byteOffset || 0), v.byteLength)], {type:im.mimeType})); try { return await Hy.image(link); } finally { URL.revokeObjectURL(link); } };
  return {J, acc, img}; }
function tex(img){ const t = Hy.picture(img, gl.LINEAR); if((img.width & img.width - 1) === 0 && (img.height & img.height - 1) === 0){ gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } return t; }
function mesh(pn, uv, dynamic){ const pb = gl.createBuffer(), ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, pn, dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); return {pb, ub, n:pn.length / 6}; }
async function loadSled(){
  const {J, acc, img} = glb(await (await fetch(BASE + 'snowmobile.glb')).arrayBuffer()), [main, glass] = J.meshes.map(m => m.primitives[0]);
  const P = acc(main.attributes.POSITION), N = acc(main.attributes.NORMAL), T = acc(main.attributes.TEXCOORD_0), I = acc(main.indices), nv = P.length / 3;
  const par = Int32Array.from({length:nv}, (_, i) => i), find = a => { while(par[a] !== a) a = par[a] = par[par[a]]; return a; }, join = (a, b) => { par[find(a)] = find(b); };
  const seen = new Map(); for(let i = 0; i < nv; i++){ const k = `${P[i * 3].toFixed(4)},${P[i * 3 + 1].toFixed(4)},${P[i * 3 + 2].toFixed(4)}`; if(seen.has(k)) join(i, seen.get(k)); else seen.set(k, i); }
  for(let t = 0; t < I.length; t += 3){ join(I[t], I[t + 1]); join(I[t], I[t + 2]); }
  const box = new Map(); for(let i = 0; i < nv; i++){ const r = find(i), b = box.get(r) || [9, 9, 9, -9, -9, -9]; for(let k = 0; k < 3; k++){ b[k] = Math.min(b[k], P[i * 3 + k]); b[k + 3] = Math.max(b[k + 3], P[i * 3 + k]); } box.set(r, b); }
  const partOf = r => { const b = box.get(r); if(b[2] > .2 && b[4] < .3 && Math.min(Math.abs(b[0]), Math.abs(b[3])) > .2) return b[0] < 0 ? 'skiL' : 'skiR'; if(b[1] > .65 && b[2] > -.05 && b[5] < .15) return 'bars'; return 'body'; };
  const S = SM.scale, place = (g, x, y, z) => g === 'body' ? [x * S + SM.at[0], y * S + SM.at[1], z * S + SM.at[2]] : g === 'bars' ? [(x - SM.barPivot[0]) * S, (y - SM.barPivot[1]) * S, (z - SM.barPivot[2]) * S] : [(x - Math.sign(x) * SM.skiPivot[0]) * S, (y - SM.skiPivot[1]) * S, (z - SM.skiPivot[2]) * S];
  const G = {body:[[], []], skiL:[[], []], skiR:[[], []], bars:[[], []]};
  for(let t = 0; t < I.length; t += 3){ const k = partOf(find(I[t])), g = G[k]; for(let q = 0; q < 3; q++){ const i = I[t + q]; g[0].push(...place(k.startsWith('ski') ? 'ski' : k, P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), N[i * 3], N[i * 3 + 1], N[i * 3 + 2]); g[1].push(T[i * 2], T[i * 2 + 1]); } }
  const out = {}; for(const k in G) out[k] = mesh(new Float32Array(G[k][0]), new Float32Array(G[k][1]));
  const GP = acc(glass.attributes.POSITION), GN = acc(glass.attributes.NORMAL), GI = acc(glass.indices), gd = []; for(const i of GI) gd.push(...place('body', GP[i * 3], GP[i * 3 + 1], GP[i * 3 + 2]), GN[i * 3], GN[i * 3 + 1], GN[i * 3 + 2]);
  out.glass = mesh(new Float32Array(gd), new Float32Array(GI.length * 2)); const gc = J.materials[glass.material].pbrMetallicRoughness.baseColorFactor || [.6, .7, .8, .4];
  out.glassTex = Hy.texture(gl.NEAREST); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([...gc.slice(0, 3).map(v => Math.round(255 * Math.pow(v, 1 / 2.2))), 255])); out.glassA = clamp(gc[3] ?? .4, .15, .6);
  out.tex = tex(await img(main.material)); return out;
}
async function loadRider(){
  const {J, acc, img} = glb(await (await fetch(BASE + 'rider.glb')).arrayBuffer()), pr = J.meshes[0].primitives[0], P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), n = I.length;
  const base = new Float32Array(n * 6), uv = new Float32Array(n * 2), poses = {}; I.forEach((i, k) => { base.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2]], k * 6); uv.set([T[i * 2], T[i * 2 + 1]], k * 2); });
  (pr.targets || []).forEach((t, j) => { const D = acc(t.POSITION), e = new Float32Array(n * 3); I.forEach((i, k) => e.set(D.subarray(i * 3, i * 3 + 3), k * 3)); poses[J.meshes[0].extras?.targetNames?.[j] ?? j] = e; });
  return {...mesh(base.slice(), uv, true), base, poses, now:base.slice(), key:'', tex:tex(await img(pr.material))};
}
function morph(m, w){ const key = Object.values(w).map(v => Math.round(v * 40)).join(); if(key === m.key) return; m.key = key; const o = m.now; o.set(m.base);
  for(const [name, k] of Object.entries(w)){ const e = m.poses[name]; if(!e || k < .01) continue; for(let i = 0, j = 0; i < o.length; i += 6, j += 3){ o[i] += e[j] * k; o[i + 1] += e[j + 1] * k; o[i + 2] += e[j + 2] * k; } }
  gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, o); }
let SLED = null, RIDER = null, loading = null;
const load = () => loading ??= Promise.all([loadSled(), loadRider(), sounds()]).then(([s, r]) => { SLED = s; RIDER = r; }).catch(e => { loading = null; throw e; });

// ---- the sled: a small model of the ride's. Heading and speed on the ground, the skis' grip (it drifts when a turn asks for more than
// they hold), springs over the ground's heights (it can leave the snow over a crest), and the scene's solid ground to slide along.
// Sled space as in the ride: +x is his left, +z ahead. me.x, me.z is the middle of the sled.
const G = 9.81, STEP = 1 / 240, L0 = .62, K = 95, C = 11, TOP = 9.2;      // top speed about 33 km/h
const OUTLINE = [[0, 1.25], [.16, 1.2], [-.16, 1.2], [.3, .95], [-.3, .95], [.32, .5], [-.32, .5], [.3, 0], [-.3, 0], [.18, -.75], [-.18, -.75], [0, -.98]];      // the sled's own outline (1.18 x 2.6 m), taken in by the 0.27 m the scene's open ground already keeps from anything solid
const s = {x:0, z:0, y:0, vy:0, yaw:0, w:0, vx:0, vz:0, pitch:0, pv:0, roll:0, rv:0, steer:0, lean:0, rpm:1600, air:0, hM:0, left:0, ran:0, last:[0, 0]};
const stats = {hits:0, hard:0, air:0, stalls:0, dist:0, t:0};
const toWorld = (ox, oz, x = s.x, z = s.z, yaw = s.yaw) => { const sn = Math.sin(yaw), cs = Math.cos(yaw); return [x + cs * ox + sn * oz, z - sn * ox + cs * oz]; };
const ground = (ox, oz) => Hy.height(...toWorld(ox, oz));
function hits(x, z, yaw){ const o = [], k = typeof Sled.slim === 'number' ? Sled.slim : Sled.slim ? .45 : 1; for(const [a, b] of OUTLINE){ const p = toWorld(a * k, b, x, z, yaw);      // slim: as if the trail were cleared a little wider (tests)
    if(!Hy.open(p[0], p[1])) o.push(p); } return o; }
function phys(h, inp){
  const hFL = ground(.36, .975), hFR = ground(-.36, .975), hRL = ground(.2, -.85), hRR = ground(-.2, -.85), hF = (hFL + hFR) / 2, hR = (hRL + hRR) / 2, hM = (hF + hR) / 2, dM = (hM - s.hM) / h; s.hM = hM;
  const pitchT = Math.atan2(hF - hR, 1.825), rollT = Math.atan2((hFL + hRL) - (hFR + hRR), 1.12);
  // up and down: springs (about 30 cm of travel), damped against the ground's own motion; off the snow when it drops away faster than they follow
  const len = s.y - hM, touch = len < L0; s.vy -= G * h; if(touch) s.vy += (K * (L0 - len) - C * (s.vy - dM)) * h; s.y += s.vy * h;
  if(s.y - hM < .30){ s.y = hM + .30; if(s.vy < dM){ const hit = dM - s.vy; if(hit > 2.5) stats.hard++; s.vy = dM + hit * .12; } }
  s.air = touch ? 0 : s.air + h; if(s.air > 0) stats.air += h;
  if(touch){ s.pv += (140 * (pitchT - s.pitch) - 18 * s.pv) * h; s.rv += (160 * (rollT - s.roll) - 20 * s.rv) * h; } else { s.pv -= .5 * h; s.rv *= 1 - h; }
  s.pitch += s.pv * h; s.roll += s.rv * h;
  // on the ground: throttle, brake (then reverse), the snow's drag, the slope; the skis steer in proportion to speed
  let sn = Math.sin(s.yaw), cs = Math.cos(s.yaw), vf = s.vx * sn + s.vz * cs, vl = s.vx * cs - s.vz * sn; const top = Math.min(TOP, Sled.cap ?? TOP), kind = Hy.kindAt(s.x, s.z);
  if(touch){
    let a = 0; if(inp.throttle > 0 && vf > -.3) a += inp.throttle * 5.2 * clamp(1 - vf / top, -1, 1);
    if(inp.brake > 0){ if(vf > .3) a -= 7 * inp.brake; else if(!inp.throttle && vf > -2.2) a -= 1.4 * inp.brake; }
    a -= vf * (kind === 1 ? .12 : .08) + Math.sin(pitchT) * G * .9; const roll_ = inp.throttle ? .25 : .9; vf += a * h; vf = Math.abs(vf) <= roll_ * h ? 0 : vf - Math.sign(vf) * roll_ * h;
    s.steer += (inp.steer * .45 - s.steer) * Math.min(1, h * 9); const wT = s.steer / .45 * Math.min(1.45, Math.abs(vf) * .33) * Math.sign(vf); s.w += (wT - s.w) * Math.min(1, h * 6);
  } else s.w *= 1 - h * .5;
  const yaw0 = s.yaw; s.yaw += s.w * h; if(!Sled.ghost && hits(s.x, s.z, s.yaw).length > hits(s.x, s.z, yaw0).length){ s.yaw = yaw0; s.w *= -.2; }      // turning into a trunk: it doesn't
  // the skis' grip: what of the speed isn't along the sled any more is taken off, but only as fast as they hold
  const vx = sn * vf + cs * vl, vz = cs * vf - sn * vl; sn = Math.sin(s.yaw); cs = Math.cos(s.yaw); vf = vx * sn + vz * cs; vl = vx * cs - vz * sn;
  if(touch){ const most = (kind === 1 ? 5.2 : 6.2) * h, d = clamp(-vl * 14 * h, -most, most); vl += d; vf -= Math.sign(vf) * Math.min(Math.abs(vf), Math.abs(vl) * .35 * h); }
  s.vx = sn * vf + cs * vl; s.vz = cs * vf - sn * vl; s.left = vl;
  // the scene's solid ground (trunks, rock, deep snow no frame shows): slide along it, a little bounce, never through
  const nx = s.x + s.vx * h, nz = s.z + s.vz * h, now = Sled.ghost ? 0 : hits(s.x, s.z, s.yaw).length, bad = Sled.ghost ? [] : hits(nx, nz, s.yaw);      // ghost: nothing is solid (tests of the cameras only)
  if(bad.length && bad.length >= now && bad.length){
    let n = [0, 0]; for(const p of bad){ const o = (x, z) => Hy.open(x, z) ? 1 : 0, gx = o(p[0] + .3, p[1]) - o(p[0] - .3, p[1]), gz = o(p[0], p[1] + .3) - o(p[0], p[1] - .3); if(gx || gz){ n[0] += gx; n[1] += gz; } else { n[0] += s.x - p[0]; n[1] += s.z - p[1]; } }
    const l = Math.hypot(...n) || 1; n = [n[0] / l, n[1] / l]; const vn = s.vx * n[0] + s.vz * n[1];
    if(vn < 0){ s.vx -= 1.15 * vn * n[0]; s.vz -= 1.15 * vn * n[1]; const f = 1 - Math.min(.45, -vn * .06); s.vx *= f; s.vz *= f; if(-vn > .8 && performance.now() - (s.hitAt || 0) > 300){ stats.hits++; s.hitAt = performance.now(); }
      const along = Math.atan2(s.vx, s.vz); if(Math.hypot(s.vx, s.vz) > 1) s.w += turnTo(s.yaw, Math.abs(turnTo(s.yaw, along)) < 1.6 ? along : along + Math.PI) * 2.5 * h * 60; }      // a glancing blow turns it along the trees
    const mx = s.x + s.vx * h, mz = s.z + s.vz * h; if(hits(mx, mz, s.yaw).length <= now){ s.x = mx; s.z = mz; } else { s.x += n[0] * .002; s.z += n[1] * .002; s.vx = n[0] * .002 / h; s.vz = n[1] * .002 / h; }      /* wedged: the speed is what it really moves, so the gauge and the engine note drop too */
  } else { s.x = nx; s.z = nz; }
  stats.dist += Math.hypot(s.vx, s.vz) * h; stats.t += h;
  // engine: the ride's clutch holds the revs while the speed builds; here the revs also follow the speed, so the pitch says how fast
  const want = 1600 + inp.throttle * 2400 + 3600 * clamp(Math.abs(vf) / TOP, 0, 1) * (inp.throttle ? 1 : .55); s.rpm += (want - s.rpm) * Math.min(1, h * (want > s.rpm ? 5 : 2.2));
  const lw = touch ? clamp(s.steer / .45 * Math.min(1, Math.abs(vf) / 5), -1, 1) : 0; s.lean += (lw - s.lean) * Math.min(1, h * 5);
}

// ---- hands, as in the ride: up or W goes, down or S brakes (and backs up), left and right turn the bars. A held finger: the left or right third turns, the bottom strip brakes, anywhere else just goes.
// Sled.fake = {stick:[x, y]} or {finger:{q:[x, y]}} stands in for the hands (the tests).
let brakeKey = false;
addEventListener('keydown', e => { if(!Sled.on) return; if(e.code === 'Space' || e.code === 'ShiftLeft'){ brakeKey = true; e.preventDefault(); } }, true);
addEventListener('keyup', e => { if(e.code === 'Space' || e.code === 'ShiftLeft') brakeKey = false; });
function pad(){ if(!navigator.getGamepads) return null; for(const g of navigator.getGamepads()) if(g) return g; return null; }
function stick(){ if(Sled.fake?.stick) return Sled.fake.stick; let x = 0, y = 0; for(const k of Hy.keys){ x += Hy.KEY[k][0]; y += Hy.KEY[k][1]; } const g = pad(); if(g){ const a = g.axes[0] || 0, b = g.axes[1] || 0; if(Math.hypot(a, b) > .25){ x += a; y -= b; } } return [x, y]; }
function hands(){
  const g = pad(), B = i => g?.buttons[i]?.value || (g?.buttons[i]?.pressed ? 1 : 0), held = Sled.fake?.finger || (Hy.held && !Hy.held.spot ? Hy.held : null); let throttle = 0, brake = brakeKey ? 1 : 0, steer = 0;
    const [x, y] = stick(); throttle = Math.max(clamp(y, 0, 1), B(7), B(0)); brake = Math.max(brake, clamp(-y, 0, 1), B(6), B(1)); steer = clamp(-x, -1, 1);
    if(held?.q){ const [, , PW, PH] = Hy.view, u = held.q[0] / PW, v = held.q[1] / PH; if(v > .84) brake = 1; else { throttle = 1; steer = u < .36 ? 1 : u > .64 ? -1 : 0; } }
  return {throttle, brake, steer};
}

// ---- riding: one step of the engine's (1/60 s) is four of the sled's (1/240 s, the ride's own step)
let acc = 0, inp = {throttle:0, brake:0, steer:0};
function step(dt){
  if(me.x !== s.x || me.z !== s.z){ if(Math.hypot(me.x - s.x, me.z - s.z) < 2){ stats.stalls++; s.vx = s.vz = 0; } s.x = me.x; s.z = me.z; }      // the engine held him back (its next frame hadn't come yet)
  Sled.before?.(s); me.errand = null; me.path = me.goal = null; inp = Sled.input ? Sled.input(s) : hands(); acc += dt;
  while(acc >= STEP - 1e-9){ acc -= STEP; phys(STEP, inp); trail(); }
  Object.assign(me, {x:s.x, z:s.z, y:s.hM, yaw:s.yaw, want:s.yaw, vx:s.vx, vz:s.vz, sp:Math.hypot(s.vx, s.vz), spin:0, look:0, down:0}); hud(); limits(dt);
}
const B4 = new Float32Array(16), MIR = new Float32Array(16);
const mats = {body:new Float32Array(16), skiL:new Float32Array(16), skiR:new Float32Array(16), bars:new Float32Array(16)};
function basis(o, R, U, F, p, k = 1){ o.set([R[0] * k, R[1] * k, R[2] * k, 0, U[0] * k, U[1] * k, U[2] * k, 0, F[0] * k, F[1] * k, F[2] * k, 0, p[0], p[1], p[2], 1]); return o; }
const add = (...v) => [0, 1, 2].map(i => v.reduce((a, b) => a + b[i], 0)), mul = (a, k) => a.map(v => v * k);
function pose(){
  const sn = Math.sin(s.yaw), cs = Math.cos(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch), roll = s.roll - clamp(s.w * Math.hypot(s.vx, s.vz) * .012, -.1, .1), cr = Math.cos(roll), sr = Math.sin(roll);
  const F0 = [sn, 0, cs], R0 = [cs, 0, -sn], U0 = [0, 1, 0], F = add(mul(F0, cp), mul(U0, sp)), U1 = add(mul(U0, cp), mul(F0, -sp)), R = add(mul(R0, cr), mul(U1, sr)), U = add(mul(U1, cr), mul(R0, -sr)), P = [s.x, s.y, s.z];
  basis(mats.body, R, U, F, P); M.set(mats.body);
  const k = SM.scale, X = SM.skiPivot[0] * k, Z = SM.skiPivot[2] * k + SM.at[2], BY = SM.barPivot[1] * k + SM.at[1], BZ = SM.barPivot[2] * k + SM.at[2], c = Math.cos(s.steer), si = Math.sin(s.steer), Fs = add(mul(F, c), mul(R, si)), Rs = add(mul(R, c), mul(F, -si));
  for(const [m, x] of [[mats.skiL, -X], [mats.skiR, X]]){ const p = add(P, mul(R, x), mul(F, Z)), gy = Hy.height(p[0], p[2]), ys = clamp((gy - p[1]) / Math.max(.5, U[1]), -.6, -.3); basis(m, Rs, U, Fs, add(p, mul(U, ys)), k); }
  { const c2 = Math.cos(s.steer * .7), s2 = Math.sin(s.steer * .7); basis(mats.bars, add(mul(R, c2), mul(F, -s2)), U, add(mul(F, c2), mul(R, s2)), add(P, mul(U, BY), mul(F, BZ)), k); }
  const b = clamp(s.steer / .45, -1, 1), l = clamp(s.lean, -1, 1); if(RIDER) morph(RIDER, {barLeft:Math.max(0, b), barRight:Math.max(0, -b), leanLeft:Math.max(0, l), leanRight:Math.max(0, -l)});
  for(const [i, x] of [[0, .3625], [1, -.3625]]){ const p = toWorld(x, .975); FEET[i] = [p[0], Hy.height(p[0], p[1]), p[1]]; }      // where it meets the snow
}
function part(u, m, A, texture){ gl.uniformMatrix4fv(u.M, false, A); gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  if(u === Hy.HIM){ gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texture); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ARRAY_BUFFER, m.ub); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0); } else { gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); }
  gl.drawArrays(gl.TRIANGLES, 0, m.n); }
function draw(u, _, mirror){      // HIM (into the picture, against its depth) or OUTLINE (from the sun, for the shadow)
  if(!SLED) return; const rider = Sled.on, m = A => { if(!mirror) return A; const y = Hy.SC.mirror; for(let c = 0; c < 4; c++){ MIR[c * 4] = A[c * 4]; MIR[c * 4 + 1] = -A[c * 4 + 1]; MIR[c * 4 + 2] = A[c * 4 + 2]; MIR[c * 4 + 3] = A[c * 4 + 3]; } MIR[13] = 2 * y - A[13]; return MIR; };
  gl.disable(gl.CULL_FACE); if(RIDER && rider) part(u, RIDER, m(mats.body), RIDER.tex); part(u, SLED.body, m(mats.body), SLED.tex); part(u, SLED.skiL, m(mats.skiL), SLED.tex); part(u, SLED.skiR, m(mats.skiR), SLED.tex); part(u, SLED.bars, m(mats.bars), SLED.tex);
  if(u === Hy.HIM){ gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, SLED.glassA); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); gl.depthMask(false); part(u, SLED.glass, m(mats.body), SLED.glassTex); gl.depthMask(true); gl.disable(gl.BLEND); }
}

// ---- what it leaves: the track and the two ski lines pressed into the snow like his boot prints (they stay), and snow thrown up
const D = {1:1, 3:.55}; let runT = 0, runL = 0, runR = 0;
function trail(){
  if(s.air > 0) return; const v = Math.hypot(s.vx, s.vz) * STEP; runT += v; runL += v; runR += v; const k = D[Hy.kindAt(s.x, s.z)] || 0; if(!k) return;
  if(runT > .11){ runT = 0; const p = toWorld(0, -.98); Hy.mark(p[0], p[1], s.yaw, 120 * k, .12, .2); }
  if(runL > .09){ runL = 0; const p = toWorld(.3625, .975); Hy.mark(p[0], p[1], s.yaw + s.steer, 150 * k, .1, .045); }
  if(runR > .09){ runR = 0; const p = toWorld(-.3625, .975); Hy.mark(p[0], p[1], s.yaw + s.steer, 150 * k, .1, .045); }
  const sp = Math.hypot(s.vx, s.vz); if(dust.length < 160){ const sn = Math.sin(s.yaw), cs = Math.cos(s.yaw);
    if(inp.throttle > .2 && sp > 1.5 && Math.random() < STEP * 60 * inp.throttle){ const p = toWorld((Math.random() - .5) * .35, -1.12); dust.push([p[0], s.hM + .05, p[1], -sn * (1 + Math.random() * 2) + (Math.random() - .5) * .8, .8 + Math.random() * 1.8, -cs * (1 + Math.random() * 2) + (Math.random() - .5) * .8, .35 + Math.random() * .5, .03 + Math.random() * .05]); }
    if(Math.abs(s.left) > 1.2 && Math.random() < STEP * 50){ const side = Math.sign(s.left), p = toWorld(-side * .5, Math.random() * 1.4 - .6); dust.push([p[0], s.hM + .05, p[1], -side * cs * 1.5 + s.vx * .3, .6 + Math.random(), side * sn * 1.5 + s.vz * .3, .3 + Math.random() * .4, .03 + Math.random() * .04]); } }
}
const dust = [], dbuf = gl.createBuffer(), DUST = Hy.program('attribute vec4 a; varying float h; void main(){ gl_Position = vec4(a.xy, 0., 1.); gl_PointSize = a.z; h = a.w; }', 'varying float h; uniform float day; void main(){ vec2 d = gl_PointCoord - .5; gl_FragColor = vec4(vec3(.93, .96, 1.) * day, h * smoothstep(.5, .15, length(d))); }', ['a']);
let lastSpray = 0;
function spray(){      // over the picture, before the colours (the skating's snow, made by the sled)
  const now = performance.now() / 1000, dt = Math.min(.1, now - lastSpray); lastSpray = now;
  for(let q = dust.length - 1; q >= 0; q--){ const d = dust[q]; d[6] -= dt; if(d[6] <= 0){ dust.splice(q, 1); continue; } d[4] -= 6 * dt; const f = 1 - 2.2 * dt; d[3] *= f; d[5] *= f; d[0] += d[3] * dt; d[1] = Math.max(d[1] + d[4] * dt, Hy.height(d[0], d[2])); d[2] += d[5] * dt; }
  if(!dust.length) return; const [X0, Y0, PW, PH] = Hy.view, v = []; for(const d of dust){ const c = Hy.camAt(d[0], d[1], d[2]); if(c[2] > .4) v.push((c[0] - X0) / PW * 2 - 1, (c[1] - Y0) / PH * 2 - 1, clamp(d[7] * 350 / c[2], 1, 16), clamp(d[6] * 2, 0, .75)); } if(!v.length) return;
  gl.useProgram(DUST.p); gl.uniform1f(DUST.day, Hy.SC.day ?? 1); gl.bindBuffer(gl.ARRAY_BUFFER, dbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.drawArrays(gl.POINTS, 0, v.length / 4); gl.disable(gl.BLEND);
}

// ---- the engine: the ride's three loops (idle, mid, high), crossfaded and pitched by the revs as there, quieter than in the ride
const SND = {}; let loops = null;
async function sounds(){ const info = await (await fetch(BASE + 'sounds.json')).json(); for(const n of ['idle', 'mid', 'high']) SND[n] = {bytes:await (await fetch(BASE + n + '.wav')).arrayBuffer(), vol:info[n][1], rpm:info[n][2]}; }
async function startSound(){
  Hy.listen(); const ears = Hy.ears, master = Hy.master; if(!ears || !master || loops) return; loops = [];
  for(const n of ['idle', 'mid', 'high']){ SND[n].buf ??= await ears.decodeAudioData(SND[n].bytes.slice(0)); if(!Sled.on){ stopSound(); return; } const src = ears.createBufferSource(), g = ears.createGain(); src.buffer = SND[n].buf; src.loop = true; g.gain.value = 0; src.connect(g).connect(master); src.start(0, Math.random() * src.buffer.duration); loops.push({src, g, n}); }
}
function stopSound(){ if(!loops) return; const t = Hy.ears.currentTime; for(const e of loops){ e.g.gain.setTargetAtTime(0, t, .08); e.src.stop(t + .5); } loops = null; }
const LOUD = .45;
function sound(){ if(!loops?.length || loops.length < 3) return; const t = Hy.ears.currentTime, r = s.rpm, w = [clamp(1 - (r - 1700) / 1900, 0, 1), clamp(Math.min((r - 2200) / 2400, (7900 - r) / 2200), 0, 1), clamp((r - 5000) / 2300, 0, 1)], sum = w[0] + w[1] + w[2] || 1;
  loops.forEach((e, i) => { e.src.playbackRate.setTargetAtTime(clamp(r / SND[e.n].rpm, .6, 1.5), t, .04); e.g.gain.setTargetAtTime(Math.sqrt(w[i] / sum) * SND[e.n].vol * LOUD * (.75 + .25 * inp.throttle), t, .05); }); }

// ---- on and off, right where he stands
const cuts = [];
function cut(k){ cuts.push({t:stats.t, k, x:+s.x.toFixed(2), z:+s.z.toFixed(2), v:+Math.hypot(s.vx, s.vz).toFixed(2), yaw:+s.yaw.toFixed(3)}); }
let poke = 0; const idle = () => Math.hypot(s.vx, s.vz) < .02 && !inp.throttle && !inp.brake && s.air <= 0 && Math.abs(s.vy) < .02 && Math.abs(s.pv) < .02 && !dust.length && !Hy.keys.size && !Hy.held;
const Sled = {on:false, get hint(){ return matchMedia('(hover:none)').matches ? 'Hold to go, a side to turn, the bottom to brake.' : 'W goes, S brakes, A and D steer. F to get off.'; }, slim:false, ghost:false, cap:null, input:null, s, stats, cuts, dust, hits, step, pose, draw, spray, cut, idle, tap(){}, load,
  async toggle(){ if(this.on) return this.off(); if(!Hy.DEBUG && !near()) return; try { await load(); } catch(e){ console.warn(e); Hy.passing('The snowmobile didn’t load.'); return; } this.mount(); },
  mount(){ clearInterval(poke); poke = setInterval(() => { const g = pad(); if(Sled.input || Sled.fake || g && (g.buttons.some(b => b.pressed) || g.axes.some(a => Math.abs(a) > .3))) Hy.wake(); }, 100);      /* the engine sleeps when nothing moves and wakes on keys and fingers; a pad's triggers (and the tests) wake it here */
    const back = Hy.parked && near(); Object.assign(s, back ? {w:0, vx:0, vz:0, steer:0, lean:0, air:0, rpm:1600} : {x:me.x, z:me.z, yaw:me.yaw, w:0, vx:0, vz:0, steer:0, lean:0, pitch:0, pv:0, roll:0, rv:0, air:0, rpm:1600}); s.hM = ground(0, 0); s.y = s.hM + L0 - G / K; acc = 0; shove = out = 0; Object.assign(me, {path:null, goal:null, errand:null, script:null});
    this.on = true; Hy.parked = null; Hy.ride = this; Hy.fps = 30; face(); startSound().catch(e => console.warn(e)); if(!told){ told = true; Hy.passing(this.hint); } Hy.pose(0); Hy.draw(); Hy.wake(); },
  off(){ s.vx = s.vz = s.w = 0; s.steer = s.lean = 0; Hy.pose(0); this.on = false; clearInterval(poke); Hy.ride = null; Hy.fps = 20; stopSound(); const p = toWorld(1.0, .1), q = toWorld(-1.0, .1), [x, z] = Hy.nearest(...(Hy.kindAt(...p) ? p : Hy.kindAt(...q) ? q : p)) || [s.x, s.z]; Hy.parked = {x:s.x, z:s.z, yaw:s.yaw, draw:(u, mirror) => draw(u, null, mirror)}; Hy.mark(s.x, s.z, s.yaw, 95, 1.05, .40);
    Object.assign(me, {x, z, y:Hy.height(x, z), yaw:s.yaw, want:s.yaw, vx:0, vz:0, sp:0, spin:0, look:0, path:null, goal:null, errand:null, script:null, down:0}); Hy.standStill(); Hy.pose(0); Hy.draw(); Hy.wake(); face(); },
  bench(n){ const t = performance.now(), b = new Uint8Array(4); for(let i = 0; i < n; i++){ Hy.pose(.033); Hy.draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); } return (performance.now() - t) / n; },
  get kmh(){ return Math.hypot(s.vx, s.vz) * 3.6; }, get loops(){ return loops; }, sound};
window.__sled = Sled;

// ---- the button (debug only), and a small readout of speed and frame while riding.
const css = '#sled{flex:none;min-height:40px;padding:4px 12px;display:flex;align-items:center;color:var(--cream);font:inherit;background:rgb(14 7 3/.8);border:2px solid;border-color:#855733 #1a0d06 #2a170b #9a6740;border-radius:4px}#sled[hidden]{display:none}#sled:hover{border-color:var(--glow);color:var(--glow)}#sled:focus-visible{outline:3px solid var(--glow);outline-offset:2px}#sled[aria-pressed=true]{background:#a8641c;border-color:var(--glow)}#sledhud{position:absolute;left:8px;top:52px;padding:2px 6px;font:13px/1.3 monospace;color:#f4ecd8;background:rgb(14 7 3/.6);border-radius:3px;pointer-events:none;white-space:pre}#sledhud[hidden]{display:none}@media(max-height:480px){#sled{min-height:34px}}';
document.head.append(Object.assign(document.createElement('style'), {textContent:css}));
const b = Object.assign(document.createElement('button'), {id:'sled', type:'button', textContent:'Snowmobile', hidden:true}), hd = Object.assign(document.createElement('div'), {id:'sledhud', hidden:true});
hd.setAttribute('aria-hidden', 'true'); $('spots').before(b); if(Hy.DEBUG) $('stage').append(hd); b.onclick = () => Sled.toggle(); let told = false, shove = 0, stall = 0, out = 0;
const near = () => Hy.parked && Math.hypot(me.x - s.x, me.z - s.z) < 2.8;
function face(){ const on = Sled.on, n = near(); b.textContent = on ? 'Walk' : n ? 'Ride' : 'Snowmobile'; b.hidden = !on && !n && !Hy.DEBUG; b.setAttribute('aria-label', on ? 'Get off the snowmobile' : 'Get on the snowmobile'); hd.hidden = !on; } face(); setInterval(face, 300);
addEventListener('keydown', e => { if(e.code === 'KeyF' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && Hy.mode === 'walk'){ e.preventDefault(); Sled.toggle(); } });
const parking = () => (Hy.SC.sled.bar || []).some(([a, b], i, B) => { const [p, q] = Array.isArray(a) ? [a, b] : [B[0], B[1]]; const l = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 || 1, t = clamp(((s.x - p[0]) * (q[0] - p[0]) + (s.z - p[1]) * (q[1] - p[1])) / l, 0, 1); return Math.hypot(s.x - p[0] - (q[0] - p[0]) * t, s.z - p[1] - (q[1] - p[1]) * t) < 8; });      // close enough to the barrier to leave it there
function limits(dt){      // pushing on against the barrier he gets off by himself; riding on out of the scene's way in leads back to the ride
  const nose = toWorld(0, 1.45), stands = Math.hypot(s.vx, s.vz) < .5 && inp.throttle > .2, stopped = stands && (parking() || Hy.past(...nose) || Hy.past(...toWorld(.45, 1.2)) || Hy.past(...toWorld(-.45, 1.2))); shove = stopped ? shove + dt : 0; if(shove > .9){ shove = 0; Sled.off(); Hy.passing('That’s as far as it goes. I’ll leave it here.'); return; }
  stall = stands && !stopped ? stall + dt : 0; if(stall > 1.2){ stall = -6; Hy.passing('Stuck. Back up a bit.'); }      // against a tree somewhere else
  for(const [k, x] of Object.entries(Hy.SC.exits || {})) if(new URLSearchParams(location.search).get('from') === x.only && Hy.inside(x.zone, s.x, s.z) && Math.sin(s.yaw) * Math.sin(x.out) + Math.cos(s.yaw) * Math.cos(x.out) > .5 && inp.throttle > .1){ out += dt; if(out > .15){ out = -99; Hy.goOut(k); } }
}
let hudAt = 0; function hud(){ sound(); const t = performance.now(); if(t - hudAt < 200) return; hudAt = t; hd.textContent = `${(Math.hypot(s.vx, s.vz) * 3.6).toFixed(0).padStart(2)} km/h  ${Hy.cam.k}${s.air > 0 ? '  air' : ''}`; }
if(Hy.BYSLED) load().then(() => { Sled.mount(); Hy.fade(1, .5); }, e => { console.warn(e); Hy.fade(1, .5); });
})();
