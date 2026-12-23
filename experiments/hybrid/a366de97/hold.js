// One arm holding something out in front of him, by itself: no page, no picture, no other file. The walk goes on underneath: only upper arm, forearm and hand are answered for here.
// makeHold({bones, parent, head}, {side:'R', ...}) for any rig whose arm hangs from shoulder, elbow and wrist in a rest pose with every bone unturned, he facing +z, y up (the walker's and the rider's).
//   step(dt, {up, yaw, body, pitch, gait}): once a picture. up: held out or not; yaw, body: where to point and where he faces, both in the world; pitch: up from level; gait -1..1: which foot is ahead, for the sway
//   bone(b, H, R): from the skinning loop, for every bone in turn, once its joint's place H (3 a bone) and its turn R (row by row, 9 a bone) are known; it answers for three of them and leaves the rest
//   grip, axis: where the fist closes and which way the thing points, in the rest pose: fix the thing to the hand with these and it always points where the hand does. w: 0 at his side .. 1 held out
'use strict';
function makeHold(rig, set = {}){
  const o = {side:'R', wrist:[.02, -.285, .255], pole:[.62, -.72, -.30], tilt:.26, left:.32, right:.62, bend:.75, reach:.075, rise:.42, ...set}, m = o.side === 'R' ? -1 : 1;      // wrist: from the shoulder, out, up, ahead; pole: where the elbow goes; tilt: how the thing lies in the fist; left, right: how far across and out he points without turning; bend: the most a wrist bends
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = a => mul(a, 1 / (Math.hypot(...a) || 1)), lim = (v, a, b) => Math.min(b, Math.max(a, v)), turn = a => Math.atan2(Math.sin(a), Math.cos(a)), part = (v, n) => unit(sub(v, mul(n, dot(v, n))));
  const [U, F, D] = ['uarm', 'farm', 'hand'].map(n => rig.bones.indexOf(n + o.side)), at = b => [rig.head[b * 3], rig.head[b * 3 + 1], rig.head[b * 3 + 2]], u0 = sub(at(F), at(U)), f0 = sub(at(D), at(F)), l1 = Math.hypot(...u0), l2 = Math.hypot(...f0);
  const du = unit(u0), df = unit(f0), Z = part([0, 0, 1], df), grip = add(at(D), mul(df, o.reach)), axis = add(mul(df, Math.cos(o.tilt)), mul(Z, Math.sin(o.tilt)));      // the thumb is on the front of a hanging hand, on top of one held out
  // a turn that takes one pair of directions (along, and the hinge across it) to another, row by row
  const frame = (a, h) => { const c = cross(a, h); return [a, h, c]; }, to = (A, B) => { const r = []; for(let i = 0; i < 3; i++) for(let j = 0; j < 3; j++) r.push(A[0][i] * B[0][j] + A[1][i] * B[1][j] + A[2][i] * B[2][j]); return r; };
  const hinge = d => unit(cross(d, [0, 0, 1])), RU = frame(du, hinge(du)), RF = frame(df, hinge(df)), RD = frame(axis, hinge(df)), apply = (r, v) => [r[0] * v[0] + r[1] * v[1] + r[2] * v[2], r[3] * v[0] + r[4] * v[1] + r[5] * v[2], r[6] * v[0] + r[7] * v[1] + r[8] * v[2]];
  function quat(r){ const t = r[0] + r[4] + r[8]; let q; if(t > 0){ const s = Math.sqrt(t + 1) * 2; q = [(r[7] - r[5]) / s, (r[2] - r[6]) / s, (r[3] - r[1]) / s, s / 4]; } else if(r[0] > r[4] && r[0] > r[8]){ const s = Math.sqrt(1 + r[0] - r[4] - r[8]) * 2; q = [s / 4, (r[1] + r[3]) / s, (r[2] + r[6]) / s, (r[7] - r[5]) / s]; } else if(r[4] > r[8]){ const s = Math.sqrt(1 + r[4] - r[0] - r[8]) * 2; q = [(r[1] + r[3]) / s, s / 4, (r[5] + r[7]) / s, (r[2] - r[6]) / s]; } else { const s = Math.sqrt(1 + r[8] - r[0] - r[4]) * 2; q = [(r[2] + r[6]) / s, (r[5] + r[7]) / s, s / 4, (r[3] - r[1]) / s]; } const l = Math.hypot(...q); return q.map(v => v / l); }
  const mat = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)];
  function between(A, B, t){ if(t >= 1) return B; const a = quat(A); let b = quat(B), d = a.reduce((s, v, i) => s + v * b[i], 0); if(d < 0){ d = -d; b = b.map(v => -v); } let p = 1 - t, q = t; if(d < .9995){ const h = Math.acos(d), s = Math.sin(h); p = Math.sin(p * h) / s; q = Math.sin(q * h) / s; } const c = a.map((v, i) => v * p + b[i] * q), l = Math.hypot(...c); return mat(c.map(v => v / l)); }
  // everything that moves is on a spring without bounce, so nothing jumps
  const spring = (v, rate) => ({v, s:0, go(goal, dt){ const x = this.v - goal, e = Math.exp(-rate * dt), k = this.s + rate * x; this.v = goal + (x + k * dt) * e; this.s = (this.s - rate * k * dt) * e; return this.v; }});
  const yaw = spring(0, 11), pitch = spring(-.16, 8), gait = spring(0, 9), up = spring(0, 7); let body = 0, T = null;
  function step(dt, q){
    if(body !== q.body) body = q.body; const goal = yaw.v + turn(q.yaw - yaw.v); yaw.go(goal, dt); let r = turn(yaw.v - body); const a = m < 0 ? -o.right : -o.left, b = m < 0 ? o.left : o.right; if(r < a || r > b){ r = lim(r, a, b); yaw.v = body + r; yaw.s = 0; }
    pitch.go(q.pitch, dt); gait.go(q.gait || 0, dt); up.go(q.up ? 1 : 0, dt); if(!q.up && up.v < .004){ up.v = up.s = 0; } const g = gait.v, w = lim(up.v, 0, 1); api.w = w > .996 ? 1 : w * w * (3 - 2 * w); api.still = Math.abs(yaw.s) + Math.abs(pitch.s) + Math.abs(gait.s) + Math.abs(up.s) < .01;
    const y = r + .045 * g, p = pitch.v + .03 * (g * g - .4), c = Math.cos(y), s = Math.sin(y); api.aim = [s * Math.cos(p), Math.sin(p), c * Math.cos(p)];
    const k = r * .55, x = m * o.wrist[0] + .012 * g, z = o.wrist[2]; T = [x * Math.cos(k) + z * Math.sin(k), o.wrist[1] + o.rise * (p + .16) * .4 + .010 * (g * g - .4), z * Math.cos(k) - x * Math.sin(k)];
  }
  let ru, rf, rh;
  function bone(b, H, R){
    if(!(api.w > 0) || b !== U && b !== F && b !== D) return;
    if(b === U){      // two bones of known length from the shoulder to where the wrist has to be; the elbow goes down, out and a little back
      const L = lim(Math.hypot(...T), Math.abs(l1 - l2) + .02, (l1 + l2) * .985), n = unit(T), a = Math.acos(lim((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1)), e = part([m * o.pole[0], o.pole[1], o.pole[2]], n), u = add(mul(n, Math.cos(a)), mul(e, Math.sin(a))), f = unit(sub(mul(n, L), mul(u, l1))), h = unit(cross(u, f));
      ru = to(frame(u, h), RU); rf = to(frame(f, h), RF); const flat = to(frame(f, h), frame(df, hinge(df))), hold = to(frame(api.aim, part(h, api.aim)), RD), w = Math.acos(lim(dot(apply(hold, df), f), -1, 1)); rh = w > o.bend ? between(flat, hold, o.bend / w) : hold; api.wrist = w; api.elbow = Math.acos(lim(dot(u, f), -1, 1)); api.twist = Math.acos(lim(dot(apply(rh, hinge(df)), h), -1, 1));
    }
    const N = b === U ? ru : b === F ? rf : rh, i = b * 9; R.set(api.w < 1 ? between(Array.from(R.slice(i, i + 9)), N, api.w) : N, i);
  }
  const api = {step, bone, grip, axis, side:o.side, w:0, still:true, aim:[0, 0, 1], wrist:0, elbow:0, twist:0}; return api;
}
