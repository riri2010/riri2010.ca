// Skating, and nothing else: no page, no drawing, no sound. Metres, seconds, radians; x east, z south, yaw 0 looks along +z (the ride's and the walk's own axes).
//   const k = Skate.make({x, z, yaw}); each step: Skate.step(k, dt, input, world)
// input: {dir:[dx, dz] | null}   where he should go, in the world, its length up to 1 (a thumb, held): he turns that way in an arc and pushes. null: he glides
//        {cap, back}   with dir: how fast to go at most (a near finger means tight, slow turns), and whether a hockey stop is wanted when it's far behind him
//        {steer:-1..1, push:0..1, stop:0..1}   the ride's keys: lean left (-1) or right (+1), push off, hockey stop. Either kind, or both
// world: {kind(x, z)}   0 can't go there, 1 a drift or a bank, 2 bare ice, 3 ice with a skin of snow     {deep(x, z)} how deep the snow is, metres (optional)
//        {room}   optional: how far the middle of this ice is from its edge, metres; he keeps his speed to suit it (3 m: about 10 km/h; over 8 m: no limit)
//        {edge(x, z)}   optional: [metres to the edge of the ice, and the way to it (dx, dz)]. Near it he leans away and follows it round by himself, and never runs into it fast. Small loose drifts shouldn't count: those may catch a blade
// What comes out, in k: x z yaw vx vz v; for the body: lean (radians, + right), push (-1 right leg .. +1 left leg), stop (0..1), glide (0 standing .. 1), down (s left of a fall), stumble (s left), crouch (0..1)
//   k.cuts: what the blades did this step, for whoever draws: [x0, z0, x1, z1, how hard 0..1, 'line' | 'scrape']; k.spray: [x, z, vx, vz, how much] or null; k.event: 'push' | 'stop' | 'catch' | 'fall' | 'drift' | 'shore' | null
'use strict';
const Skate = (() => {
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), G = 9.8;
const P = {top:7.6, push:4.3, beat:.9, rub:.13, air:.0065, skin:.35, edge:4.1, quick:2.7, halt:6.2, swing:9,       // top speed 6.9 m/s = 25 km/h; edge: how hard the blades can hold sideways, m/s2; quick: how fast he can turn on the spot, rad/s
  snowRub:1.5, snowAir:.28, wade:1.0, trip:2.6, tumble:5.2, stance:.105, blade:.14};
const mixTo = (a, b, t) => a + (b - a) * t;
const make = o => ({x:0, z:0, yaw:0, vx:0, vz:0, v:0, w:0, lean:0, push:0, stop:0, glide:0, crouch:0, down:0, stumble:0, stroke:0, side:1, brace:0, turning:0, feet:[null, null], cuts:[], spray:null, event:null, was:2, round:0, ...o});
function step(k, dt, inp, world){
  k.cuts = []; k.spray = k.event = null; let kind = world.kind(k.x, k.z); const deep = kind === 1 ? (world.deep ? world.deep(k.x, k.z) : .12) : 0;
  let over = 0, v = Math.hypot(k.vx, k.vz), push = inp.push || 0, stop = inp.stop || 0, steer = inp.steer || 0, rate = 0; const F0 = [Math.sin(k.yaw), Math.cos(k.yaw)]; let vf = k.vx * F0[0] + k.vz * F0[1];
  if(k.down > 0){ k.down -= dt; push = steer = 0; stop = 0; k.brace = 0; }
  if(k.stumble > 0){ k.stumble -= dt; push *= .2; steer *= .4; }
  const slow = clamp(1 - v / 3, 0, 1), most = Math.min(P.quick, P.edge / Math.max(v, .6));      // the faster, the wider the arc
  if(inp.dir && k.down <= 0){
    const w = Math.min(1, Math.hypot(...inp.dir)), d = turn(k.yaw, Math.atan2(inp.dir[0], inp.dir[1])), ad = Math.abs(d);
    if(k.brace > 0 || (inp.back && ad > 2.3 && v > 3.2)) { k.brace = v > .8 ? .2 : 0; stop = Math.max(stop, 1); }      // told to go far back the way he came, at speed: a hockey stop first, then off again
    else { const way = ad > 2.6 && Math.abs(k.w) > .3 ? Math.sign(k.w) : Math.sign(d); rate = clamp(way * ad * 3.4, -most, most); const cap = inp.cap ?? 9; over = clamp(v - cap, 0, 2) * clamp(ad * 1.3, 0, 1); push = v > cap ? 0 : Math.max(push, w * clamp(1.6 - ad * .6, .15, 1)); }      // once he's turning he keeps turning the same way
  }
  if(steer) rate = -steer * Math.min(P.quick * .8, P.edge / Math.max(v, 1.3));
  if(k.brace > 0) k.brace -= dt;
  if(world.room && v > world.room * .95) push = 0;      // on a small pond nobody goes flat out
  let near = 0; if(world.edge && kind !== 1 && k.down <= 0 && v > .3){      // the edge ahead: just enough of a curve to come out alongside it, and some speed off if that's not enough
    const [d, ex, ez] = world.edge(k.x, k.z), into = clamp((k.vx * ex + k.vz * ez) / v, 0, 1), need = v * v * (1 - Math.sqrt(1 - into * into)) / Math.max(.12, d - .8);
    if(need > .9 || (d < .8 && into > .02)){ if(!k.round){ const t = turn(k.yaw, Math.atan2(ez, -ex)); k.round = Math.abs(turn(k.yaw, Math.atan2(-ez, ex))) < Math.abs(t) ? Math.sign(turn(k.yaw, Math.atan2(-ez, ex))) : Math.sign(t); }
      const hard = Math.min(P.quick * 1.3, Math.min(7.5, Math.max(need * 1.7, d < .8 ? 2 : 0)) / Math.max(v, .6)); rate = mixTo(rate, k.round * hard, clamp((need - .9) / 1.0 + (d < .8 ? .6 : 0), 0, 1)); near = clamp((need - 6) / 6, 0, 1); }
    else k.round = 0; } else k.round = 0;
  k.w += (rate - k.w) * Math.min(1, dt * P.swing); if(stop > .3 && v > .4) k.w *= Math.exp(-dt * 8);
  k.yaw = turn(0, k.yaw + k.w * dt);
  // he goes where his blades point; whatever is sideways to them bites and dies, and turns into going forward
  const F = [Math.sin(k.yaw), Math.cos(k.yaw)], S = [F[1], -F[0]]; vf = k.vx * F[0] + k.vz * F[1]; let vs = k.vx * S[0] + k.vz * S[1];
  if(kind === 1){      // snow: it drags, and it grabs a blade that comes in fast
    if(k.was !== 1){ if(v > P.tumble && deep > .07 && k.down <= 0){ k.down = 1.9; k.event = 'fall'; } else if(v > P.trip && deep > .035 && k.down <= 0){ k.stumble = .7; k.event = 'catch'; vf *= .72; vs *= .5; } else k.event = 'drift'; }
    const d = (P.snowRub + P.snowAir * vf * vf) * clamp(deep / .10, .35, 1.4) * dt; vf -= Math.sign(vf) * Math.min(Math.abs(vf), d); vs *= Math.exp(-dt * 9);
    if(push > .1 && vf < P.wade * clamp(1.25 - deep * 2, .5, 1.2)) vf += push * (P.push + P.snowRub * 1.3) * dt; k.stroke += dt * .9 * (push > .1); }
  else {
    const kept = vs * Math.exp(-(stop > .3 ? 2.2 : 12) * dt); if(stop <= .3 && k.down <= 0) vf = (vf < 0 ? -1 : 1) * Math.sqrt(vf * vf + (vs * vs - kept * kept) * .985); vs = kept;
    const on = push > .1 && stop < .3 && k.down <= 0; if(on){ const b = k.stroke; k.stroke += dt / P.beat * (1 + .25 * slow); if(Math.floor(b) !== Math.floor(k.stroke)) k.event = 'push'; } else k.stroke = Math.floor(k.stroke) + (k.stroke % 1 > .62 || k.stroke % 1 < .02 ? 0 : Math.min(.999, k.stroke % 1 + dt / P.beat));      // finishes the stroke he's in
    const beat = .35 + .65 * Math.sin(Math.min(1, k.stroke % 1 / .62) * Math.PI); if(on && vf < P.top) vf += P.push * push * Math.max(0, beat) * (1 - (Math.max(0, vf) / P.top) ** 1.6) * dt;
    if(stop > .3 && k.down <= 0 && v > .05){ const all = Math.hypot(vf, vs), s = Math.max(0, all - P.halt * stop * dt) / (all || 1); if(k.stop < .15 && all > 1.6) k.event = 'stop'; vf *= s; vs *= s; }
    if(near > 0) vf -= Math.sign(vf) * Math.min(Math.abs(vf) * .5, 6 * near * dt);
    const rub = (k.down > 0 ? 1.5 : P.rub + (kind === 3 ? P.skin : 0) + P.air * vf * vf + over * 2.4 + Math.abs(k.w * vf) * .012) * dt; vf -= Math.sign(vf) * Math.min(Math.abs(vf), rub);
  }
  k.was = kind; k.vx = F[0] * vf + S[0] * vs; k.vz = F[1] * vf + S[1] * vs;
  let x = k.x + k.vx * dt, z = k.z + k.vz * dt;
  if(!world.kind(x, z)){ k.event = 'shore'; if(world.kind(x, k.z)){ z = k.z; k.vz = 0; k.vx *= .96; } else if(world.kind(k.x, z)){ x = k.x; k.vx = 0; k.vz *= .96; } else { x = k.x; z = k.z; k.vx = k.vz = 0; } }
  k.x = x; k.z = z; v = k.v = Math.hypot(k.vx, k.vz);
  // the body
  const ease = r => 1 - Math.exp(-dt * r), to = (n, a, r) => { k[n] += (a - k[n]) * ease(r); };
  const st = k.stroke % 1, leg = Math.floor(k.stroke) % 2 ? -1 : 1, str = st < .001 ? 0 : Math.max(0, Math.sin(Math.min(1, st / .82) * Math.PI));
  to('push', kind === 1 || stop > .3 ? 0 : leg * str, 16); to('stop', stop > .3 && v > .3 && k.down <= 0 ? 1 : 0, stop > .3 ? 11 : 6); to('lean', clamp(-Math.atan(k.w * vf / G) * .95, -.5, .5), 7); to('glide', clamp(v / 1.6, 0, 1), 6); to('crouch', clamp((v - 3) / 4, 0, 1) * .6 + Math.min(.4, Math.abs(k.lean)), 4);
  // the blades: where each one is now, and the line it has just cut
  const out = [1, -1].map(s => { const mine = k.push * s > .12 && k.stop < .3 ? k.push * s : 0; return {s, x:k.x + S[0] * s * (P.stance + .34 * mine) - F[0] * .30 * mine, z:k.z + S[1] * s * (P.stance + .34 * mine) - F[1] * .30 * mine, mine}; });
  const bare = kind === 2 || kind === 3; out.forEach((f, i) => { const o = k.feet[i];
    if(o && bare && k.down <= 0 && Math.hypot(f.x - o[0], f.z - o[1]) < .8 && v > .06){
      if(k.stop > .35 && v > .3) k.cuts.push([o[0], o[1], f.x, f.z, clamp(v / 4, .25, 1), 'scrape']);
      else { const lifted = k.push * f.s < -.45 ? 0 : 1, inside = k.lean * f.s < 0 ? 1 : .72;      // the leg he isn't on is off the ice while the other pushes back
        const hard = (.34 + Math.abs(k.lean) * 1.1 + f.mine * .45) * inside; if(!(Math.abs(k.push) > .45 && !f.mine && lifted === 0)) k.cuts.push([o[0], o[1], f.x, f.z, clamp(hard, .2, 1), 'line']); } }
    k.feet[i] = [f.x, f.z]; });
  if(k.stop > .4 && v > 1.2) k.spray = [k.x, k.z, k.vx, k.vz, clamp(v / 5, .2, 1)]; else if(k.event === 'catch' || k.event === 'fall') k.spray = [k.x, k.z, k.vx, k.vz, .8];
  return k;
}
return {make, step, P};
})();
if(typeof module === 'object') module.exports = Skate;
