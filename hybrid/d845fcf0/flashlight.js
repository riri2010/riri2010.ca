'use strict';
const Flashlight = (() => {
const h = makeHold(BODY.rig), HAND = 'hand' + h.side, k = 1 / TALL, {grip, axis} = h, A = norm(cross(axis, [0, 1, .01])), B = cross(A, axis), T = norm([0, 1, 2].map(j => (j === 2 ? 1 : 0) - axis[j] * axis[2])), L = new Float32Array(16);
const RINGS = [[-.066, 0, 1], [-.066, .017, 1], [-.054, .0195, 1], [-.050, .0185, 0], [.062, .0185, 0], [.066, .021, 2], [.074, .021, 2], [.100, .031, 0], [.126, .032, 0], [.134, .032, 2], [.134, .027, 2], [.131, .027, 3], [.131, 0, 3]], LONG = .134, SIDES = 8, OUT = .105, OVER = .016;
const v = [], uv = []; let first = 0; { const p = (r, i) => { const a = i / SIDES * 6.2832; return [0, 1, 2].map(j => grip[j] + (axis[j] * (r[0] + OUT) + T[j] * OVER + (A[j] * Math.cos(a) + B[j] * Math.sin(a)) * r[1]) * k); }, tri = (a, b, c, q) => { const n = norm(cross(b.map((x, j) => x - a[j]), c.map((x, j) => x - a[j]))); if(!n.every(Number.isFinite)) return; for(const w of [a, b, c]){ v.push(...w, ...n); uv.push((q + .5) / 4, .5); } };
  for(let n = 0; n < RINGS.length - 1; n++){ if(RINGS[n][2] === 3 && RINGS[n + 1][2] === 3) first = v.length / 6; for(let i = 0; i < SIDES; i++){ const a = p(RINGS[n], i), b = p(RINGS[n], i + 1), c = p(RINGS[n + 1], i), d = p(RINGS[n + 1], i + 1), q = RINGS[n + 1][2]; if(RINGS[n][1]) tri(a, c, b, q); if(RINGS[n + 1][1]) tri(b, c, d, q); } } }
const pb = gl.createBuffer(), ub = gl.createBuffer(), count = v.length / 6, tex = fill(texture(), 4, 1, Uint8Array.from([96, 101, 104, 255, 40, 42, 45, 255, 158, 160, 160, 255, 255, 244, 216, 255])); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
const CHEST = [-.11, 1.24, .15], B5 = new Float32Array(16), T5 = new Float32Array(16), O5 = new Float32Array(16);
function carrier(MM, out){
  if(!F.clip) return onBone(BODY, HAND, MM, out);
  const m = onBone(BODY, 'chest', MM, B5), pt = (q, w) => [0, 1, 2].map(r => m[r] * q[0] + m[4 + r] * q[1] + m[8 + r] * q[2] + w * m[12 + r]), from = pt(CHEST, 1), to = F.aim ? [0, 1, 2].map(j => F.aim[j] - from[j]) : pt([0, 0, 1], 0), d = norm([0, 1, 2].map(i => to[0] * m[i * 4] + to[1] * m[i * 4 + 1] + to[2] * m[i * 4 + 2]));
  const v1 = cross(axis, d), c = dot(axis, d), k_ = 1 / (1 + Math.max(c, -.99)), R = [0, 1, 2].map(j => { const e = [0, 0, 0]; e[j] = 1; const a = cross(v1, e), b = cross(v1, a); return [0, 1, 2].map(i => e[i] + a[i] + b[i] * k_); });
  const p0 = [0, 1, 2].map(j => grip[j] + (axis[j] * OUT + T[j] * OVER) * k), moved = [0, 1, 2].map(i => R[0][i] * p0[0] + R[1][i] * p0[1] + R[2][i] * p0[2]);
  T5.set([...R[0], 0, ...R[1], 0, ...R[2], 0, CHEST[0] - moved[0], CHEST[1] - moved[1], CHEST[2] - moved[2], 1]); for(let col = 0; col < 4; col++) for(let row = 0; row < 4; row++) out[col * 4 + row] = m[row] * T5[col * 4] + m[4 + row] * T5[col * 4 + 1] + m[8 + row] * T5[col * 4 + 2] + m[12 + row] * T5[col * 4 + 3]; return out;
}
const F = {has:true, clip:false, aim:null, dark:() => !!LAMP?.S.on, hold:h, get up(){ return this.has && this.dark() && !RIDE?.on; }, get w(){ return RIDE?.on ? 0 : h.w; },
  step(dt){
    if(RIDE?.on){ h.step(9, {up:false, yaw:me.yaw, body:me.yaw, pitch:-.16}); return; }
    const s = Math.sin(me.yaw), c = Math.cos(me.yaw), rise = clamp(Math.atan2(height(me.x + s * 3.5, me.z + c * 3.5) - me.y, 3.5), -.3, .3) || 0; let yaw = me.yaw + me.look * .8, pitch = -.15 + rise * .8; const e = me.errand && SC.spots[me.errand], on = e && (Array.isArray(e.on) ? e.on : e.on?.at), p = on?.length >= 2 ? [on[0], on.at(-1)] : e ? e.stand : me.goal;
    if(p && !me.script){ const d = Math.hypot(p[0] - me.x, p[1] - me.z), t = turnTo(me.yaw, Math.atan2(p[0] - me.x, p[1] - me.z)), j = smooth(1.2, 2.6, d) * (1 - smooth(1.1, 1.7, Math.abs(t))); yaw += clamp(t, -.55, .55) * .7 * j; pitch += (clamp(Math.atan2(height(p[0], p[1]) - me.y - 1.1, d), -.38, .25) - pitch) * .6 * j; }
    const ahead = b => (b.x - me.x) * s + (b.z - me.z) * c; h.step(dt, {up:this.up && !me.script?.climb && !(me.down > 0) && me.reach < .3, yaw, body:me.yaw, pitch, gait:clamp((ahead(BOOT[0]) - ahead(BOOT[1])) / .72, -1, 1)});
  },
  settle(){ if(!this.up) return; h.step(9, {up:true, yaw:me.yaw, body:me.yaw, pitch:-.15}); h.step(9, {up:true, yaw:me.yaw, body:me.yaw, pitch:-.15}); },
  bone:h.bone, get shown(){ return this.up || this.w > .05; },
  lens(){ const m = carrier(M, L), p = [0, 1, 2].map(j => grip[j] + (axis[j] * (LONG + OUT) + T[j] * OVER) * k), f = (q, w) => [0, 1, 2].map(r => m[r] * q[0] + m[4 + r] * q[1] + m[8 + r] * q[2] + w * m[12 + r]); return {at:f(p, 1), dir:norm(f(axis, 0))}; },
  draw(u, MM){
    if(!this.shown || RIDE?.on) return; gl.uniformMatrix4fv(u.M, false, carrier(MM, B4)); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); if(u !== HIM){ gl.drawArrays(gl.TRIANGLES, 0, count); return; }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0); gl.drawArrays(gl.TRIANGLES, 0, first); if(this.up){ gl.uniform3fv(u.amb, new Float32Array(18).fill(9)); } gl.drawArrays(gl.TRIANGLES, first, count - first);
  },
  glare(){
    if(!this.up || RIDE?.on || !(LAMP?.S.on)) return; const {at, dir} = this.lens(), c = camAt(...at), to = norm(cam.E.map((e, i) => e - at[i])), f = smooth(.15, .95, dot(dir, to)); if(c[2] < .5 || f < .02) return;
    GLARE ??= program('attribute vec4 a; void main(){ gl_Position = vec4(a.xy, 0., 1.); gl_PointSize = a.z; }', DEPTH + 'uniform vec3 at; uniform float f; void main(){ vec2 g = at.xy / vec2(640., 700.); float d = max(far_(texture2D(D, g).rgb), far_(texture2D(D, g + vec2(0., .5)).rgb)); if(d < at.z - .1) discard; float r = length(gl_PointCoord - .5) * 2., l = max(0., 1. - r); gl_FragColor = vec4(vec3(1., .88, .66) * f * (l * l * .55 + pow(l, 7.) * .7), 1.); }', ['a'], true);
    gl.useProgram(GLARE.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, cam.D); gl.uniform1i(GLARE.D, 0); gl.uniform2fv(GLARE.dR, cam.dR); gl.uniform3f(GLARE.at, c[0], c[1], c[2]); gl.uniform1f(GLARE.f, f * h.w); gbuf ??= gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, gbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([(c[0] - X0) / PW * 2 - 1, (c[1] - Y0) / PH * 2 - 1, clamp(150 / c[2] * (.5 + .5 * f), 8, 60), 0]), gl.DYNAMIC_DRAW);
    gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, 1); gl.disable(gl.BLEND);
  }};
let GLARE = null, gbuf = null; return F;
})();
