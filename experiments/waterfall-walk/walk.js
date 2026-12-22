// A still picture with somebody walking about in it, the way games did it in the nineties. The picture, its depth, a second picture of
// the same view with the sun gone, the ground's height and the light at every spot all come out of the same 3D scene; he is drawn live
// into that, and the 256 colours are worked out last, over both.
'use strict';
const $ = id => document.getElementById(id), stage = $('stage'), canvas = $('pic'), DEBUG = new URLSearchParams(location.search).has('debug');
const VER = new URL(document.currentScript.src).search, ver = f => f + VER;      // index.html says which version; every file is asked for by it
const W = 640, H = 350, FPS = 20, LEAST = [310, 300], TALL = 1.05;      // the model is 1.72 m
const say = t => { if($('line').textContent !== t) $('line').textContent = t; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

// ---- drawing: plain WebGL 1
const gl = canvas.getContext('webgl', {alpha:false, antialias:false, depth:false, stencil:false, preserveDrawingBuffer:DEBUG, powerPreference:'low-power'});
if(!gl){ say('This needs WebGL, and this browser has it turned off.'); throw Error('no webgl'); }
function program(vs, fs, attrs){
  const p = gl.createProgram(); for(const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]){ const s = gl.createShader(t); gl.shaderSource(s, 'precision highp float;\n' + src); gl.compileShader(s); if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  attrs.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if(!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {p}; for(let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++){ const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return u;
}
const FULLSCREEN = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }';
const DEPTH = `uniform sampler2D D; float far_(vec3 t){ return 1.2 * exp((floor(t.r * 255. + .5) * 16. + floor(t.g * 255. + .5) / 16.) / 4095. * ${Math.log(40 / 1.2).toFixed(7)}); }\n`;
const GROUND = 'uniform vec4 gBox; uniform sampler2D G; vec4 ground(vec2 p){ return texture2D(G, (p - gBox.xy) / gBox.zw); }\n';      // height, what it is, how high the shade reaches, clear ice or snow
// him, in linear light: the sky and everything the snow and rock throw back (from six sides, as measured in the scene), plus the sun where it reaches, then through the same film as the picture
const HIM = program(`attribute vec3 aPos, aNor; attribute vec2 aUv; uniform mat4 VP, M; uniform vec3 amb[6], sunDir, sunCol; varying vec3 vA, vS, vW; varying vec2 vUv; varying float vD;
void main(){ vec4 w = M * vec4(aPos, 1.); vec3 n = normalize(mat3(M) * aNor), q = n * n;
  vA = q.x * (n.x > 0. ? amb[0] : amb[1]) + q.y * (n.y > 0. ? amb[2] : amb[3]) + q.z * (n.z > 0. ? amb[4] : amb[5]); vS = sunCol * max(dot(n, sunDir), 0.);
  vW = w.xyz; vUv = aUv; gl_Position = VP * w; vD = gl_Position.w; }`, DEPTH + GROUND + `uniform sampler2D T, L; uniform float mirror, feet; varying vec3 vA, vS, vW; varying vec2 vUv; varying float vD;
vec3 film(vec3 c){ c = clamp((log2(max(c, vec3(1e-6))) + 11.) / 16., 0., 1.) * 23.; float b = floor(min(c.b, 22.)); vec2 p = vec2(c.r + .5, c.g + .5); vec3 lo = texture2D(L, (p + vec2(b * 24., 0.)) / vec2(576., 24.)).rgb, hi = texture2D(L, (p + vec2(b * 24. + 24., 0.)) / vec2(576., 24.)).rgb; return mix(lo, hi, c.b - b); }
void main(){ float a = 1.;
  if(mirror < .5){ vec2 g = vec2(floor(gl_FragCoord.x * .5) + .5, 350. - floor(gl_FragCoord.y * .5) - .5) / vec2(640., 700.); vec3 near = texture2D(D, g).rgb, back = texture2D(D, g + vec2(0., .5)).rgb; float d = vD - .02;
    if(d > far_(back)) discard; if(d > far_(near)) a = 1. - near.b; }      // behind twigs too thin to fill a pixel: only as much of him as shows between them
  float shade = ground(vW.xz).b * 2.4, lit = smoothstep(shade - .12, shade + .12, abs(vW.y - feet) + .06);
  vec3 c = texture2D(T, vUv).rgb; c = pow(c, vec3(2.2)); c = mix(vec3(dot(c, vec3(.21, .72, .07))), c, .76) * 1.18 * (vA + vS * lit);      // his paint is a little louder than anything out here
  gl_FragColor = vec4(film(c) * a, a); }`, ['aPos', 'aNor', 'aUv']);
// his outline seen from the sun: what the shadow is cut from
const OUTLINE = program('attribute vec3 aPos; uniform mat4 M; uniform vec3 at, A, B; void main(){ vec3 w = (M * vec4(aPos, 1.)).xyz - at; gl_Position = vec4(dot(w, A) / 1.3, dot(w, B) / 1.3, 0., 1.); }', 'void main(){ gl_FragColor = vec4(1.); }', ['aPos']);
const SCENE = program(FULLSCREEN, DEPTH + GROUND + `uniform vec2 O; uniform sampler2D P, S, C, X, K, R; uniform vec3 E, cR, cU, cF, at, A, B, sunDir, foot0, foot1; uniform vec2 ct, cs;
void main(){      // row 0 is the top until the last step turns it over
  vec2 g = floor(gl_FragCoord.xy) + O; vec2 uv = (g + .5) / vec2(640., 350.); vec3 lit = texture2D(P, uv).rgb, shade = texture2D(S, uv).rgb;
  vec3 dn = texture2D(D, uv * vec2(1., .5)).rgb, df = texture2D(D, uv * vec2(1., .5) + vec2(0., .5)).rgb; float z = dn.b >= .5 ? far_(dn) : far_(df);
  vec3 w = E + (cF + cR * ((uv.x * 2. - 1.) + cs.x) * ct.x + cU * ((1. - uv.y * 2.) + cs.y) * ct.y) * z; vec4 gr = ground(w.xz); vec2 gp = (w.xz - gBox.xy) / gBox.zw;
  bool in_ = gp.x > 0. && gp.y > 0. && gp.x < 1. && gp.y < 1.; float onGround = in_ ? 1. - smoothstep(.10, .20, abs(w.y - (gr.r * 2.55 - .1))) : 0.;
  // the shadow he throws, softer the farther it falls: there the picture without its sun shows through
  vec3 q = w - at; float along = -dot(q, sunDir), k = 0.; vec2 s = vec2(dot(q, A), dot(q, B)) / 1.3;
  if(max(abs(s.x), abs(s.y)) < 1.2){ float r = .008 + .010 * max(along, 0.); s = s * .5 + .5; k = (texture2D(X, s).r * 2. + texture2D(X, s + vec2(r, r * .4)).r + texture2D(X, s + vec2(-r, -r * .4)).r + texture2D(X, s + vec2(-r * .4, r)).r + texture2D(X, s + vec2(r * .4, -r)).r) / 6.; k *= smoothstep(-.42, -.22, along); }
  // his tracks: pits with their floors in the shade, and a bright lip on the side facing the sun
  float m = texture2D(K, gp).r * onGround, m2 = texture2D(K, gp + sunDir.xz * .09 / gBox.zw).r * onGround; k = max(k, m * .8);
  vec3 c = mix(lit, shade, k) * (1. - .16 * m); c += (lit - shade) * .35 * max(0., m2 - m) * (1. - k);
  // where his boots meet the ground
  vec3 a0 = w - foot0, a1 = w - foot1; float o = .42 * exp(-dot(a0, a0) * 38.) + .42 * exp(-dot(a1, a1) * 38.) + .17 * exp(-min(dot(a0, a0), dot(a1, a1)) * 6.); c *= 1. - min(o, .55);
  // the pool's clear ice gives him back, dimly
  float ice = onGround * (1. - smoothstep(.55, .8, gr.a)) * (1. - smoothstep(.42, .68, dot(shade, vec3(.3, .6, .1))));      // not where snow lies on it
  if(ice > 0.){ vec4 b = texture2D(R, vec2(uv.x + sin(g.y * 1.7) * .0012, 1. - uv.y)); c = c * (1. - b.a * .34 * ice) + b.rgb * .30 * ice; }
  vec4 h = texture2D(C, vec2(uv.x, 1. - uv.y)); gl_FragColor = vec4(c * (1. - h.a) + h.rgb, 1.); }`, ['a']);
const DITHER = program(FULLSCREEN, `uniform vec2 V, O; uniform sampler2D W, K;
float bayer(vec2 p){ float v = 0.; for(int i = 0; i < 3; i++){ vec2 b = mod(p, 2.); v = v * 4. + mod(b.x + b.y, 2.) * 2. + b.y; p = floor(p / 2.); } return v; }
void main(){ vec2 p = vec2(floor(gl_FragCoord.x), V.y - 1. - floor(gl_FragCoord.y)), g = p + O; vec3 c = floor(texture2D(W, (p + .5) / V).rgb * 255. + .5), s = floor((c * 31. + bayer(mod(g + vec2(5., 3.), 8.)) * 4.) / 255. + .0005);
  float k = s.r * 1024. + s.g * 32. + s.b; vec4 t = floor(texture2D(K, vec2(mod(k, 256.) + .5, floor(k / 256.) + .5) / vec2(256., 129.)) * 255. + .5); gl_FragColor = vec4(texture2D(K, vec2((bayer(mod(g, 8.)) < t.b ? t.g : t.r) + .5, 128.5) / vec2(256., 129.)).rgb, 1.); }`, ['a']);

gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.disable(gl.DITHER);
function texture(filter = gl.NEAREST){ const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for(const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
const fill = (t, w, h, data, kind = gl.RGBA) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, kind, w, h, 0, kind, gl.UNSIGNED_BYTE, data); return t; };
const picture = (img, filter) => { const t = texture(filter); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); return t; };
function target(w, h, filter, deep){ const t = fill(texture(filter), w, h, null), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  if(deep){ const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); } return {t, f, w, h}; }
const use = (u, slots) => { gl.useProgram(u.p); let i = 0; for(const [k, t] of Object.entries(slots)){ gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u[k], i++); } gl.activeTexture(gl.TEXTURE0); };
const tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const cover = () => { gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); };

// ---- him: the riding game's own walker (15 bones, skinned here, clips of bone rotations)
async function loadRig(url){
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3, VEC4:4}[a.type];
    const T = {5126:Float32Array, 5123:Uint16Array, 5125:Uint32Array, 5121:Uint8Array, 5122:Int16Array}[a.componentType], x = new T(buf.slice(o, o + n * T.BYTES_PER_ELEMENT));
    if(!a.normalized) return x; const s = {5121:255, 5122:32767, 5123:65535}[a.componentType]; return Float32Array.from(x, e => Math.max(-1, e / s)); };
  const me = J.meshes[0], pr = me.primitives[0], ex = me.extras, P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), n = I.length, im = J.images[0], iv = J.bufferViews[im.bufferView];
  const link = URL.createObjectURL(new Blob([new Uint8Array(buf, bin + (iv.byteOffset || 0), iv.byteLength)], {type:im.mimeType})), img = await image(link); URL.revokeObjectURL(link); const tex = picture(img, gl.LINEAR);
  if((img.width & img.width - 1) === 0 && (img.height & img.height - 1) === 0){ gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  const rg = ex.rig, nb = rg.bones.length, clips = {}, uv = new Float32Array(n * 2); for(const [k, c] of Object.entries(ex.clips)) clips[k] = {n:c.n, nb, q:acc(c.rot), p:acc(c.pos)};
  I.forEach((i, k) => { uv[k * 2] = T[i * 2]; uv[k * 2 + 1] = T[i * 2 + 1]; }); const pb = gl.createBuffer(), ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, n * 24, gl.DYNAMIC_DRAW);
  let lie = 9; for(let f = 0; f < clips.faceplant.n; f++) lie = Math.min(lie, clips.faceplant.p[f * 3 + 1]);
  return {tex, n, pb, ub, out:new Float32Array(n * 6), rig:{bones:rg.bones, parent:rg.parent, head:Float32Array.from(rg.head), snow:rg.snow, lie, stand:clips.rest.p[1]}, clips, P, N, I, J:acc(pr.attributes.JOINTS_0), W:acc(pr.attributes.WEIGHTS_0),
    vp:new Float32Array(P.length), vn:new Float32Array(N.length), R:new Float32Array(nb * 9), H:new Float32Array(nb * 3), S:new Float32Array(nb * 12)};
}
const rigPose = nb => ({q:new Float32Array(nb * 4), p:new Float32Array(3)});
function qslerp(a, ai, b, bi, t, o, oi){
  const ax = a[ai], ay = a[ai + 1], az = a[ai + 2], aw = a[ai + 3]; let bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3], d = ax * bx + ay * by + az * bz + aw * bw;
  if(d < 0){ d = -d; bx = -bx; by = -by; bz = -bz; bw = -bw; }
  let wa = 1 - t, wb = t; if(d < .9995){ const th = Math.acos(d), s = Math.sin(th); wa = Math.sin(wa * th) / s; wb = Math.sin(t * th) / s; }
  const x = wa * ax + wb * bx, y = wa * ay + wb * by, z = wa * az + wb * bz, w = wa * aw + wb * bw, l = 1 / Math.hypot(x, y, z, w); o[oi] = x * l; o[oi + 1] = y * l; o[oi + 2] = z * l; o[oi + 3] = w * l;
}
function poseMix(A, B, t, O){ for(let i = 0; i < A.q.length; i += 4) qslerp(A.q, i, B.q, i, t, O.q, i); for(let k = 0; k < 3; k++) O.p[k] = mix(A.p[k], B.p[k], t); }
function clipAt(c, u, O){ const f = clamp(u, 0, 1) * (c.n - 1), i = Math.min(Math.max(c.n - 2, 0), Math.floor(f)), j = Math.min(i + 1, c.n - 1), t = f - i; for(let b = 0; b < c.nb; b++) qslerp(c.q, (i * c.nb + b) * 4, c.q, (j * c.nb + b) * 4, t, O.q, b * 4); for(let k = 0; k < 3; k++) O.p[k] = mix(c.p[i * 3 + k], c.p[j * 3 + k], t); }
function skin(m, A, legs){      // legs: may answer for a bone's turn itself, once its joint's place is known
  const rg = m.rig, nb = rg.bones.length, R = m.R, H = m.H, S = m.S, hb = rg.head, q = A.q;
  for(let b = 0; b < nb; b++){
    const x = q[b * 4], y = q[b * 4 + 1], z = q[b * 4 + 2], w = q[b * 4 + 3], l00 = 1 - 2 * (y * y + z * z), l01 = 2 * (x * y - z * w), l02 = 2 * (x * z + y * w), l10 = 2 * (x * y + z * w), l11 = 1 - 2 * (x * x + z * z), l12 = 2 * (y * z - x * w), l20 = 2 * (x * z - y * w), l21 = 2 * (y * z + x * w), l22 = 1 - 2 * (x * x + y * y), p = rg.parent[b], o = b * 9;
    if(p < 0){ R.set([l00, l01, l02, l10, l11, l12, l20, l21, l22], o); H.set(A.p, b * 3); }
    else { const r = p * 9; for(let i = 0; i < 3; i++){ const a0 = R[r + i * 3], a1 = R[r + i * 3 + 1], a2 = R[r + i * 3 + 2]; R[o + i * 3] = a0 * l00 + a1 * l10 + a2 * l20; R[o + i * 3 + 1] = a0 * l01 + a1 * l11 + a2 * l21; R[o + i * 3 + 2] = a0 * l02 + a1 * l12 + a2 * l22; }
      const dx = hb[b * 3] - hb[p * 3], dy = hb[b * 3 + 1] - hb[p * 3 + 1], dz = hb[b * 3 + 2] - hb[p * 3 + 2]; for(let i = 0; i < 3; i++) H[b * 3 + i] = H[p * 3 + i] + R[r + i * 3] * dx + R[r + i * 3 + 1] * dy + R[r + i * 3 + 2] * dz; }
    legs?.(b, H, R);
    for(let i = 0; i < 3; i++){ const s = b * 12 + i * 4; S[s] = R[o + i * 3]; S[s + 1] = R[o + i * 3 + 1]; S[s + 2] = R[o + i * 3 + 2]; S[s + 3] = H[b * 3 + i] - S[s] * hb[b * 3] - S[s + 1] * hb[b * 3 + 1] - S[s + 2] * hb[b * 3 + 2]; }
  }
  const {P, N, J:Jn, W, vp, vn, I, out} = m, nv = P.length / 3;
  for(let v = 0; v < nv; v++){
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], a = N[v * 3], c = N[v * 3 + 1], e = N[v * 3 + 2]; let px = 0, py = 0, pz = 0, nx = 0, ny = 0, nz = 0;
    for(let j = 0; j < 4; j++){ const w = W[v * 4 + j]; if(!w) continue; const s = Jn[v * 4 + j] * 12;
      px += w * (S[s] * x + S[s + 1] * y + S[s + 2] * z + S[s + 3]); py += w * (S[s + 4] * x + S[s + 5] * y + S[s + 6] * z + S[s + 7]); pz += w * (S[s + 8] * x + S[s + 9] * y + S[s + 10] * z + S[s + 11]);
      nx += w * (S[s] * a + S[s + 1] * c + S[s + 2] * e); ny += w * (S[s + 4] * a + S[s + 5] * c + S[s + 6] * e); nz += w * (S[s + 8] * a + S[s + 9] * c + S[s + 10] * e); }
    vp[v * 3] = px; vp[v * 3 + 1] = py; vp[v * 3 + 2] = pz; vn[v * 3] = nx; vn[v * 3 + 1] = ny; vn[v * 3 + 2] = nz;
  }
  for(let k = 0; k < I.length; k++){ const i = I[k] * 3, o = k * 6; out[o] = vp[i]; out[o + 1] = vp[i + 1]; out[o + 2] = vp[i + 2]; out[o + 3] = vn[i]; out[o + 4] = vn[i + 1]; out[o + 5] = vn[i + 2]; }
  gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
}
function drawBody(m, shape){
  gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  if(shape){ gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); } else { gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ARRAY_BUFFER, m.ub); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0); }
  gl.drawArrays(gl.TRIANGLES, 0, m.n);
}

// ---- loading
function image(src){ return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('picture ' + src)); i.src = src; }); }
let SC, GR, BODY, FILM, GTEX, MARKS, CAMS = {}, cam, RT;      // everything that has arrived
const MN = 512, marks = new Uint8Array(MN * MN);
function colours(pal){      // for each of 32768 colours: its two nearest of the 255, and how much of the second (the site's own table)
  const n = pal.length / 3, out = new Uint8Array(256 * 129 * 4), near = (r, g, b) => { let best = 1e9, w = 0; for(let i = 0, j = 0; i < n; i++, j += 3){ const x = r - pal[j], y = g - pal[j + 1], z = b - pal[j + 2], d = 3 * x * x + 4 * y * y + 2 * z * z; if(d < best){ best = d; w = i; } } return w; };
  for(let k = 0; k < 32768; k++){ const r = (k >> 10) * 255 / 31, g = (k >> 5 & 31) * 255 / 31, b = (k & 31) * 255 / 31, a = near(r, g, b), A = a * 3, c = near(2 * r - pal[A], 2 * g - pal[A + 1], 2 * b - pal[A + 2]), C = c * 3, x = pal[C] - pal[A], y = pal[C + 1] - pal[A + 1], z = pal[C + 2] - pal[A + 2], l = x * x + y * y + z * z;
    out[k * 4] = a; out[k * 4 + 1] = c; out[k * 4 + 2] = l ? clamp(Math.round(64 * ((r - pal[A]) * x + (g - pal[A + 1]) * y + (b - pal[A + 2]) * z) / l), 0, 64) : 0; out[k * 4 + 3] = 255; }
  for(let i = 0; i < n; i++) out.set([pal[i * 3], pal[i * 3 + 1], pal[i * 3 + 2], 255], (32768 + i) * 4); return out;
}
async function loadCam(k){
  const c = SC.cams[k], [lit, shade, depth] = await Promise.all(['lit.webp', 'shade.webp', 'depth.png'].map(f => image(ver(`${k}-${f}`)))), [tx, ty] = c.t, [sx, sy] = c.s, n = .3, f = 60, a = (f + n) / (f - n), b = 2 * f * n / (f - n);
  const rows = [c.R.map((v, i) => v / tx - sx * c.F[i]), c.U.map((v, i) => v / ty - sy * c.F[i]), c.F.map(v => v * a), c.F], off = rows.map((r, i) => -dot(r, c.E) - (i === 2 ? b : 0));
  c.VP = new Float32Array([0, 1, 2].flatMap(i => rows.map(r => r[i])).concat(off)); c.P = picture(lit); c.S = picture(shade); c.D = picture(depth); c.K = fill(texture(), 256, 129, colours(Uint8Array.from(atob(c.pal), v => v.charCodeAt(0)))); CAMS[k] = c; return c;
}
async function load(){
  let bytes, film; [SC, bytes, film, BODY] = await Promise.all([fetch(ver('scene.json')).then(r => r.json()), fetch(ver('ground.bin')).then(r => r.arrayBuffer()), image(ver('film.png')), loadRig(ver('rider_foot.glb'))]);
  GR = {...SC.ground, d:new Uint8Array(bytes)}; FILM = picture(film, gl.LINEAR); GTEX = fill(texture(gl.LINEAR), GR.nx, GR.nz, GR.d); MARKS = fill(texture(gl.LINEAR), MN, MN, marks, gl.LUMINANCE);
  RT = {him:target(W * 2, H * 2, gl.LINEAR, true), twin:target(W, H, gl.LINEAR, true), sun:target(128, 128, gl.LINEAR), pic:null}; cam = await loadCam('a');
}

// ---- the ground
const ICE = 2, cell = (x, z) => { const i = Math.round((x - GR.x) / GR.h), j = Math.round((z - GR.z) / GR.h); return i < 0 || j < 0 || i >= GR.nx || j >= GR.nz ? -1 : j * GR.nx + i; };
const kindAt = (x, z) => { const c = cell(x, z); return c < 0 ? 0 : Math.round(GR.d[c * 4 + 1] / 80); }, open = (x, z) => kindAt(x, z) > 0;      // 0: no way, 1: snow, 2: bare ice, 3: a little snow on the ice
const SINK = [.115, .115, 0, .035], sinkAt = (x, z) => SINK[kindAt(x, z)];
function height(x, z){ const u = clamp((x - GR.x) / GR.h, 0, GR.nx - 1.001), v = clamp((z - GR.z) / GR.h, 0, GR.nz - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, d = GR.d, k = (j * GR.nx + i) * 4, r = GR.nx * 4; return mix(mix(d[k], d[k + 4], a), mix(d[k + r], d[k + r + 4], a), b) / 100 - .1; }
function light(x, z){      // from six sides, between the places it was measured
  const p = SC.probe, u = clamp((x - p.x) / p.step, 0, p.nx - 1.001), v = clamp((z - p.z) / p.step, 0, p.nz - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = new Float32Array(18);
  for(const [q, w] of [[j * p.nx + i, (1 - a) * (1 - b)], [j * p.nx + i + 1, a * (1 - b)], [(j + 1) * p.nx + i, (1 - a) * b], [(j + 1) * p.nx + i + 1, a * b]]) for(let k = 0; k < 18; k++) o[k] += p.v[q * 18 + k] * w; return o;
}
function press(x, z, yaw){      // one boot print: a sole's outline, turned the way he's facing
  const kind = kindAt(x, z), deep = kind === ICE ? 0 : kind === 3 ? 110 : 235; if(!deep) return; const s = MN / (GR.nx * GR.h), t = MN / (GR.nz * GR.h), cx = (x - GR.x + GR.h / 2) * s, cz = (z - GR.z + GR.h / 2) * t, r = Math.ceil(.24 * s), n = 2 * r + 2, x0 = clamp(Math.floor(cx - r), 0, MN - n), z0 = clamp(Math.floor(cz - r), 0, MN - n), sn = Math.sin(yaw), cs = Math.cos(yaw), part = new Uint8Array(n * n);
  for(let j = 0; j < n; j++) for(let i = 0; i < n; i++){ const dx = (x0 + i + .5 - cx) / s, dz = (z0 + j + .5 - cz) / t, f = (dx * sn + dz * cs) / .17, w = (dx * cs - dz * sn) / .075, k = (z0 + j) * MN + x0 + i; marks[k] = Math.max(marks[k], deep * (1 - smooth(.75, 1.35, Math.hypot(f, w)))); part[j * n + i] = marks[k]; }
  gl.bindTexture(gl.TEXTURE_2D, MARKS); gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, z0, n, n, gl.LUMINANCE, gl.UNSIGNED_BYTE, part);
}

// ---- finding the way: straight if nothing is in it, otherwise round (A* over 20 cm squares, then the corners pulled tight)
function clear(ax, az, bx, bz){ const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / .06); for(let i = 1; i <= n; i++) if(!open(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; }
function nearest(x, z){ if(open(x, z)) return [x, z]; for(let r = .1; r < 9; r += .1) for(let a = 0, n = Math.ceil(r * 40); a < n; a++){ const p = x + Math.sin(a / n * 6.283) * r, q = z + Math.cos(a / n * 6.283) * r; if(open(p, q)) return [p, q]; } return null; }
function route(ax, az, bx, bz){
  if(clear(ax, az, bx, bz)) return [[bx, bz]];
  const q = .2, nx = Math.floor(GR.nx * GR.h / q), nz = Math.floor(GR.nz * GR.h / q), at = k => [GR.x + (k % nx) * q, GR.z + Math.floor(k / nx) * q], key = (x, z) => clamp(Math.round((z - GR.z) / q), 0, nz - 1) * nx + clamp(Math.round((x - GR.x) / q), 0, nx - 1);
  const s = key(ax, az), e = key(bx, bz), g = new Float32Array(nx * nz).fill(1e9), from = new Int32Array(nx * nz).fill(-1), heap = [], push = v => { let i = heap.push(v) - 1; while(i && heap[i - 1 >> 1][0] > v[0]){ heap[i] = heap[i - 1 >> 1]; i = i - 1 >> 1; } heap[i] = v; };
  const pop = () => { const t = heap[0], v = heap.pop(); if(heap.length){ let i = 0; for(;;){ let c = 2 * i + 1; if(c >= heap.length) break; if(c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if(heap[c][0] >= v[0]) break; heap[i] = heap[c]; i = c; } heap[i] = v; } return t; };
  g[s] = 0; push([0, s]); let best = s, bh = 1e9; const [ex, ez] = at(e);
  while(heap.length){ const [, k] = pop(); if(k === e){ best = e; break; } const [x, z] = at(k), hh = Math.hypot(x - ex, z - ez); if(hh < bh){ bh = hh; best = k; }
    for(let dj = -1; dj < 2; dj++) for(let di = -1; di < 2; di++){ if(!di && !dj) continue; const i = k % nx + di, j = Math.floor(k / nx) + dj; if(i < 0 || j < 0 || i >= nx || j >= nz) continue; const m = j * nx + i, [mx, mz] = at(m); if(m !== e && !open(mx, mz)) continue; const c = g[k] + Math.hypot(di, dj) * q; if(c < g[m]){ g[m] = c; from[m] = k; push([c + Math.hypot(mx - ex, mz - ez), m]); } } }
  const pts = []; for(let k = best; k !== -1; k = from[k]) pts.unshift(at(k)); if(best === e) pts.push([bx, bz]); const out = []; let i = 0, p = [ax, az];
  while(i < pts.length){ let j = pts.length - 1; while(j > i && !clear(p[0], p[1], pts[j][0], pts[j][1])) j--; out.push(pts[j]); p = pts[j]; i = j + 1; } return out;
}
function pointed(px, py){      // the spot on the ground under a point of the picture
  const u = px / W * 2 - 1 + cam.s[0], v = 1 - py / H * 2 + cam.s[1], d = cam.F.map((f, i) => f + cam.R[i] * u * cam.t[0] + cam.U[i] * v * cam.t[1]), x1 = GR.x + (GR.nx - 1) * GR.h, z1 = GR.z + (GR.nz - 1) * GR.h; let last = null;
  for(let t = 1; t < 40; t += .04){ const x = cam.E[0] + d[0] * t, y = cam.E[1] + d[1] * t, z = cam.E[2] + d[2] * t; if(x < GR.x || x > x1 || z < GR.z || z > z1){ if(last) break; continue; } last = [x, z]; if(y <= height(x, z)) break; }
  return last && nearest(...last);
}

// ---- walking
const me = {x:0, z:0, y:0, vx:0, vz:0, yaw:.4, spin:0, want:.4, look:0, sp:0, sink:.1, down:0, dn0:0, dnPrev:0, calm:4, path:null, goal:null, stuck:0}, SPEED = 1.65;
const HINT = $('line').textContent; let hushed = 0;
function walkTo(p){ if(!p) return; const r = route(me.x, me.z, p[0], p[1]); me.path = r.length ? r : null; me.goal = p; me.stuck = 0; wake(); }
function step(dt, want){      // want: a direction on the ground (length up to 1), or null
  const ice = kindAt(me.x, me.z) === ICE; let v = Math.hypot(me.vx, me.vz); me.sink += (sinkAt(me.x, me.z) - me.sink) * Math.min(1, dt * 6); me.calm -= dt;
  if(me.down > 0){ me.down -= dt; const k = Math.exp(-dt * (ice ? 1.1 : 5)); me.vx *= k; me.vz *= k; me.sp = me.spin = 0; standStill(); if(me.down <= 0 && me.goal) walkTo(me.goal); }      // up again, and on he goes
  else {
    if(!want && me.path){ const [x, z] = me.path[0], dx = x - me.x, dz = z - me.z, d = Math.hypot(dx, dz), end = me.path.length === 1;
      if(d < (end ? ice ? .45 : .08 : .25)){ me.path.shift(); if(!me.path.length) me.path = me.goal = null; }
      else { const s = end ? clamp(d / .5, .3, 1) : 1; want = [dx / d * s, dz / d * s]; }
      if(me.path && v < .12){ if((me.stuck += dt) > .9){ me.path = me.goal = null; me.stuck = 0; } } else me.stuck = 0; }
    const w = want ? Math.min(1, Math.hypot(...want)) : 0; let turn = 0; if(w > .05) me.want = Math.atan2(want[0], want[1]); else me.want = me.yaw;
    { const d = turnTo(me.yaw, me.want), go = clamp(d * 8, -5.5, 5.5); me.spin += (go - me.spin) * Math.min(1, dt * 14); if(w <= .05) me.spin *= Math.exp(-dt * 20); me.yaw += me.spin * dt; turn = Math.abs(d); }
    const up = w > .05 ? (height(me.x + Math.sin(me.yaw) * .4, me.z + Math.cos(me.yaw) * .4) - height(me.x, me.z)) / .4 : 0, sp = w > .05 ? SPEED * w * clamp(1 - Math.max(0, up) * .8, .35, 1) * clamp(1.2 - turn * .75, 0, 1) : 0, r = Math.min(1, dt * (ice ? 1.1 : 7));      // a big turn is made on the spot. On the ice your feet take a while to get going, and to stop
    me.vx += (Math.sin(me.yaw) * sp - me.vx) * r; me.vz += (Math.cos(me.yaw) * sp - me.vz) * r; v = Math.hypot(me.vx, me.vz); me.sp = sp;
    if(ice && me.calm < 0 && v > .9 && Math.random() < dt * (turn > .9 || (sp === 0 && v > 1.2) ? 1.6 : .10)){ me.down = 1.9; me.calm = 7; me.path = null; say('Whoa. Ice.'); clearTimeout(hushed); hushed = setTimeout(() => $('line').textContent === 'Whoa. Ice.' && say(HINT), 6000); }
  }
  let x = me.x + me.vx * dt, z = me.z + me.vz * dt;
  if(!open(x, z)){ if(open(x, me.z)){ z = me.z; me.vz = 0; } else if(open(me.x, z)){ x = me.x; me.vx = 0; } else { x = me.x; z = me.z; me.vx = me.vz = 0; } }
  me.x = x; me.z = z; me.y = height(x, z); if(me.down <= 0) boots(dt, ice);
}
// His boots: one stays exactly where it was put while the other swings to where it will be needed next, so nothing slides but on bare ice, where a planted boot goes with him.
const BOOT = [0, 1].map(() => ({x:0, z:0, yaw:0, lift:0, tip:0, fx:0, fz:0, fy:0})), APART = .155 * TALL; let swing = -1, along = 0;
const under = (i, f = 0, x = me.x, z = me.z) => { const s = Math.sin(me.yaw), c = Math.cos(me.yaw), d = i ? -APART : APART; return [x + c * d + s * f, z - s * d + c * f]; };
function standStill(){ swing = -1; BOOT.forEach((b, i) => { [b.x, b.z] = under(i); b.yaw = me.yaw; b.lift = b.tip = 0; }); }
function boots(dt, ice){
  const v = Math.hypot(me.vx, me.vz), s = Math.sin(me.yaw), c = Math.cos(me.yaw), going = me.sp > .12 || (!ice && v > .15), pace = ice ? Math.max(me.sp, .3 * v) : v, long = clamp(.32 + .22 * pace, .34, .70), rate = going ? Math.max(1.9, pace / long) : 3;
  if(ice){ const sx = me.vx - s * me.sp, sz = me.vz - c * me.sp; BOOT.forEach((b, i) => { b.x += sx * dt; b.z += sz * dt; b.fx += sx * dt; b.fz += sz * dt; }); }
  if(swing < 0){      // does a boot need to move? The one that is farthest from where it belongs goes first
    const off = BOOT.map((b, i) => { const [x, z] = under(i, going ? long * .3 : 0); return Math.hypot(x - b.x, z - b.z) + Math.abs(turnTo(b.yaw, me.yaw)) * .22; }), i = off[1] > off[0] ? 1 : 0; if(going || off[i] > .10) lift(i); else return;
  }
  along += dt * rate; const b = BOOT[swing], t = Math.min(1, along), e = t * t * (3 - 2 * t), left = (1 - t) / rate, [x, z] = under(swing, going ? long * .5 : 0, me.x + (going || ice ? me.vx * left : 0), me.z + (going || ice ? me.vz * left : 0));
  b.x = mix(b.fx, x, e); b.z = mix(b.fz, z, e); b.yaw = b.fy + turnTo(b.fy, me.yaw) * e; b.lift = Math.sin(t * Math.PI) * (.05 + .105 * Math.min(1, long * (going ? 1.4 : .5))); b.tip = Math.sin(t * 6.283) * (going ? .5 : .15) * (1 - t * .5);
  if(along >= 1){ const over = along - 1; b.lift = b.tip = 0; if(kindAt(b.x, b.z) !== ICE){ press(b.x + s * .04, b.z + c * .04, b.yaw); footfall(b); } const was = swing; swing = -1; if(going){ lift(1 - was); along = Math.min(.3, over); } }
}
function lift(i){ const b = BOOT[i]; swing = i; along = 0; b.fx = b.x; b.fz = b.z; b.fy = b.yaw; }

let pA, pB, legsIn = 1; const M = new Float32Array(16), FEET = [[0, 0, 0], [0, 0, 0]], TARGET = [0, 1].map(() => ({x:0, y:0, z:0, yaw:0, tip:0, thigh:null, shin:null, foot:null}));
const segment = (d, lat) => { const y = [-d[0], -d[1], -d[2]], k = dot(lat, y), x = norm([lat[0] - y[0] * k, lat[1] - y[1] * k, lat[2] - y[2] * k]), z = cross(x, y); return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]; };
function legs(b, H, R){      // thigh, shin and boot worked out from where the boot has to be (the clip still moves everything above)
  const n = BODY.rig.bones[b], i = n.endsWith('L') ? 0 : 1, T = TARGET[i], part = n.slice(0, -1); if(part !== 'thigh' && part !== 'shin' && part !== 'foot') return;
  if(part === 'thigh'){
    const l1 = .2925, l2 = .344, hip = [H[b * 3], H[b * 3 + 1], H[b * 3 + 2]], lat = [Math.cos(T.yaw * .5), 0, -Math.sin(T.yaw * .5)]; let d = [T.x - hip[0], T.y - hip[1], T.z - hip[2]], L = Math.hypot(...d), tip = T.tip; const flat = Math.hypot(d[0], d[2]), most = l1 + l2 - .006;
    if(L > most && flat < most){ const up = Math.min(.10, -d[1] - Math.sqrt(most * most - flat * flat)); if(up > 0){ d[1] += up; tip += Math.min(.7, up / .15) * (d[2] < 0 ? 1 : 0); } L = Math.hypot(...d); }      // too far behind to reach flat: the heel comes up
    const q = clamp(L, .2, most), dir = norm(d), a = Math.acos(clamp((l1 * l1 + q * q - l2 * l2) / (2 * l1 * q), -1, 1)), fw = norm(cross(dir, lat)), td = dir.map((v, k) => v * Math.cos(a) + fw[k] * Math.sin(a)), sd = norm(dir.map((v, k) => v * q - td[k] * l1));
    T.thigh = segment(td, lat); T.shin = segment(sd, lat); const cy = Math.cos(T.yaw), sy = Math.sin(T.yaw), cp = Math.cos(tip), sp = Math.sin(tip); T.foot = [cy, sy * sp, sy * cp, 0, cp, -sp, -sy, cy * sp, cy * cp];
  }
  const o = b * 9, N = T[part]; if(legsIn > .999){ R.set(N, o); return; } blendLeg(b, o, N, R); if(part !== 'foot') T.last = onTop(b, o, part === 'thigh' ? .2925 : .344, part === 'thigh' ? .10 : .09, H, R); else if(T.last){ const d = T.last.d, t = T.last.t, x = norm([R[o], R[o + 3], R[o + 6]]), z = norm([0, 1, 2].map(j => mix(R[o + j * 3 + 2], d[j] - (j === 1 ? .15 : 0), t))), y = norm(cross(z, x)), X = cross(y, z); for(let j = 0; j < 3; j++){ R[o + j * 3] = X[j]; R[o + j * 3 + 1] = y[j]; R[o + j * 3 + 2] = z[j]; } }
}
function blendLeg(b, o, N, R){ const C = k => norm([0, 1, 2].map(j => mix(R[o + j * 3 + k], N[j * 3 + k], legsIn))), y = C(1), x0 = C(0), k = dot(x0, y), x = norm(x0.map((v, j) => v - y[j] * k)), z = cross(x, y); for(let j = 0; j < 3; j++){ R[o + j * 3] = x[j]; R[o + j * 3 + 1] = y[j]; R[o + j * 3 + 2] = z[j]; }
}
// The fall was made for deep snow. On ice his knees and boots would go through it, so a shin that would dip below lies along the top instead.
let floor_ = -9;
function onTop(b, o, long, thick, H, R){
  const d = [-R[o + 1], -R[o + 4], -R[o + 7]], low = floor_ + thick - (H[b * 3 + 1] + d[1] * long); if(low <= 0) return null; const flat = Math.hypot(d[0], d[2]), h = flat > .05 ? [d[0] / flat, d[2] / flat] : [0, -1], dy = clamp((floor_ + thick - H[b * 3 + 1]) / long, -1, .9), l = Math.sqrt(1 - dy * dy), to = [h[0] * l, dy, h[1] * l]; R.set(segment(to, [R[o], R[o + 3], R[o + 6]]), o); return {d:to, t:clamp(low / .12, 0, 1)};
}
function pose(dt){
  const m = BODY, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw); pA ??= rigPose(m.rig.bones.length); pB ??= rigPose(m.rig.bones.length);
  const ahead = b => (b.x - me.x) * sn + (b.z - me.z) * cs; clipAt(m.clips.walk, .5 + .5 * clamp((ahead(BOOT[0]) - ahead(BOOT[1])) / .72, -1, 1), pA);      // arms and shoulders follow the feet
  const want = me.down > 0 ? 0 : clamp(turnTo(me.yaw, me.want) * .6, -.75, .75); me.look += (want - me.look) * Math.min(1, dt * 9); if(Math.abs(me.look) < .01 && !want) me.look = 0;
  if(me.look){ const h = m.rig.bones.indexOf('head') * 4, a = Math.sin(me.look / 2), w = Math.cos(me.look / 2), [x, y, z, k] = pA.q.slice(h, h + 4); pA.q.set([w * x + a * z, w * y + a * k, w * z - a * x, w * k - a * y], h); }      // he looks where he's about to turn
  let drop = 0; if(me.down > me.dnPrev + .05) me.dn0 = me.down; me.dnPrev = me.down; legsIn = 1;
  if(me.down > 0){ const s = clamp(1 - me.down / me.dn0, 0, 1), k = smooth(0, .06, s) * (1 - smooth(.9, 1, s)); clipAt(m.clips.faceplant, s, pB); poseMix(pA, pB, k, pA); legsIn = 1 - k; drop = Math.max(0, m.rig.snow - me.sink) * clamp((m.rig.stand - pA.p[1]) / (m.rig.stand - m.rig.lie), 0, 1); }
  const y = me.y - me.sink - drop; M.set([cs * TALL, 0, -sn * TALL, 0, 0, TALL, 0, 0, sn * TALL, 0, cs * TALL, 0, me.x, y, me.z, 1]);
  BOOT.forEach((b, i) => { const dx = b.x - me.x, dz = b.z - me.z, g = height(b.x, b.z) - sinkAt(b.x, b.z) + b.lift, T = TARGET[i]; T.x = (dx * cs - dz * sn) / TALL; T.z = (dx * sn + dz * cs) / TALL; T.y = (g - (me.y - me.sink)) / TALL + .172; T.yaw = turnTo(me.yaw, b.yaw); T.tip = b.tip; });
  floor_ = (me.y - y) / TALL; pA.p[1] = me.down > 0 ? pA.p[1] : mix(pA.p[1], .795, .55) - .012; skin(m, pA, legs);
  ['footL', 'footR'].forEach((b, i) => { const k = m.rig.bones.indexOf(b) * 3, p = m.H, fx = p[k] * TALL, fz = (p[k + 2] + .04) * TALL; FEET[i] = [me.x + cs * fx + sn * fz, Math.max(me.y, y + TALL * (p[k + 1] - .17)), me.z - sn * fx + cs * fz]; });
}

// ---- sound: the site's own footsteps in the snow, quiet, never two alike; nothing until the first tap or key
const STEPS = [.74, .51, .53]; let ears, master, quiet_ = false, lastStep = -1; const tracks = []; try { quiet_ = localStorage.quiet === '1'; } catch {}      // the same switch as the cabin's
function listen(){ if(quiet_) return; const A = window.AudioContext || window.webkitAudioContext; if(!A) return; if(!ears){ ears = new A({latencyHint:'interactive'}); master = ears.createGain(); master.connect(ears.destination); STEPS.forEach((v, i) => fetch(ver(`sounds/step-snow-${i + 1}.wav`)).then(r => { if(!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => ears.decodeAudioData(b)).then(b => { tracks[i] = b; }).catch(() => {})); } if(ears.state === 'suspended' && !document.hidden) ears.resume(); }
function footfall(b){
  if(quiet_ || ears?.state !== 'running') return; let i; do i = Math.random() * 3 | 0; while(i === lastStep); lastStep = i; if(!tracks[i]) return;
  const s = ears.createBufferSource(), g = ears.createGain(), d = camAt(b.x, me.y, b.z)[2]; s.buffer = tracks[i]; s.playbackRate.value = .9 + Math.random() * .2; g.gain.value = STEPS[i] * .30 * (kindAt(b.x, b.z) === 3 ? .55 : 1) * (.85 + Math.random() * .3) * clamp(9 / d, .35, 1.1) * clamp(.4 + .4 * Math.hypot(me.vx, me.vz), .4, 1); s.connect(g).connect(master); s.start(); if(DEBUG) heard.push([i, +g.gain.value.toFixed(3)]);
}
const heard = [];
function hush(){ quiet_ = !quiet_; try { localStorage.quiet = quiet_ ? '1' : ''; } catch {} face(); if(!quiet_) listen(); if(master) master.gain.setTargetAtTime(quiet_ ? 0 : 1, ears.currentTime, .06); say(quiet_ ? 'Sound off.' : 'Sound on.'); }
const face = () => { $('sound').setAttribute('aria-pressed', !quiet_); $('sound').firstChild.src = ver(quiet_ ? 'ui/quiet.png' : 'ui/sound.png'); }; face(); $('sound').onclick = hush;
for(const n of ['pointerdown', 'pointerup', 'keydown']) addEventListener(n, listen, true);      // a finger only counts once it's lifted, a mouse at once
document.addEventListener('visibilitychange', () => { if(ears) document.hidden ? ears.suspend() : quiet_ || ears.resume(); });

// ---- one picture
let PW = 0, PH = 0, X0 = 0, Y0 = 0, SCALE = 1, sunA, sunB, frames = 0;
const camAt = (x, y, z, c = cam) => { const V = c.VP, w = V[3] * x + V[7] * y + V[11] * z + V[15]; return [((V[0] * x + V[4] * y + V[8] * z + V[12]) / w + 1) / 2 * W, (1 - (V[1] * x + V[5] * y + V[9] * z + V[13]) / w) / 2 * H, w]; };
function follow(now){      // on a narrow screen: keep him in view, moving the picture by whole pixels and only when he nears an edge
  const [px, py] = camAt(me.x, me.y + .9, me.z), one = (o, p, size, full, m) => { const want = clamp(clamp(o, p - size + m, p - m), 0, full - size); return clamp(Math.round(now ? want : o + clamp((want - o) * .25, -9, 9) + Math.sign(want - o) * .3), 0, full - size); };
  const x = one(X0, px, PW, W, Math.min(120, PW * .3)), y = one(Y0, py, PH, H, Math.min(70, PH * .3)), moved = x !== X0 || y !== Y0; X0 = x; Y0 = y; return moved;
}
const sees = (c, x, z, edge) => { const [u, v, w] = camAt(x, height(x, z), z, c), top = camAt(x, height(x, z) + 1.8, z, c)[1]; return w > 2.6 && u > edge && u < W - edge && v < H - 4 && top > 4; };
let since = 9;
function director(dt){      // the near camera has the pool and the foot of the ice; there is slack between coming and going so it can't flicker
  since += dt; const {a, b} = CAMS; if(!b || since < 1) return false; const to = cam === a ? me.z < -1.1 && sees(b, me.x, me.z, 40) ? b : a : me.z > -.1 || !sees(b, me.x, me.z, 14) ? a : b;
  if(to === cam) return false; cam = to; since = 0; follow(true); if(held){ held.cut = true; held.moved = false; } return true;
}
const box = u => gl.uniform4f(u.gBox, GR.x - GR.h / 2, GR.z - GR.h / 2, GR.nx * GR.h, GR.nz * GR.h);
function body(rt, MM, mirror){
  gl.bindFramebuffer(gl.FRAMEBUFFER, rt.f); gl.viewport(0, 0, rt.w, rt.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); use(HIM, {T:BODY.tex, L:FILM, D:cam.D, G:GTEX}); box(HIM);
  gl.uniformMatrix4fv(HIM.VP, false, cam.VP); gl.uniformMatrix4fv(HIM.M, false, MM); gl.uniform3fv(HIM.amb, light(me.x, me.z)); gl.uniform3fv(HIM.sunDir, SC.sun); gl.uniform3fv(HIM.sunCol, SC.sunlight); gl.uniform1f(HIM.mirror, mirror); gl.uniform1f(HIM.feet, me.y); drawBody(BODY); gl.disable(gl.DEPTH_TEST);
}
function draw(){
  const L = SC.sun, at = [me.x, me.y + .85, me.z]; sunA ??= norm(cross([0, 1, 0], L)); sunB ??= cross(L, sunA);
  body(RT.him, M, 0); const T = M.slice(); for(const i of [1, 5, 9]) T[i] *= -1; T[13] = .06 - T[13]; body(RT.twin, T, 1);
  gl.bindFramebuffer(gl.FRAMEBUFFER, RT.sun.f); gl.viewport(0, 0, 128, 128); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(OUTLINE.p); gl.uniformMatrix4fv(OUTLINE.M, false, M); gl.uniform3fv(OUTLINE.at, at); gl.uniform3fv(OUTLINE.A, sunA); gl.uniform3fv(OUTLINE.B, sunB); drawBody(BODY, true);
  if(!RT.pic || RT.pic.w !== PW || RT.pic.h !== PH){ if(RT.pic){ gl.deleteTexture(RT.pic.t); gl.deleteFramebuffer(RT.pic.f); } RT.pic = target(PW, PH, gl.NEAREST); }
  const u = SCENE; gl.bindFramebuffer(gl.FRAMEBUFFER, RT.pic.f); gl.viewport(0, 0, PW, PH); use(u, {P:cam.P, S:cam.S, D:cam.D, C:RT.him.t, X:RT.sun.t, K:MARKS, G:GTEX, R:RT.twin.t}); box(u);
  gl.uniform2f(u.O, X0, Y0); for(const [k, v] of [['E', cam.E], ['cR', cam.R], ['cU', cam.U], ['cF', cam.F], ['at', at], ['A', sunA], ['B', sunB], ['sunDir', L], ['foot0', FEET[0]], ['foot1', FEET[1]]]) gl.uniform3fv(u[k], v); gl.uniform2fv(u.ct, cam.t); gl.uniform2fv(u.cs, cam.s); cover();
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, PW, PH); use(DITHER, {W:RT.pic.t, K:cam.K}); gl.uniform2f(DITHER.V, PW, PH); gl.uniform2f(DITHER.O, X0, Y0); cover(); frames++;
}
function fit(){      // whole screen dots per picture dot, as on the site
  const d = devicePixelRatio || 1; document.documentElement.style.setProperty('--icon', Math.max(1, Math.round(2 * d)) / d + 'px');
  const r = stage.getBoundingClientRect(), w = Math.round(r.width * d), h = Math.round(r.height * d), n = Math.max(1, Math.floor(Math.min(w / LEAST[0], h / LEAST[1]))), pw = Math.max(1, Math.min(W, Math.ceil(w / n))), ph = Math.max(1, Math.min(H, Math.ceil(h / n)));
  SCALE = n / d; Object.assign(canvas.style, {width:pw * n / d + 'px', height:ph * n / d + 'px', left:Math.floor((w - pw * n) / 2) / d + 'px', top:Math.floor((h - ph * n) / 2) / d + 'px'});
  if(pw !== PW || ph !== PH){ if(!PW){ X0 = W - pw >> 1; Y0 = H - ph; } PW = canvas.width = pw; PH = canvas.height = ph; X0 = clamp(X0, 0, W - PW); Y0 = clamp(Y0, 0, H - PH); } follow(true); draw();
}

// ---- hands: a tap or a held finger, arrows or WASD, or a stick
const keys = new Set(), KEY = {ArrowUp:[0, 1], KeyW:[0, 1], ArrowDown:[0, -1], KeyS:[0, -1], ArrowLeft:[-1, 0], KeyA:[-1, 0], ArrowRight:[1, 0], KeyD:[1, 0]}; let held = null, asked = 0, ref = null;
function wish(){      // which way the keys or the stick point, across the ground. The view they started in counts until they're let go, so a cut can't turn him round
  let x = 0, y = 0; for(const k of keys){ x += KEY[k][0]; y += KEY[k][1]; }
  if(navigator.getGamepads) for(const g of navigator.getGamepads()){ if(!g) continue; const a = g.axes[0] || 0, b = g.axes[1] || 0, B = i => g.buttons[i]?.pressed ? 1 : 0; if(Math.hypot(a, b) > .25){ x += a; y -= b; } x += B(15) - B(14); y += B(12) - B(13); }
  const l = Math.hypot(x, y); if(l < .2){ ref = null; return null; } ref ??= cam; const f = norm([ref.F[0], 0, ref.F[2]]), r = norm([ref.R[0], 0, ref.R[2]]), s = Math.min(1, l) / l; return [(r[0] * x + f[0] * y) * s, (r[2] * x + f[2] * y) * s];
}
addEventListener('keydown', e => { if(!KEY[e.code] || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); keys.add(e.code); me.path = me.goal = null; wake(); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); held = null; });
const aim = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / SCALE, (e.clientY - r.top) / SCALE]; };
stage.addEventListener('pointerdown', e => { if(e.button || !cam) return; held = {id:e.pointerId, p:aim(e), moved:true}; try { stage.setPointerCapture(e.pointerId); } catch {} asked = 0; wake(); });
stage.addEventListener('pointermove', e => { if(held?.id !== e.pointerId) return; const p = aim(e); if(Math.hypot(p[0] - held.p[0], p[1] - held.p[1]) > (held.cut ? 22 : 6)){ held.p = p; held.moved = true; held.cut = false; } });      // after a cut the finger has to mean it
for(const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { if(held?.id !== e.pointerId) return; if(held.moved) lead(); held = null; });
function lead(){ if(me.down > 0 && held) return; held.moved = false; walkTo(pointed(held.p[0] + X0, held.p[1] + Y0)); }
stage.addEventListener('contextmenu', e => e.preventDefault());

// ---- the clock: twenty pictures a second while something moves, none at all while nothing does
let running = false, then = 0, quiet = 0;
function wake(){ quiet = 0; if(running || !cam || document.hidden) return; running = true; then = performance.now() - 1000 / FPS; requestAnimationFrame(tick); }
function tick(now){ if(!running) return; requestAnimationFrame(tick); const dt = now - then; if(dt < 1000 / FPS - 2) return; then = dt > 200 ? now : then + 1000 / FPS; advance(1 / FPS); }
function advance(dt){
  if(held?.moved && (asked -= dt) <= 0){ asked = .12; lead(); } const w = wish(); if(w) me.path = me.goal = null; for(let i = 0; i < 3; i++) step(dt / 3, w); director(dt); pose(dt); const slid = follow(); if(slid && held && !held.cut) held.moved = true; draw();
  if(!w && !held?.moved && !me.path && me.down <= 0 && swing < 0 && !me.look && !slid && Math.hypot(me.vx, me.vz) < .02 && ++quiet > 3){ me.vx = me.vz = me.spin = 0; running = false; }
}
document.addEventListener('visibilitychange', () => { if(document.hidden) running = false; else wake(); }); addEventListener('gamepadconnected', () => setInterval(() => { if(!running && wish()) wake(); }, 100), {once:true});
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); running = false; }); canvas.addEventListener('webglcontextrestored', () => location.reload());
addEventListener('resize', () => cam && fit());

load().then(() => {
  [me.x, me.z] = SC.start; me.y = height(me.x, me.z); standStill(); pose(1); fit(); canvas.dataset.ready = 1; if(SC.cams.b) loadCam('b').catch(() => {});      // the second view comes along behind
  if(DEBUG) window.__walk = {me, get BODY(){ return BODY; }, FEET, BOOT, heard, get ears(){ return ears?.state; }, CAMS, advance, draw, pose, step, height, kindAt, open, route, walkTo, pointed, camAt, sees, GR, M, stop(){ running = false; }, get swing(){ return swing; }, get running(){ return running; }, get frames(){ return frames; }, get cam(){ return cam === CAMS.b ? 'b' : 'a'; }, set cam(k){ cam = CAMS[k]; since = 0; follow(true); }, get view(){ return [X0, Y0, PW, PH, SCALE]; },
    bench(n){ const t = performance.now(), b = new Uint8Array(4); for(let i = 0; i < n; i++){ pose(.05); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); } return (performance.now() - t) / n; },
    put(x, z, yaw, walked = 0){ Object.assign(me, {x, z, y:height(x, z), yaw, want:yaw, vx:0, vz:0, sp:0, spin:0, look:0, path:null, goal:null, down:0, calm:9, sink:sinkAt(x, z)}); standStill(); for(let i = 0; i < walked; i++) step(1 / 60, [Math.sin(yaw), Math.cos(yaw)]); pose(0); follow(true); draw(); }};
}).catch(e => { console.error(e); say('Something didn’t load. Try again in a moment.'); });
