// A test (?debug=1&tod=night&lamp=1): the scene at night by the light he carries. Nothing is rendered again: the overcast day picture says what colour everything is, the depth picture where it is.
// Every point is put back into the light it had (the film look undone), given night's light instead of day's, plus the lamp's: a cone with falloff, on a surface whose slope comes from the depth, shadowed by stepping through the depth picture toward the lamp. Then through the film again, and the 256 colours last, as ever.
'use strict';
const Lamp = (() => {
const NIGHT = [.030, .042, .075], WARM = [1, .86, .64], S = {on:true, steps:18, shadows:true};
// the film look undone, for greys: which light gives each brightness
const LUTPX = (() => { const c = Object.assign(document.createElement('canvas'), {width:576, height:24}), g = c.getContext('2d'); g.drawImage(FILMPIC, 0, 0); return g.getImageData(0, 0, 576, 24).data; })();
function film(l){ const e = l.map(v => clamp((Math.log2(Math.max(v, 1e-6)) + 11) / 16, 0, 1) * 23), i = e.map(v => Math.min(22, Math.floor(v))), f = e.map((v, k) => v - i[k]), o = [0, 0, 0]; for(let n = 0; n < 8; n++){ const d = [n & 1, n >> 1 & 1, n >> 2], w = d.reduce((a, v, k) => a * (v ? f[k] : 1 - f[k]), 1), p = ((i[1] + d[1]) * 576 + (i[2] + d[2]) * 24 + i[0] + d[0]) * 4; for(let k = 0; k < 3; k++) o[k] += LUTPX[p + k] * w; } return o; }
const undo = new Uint8Array(256 * 4); { let k = -11; for(let v = 0; v < 256; v++){ while(k < 5 && film([2 ** k, 2 ** k, 2 ** k])[1] < v) k += .01; const q = Math.round(clamp((k + 11) / 16, 0, 1) * 65535); undo.set([q >> 8, q & 255, 0, 255], v * 4); } } const UNDO = fill(texture(), 256, 1, undo);
const RELIT = program(FULLSCREEN, DEPTH + `uniform sampler2D P, U, L; uniform vec3 E, cR, cU, cF, at, dir, night, warm; uniform vec2 ct, cs, cone; uniform float edge; uniform mat4 VP; uniform float power, shadows; uniform vec4 air;
vec3 film(vec3 c){ c = clamp((log2(max(c, vec3(1e-6))) + 11.) / 16., 0., 1.) * 23.; float b = floor(min(c.b, 22.)); vec2 p = vec2(c.r + .5, c.g + .5); vec3 lo = texture2D(L, (p + vec2(b * 24., 0.)) / vec2(576., 24.)).rgb, hi = texture2D(L, (p + vec2(b * 24. + 24., 0.)) / vec2(576., 24.)).rgb; return mix(lo, hi, c.b - b); }
float un(float v){ vec2 q = floor(texture2D(U, vec2((floor(v * 255. + .5) + .5) / 256., .5)).rg * 255. + .5); return exp2((q.x * 256. + q.y) / 65535. * 16. - 11.); }
float deep(vec2 uv){ vec3 n = texture2D(D, uv * vec2(1., .5)).rgb; return n.b >= .5 ? far_(n) : far_(texture2D(D, uv * vec2(1., .5) + vec2(0., .5)).rgb); }
vec3 place(vec2 uv, float z){ return E + (cF + cR * ((uv.x * 2. - 1.) + cs.x) * ct.x + cU * ((1. - uv.y * 2.) + cs.y) * ct.y) * z; }
void main(){ vec2 uv = gl_FragCoord.xy / vec2(640., 350.), px = 1. / vec2(640., 350.); float z = deep(uv); vec3 w = place(uv, z), day = texture2D(P, uv).rgb;
  vec3 albedo = vec3(un(day.r), un(day.g), un(day.b));
  // the slope: from whichever neighbour lies on the same thing, two points away so the steps in the depth don't show
  float zl = deep(uv - vec2(2., 0.) * px), zr = deep(uv + vec2(2., 0.) * px), zu = deep(uv - vec2(0., 2.) * px), zd = deep(uv + vec2(0., 2.) * px);
  vec3 dx = abs(zl - z) < abs(zr - z) ? w - place(uv - vec2(2., 0.) * px, zl) : place(uv + vec2(2., 0.) * px, zr) - w, dy = abs(zu - z) < abs(zd - z) ? w - place(uv - vec2(0., 2.) * px, zu) : place(uv + vec2(0., 2.) * px, zd) - w;
  vec3 n = normalize(cross(dy, dx)); if(dot(n, w - E) > 0.) n = -n;
  vec3 to = at - w; float d = length(to); to /= d; float in_ = smoothstep(cone.x, cone.y, dot(-to, dir)), l = 0.;
  in_ *= 1. - smoothstep(edge - 7., edge - 1.5, z);      // past what the depth picture knows, everything lies on one flat wall: no light there
  if(in_ > 0. && d < 60.){ float face = clamp(dot(n, to) * .75 + .25, 0., 1.), open = 1.;
    if(shadows > .5){ float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.55); float block = 0.; for(int i = 0; i < 18; i++){ float s = (float(i) + j) / 18.; s *= s; vec3 q = w + n * (.05 + .006 * z) + to * (.10 + s * (d - .5)); vec4 h = VP * vec4(q, 1.); vec2 v = h.xy / h.w * .5 + .5; v.y = 1. - v.y; if(h.w < .3 || v.x < 0. || v.x > 1. || v.y < 0. || v.y > 1.) continue; float g = h.w - deep(v); if(g > .10 + .016 * h.w && g < 1.3) block += 1.; } open = 1. - clamp(block / 1.6, 0., 1.) * .92; }
    l = power * in_ * face * open / (3. + d * d * .55); }
  float haze = z > 18. ? clamp((z - 18.) / 200., 0., .32) : 0.;
  gl_FragColor = vec4(film(albedo * (night + warm * l) + night * .25 * haze), 1.); }`, ['a']);
SC.day = .13; if(SC.air) SC.air = {...SC.air, col:SC.air.col.map((v, i) => v * NIGHT[i])};
let out = null, K = null, wasAt = '', busy = false;
function lampAt(){      // on the sled: its headlight; on foot: a lamp on his forehead
  const s = Math.sin(me.yaw), c = Math.cos(me.yaw), ride = RIDE?.on; if(ride) return {at:[me.x + s * 1.25, me.y + .78, me.z + c * 1.25], dir:norm([s, -.13, c]), cone:[.70, .96], power:95};
  const l = me.yaw + me.look * .8, S_ = Math.sin(l), C = Math.cos(l); return {at:[me.x + s * .2, me.y + 1.62, me.z + c * .2], dir:norm([S_, -.30, C]), cone:[.50, .95], power:30};
}
const edgeOf = c => c.edge ??= c.zone ? Math.max(...(c.zone.keep || c.zone.poly).flatMap(([x, z]) => [GR.y0, GR.y0 + GR.yr].map(y => dot([x - c.E[0], y - c.E[1], z - c.E[2]], c.F)))) + 4 : 999;
function relight(){
  if(!S.on) return cam.P; out ??= target(W, H, gl.NEAREST); const q = lampAt(), k = [cam.k, ...q.at, ...q.dir, q.power, S.shadows].join(); if(k === wasAt) return out.t; wasAt = k; gl.bindFramebuffer(gl.FRAMEBUFFER, out.f); gl.viewport(0, 0, W, H); use(RELIT, {P:cam.P, D:cam.D, U:UNDO, L:FILM}); const u = RELIT;
  for(const [n, v] of [['E', cam.E], ['cR', cam.R], ['cU', cam.U], ['cF', cam.F], ['at', q.at], ['dir', q.dir], ['night', NIGHT], ['warm', WARM]]) gl.uniform3fv(u[n], v); gl.uniform2fv(u.ct, cam.t); gl.uniform2fv(u.cs, cam.s); gl.uniform2fv(u.cone, q.cone); gl.uniform2fv(u.dR, cam.dR); gl.uniformMatrix4fv(u.VP, false, cam.VP); gl.uniform1f(u.power, q.power); gl.uniform1f(u.edge, edgeOf(cam)); gl.uniform1f(u.shadows, S.shadows ? 1 : 0); cover(); return out.t;
}
// the colours: snow, needles, bark, his jacket and the sled, from night's blue through to full lamplight
(async () => { const things = [[.80, .83, .88], [.05, .075, .05], [.20, .17, .14], [.05, .12, .08], [.62, .22, .03]], many = [92, 58, 48, 27, 30], pal = []; things.forEach((a, i) => { for(let n = 0; n < many[i]; n++){ const t = n / (many[i] - 1), l = 2.6 * t ** 3.2; pal.push(...film(a.map((v, k) => v * .85 * (NIGHT[k] * (.12 + Math.min(1, t * 4)) + WARM[k] * Math.max(0, l - .004)))).map(Math.round)); } }); K = fill(texture(), 256, 129, await colours(Uint8Array.from(pal))); draw(true); })();
return {relight, NIGHT, S, lampAt, get K(){ return K; }};
})();
