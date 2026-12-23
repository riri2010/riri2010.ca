// Hybrid: the engine behind the walking scenes. ENGINE.md says how a scene is made.
// A still picture with somebody walking about in it, the way games did it in the nineties. The picture, its depth, a second picture of
// the same view with the sun gone, the ground's height and the light at every spot all come out of the same 3D scene; he is drawn live
// into that, and the 256 colours are worked out last, over both.
'use strict';
const $ = id => document.getElementById(id), stage = $('stage'), canvas = $('pic'), EDIT = new URLSearchParams(location.search).has('edit'), DEBUG = EDIT || new URLSearchParams(location.search).has('debug');
const ENGINE = new URL('.', document.currentScript.src).href, DATA = new URL(window.SCENE_AT, document.baseURI).href, eng = f => ENGINE + f, dat = f => DATA + f;      // both are folders named after their contents
document.head.append(Object.assign(document.createElement('style'), {textContent:"/* the walking scenes: the page round the picture */\n:root{color-scheme:dark;--ink:#140c08;--cream:#f4ecd8;--glow:#ffc56a;--icon:2px}\n*{box-sizing:border-box}\nhtml,body{margin:0;height:100%}\nbody{cursor:url(ui/cursor-arrow.png) 0 0,auto;height:100vh;height:100svh;background:var(--ink);color:var(--cream);font:17px/1.35 Arimo,Arial,\"Liberation Sans\",sans-serif;display:flex;flex-direction:column;overflow:hidden}\n#stage{flex:1;min-height:0;position:relative;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}\n#pic{position:absolute;display:block;image-rendering:pixelated}\n#nav{position:absolute;pointer-events:none;--px:2px}#nav button{position:absolute;pointer-events:auto;display:flex;align-items:center;justify-content:center;padding:calc(6*var(--px));background:none;border:0;border-radius:4px;-webkit-tap-highlight-color:transparent}#nav button[hidden]{display:none}#nav button:focus-visible{outline:3px solid var(--glow);outline-offset:2px}\n#nav img{display:block;image-rendering:pixelated;width:calc(22*var(--px));height:calc(16*var(--px))}#back img{width:calc(23*var(--px))!important;height:calc(20*var(--px))!important}#left,#right{top:calc(50% - 14*var(--px))}#left{left:calc(-2*var(--px))}#right{right:calc(-2*var(--px))}#back{left:calc(50% - 17*var(--px));bottom:calc(-2*var(--px))}\n#left:hover img{transform:translateX(calc(-2*var(--px)))}#right:hover img{transform:translateX(calc(2*var(--px)))}#back:hover img{transform:translateY(calc(2*var(--px)))}\n#ways{position:absolute;pointer-events:none}#ways button{position:absolute;display:flex;align-items:center;justify-content:center;padding:0;background:none;border:0;border-radius:4px;opacity:0;transition:opacity .35s;pointer-events:none;-webkit-tap-highlight-color:transparent}#ways.on button{opacity:1;pointer-events:auto}#ways button:focus-visible{opacity:1;outline:3px solid var(--glow);outline-offset:2px}#ways img{display:block;image-rendering:pixelated;height:72%;width:auto}\n#stage:not(.touch) #nav button:not(:focus-visible){opacity:0;pointer-events:none}      /* a mouse has its arrow for a cursor */\n#map{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden}#map button{position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none}\nfooter{visibility:visible;flex:none;background-color:#3a2213;background-image:url(ui/footer.png);background-position:top;background-size:calc(480*var(--icon)) calc(40*var(--icon));image-rendering:pixelated;box-shadow:0 0 14px rgb(0 0 0/.7);position:relative;padding:8px 12px;display:flex;align-items:center;gap:12px}\n#line{margin:0;flex:1;min-height:40px;display:flex;align-items:center;padding:4px 12px;background:rgb(14 7 3/.66);border:2px solid;border-color:#1a0d06 #855733 #9a6740 #2a170b;border-radius:4px}\n#home{min-height:40px;padding:4px 14px;display:flex;align-items:center;color:var(--cream);text-decoration:none;background:rgb(14 7 3/.8);border:2px solid;border-color:#855733 #1a0d06 #2a170b #9a6740;border-radius:4px}\n#home:hover{border-color:var(--glow);color:var(--glow)}#home:focus-visible{outline:3px solid var(--glow);outline-offset:2px}\n#sound,#spots{flex:none;min-height:40px;min-width:48px;display:flex;align-items:center;justify-content:center;padding:4px;background:rgb(14 7 3/.8);border:2px solid;border-color:#855733 #1a0d06 #2a170b #9a6740;border-radius:4px}#sound:hover,#spots:hover{border-color:var(--glow)}#sound:focus-visible,#spots:focus-visible{outline:3px solid var(--glow);outline-offset:2px}#spots[aria-pressed=true]{background:#a8641c;border-color:var(--glow)}#sound img,#spots img{width:calc(16*var(--icon));height:auto;display:block;image-rendering:pixelated}\nnoscript p{margin:0;padding:14px}\n@media(max-width:600px){body{font-size:16px}footer{flex-wrap:wrap;gap:8px 12px}#line{order:-1;flex-basis:100%;min-height:54px}#home{margin-right:auto}}      /* two lines of words always fit, so the picture never jumps */\n@media(max-height:480px){footer{padding:3px 10px}#line,#home,#sound,#spots{min-height:34px;padding-top:2px;padding-bottom:2px;font-size:15px}}\na,button{cursor:url(ui/cursor-hand.png) 10 1,pointer}#stage.hand{cursor:url(ui/cursor-hand.png) 10 1,pointer}\n".replaceAll('url(', 'url(' + ENGINE)}), Object.assign(document.createElement('link'), {rel:'icon', type:'image/svg+xml', href:eng('icon.svg')}));      // hybrid.css, put in by build.py
let FPS = 20;      // skating asks for thirty
const W = 640, H = 350, LEAST = [310, 300], TALL = 1.05;      // the model is 1.72 m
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
const DEPTH = `uniform sampler2D D; uniform vec2 dR; float far_(vec3 t){ return dR.x * exp((floor(t.r * 255. + .5) * 16. + floor(t.g * 255. + .5) / 16.) / 4095. * dR.y); }\n`;
const GROUND = 'uniform vec4 gBox; uniform sampler2D G; vec4 ground(vec2 p){ return texture2D(G, (p - gBox.xy) / gBox.zw); }\n';      // height, what it is, how high the shade reaches, clear ice or snow
// him, in linear light: the sky and everything the snow and rock throw back (from six sides, as measured in the scene), plus the sun where it reaches, then through the same film as the picture
const HIM = program(`attribute vec3 aPos, aNor; attribute vec2 aUv; uniform mat4 VP, M; uniform vec3 amb[6], sunDir, sunCol; varying vec3 vA, vS, vW; varying vec2 vUv; varying float vD;
void main(){ vec4 w = M * vec4(aPos, 1.); vec3 n = normalize(mat3(M) * aNor), q = n * n;
  vA = q.x * (n.x > 0. ? amb[0] : amb[1]) + q.y * (n.y > 0. ? amb[2] : amb[3]) + q.z * (n.z > 0. ? amb[4] : amb[5]); vS = sunCol * max(dot(n, sunDir), 0.);
  vW = w.xyz; vUv = aUv; gl_Position = VP * w; vD = gl_Position.w; }`, DEPTH + GROUND + `uniform sampler2D T, L; uniform float mirror, feet; uniform vec4 haze; varying vec3 vA, vS, vW; varying vec2 vUv; varying float vD;
vec3 film(vec3 c){ c = clamp((log2(max(c, vec3(1e-6))) + 11.) / 16., 0., 1.) * 23.; float b = floor(min(c.b, 22.)); vec2 p = vec2(c.r + .5, c.g + .5); vec3 lo = texture2D(L, (p + vec2(b * 24., 0.)) / vec2(576., 24.)).rgb, hi = texture2D(L, (p + vec2(b * 24. + 24., 0.)) / vec2(576., 24.)).rgb; return mix(lo, hi, c.b - b); }
void main(){ float a = 1.;
  if(mirror < .5){ vec2 g = vec2(floor(gl_FragCoord.x * .5) + .5, 350. - floor(gl_FragCoord.y * .5) - .5) / vec2(640., 700.); vec3 near = texture2D(D, g).rgb, back = texture2D(D, g + vec2(0., .5)).rgb; float d = vD - .02;
    if(d > far_(back)) discard; if(d > far_(near)) a = 1. - near.b; }      // behind twigs too thin to fill a pixel: only as much of him as shows between them
  float shade = ground(vW.xz).b * 2.4, lit = smoothstep(shade - .12, shade + .12, abs(vW.y - feet) + .06);
  vec3 c = texture2D(T, vUv).rgb; c = pow(c, vec3(2.2)); c = mix(vec3(dot(c, vec3(.21, .72, .07))), c, .76) * 1.18 * (vA + vS * lit);      // his paint is a little louder than anything out here
  gl_FragColor = vec4(film(mix(c, haze.rgb, haze.a)) * a, a); }`, ['aPos', 'aNor', 'aUv']);
// his outline seen from the sun: what the shadow is cut from
const OUTLINE = program('attribute vec3 aPos; uniform mat4 M; uniform vec3 at, A, B; void main(){ vec3 w = (M * vec4(aPos, 1.)).xyz - at; gl_Position = vec4(dot(w, A) / 1.3, dot(w, B) / 1.3, 0., 1.); }', 'void main(){ gl_FragColor = vec4(1.); }', ['aPos']);
const SCENE = program(FULLSCREEN, DEPTH + GROUND + `uniform vec2 O; uniform sampler2D P, S, C, X, K, R; uniform vec3 E, cR, cU, cF, at, A, B, sunDir, foot0, foot1; uniform vec2 ct, cs; uniform vec4 puff[6]; uniform vec2 breath; uniform float far6[6], cloud, day; uniform vec4 mBox, fBox; uniform vec2 gY;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }
float soft(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
void main(){      // row 0 is the top until the last step turns it over
  vec2 g = floor(gl_FragCoord.xy) + O; vec2 uv = (g + .5) / vec2(640., 350.); vec4 lit4 = texture2D(P, uv); vec3 lit = lit4.rgb, shade = texture2D(S, uv).rgb;
  vec3 dn = texture2D(D, uv * vec2(1., .5)).rgb, df = texture2D(D, uv * vec2(1., .5) + vec2(0., .5)).rgb; float z = dn.b >= .5 ? far_(dn) : far_(df);
  vec3 w = E + (cF + cR * ((uv.x * 2. - 1.) + cs.x) * ct.x + cU * ((1. - uv.y * 2.) + cs.y) * ct.y) * z; vec4 gr = ground(w.xz); vec2 gp = (w.xz - gBox.xy) / gBox.zw;
  bool in_ = gp.x > 0. && gp.y > 0. && gp.x < 1. && gp.y < 1.; float onGround = in_ ? 1. - smoothstep(.10, .20, abs(w.y - (gr.r * gY.x + gY.y))) : 0.;
  // the shadow he throws, softer the farther it falls: there the picture without its sun shows through
  vec3 q = w - at; float along = -dot(q, sunDir), k = 0.; vec2 s = vec2(dot(q, A), dot(q, B)) / 1.3;
  if(max(abs(s.x), abs(s.y)) < 1.2){ float r = .008 + .010 * max(along, 0.); s = s * .5 + .5; k = (texture2D(X, s).r * 2. + texture2D(X, s + vec2(r, r * .4)).r + texture2D(X, s + vec2(-r, -r * .4)).r + texture2D(X, s + vec2(-r * .4, r)).r + texture2D(X, s + vec2(r * .4, -r)).r) / 6.; k *= smoothstep(-.42, -.22, along); }
  // his tracks: pits with their floors in the shade, and a bright lip on the side facing the sun
  vec2 mp = (w.xz - mBox.xy) / mBox.zw; float on = mp.x > 0. && mp.y > 0. && mp.x < 1. && mp.y < 1. ? onGround : 0., m = texture2D(K, mp).r * on, m2 = texture2D(K, mp + sunDir.xz * .09 / mBox.zw).r * on;
  if(fBox.z > 0. && on == 0.){ vec2 fp = (w.xz - fBox.xy) / fBox.zw; m = m2 = texture2D(K, fp).a * onGround; }      // farther off
  k = max(k, m * .8);
  vec3 c = mix(lit, shade, k) * (1. - (.16 + .12 * cloud) * m); c += (lit - shade) * .35 * max(0., m2 - m) * (1. - k);
  // where his boots meet the ground
  vec3 a0 = w - foot0, a1 = w - foot1; float o = .42 * exp(-dot(a0, a0) * 38.) + .42 * exp(-dot(a1, a1) * 38.) + .17 * exp(-min(dot(a0, a0), dot(a1, a1)) * 6.); if(cloud > 0.){ vec3 a2 = w - (foot0 + foot1) * .5; o += cloud * .20 * exp(-dot(a2, a2) * 1.5); }      // under cloud he throws no shadow, only takes a little of the sky away round him
  c *= 1. - min(o, .55);
  // what blades have cut: white in whatever light falls there
  float cutIn = (1. - lit4.a) * onGround; if(cutIn > 0.) c = mix(c, vec3(.80, .89, .95) * day * (.62 + .45 * smoothstep(.02, .45, dot(c, vec3(.3, .6, .1)))), cutIn * .92);
  // the pool's clear ice gives him back, dimly
  float ice = onGround * (1. - smoothstep(.55, .8, gr.a)) * (1. - smoothstep(.42, .68, dot(shade, vec3(.3, .6, .1))));      // not where snow lies on it
  if(ice > 0.){ vec4 b = texture2D(R, vec2(uv.x + sin(g.y * 1.7) * .0012, 1. - uv.y)); c = c * (1. - b.a * .34 * ice) + b.rgb * .30 * ice; }
  // cold air breathing out of the ice: soft puffs, torn by noise, hidden by whatever stands nearer
  float fog = 0.; for(int i = 0; i < 6; i++){ vec2 d = (g + .5 - puff[i].xy) / puff[i].z; d.y *= 1.25; fog += puff[i].w * exp(-dot(d, d) * 2.2) * smoothstep(-.25, .25, z - far6[i]); }
  if(fog > .004){ vec2 t = g / breath.y; fog *= .25 + 1.15 * soft(t * vec2(1., 1.4) + vec2(-breath.x * .22, breath.x * .35)) * soft(t * 2.3 + vec2(breath.x * .3, 9.)) * 1.7; c = mix(c, vec3(.74, .82, .87) * day, clamp(fog, 0., .72)); }
  vec4 h = texture2D(C, vec2(uv.x, 1. - uv.y)); gl_FragColor = vec4(c * (1. - h.a) + h.rgb, 1. - h.a); }`, ['a']);      // the alpha keeps the glow of a spot behind him
const FRAME = program(FULLSCREEN, 'uniform vec2 O; uniform sampler2D P, S; uniform float lamp; void main(){ vec2 uv = (floor(gl_FragCoord.xy) + O + .5) / vec2(640., 350.); gl_FragColor = vec4(mix(texture2D(P, uv).rgb, texture2D(S, uv).rgb, lamp), 1.); }', ['a']);
const DITHER = program(FULLSCREEN, `uniform vec2 V, O; uniform sampler2D W, K, N; uniform float dim, plain;
float bayer(vec2 p){ float v = 0.; for(int i = 0; i < 3; i++){ vec2 b = mod(p, 2.); v = v * 4. + mod(b.x + b.y, 2.) * 2. + b.y; p = floor(p / 2.); } return v; }
void main(){ vec2 p = vec2(floor(gl_FragCoord.x), V.y - 1. - floor(gl_FragCoord.y)), g = p + O; vec4 w = texture2D(W, (p + .5) / V); vec3 c = floor(mix(w.rgb, vec3(1., .773, .416), texture2D(N, (g + .5) / vec2(640., 350.)).r * w.a) * dim * 255. + .5); if(plain > .5){ gl_FragColor = vec4(c / 255., 1.); return; } vec3 s = floor((c * 31. + bayer(mod(g + vec2(5., 3.), 8.)) * 4.) / 255. + .0005);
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
  return {tex, n, pb, ub, out:new Float32Array(n * 6), rig:{bones:rg.bones, parent:rg.parent, head:Float32Array.from(rg.head), blade:Object.entries(rg.blade).map(([bn, pts]) => [rg.bones.indexOf(bn) * 12, pts]), snow:rg.snow, lie, stand:clips.rest.p[1]}, clips, P, N, I, J:acc(pr.attributes.JOINTS_0), W:acc(pr.attributes.WEIGHTS_0),
    vp:new Float32Array(P.length), vn:new Float32Array(N.length), R:new Float32Array(nb * 9), H:new Float32Array(nb * 3), S:new Float32Array(nb * 12)};
}
async function loadProp(url){      // something rigid he wears: parts, each riding on one bone
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8, acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3}[a.type], T = {5126:Float32Array, 5123:Uint16Array, 5125:Uint32Array}[a.componentType]; return new T(buf.slice(o, o + n * T.BYTES_PER_ELEMENT)); };
  const me = J.meshes[0], pr = me.primitives[0], P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), iv = J.bufferViews[J.images[0].bufferView], link = URL.createObjectURL(new Blob([new Uint8Array(buf, bin + (iv.byteOffset || 0), iv.byteLength)], {type:J.images[0].mimeType})), img = await image(link); URL.revokeObjectURL(link);
  const d = new Float32Array(I.length * 6), uv = new Float32Array(I.length * 2); I.forEach((i, k) => { d.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2]], k * 6); uv.set([T[i * 2], T[i * 2 + 1]], k * 2); }); const pb = gl.createBuffer(), ub = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); return {pb, ub, tex:picture(img), parts:me.extras.parts};
}
function onBone(m, name, A, o){      // o = A * that bone's turn and place
  const S = m.S, s = m.rig.bones.indexOf(name) * 12; for(let c = 0; c < 4; c++) for(let r = 0; r < 4; r++) o[c * 4 + r] = A[r] * S[s + c] + A[4 + r] * S[s + 4 + c] + A[8 + r] * S[s + 8 + c] + (c === 3 ? A[12 + r] : 0); return o;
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
    legs?.(b, H, R); if(m === BODY) HOLD?.bone(b, H, R);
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
const B4 = new Float32Array(16);
function drawWorn(u, A){ if(!SKATES || !me.skates) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, SKATES.tex); for(const q of SKATES.parts){ gl.uniformMatrix4fv(u.M, false, onBone(BODY, q.bone, A, B4)); gl.bindBuffer(gl.ARRAY_BUFFER, SKATES.pb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); if(u === HIM){ gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindBuffer(gl.ARRAY_BUFFER, SKATES.ub); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 8, 0); } gl.drawArrays(gl.TRIANGLES, q.first, q.count); } }

// ---- the time of day and the weather: the site's own reckoning (its index.html has the same lines, and keeps the weather in the same place), asked once on arrival and kept for the visit
// ?tod=night picks any look, ?weather=clear, overcast or snow picks the weather. A scene has pictures for noon and for the looks named in now.json; any other look means noon.
const TIMES = ['sunrise', 'noon', 'sunset', 'dusk', 'night', 'ocday', 'ocdusk', 'ocnight'], PLACE = [55.76, -120.24], LOOKS = window.SCENE_LOOKS || []; let LOOK = null, skyLook = 'noon';
function sunAt(ms){      // how high the sun is over PLACE, in degrees, and whether it's still morning
  const R = Math.PI / 180, d = ms / 864e5 - 10957.5, a = (357.529 + .98560028 * d) * R, l = (280.459 + .98564736 * d + 1.915 * Math.sin(a) + .02 * Math.sin(2 * a)) * R, tilt = 23.439 * R;
  const ra = Math.atan2(Math.cos(tilt) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(tilt) * Math.sin(l)), h = ((280.4606 + 360.9856474 * d + PLACE[1]) * R) - ra, lat = PLACE[0] * R;
  return {high:Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(h)) / R, morning:Math.sin(h) < 0};
}
function lookUnder(ms, w){
  const {high, morning} = sunAt(ms), cloudy = w.clouds >= 80;
  return high < -8 ? (cloudy ? 'ocnight' : 'night') : high < -1 ? (cloudy ? 'ocdusk' : 'dusk') : high < 6 ? (cloudy ? 'ocdusk' : morning ? 'sunrise' : 'sunset') : cloudy ? 'ocday' : 'noon';
}
async function weather(){
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${PLACE[0]}&longitude=${PLACE[1]}&current=cloud_cover,weather_code`, {credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(15000)}); if(!r.ok) throw Error(r.status);
  const {cloud_cover:c, weather_code:k} = (await r.json()).current; if(!Number.isFinite(c) || !Number.isFinite(k)) throw Error('no weather');
  return {clouds:k === 3 || k >= 45 ? Math.max(c, 90) : c, snow:{71:.4, 73:.7, 75:1, 77:.3, 85:.5, 86:1}[k] ?? 0, at:Date.now()};
}
async function skyNow(){      // the last answer is good for half an hour; when a new one takes more than a second, the old one does, or else a clear sky
  const q = new URLSearchParams(location.search), CLEAR = {clouds:0, snow:0, at:0}, pick = {clear:CLEAR, overcast:{clouds:100, snow:0, at:0}, snow:{clouds:100, snow:1, at:0}}[q.get('weather')];
  if(pick) return pick; let old = null; try { old = JSON.parse(localStorage.weather); if(![old.clouds, old.snow, old.at].every(Number.isFinite)) old = null; } catch { old = null; }
  const age = Date.now() - old?.at; if(age >= 0 && age < 18e5) return old;
  const fresh = Promise.resolve().then(weather).then(w => { try { localStorage.weather = JSON.stringify(w); } catch {} return w; }).catch(() => null);
  return await Promise.race([fresh, new Promise(r => setTimeout(r, 1000, null))]) ?? old ?? CLEAR;
}
async function getLook(){      // {json, bytes} of the look he arrives under, or nothing for noon
  if(!LOOKS.length) return null; const q = new URLSearchParams(location.search).get('tod'), k = TIMES.includes(q) ? q : lookUnder(Date.now(), await skyNow()); skyLook = BYLAMP ? 'noon' : k; if(BYLAMP || !LOOKS.includes(k)) return null;
  try { const zip = typeof DecompressionStream === 'function', get = f => fetch(dat(`looks/${k}/${f}`)).then(r => { if(!r.ok) throw Error(r.status); return r; }), [json, bytes, film] = await Promise.all([get('light.json').then(r => r.json()), get(zip ? 'light.gz' : 'light.raw').then(r => r.arrayBuffer()).then(unpack), image(dat(`looks/${k}/film.png`))]); LOOK = k; return {json, bytes, film}; }
  catch(e){ console.warn(e); return null; }
}
const pic = f => dat((LOOK ? `looks/${LOOK}/` : '') + f);

// ---- loading
function image(src){ return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('picture ' + src)); i.src = src; }); }
let PARKED = null; const BYSLED = new URLSearchParams(location.search).get('with') === 'sled';      // what he left standing: {x, z, yaw, draw(program, mirror)}
let LAMP = null, HOLD = null, FILMPIC; const BYLAMP = DEBUG && new URLSearchParams(location.search).has('lamp');      // the scene by lamplight, a test (lamp.js)
let RIDE = null;      // something that moves him instead of his own legs, through window.Hybrid: for now the debug snowmobile (sled_module.js)
let SKATES = null, SKATING = null, SC, GR, BODY, FILM, GTEX, MARKS, CAMS = {}, cam, RT;      // everything that has arrived
async function colours(pal, idle_){      // a little at a time when he's already walking. For each of 32768 colours: its two nearest of the 255, and how much of the second (the site's own table)
  const n = pal.length / 3, out = new Uint8Array(256 * 129 * 4), near = (r, g, b) => { let best = 1e9, w = 0; for(let i = 0, j = 0; i < n; i++, j += 3){ const x = r - pal[j], y = g - pal[j + 1], z = b - pal[j + 2], d = 3 * x * x + 4 * y * y + 2 * z * z; if(d < best){ best = d; w = i; } } return w; };
  for(let k = 0; k < 32768; k++){ if(idle_ && !(k & 2047)) await new Promise(ok => setTimeout(ok, 8)); const r = (k >> 10) * 255 / 31, g = (k >> 5 & 31) * 255 / 31, b = (k & 31) * 255 / 31, a = near(r, g, b), A = a * 3, c = near(2 * r - pal[A], 2 * g - pal[A + 1], 2 * b - pal[A + 2]), C = c * 3, x = pal[C] - pal[A], y = pal[C + 1] - pal[A + 1], z = pal[C + 2] - pal[A + 2], l = x * x + y * y + z * z;
    out[k * 4] = a; out[k * 4 + 1] = c; out[k * 4 + 2] = l ? clamp(Math.round(64 * ((r - pal[A]) * x + (g - pal[A + 1]) * y + (b - pal[A + 2]) * z) / l), 0, 64) : 0; out[k * 4 + 3] = 255; }
  for(let i = 0; i < n; i++) out.set([pal[i * 3], pal[i * 3 + 1], pal[i * 3 + 2], 255], (32768 + i) * 4); return out;
}
function setCam(k){      // where a frame's camera stands: known for all of them from the start
  const c = SC.cams[k], [tx, ty] = c.t, [sx, sy] = c.s, n = .3, f = Math.max(60, c.far || 0), a = (f + n) / (f - n), b = 2 * f * n / (f - n);
  const rows = [c.R.map((v, i) => v / tx - sx * c.F[i]), c.U.map((v, i) => v / ty - sy * c.F[i]), c.F.map(v => v * a), c.F], off = rows.map((r, i) => -dot(r, c.E) - (i === 2 ? b : 0));
  c.k = k; c.rank ??= 0; c.next ??= []; c.dR = [c.depth?.[0] ?? 1.2, Math.log((c.depth?.[1] ?? 40) / (c.depth?.[0] ?? 1.2))]; c.VP = new Float32Array([0, 1, 2].flatMap(i => rows.map(r => r[i])).concat(off)); CAMS[k] = c;
}
function loadCam(k, idle_){ const c = CAMS[k]; if(!c.got) c.lampOn = lampLit; return c.got ??= Promise.all([image(pic(`${k}-${c.lamp && lampLit ? 'lamp' : 'lit'}.webp`)), c.sunless ? null : image(pic(`${k}-${c.lamp && lampLit ? 'lampshade' : 'shade'}.webp`)), image(dat(`${k}-depth.png`)), colours(Uint8Array.from(atob(c.pal), v => v.charCodeAt(0)), idle_)]).then(([lit, shade, depth, table]) => { c.P = picture(lit); c.S = shade ? picture(shade) : c.P; c.D = picture(depth); c.K = fill(texture(), 256, 129, table); c.ready = true; return c; }).catch(e => { c.got = null; throw e; }); }
async function relamp(){      // a lantern left burning (or put out) inside shows through the ice outside
  for(const c of Object.values(CAMS)) while(c.lamp && c.ready && c.lampOn !== lampLit){ const on = lampLit, [P, S] = await Promise.all([image(pic(`${c.k}-${on ? 'lamp' : 'lit'}.webp`)), c.sunless ? null : image(pic(`${c.k}-${on ? 'lampshade' : 'shade'}.webp`))]); if(!c.ready) break; for(const t of new Set([c.P, c.S])) gl.deleteTexture(t); c.P = picture(P); c.S = S ? picture(S) : c.P; c.lampOn = on; }
}
function stock(){      // the frames he could step into next are fetched ahead; the ones farther off are let go
  const keep = new Set([cam.k, ...cam.next]); for(const c of Object.values(CAMS)) if(c.ready && !keep.has(c.k)){ for(const t of new Set([c.P, c.S, c.D, c.K])) gl.deleteTexture(t); c.P = c.S = c.D = c.K = null; c.ready = false; c.got = null; } (async () => { if(!barred()) for(const k of cam.next) await loadCam(k, true); })().catch(() => {});
}
async function unpack(buf){ const b = new Uint8Array(buf); return b[0] === 31 && b[1] === 139 ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : b; }
function lay(b, look){      // the ground: only the tiles that matter are in the file. Heights in cm, what it is, how high the shade reaches, clear ice or snow; then the light measured over it
  const g = SC.ground, {nx, nz, tile:t} = g, tw = Math.ceil(nx / t), T = g.tiles || Array.from({length:tw * Math.ceil(nz / t)}, (_, i) => i), n = T.length * t * t, u = g.u || 100, cm = new Float32Array(nx * nz), edge = SC.ice ? new Uint8Array(nx * nz) : null, sheet = SC.ice ? new Uint8Array(nx * nz) : null, hid = g.hid ? new Uint8Array(nx * nz) : null, kind = new Uint8Array(nx * nz), px = new Uint8Array(nx * nz * 4), scale = 255 / (g.yr * u); let i = 0, brush = null;
  for(const q of T){ const X = q % tw * t, Z = Math.floor(q / tw) * t; let first = 0; for(let z = 0; z < t; z++){ let v = first; for(let x = 0; x < t; x++, i++){ v = v + (b[i] << 8 | b[n + i]) & 65535; if(!x) first = v; const cx = X + x, cz = Z + z; if(cx >= nx || cz >= nz) continue; const c = cz * nx + cx; cm[c] = v; kind[c] = b[2 * n + i] & 7; if(b[2 * n + i] > 7) (brush ??= new Uint8Array(nx * nz))[c] = b[2 * n + i] >> 3; px[c * 4] = clamp(Math.round(v * scale), 0, 255); px[c * 4 + 1] = kind[c] * 80; px[c * 4 + 2] = b[3 * n + i]; px[c * 4 + 3] = b[4 * n + i]; if(edge){ edge[c] = b[5 * n + i]; sheet[c] = b[6 * n + i]; } if(hid) hid[c] = b[(edge ? 7 : 5) * n + i]; } } }
  let o = ((edge ? 7 : 5) + (hid ? 1 : 0)) * n; if(look){ b = look.bytes; SC.probe = look.json.probe; o = 0; if(look.json.shade){ o = n; i = 0; for(const q of T){ const X = q % tw * t, Z = Math.floor(q / tw) * t; for(let z = 0; z < t; z++) for(let x = 0; x < t; x++, i++) if(X + x < nx && Z + z < nz) px[((Z + z) * nx + X + x) * 4 + 2] = b[i]; } } }      // another look: its own shade on the ground, and its own light
  const p = SC.probe, m = p.nx * p.nz * 18; p.v = new Float64Array(m); for(let k = 0; k < m; k++) p.v[k] = (b[o + k] << 8 | b[o + m + k]) / (p.unit || 1000); return {...g, u, cm, kind, px, edge, sheet, hid, brush};
}
const SLUG = location.pathname.split('/').filter(Boolean).at(-1), zonesFile = fetch('zones.json', {cache:'no-cache'}).then(r => r.ok ? r.json() : null).catch(() => null);      // beside the page, so it can be swapped by itself
async function getZones(){ const j = await zonesFile; let own = null; if(DEBUG) try { own = JSON.parse(localStorage['zones:' + SLUG]); } catch {} const pick = own || j; if(pick?.scene && pick.scene !== SLUG) return console.warn('these zones are for another scene:', pick.scene); ZONES = sorted(pick); }
const ONLY = !!window.SCENE_ROOMS;      // a scene of first-person frames alone: nobody walks, so no ground, no light, no man
async function loadRooms(){
  if(LOOKS.length){ const q = new URLSearchParams(location.search).get('tod'), k = TIMES.includes(q) ? q : lookUnder(Date.now(), await skyNow()); if(LOOKS.includes(k)) LOOK = k; }
  SC = await fetch(dat('scene.json')).then(r => r.json()); SC.indoors = !!LOOK; RT = {pic:null, spots:fill(texture(), W, H, new Uint8Array(W * H), gl.LUMINANCE)}; cam = {k:'', next:[]}; await getZones(); const from = SC.entrances?.[ASK.get('from')]?.room; await getRooms(from).catch(e => { if(!LOOK) throw e; console.warn(e); LOOK = null; SC.indoors = false; return getRooms(from); }); ONLY_ = from && ROOMS.rooms[from] ? from : ROOMS.first;
}
let ONLY_ = null; function enterRoom(k){ mode = 'room'; leaving = false; room = k; dim = 0; shown(); fade(1, .5); }
async function load(){
  if(ONLY) return loadRooms();
  let bytes, film, look; const zip = typeof DecompressionStream === 'function'; [SC, bytes, film, BODY, look] = await Promise.all([fetch(dat('scene.json')).then(r => r.json()), fetch(dat(zip ? 'ground.gz' : 'ground.raw')).then(r => r.arrayBuffer()).then(unpack), image(dat('film.png')), loadRig(eng('rider_foot.glb')), getLook(), getZones()]);
  if(look){ const j = look.json; film = look.film; for(const k of ['sun', 'sunlight', 'soft', 'day', 'air', 'indoors']) if(j[k] !== undefined) SC[k] = j[k]; for(const k in j.cams){ delete SC.cams[k].sunless; Object.assign(SC.cams[k], j.cams[k]); } }
  GR = lay(bytes, look); FILMPIC = film; FILM = picture(film, gl.LINEAR); GTEX = fill(texture(gl.LINEAR), GR.nx, GR.nz, GR.px); GR.px = null; KIND = SC.kinds || KIND; for(const k of Object.keys(SC.cams)) setCam(k);
  RT = {him:target(W * 2, H * 2, gl.LINEAR, true), twin:target(W, H, gl.LINEAR, true), sun:target(128, 128, gl.LINEAR), pic:null, spots:fill(texture(), W, H, new Uint8Array(W * H), gl.LUMINANCE)}; cam = await loadCam(SC.entrances?.[ASK.get('from')]?.frame || SC.first);
}

// ---- the ground
const ICE = 2, cell = (x, z) => { const i = Math.round((x - GR.x) / GR.h), j = Math.round((z - GR.z) / GR.h); return i < 0 || j < 0 || i >= GR.nx || j >= GR.nz ? -1 : j * GR.nx + i; };
const kindAt = (x, z) => { const c = cell(x, z); return c < 0 ? 0 : GR.kind[c]; }, open = (x, z) => kindAt(x, z) > 0;      // 0: no way, 1: snow, 2: bare ice, 3: a little snow on the ice
let KIND = [{sink:.115, deep:235, sound:1}, {sink:.115, deep:235, sound:1}, {sink:0, deep:0, sound:0}, {sink:.035, deep:110, sound:.55}]; const sinkAt = (x, z) => KIND[kindAt(x, z)].sink;      // how far boots go in, how dark the print is, how loud the step is; a scene can bring its own
function aside(){ const p = PARKED, s = Math.sin(p.yaw), c = Math.cos(p.yaw), dx = me.x - p.x, dz = me.z - p.z, a = clamp(dx * s + dz * c, -.9, 1.1), ox = dx - s * a, oz = dz - c * a, d = Math.hypot(ox, oz) || .01; if(d < .62){ const x = me.x + ox / d * (.62 - d), z = me.z + oz / d * (.62 - d); if(open(x, z)){ me.x = x; me.z = z; } } }      // round what is parked, not through it
function height(x, z){ const u = clamp((x - GR.x) / GR.h, 0, GR.nx - 1.001), v = clamp((z - GR.z) / GR.h, 0, GR.nz - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, d = GR.cm, k = j * GR.nx + i, r = GR.nx; return mix(mix(d[k], d[k + 1], a), mix(d[k + r], d[k + r + 1], a), b) / GR.u + GR.y0; }
function light(x, z){      // from six sides, between the places it was measured
  const p = SC.probe, u = clamp((x - p.x) / p.step, 0, p.nx - 1.001), v = clamp((z - p.z) / p.step, 0, p.nz - 1.001), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, o = new Float32Array(18);
  for(const [q, w] of [[j * p.nx + i, (1 - a) * (1 - b)], [j * p.nx + i + 1, a * (1 - b)], [(j + 1) * p.nx + i, (1 - a) * b], [(j + 1) * p.nx + i + 1, a * b]]) for(let k = 0; k < 18; k++) o[k] += p.v[q * 18 + k] * w; return o;
}
// Boot prints lie in a picture of the ground from above. A big ground has two in one: what lies near the camera, sharp, and all of it, coarser, for whatever is farther off. They stay as long as the visit lasts; only a cut has the near one pressed again.
let MN = 0, marks, MW = null, FW = null; const PRINTS = [];
function prints(){
  const w = GR.nx * GR.h, h = GR.nz * GR.h, all = w <= 36 && h <= 36, S_ = Math.max(w, h); if(MW && (all || MW.cam === cam)) return;
  if(!MN){ MN = all ? 512 : 2048; marks = new Uint8Array(MN * MN * (all ? 1 : 2)); MARKS = texture(gl.LINEAR); if(!all) FW = {x:GR.x - GR.h / 2, z:GR.z - GR.h / 2, w:S_, h:S_}; }
  if(all) MW = {x:GR.x - GR.h / 2, z:GR.z - GR.h / 2, w, h}; else { const f = norm([cam.F[0], 0, cam.F[2]]), N = 48; MW = {cam, x:Math.round(cam.E[0] + f[0] * 19) - N / 2, z:Math.round(cam.E[2] + f[2] * 19) - N / 2, w:N, h:N}; for(let k = 0; k < marks.length; k += 2) marks[k] = 0; }
  for(const q of PRINTS) stamp(MW, 0, q[0], q[1], q[2], q[3], false, q[4], q[5]); fill(MARKS, MN, MN, marks, all ? gl.LUMINANCE : gl.LUMINANCE_ALPHA);
}
function press(x, z, yaw){ const deep = KIND[kindAt(x, z)].deep; if(!deep) return; if(PRINTS.push([x, z, yaw, deep]) > 60000) PRINTS.splice(0, 5000); if(!MW) return; stamp(MW, 0, x, z, yaw, deep, true); if(FW) stamp(FW, 1, x, z, yaw, deep, true); }
function mark(x, z, yaw, deep, long, wide){ if(!MW || !deep) return; if(PRINTS.push([x, z, yaw, deep, long, wide]) > 60000) PRINTS.splice(0, 5000); stamp(MW, 0, x, z, yaw, deep, true, long, wide); if(FW) stamp(FW, 1, x, z, yaw, deep, true, long, wide); }      // any oval, half as long and half as wide as this in metres: a ski's or a track's
function stamp(B, ch, x, z, yaw, deep, now, long = .17, wide = .075){      // one print: a sole's outline, turned the way he's facing. In the coarse picture it is as big as a dot allows, and as faint as it is smaller than that
  const s = MN / B.w, t = MN / B.h, cx = (x - B.x) * s, cz = (z - B.z) * t, fat = Math.max(1, .75 / (wide * s)), r = Math.ceil(Math.max(.24, long * 1.4, wide * 1.45 * fat) * s), n = 2 * r + 2; if(cx < -r || cz < -r || cx > MN + r || cz > MN + r) return; const N = FW ? 2 : 1, x0 = clamp(Math.floor(cx - r), 0, MN - n), z0 = clamp(Math.floor(cz - r), 0, MN - n), sn = Math.sin(yaw), cs = Math.cos(yaw), part = now && new Uint8Array(n * n * N), d_ = deep / Math.sqrt(fat);
  for(let j = 0; j < n; j++) for(let i = 0; i < n; i++){ const dx = (x0 + i + .5 - cx) / s, dz = (z0 + j + .5 - cz) / t, f = (dx * sn + dz * cs) / long, w = (dx * cs - dz * sn) / (wide * fat), k = ((z0 + j) * MN + x0 + i) * N; marks[k + ch] = Math.max(marks[k + ch], d_ * (1 - smooth(.75, 1.35, Math.hypot(f, w)))); if(part) for(let c = 0; c < N; c++) part[(j * n + i) * N + c] = marks[k + c]; }
  if(now){ gl.bindTexture(gl.TEXTURE_2D, MARKS); gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, z0, n, n, FW ? gl.LUMINANCE_ALPHA : gl.LUMINANCE, gl.UNSIGNED_BYTE, part); }
}

// ---- finding the way: straight if nothing is in it, otherwise round (A* over 20 cm squares, then the corners pulled tight)
let roomy = false; const room_ = (x, z) => open(x, z) && (!roomy || (open(x - .17, z) && open(x + .17, z) && open(x, z - .17) && open(x, z + .17)));      // with some elbow room, where there is any
const brushAt = (x, z) => { if(!GR.brush) return 0; const c = cell(x, z); return c < 0 ? 0 : GR.brush[c]; };      // 1: thin twigs, 2: boughs and hanging tops. He can force his way through both
const lost = (x, z) => { const c = cell(x, z); return c >= 0 && GR.hid[c]; };      // where a tree would hide him
function clear(ax, az, bx, bz){ const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / .06); let gone = 0, thick = 0; for(let i = 1; i <= n; i++){ const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n; if(!room_(x, z)) return false; if(GR.brush && brushAt(x, z) && ++thick > 5) return false; if(GR.hid && lost(x, z) && ++gone > 15) return false; } return true; }
function nearest(x, z){ if(open(x, z)) return [x, z]; for(let r = .1; r < 9; r += .1) for(let a = 0, n = Math.ceil(r * 40); a < n; a++){ const p = x + Math.sin(a / n * 6.283) * r, q = z + Math.cos(a / n * 6.283) * r; if(open(p, q)) return [p, q]; } return null; }
let RG = null, RF, RS, RN = 0, HK = new Float64Array(4096), HV = new Int32Array(4096), hn = 0;
function hpush(p, v){ if(hn === HK.length){ const a = new Float64Array(hn * 2), b = new Int32Array(hn * 2); a.set(HK); b.set(HV); HK = a; HV = b; } let i = hn++; while(i && HK[i - 1 >> 1] > p){ HK[i] = HK[i - 1 >> 1]; HV[i] = HV[i - 1 >> 1]; i = i - 1 >> 1; } HK[i] = p; HV[i] = v; }
function hpop(){ const t = HV[0], p = HK[--hn], v = HV[hn]; if(hn){ let i = 0; for(;;){ let c = 2 * i + 1; if(c >= hn) break; if(c + 1 < hn && HK[c + 1] < HK[c]) c++; if(HK[c] >= p) break; HK[i] = HK[c]; HV[i] = HV[c]; i = c; } HK[i] = p; HV[i] = v; } return t; }
let tight = false;
function route(ax, az, bx, bz){ if(GR.h > .15){ roomy = true; const r = way(ax, az, bx, bz); roomy = false; if(r.whole) return r; } return way(ax, az, bx, bz); }
function way(ax, az, bx, bz){
  if(!tight && clear(ax, az, bx, bz)) return Object.assign([[bx, bz]], {whole:true});
  const coarse = GR.h > .15, q = .2, nx = Math.floor(GR.nx * GR.h / q), nz = Math.floor(GR.nz * GR.h / q), at = k => [GR.x + (k % nx) * q, GR.z + Math.floor(k / nx) * q], key = (x, z) => clamp(Math.round((z - GR.z) / q), 0, nz - 1) * nx + clamp(Math.round((x - GR.x) / q), 0, nx - 1);
  if(!RG){ RG = new Float32Array(nx * nz); RF = new Int32Array(nx * nz); RS = new Uint32Array(nx * nz); } RN++; hn = 0; const s = key(ax, az), e = key(bx, bz); RS[s] = RN; RG[s] = 0; RF[s] = -1; hpush(0, s); let best = s, bh = 1e9; const [ex, ez] = at(e); let left = roomy ? 3000 + Math.hypot(ax - bx, az - bz) * (GR.hid ? 700 : 400) * (GR.brush ? 1.6 : 1) : 1e9;
  while(hn && left-- > 0){ const k = hpop(), i0 = k % nx, j0 = Math.floor(k / nx); if(k === e){ best = e; break; } const hh = Math.hypot(GR.x + i0 * q - ex, GR.z + j0 * q - ez); if(hh < bh){ bh = hh; best = k; }
    for(let dj = -1; dj < 2; dj++) for(let di = -1; di < 2; di++){ if(!di && !dj) continue; const i = i0 + di, j = j0 + dj; if(i < 0 || j < 0 || i >= nx || j >= nz) continue; const m = j * nx + i, mx = GR.x + i * q, mz = GR.z + j * q; if(m !== e && !room_(mx, mz)) continue; if(di && dj && coarse && (!open(mx, GR.z + j0 * q) || !open(GR.x + i0 * q, mz))) continue; const c = Math.fround(RG[k] + Math.hypot(di, dj) * q * (GR.hid && lost(mx, mz) ? 4 : 1) * (GR.brush ? 1 + 1.1 * brushAt(mx, mz) : 1)); if(RS[m] !== RN || c < RG[m]){ RS[m] = RN; RG[m] = c; RF[m] = k; hpush(c + Math.hypot(mx - ex, mz - ez), m); } } }
  const pts = []; for(let k = best; k !== -1; k = RF[k]) pts.push(at(k)); pts.reverse(); if(pts.length > 1) pts.shift(); if(best === e) pts.push([bx, bz]); const out = []; let i = 0, p = [ax, az]; if(tight){ pts.whole = best === e; return pts; }      // caught on the short way: this time square by square
  while(i < pts.length){ let j = Math.min(pts.length - 1, i + 150); while(j > i && !clear(p[0], p[1], pts[j][0], pts[j][1])) j--; out.push(pts[j]); p = pts[j]; i = j + 1; } out.whole = best === e; return out;
}
function seen_(p){      // a tap on a tree doesn't send him behind it, but to where he can be seen beside it
  if(!p || !GR.hid || !lost(...p)) return p; for(let r = .2; r < 3; r += .2) for(let a = 0, n = Math.ceil(r * 20); a < n; a++){ const x = p[0] + Math.sin(a / n * 6.283) * r, z = p[1] + Math.cos(a / n * 6.283) * r; if(open(x, z) && !lost(x, z)) return [x, z]; } return p;
}
function pointed(px, py){      // the spot on the ground under a point of the picture
  const u = px / W * 2 - 1 + cam.s[0], v = 1 - py / H * 2 + cam.s[1], d = cam.F.map((f, i) => f + cam.R[i] * u * cam.t[0] + cam.U[i] * v * cam.t[1]), x1 = GR.x + (GR.nx - 1) * GR.h, z1 = GR.z + (GR.nz - 1) * GR.h; let last = null;
  for(let t = 1; t < (cam.far || 40); t += .04){ const x = cam.E[0] + d[0] * t, y = cam.E[1] + d[1] * t, z = cam.E[2] + d[2] * t; if(x < GR.x || x > x1 || z < GR.z || z > z1){ if(last) break; continue; } last = [x, z]; if(y <= height(x, z)) break; }
  if(!last) return null; const q = seen_(nearest(...last)); if(q && Math.hypot(q[0] - last[0], q[1] - last[1]) > .6) q.beyond = true; return q;
}

// On a trail a tap at the end of what a frame shows, or on whatever stands beyond, means: go on. A scene's `along` lines say where the trail runs; `secret` names the ones (by number) that nothing gives away until he has been to their end.
// Each is taken as he'd walk it, from one clear spot to the next.
let WAYS = null, known = false; const secret = L => !known && SC.secret?.includes(L.n);
function lines(){ return WAYS ??= (SC.along || []).map((L_, n) => { const L = [], o = [], free = p => open(...p) && [[.4, 0], [-.4, 0], [0, .4], [0, -.4]].every(d => open(p[0] + d[0], p[1] + d[1])); let last = 0; L_.forEach((p, i) => { const end = i === L_.length - 1, q = i && !end ? (i - last >= 4 && free(p) ? p : null) : nearest(...p); if(!q) return; if(L.length) L.push(...route(...L.at(-1), ...q)); else L.push(q); last = i; }); o.push([...L[0]]); for(let i = 1; i < L.length; i++){ const [a, b] = [L[i - 1], L[i]], m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]))); for(let k = 1; k <= m; k++) o.push([mix(a[0], b[0], k / m), mix(a[1], b[1], k / m)]); } const q = o.map(p => nearest(p[0], p[1])).filter(Boolean); q.n = n; q.own = q.map(p => owner(...p)); return q; }); }
const nearOn = (L, x, z) => { let j = 0, d = 1e9; L.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] - z); if(e < d){ d = e; j = i; } }); return [j, d]; };
function onward(px, py, dest){      // where a tap leads: {0: x, 1: z, way: the way out it means, if any}
  const out = w => Object.assign([...w.go], {way:w}), plain = () => { if(!dest) return dest; const k = wanted(dest[0], dest[1]).k, w = k !== cam.k && outs().find(w => w.to === k && !w.hidden); return w ? Object.assign([dest[0], dest[1]], {way:w}) : dest; };
  if(!SC.along || !cam.zone) return plain(); let best = null;
  for(const L of lines()){ const [mine, off] = nearOn(L, me.x, me.z); if(off > 9) continue; const within = i => inside(cam.zone.poly, L[i][0], L[i][1]); let a = mine, b = mine; while(a > 0 && within(a - 1)) a--; while(b < L.length - 1 && within(b + 1)) b++;      // the stretch of it this frame has
    for(let i = Math.max(0, a - 8); i < Math.min(L.length, b + 9); i++){ const [u, v, w] = camAt(L[i][0], height(L[i][0], L[i][1]), L[i][1]); if(w < 1) continue; const d = Math.hypot(u - px, (v - py) * .8) + (L.n ? 6 : 0); if((!best || d < best.d) && (d < 26 || !secret(L))) best = {d, i, a, b, mine, L}; } }
  if(!best || best.d > 130) return plain(); const {i, a, b, mine, L} = best, here_ = !dest || Math.hypot(dest[0] - me.x, dest[1] - me.z) < 1.3, off = !dest || dest.beyond, at = dest ? nearOn(L, dest[0], dest[1]) : [i, 0]; if(dest && !off && at[1] > 3) return plain();      // a real place away from the trail
  const go = n => { const fore = n >= (a + b) / 2, w = outs().find(w => w.L === L && w.dir === (fore ? 1 : -1)); return w ? out(w) : Object.assign([...L[clamp(n, 0, L.length - 1)]]); };
  if(here_ && Math.abs(i - mine) < 7){ const over = n => { const p = L[clamp(n, 0, L.length - 1)], [u, v] = camAt(p[0], height(p[0], p[1]), p[1]), g = pointed(u, v); return !g || Math.hypot(g[0] - p[0], g[1] - p[1]) > 3; }, all = q => [3, 4, 5, 6, 7, 8].filter(n => over(mine + n * q)).length, f = all(1), k = all(-1); if(Math.abs(f - k) > 2) return go((f > k ? b : a) + (f > k ? 4 : -4)); }      // standing on the brow of a hill: where the trail drops out of sight right behind him, that way is on
  const fore = i > mine || (i === mine && mine >= b - 1), end = fore ? b : a; if(here_ && Math.abs(i - mine) < 7 && Math.abs(mine - end) > 2) return dest;      // a tap on himself
  if(!here_ && !off && Math.abs(at[0] - end) > 2) return plain(); if(!here_ && off && Math.abs(i - end) > 5) return plain(); return go(end + (fore ? 4 : -4));
}
// ---- ways out: where each leads on the picture, and the frame beyond. On a trail they follow from its lines; other scenes list theirs (`ways`: {frame: [{to, at [x, z], go [x, z]}...]}); a hotspot with `leave` is one too.
// Pointing at one turns the cursor into an arrow; a phone shows them as arrows on the picture for a while. The bottom strip of a picture is always the way back.
const ARROWS = JSON.parse('{"cur-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAvklEQVR42mNgGAUUAhFutv8i3Gz/ydXPNNAeYKRGCGATf/P1F+OQCAEWahn0+OEZFL6svMl/YkJi+IQArhAhFBIDnwsoycPY4h4XkJU3wZo7Bk8IEOsTSgF6SAzfXIAL7FzZxsDAwMDgHl71f3CFwLUTu8gyQMvCjSh1MPNPrlkxSEtCdJdRKyTQfV63+tIgzQUwl5EKmnCEACGfD78WESx/o6cpXD4ffu0B9FxEyOejreLhlwaI9fGgC4FRAADOdl4GMaqSeQAAAABJRU5ErkJggg==","go-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAuElEQVR42mNgGAXkAhFutv/EqGOileFkGfz44RmChjORGyQww3FZwEhsmCEbiA5k5U0Y3nz9xYhhMDbFpAJ0w5molVrQg4aFmklx58o2BgYGBgb38Kr/VDP42oldDCfXrIDzWWCCxAItCzechtatvsTAwMDA8ObrL0YWBgYGFJtIMRzmIJihyJHHwsDAALeJGNAENRjZ6+iGkl1WnN3S839agsl/fBmELINhhlK9dKO6oaQUm6MADgAGyVuLMS6otwAAAABJRU5ErkJggg==","cur-down-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA00lEQVR42mNkwAFEuNn+I/PffP3FyEADwMQwwIARl88fPzyDIi4rb0KTkBg8IYDL5+iA2iEx4CHAAvP5zpVtRGmAhZCsvMl/aoTEwIcAjHFyzQoUCS0LN6qGBCyk0dUNfAjAXFS3+tJ/BgYGhiY0BZSGBHqJOnjTALVDAov4IA8BaofE0CsHqB0SQz8ECIXEsAkBkmsyYtsNxLYjBn8awAWundhFlDpYWsFVZwydEIDFfVOoHtb2w/AtB9Dr87rVl0iyoGnYlQPklhu4+pgDHgKjAAAQKnsjysS8vgAAAABJRU5ErkJggg==","go-down-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAyklEQVR42u3VvQ2DMBAF4MfJcuOWKVJQZ4JswDopPE0kMgETEImKgh7R0kaR0jgNRMTyH7bLvM4n/MncGQEYUgqukDul4Oq1DCoVJx2dpx4AME990snJhG5JwcmGpuJUCq5kXWHsWutDMTgtz3dxbQY87resOAFAKm6qfYcXi9ve4ue6HcVdQ2d6YcWVXNen88WKu8JMxVA8+MuLaYttqOTasMeznVjHs8Nbxq71tsQ7PP3yy7o63A7mQwFg3woZCBcxPwLXPPCPng+l3ZmlBDXroQAAAABJRU5ErkJggg==","cur-down":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAxklEQVR42mNkIBKIcLP9ZyABvPn6i5EYdUwMAwxYSNXw+OEZvPKy8iYkmTfgITDqgFEHjDpg1AGjDhh1ACOx9T2hWpDUWhHWXhg8IYAeEjtXtjEwMDAwaFm4UWTBtRO7GBgYGBjcw6uwtpQGb4vo5JoVKHxSQwLmc3RzBn+bEBZHdasv/WdgYGBoQpMnFBLoPq9bfQlvK3nwpgFSQ4JUnw+dfgGhkEDPNcT6fPDVBaT2EZtC9VDESfX50A0BXLUnqT4fNCEAAM8UWGTlAc2MAAAAAElFTkSuQmCC","go-down":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAA0ElEQVR42mNkwANEuNn+45N/8/UXIy45FgYC4PHDM1jFZeVN8OpjYqARGDV41OBRg/EARnxlA67sjCtbI5cdTNgkmkL1GHaubCPoqp0r2xiaQvWwFkhM2EqsutWXGE6uWUHQ4JNrVjDUrb6EtZRjwlUc1q2+xHDtxC6chl47sQunoQQj7+SaFVgNv3ZiF1E+wlvQT0sw+X92S8//728u/f/+5tL/s1t6/k9LMPlPqBIg2nCYwVQxFNnws1t6/p/d0kO0oSzEGk5RmBJyNSlBAABDxW3K2p+l1gAAAABJRU5ErkJggg==","cur-down-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAwklEQVR42mNkoBEQ4Wb7j8x/8/UXIzZ1TAwDDBhp5fPHD8+giMvKm2ANieETArh8jg7QQ2LohwCxPoeBayd2MTAwMDC4h1cNjjTAgstHuPItpT4/uWbFIC8HCJVglPq8bvWlwZULWHBJwHwoK2/yH5s4pT4fNGmAhZACYn1Mqs+HTgjQyufDLwRI9fnwCwFSfT74QgBXGQ9L3bQCg6c2hIXAzpVtWFM3rdLC4MsF6D6G+YjctuKgLwkZye3TDZtcMAoAJ7SDhU9IInkAAAAASUVORK5CYII=","go-down-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAuklEQVR42u3VPQoCMRAF4JdhSZM25/A2XsfCwrMoegE9gcJWW9gv224rgk2sFiSbn8kkpa/Px+RlIEBlrNEOrWONdu95cCGcatBp7AEA09ivJqdadImPUws0hFMrFACe9xv22w2s0Y5aoo/LEbvzgPn1UcRZn1I0WsUvLkGj8PIIUhQAutihFJhDxXucQ1dw7upcVDQxBxXBHDT5eKEKSqL8jq+nQ7SCkqm7FOBX4A+RwhX3N+D0+k8wX5PSphPzdbsBAAAAAElFTkSuQmCC","cur-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAr0lEQVR42mNgGAVkAhFutv8i3Gz/KTWHaaA9wkKKj2nhgMEfAjCfP354BkVcVt5kmIcALp8PuzTASKnPKU0LgycE6BXn6CE38LkA5vOdK9sGxAGDpxw4uWYFioSWhRtRBlw7sWuIh8Cbr78YGRgYGOpWX/rPwMDA0ISmAFdIwHyOHnJDNw2QGhIwn9etvjTMakNCIQEDMJ/D1A+/9gCxITH82gOktoqHfBoY7RmNAgCM40pVI+UNjAAAAABJRU5ErkJggg==","go-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAvUlEQVR42mNgGAWkABFutv+k6mGihaEEDRbhZvv/+OEZsnzJgs+V5BrKwMDAwEisK2XlTcg3mBKvozuChVpexwhjEW62/ztXtlE9ibIwMDAwnFyzAi6gZeFGHYPffP3FWLf60n8GBgaGJjyGXzuxi3QXv/n6i5GBgYGhbvWl/01IkjALrp3YheIrktMxzPXohp9cs4KhbvUl6pQNItxs/6clmPw/u6XnP7nZGq8F0xJMqG8wsusHTbE5CuAAAE/pTAOudFDuAAAAAElFTkSuQmCC","cur-up-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA/klEQVR42mNgGOmAEV1AhJvtPzL/zddfjLR0ANOgCQGYzx8/PIOiQFbehCILCIXggIcAC7rAtRO7GBgYGBi0LNwYsIUILjC/JImBgYGBoW71JZLSzuALgZNrVqCEALGAVJ8PvlxAKDcQArDcMuRCgIVaBsFCTFbe5P/QzgW4ygUYIJQ7SA2JwRsCMJ/DygV0QK2QGLwhAPM5rISDgSYqhwTTkGsRweSbQvUYGBgYGMxDIkiqO9BLzMGbBnClWph43epL/8lJEztXtjEwMDAwuIdX/R+cIUBsGU5qSOAqV4Z+bUgoJHCVK4MmF1C914NeThBqMw6/ECC1jzngIQAAJGWOBMGA0JQAAAAASUVORK5CYII=","go-up-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAABJUlEQVR42mNgGAVQwIjMEeFm+49L4ZuvvxhJMZgFXeDxwzNYFcrKm/wnxTImYl3w+OEZhscPzzA0heoR5QMmUsOubvUlooKFiVaRh2HwtRO7CAYJvkjGafDJNSuICm9ChmOElQg32//HD8/AXa5l4YZTs6y8Cc7wZsEmeO3ELhSX4zL88cMzDLLyJv+xGY7V4JNrVjDUrb7EwMDAwNBEpuFYgwI5nYpws/1vCtVjMA+JIClYmAhl3zdffzHWrb7EcHLNCrwpBj1Cic7/pLqcmViDv/3+23jy9psGNcbXDOx8nAyiMspYI12N8TXDydtvGphJyU34DIelJGKzPM5gmZZg8v/slp7/399c+n92S8//aQkm/4nJkSQZTjVD0Q2nqqGEah0Acc2oEeC/Da0AAAAASUVORK5CYII=","cur-up":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAsklEQVR42mNkIBOIcLP9R+a/+fqLkRxzmBgGGDCS6/PHD8+giMvKm5AVEkMnBHD5HB2QGhKDPwSI9Tm5ITF4Q4Bcn5MaEoMvBGA+37myDUVcy8KNJIOvndiFwncPr8IaEgMeAiy4JE6uWYFVnFBIwHyOS/+gSwMsuGq3utWXUBQ2ERkCMJ+j60e3B5YWRuuCAQ+BUQeMOmDUAaMOYCFVA3o9P/JCgNh6fvj2jIgFQ6Y2BACQDk1Rh+eEvwAAAABJRU5ErkJggg==","go-up":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAyElEQVR42u3TIQ6DMBQG4J+G1NTWLvMTqImdYDfgOhMIzlKyXgBOQBNUBZ5gsYRkplOQZYFSGFsmeO6lr19emv6AY3FGDWfUYMvijJqu0aZrtDNO8KUiLtvWVTH0dVXAZWuyBF2Ck6WoK/7bN+aMmjSJZy+nSTy5NRlDozCAkgJlnk2iZZ5BSYEoDEZx/x0FgNtdAwAiAKfLdRRWUgxz/d2mfXh97635FQBwOJ7xCv1PQHZ4h7crf27AFuuPYCXFKng20rZzW6SfBYBRh0A8JdcAAAAASUVORK5CYII=","cur-up-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA20lEQVR42mNgGOmAkdYWiHCz/Ufmv/n6C8VOpkEfAug+IBU8fngGhS8rb4ISEgMeAiyEFMBcCguJplA9BgYGBobEnnkkWXTtxC6s4oM/BNBDom71pf+QECDNopNrVgzxEKAU1K2+NDjLARZSSzT0fE0pGPwhQKrP0fO7loXbEA0Bcn2OK78PnRCg1Oew/A4DTYM9BBip7XP0km7Qt4hYYC7cubKNqj7H1Z4YvLkAPf+il2Ck+hxXSAy+EEBv6TQRaNGQ6nOGIVMOoOdbWOuXUItm+IUAsSXYsAkBAPsrh7MdCK5GAAAAAElFTkSuQmCC","go-up-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAA8ElEQVR42mNgGAVQwEiqBhFutv+45N58/QU3j4VUQx4/PINVray8CQqfCZ/BMBc0heoxPH54Bqeh2AATIQVvvv5irFt9ieQwZqJV5DERE1mEguDaiV2kGUyMoQwMDAwn16wgPrkRMhTmSi0LNwZZeROUpIYzuRFjKDZX4jWYWENhKaWJmJxHiqEwr8MyEXpQMFFiKDYDUVxMrqH4ALMIN9v/plA9BnY+TgZRGWWqGMrAwMDA/O3338aTt980qDG+xjCcXEMxUsO0BJP/Z7f0/P/+5tL/s1t6/k9LMPmPr5gky3CqGYpuOFUNJaaWIBYAAB3KqX4f1a3GAAAAAElFTkSuQmCC","cur-back":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAxUlEQVR42mNkwAFEuNn+M1ABvPn6ixGfPBPDAANGXD5//PAMVSyQlTfBGxIDHgIstPI5sWDgQ4BYn8PicviFAKWpePiHALEAV8k56EtCqjvg8cMzKDlKhJvtP756ZfikAWwhgZab/mNLE4M/BGA+gfmA0hBBD4mhkwaoXUvCcsbgaRHRqz2AXrcM3jbhzpVtVLXIPbyKYVCWA4yEUmlTqB5JBpqHRBDl88EfAqT2kGAhBQsBQj4fOiFAbouI2DbkgIfAKAAAZ8dXOe/TbAMAAAAASUVORK5CYII=","cur-back-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAw0lEQVR42mNkIABEuNn+M1ABvPn6ixGbOBPDAANGQj5//PAMVSySlTfBGhIDHgIs9LIIFpKy8ib/kUNi8KcBSn1MKE0M3hCgFBDKRYMmBFjILQlxlWykgsEbAug+R8rHVHXA4AsBatcBQycESPU5oZKSWHMGPgRILfOpnTYGPgRgJRq12n6ktowGX20IC4mdK9uoapF7eNXgbBMSbBGhh8TJNStIsqBu9aUh2i/AFRKwEID5jNwe0dAJAVxl/7BpEY0CAOadV6Z6y9HGAAAAAElFTkSuQmCC","go-back":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAUCAYAAABmvqYOAAABBUlEQVR42mNkIAKIcLP9J6TmzddfjOhijMQY+PjhGYIOkJU3wbCABZehxBhICDChG/z44RmyDN65sg0j+BjRDcblZWIAwWAhJixJChZcrsZlsAg3239iUhATuZH1+OEZgkmUiZLUQMgCJkqTGz4L4IZfO7ELZ2ZCx8RawELIVaT44NqJXf/dw6vgiQAlne9c2cagZeFGcc68dmIXg3t4FWaY4woeYg2FGfzm6y9GRvTw3bmyjWjDkH157cQuhpNrVjDUrb6EGSzoBVdTqB5eg+tWX4LHCcy3yOFNdJFLIBKxGkw2EOFm+//9zaX/Z7f0/J+WYEJUUUCS4cQYzEiu4fiqNxgAAKzom9BClqwNAAAAAElFTkSuQmCC","go-back-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAUCAYAAABmvqYOAAABFklEQVR42q1UrRKCQBC+YxgKlcrQDSRm9AnkBXQw+hwEA8Fk9h0cq0WegICFYHesVxlnKGvQ0xMW9jz98u737c+3yxkCz3WAERB1w6kYjhFfLyWVx/wgIoVsZgi1AD+IABOx2lUfd2sjoeul7IyTm8y7XXl7XLID22RRchTUbiyKxHMdwLoRdcPVpaodyXiLItZxzteV/0rcS/4PYnShfcS6LjoXeZdcenw0mWrbjjz/IdJvcS5yFifp2+eibnicpHDcPQJMRdRxdC7Ucx3I5iEbzxYfAlhSH9SqO+ev/hYp4AcRy+bhIOlqX6HXjf4WVQC7QtOX8RLYLiM4HTZwExXo2lDrn4u64at9BdmP7uFUB0atP3EHbwaO53ARidcAAAAASUVORK5CYII=","cur-bend-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAy0lEQVR42mNgGOmAkVoGiXCz/Ufmv/n6iyizmQY6BFiobeDjh2cYGBgYGGTlTf4TExJMQyYNoMcxLp+jA1l5E7xpYvCHAMznuHxILMAVEoM3BKjlcxi4dmIXAwMDA4N7eBVKSAy+coBYn8N8BANaFm541Z1cs2KYlISEfAQLCXR1dasvDc5cQHIIoPsIBpoIqBs6JSGhXICrRIPpawrVI8rnw7c9QKzPh18IEOvjQRcCow5gIba2G3khgKu2G3YhwEhq+5/SfD/oQgAA69tmam1wNAcAAAAASUVORK5CYII=","go-bend-right":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAx0lEQVR42mNgGExAhJvtPyE1TLQynGyDHz88g9dwRnJc+vjhGThfVt6EgYGBgeHN11+MRBmMyzXIhiIDWXkTFMMZiXEVsQDZcCZqGcrAwMCwc2Ub3KdM1DL02oldDCfXrIDzWUjRCANaFm5YDa1bfQkeFCzkuAbZcGyGEm0wTCMMNGGRw5vccIUxelIS4Wb73xSqx8DAwIDVUJLCGB3AfIDNUIoMxmUgRWUFIUMpKoSGn8Es+HIYVQ1Gz2HkAkZiqxtiUgIyAAA3CnFeER2FXwAAAABJRU5ErkJggg==","cur-bend-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA30lEQVR42mNgGOmAkViFItxs/5H5b77+YqSGA5gGOgRYiPX544dnGBgYGBhk5U2o6gCmQZsG0H2ODgiFBLFpZPCFACGfEwtgIUQoJAZPLoD5fOfKNqoYjJRr/uMLicFXDpxcswKFr2XhhlXjtRO7iFJHKCQGTwjAXFa3+tJ/BgYGhiY0hTAfwnyOHlKEQmLo1AWEQgLm87rVl1DEm4ZqCDASWxs2heqh+Bw9NRNbdwzeXECoVoOlCWqDwR8C1G4DDroQGHUAC7UNRK8lR14I4Kolh25dQG7fkdjyZMBDAADcSWPThxPJ6QAAAABJRU5ErkJggg==","go-bend-left":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAA5UlEQVR42mNgGCggws32nxx9TLQwFK/BItxs/x8/PEO2TxlxuRLZUFl5E4Y3X38xkm0wPlfKyptgFcdlISOlXsflGyaYoTtXtpEVlo8fnsEayfDIO7lmBcO1E7uoZjgLLJzqVl/63wQV1LJwQ9GIbCG6HC7AghwJ2Ay/dmIXw8k1K1A0EWM4C3oMIxsOC6K61Zfg/CYiDWbElTmaQvUYGBgYGOpWX0KJdVypBz11sOBKm3WrL/2npIzBmaXffP3FSGpuI7oQwpezKDaYZi4edAazkKOJmKxPlsHoOZHoDEJudYWcggA4UnCrBXR7KAAAAABJRU5ErkJggg=="}'), STRIP = 26, NAMES = {up:'Straight on', 'up-left':'On to the left', 'up-right':'On to the right', left:'To the left', right:'To the right', back:'Go back', down:'Towards you', 'down-left':'Back to the left', 'down-right':'Back to the right'};
function owner(x, z){ let best = null, top = -1; for(const c of Object.values(CAMS)) if(c.rank > top && enters(c, x, z)){ top = c.rank; best = c.k; } return best; }
function heading(c, at, go){      // the way he'd go on screen, in eighths of a turn; toward the camera is "back"
  const t = [go[0] - at[0], go[1] - at[1]], f = norm([c.F[0], 0, c.F[2]]), r = norm([c.R[0], 0, c.R[2]]), a = Math.atan2(t[0] * r[0] + t[1] * r[2], t[0] * f[0] + t[1] * f[2]) * 57.3, [u, v, w] = camAt(at[0], height(...at), at[1], c), side = w < 1 ? 0 : (u - W / 2) / (W / 2);
  if(Math.abs(a) > 118 || w < 1) return Math.abs(side) > .85 && Math.abs(a) < 150 ? 'down-' + (a < 0 ? 'left' : 'right') : 'back'; if(Math.abs(a) > 62 || (Math.abs(side) > .9 && a * side > 0)) return a < 0 ? 'left' : 'right';
  const [u2, v2, w2] = camAt(go[0], height(...go), go[1], c), b = w2 > 1 ? Math.atan2(u2 - u, Math.max(4, Math.abs(v - v2)) * 2) * 57.3 : a; return Math.abs(b) < 24 ? 'up' : (b < 0 ? 'up-left' : 'up-right');
}
function outs(c = cam){
  const z = ZONES?.frames?.[c.k]?.ways, q = outs_(c); return z ? q.map(w => { const h = z[w.to || w.spot]; return h ? {...w, ...h, zone:h.zone || [], arrow:h.arrow && h.arrow !== 'hand' ? h.arrow : w.arrow, own:!!h.arrow, hidden:false} : {...w, zone:[]}; }) : q;
}
function outs_(c){
  if(c.outs && c.outs.known === known) return c.outs; const o = []; o.known = known; const main = lines()[0], onMain = main?.own.includes(c.k);
  for(const L of lines()) for(let i = 0; i < L.length; i++) if(L.own[i] === c.k) for(const dir of [-1, 1]){ const j = L.own[i + dir], k = L.own[i + dir * 3] ?? j; if(!j || j === c.k || k === c.k || o.some(w => w.to === k && w.dir === dir && w.L !== L)) continue; let e = clamp(i + dir * 3, 0, L.length - 1); for(let n = 0; n < 14 && L[e + dir] && wanted(...L[e], c).k === c.k; n++) e += dir; e = clamp(e + dir * 2, 0, L.length - 1); const go = L[e], w = {to:k, L, dir, at:L[i], go, hidden:secret(L) && L !== main && onMain && !main.own.includes(k)}; w.arrow = heading(c, L[clamp(i - dir * 2, 0, L.length - 1)], L[clamp(i + dir * 2, 0, L.length - 1)]); o.push(w); }
  for(const w of SC.ways?.[c.k] || []) o.push({...w, arrow:w.arrow || heading(c, w.at, w.go)});
  for(const [k, q] of Object.entries(SC.spots || {})) if(q.leave && q.in?.[c.k]){ const x = SC.exits[q.leave]; o.push({to:'', spot:k, at:q.stand, go:x.walk || q.stand, arrow:heading(c, q.stand, x.walk || q.stand), name:q.name}); }
  const back = o.find(w => !w.hidden && w.arrow === 'back') || o.find(w => !w.hidden && w.arrow.startsWith('down')) || (o.filter(w => !w.hidden).length > 1 && o.find(w => !w.hidden && w.dir === -1)); if(back) back.back = true; return c.outs = o;
}
const strip = v => !drawn()?.ways && v > Y0 + PH - STRIP && outs().find(w => w.back);
function wayAt(u, v){ if(drawn()?.ways){ let best = null, a0 = 1e9; for(const w of outs()) if(inZone(w.zone, u, v)){ const a = Math.abs(w.zone.reduce((s, p, i) => { const q = w.zone[(i + 1) % w.zone.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)); if(a < a0){ a0 = a; best = w; } } return best; } const b = strip(v); if(b) return b; const q = onward(u, v, pointed(u, v)); return q?.way || null; }
function take(w){      // through it, all the way into the next frame
  if(!w || RIDE?.on || me.script || leaving) return; if(w.spot){ errand(w.spot); return; } me.errand = null; if(SKATING?.on){ SKATING.toward(w.go, w.to); wake(); return; } walkTo(nearest(...w.go)); wake();
}
// A scene can have times and ways he won't go in: `refuse`: [{look: [looks], on: 'sled', lacks: 'snowshoes', line}...]. What he came on and what he has with him are told in the address (?on=sled, ?gear=snowshoes,skates) until the ride says so itself.
let shake = 0; const GEAR = () => (ASK.get('gear') || '').split(',');
const barred = () => (SC.refuse || []).find(q => (!q.look || q.look.includes(skyLook)) && (!q.on || ASK.get('on') === q.on) && (!q.lacks || !GEAR().includes(q.lacks)));
function refuses(){ const q = barred(); if(!q) return false; me.path = me.goal = me.errand = null; if(shake <= 0) shake = 1.3; passing(q.line); wake(); return true; }
let turnBy = null; function edgeAt(u, v){      // in a first-person frame: [which way to turn, the arrow]
  const z = drawn()?.ways; if(z){ for(const n of ['back', 'left', 'right']) if(!$(n).hidden && inZone(z[n]?.zone, u, v)) return [n, z[n].arrow && z[n].arrow !== 'hand' ? z[n].arrow : n]; return null; }
  const n = v > Y0 + PH - STRIP ? 'back' : u < X0 + PW * .14 ? 'left' : u > X0 + PW * .86 ? 'right' : null; return n && !$(n).hidden ? [n, n] : null;
}
let mouse = null, cursor = ''; const curs = k => { if(k === cursor) return; cursor = k; stage.style.cursor = k ? `url(${ARROWS['cur-' + k]}) 16 16,auto` : ''; };
function point(){      // what the mouse is over, now that it or the picture has moved
  if(!mouse || !canvas.dataset.ready || stage.classList.contains('touch')) return; const u = mouse[0] + X0, v = mouse[1] + Y0, [x, y] = mouse; let k = null; turnBy = null;
  if(x >= 0 && y >= 0 && x < PW && y < PH && !RIDE?.on && !me.script && !leaving && !turning){ const spot = hotAt([u, v]);
    if(mode === 'room'){ if(spot){ const icon = here()[spot].icon; if(icon && icon !== 'hand') k = icon; } else if(!spot){ const e = edgeAt(u, v); if(e){ turnBy = e[0]; k = e[1]; } } }
    else if(spot){ const icon = here()[spot].icon; k = icon ? (icon === 'hand' ? null : icon) : SC.spots?.[spot].leave ? outs().find(w => w.spot === spot)?.arrow : null; } else { const w = wayAt(u, v); if(w) k = w === strip(v) || w.back && !w.own ? 'back' : w.arrow; } }
  curs(k);
}
let shownAt = -9, stood = 0, wayKey = '';
function signs(dt){      // the arrows on the picture: when a frame comes up, when he has stood still a while, and while the glass is on
  const box = $('ways'), riding = RIDE?.on, all = $('spots').getAttribute('aria-pressed') === 'true', walk = mode === 'walk' && !riding && !leaving && !me.script; shownAt += dt; stood = walk && !me.path && !held && !me.errand && Math.hypot(me.vx, me.vz) < .05 ? stood + dt : 0;
  const on = walk && (all || stage.classList.contains('touch') && (shownAt < 2.2 || stood > 3)), key = walk ? cam.k + known : ''; if(key !== wayKey){ wayKey = key; box.replaceChildren(...(walk ? outs().filter(w => !w.hidden) : []).map(w => { const b = document.createElement('button'), i = new Image(); i.alt = ''; b.type = 'button'; const a = w.back && !w.own ? 'back' : w.arrow; i.src = ARROWS['go-' + a]; b.setAttribute('aria-label', w.name || NAMES[a] || 'Go on'); b.append(i); b.onclick = () => take(w); b.way = w; return b; })); }
  box.classList.toggle('on', on); if(on || box.contains(document.activeElement)) placeSigns(); return on ? 0 : walk && stage.classList.contains('touch') && !on ? Math.max(.05, 3.05 - stood) : 1e9;
}
function placeSigns(){      // over the place itself where that's in view, else at the nearest edge
  const size = Math.max(44, 30 * SCALE), m = size / 2 / SCALE + 2, put = []; for(const b of $('ways').children){ const w = b.way; let [u, v, d] = camAt(w.at[0], height(...w.at) + .2, w.at[1]), x = u - X0, y = v - Y0; const a = w.back && !w.own ? 'back' : w.arrow;
    if(w.sign){ x = clamp(w.sign[0] - X0, m, PW - m); y = clamp(w.sign[1] - Y0, m, PH - m); } else if(a === 'back'){ x = PW / 2; y = PH - m; } else { if(d < 1){ x = a.includes('left') ? m : a.includes('right') ? PW - m : PW / 2; y = PH * .6; } if(a === 'left' || a === 'down-left') x = m; if(a === 'right' || a === 'down-right') x = PW - m; y = clamp(y, m + PH * .12, PH - 2.6 * m); x = clamp(x, m, PW - m); }
    for(const q of put) if(Math.abs(q[0] - x) < 2 * m && Math.abs(q[1] - y) < 2 * m) y = q[1] - 2 * m; put.push([x, y]); Object.assign(b.style, {width:size + 'px', height:size + 'px', left:x * SCALE - size / 2 + 'px', top:y * SCALE - size / 2 + 'px'}); }
}
// ---- walking
const me = {x:0, z:0, y:0, vx:0, vz:0, yaw:.4, spin:0, want:.4, look:0, sp:0, sink:.1, down:0, dn0:0, dnPrev:0, calm:4, path:null, goal:null, stuck:0, errand:null, script:null, duck:0, reach:0, skates:false, tries:0, near:9e9, slow:0, twigs:0, guard:0, arm:1}, SPEED = 1.65;
function walkTo(p, again){ if(!p || RIDE?.on || refuses()) return; if(!again) me.tries = 0; tight = again && me.tries > 1; const r = route(me.x, me.z, p[0], p[1]); tight = false; me.path = r.length ? r : null; me.goal = p; me.stuck = me.slow = 0; me.near = 9e9; wake(); }
function climbing(dt){      // up (or down) from foothold to foothold: one boot, then the other, the body rising between them; hands on the rock for the big steps
  const q = me.script, b = q.pts[0]; me.vx = me.vz = me.sp = 0; me.sink += (0 - me.sink) * Math.min(1, dt * 6);
  if(!b){ me.reach *= Math.exp(-dt * 8); if(q.look !== undefined){ me.want = q.look; me.yaw += clamp(turnTo(me.yaw, q.look) * Math.min(1, dt * 7), -5 * dt, 5 * dt); BOOT.forEach((f, i) => { [f.x, f.z] = under(i); f.yaw = me.yaw; }); if(Math.abs(turnTo(me.yaw, q.look)) > .1) return; } q.rest = (q.rest || 0) + dt; if(q.rest > (q.look === undefined ? .05 : .5)){ if(q.look === undefined){ me.script = null; standStill(); } const f = q.done; q.done = null; f?.(); } return; }
  const a = q.from, d = Math.hypot(b[0] - a[0], b[1] - a[1]), dy = b[2] - a[2], T = .5 + .5 * Math.abs(dy) + .3 * d; if(q.u === 0) BOOT.forEach(f => { f.fx = f.x; f.fz = f.z; f.fh = f.y; f.fy = f.yaw; }); q.u = Math.min(1, q.u + dt / T); const u = q.u;
  if(d > .12) me.want = Math.atan2(b[0] - a[0], b[1] - a[1]); me.yaw += clamp(turnTo(me.yaw, me.want) * Math.min(1, dt * 8), -5 * dt, 5 * dt); const k = smooth(.22, .95, u); me.x = mix(a[0], b[0], k); me.z = mix(a[1], b[1], k); me.y = mix(a[2], b[2], dy > 0 ? smooth(.38, 1, u) : smooth(.12, .85, u));
  me.reach += ((dy > .25 ? Math.sin(Math.PI * Math.min(1, u * 1.15)) * Math.min(1, dy / .6) : 0) - me.reach) * Math.min(1, dt * 12);
  BOOT.forEach((f, i) => { const t = clamp((u - (i === q.side ? .02 : .52)) / .46, 0, 1), e = smooth(0, 1, t), [x, z] = under(i, .02, b[0], b[1]); f.x = mix(f.fx, x, e); f.z = mix(f.fz, z, e); f.yaw = f.fy + turnTo(f.fy, me.yaw) * e; f.y = mix(f.fh, b[2], dy > 0 ? smooth(0, .6, t) : smooth(.35, 1, t)); f.lift = Math.sin(t * Math.PI) * (.09 + .10 * Math.min(1, Math.abs(dy))); f.tip = Math.sin(t * 6.283) * .3; if(t >= 1 && !f.put){ f.put = true; f.lift = f.tip = 0; footfall(f); } });
  if(u >= 1){ q.from = b; q.pts.shift(); q.u = 0; q.side = 1 - q.side; BOOT.forEach(f => { f.put = false; }); }
}
function climb(pts, look, done){ BOOT.forEach(b => { b.y = me.y - me.sink; b.put = false; b.lift = b.tip = 0; }); swing = -1; me.script = {climb:true, pts:pts.map(v => [...v]), from:[me.x, me.z, me.y - me.sink], side:0, u:0, look, done}; }
function scripted(dt){      // through somewhere the player can't steer him: from point to point, ducking
  const q = me.script, [x, z] = q.to[0], dx = x - me.x, dz = z - me.z, d = Math.hypot(dx, dz), sp = q.upright ? 1.4 : 1.0; if(d < .06){ q.to.shift(); if(!q.to.length){ me.script = null; q.done?.(); } return; }
  me.want = Math.atan2(dx, dz); me.yaw += turnTo(me.yaw, me.want) * Math.min(1, dt * 8); me.vx = dx / d * sp; me.vz = dz / d * sp; me.sp = sp; me.x += me.vx * dt; me.z += me.vz * dt; me.y = height(me.x, me.z); if(!q.upright) me.duck = Math.min(1, me.duck + dt * 2.4); boots(dt, false);
}
// Through brush: half as fast, one forearm up before his face, the one on the side where it's thicker, and a little snow comes down
const flakes = []; let FLAKE = null, fbuf;
function push_(n, dt, v){
  me.twigs += (n - me.twigs) * Math.min(1, dt * (n > me.twigs ? 7 : 3.5)); if(!n && me.twigs < .01) me.twigs = 0; if(me.guard < .08 && n){ const side = q => [.35, .6, .9].reduce((a, d) => a + brushAt(me.x + Math.cos(me.yaw) * d * q + Math.sin(me.yaw) * .4, me.z - Math.sin(me.yaw) * d * q + Math.cos(me.yaw) * .4), 0), a = side(1) - side(-1); if(a) me.arm = a > 0 ? 1 : -1; if(HOLD?.up) me.arm = 1; }
  const to = n && v > .15 ? 1 : 0; me.guard += (to - me.guard) * Math.min(1, dt * (to ? 6.5 : 3)); if(!to && me.guard < .01) me.guard = 0;
  if(n && v > .3 && Math.random() < dt * 11 * n && flakes.length < 60) flakes.push([me.x + Math.sin(me.yaw) * .3 + (Math.random() - .5) * 1.1, me.y + 1 + Math.random() * 1.1, me.z + Math.cos(me.yaw) * .3 + (Math.random() - .5) * 1.1, .3 + Math.random() * .4, me.y]);
}
function flurry(dt){ for(let i = flakes.length - 1; i >= 0; i--){ const f = flakes[i]; f[3] = Math.min(1.6, f[3] + dt * 2.4); f[1] -= f[3] * dt; f[0] += Math.sin(f[1] * 7 + i) * .12 * dt; if(f[1] < f[4]) flakes.splice(i, 1); } }
function drawFlakes(){
  if(!flakes.length) return; FLAKE ??= program('attribute vec4 a; void main(){ gl_Position = vec4(a.xy, 0., 1.); gl_PointSize = a.z; }', 'uniform float day; void main(){ gl_FragColor = vec4(vec3(.93, .96, 1.) * day, .85); }', ['a']); fbuf ??= gl.createBuffer(); const v = []; for(const f of flakes){ const c = camAt(f[0], f[1], f[2]); if(c[2] > .5) v.push((c[0] - X0) / PW * 2 - 1, (c[1] - Y0) / PH * 2 - 1, clamp(Math.round(9 / c[2]), 1, 2), 0); } if(!v.length) return;
  gl.useProgram(FLAKE.p); gl.uniform1f(FLAKE.day, SC.day ?? 1); gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.disableVertexAttribArray(2); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.drawArrays(gl.POINTS, 0, v.length / 4); gl.disable(gl.BLEND);
}
function step(dt, want){      // want: a direction on the ground (length up to 1), or null
  if(me.script) return me.script.climb ? climbing(dt) : scripted(dt); me.duck = me.reach = 0; if(RIDE?.on) return void RIDE.step(dt); if(SKATING && me.skates && SKATING.step(dt)) return;
  const ice = kindAt(me.x, me.z) === ICE; let v = Math.hypot(me.vx, me.vz); me.sink += (sinkAt(me.x, me.z) - me.sink) * Math.min(1, dt * 6); me.calm -= dt;
  if(me.down > 0){ me.down -= dt; const k = Math.exp(-dt * (ice ? 1.1 : 5)); me.vx *= k; me.vz *= k; me.sp = me.spin = 0; standStill(); if(me.down <= 0 && me.goal) walkTo(me.goal); }      // up again, and on he goes
  else {
    if(!want && me.path){ const [x, z] = me.path[0], dx = x - me.x, dz = z - me.z, d = Math.hypot(dx, dz), end = me.path.length === 1;
      if(d < (end ? ice ? .45 : .08 : .25)){ me.near = 9e9; me.slow = 0; me.path.shift(); if(!me.path.length) me.path = me.goal = null; }
      else { const s = end ? clamp(d / .5, .3, 1) : 1; want = [dx / d * s, dz / d * s]; }
      if(me.path && d < me.near - .05 || d > me.near + 1.5){ me.near = d; me.slow = 0; } else me.slow += dt; if(me.path && (v < .12 || me.slow > 1.6)){ if((me.stuck += dt) > .9){ me.slow = 0; me.stuck = 0; const g = me.goal, e = me.errand; if(g && me.tries++ < 3){ me.path = null; walkTo(g, true); me.errand = e; } else me.path = me.goal = null; } } else me.stuck = 0; }
    const w = want ? Math.min(1, Math.hypot(...want)) : 0; let turn = 0; if(w > .05) me.want = Math.atan2(want[0], want[1]); else me.want = me.errand && !me.path && !me.goal ? SC.spots[me.errand].face : me.yaw;
    { const d = turnTo(me.yaw, me.want), go = clamp(d * 8, -5.5, 5.5); me.spin += (go - me.spin) * Math.min(1, dt * 14); if(w <= .05 && Math.abs(d) < .03) me.spin *= Math.exp(-dt * 20); me.yaw += me.spin * dt; turn = Math.abs(d); }
    const twigs = GR.brush ? Math.max(brushAt(me.x, me.z), brushAt(me.x + Math.sin(me.yaw) * .35, me.z + Math.cos(me.yaw) * .35)) : 0; push_(twigs, dt, v); const up = w > .05 ? (height(me.x + Math.sin(me.yaw) * .4, me.z + Math.cos(me.yaw) * .4) - height(me.x, me.z)) / .4 : 0, sp = w > .05 ? SPEED * (ice && me.skates ? 1.5 : 1) * w * (1 - .45 * me.twigs + .1 * me.twigs * me.twigs) * clamp(1 - Math.max(0, up) * .8, .35, 1) * clamp(1.2 - turn * .75, 0, 1) : 0, r = Math.min(1, dt * (ice ? me.skates ? 4 : 1.1 : 7));      // a big turn is made on the spot. On the ice your feet take a while to get going, and to stop
    me.vx += (Math.sin(me.yaw) * sp - me.vx) * r; me.vz += (Math.cos(me.yaw) * sp - me.vz) * r; v = Math.hypot(me.vx, me.vz); me.sp = sp;
    if(ice && !me.skates && me.calm < 0 && v > .9 && Math.random() < dt * (turn > .9 || (sp === 0 && v > 1.2) ? 1.6 : .10)){ me.down = 1.9; me.calm = 7; me.path = null; passing('Whoa. Ice.'); }
  }
  let x = me.x + me.vx * dt, z = me.z + me.vz * dt;
  if(!open(x, z) && open(me.x, me.z)){ if(open(x, me.z)){ z = me.z; me.vz = 0; } else if(open(me.x, z)){ x = me.x; me.vx = 0; } else { const l = Math.hypot(me.vx, me.vz), a = Math.atan2(me.vx, me.vz); let ok = false; if(l > .05) for(const t of [.5, -.5, 1, -1, 1.5, -1.5, 2, -2]){ const u = Math.sin(a + t), w = Math.cos(a + t); if(open(me.x + u * l * dt, me.z + w * l * dt) && open(me.x + u * .1, me.z + w * .1)){ x = me.x + u * l * dt * .8; z = me.z + w * l * dt * .8; ok = true; break; } } if(!ok){ x = me.x; z = me.z; me.vx = me.vz = 0; } } }      // caught in a corner: round it, whichever way gives
  me.x = x; me.z = z; me.y = height(x, z); if(me.down <= 0) boots(dt, ice);
}
// His boots: one stays exactly where it was put while the other swings to where it will be needed next, so nothing slides but on bare ice, where a planted boot goes with him.
const BOOT = [0, 1].map(() => ({x:0, z:0, y:null, yaw:0, lift:0, tip:0, fx:0, fz:0, fy:0})), APART = .155 * TALL; let swing = -1, along = 0;
const under = (i, f = 0, x = me.x, z = me.z) => { const s = Math.sin(me.yaw), c = Math.cos(me.yaw), d = i ? -APART : APART; return [x + c * d + s * f, z - s * d + c * f]; };
function standStill(){ swing = -1; BOOT.forEach((b, i) => { [b.x, b.z] = under(i); b.yaw = me.yaw; b.lift = b.tip = 0; b.y = null; }); }
function boots(dt, ice){
  const v = Math.hypot(me.vx, me.vz), s = Math.sin(me.yaw), c = Math.cos(me.yaw), going = me.sp > .12 || (!ice && v > .15), pace = ice ? Math.max(me.sp, .3 * v) : v, long = clamp(.32 + .22 * pace, .34, .70), rate = going ? ice && me.skates ? 1.5 : Math.max(1.9, pace / long) : 3;
  if(ice){ const sx = me.skates ? me.vx * .8 : me.vx - s * me.sp, sz = me.skates ? me.vz * .8 : me.vz - c * me.sp; BOOT.forEach((b, i) => { b.x += sx * dt; b.z += sz * dt; b.fx += sx * dt; b.fz += sz * dt; }); }
  if(swing < 0){      // does a boot need to move? The one that is farthest from where it belongs goes first
    const off = BOOT.map((b, i) => { const [x, z] = under(i, going ? long * .3 : 0); return Math.hypot(x - b.x, z - b.z) + Math.abs(turnTo(b.yaw, me.yaw)) * .22; }), i = off[1] > off[0] ? 1 : 0; if(going || off[i] > .10) lift(i); else return;
  }
  along += dt * rate; const b = BOOT[swing], t = Math.min(1, along), e = t * t * (3 - 2 * t), left = (1 - t) / rate, [x, z] = under(swing, going ? long * .5 : 0, me.x + (going || ice ? me.vx * left : 0), me.z + (going || ice ? me.vz * left : 0));
  b.x = mix(b.fx, x, e); b.z = mix(b.fz, z, e); b.yaw = b.fy + turnTo(b.fy, me.yaw) * e; b.lift = Math.sin(t * Math.PI) * (.05 + .105 * Math.min(1, long * (going ? 1.4 : .5))); b.tip = Math.sin(t * 6.283) * (going ? .5 : .15) * (1 - t * .5);
  if(along >= 1){ const over = along - 1; b.lift = b.tip = 0; if(kindAt(b.x, b.z) !== ICE){ press(b.x + s * .04, b.z + c * .04, b.yaw); footfall(b); } const was = swing; swing = -1; if(going){ lift(1 - was); along = Math.min(.3, over); } }
}
function lift(i){ const b = BOOT[i]; swing = i; along = 0; b.fx = b.x; b.fz = b.z; b.fy = b.yaw; }

const BLADE = .08 * TALL; let pA, pB, legsIn = 1; const M = new Float32Array(16), FEET = [[0, 0, 0], [0, 0, 0]], TARGET = [0, 1].map(() => ({x:0, y:0, z:0, yaw:0, tip:0, thigh:null, shin:null, foot:null}));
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
function bend(m, name, axis, a){ const h = m.rig.bones.indexOf(name) * 4, q = pA.q, s = Math.sin(a / 2), c = Math.cos(a / 2), [x, y, z, w] = q.slice(h, h + 4), [i, j, k] = [axis[0] * s, axis[1] * s, axis[2] * s]; q.set([c * x + i * w + j * z - k * y, c * y + j * w + k * x - i * z, c * z + k * w + i * y - j * x, c * w - i * x - j * y - k * z], h); }
function guard(m){ const g = me.guard * me.guard * (3 - 2 * me.guard), L = me.arm > 0 ? 'L' : 'R', s = me.arm > 0 ? 1 : -1; for(const [b, x, a] of GUARD) bend(m, b.replace('*', L), x === 0 ? [1, 0, 0] : x === 1 ? [0, s, 0] : [0, 0, s], a * g); }
const GUARD = [['chest', 0, .16], ['head', 0, .30], ['uarm*', 0, -1.7], ['farm*', 2, -1.5], ['farm*', 0, -.6]];      // which bone, about which axis, how far
function pose(dt){
  HOLD?.step(dt);
  if(RIDE?.on) return RIDE.pose(dt);
  if(SKATING?.on && me.down <= 0) return SKATING.pose(dt);
  const m = BODY, sn = Math.sin(me.yaw), cs = Math.cos(me.yaw); pA ??= rigPose(m.rig.bones.length); pB ??= rigPose(m.rig.bones.length);
  const ahead = b => (b.x - me.x) * sn + (b.z - me.z) * cs; clipAt(m.clips.walk, .5 + .5 * clamp((ahead(BOOT[0]) - ahead(BOOT[1])) / .72, -1, 1), pA);      // arms and shoulders follow the feet
  const want = me.down > 0 ? 0 : clamp(turnTo(me.yaw, me.want) * .6, -.75, .75); me.look += (want + (shake > 0 ? Math.sin(shake * 13) * .5 * Math.min(1, shake * 2) : 0) - me.look) * Math.min(1, dt * (shake > 0 ? 16 : 9)); if(Math.abs(me.look) < .01 && !want) me.look = 0;
  if(me.look){ const h = m.rig.bones.indexOf('head') * 4, a = Math.sin(me.look / 2), w = Math.cos(me.look / 2), [x, y, z, k] = pA.q.slice(h, h + 4); pA.q.set([w * x + a * z, w * y + a * k, w * z - a * x, w * k - a * y], h); }      // he looks where he's about to turn
  let drop = 0; if(me.down > me.dnPrev + .05) me.dn0 = me.down; me.dnPrev = me.down; legsIn = 1;
  if(me.down > 0){ const s = clamp(1 - me.down / me.dn0, 0, 1), k = smooth(0, .06, s) * (1 - smooth(.9, 1, s)); clipAt(m.clips.faceplant, s, pB); poseMix(pA, pB, k, pA); legsIn = 1 - k; drop = Math.max(0, m.rig.snow - me.sink) * clamp((m.rig.stand - pA.p[1]) / (m.rig.stand - m.rig.lie), 0, 1); }
  const y = me.y - me.sink - drop + (me.skates ? BLADE : 0); M.set([cs * TALL, 0, -sn * TALL, 0, 0, TALL, 0, 0, sn * TALL, 0, cs * TALL, 0, me.x, y, me.z, 1]);
  BOOT.forEach((b, i) => { const dx = b.x - me.x, dz = b.z - me.z, g = (b.y ?? height(b.x, b.z) - sinkAt(b.x, b.z)) + b.lift, T = TARGET[i]; T.x = (dx * cs - dz * sn) / TALL; T.z = (dx * sn + dz * cs) / TALL; T.y = (g - (me.y - me.sink)) / TALL + .172; T.yaw = turnTo(me.yaw, b.yaw); T.tip = b.tip; });
  floor_ = (me.y - y) / TALL; pA.p[1] = me.down > 0 ? pA.p[1] : mix(pA.p[1], .795, .55) - .012 - .25 * me.duck; if(me.duck || me.reach) for(const [n, a] of [['chest', .62 * me.duck + .42 * me.reach], ['head', -.35 * me.duck - .15 * me.reach], ['uarmL', -1.25 * me.reach], ['uarmR', -1.25 * me.reach]]){ const h = m.rig.bones.indexOf(n) * 4, sa = Math.sin(a / 2), w = Math.cos(a / 2), [x, y1, z, k] = pA.q.slice(h, h + 4); pA.q.set([w * x + sa * k, w * y1 - sa * z, w * z + sa * y1, w * k - sa * x], h); } if(me.guard && me.down <= 0) guard(m); skin(m, pA, legs);
  ['footL', 'footR'].forEach((b, i) => { const k = m.rig.bones.indexOf(b) * 3, p = m.H, fx = p[k] * TALL, fz = (p[k + 2] + .04) * TALL; FEET[i] = [me.x + cs * fx + sn * fz, Math.max(me.script?.climb ? -99 : me.y, y - (me.skates ? BLADE : 0) + TALL * (p[k + 1] - .17)), me.z - sn * fx + cs * fz]; });
}

// ---- sound: the site's own footsteps in the snow, quiet, never two alike; nothing until the first tap or key
const STEPS = [.74, .51, .53]; let ears, master, quiet_ = false, lastStep = -1; const tracks = []; try { quiet_ = localStorage.quiet === '1'; } catch {}      // the same switch as the cabin's
function listen(){ if(quiet_ || ONLY) return; const A = window.AudioContext || window.webkitAudioContext; if(!A) return; if(!ears){ ears = new A({latencyHint:'interactive'}); master = ears.createGain(); master.connect(ears.destination); STEPS.forEach((v, i) => fetch(eng(`sounds/step-snow-${i + 1}.wav`)).then(r => { if(!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => ears.decodeAudioData(b)).then(b => { tracks[i] = b; }).catch(() => {})); } if(ears.state === 'suspended' && !document.hidden) ears.resume(); }
function footfall(b){
  if(quiet_ || ears?.state !== 'running') return; let i; do i = Math.random() * 3 | 0; while(i === lastStep); lastStep = i; if(!tracks[i]) return;
  const s = ears.createBufferSource(), g = ears.createGain(), d = camAt(b.x, me.y, b.z)[2]; s.buffer = tracks[i]; s.playbackRate.value = .9 + Math.random() * .2; g.gain.value = STEPS[i] * .30 * (KIND[kindAt(b.x, b.z)].sound || .4) * (.85 + Math.random() * .3) * clamp(9 / d, .35, 1.1) * clamp(.4 + .4 * Math.hypot(me.vx, me.vz), .4, 1); s.connect(g).connect(master); s.start(); if(DEBUG) heard.push([i, +g.gain.value.toFixed(3)]);
}
const heard = [];
function hush(){ quiet_ = !quiet_; try { localStorage.quiet = quiet_ ? '1' : ''; } catch {} face(); if(!quiet_) listen(); if(master) master.gain.setTargetAtTime(quiet_ ? 0 : 1, ears.currentTime, .06); passing(quiet_ ? 'Sound off.' : 'Sound on.'); }
const face = () => { $('sound').setAttribute('aria-pressed', !quiet_); $('sound').firstChild.src = eng(quiet_ ? 'ui/quiet.png' : 'ui/sound.png'); }; face(); $('sound').onclick = hush; if(ONLY) $('sound').style.display = 'none';      // nothing to hear there yet

for(const n of ['pointerdown', 'pointerup', 'keydown']) addEventListener(n, listen, true);      // a finger only counts once it's lifted, a mouse at once
document.addEventListener('visibilitychange', () => { if(ears) document.hidden ? ears.suspend() : quiet_ || ears.resume(); });

// ---- one picture
let plain = false;      // no 256 colours and no hard dots: only for looking at, with ?debug=1
let PW = 0, PH = 0, X0 = 0, Y0 = 0, SCALE = 1, sunA, sunB, frames = 0;
const camAt = (x, y, z, c = cam) => { const V = c.VP, w = V[3] * x + V[7] * y + V[11] * z + V[15]; return [((V[0] * x + V[4] * y + V[8] * z + V[12]) / w + 1) / 2 * W, (1 - (V[1] * x + V[5] * y + V[9] * z + V[13]) / w) / 2 * H, w]; };
let frozen = false; function follow(now){      // on a narrow screen: keep him in view, moving the picture by whole pixels and only when he nears an edge. A frame with something worth seeing off to one side names it in `show` [left, right]: then the view leans that way as far as he allows
  if(frozen) return false; const [px, py] = camAt(me.x, me.y + .9, me.z), one = (o, p, size, full, m, show) => { let to = o; if(show && size < full && !SKATING?.on && !RIDE?.on){ m = Math.min(m, 56); to = show[1] + 8 - size; } const far = SKATING?.on || RIDE?.on, k = far && size < full ? size * .42 : m, want = clamp(clamp(to, p - size + k, p - k), 0, full - size); return clamp(Math.round(now ? want : o + clamp((want - o) * (far ? .16 : .25), -9, 9) + Math.sign(want - o) * .3), 0, full - size); };
  const x = one(X0, px, PW, W, Math.min(120, PW * .3), cam.show), y = SC.level ? H - PH : one(Y0, py, PH, H, Math.min(70, PH * .3)), moved = x !== X0 || y !== Y0; X0 = x; Y0 = y; return moved;
}
const sees = (c, x, z, edge) => { const [u, v, w] = camAt(x, height(x, z), z, c), top = camAt(x, height(x, z) + 1.8, z, c)[1]; return w > 2.6 && u > edge && u < W - edge && v < H - 4 && top > 4; };
let since = 9;
// Which frame shows him. A frame's `zone` is a shape on the ground: he has to be in it to enter, and `slack` metres out of it to leave, so nothing flickers where two meet.
// `sees` [enter, leave]: he also has to be that many pixels inside the picture. Among frames that would do, the higher `rank` wins, then the one already showing.
const zoned = (c, x, z, slack) => !c.zone || inside(slack > 0 && c.zone.keep || c.zone.poly, x, z) || (slack > 0 && !c.zone.keep && edgeOff(c.zone.poly, x, z) < slack);
const shows = (c, x, z, edge) => { if(!c.zone) return true; const [u, v, w] = camAt(x, height(x, z), z, c); return w > 1.5 && u > edge && u < W - edge && v < H - 2; };      // his feet, at least
const enters = (c, x, z) => zoned(c, x, z, 0) && (!c.zone?.sees ? shows(c, x, z, 12) : sees(c, x, z, c.zone.sees[0])), holds = (c, x, z) => zoned(c, x, z, c.zone?.slack ?? 1) && (!c.zone?.sees ? shows(c, x, z, 2) : sees(c, x, z, c.zone.sees[1]));
function wanted(x = me.x, z = me.z, now = cam){ let best = null, top = -1; for(const c of Object.values(CAMS)){ const v = c.rank * 2 + (c === now ? 1 : 0); if(v > top && (c === now ? holds(c, x, z) : enters(c, x, z))){ top = v; best = c; } } return best || now; }
let awaited = false;      // the next frame isn't here yet and he's about to walk out of this one: he waits a moment
function director(dt){
  since += dt; awaited = false; if(since < 1 || me.script) return false; const to = wanted(); if(to === cam) return false; if(!to.ready){ loadCam(to.k).then(wake, () => {}); awaited = !sees(cam, me.x, me.z, 8); return false; }
  cam = to; since = 0; shownAt = 0; if(!known && SC.secret && lines().some(L => SC.secret.includes(L.n) && L.own.at(-1) === cam.k)) known = true; follow(true); stock(); SKATING?.cut(); RIDE?.cut?.(to.k); if(held){ held.cut = true; held.moved = false; } return true;
}
const box = u => { gl.uniform4f(u.gBox, GR.x - GR.h / 2, GR.z - GR.h / 2, GR.nx * GR.h, GR.nz * GR.h); gl.uniform2fv(u.dR, cam.dR); };
function haze(){ const a = SC.air; if(!a) return [0, 0, 0, 0]; const d = Math.hypot(me.x - cam.E[0], me.y + 1 - cam.E[1], me.z - cam.E[2]), P = a.at; let i = 0; while(i < P.length - 2 && d > P[i + 1][0]) i++; return [...a.col, mix(P[i][1], P[i + 1][1], clamp((d - P[i][0]) / (P[i + 1][0] - P[i][0]), 0, 1))]; }      // the same air the picture has between it and the camera
function body(rt, MM, mirror){
  gl.bindFramebuffer(gl.FRAMEBUFFER, rt.f); gl.viewport(0, 0, rt.w, rt.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); use(HIM, {T:BODY.tex, L:FILM, D:cam.D, G:GTEX}); box(HIM);
  gl.uniformMatrix4fv(HIM.VP, false, cam.VP); gl.uniformMatrix4fv(HIM.M, false, MM); gl.uniform3fv(HIM.amb, LAMP ? light(me.x, me.z).map((v, i) => v * LAMP.NIGHT[i % 3] * 1.6 + LAMP.bounce(i)) : light(me.x, me.z)); gl.uniform3fv(HIM.sunDir, SC.sun); gl.uniform3fv(HIM.sunCol, SC.sunlight); gl.uniform1f(HIM.mirror, mirror); gl.uniform4fv(HIM.haze, haze()); gl.uniform1f(HIM.feet, me.y); if(RIDE?.on) RIDE.draw(HIM, MM, mirror); else { drawBody(BODY); drawWorn(HIM, MM); HOLD?.draw(HIM, MM); }
  if(PARKED && !RIDE?.on){ const amb = light(PARKED.x, PARKED.z); gl.uniform3fv(HIM.amb, LAMP ? amb.map((v, i) => v * LAMP.NIGHT[i % 3] * 1.6) : amb); PARKED.draw(HIM, mirror); }
  gl.disable(gl.DEPTH_TEST);
}
function finish(K){      // lit spots, the fade, and the 256 colours
  paintSpots(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, PW, PH); use(DITHER, {W:RT.pic.t, K, N:RT.spots}); gl.uniform2f(DITHER.V, PW, PH); gl.uniform2f(DITHER.O, X0, Y0); gl.uniform1f(DITHER.dim, dim); gl.uniform1f(DITHER.plain, plain ? 1 : 0); cover(); frames++;
}
function onto(){ if(!RT.pic || RT.pic.w !== PW || RT.pic.h !== PH){ if(RT.pic){ gl.deleteTexture(RT.pic.t); gl.deleteFramebuffer(RT.pic.f); } RT.pic = target(PW, PH, gl.NEAREST); } gl.bindFramebuffer(gl.FRAMEBUFFER, RT.pic.f); gl.viewport(0, 0, PW, PH); }
function draw(sameHim){
  if(mode === 'room') return drawRoom();
  const L = SC.sun, at = [me.x, me.y + .85, me.z]; sunA ??= norm(cross([0, 1, 0], L)); sunB ??= cross(L, sunA);
  if(!sameHim){ body(RT.him, M, 0); if(SC.mirror !== undefined){ const T = M.slice(); for(const i of [1, 5, 9]) T[i] *= -1; T[13] = 2 * SC.mirror - T[13]; body(RT.twin, T, 1); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, RT.sun.f); gl.viewport(0, 0, 128, 128); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(OUTLINE.p); gl.uniformMatrix4fv(OUTLINE.M, false, M); gl.uniform3fv(OUTLINE.at, at); gl.uniform3fv(OUTLINE.A, sunA); gl.uniform3fv(OUTLINE.B, sunB); if(RIDE?.on) RIDE.draw(OUTLINE, M); else { drawBody(BODY, true); drawWorn(OUTLINE, M); HOLD?.draw(OUTLINE, M); } }
  const u = SCENE, lit_ = LAMP?.relight(), under_ = lit_ || (SKATING ? SKATING.ground() : cam.P); prints(); onto(); use(u, {P:under_, S:lit_ || cam.S, D:cam.D, C:RT.him.t, X:RT.sun.t, K:MARKS, G:GTEX, R:RT.twin.t}); box(u);
  gl.uniform2f(u.O, X0, Y0); for(const [k, v] of [['E', cam.E], ['cR', cam.R], ['cU', cam.U], ['cF', cam.F], ['at', at], ['A', sunA], ['B', sunB], ['sunDir', L], ['foot0', FEET[0]], ['foot1', FEET[1]]]) gl.uniform3fv(u[k], v); gl.uniform2fv(u.ct, cam.t); gl.uniform2fv(u.cs, cam.s); gl.uniform4fv(u.puff, PUFF); gl.uniform2f(u.breath, blow.t, blow.size); gl.uniform1fv(u.far6, AWAY); gl.uniform1f(u.cloud, SC.soft || 0); gl.uniform1f(u.day, SC.day ?? 1); gl.uniform4f(u.mBox, MW.x, MW.z, MW.w, MW.h); gl.uniform4f(u.fBox, FW ? FW.x : 0, FW ? FW.z : 0, FW ? FW.w : 0, FW ? FW.h : 1); gl.uniform2f(u.gY, GR.yr, GR.y0); cover(); SKATING?.spray(); RIDE?.spray?.(); drawFlakes(); HOLD?.glare(); finish(LAMP?.K || cam.K);
}
function fit(){      // whole screen dots per picture dot, as on the site
  const d = devicePixelRatio || 1; document.documentElement.style.setProperty('--icon', Math.max(1, Math.round(2 * d)) / d + 'px');
  const r = stage.getBoundingClientRect(), w = Math.round(r.width * d), h = Math.round(r.height * d), n = Math.max(1, Math.floor(Math.min(w / (mode === 'room' ? 360 : LEAST[0]), h / LEAST[1]))), pw = Math.max(1, Math.min(W, Math.ceil(w / n))), ph = Math.max(1, Math.min(H, Math.ceil(h / n)));
  SCALE = n / d; Object.assign(canvas.style, {width:pw * n / d + 'px', height:ph * n / d + 'px', left:Math.floor((w - pw * n) / 2) / d + 'px', top:Math.floor((h - ph * n) / 2) / d + 'px'}); for(const k of ['left', 'top', 'width', 'height']) $('nav').style[k] = $('ways').style[k] = canvas.style[k]; $('nav').style.setProperty('--px', (SCALE < 1.6 ? 2 : 1) * SCALE + 'px');
  if(pw !== PW || ph !== PH){ if(!PW){ X0 = W - pw >> 1; Y0 = H - ph; } PW = canvas.width = pw; PH = canvas.height = ph; X0 = clamp(X0, 0, W - PW); Y0 = clamp(Y0, 0, H - PH); } if(mode === 'room'){ X0 = W - PW >> 1; Y0 = H - PH >> 1; } else follow(true); draw();
}

// ---- hotspots. A scene's `spots`: {name: {name, line (said when he's near), near (m), stand [x, z], face (yaw), into [[x, z]...] (walked on arrival, ducking), go (a first-person frame),
// climb [[x, z, y]...] (footholds to climb on arrival) and look (yaw at the top), say (just a line), shy (the glass doesn't give it away until he's near),
// in: {frame: {hit: the shape to click, edge: the outline that glows}}, breath: {at, out, in: {frame: {every, alpha}}}}}. One with only stand, near and line is a remark. A frame's spots have the same names and `hit`, plus say, do or go (see rooms.json).
let HINT = $('line').textContent; const still = matchMedia('(prefers-reduced-motion: reduce)'); let mode = 'walk', room = null, lampLit = false, lamp = 0, pointed_ = null, focused = null, painted = '', shownFor = '', nearTo = null, hushed = 0, said = '';
let ZONES = null;      // zones and arrows drawn by hand (the page's ?edit=1): {frames: {name: {ways: {to: {zone, arrow, sign}}, spots: {name: {zone, arrow}}}}}. Where a frame has them, they alone say what a point of the picture means
const drawn = () => ZONES?.frames?.[viewName()], inZone = (P, u, v) => P?.length > 2 && inside(P, u, v);
const viewName = () => mode === 'room' ? 'in/' + room : cam.k;
function here(){ const o = {}, z = drawn()?.spots; if(mode === 'room') Object.assign(o, ROOMS.rooms[room].spots); else if(SC.spots) for(const [k, q] of Object.entries(SC.spots)) if(q.in?.[viewName()]) o[k] = {...q, ...q.in[viewName()]}; if(z) for(const k in o) if(z[k]) o[k] = {...o[k], hit:z[k].zone || o[k].hit, icon:z[k].arrow}; return o; }
function sorted(j){      // what a file of zones may hold, and nothing else
  const n = v => Number.isFinite(v) ? Math.round(clamp(v, -20, 660) * 10) / 10 : null, P = q => Array.isArray(q) ? q.slice(0, 60).map(p => [n(p?.[0]), n(p?.[1])]).filter(p => p[0] !== null && p[1] !== null) : undefined, one = q => { const o = {}, z = P(q?.zone), s = P([q?.sign])?.[0]; if(z?.length > 2) o.zone = z; if(q?.arrow === 'hand' || Object.hasOwn(ARROWS, 'cur-' + q?.arrow)) o.arrow = q.arrow; if(Array.isArray(q?.sign) && s) o.sign = s; return o; }, all = q => Object.fromEntries(Object.entries(q || {}).slice(0, 40).map(([k, v]) => [k, one(v)]));
  const F = {}; for(const [k, f] of Object.entries(j?.frames || {}).slice(0, 80)) F[k] = {...(f.ways ? {ways:all(f.ways)} : {}), ...(f.spots ? {spots:all(f.spots)} : {})}; return Object.keys(F).length ? {frames:F} : null;
}
const idle = () => mode === 'room' ? (lampLit && ROOMS.rooms[room].lineLit) || ROOMS.rooms[room].line : nearTo ? SC.spots[nearTo].line : HINT;
function passing(t){ say(t); clearTimeout(hushed); hushed = setTimeout(() => $('line').textContent === t && say(idle()), 6000); }
function inside(P, x, y){ let c = false; for(let i = 0, j = P.length - 1; i < P.length; j = i++) if(P[i][1] > y !== P[j][1] > y && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
function edgeOff(P, x, y){ let m = 1e9; for(let i = 0, j = P.length - 1; i < P.length; j = i++){ const [ax, ay] = P[j], dx = P[i][0] - ax, dy = P[i][1] - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); m = Math.min(m, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return m; }
function hotAt(p, slack = 0){ let best = null, d0 = slack; for(const [k, q] of Object.entries(here())){ const [x, y] = p; if(inside(q.hit, x, y)) return k; if(slack){ const d = edgeOff(q.hit, x, y); if(d < d0){ d0 = d; best = k; } } } return best; }
function paintSpots(){      // the glow lies on the thing itself: round the edge of an opening, or over an object's own shape
  const all = $('spots').getAttribute('aria-pressed') === 'true', list = Object.entries(here()).filter(([k, q]) => (all && (!q.shy || k === nearTo)) || k === pointed_ || k === focused), key = viewName() + list.map(([k]) => k + (k === pointed_ || k === focused ? '!' : '')).join(); if(key === painted) return; painted = key;
  const m = new Uint8Array(W * H); for(const [k, q] of list){ if(q.glow){ const [gx, gy, gw, , ...runs] = q.glow, v = (k === pointed_ || k === focused ? .26 : .2) * 255; let at = 0, on = false; for(const n of runs){ if(on) for(let i = at; i < at + n; i++) m[(gy + Math.floor(i / gw)) * W + gx + i % gw] = v; at += n; on = !on; } continue; }      // the thing's own shape, as runs of off and on
    const P = q.edge || q.hit, a = k === pointed_ || k === focused ? 1 : .75, xs = P.map(v => v[0]), ys = P.map(v => v[1]), x0 = Math.max(0, Math.floor(Math.min(...xs) - 9)), x1 = Math.min(W - 1, Math.ceil(Math.max(...xs) + 9)), y0 = Math.max(0, Math.floor(Math.min(...ys) - 9)), y1 = Math.min(H - 1, Math.ceil(Math.max(...ys) + 9));
    for(let y = y0; y <= y1; y++) for(let x = x0; x <= x1; x++){ const d = edgeOff(P, x + .5, y + .5), i = inside(P, x + .5, y + .5), v = q.edge ? .40 * Math.exp(-((d / (i ? 3.4 : 2.6)) ** 2)) + (i ? .07 : 0) : i ? .26 * Math.min(1, .4 + d / 2) : .12 * Math.max(0, 1 - d); m[y * W + x] = Math.max(m[y * W + x], v * a * 255); } }
  fill(RT.spots, W, H, m, gl.LUMINANCE);
}
const repaint = () => { if(!running && cam && canvas.dataset.ready) draw(true); };
function dress(){      // a new view: its buttons for the keyboard, its arrows, its words
  const v = viewName(); if(v === shownFor) return; shownFor = v; pointed_ = focused = null; stage.classList.remove('hand'); const map = $('map'), had = map.contains(document.activeElement); map.replaceChildren(...Object.entries(here()).map(([k, q]) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', q.name); b.onfocus = () => { if(!b.matches(':focus-visible')) return; focused = k; say(q.name); repaint(); }; b.onblur = () => { focused = null; repaint(); }; b.onclick = () => choose(k); return b; })); if(had) map.firstChild?.focus();
  const q = mode === 'room' ? ROOMS.rooms[room] : {}; for(const n of ['left', 'right', 'back']){ $(n).hidden = !q[n]; } if(q.back) $('back').setAttribute('aria-label', q.back === 'out' ? 'Back outside' : 'Go back'); canvas.setAttribute('aria-label', q.alt || ALT);
}
const ALT = canvas.getAttribute('aria-label');
function choose(k){ if(mode === 'room') act(k); else errand(k); }
const leads = q => q.go || q.climb || q.leave || q.say;
function errand(k){      // he walks over by himself, turns to face it, and only then does anything happen
  const q = SC.spots[k], d = Math.hypot(me.x - q.stand[0], me.z - q.stand[1]); if(me.script || leaving || !leads(q)) return; if(q.go) getRooms(q.go).catch(() => {}); if(d > .4) walkTo(nearest(...q.stand)); else { me.path = me.goal = null; } me.errand = k; wake();
}
function onErrand(){
  if(!me.errand || me.script || me.path || me.goal || me.down > 0) return; const q = SC.spots[me.errand]; if(Math.hypot(me.x - q.stand[0], me.z - q.stand[1]) > (kindAt(me.x, me.z) === ICE ? 1.6 : .7)){ me.errand = null; return; }      // something was in the way
  if(Math.abs(turnTo(me.yaw, q.face)) > .12 || Math.hypot(me.vx, me.vz) > .2 || swing >= 0) return; const k = me.errand; me.errand = null; if(q.leave){ goOut(q.leave); return; } if(!q.go && !q.climb){ passing(q.say); return; } say(' '); if(q.climb){ climb(q.climb, q.look ?? q.face, () => q.go ? goIn(q, k) : (q.say && passing(q.say))); return; }
  if(q.go){ me.script = {to:(q.into || [q.stand]).map(v => [...v])}; setTimeout(() => goIn(q, k), 420); }
}

// ---- the fade, and cold air
let dim = 1, dimTo = 1, dimRate = 1, dimDone = null; const fade = (to, secs) => new Promise(ok => { dimDone?.(); if(dim === to){ ok(); return; } dimTo = to; dimRate = 1 / secs; dimDone = ok; wake(); });
function dimming(dt){ if(dim === dimTo) return false; dim = dim < dimTo ? Math.min(dimTo, dim + dt * dimRate) : Math.max(dimTo, dim - dt * dimRate); if(dim === dimTo){ const f = dimDone; dimDone = null; f && setTimeout(f); } return true; }
const AWAY = new Float32Array(6), PUFF = new Float32Array(24).fill(0).map((v, i) => i % 4 === 2 ? 1 : 0), blow = {t:0, size:10}, LIFE = 3.6, EACH = .45;
function breathe(){      // one slow breath every so often: plain in the near view, hardly there in the wide one. Returns seconds until the next if there is none now
  const q = SC.spots && Object.values(SC.spots).find(v => v.breath); const how = q?.breath.in[cam.k]; if(!how || still.matches){ if(PUFF[3] || PUFF[23]) for(let i = 0; i < 6; i++) PUFF[i * 4 + 3] = 0; return 1e9; } const {at, out} = q.breath, every = how.every, t = performance.now() / 1000 % every; if(t > LIFE + EACH * 5){ for(let i = 0; i < 6; i++) PUFF[i * 4 + 3] = 0; return every - t; }
  for(let i = 0; i < 6; i++){ const a = t - i * EACH, u = a / LIFE; if(u <= 0 || u >= 1){ PUFF[i * 4 + 3] = 0; continue; } const go = 1 - Math.exp(-u * 1.9), x = at[0] + out[0] * go + Math.sin(a * 1.5 + i * 2.1) * .10 * u, y = at[1] + out[1] * go + .16 * Math.sin(u * 3), z = at[2] + out[2] * go, [px, py, w] = camAt(x, y, z), one = H / 2 / cam.t[1] / w; PUFF.set([px, py, one * (.13 + .55 * u), how.alpha * Math.sin(Math.PI * Math.sqrt(u)) * (1 - u * .35)], i * 4); AWAY[i] = w; if(i === 0 || !blow.size) blow.size = one * .16; }
  const [, , w] = camAt(...at); blow.size = H / 2 / cam.t[1] / w * .17; blow.t = performance.now() / 1000 % 1000; return 0;
}

// ---- ways in and out. A scene's `entrances`: {name: {at [x, z], face, walk [x, z] (a few steps in, on arrival), line, skates}}: the address picks one with ?from=name.
// Its `exits`: {name: {zone (a shape on the ground at the very edge), out (the yaw that leads out), walk [x, z] (on out of the picture), to (where it leads if the address doesn't say), tell (what a page around this one is told instead)}}.
// ?back=/some/path is where a way out leads, if it's a plain path on this same site. A hotspot can lead to a way out with `leave: name`.
const ASK = new URLSearchParams(location.search); let pushing = 0, leaving = false;
function backTo(x){ const b = ASK.get('back'); try { if(b && /^\/(?![\/\\])/.test(b) && !/[\\\u0000-\u001f]/.test(b)){ const u = new URL(b, location.origin); if(u.origin === location.origin) return u.href; } } catch {} return new URL(x.to, location.href).href; }
const framed = () => { try { return window.parent !== window && window.parent.location.origin === location.origin; } catch { return false; } };
const script = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = eng(f); s.onload = ok; s.onerror = () => no(Error(f)); document.head.append(s); });
function laceUp(){ return laceUp.once ??= (async () => { if(SC.ice){ await script('skate.js'); await script('skating.js'); } SKATES = await loadProp(eng('skates.glb')); if(SC.ice) SKATING = Skating; wake(); })().catch(e => { laceUp.once = null; console.warn(e); }); }      // the skates and, where there is ice to use them on, how to skate
function arrive(name, quietly){      // he comes in at an entrance (or, without one, stands where the scene starts), out of the dark
  const e = SC.entrances?.[name]; mode = 'walk'; leaving = false; pushing = 0; SKATING?.stop(); if((e ? e.skates : SC.skates) && !SKATES) laceUp(); const [x, z, yaw] = e ? [...e.at, e.face] : SC.start; me.skates = !!(e ? e.skates : SC.skates);
  Object.assign(me, {x, z, y:height(x, z), yaw:yaw ?? .4, want:yaw ?? .4, vx:0, vz:0, sp:0, spin:0, look:0, duck:0, reach:0, path:null, goal:null, errand:null, script:null, down:0, sink:sinkAt(x, z)}); standStill(); if(e?.walk) me.script = {to:[[...e.walk]], upright:true}; if(e?.line) HINT = e.line; if(!quietly){ say(HINT); dim = 0; fade(1, .5); }
}
function ways(dt, want){      // he only leaves on purpose: by the hotspot, or by walking on against the edge for a moment
  if(leaving || me.script || !SC.exits) return; const k = want && Object.keys(SC.exits).find(k => { const x = SC.exits[k]; return (!x.only || ASK.get('from') === x.only) && inside(x.zone, me.x, me.z) && want[0] * Math.sin(x.out) + want[1] * Math.cos(x.out) > .6; }); pushing = k ? pushing + dt : 0; if(pushing > .4) goOut(k);
}
async function goOut(k){
  if(leaving || !SC.exits?.[k]) return; leaving = true; const x = SC.exits[k]; Object.assign(me, {path:null, goal:null, errand:null}); held = null; if(x.walk) me.script = {to:[[...x.walk]], upright:true}; if(ONLY) me.script = null; await fade(0, .4); me.script = null;
  if(framed() && x.tell){ window.parent.postMessage(x.tell, location.origin); setTimeout(() => !document.hidden && leaving && comeBack(k), 4000); } else { const go = backTo(x); setTimeout(() => leaving && !document.hidden && comeBack(k), 8000); location.assign(go); }      // if nothing happens (no network, say) he turns round and the picture comes back
}
function comeBack(k){ keys.clear(); held = null; if(ONLY){ enterRoom(room); return; } const e = SC.entrances?.[k] ? k : SC.entrances && Object.keys(SC.entrances)[0], sk = me.skates; arrive(e); me.skates = sk; const f = CAMS[SC.entrances?.[e]?.frame || SC.first]; cam = f.ready ? f : cam; since = 0; pose(0); fit(); wake(); }
addEventListener('pagehide', () => { keys.clear(); held = null; }); addEventListener('pageshow', e => { if(e.persisted && canvas.dataset.ready && (leaving || dim < 1)) comeBack(Object.keys(SC.exits || {})[0]); });      // the browser kept this page as it was left: in the dark

// ---- first-person frames: rooms.json {first, rooms: {name: {alt, line, lineLit, pic, lit, left, right, back ('out' leaves), pal, palLit, spots: {...}}}}. Nothing of it is fetched until he heads for the gap.
let ROOMS = null, roomsComing = null, turning = false, visiting = null; const firstOf = go => ROOMS.rooms[go] ? go : ROOMS.first;
const inside_ = f => (SC.indoors ? pic : dat)('in/' + f); function getRooms(go){ return (roomsComing ??= Promise.all(['in/rooms.json', ...(LOOK && SC.indoors ? [`looks/${LOOK}/in/colours.json`] : [])].map(f => fetch(dat(f)).then(r => { if(!r.ok) throw Error(r.status); return r.json(); }))).then(([j, own]) => { for(const k in own) Object.assign(j.rooms[k], own[k]); ROOMS = j; }).catch(e => { roomsComing = null; throw e; })).then(() => getFrame(firstOf(go))); }
function getFrame(k){ const q = ROOMS.rooms[k]; return q.got ??= image(inside_(q.pic)).then(async i => { const t = await colours(Uint8Array.from(atob(q.pal), v => v.charCodeAt(0)), true); q.P = picture(i); q.K = fill(texture(), 256, 129, t); }).catch(e => { q.got = null; throw e; }); }
function getLit(k){ const q = ROOMS.rooms[k]; if(!q.lit) return Promise.resolve(); return q.gotLit ??= image(inside_(q.lit)).then(async i => { const t = await colours(Uint8Array.from(atob(q.palLit), v => v.charCodeAt(0)), true); q.KL = fill(texture(), 256, 129, t); q.S = picture(i); }).catch(e => { q.gotLit = null; throw e; }); }
const need = k => Promise.all([getFrame(k), lampLit ? getLit(k) : 0]);
function around(){ const q = ROOMS.rooms[room], next = ['left', 'right', 'back'].map(n => q[n]).filter(n => n && n !== 'out'); (async () => { if(Object.values(q.spots || {}).some(v => v.do === 'light')) await getLit(room); for(const n of next) await need(n); })().catch(() => {}); }      // the ones he could turn to next
async function goIn(q, k){
  visiting = k; const black = fade(0, .38); try { await getRooms(q.go); const first = firstOf(q.go); await need(first); await black; me.script = null; mode = 'room'; room = first; lamp = lampLit ? 1 : 0; shown(); await fade(1, .25); }
  catch(e){ console.warn(e); await black; comeOut(q, 'Something didn’t load. Try again in a moment.'); }
}
function shown(){ clearTimeout(hushed); fit(); dress(); say(idle()); draw(); around(); wake(); }
async function turnTo_(k){ if(turning) return; if(ONLY && k === 'out'){ goOut(Object.keys(SC.exits || {})[0]); return; } turning = true; try { const black = fade(0, .16); await Promise.all([black, k === 'out' ? relamp().catch(() => {}) : need(k)]); if(k === 'out') comeOut(SC.spots[visiting]); else { room = k; shown(); fade(1, .16); } } catch(e){ await fade(1, .16); passing('Something didn’t load. Try again in a moment.'); } finally { turning = false; } }
function comeOut(q, words){ mode = 'walk'; const [x, z] = nearest(...(q.back || q.stand)), yaw = q.face + Math.PI; Object.assign(me, {x, z, y:height(x, z), yaw, want:yaw, vx:0, vz:0, sp:0, spin:0, look:0, duck:0, path:null, goal:null, errand:null, script:null, reach:0, down:0, sink:sinkAt(x, z)}); standStill(); if(q.climb){ const p = q.climb, [tx, tz, ty] = p.at(-1), [sx, sz] = nearest(...q.stand); Object.assign(me, {x:tx, z:tz, y:ty, sink:0, yaw:q.look ?? q.face}); me.want = me.yaw; standStill(); climb([...p.slice(0, -1).reverse(), [sx, sz, height(sx, sz) - sinkAt(sx, sz)]]); } const c = wanted(x, z); if(c.ready) cam = c; since = 0; pose(0); fit(); dress(); nearTo = null; words ? passing(words) : say(HINT); fade(1, .3); }
function act(k){
  const q = here()[k]; if(!q || turning || leaving) return; if(q.leave) return void goOut(q.leave); if(q.go) return void turnTo_(q.go);
  if(q.do === 'light' && lampLit){ lampLit = false; relamp().catch(() => {}); say(q.sayOut || idle()); wake(); return; }
  if(q.do === 'light'){ getLit(room).then(() => { lampLit = true; relamp().catch(() => {}); say(q.say); around(); wake(); }, () => passing('Something didn’t load. Try again in a moment.')); return; }
  say((lampLit && q.sayLit) || q.say || q.name);
}
function drawRoom(){
  const q = ROOMS.rooms[room], t = performance.now() / 1000, on = q.S ? lamp : 0, waver = still.matches || on < 1 ? 0 : .025 * (Math.sin(t * 7.3) * Math.sin(t * 2.9 + 1) + .6 * Math.sin(t * 13.1 + 2)) ; onto(); use(FRAME, {P:q.P, S:q.S || q.P}); gl.uniform2f(FRAME.O, X0, Y0); gl.uniform1f(FRAME.lamp, clamp(on * .96 + waver, 0, 1)); cover(); finish(on > .5 ? q.KL : q.K);
}
let odd = 0;
function roomTick(dt){ const fading = dimming(dt), catching = lampLit ? lamp < 1 : lamp > 0; if(catching) lamp = lampLit ? Math.min(1, lamp + dt * 2 * (.4 + Math.random() * 1.2)) : Math.max(0, lamp - dt * 2); if(fading || catching || (++odd & 1)) draw(); if(!fading && !catching && !(lampLit && ROOMS.rooms[room].S && !still.matches) && ++quiet > 2) running = false; }
for(const n of ['left', 'right', 'back']) $(n).onclick = () => mode === 'room' && turnTo_(ROOMS.rooms[room][n]);
for(const [n, f] of [['left', 'left'], ['right', 'right'], ['back', 'back']]) $(n).firstChild.src = eng(`ui/${f}.png`); $('spots').firstChild.src = eng('ui/look.png');
$('spots').onclick = () => { const on = $('spots').getAttribute('aria-pressed') !== 'true'; $('spots').setAttribute('aria-pressed', on); repaint(); signs(0); if(!on) wake(); const n = Object.entries(here()).filter(([k, q]) => !q.shy || k === nearTo).length; on ? passing(!n ? (mode === 'walk' && outs().some(w => !w.hidden) ? 'Nothing but the trail from here.' : 'Nothing stands out from here.') : mode === 'room' ? 'Everything you can click is lit up. Click the glass again to stop.' : n > 1 ? 'The places you can go are lit up. Click the glass again to stop.' : 'The one place you can go is lit up. Click the glass again to stop.') : say(idle()); };

// ---- hands: a tap or a held finger, arrows or WASD, or a stick
const keys = new Set(), KEY = {ArrowUp:[0, 1], KeyW:[0, 1], ArrowDown:[0, -1], KeyS:[0, -1], ArrowLeft:[-1, 0], KeyA:[-1, 0], ArrowRight:[1, 0], KeyD:[1, 0]}; let held = null, asked = 0;
let sent = null, detour = null; const keysNow = (x, y) => Math.round(Math.atan2(x, y) * 4 / Math.PI);
function seenWay(x, y){      // up is straight away from the camera and down straight towards it, on the picture itself: the line through his feet that stays in his column. Left and right are across
  const c = cam, d = [me.x - c.E[0], me.y - c.E[1], me.z - c.E[2]], f = dot(d, c.F), r = dot(d, c.R), g = f > .5 ? [-(c.R[2] * f - c.F[2] * r), c.R[0] * f - c.F[0] * r] : [c.F[0], c.F[2]], s = (g[0] * c.F[0] + g[1] * c.F[2] < 0 ? -1 : 1) / (Math.hypot(...g) || 1), side = Math.hypot(c.R[0], c.R[2]), X = g[0] * s * y + c.R[0] / side * x, Z = g[1] * s * y + c.R[2] / side * x, l = Math.hypot(X, Z); return l < .05 ? null : [X / l, Z / l];
}
function along_(d, keep){      // where a trail runs nearly that way he follows it, eased along
  if(!SC.along) return d; let best = null; for(const L of lines()){ if(secret(L)) continue; const [i, off] = nearOn(L, me.x, me.z); if(off > 2.6 || best && off > best.off) continue; const a = L[Math.max(0, i - 5)], b = L[Math.min(L.length - 1, i + 5)], t = norm([b[0] - a[0], 0, b[1] - a[1]]), k = t[0] * d[0] + t[2] * d[1], dir = k < 0 ? -1 : 1; if(Math.abs(k) > (keep ? .2 : sent.on ? .35 : .9)) best = {off, L, i, dir}; }
  sent.on = !!best; if(!best) return d; let p = null; for(const n of [3, 2, 1, 0]){ const q = best.L[clamp(best.i + best.dir * n, 0, best.L.length - 1)]; if(Math.hypot(q[0] - me.x, q[1] - me.z) > .5 && clear(me.x, me.z, ...q)){ p = q; break; } }
  if(!p){ const to = best.L[clamp(best.i + best.dir * 4, 0, best.L.length - 1)]; if(!detour || detour.to !== to || Math.hypot(detour.x - me.x, detour.z - me.z) > .5) detour = {to, x:me.x, z:me.z, path:route(me.x, me.z, ...to)}; while(detour.path.length > 1 && Math.hypot(detour.path[0][0] - me.x, detour.path[0][1] - me.z) < .3) detour.path.shift(); p = detour.path[0]; if(!p) return d; }      // something in between: round it
  const g = [p[0] - me.x, p[1] - me.z], l = Math.hypot(...g); const a = Math.atan2(...d), b = a + turnTo(a, Math.atan2(...g)) * (keep ? 1 : .8); return [Math.sin(b), Math.cos(b)];
}
function wish(){      // which way the keys or the stick point, across the ground
  let x = 0, y = 0; for(const k of keys){ x += KEY[k][0]; y += KEY[k][1]; }
  if(navigator.getGamepads) for(const g of navigator.getGamepads()){ if(!g) continue; const a = g.axes[0] || 0, b = g.axes[1] || 0, B = i => g.buttons[i]?.pressed ? 1 : 0; if(Math.hypot(a, b) > .25){ x += a; y -= b; } x += B(15) - B(14); y += B(12) - B(13); }
  const l = Math.hypot(x, y), now = keysNow(x, y); if(l < .2){ sent = null; return null; } const g = seenWay(x, y); if(!g) return null; const full = Math.min(1, l);
  if(!sent || sent.keys !== now) sent = {keys:now, cam, dir:g, t:9}; if(sent.cam !== cam){ sent = {keys:now, cam, dir:sent.dir, was:sent.dir, t:0, on:sent.on, far:Math.abs(turnTo(Math.atan2(...sent.dir), Math.atan2(...g))) > 1.75}; }
  if(sent.was && !sent.far && sent.t < 1){ sent.t += 1 / FPS; const a = Math.atan2(...sent.was), b = a + turnTo(a, Math.atan2(...g)) * smooth(0, 1, sent.t); sent.dir = [Math.sin(b), Math.cos(b)]; } else if(!sent.far) sent.dir = g;      // after a cut his heading comes round to the new view within a second. A view from the other side leaves him going where he was going, until the keys are let go
  const d = along_(sent.dir, sent.far || sent.t < 1 && !!sent.was); if(sent.far) sent.dir = d; return [d[0] * full, d[1] * full];
}
const doing = () => { if(!RIDE?.on && mode === 'walk' && nearTo) errand(nearTo); };      // Enter, Space, E or the pad's first button, standing near something
addEventListener('keydown', e => { if(e.ctrlKey || e.metaKey || e.altKey) return; const plain = !e.target.closest?.('button,a'); if(['Enter', 'Space', 'KeyE'].includes(e.code) && plain && !e.repeat){ e.preventDefault(); doing(); return; } if(!KEY[e.code]) return; e.preventDefault(); if(mode === 'room'){ if(!e.repeat){ const n = KEY[e.code][0] < 0 ? 'left' : KEY[e.code][0] > 0 ? 'right' : KEY[e.code][1] < 0 ? 'back' : null; if(n && !$(n).hidden) $(n).click(); } return; } me.errand = null; keys.add(e.code); me.path = me.goal = null; wake(); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); held = null; });
const aim = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / SCALE, (e.clientY - r.top) / SCALE]; };
stage.addEventListener('pointerdown', e => { stage.classList.toggle('touch', e.pointerType !== 'mouse'); if(e.button || !cam) return; if(e.target.closest('button')) return; if(mode === 'room'){ held = null; const q = aim(e), k = hotAt([q[0] + X0, q[1] + Y0], e.pointerType === 'mouse' ? 0 : 7); if(k) act(k); else if(e.pointerType === 'mouse'){ mouse = q; point(); if(turnBy) $(turnBy).click(); } return; } SKATING?.tap(); RIDE?.tap?.(); held = {id:e.pointerId, born:performance.now(), p:aim(e), q:aim(e), moved:true, first:true, slack:e.pointerType === 'mouse' ? 0 : 7}; try { stage.setPointerCapture(e.pointerId); } catch {} asked = 0; wake(); });
stage.addEventListener('pointermove', e => { if(e.pointerType !== 'mouse' || !canvas.dataset.ready) return; if(stage.classList.contains('touch')) stage.classList.remove('touch'); mouse = aim(e); if(held) return; point(); const q = mouse, k = e.target.closest('button') || me.script || turning ? null : hotAt([q[0] + X0, q[1] + Y0]); if(k === pointed_) return; pointed_ = k; stage.classList.toggle('hand', !!k && !cursor); if(k){ said = $('line').textContent; say(here()[k].name); } else if(Object.values(here()).some(v => v.name === $('line').textContent)) say(idle()); repaint(); });
stage.addEventListener('pointermove', e => { if(held?.id !== e.pointerId) return; const p = held.q = aim(e); if(held.latched && Math.hypot(p[0] - held.from[0], p[1] - held.from[1]) * SCALE > 18) held.latched = null; if(Math.hypot(p[0] - held.p[0], p[1] - held.p[1]) > (held.cut || held.spot ? 22 : 6)){ held.p = p; held.moved = true; held.cut = held.spot = false; } });      // after a cut the finger has to mean it
for(const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, e => { if(held?.id !== e.pointerId) return; if(held.moved) lead(); if(SKATING?.on && n === 'pointerup' && !held.spot && performance.now() - held.born < 260){ const w = wayAt(held.q[0] + X0, held.q[1] + Y0); if(w && !w.spot) take(w); } held = null; });
function lead(){ if(RIDE?.on){ held.moved = held.first = false; return; } if(me.script || (me.down > 0 && held)) return; held.moved = false; const k = held.first ? hotAt([held.p[0] + X0, held.p[1] + Y0], held.slack) : null; held.first = false; if(k){ held.spot = true; errand(k); return; } me.errand = null; if(SKATING?.on){ me.path = me.goal = null; return; } const u = held.p[0] + X0, v = held.p[1] + Y0, b = strip(v); if(b){ held.spot = true; take(b); return; } if(drawn()?.ways){ const w = wayAt(u, v); if(w){ held.spot = true; take(w); return; } walkTo(pointed(u, v)); return; } const q = onward(u, v, pointed(u, v)); walkTo(q); }
stage.addEventListener('contextmenu', e => e.preventDefault()); stage.addEventListener('pointerleave', e => { if(e.pointerType === 'mouse'){ mouse = null; curs(''); } }); if(matchMedia('(hover:none)').matches) stage.classList.add('touch');

// ---- the clock: twenty pictures a second while something moves, none at all while nothing does
let running = false, then = 0, quiet = 0;
function wake(still){ quiet = still === true ? 4 : 0; if(running || !cam || document.hidden) return; running = true; then = performance.now() - 1000 / FPS; requestAnimationFrame(tick); }
function tick(now){ if(!running) return; requestAnimationFrame(tick); const dt = now - then; if(dt < 1000 / FPS - 2) return; then = dt > 200 ? now : then + 1000 / FPS; advance(1 / FPS); }
let nap = 0, padWas = false; const nod = () => { if(!running && mode === 'walk'){ stood = 9; signs(0); } };      // asleep, but the arrows are due
function advance(dt){
  if(flakes.length) flurry(dt); const press = navigator.getGamepads && [...navigator.getGamepads()].some(g => g?.buttons[0]?.pressed); if(press && !padWas) doing(); padWas = press; if(mode === 'room') return roomTick(dt); const fading = dimming(dt);
  if(held?.moved && (asked -= dt) <= 0){ asked = .12; lead(); } if(shake > 0) shake -= dt; const w_ = me.script || SKATING?.on || RIDE?.on ? null : wish(), w = w_ && refuses() ? null : w_, n = Math.round(dt * 60); if(w) me.path = me.goal = me.errand = null; const was_ = [me.x, me.z]; for(let i = 0; i < n; i++) step(dt / n, w); if(awaited && !me.script && !sees(cam, me.x, me.z, 8)){ [me.x, me.z] = was_; me.vx = me.vz = 0; me.stuck = 0; } if(PARKED && !RIDE?.on && !me.script) aside(); onErrand(); if(!SKATING?.on && !RIDE?.on) ways(dt, w);
  const idle_ = shake <= 0 && !flakes.length && !me.guard && !w && !held?.moved && !me.path && !me.errand && !me.script && me.down <= 0 && swing < 0 && !me.look && Math.hypot(me.vx, me.vz) < .02 && (!SKATING?.on || SKATING.idle()) && (!RIDE?.on || RIDE.idle()), next = breathe(); if(director(dt)) quiet = 0; let slid = false; const asleep = idle_ && quiet > 3; if(!asleep){ pose(dt); slid = follow(); if(slid && held && !held.cut && !held.spot && !SKATING?.on) held.moved = true; } dress(); if(slid || me.path !== undefined && quiet < 1) point(); const sign = signs(dt);
  const was = nearTo; nearTo = SC.spots ? Object.keys(SC.spots).find(k => SC.spots[k].near && Math.hypot(me.x - SC.spots[k].stand[0], me.z - SC.spots[k].stand[1]) < SC.spots[k].near * (was === k ? 1.15 : 1)) || null : null; if(was !== nearTo && !me.script && !pointed_){ clearTimeout(hushed); say(idle()); }
  if(!asleep || fading) draw(); else if(next === 0 && (++odd & 1)) draw(true);
  if(idle_ && !slid && !fading && (me.script || wanted() === cam)){      // (and no sleeping while another frame is due)
  if(++quiet > 3){ me.vx = me.vz = me.spin = 0; if(next > 0){ running = false; draw(true); clearTimeout(nap); const rest = Math.min(next, sign); if(rest < 1e8) nap = setTimeout(sign <= next ? nod : wake, rest * 1000 + 30, true); } } } else quiet = 0;      // between breaths nothing is drawn at all
}
let padTurn = null; const wish_ = () => { for(const g of navigator.getGamepads()){ if(!g) continue; const x = (g.axes[0] || 0) + (g.buttons[15]?.pressed ? 1 : 0) - (g.buttons[14]?.pressed ? 1 : 0), y = (g.axes[1] || 0) + (g.buttons[13]?.pressed ? 1 : 0); return x < -.5 ? 'left' : x > .5 ? 'right' : y > .5 ? 'back' : null; } return null; };
document.addEventListener('visibilitychange', () => { if(document.hidden) running = false; else wake(); }); addEventListener('gamepadconnected', () => setInterval(() => { if(mode === 'room'){ const x = wish_(); if(x && x !== padTurn && !$(x).hidden) $(x).click(); padTurn = x; } else if(!running && (wish() || [...navigator.getGamepads()].some(g => g?.buttons[0]?.pressed))) wake(); }, 100), {once:true});
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); running = false; }); canvas.addEventListener('webglcontextrestored', () => location.reload());
new ResizeObserver(() => cam && canvas.dataset.ready && fit()).observe(stage);

load().then(() => {
  if(ONLY){ enterRoom(ONLY_); canvas.dataset.ready = 1; if(DEBUG) script('debug.js').catch(console.warn); if(DEBUG) window.__walk = {get mode(){ return mode; }, get look(){ return LOOK || 'noon'; }, get room(){ return room; }, get lit(){ return lampLit; }, get dim(){ return dim; }, get running(){ return running; }, get frames(){ return frames; }, get cursor(){ return cursor; }, get view(){ return [X0, Y0, PW, PH, SCALE]; }, act, hotAt, here, backTo, SC}; return; }
  if(SC.line){ HINT = barred()?.line || SC.line; say(HINT); } [me.x, me.z] = SC.start; me.yaw = me.want = SC.start[2] ?? .4; me.y = height(me.x, me.z); standStill(); const from = ASK.get('from'); if(from && SC.entrances?.[from]){ dim = 0; arrive(from, true); say(HINT); } else if(SC.skates){ me.skates = true; laceUp(); } if(BYSLED && SC.sled){ dim = 0; me.script = null; } pose(1); fit(); dress(); if(!dim && !(BYSLED && SC.sled)) fade(1, .5); canvas.dataset.ready = 1; stock(); wake();      // the second view comes along behind
  if(DEBUG) script('debug.js').catch(console.warn);
  if(BYLAMP) Promise.all([script('lamp.js'), script('hold.js').then(() => script('flashlight.js'))]).then(() => { LAMP = Lamp; HOLD = Flashlight; pose(0); draw(); wake(); }, console.warn);
  if(SC.sled && (DEBUG || BYSLED)){      // the snowmobile: he rides in as far as the barrier (`bar`: two ends of a line it can't cross) and leaves it there. What it may read and call:
    const [[ax, az], [bx, bz]] = SC.sled.bar, l = Math.hypot(bx - ax, bz - az), side = (x, z) => ((bx - ax) * (z - az) - (bz - az) * (x - ax)) / l, home = Math.sign(side(SC.start[0], SC.start[1])), past = (x, z) => { const t = ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l / l; return t > -.2 && t < 1.2 && side(x, z) * home < 0; };
    const by = (x, z) => !past(x, z) && (open(x, z) || Object.values(SC.exits || {}).some(q => inside(q.zone, x, z)) || lines().some(L => nearOn(L, x, z)[1] < 1.8));
    window.Hybrid = {gl, W, H, HIM, OUTLINE, FULLSCREEN, program, picture, texture, image, cover, me, M, FEET, SC, GR, CAMS, KEY, keys, height, kindAt, open:by, past, nearest, lost, light, camAt, sees, wanted, inside, mark, wake, passing, say, standStill, pose, draw, listen, fade, goOut, DEBUG, BYSLED, ENGINE, get cam(){ return cam; }, get held(){ return held; }, get view(){ return [X0, Y0, PW, PH, SCALE]; }, get mode(){ return mode; }, get frames(){ return frames; }, get ears(){ return ears; }, get master(){ return master; }, get quiet(){ return quiet_; }, get dim(){ return dim; }, get fps(){ return FPS; }, set fps(v){ FPS = v; }, get ride(){ return RIDE; }, set ride(r){ RIDE = r; }, get parked(){ return PARKED; }, set parked(p){ PARKED = p; }};
    script('sled_module.js').catch(e => { console.warn(e); if(BYSLED) fade(1, .5); });
  }
  if(DEBUG) window.__walk = {me, get BODY(){ return BODY; }, FEET, BOOT, heard, get ears(){ return ears?.state; }, CAMS, advance, draw, pose, step, height, kindAt, open, route, walkTo, pointed, onward, camAt, sees, GR, M, stop(){ running = false; }, get swing(){ return swing; }, get mode(){ return mode; }, get look(){ return LOOK || 'noon'; }, lookUnder, get lamp(){ return LAMP; }, get room(){ return room; }, get lit(){ return lampLit; }, get dim(){ return dim; }, get near(){ return nearTo; }, errand, act, hotAt, PUFF, get running(){ return running; }, get frames(){ return frames; }, get cam(){ return cam.k; }, wanted, stock, SC, outs, wayAt, take, lines, owner, wish, refuses, get ZONES(){ return ZONES; }, set ZONES(z){ ZONES = z; }, point, get cursor(){ return cursor; }, set known(v){ known = v; }, get MW(){ return MW; }, prints, GUARD, brushAt, flakes, PRINTS, get script(){ return me.script; }, get skating(){ return SKATING; }, keys, get held(){ return held; }, set held(h){ held = h; }, laceUp, goOut, backTo, arrive, get leaving(){ return leaving; }, set cam(k){ cam = CAMS[k]; since = 0; follow(true); }, get view(){ return [X0, Y0, PW, PH, SCALE]; },
    bench(n){ const t = performance.now(), b = new Uint8Array(4); for(let i = 0; i < n; i++){ pose(.05); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, b); } return (performance.now() - t) / n; },
    put(x, z, yaw, walked = 0){ Object.assign(me, {x, z, y:height(x, z), yaw, want:yaw, vx:0, vz:0, sp:0, spin:0, look:0, path:null, goal:null, errand:null, script:null, duck:0, reach:0, down:0, calm:9, sink:sinkAt(x, z)}); standStill(); for(let i = 0; i < walked; i++) step(1 / 60, [Math.sin(yaw), Math.cos(yaw)]); pose(0); follow(true); draw(); }};
}).catch(e => { console.error(e); say('Something didn’t load. Try again in a moment.'); });
