// The light he carries after dark, laid over a scene's pictures as he moves. Two ways to use it:
// over(film): the scene has pictures for after dark. They stay exactly as they are, and what his light adds comes on top. What colour everything is, is known from the picture under a grey sky (cam.B, made with the film look given here).
// test() (?debug=1&tod=night&lamp=1): it has none, so the day's picture is put under night's light first.
// Every point is put back into the light it had (the film look undone), given the lamp's: a cone with falloff, on a surface whose slope comes from the depth picture, shadowed by stepping through the depth toward the lamp. Then through the film, and the 256 colours last, as ever.
'use strict';
const Lamp = (() => {
const NIGHT = [.040, .055, .095], WARM = [1, .84, .60], S = {on:true, shadows:true, get carry(){ return HOLD?.has ? 'flashlight' : null; }, set carry(k){ if(HOLD) HOLD.has = k === 'flashlight'; wake(); }};
// a film look: forwards for one colour, and undone for greys (which light gives each brightness)
function look(pic_){
  const c = Object.assign(document.createElement('canvas'), {width:576, height:24}), g = c.getContext('2d'); g.drawImage(pic_, 0, 0); const px = g.getImageData(0, 0, 576, 24).data;
  const film = l => { const e = l.map(v => clamp((Math.log2(Math.max(v, 1e-6)) + 11) / 16, 0, 1) * 23), i = e.map(v => Math.min(22, Math.floor(v))), f = e.map((v, k) => v - i[k]), o = [0, 0, 0]; for(let n = 0; n < 8; n++){ const d = [n & 1, n >> 1 & 1, n >> 2], w = d.reduce((a, v, k) => a * (v ? f[k] : 1 - f[k]), 1), p = ((i[1] + d[1]) * 576 + (i[2] + d[2]) * 24 + i[0] + d[0]) * 4; for(let k = 0; k < 3; k++) o[k] += px[p + k] * w; } return o; };
  const undo = new Uint8Array(256 * 4); let k = -11; for(let v = 0; v < 256; v++){ while(k < 5 && film([2 ** k, 2 ** k, 2 ** k])[1] < v) k += .01; const q = Math.round(clamp((k + 11) / 16, 0, 1) * 65535); undo.set([q >> 8, q & 255, 0, 255], v * 4); } return {film, undo:fill(texture(), 256, 1, undo)};
}
const HERE = look(FILMPIC); let DAY = HERE, over = false;
const FILM_ = `uniform sampler2D L; vec3 film(vec3 c){ c = clamp((log2(max(c, vec3(1e-6))) + 11.) / 16., 0., 1.) * 23.; float b = floor(min(c.b, 22.)); vec2 p = vec2(c.r + .5, c.g + .5); vec3 lo = texture2D(L, (p + vec2(b * 24., 0.)) / vec2(576., 24.)).rgb, hi = texture2D(L, (p + vec2(b * 24. + 24., 0.)) / vec2(576., 24.)).rgb; return mix(lo, hi, c.b - b); }\n`;
const PLACE = DEPTH + `uniform vec3 E, cR, cU, cF; uniform vec2 ct, cs; const vec2 px = vec2(1. / 640., 1. / 350.);
float deep(vec2 uv){ vec3 n = texture2D(D, uv * vec2(1., .5)).rgb; return n.b >= .5 ? far_(n) : far_(texture2D(D, uv * vec2(1., .5) + vec2(0., .5)).rgb); }
vec3 place(vec2 uv, float z){ return E + (cF + cR * ((uv.x * 2. - 1.) + cs.x) * ct.x + cU * ((1. - uv.y * 2.) + cs.y) * ct.y) * z; }\n`;
// 1. the slopes, once for each frame: which way every point faces, averaged with the neighbours on the same thing
const SLOPES = program(FULLSCREEN, PLACE + `vec3 slope(vec2 uv, float z){ vec3 w = place(uv, z); vec2 a = vec2(2., 0.) * px, b = vec2(0., 2.) * px; float l = deep(uv - a), r = deep(uv + a), u = deep(uv - b), d = deep(uv + b);
  vec3 dx = abs(l - z) < abs(r - z) ? w - place(uv - a, l) : place(uv + a, r) - w, dy = abs(u - z) < abs(d - z) ? w - place(uv - b, u) : place(uv + b, d) - w, n = normalize(cross(dy, dx)); return dot(n, w - E) > 0. ? -n : n; }
void main(){ vec2 uv = gl_FragCoord.xy / vec2(640., 350.); float z = deep(uv); vec3 s = vec3(0.); for(int j = -2; j <= 2; j++) for(int i = -2; i <= 2; i++){ vec2 v = uv + vec2(i, j) * 1.5 * px; float q = deep(v), k = exp(-float(i * i + j * j) * .22) * step(abs(q - z), .03 * z + .05); s += slope(v, q) * k; } gl_FragColor = vec4(normalize(s) * .5 + .5, 1.); }`, ['a']);
// 2. how much of the lamp reaches every point: the beam, brightest in the middle and soft at its edge, less with distance, shadowed by whatever the depth picture shows between; and a faint glow round him from the snow
const REACH = program(FULLSCREEN, PLACE + `uniform sampler2D N; uniform vec3 at, dir, him; uniform vec2 cone; uniform mat4 VP; uniform float power, edge, glow, shadows;
void main(){ vec2 uv = gl_FragCoord.xy / vec2(640., 350.); float z = deep(uv); vec3 w = place(uv, z), n = texture2D(N, uv).rgb * 2. - 1.; vec3 to = at - w; float d = length(to); to /= d; float in_ = clamp((dot(-to, dir) - cone.x) / (cone.y - cone.x), 0., 1.), l = 0.; in_ = in_ * in_ * (3. - 2. * in_); in_ *= .35 + .65 * in_; in_ *= 1. - smoothstep(edge - 4.5, edge - .8, z);
  if(in_ > .001){ float face = clamp(dot(n, to) * .8 + .2, 0., 1.), open = 1.;
    if(shadows > .5){ float j = fract(dot(floor(gl_FragCoord.xy), vec2(.7548, .5698))), block = 0.; for(int i = 0; i < 20; i++){ float s = (float(i) + j) / 20.; s *= s; vec3 q = w + n * (.05 + .006 * z) + to * (.10 + s * (d - .5)); vec4 h = VP * vec4(q, 1.); vec2 v = h.xy / h.w * .5 + .5; v.y = 1. - v.y; if(h.w < .3 || v.x < 0. || v.x > 1. || v.y < 0. || v.y > 1.) continue; float g = h.w - deep(v); block += smoothstep(.08 + .014 * h.w, .16 + .028 * h.w, g) * step(g, 1.3); } open = 1. - clamp(block / 1.8, 0., 1.) * .93; }
    l = power * in_ * face * open / (9. + d * d * .42); }
  vec3 a = him - w; float e = dot(a, a); l += glow * (.45 + .55 * clamp(dot(n, normalize(a + vec3(0., .6, 0.))), 0., 1.)) / (1. + e * .20) * step(z, edge - .5);
  l = l / (1. + l * .30); gl_FragColor = vec4(sqrt(clamp(l / 4., 0., 1.)), 0., 0., 1.); }`, ['a']);
// 3. the picture: its colours under night's light and the lamp's. The lamp's part is averaged over the points round about that are as far away, which stills the twigs
const RELIT = program(FULLSCREEN, PLACE + FILM_ + `uniform sampler2D P, N, U, V, Q; uniform vec3 night, warm; uniform float over;
float un(sampler2D U, float v){ vec2 q = floor(texture2D(U, vec2((floor(v * 255. + .5) + .5) / 256., .5)).rg * 255. + .5); return exp2((q.x * 256. + q.y) / 65535. * 16. - 11.); }
void main(){ vec2 uv = gl_FragCoord.xy / vec2(640., 350.); float z = deep(uv); vec3 day = texture2D(P, uv).rgb, albedo = vec3(un(U, day.r), un(U, day.g), un(U, day.b)); float l = 0., k = 0.; for(int j = -2; j <= 2; j++) for(int i = -2; i <= 2; i++){ vec2 v = uv + vec2(i, j) * px; float q = texture2D(Q, v).r, m = exp(-float(i * i + j * j) * .28) * (.06 + step(abs(deep(v) - z), .05 * z + .08)); l += q * q * 4. * m; k += m; } l /= k;
  if(over > .5){ vec4 was = texture2D(N, uv); vec3 n = vec3(un(V, was.r), un(V, was.g), un(V, was.b)); gl_FragColor = vec4(clamp(was.rgb + film(n + albedo * warm * l) - film(n), 0., 1.), was.a); return; }
  float haze = z > 18. ? clamp((z - 18.) / 200., 0., .32) : 0.; gl_FragColor = vec4(film(albedo * (night + warm * l) + night * .25 * haze), 1.); }`, ['a']);
function test(){ SC.day = .16; if(SC.air) SC.air = {...SC.air, col:SC.air.col.map((v, i) => v * NIGHT[i])}; him = NIGHT.map(v => v * 1.6); tones(); }
let out = null, out2 = null, him = [1, 1, 1], K = null, wasAt = '', slopes = null, slopesOf = null, reach = null, settle = 0, fresh = true;
// The lights there are. What he carries is one of these by name (S.carry), so a light can be something he has or hasn't got; the sled brings its own. at: ahead, up; tilt: how far down it looks; cone: cosines of its edge and its middle
const LIGHTS = {sled:{at:[1.25, .78], tilt:-.12, cone:[.66, .985], power:150, glow:.045}, flashlight:{cone:[.54, .985], power:58, glow:.06}}, NONE = {at:[0, 1], tilt:0, cone:[.9, 1], power:0, glow:.02};
function lampAt(){
  const ride = RIDE?.on; if(!ride && HOLD?.shown) return {...LIGHTS.flashlight, power:LIGHTS.flashlight.power * (HOLD.up ? .35 + .65 * HOLD.w : HOLD.w), ...HOLD.lens()};
  const q = ride ? LIGHTS.sled : NONE, y = me.yaw, s = Math.sin(me.yaw), c = Math.cos(me.yaw); return {...q, at:[me.x + s * q.at[0], me.y + q.at[1], me.z + c * q.at[0]], dir:norm([Math.sin(y), q.tilt, Math.cos(y)])};
}
const edgeOf = c => c.edge ??= c.zone ? Math.max(...(c.zone.keep || c.zone.poly).flatMap(([x, z]) => [GR.y0, GR.y0 + GR.yr].map(y => dot([x - c.E[0], y - c.E[1], z - c.E[2]], c.F)))) + 4 : 999;
const frame_ = u => { for(const [n, v] of [['E', cam.E], ['cR', cam.R], ['cU', cam.U], ['cF', cam.F]]) gl.uniform3fv(u[n], v); gl.uniform2fv(u.ct, cam.t); gl.uniform2fv(u.cs, cam.s); gl.uniform2fv(u.dR, cam.dR); }, into = t => { gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.viewport(0, 0, W, H); };
function relight(plain_ = cam.P){      // [the picture, and what it is where he keeps the moon off], or nothing
  if(!S.on || over && !cam.B) return null; out ??= target(W, H, gl.NEAREST); slopes ??= target(W, H, gl.NEAREST); reach ??= target(W, H, gl.NEAREST); if(slopesOf !== cam.D){ slopesOf = cam.D; wasAt = ''; into(slopes); use(SLOPES, {D:cam.D}); frame_(SLOPES); cover(); }
  const q = lampAt(), k = [...q.at, ...q.dir, q.power, S.shadows, over && SKATING?.lines || 0].map(v => typeof v === 'number' ? v.toFixed(3) : v).join(); if(k !== wasAt){ settle = wasAt ? 7 : 1; fresh = !wasAt; } if(!settle) return [out.t, over && !cam.sunless ? out2.t : out.t]; settle--; wasAt = k;
  into(reach); if(!fresh){ gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, .45); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } fresh = false;      // each picture is laid half over the one before, so the shadows of thin twigs glide instead of flickering
  use(REACH, {D:cam.D, N:slopes.t}); let u = REACH; frame_(u); gl.uniform3fv(u.at, q.at); gl.uniform3fv(u.dir, q.dir); gl.uniform3f(u.him, me.x, me.y + .9, me.z); gl.uniform2fv(u.cone, q.cone); gl.uniformMatrix4fv(u.VP, false, cam.VP); gl.uniform1f(u.power, q.power); gl.uniform1f(u.glow, q.glow); gl.uniform1f(u.edge, edgeOf(cam)); gl.uniform1f(u.shadows, S.shadows ? 1 : 0); cover(); gl.disable(gl.BLEND);
  const lay = (t, N) => { into(t); use(RELIT, {P:over ? cam.B : cam.P, N, D:cam.D, U:DAY.undo, V:HERE.undo, L:FILM, Q:reach.t}); u = RELIT; frame_(u); gl.uniform3fv(u.night, NIGHT); gl.uniform3fv(u.warm, WARM); gl.uniform1f(u.over, over ? 1 : 0); cover(); };
  lay(out, plain_); if(over && !cam.sunless){ out2 ??= target(W, H, gl.NEAREST); lay(out2, cam.S); return [out.t, out2.t]; } return [out.t, out.t];
}
// the colours: snow, needles, bark, his jacket and the sled, from night's blue through to full lamplight
async function tones(){ const things = [[.80, .83, .88], [.05, .075, .05], [.20, .17, .14], [.05, .12, .08], [.62, .22, .03], [.27, .28, .30]], many = [84, 50, 42, 25, 24, 30], pal = []; things.forEach((a, i) => { for(let n = 0; n < many[i]; n++){ const t = n / (many[i] - 1), l = 2.6 * t ** 3.2; pal.push(...HERE.film(a.map((v, k) => v * .85 * (NIGHT[k] * (.12 + Math.min(1, t * 4)) + WARM[k] * Math.max(0, l - .004)))).map(Math.round)); } }); K = fill(texture(), 256, 129, await colours(Uint8Array.from(pal))); draw(true); }
// what the lit snow throws back on him: most from ahead and below, a little from all round. i: side (+x -x +y -y +z -z) * 3 + colour
const SIDE = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; let back = null;
const bounce = i => { if(!i || !back){ const q = lampAt(); back = {d:norm([q.dir[0], -.55, q.dir[2]]), k:Math.min(1, q.power / 58)}; } return (over ? .6 : 1) * [1, .84, .60][i % 3] * (.075 + back.k * .15 * (.5 + .5 * dot(SIDE[i / 3 | 0], back.d)) ** 2); };
return {bounce, relight, test, over(pic_){ over = true; DAY = look(pic_); }, get him(){ return him; }, NIGHT, S, LIGHTS, lampAt, get K(){ return K; }};
})();
