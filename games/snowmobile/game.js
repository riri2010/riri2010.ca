'use strict';
// Out on the snowmobile: the valley around the cabin, ridden on the old sled. A tiny WebGL2 engine with an N64-style look (small picture, lighting per vertex, fog, one blurry
// snow texture), a snowmobile you can drive, and the cabin site's own dithering as the very last step.

// ---- Palette: the cabin's outdoor colours (tools/palette.py) -----------------------------------------------------
const PALETTE = 'w8bKyMrMw8TGo663pqqvRWhtGhsbtrzCW2dxZ3WAoaeuzczMiF4/kLHLx8fHDxQVSCIFIxUMODw4ztDRFBkT5MGsJhEExsjKf4GA1NTUDhQPu8HGlqOvMhYEVGJsprG804RCnLLEpqalfabIgJOjOEBGn6u2CxELXkIvz8rCHhQMW15e2dnYsolrBgwHtLvBpK+6ury/6tLADw0LycrNyMjIHSQZXW16AwUEJRoTc4GNIScoyMnKwcC/UikLi5ilJCwwQUZHharJnKy7SzIhy8zMyMjLuLa1SiYNt7m8sri+EBUWBgYDja/Lx8jJwbCntsDMp661bHqIFBgZMzoqEgkEv726x8nMGAcAWoCDyMvOHCIkgajIu7/DGB4fzM7PycfEvKSVwcXJsrrBsbW6HBILaWln0M7LsK6sSXZ8rbG2r7e+iKS7IUplpnJKxMbJkZ6qKxUHLTAuMiMZwMHDCg4NKjI3PiYX3qN4oaGgxMXFx8XDub/FXy8JqLK8ysrKCggHAAQAoK24fD4Ktba3wsPFeIeVukU0mZyenaOpTzsydnd3TVRXysvNrqyqv8LGPC4pzcvJzL2zu7m3k7LM4uPjm6i0uL7Dj5SYHhgUk3VoysnJqa2yPBoCxcnNnLjODQQBrLW9JyokQB4JPG92xcbHjDEnAwIBmLXNyMjJxsfIRjcxLTAky8vLkq3DmlQfAQEBycvNQ09ZyszPe0orNhwLPUdPPUAyyMnM/8Vqo5iRwcnRzMrIsrKwLRECS0tJvcDEycnKxMPCv8TJxcfKlrTOjo+OGQwFv8DBNWNqZjgXIgwBGjtUlbPM0tLSNDxBx8O7LBoPt7SwKh8YW1ZPzMvLsLjAxcjLBQkGiqzJlLPMDxERh4iHy8zOsl0WorzSy8rKxsfJkrLMf520CAwKxcfJfY6dLzY4TlpkAAAAqLjGvb7Ag42WP0M+q8HTxsjLAAAA////yB4UlhQP60Yj/8Vq/+agKDweGSMUWm48PFqMeKDIHh4iyNLhbkYoRi0c';
const SEASON = new URLSearchParams(location.search).get('season') === 'summer' ? 'summer' : 'winter';
// ?season=summer: the same valley in summer (grass, dirt trails, open water, poplars in leaf). Everything summer-only checks SUMMER;
// without it the ride is exactly the winter one. The summer palette (tools/palette.py --summer) adds greens, browns and the quad's colours.
const SUMMER = SEASON === 'summer', PALETTE_SUMMER = 'Z3k2uMnXFSEVMU8lGiYcYz8hZXdKaFI4Ex0TGykbZW82OVxpkLHZZ1A3nLjYrMLYalI4Zmg4LUkiFyQXFB4Uwc/XZGs2Y3Y1nbnYICEhNkY6RlA8XWYzYl42obzYVGgwITUeX09AZ1E3FiEXWmFDEx4UFiAWXFk1FyEZnJWJTVovHzEbtsjXUXg1qcDYbkgrEx0UFB8WDhIQERsSFyIYX0szFSEXaG04kWI1GCQbwMi9rrWpmrfZP0w8dFs9TEkuLzwvdYBPQGQreKLaUV9JaWtEucGwXWZdSU9WKUMhbpzaJ0lRaWQ4Eh0TTDUiFiAYQUsqFSAYFR8Xr8TYEx0VKjUxFR0XFB0VfqbassbYGRocGyceGxUREx0UYZTba1Q5hqvZJz4gclk8FB8UUU4wJicrlLTZOCgbbXc6uHdLWVc0QCcVY001FSAWP1orW2Eyiq7Zp7/YAAAAOVMmEx4VY1hRWmwxdnA/bFU6mzkOFSAXX2o0ZlA2Ex0UFB4VbVU6yNDIWV0yFiIVfGFAdKDaHiogPkAtVnFHSm0yI0dOGScXzNbWja/ZoKeeXYQ/alM4bmg7EhsTSWIwNVgntMbWv87Xa345n7rYY2Q/YHEzIS4i+Pr7Ex8VaFE3d10+JDEnNzwyFSEWpL3YVEExKzcnFCAVVlMyen95l7XZx9PXZU82blY7XW8yxNHXDxYRSVhFZXI2JDoeyKiGGSIcalZAhFUsFyMaZmE3Xl80krLZZ3U309rZaVI4HC0ZgHZDEhwTKkNBanE5UFU7YGM1ITo+YXMzZ3BtCgwLeWRMEhwUc5hQ8V0TYW00cFc7P1NGFB8VNU5Gg6nafKXaFSAXYmY1EhsScV1EHzI0bFQ5RUQvXlw3u8zXPFcoeqTaaJjbFiEaOCMTgKfaAAAA////yB4UlhQP60Yj/8Vq/+agKDweGSMUWm48PFqMeKDIHh4iyNLhbkYoRi0cADZCAFxwAIKWAKK2AL7OKNbibujw1jBohB5C/44U4saUyKZuqIhWgGZA';
const QUAD = SUMMER && new URLSearchParams(location.search).get('ride') !== 'sled';      // summer rides the quad; the snowmobile only from the debug menu (?ride=sled)

// ---- Release switches: what this build lets a player reach. Set for the main site; each one set the other way gives back that part
// of the ride exactly as it was before the switches. The ride as it was, all of it: the first four true, OLDTRAIL_LINK false, SKIS_AT
// null. Test shortcuts in the address (?debug=1, ?items=, ?oldtrail=1, ?at=old-trail) answer to DEBUG_ALLOWED; ?at=waterfall to FALLS_OPEN.
const DEBUG_ALLOWED = false;      // ?debug=1: the teleport menu, Fly and Copy spot, the readouts; also ?items=, ?oldtrail=1 and ?at=old-trail
const DALE_ON = true;      // the trapper's cabin up Cold Creek, the old trapline trail to it, and his snowshoes (the block 'The trapper's cabin'); false: none of it
const SHOES_OPEN = DALE_ON;      // Dale's snowshoes: they hang in his cabin and nowhere else; false: nothing makes snowshoes his
let DALEQ = null;      // the box round the trapper's cabin (game x0, x1, z0, z1) where snow has drifted against the walls: that's ground too. Winter only
const FALLS_OPEN = false;      // skates up the frozen chute with a run at it (FALLS.skateSlip), and the link into the hybrid waterfall walk (LINK, ?at=waterfall)
const POPLAR_WAYIN = false;      // the old cutline in from the lookout trail to the old trail through the snapped poplars (POPLAR.wayin)
const OLDTRAIL_LINK = false;      // the old trail's way-in end links to the hybrid old-trail scene (OLDT)
const SKIBUS_ON = true;      // the bus at the foot of the ski hill, its rope tow, and the skis by its door (it sets SKISPOT.at itself, so SKIS_AT stays null); false: none of it
let BUSQ = null;      // the square round the bus where the ground is partly its landing and its snow (busHeight)
const SKIGEAR_ON = true;      // the ski helmet, and the old truck by the clearing with what's left of its lift (the SKIGEAR block); false: none of it
let TRUCKQ = null;      // the square round the truck where the snow is heaped on the ground, once it's in
const SKIS_AT = null;      // the skis by the bus's door: [map x, map y, the bearing the door faces] once the bus has its place (SKISPOT); null: no skis anywhere
const SKIANIM_ON = true;      // the skier's own movements (the block 'How he skis'); false: the old blended poses
const SKIHILL_ON = true;      // the ski hill by the bus: the ground, the runs, the lane in, the signs and the skiing (the SKIHILL block); false: none of it
const SKIMOVES_ON = SKIHILL_ON && true;      // on skis: Space jumps, S in a turn carves hard, rails slide (the MV block); false: Space brakes and rails are not there
const GORGE_SPLAT = false;      // the splat into the gorge's rock wall (creekSled 'wall' face); false: off, a drop in off the rim can leave him floating

// ---- Small maths ---------------------------------------------------------------------------------------------------
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const madd = (a, b, s) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// quaternions [x, y, z, w]
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qrot = (q, v) => { const u = [q[0], q[1], q[2]], t = mul(cross(u, v), 2); return add(add(v, mul(t, q[3])), cross(u, t)); };
const qnorm = q => { const l = Math.hypot(...q); return q.map(x => x / l); };
const qaxis = (ax, a) => [ax[0] * Math.sin(a / 2), ax[1] * Math.sin(a / 2), ax[2] * Math.sin(a / 2), Math.cos(a / 2)];
// 4x4 matrices, column major
function perspective(fovy, aspect, near, far){ const f = 1 / Math.tan(fovy / 2), d = near - far; return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / d, -1, 0, 0, 2 * far * near / d, 0]); }
function lookAt(e, t, up){ const z = norm(sub(e, t)), x = norm(cross(up, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); }
function mmul(a, b){ const o = new Float32Array(16); for(let c = 0; c < 4; c++) for(let r = 0; r < 4; r++){ let s = 0; for(let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
const basis = (R, U, F, p) => new Float32Array([...R, 0, ...U, 0, ...F, 0, ...p, 1]);
function invert(a){      // 4x4 inverse (the usual cofactor form), for the sky's view rays
  const [a00, a01, a02, a03, a10, a11, a12, a13, a20, a21, a22, a23, a30, a31, a32, a33] = a;
  const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  const d = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06);
  return new Float32Array([(a11 * b11 - a12 * b10 + a13 * b09) * d, (a02 * b10 - a01 * b11 - a03 * b09) * d, (a31 * b05 - a32 * b04 + a33 * b03) * d, (a22 * b04 - a21 * b05 - a23 * b03) * d,
    (a12 * b08 - a10 * b11 - a13 * b07) * d, (a00 * b11 - a02 * b08 + a03 * b07) * d, (a32 * b02 - a30 * b05 - a33 * b01) * d, (a20 * b05 - a22 * b02 + a23 * b01) * d,
    (a10 * b10 - a11 * b08 + a13 * b06) * d, (a01 * b08 - a00 * b10 - a03 * b06) * d, (a30 * b04 - a31 * b02 + a33 * b00) * d, (a21 * b02 - a20 * b04 - a23 * b00) * d,
    (a11 * b07 - a10 * b09 - a12 * b06) * d, (a00 * b09 - a01 * b07 + a02 * b06) * d, (a31 * b01 - a30 * b03 - a32 * b00) * d, (a20 * b03 - a21 * b01 + a22 * b00) * d]);
}
// a steady pseudo-random field, so the map is the same every visit
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x, y){ const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); }
const fbm = (x, y, o = 4) => { let t = 0, a = .5, f = 1; for(let k = 0; k < o; k++){ t += a * vnoise(x * f + k * 17.1, y * f - k * 9.3); a *= .5; f *= 2.03; } return t; };
let seed = 7; const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ---- WebGL ---------------------------------------------------------------------------------------------------------
const canvas = document.getElementById('game'), gl = canvas.getContext('webgl2', {antialias:false, alpha:false, powerPreference:'high-performance'});
if(!gl){ document.getElementById('start').innerHTML = '<p>This needs WebGL 2, which this browser does not have turned on.</p>'; throw new Error('no webgl2'); }
function program(vs, fs){
  const p = gl.createProgram();
  for(const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]){
    const s = gl.createShader(type); gl.shaderSource(s, '#version 300 es\nprecision highp float;precision highp int;\n' + TOD.defs + src); gl.compileShader(s);
    if(!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s);
  }
  gl.linkProgram(p); if(!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}; for(let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++){ const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
  return {p, u, vs, fs};      // TOD: vs, fs, to compile it again for another look
}
// ---- LOOK: the time of day and the weather (TOD). One of the site's eight looks, settled once when the ride opens and kept for the whole
// outing, so the light never jumps while you ride. Where it comes from, first that applies:
//   ?tod=<look> (the cabin site puts it in the frame's address; the test page takes it too), then the look this outing already had
//   (sessionStorage 'ride.look', four hours), then the site's own rule from the sun over the cabin and the weather (sunAt, lookUnder,
//   skyNow: the same lines as the site's index.html and the hybrid scenes, the same cached weather in localStorage.weather).
// Every link out (the falls, the old trail, the bridge) carries tod= on, and the way back carries it home. Summer keeps its noon.
// Noon is today's ride exactly. The others: a palette of their own (world/look-<name>.txt, 1 kB, only the current one is fetched,
// made by the same k-means as tools/palette.py from the site's palettes-<look>.json and the falls scene's), light and fog and sky below,
// window glow, the headlight and flashlight after dark, stars and the site's rare aurora on clear nights, heavier snowfall under cloud.
// The hooks elsewhere are marked TOD. Marked colours on meshes (read in SOLID's vertex shader): +2 glows like the cabin's windows (uGlow),
// +4 shines back in the headlight like flagging tape, +6 glows only when the lookout's lamp is on (uGlow2).
const TOD = (() => {
  const TIMES = ['sunrise', 'noon', 'sunset', 'dusk', 'night', 'ocday', 'ocdusk', 'ocnight'], PLACE = [55.76, -120.24], DARK = ['dusk', 'night', 'ocdusk', 'ocnight'];
  const q = new URLSearchParams(location.search), summer = q.get('season') === 'summer', R = Math.PI / 180;
  const dir = (az, el) => [Math.sin(az * R) * Math.cos(el * R), Math.sin(el * R), -Math.cos(az * R) * Math.cos(el * R)];      // game axes: x east, z south
  // the sun as the cabin's pictures have it (sunq.py: noon 178, sunrise 131, sunset 229 degrees, 14 high; the moon 150, 38), turned onto
  // the ride's own noon (215 degrees, 35 high)
  const NOON = {sun:norm([-.47, .58, .67]), sunCol:[.42, .4, .34], amb:[.74, .77, .84], fog:[.84, .88, .93], top:[.5, .66, .86], fogR:[70, 3200], lit:[1, 1, 1], flake:[.97, .98, 1], spray:[.93, .95, 1], flakes:900, flakeSize:1, rim:[0, 0, 0], glow:[0, 0, 0], forest:0, shadow:.32, sky:null};
  const LOOKS = {
    noon:NOON,
    sunrise:{sun:dir(168, 10), sunCol:[1.1, .68, .42], amb:[.52, .5, .66], fog:[.92, .74, .68], top:[.5, .5, .68], fogR:[70, 2600], lit:[.8, .68, .68], rim:[.55, .32, .12], trees:1, flake:[1, .9, .86], spray:[1, .9, .88], glow:[.35, .2, .08], forest:.4, shadow:.3, long:5, sky:{glow:[.95, .5, .24]}},
    sunset:{sun:dir(266, 10), sunCol:[1.22, .54, .26], amb:[.55, .46, .61], fog:[.97, .64, .5], top:[.48, .44, .62], fogR:[70, 2600], lit:[.84, .62, .55], rim:[.62, .26, .08], trees:1, flake:[1, .86, .78], spray:[1, .86, .8], glow:[.35, .2, .08], forest:.4, shadow:.3, long:5, sky:{glow:[1, .36, .12]}},
    dusk:{sun:dir(266, 18), sunCol:[.06, .07, .1], amb:[.25, .31, .46], fog:[.35, .41, .55], top:[.16, .25, .46], fogR:[60, 2400], lit:[.3, .36, .5], flake:[.62, .68, .82], spray:[.55, .6, .74], glow:[1, .62, .3], forest:0, shadow:.22, sky:{glow:[.32, .2, .16], stars:.35}},
    night:{sun:dir(187, 38), sunCol:[.08, .09, .12], amb:[.21, .25, .34], fog:[.1, .14, .22], top:[.03, .07, .15], fogR:[60, 2400], lit:[.22, .27, .38], flake:[.34, .38, .48], spray:[.36, .4, .5], glow:[1.2, .72, .34], forest:0, shadow:.2, sky:{stars:1, moon:dir(187, 38)}},
    ocday:{sun:[0, 1, 0], sunCol:[.1, .1, .1], amb:[.84, .86, .89], fog:[.8, .81, .83], top:[.7, .72, .75], fogR:[20, 900], lit:[.86, .87, .88], flake:[1, 1, 1], spray:[.93, .95, 1], flakes:2400, flakeSize:1.3, glow:[.3, .18, .07], forest:0, shadow:.16, sky:null},
    ocdusk:{sun:[0, 1, 0], sunCol:[.03, .03, .04], amb:[.34, .38, .46], fog:[.36, .39, .46], top:[.29, .32, .39], fogR:[20, 800], lit:[.36, .4, .47], flake:[.66, .69, .76], spray:[.55, .58, .65], flakes:2400, flakeSize:1.25, glow:[1, .62, .3], forest:0, shadow:.14, sky:null},
    ocnight:{sun:[0, 1, 0], sunCol:[0, 0, 0], amb:[.25, .27, .33], fog:[.14, .15, .19], top:[.1, .11, .14], fogR:[25, 800], lit:[.24, .26, .32], flake:[.36, .38, .44], spray:[.34, .36, .42], flakes:2400, flakeSize:1.25, glow:[1.2, .72, .34], forest:0, shadow:.12, sky:null},
  };
  // the site's reckoning, line for line (S/site/index.html), so alone the ride picks what the cabin would
  function sunAt(ms){
    const d = ms / 864e5 - 10957.5, a = (357.529 + .98560028 * d) * R, l = (280.459 + .98564736 * d + 1.915 * Math.sin(a) + .02 * Math.sin(2 * a)) * R, tilt = 23.439 * R;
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
  async function skyNow(){
    const CLEAR = {clouds:0, snow:0, at:0}, pick = {clear:CLEAR, overcast:{clouds:100, snow:0, at:0}, snow:{clouds:100, snow:1, at:0}}[q.get('weather')];
    if(pick) return pick; let old = null; try { old = JSON.parse(localStorage.weather); if(![old.clouds, old.snow, old.at].every(Number.isFinite)) old = null; } catch { old = null; }
    const age = Date.now() - old?.at; if(age >= 0 && age < 18e5) return old;
    const fresh = Promise.resolve().then(weather).then(w => { try { localStorage.weather = JSON.stringify(w); } catch {} return w; }).catch(() => null);
    return await Promise.race([fresh, new Promise(r => setTimeout(r, 1000, null))]) ?? old ?? CLEAR;
  }
  async function pick(){
    if(summer || BENCH) return 'noon';      // the bench: no weather asked for, nothing stored
    if(TIMES.includes(q.get('tod'))) return q.get('tod');
    try { const o = JSON.parse(sessionStorage.getItem('ride.look')); if(TIMES.includes(o?.look) && Date.now() - o.at >= 0 && Date.now() - o.at < 144e5) return o.look; } catch {}
    const k = lookUnder(Date.now(), await skyNow()); try { sessionStorage.setItem('ride.look', JSON.stringify({look:k, at:Date.now()})); } catch {} return k;
  }
  // the northern lights: the site's rule, about one night in eight, decided once a visit and shared with it (same sessionStorage); ?aurora=1 or 0 forces it
  const BENCH = q.get('bench') === '1';      // the phone bench (see the end of this block)
  let aurora = '0'; if(!BENCH) try { aurora = sessionStorage.aurora ??= Math.random() < .125 ? '1' : '0'; } catch {} if(q.has('aurora')) aurora = q.get('aurora') === '0' ? '0' : '1';
  const moonDisc = q.get('moon') === '1';      // the moon in the sky: off (the HD night skies have none); ?moon=1 shows it
  let lampLit = false; try { lampLit = !!localStorage.lamp; } catch {}      // the lookout's lamp, switched on in the site's tower: its windows glow after dark
  const T = {look:'noon', L:NOON, dark:false, aurora:false, refs:null, pal:null, TIMES};
  const known = summer || BENCH ? 'noon' : TIMES.includes(q.get('tod')) ? q.get('tod') : (() => { try { const o = JSON.parse(sessionStorage.getItem('ride.look')); return TIMES.includes(o?.look) && Date.now() - o.at >= 0 && Date.now() - o.at < 144e5 ? o.look : null; } catch { return null; } })();
  // the shaders' #defines: TOD_LAMPS, the lamp code, only after dark (or while the look isn't known yet); TOD_PLAIN, the ride exactly as it was
  // before the looks (the bench's "as today"). Compiled again only when they change.
  const defsFor = (lamps, plain) => (lamps ? '#define TOD_LAMPS\n' : '') + (plain ? '#define TOD_PLAIN\n' : '');
  T.plain = false; T.defs = defsFor(!known || DARK.includes(known), false);
  const recompile = () => { const d = defsFor(T.dark && !summer, T.plain); if(d === T.defs) return; T.defs = d;
    for(const P of [SOLID, POINTS, CARD, WALL, SKY]){ const n = program(P.vs, P.fs); gl.deleteProgram(P.p); P.p = n.p; P.u = n.u; } };
  const fill = (to, from) => { if(to && from) for(let i = 0; i < from.length; i++) to[i] = from[i]; };
  T.bind = (sun, fog, top, fogR) => { T.refs = {sun, fog, top, fogR}; T.apply(); };      // the Drawing section's SUN, FOG, TOP, FOGR, changed in place
  T.apply = () => { if(!T.refs || summer) return; const r = T.refs, L = T.L; fill(r.sun, L.sun); fill(r.fog, L.fog); fill(r.top, L.top); fill(r.fogR, L.fogR); };
  T.set = async k => {      // a look, its palette and the dither tables for it
    if(!TIMES.includes(k)) k = 'noon'; let pal = null;
    if(k !== 'noon' && !summer) pal = await fetch(`world/look-${k}.txt?v=04933ec3`).then(r => r.ok ? r.text() : null).then(t => t && /^[A-Za-z0-9+/=]{1024}$/.test(t.trim()) ? t.trim() : null).catch(() => null);
    if(k !== 'noon' && !pal) k = 'noon';      // no palette, no look: noon rather than banding
    const prevLook = T.look; T.look = k; T.L = {...NOON, ...LOOKS[k]}; snowAmt(T.L); const hadTrees = T.treesOn; T.treesOn = !!T.L.trees;      // the shadow strips are made with the cards: remade when that changes
   
    if(hadTrees !== undefined && (hadTrees || T.treesOn) && prevLook !== k && typeof CHUNKS !== 'undefined') for(const ch of CHUNKS) if(ch.cards) dropCards(ch); T.dark = DARK.includes(k); T.aurora = k === 'night' && aurora === '1'; T.apply();
    recompile(); if(ONE){ gl.deleteTexture(ONE); gl.deleteTexture(TWO); } [ONE, TWO] = ditherTables(pal || undefined); return k;
  };
  T.ready = pick().then(T.set, e => { console.warn('look', e); return T.set('noon'); });
  T.q = () => 'tod=' + T.look;      // for the links out
  // the lights: L0 the sled's headlight or, on foot, his flashlight (a spot); L1 the nearest lit place (the cabin's windows, the club
  // shack's porch light), a soft pool round it. Both only after dark.
  T.LAMPS = `
#ifdef TOD_LAMPS
uniform vec4 uL0P, uL0D, uL1P; uniform vec3 uL0C, uL1C;
vec3 lamps(vec3 w, vec3 n, float wrap){ vec3 r = vec3(0); if(uL0P.w > 0.){ vec3 L = w - uL0P.xyz; float d = length(L); L /= max(d, .01);
    float cone = smoothstep(uL0D.w, uL0D.w + (1. - uL0D.w) * .75, dot(L, uL0D.xyz)), lam = mix(1., .45 + .55 * max(dot(n, -L), 0.), wrap);
    r += uL0C * cone * lam / (1. + d * d / (uL0P.w * uL0P.w)) * smoothstep(uL0P.w * 4.5, uL0P.w * 2.5, d); }
  if(uL1P.w > 0.){ vec3 L = w - uL1P.xyz; float d = length(L); L /= max(d, .01); float f = max(0., 1. - d / uL1P.w); r += uL1C * f * f * mix(1., max(dot(n, -L), 0.) * .8 + .2, wrap); }
  return r; }
#else
vec3 lamps(vec3 w, vec3 n, float wrap){ return vec3(0); }
#endif
`;
  const glow2 = () => T.dark && lampLit ? T.L.glow : [0, 0, 0];
  let spots = null; const spotList = () => spots ??= [
    {p:[-.95, heightAt(-.95, 0) + 1.3, 0], r:13, c:[.95, .58, .26]},      // the cabin: light out of its windows onto the snow all round
    {p:[-4.78, baseHeight((SHACK.x0 + SHACK.x1) / 2, -(SHACK.y0 + SHACK.y1) / 2) + 2.45, -SHACK.y0 + .4], r:7, c:[.9, .72, .45]}];      // the club shack's little solar light over its door
  T.frame = (u, cp) => {      // once a frame, before the world is drawn: SOLID's uniforms and where the lights are
    gl.uniform3fv(u.uGlow, T.L.glow); gl.uniform3fv(u.uGlow2, glow2()); gl.uniform1f(u.uForest, T.L.forest); gl.uniform1f(u.uMarked, 0); gl.uniform3fv(u.uLampK, T.L.amb.map(v => 1 / Math.max(v, .05)));      // the lamps light the surface itself: its colour without the ambient      // the ground first: no marked colours on it
    T.l0 = null; T.l1 = null; if(!T.dark || summer) return T.lamps(u);
    if(skier.on){ const {R:r, U:up, F:f} = footBasis(); T.l0 = {p:add(add(add(skier.p, mul(up, 1.25)), mul(f, .3)), mul(r, .22)), d:norm(add(f, mul(up, -.09))), cos:.9, r:12, c:[1.15, 1.08, .95]}; }      // the flashlight, held a little low and to the right
    else if(!engineOff){ const f = qrot(sled.q, [0, 0, 1]), up = qrot(sled.q, [0, 1, 0]); T.l0 = {p:add(add(sled.p, mul(f, 1.15)), mul(up, .72)), d:norm(add(f, mul(up, -.1))), cos:.8, r:15, c:[1.15, 1.06, .86]}; }      // the sled's headlight
    let best = 1e9; for(const s of busSpots(spotList(), cp)){ const d = Math.hypot(s.p[0] - cp[0], s.p[2] - cp[2]); if(d < 160 && d < best){ best = d; T.l1 = s; } }
    T.lamps(u);
  };
  T.lamps = u => {      // any program with lamps() in it
    const a = T.l0, b = T.l1; gl.uniform4f(u.uL0P, ...(a ? a.p : [0, 0, 0]), a ? a.r : 0); if(a){ gl.uniform4f(u.uL0D, ...a.d, a.cos); gl.uniform3fv(u.uL0C, a.c); }
    gl.uniform4f(u.uL1P, ...(b ? b.p : [0, 0, 0]), b ? b.r : 0); if(b) gl.uniform3fv(u.uL1C, b.c);
  };
  T.cards = u => { gl.uniform3fv(u.uLit, T.L.lit); gl.uniform3fv(u.uRim, T.L.rim); T.lamps(u); };      // uRim: the low sun on the treetops      // the tree cards and the pond's walls: their pictures dimmed to the look, and lit by the lamps
  // the sky: a glow round the low sun, stars (a fixed field, a Milky Way across it), the moon, and on a rare clear night the northern lights
  T.SKYFS = `
#ifdef TOD_PLAIN
in vec2 vP; uniform mat4 uInv; uniform vec3 uCam, uFogCol, uTop; out vec4 o;
void main(){ vec4 p = uInv * vec4(vP, 1., 1.); vec3 d = normalize(p.xyz / p.w - uCam); o = vec4(mix(uFogCol, uTop, smoothstep(0., .45, d.y)), 1.); }
#else
in vec2 vP; uniform mat4 uInv; uniform vec3 uCam, uFogCol, uTop, uSunD, uGlowC, uMoonD; uniform vec4 uNight; out vec4 o;
float h31(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main(){ vec4 p = uInv * vec4(vP, 1., 1.); vec3 d = normalize(p.xyz / p.w - uCam); vec3 c = mix(uFogCol, uTop, smoothstep(0., .45, d.y));
  if(uGlowC.r + uGlowC.g > 0.){ float s = max(dot(d, uSunD), 0.); c += uGlowC * (pow(s, 5.) * .55 + pow(s, 40.) * .6 + step(.9993, s) * 1.2) * (1. - smoothstep(0., .55, d.y)); }
  if(uNight.x > 0. && d.y > -.02){ float mw = exp(-pow(dot(d, normalize(vec3(.55, .35, .76))) / .2, 2.)), up = smoothstep(-.02, .12, d.y);
    c += vec3(.05, .06, .09) * mw * uNight.x * up;
    vec3 g = d * 150., cl = floor(g); float h = h31(cl), k = h31(cl + 7.3); vec3 sp = cl + .2 + .6 * vec3(h, k, h31(cl + 3.1));
    if(h > .955 - .04 * mw && distance(g, sp) < .62) c += vec3(.5 + .4 * k, .52 + .4 * k, .6 + .4 * k) * (.15 + .6 * pow(fract(h * 17.), 3.)) * uNight.x * up;
    if(uNight.z > 0.){ float m = dot(d, uMoonD); c += vec3(.12, .14, .2) * pow(max(m, 0.), 30.) * uNight.z + vec3(.85, .87, .8) * smoothstep(.99975, .9999, m) * uNight.z; }
    if(uNight.y > 0.){ float az = atan(d.x, -d.z), t = uNight.w, band = exp(-az * az / 1.1) * smoothstep(.05, .16, d.y) * (1. - smoothstep(.22, .62, d.y));
      float cur = .5 + .5 * sin(az * 7. + 2.2 * sin(az * 2.3 + t * .07) + t * .05), fine = .6 + .4 * sin(az * 31. + t * .4 + 3. * sin(az * 5. - t * .1));
      c += (vec3(.15, .85, .45) * (1. - smoothstep(.12, .45, d.y)) + vec3(.45, .2, .55) * smoothstep(.25, .5, d.y)) * band * cur * fine * 1.2 * uNight.y; } }
  o = vec4(c, 1.); }
#endif
`;
  T.sky = (u, t) => {
    const s = T.L.sky || {}; gl.uniform3fv(u.uSunD, T.L.sun); gl.uniform3fv(u.uGlowC, s.glow || [0, 0, 0]); gl.uniform3fv(u.uMoonD, s.moon || [0, 1, 0]);
    gl.uniform4f(u.uNight, summer ? 0 : s.stars || 0, T.aurora ? 1 : 0, s.moon && moonDisc ? 1 : 0, t % 3600);
  };
  // his shadow: softer under cloud and after dark; long and thrown away from a low sun
  T.shadow = (M, k) => { const L = T.L; if(!L.long) return M; const s = norm([-L.sun[0], 0, -L.sun[2]]), w = [-s[2], 0, s[0]], out = M.slice();      // M: the blob's basis (across, up, along, where)
    for(let i = 0; i < 3; i++){ out[i] = w[i] * k; out[8 + i] = s[i] * L.long / 2.9 * k; } out[12] += s[0] * L.long * .45 * k; out[14] += s[2] * L.long * .45 * k; return out; };
  T.flakes = n => Math.min(n, T.L.flakes);
  // ?snow=: how hard it's snowing, the site's FALL (0.3 under a clear sky, 0.55 under cloud, 0.8 to 1.6 when it snows): 900 flakes at 0.3,
  // 2400 at 0.55, up to 3000 and half as big again at 1.6
  const fall = parseFloat(q.get('snow')), snowAmt = L => { if(!Number.isFinite(fall) || summer) return; const f = Math.max(0, fall);
    L.flakes = Math.round(f <= .3 ? 900 * f / .3 : f <= .55 ? 900 + (f - .3) / .25 * 1500 : Math.min(3000, 2400 + (f - .55) / 1.05 * 600)); L.flakeSize = 1 + .5 * Math.min(1, Math.max(0, (f - .3) / 1.3)); };
  // the trees' long shadows under a low sun (sunrise, sunset): a strip on the snow from each tree card's foot, away from the sun, made with the
  // chunk's cards and drawn near you only, multiplying the snow down to what the ambient light alone would leave
  // The trees' long shadows at sunrise and sunset. Each strip carries how much sun the snow under it gets (its slope towards the sun, less
  // under the forest), so a bank already facing away isn't darkened twice. They are drawn into a one-channel mask with MAX blending, so where
  // strips overlap it is still one shadow; then one full-screen pass multiplies the scene by the shade the mask asks for.
  let SHK = +(q.get("shk") || 1); let SHADE = null, MULT = null, MASK = null;      // SHK: how much of the sun a strip takes away (1: exactly, leaving the ambient light; ?shk= to try others, debug)
  const shadeProg = () => SHADE ??= program(`layout(location=0) in vec3 aPos; layout(location=1) in vec3 aE; uniform mat4 uVP; uniform vec3 uCam; uniform vec2 uFog; out vec3 vE; out float vF;
void main(){ vE = aE; float d = distance(aPos, uCam); vF = max(clamp((d - uFog.x) / (uFog.y - uFog.x), 0., 1.), smoothstep(150., 210., d)); gl_Position = uVP * vec4(aPos, 1.); }`,
`in vec3 vE; in float vF; out vec4 o; void main(){ float a = (1. - smoothstep(.45, 1., abs(vE.x))) * (1. - smoothstep(.55, 1., vE.y)) * smoothstep(0., .06, vE.y) * (1. - vF); o = vec4(a * vE.z, 0, 0, 1); }`);
  const multProg = () => MULT ??= program(`const vec2 P[3] = vec2[3](vec2(-1,-1), vec2(3,-1), vec2(-1,3)); void main(){ gl_Position = vec4(P[gl_VertexID], 0., 1.); }`,
`uniform sampler2D uMask; uniform vec3 uAmb, uSunK; out vec4 o; void main(){ float m = texelFetch(uMask, ivec2(gl_FragCoord.xy), 0).r; o = vec4(uAmb / (uAmb + uSunK * m), 1.); }`);
  const maskFb = () => {      // the mask's own target, the scene's size, sharing its depth so trees and banks in front hide the strips
    if(MASK && MASK.w === W && MASK.h === H && MASK.rb === depthRb) return MASK;
    if(MASK){ gl.deleteFramebuffer(MASK.fb); gl.deleteTexture(MASK.t); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, W, H); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); return MASK = {fb, t, w:W, h:H, rb:depthRb};
  };
  const sunOn = (x, z) => {      // how much of the sun the snow here gets, as the ground's lighting has it (its slope, and the forest's shade)
    const n = normalAt(x, z), S = T.L.sun, c = Math.min(NC - 1, Math.max(0, Math.round((x - X0) / CELL))), r = Math.min(NR - 1, Math.max(0, Math.round((z - Z0) / CELL))), f = FOREST[r * NC + c] / 255, sm = Math.min(1, Math.max(0, (f - .15) / .45));
    return Math.max(0, n[0] * S[0] + n[1] * S[1] + n[2] * S[2]) * (1 - T.L.forest * sm * sm * (3 - 2 * sm)); };
  T.treeShade = list => {
    if(!T.treesOn || summer || !list.length) return null; const s = norm([-T.L.sun[0], 0, -T.L.sun[2]]), w = [-s[2], 0, s[0]], tn = Math.tan(Math.asin(T.L.sun[1])), U = [0, .3, .6, 1], HW = [.2, .5, .3, .05], d = new Float32Array(list.length * 3 * 12 * 6); let o = 0;
    for(const t of list){ const L = Math.min(t.h * 2.6, t.h / Math.max(tn, .05)), P = U.map((u, i) => [-1, 0, 1].map(e => { const x = t.x + s[0] * L * u + w[0] * e * HW[i] * t.w, z = t.z + s[2] * L * u + w[2] * e * HW[i] * t.w; return [x, heightAt(x, z) + .06, z, e, u, sunOn(x, z)]; }));
      for(let i = 0; i < 3; i++){ const [l, c, r] = P[i], [L2, C2, R2] = P[i + 1]; for(const v of [l, c, L2, c, C2, L2, c, r, C2, r, R2, C2]){ d.set(v, o); o += 6; } } }
    const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindVertexArray(null); return {vao, b, n:o / 6};
  };
  T.fineShade = (list, on) => {      // the same shapes in small squares, where on(x, z) says
    if(!T.treesOn || summer) return null; const s = norm([-T.L.sun[0], 0, -T.L.sun[2]]), w = [-s[2], 0, s[0]], tn = Math.tan(Math.asin(T.L.sun[1])), U = [0, .3, .6, 1], HW = [.2, .5, .3, .05], d = [];
    for(const t of list){ const L = Math.min(t.h * 2.6, t.h / Math.max(tn, .05)), n = Math.ceil(L / .45), at = (i, j) => { const u = i / n, e = j / 3, k = Math.min(2, U.findIndex(v => v > u) < 0 ? 2 : U.findIndex(v => v > u) - 1), hw = HW[k] + (HW[k + 1] - HW[k]) * (u - U[k]) / (U[k + 1] - U[k]); return [t.x + s[0] * L * u + w[0] * e * hw * t.w, t.z + s[2] * L * u + w[2] * e * hw * t.w, e, u]; }, v = p => [p[0], heightAt(p[0], p[1]) + .06, p[1], p[2], p[3], sunOn(p[0], p[1])];
      for(let i = 0; i < n; i++) for(let j = -3; j < 3; j++){ const a = at(i, j), b = at(i, j + 1), c = at(i + 1, j + 1), e = at(i + 1, j); if(!on((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)) continue; for(const p of [a, b, e, b, c, e]) d.push(...v(p)); } }
    if(!d.length) return null; const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindVertexArray(null); return {vao, b, n:d.length / 6};
  };
  T.dropShade = ch => { if(!ch.shade) return; gl.deleteVertexArray(ch.shade.vao); gl.deleteBuffer(ch.shade.b); ch.shade = null; };
  T.drawShade = (VP, drawn, cp, fogR) => {      // after the ground and the trails, before anything standing on them
    T.marks(); if(!T.treesOn || summer) return; const P = shadeProg(), u = P.u, L = T.L, M = maskFb();
    gl.bindFramebuffer(gl.FRAMEBUFFER, M.fb); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(P.p); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uCam, cp); gl.uniform2f(u.uFog, ...fogR);
    gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -6);
    { const S = daleShade(cp); if(S){ gl.bindVertexArray(S.vao); gl.drawArrays(gl.TRIANGLES, 0, S.n); } }
    { const S = truckShade(cp); if(S){ gl.bindVertexArray(S.vao); gl.drawArrays(gl.TRIANGLES, 0, S.n); } }
    for(const {ch, d} of drawn) if(ch.shade && d < 220){ gl.bindVertexArray(ch.shade.vao); gl.drawArrays(gl.TRIANGLES, 0, ch.shade.n); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.blendEquation(gl.FUNC_ADD); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    const Q = multProg(); gl.useProgram(Q.p); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, M.t); gl.uniform1i(Q.u.uMask, 7); gl.activeTexture(gl.TEXTURE0);
    gl.uniform3fv(Q.u.uAmb, L.amb); gl.uniform3fv(Q.u.uSunK, L.sunCol.map(v => v * SHK)); gl.blendFunc(gl.DST_COLOR, gl.ZERO); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.useProgram(SOLID.p);
  };
  T.marks = () => gl.uniform1f(SOLID.u.uMarked, 1);      // from the yard on: the meshes with marked colours
  // a small glow on the headlight itself, seen from behind and beside the sled: one point, drawn with the falling snow's program
  let dot = null; T.glowDot = (u, H) => {
    if(!T.l0 || skier.on || camMode) return; if(!dot){ dot = {vao:gl.createVertexArray(), b:gl.createBuffer()}; gl.bindVertexArray(dot.vao); gl.bindBuffer(gl.ARRAY_BUFFER, dot.b); gl.bufferData(gl.ARRAY_BUFFER, 16, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12); }
    const f = qrot(sled.q, [0, 0, 1]), p = add(T.l0.p, mul(f, .12)); gl.bindVertexArray(dot.vao); gl.bindBuffer(gl.ARRAY_BUFFER, dot.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array([...p, 5]));
    gl.uniform1f(u.uFall, 0); gl.uniform1f(u.uH, H / 22); gl.uniform2f(u.uFog, 60, 400); gl.uniform3fv(u.uCol, [1, .93, .72]); gl.drawArrays(gl.POINTS, 0, 1);
  };
  if(DEBUG_ALLOWED && q.get('debug') === '1'){ const tp = document.getElementById('tp');      // DEBUG: all eight looks in the teleport menu, switched live (this runs before the menu's other handlers)
    tp?.addEventListener('change', e => { if(!tp.value.startsWith('tod:')) return; e.stopImmediatePropagation(); const k = tp.value.slice(4); tp.value = ''; tp.blur(); T.set(k).then(v => { toast = {text:'Look: ' + v, until:clock + 2.5}; }); });
    addEventListener('DOMContentLoaded', () => { if(tp?.isConnected) for(const k of TIMES) tp.add(new Option('Look: ' + k, 'tod:' + k)); }); }
  // ---- The phone bench (?bench=1; also unframed on a phone). After one tap it times every look from one fixed, demanding camera: the sled
  // on the lookout trail in the trees, its headlight on in the dark looks. First "as today" (the ride as published, before the looks:
  // TOD_PLAIN shaders, today's palette), then the eight looks, then "as today" again to show whether the phone slowed as it warmed.
  // Each look: 2 s to settle (the first 5 s), then 3.5 s of frames drawn back to back, each one waited for (a 1-pixel readPixels), so the GPU is the
  // limit rather than the screen's 60/120 Hz. About a minute in all. Silent, sends nothing, stores nothing: the table stays on screen only.
  T.benchOn = BENCH; T.benchHint = 'Tap to run the bench: about a minute. Keep the screen on and the phone still.';
  if(BENCH){
    const ORDER = ['today', ...TIMES, 'today'], WARM = 2, MEAS = 3.5, VIEW = [[11.426, 2.481, -33.468], [16.574, .881, -40.467]], px = new Uint8Array(4);
    let B = null; const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:0;top:0;right:0;z-index:99;padding:2vmin 3vmin;background:rgba(0,0,0,.78);color:#fff;font:600 clamp(13px,3.4vmin,28px)/1.35 ui-monospace,monospace;white-space:pre-wrap;overflow:auto;pointer-events:none';
    const name = k => k === 'today' ? 'as today' : k;
    const renderer = () => { try { const e = gl.getExtension('WEBGL_debug_renderer_info'); return String(e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); } catch { return '?'; } };
    const browser = () => { const u = navigator.userAgent, os = u.match(/Android [\d.]+|Windows NT [\d.]+|Mac OS X [\d_.]+|iPhone OS [\d_]+|Linux/)?.[0] || '', br = u.match(/(Waterfox|Firefox|EdgA?|Chrome|Version)\/[\d.]+/)?.[0] || u.slice(0, 40); return (br + ' ' + os).replace('Version/', 'Safari/'); };
    const stats = s => { s.sort((a, b) => a - b); return {med:s[s.length >> 1], p95:s[Math.min(s.length - 1, Math.floor(s.length * .95))], n:s.length}; };
    const table = () => {
      const base = B.res[0].med, f = v => v.toFixed(v < 10 ? 2 : 1).padStart(7), pc = r => { const v = Math.round((r.med / base - 1) * 100); return (v >= 0 ? '  +' : '  ') + v + '%'; };
      const rows = B.res.map((r, i) => (name(r.k) + (i && r.k === 'today' ? ' again' : '')).padEnd(14) + f(r.med) + f(r.p95) + String(Math.round(r.fps)).padStart(6) + (i ? pc(r) : '  base'));
      box.style.bottom = '0'; box.style.pointerEvents = 'auto';
      box.textContent = 'The ride: bench, ms per frame (GPU-bound)\n' + 'look'.padEnd(14) + '    med slow5%   fps  vs today\n' + rows.join('\n') +
        '\n\ncamera: trail in the trees, headlight on after dark\ncanvas ' + canvas.width + 'x' + canvas.height + ', drawn at ' + W + 'x' + H + ' (x' + scale + ')\n' + browser() + '\n' + renderer() + '\n\nms per frame, each the average of a ~60 ms burst of frames drawn back to back; med = median burst, slow5% = the slowest 5 % of bursts, fps = all frames over all the time. ' + B.res.reduce((a, r) => a + r.f, 0) + ' frames timed. Reload to run again.';
    };
    T.benchTick = () => {
      if(!running) return false;
      if(!B){ B = {i:-1, res:[], phase:'next', s:[], t0:0}; document.body.append(box); const [at, fc] = along('trail_to_lookout', 2, 1); placeAt(at[0], -at[1], fc[0], -fc[1]); introOn = false; armed = false; snapCam(); followMarks(sled.p[0], sled.p[2]); window.__view = VIEW; }
      if(B.phase === 'done' || B.phase === 'wait') return true;
      if(B.phase === 'next'){
        if(++B.i >= ORDER.length){ B.phase = 'done'; window.__view = null; table(); return true; }
        const k = ORDER[B.i]; B.phase = 'wait'; box.textContent = 'Bench ' + (B.i + 1) + '/' + ORDER.length + ': ' + name(k) + '\nKeep the screen on.';
        T.plain = k === 'today'; T.set(k === 'today' ? 'noon' : k).then(() => { T.aurora = false; budget = 400; render(clock, 0); B.phase = 'warm'; B.s = []; B.f = 0; B.tt = 0; B.t0 = performance.now(); });
        return true;
      }
      // frames back to back for about 60 ms, each one finished before the next (so the GPU, not the screen, sets the pace), then the page
      // breathes. One sample per burst, its time over its frames: Firefox rounds its clock to 1 ms, so single frames can't be timed.
      const a = performance.now(); let n = 0, t;
      do { budget = 3; clock += 1 / 60; render(clock, 1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); n++; t = performance.now(); } while(t - a < 60 || n < 3);      // (60 ms: the 1 ms rounding is then 2 %)
      if(B.phase === 'meas'){ B.s.push((t - a) / n); B.f += n; B.tt += t - a; }
      const el = (performance.now() - B.t0) / 1000;
      if(B.phase === 'warm' && el > (B.i ? WARM : 5)){      // (the first look settles longer: the world finishing, the GPU's clocks coming up)
        B.phase = 'meas'; B.t0 = performance.now(); }
      else if(B.phase === 'meas' && el > MEAS){ B.res.push({k:ORDER[B.i], f:B.f, fps:B.f / B.tt * 1000, ...stats(B.s)}); B.phase = 'next'; }
      return true;
    };
  }
  return T;
})();
// Everything solid: lit per vertex like the N64 (Gouraud), fogged toward the horizon. Terrain also gets the snow texture and track marks.
const HILLFS = SKIHILL_ON ? `      // on the ski hill (uHillW: its box): how thick the forest is, where the snow is packed, how far in from the box's edge, and what's a run, all from hillMask
  if(uTex > 0. && uHillW.z > 0.){ vec2 hp = (vW.xz - uHillW.xy) * uHillW.zw; vec4 hm = texture(uHill, hp); hm.b *= float(all(greaterThan(hp, vec2(0.))) && all(lessThan(hp, vec2(1.))));
    if(hm.b > 0.){ float hd = distance(vW, uCam), far = smoothstep(260., 620., hd); vec3 hn = normalize(vN), hl = uAmb + uSunCol * max(dot(hn, uSun), 0.);
      vL = max(vCol + vSunF.rgb * (vSunF.a - uForest * uTex * smoothstep(.15, .6, hm.r)) * hm.b, 0.) * mix(vec3(1.), uHillC, hm.g * hm.b * (1. - .8 * smoothstep(180., 700., hd)));
      float wall = hm.b * (1. - smoothstep(.02, .2, hm.r) * smoothstep(.68, .76, hn.y)) * mix(smoothstep(.9, .8, hn.y), smoothstep(.77, .7, hn.y), hm.a); if(wall > 0.){ vec2 ed = min(hp, 1. - hp) / uHillW.zw; wall *= smoothstep(4., 34., min(ed.x, ed.y) + 60. * (hillN(vW.xz / 30.) - .5)); }      // the headwall: steep, no forest, no run. Bands of rock with snow lying on the ledges, and chutes down through them
      if(wall > 0.){ float al = abs(hn.x) > abs(hn.z) ? vW.z : vW.x, h = vW.y + 7. * hillN(vec2(al / 34., vW.y / 60.)), ch = hillN(vec2(al / 15. + .35 * hillN(vW.xz / 9.), vW.y / 95.)), le = hillN(vec2(al / 23., h / 3.6)), b2 = hillN(vec2(al / 60. + 7., h / 13.)), gr = hillN(vec2(al / 2.1, vW.y / 1.5));
        float k = smoothstep(.88, .6, hn.y) * .62 + .95 * (le - .5) + .6 * (b2 - .5) - 1.1 * smoothstep(.58, .82, ch) + .25 * (gr - .5), rk = smoothstep(.27, .34, k);
        vec3 stone = ${SUMMER ? 'vec3(.42, .41, .39)' : 'vec3(.33, .34, .38)'} * (.5 + .5 * b2 + .35 * le + .4 * gr);
        vL = mix(vL, mix(${SUMMER ? 'vec3(.4, .5, .25)' : 'vec3(.94, .96, 1.)'} * (.93 + .12 * gr), stone, rk) * hl, wall); }
      vL = mix(vL, ${SUMMER ? 'vec3(.6, .74, .36)' : 'vec3(.97, .98, 1.)'} * (uAmb + uSunCol * .6), .85 * far * hm.a * hm.b);      // from afar the runs are the light lines in the dark forest, whichever way they face
      fo = mix(vUv.x, smoothstep(.12, .5, hm.r), hm.b); hz = 1. - .5 * fo * hm.b * far * (1. - min(vFog, 1.)); } }` : '';
const SOLID = program(`
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor; layout(location=2) in vec3 aCol; layout(location=3) in vec2 aUv;
uniform mat4 uVP, uM; uniform vec3 uSun, uSunCol, uAmb, uCam; uniform vec2 uFog; uniform float uFogScale;
uniform vec3 uGlow, uGlow2; uniform float uForest, uTex, uMarked;
out vec3 vCol; out float vFog; out vec3 vW; out vec2 vUv; out vec3 vN;${SKIHILL_ON ? ' out vec4 vSunF;' : ''}
void main(){ vUv = aUv; vec4 w = uM * vec4(aPos, 1.); vec3 n = normalize(mat3(uM) * aNor); vN = n;
#ifdef TOD_PLAIN
  vec3 a = aCol; float em = 0., em2 = 0., sh = 0.; vCol = a * (uAmb + uSunCol * max(dot(n, uSun), 0.));
#else
  vec3 a = aCol; float em = 0., em2 = 0., sh = 0.; if(uMarked > 0.){ float mk = floor(a.r * .5); a -= 2. * mk; em = float(mk == 1.); em2 = float(mk == 3.); sh = float(mk == 2.); }      // TOD: marked colours (the LOOK block), not on the ground
  vCol = a * (uAmb + uSunCol * max(dot(n, uSun), 0.) * (1. - uForest * uTex * smoothstep(.15, .6, aUv.x))) + a * (em * uGlow + em2 * uGlow2);      // TOD: under the trees no low sun
#endif
  vFog = clamp((distance(w.xyz, uCam) - uFog.x) / (uFog.y - uFog.x), 0., 1.) * uFogScale + 2. * sh; vW = w.xyz; gl_Position = uVP * w;${SKIHILL_ON ? ' vSunF = vec4(a * uSunCol * max(dot(n, uSun), 0.), uForest * uTex * smoothstep(.15, .6, aUv.x));' : ''} }`, `
uniform vec3 uLampK; ` + TOD.LAMPS + `
${SKIHILL_ON ? 'in vec4 vSunF; uniform float uForest; uniform sampler2D uHill; uniform vec4 uHillW; uniform vec3 uHillC, uAmb, uSunCol, uSun; float hillH(vec2 p){ p = fract(p * vec2(.1031, .1147)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x * 17.); } float hillN(vec2 p){ vec2 i = floor(p), f = p - i; f *= f * (3. - 2. * f); return mix(mix(hillH(i), hillH(i + vec2(1., 0.)), f.x), mix(hillH(i + vec2(0., 1.)), hillH(i + 1.), f.x), f.y); }' : ''}
in vec3 vCol; in float vFog; in vec3 vW; in vec2 vUv; in vec3 vN; uniform vec3 uFogCol, uCam; uniform vec3 uMarkW; uniform float uTex, uAlpha, uMap, uTreeFar, uNear; uniform sampler2D uSnow, uMarks, uPaint, uRockT; out vec4 o;
void main(){ vec3 vL = vCol; float fo = vUv.x, hz = 1.;${SKIHILL_ON ? HILLFS : ''} vec3 c = vL; c += vL * uLampK * lamps(vW, normalize(vN), 1.) * (1. + 13. * step(1.5, vFog));      // TOD: the headlight, the flashlight, lit windows
  if(uNear > 0. && fract(52.983 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) < 1. - smoothstep(2., 6.5, distance(vW, uCam))) discard;      // close to the camera it dissolves, as the tree cards do
  if(uMap > 0.) c *= texture(uPaint, vUv).rgb;
  if(uTex > 0.){ float sn = mix(1., texture(uSnow, vW.xz / 3.).r, uTex), dust = 0.;
    if(vUv.y > 0.){ vec3 a = pow(abs(normalize(vN)), vec3(4.)); a /= a.x + a.y + a.z;      // the gully's rock: its texture laid on from the side it faces, so it doesn't smear down a slope
      vec2 sc = vec2(7., 4.4); vec4 tx = texture(uRockT, vW.zy / sc) * a.x + texture(uRockT, vW.xy / sc) * a.z + texture(uRockT, vW.xz / 5. + .37) * a.y;
      float rw = smoothstep(.35, .75, vUv.y); sn = mix(sn, .5 + tx.r, rw); dust = tx.g * rw; }      // none of it at all on the snow
    c *= sn; if(dust > 0.) c = mix(c, vec3(.84, .87, .92) * clamp(dot(vCol, vec3(.333)) / .3, .5, 1.2), dust);
    vec2 mu = (vW.xz - uMarkW.xy) / uMarkW.z; float m = all(greaterThan(mu, vec2(0))) && all(lessThan(mu, vec2(1))) ? texture(uMarks, mu).r : 0.; c *= 1. - .26 * m; c.b += .03 * m;
    float f = fo * smoothstep(uTreeFar - 110., uTreeFar + 10., distance(vW, uCam)); c = mix(c, c * vec3(.22, .29, .26), f * .85); }      // the forest, far off, where there are no tree cards
  o = vec4(mix(c, uFogCol, (vFog - 2. * step(1.5, vFog)) * hz), uAlpha); }`);
// The sky: horizon haze up to a winter blue.
const SKY = program(`
const vec2 P[3] = vec2[3](vec2(-1,-1), vec2(3,-1), vec2(-1,3)); out vec2 vP; void main(){ vP = P[gl_VertexID]; gl_Position = vec4(vP, .9999, 1.); }`, `
` + TOD.SKYFS);      // TOD: the horizon haze up to the look's sky, a low sun's glow, stars, the moon, the aurora
// Points: falling snow (moved in the shader, wrapped around the camera) and the spray off the track.
const POINTS = program(`
layout(location=0) in vec3 aPos; layout(location=1) in float aSize; uniform mat4 uVP; uniform vec3 uCam; uniform float uTime, uFall, uH; uniform vec2 uFog; out float vFog; out vec3 vL; ` + TOD.LAMPS + `
void main(){ vec3 w = aPos;
  if(uFall > 0.){ vec3 box = vec3(44., 26., 44.); vec3 s = aPos * box + vec3(sin(uTime * .7 + aPos.x * 30.) * .6 + uTime * 1.2, -uTime * uFall * (.7 + (aSize - 1.) * .31), uTime * .5); w = uCam + mod(s - uCam, box) - box * .5; }      // speed by size, not by height: tied to the height they all lined up every 24 s and fell as one sheet
  float d = distance(w, uCam); vFog = clamp((d - uFog.x) / (uFog.y - uFog.x), 0., 1.); vL = lamps(w, vec3(0, 1, 0), 0.) * .8;      // TOD: flakes in the beam
  gl_Position = uVP * vec4(w, 1.); gl_PointSize = clamp(aSize * uH / max(d, .1), 1., 4.); }`, `
in float vFog; in vec3 vL; uniform vec3 uCol, uFogCol; out vec4 o; void main(){ o = vec4(mix(uCol + vL, uFogCol, vFog), 1.); }`);
// Tree cards: pictures of the cabin's own trees (tools/render_cards.py), each a flat card that turns to face you, cut out sharply like the N64 did.
const CARD = program(`
layout(location=0) in vec3 aFoot; layout(location=1) in vec2 aCorner; layout(location=2) in vec3 aUvT;
uniform mat4 uVP; uniform vec3 uCam, uRight; uniform vec2 uFog; out vec2 vUv; out float vFog, vTint, vDist, vNear; out vec3 vW;
void main(){ vec3 w = aFoot + uRight * aCorner.x + vec3(0., aCorner.y, 0.); vW = w; vUv = aUvT.xy; vTint = aUvT.z; vDist = distance(aFoot.xz, uCam.xz);
  vNear = distance(w, uCam); vFog = clamp((vNear - uFog.x) / (uFog.y - uFog.x), 0., 1.); gl_Position = uVP * vec4(w, 1.); }`, `
in vec2 vUv; in float vFog, vTint, vDist, vNear; in vec3 vW; uniform vec3 uLit, uRim; ` + TOD.LAMPS + `
uniform sampler2D uTrees; uniform vec3 uFogCol; uniform float uBias, uKeep, uFar; out vec4 o;
void main(){ float sd = fract(52.983 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584))));
  if(sd < smoothstep(uFar - 120., uFar, vDist)) discard;      // far trees dissolve into the forest-dark ground
  if(sd < 1. - smoothstep(2., 6.5, vNear)) discard;      // and a tree right up against the camera dissolves the same way, so you can see past it
  vec2 t = vUv * vec2(textureSize(uTrees, 0)); float lod = log2(max(length(dFdx(t)), length(dFdy(t)))) + uBias;
  vec4 c = texture(uTrees, vUv, uBias); c.a *= 1. + max(lod, 0.) * uKeep;      // smaller mipmaps average the edges away; this puts the thickness back
  if(c.a < .38) discard; o = vec4(mix(c.rgb * vTint * (uLit + uRim * pow(1. - vUv.y, 2.5) + lamps(vW, vec3(0, 1, 0), 0.) * .8), uFogCol, vFog), 1.); }`);      // TOD: uLit, the low sun on the tops, lamps
// The pond's tree walls (buildPondWalls): pictures of groups of the cabin's spruce, each a fixed flat wall a few columns wide, cut out and
// dissolved like the cards above; the distances per pixel, as a wall is far wider than a card
const WALL = program(`
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aUvT; uniform mat4 uVP; out vec2 vUv; out float vTint; out vec3 vW;
void main(){ vUv = aUvT.xy; vTint = aUvT.z; vW = aPos; gl_Position = uVP * vec4(aPos, 1.); }`, `
in vec2 vUv; in float vTint; in vec3 vW; uniform vec3 uLit; ` + TOD.LAMPS + `
uniform sampler2D uTrees; uniform vec3 uCam, uFogCol; uniform vec2 uFog; uniform float uBias, uKeep, uFar; out vec4 o;
void main(){ float sd = fract(52.983 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))), vNear = distance(vW, uCam);
  if(sd < smoothstep(uFar - 120., uFar, distance(vW.xz, uCam.xz))) discard;
  if(sd < 1. - smoothstep(2., 6.5, vNear)) discard;
  vec2 t = vUv * vec2(textureSize(uTrees, 0)); float lod = log2(max(length(dFdx(t)), length(dFdy(t)))) + uBias;
  vec4 c = texture(uTrees, vUv, uBias); c.a *= 1. + max(lod, 0.) * uKeep;
  if(c.a < .38) discard; o = vec4(mix(c.rgb * vTint * (uLit + lamps(vW, vec3(0, 1, 0), 0.) * .8), uFogCol, clamp((vNear - uFog.x) / (uFog.y - uFog.x), 0., 1.)), 1.); }`);      // TOD: uLit, lamps
// The remote creek's running water in summer (creekSummer): see-through, with streaks of foam that run along with it, down the falls,
// and up in their spray. aUv: across and along it (metres); aSfa: how fast it runs (m/s), how much foam, how see-through, and down the falls
// how far the sheet has broken up (gaps opening in it, running down with it). Summer only
const FLOW = SUMMER ? program(`
layout(location=0) in vec3 aPos; layout(location=1) in vec2 aUv; layout(location=2) in vec4 aSfa;
uniform mat4 uVP; uniform vec3 uCam; uniform vec2 uFog; out vec2 vUv; out vec4 vSfa; out float vFog;
void main(){ vUv = aUv; vSfa = aSfa; vFog = clamp((distance(aPos, uCam) - uFog.x) / (uFog.y - uFog.x), 0., 1.); gl_Position = uVP * vec4(aPos, 1.); }`, `
in vec2 vUv; in vec4 vSfa; in float vFog; uniform float uTime; uniform vec3 uLight, uFogCol; out vec4 o;
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + vec2(1., 1.)), f.x), f.y); }
void main(){ float br = vSfa.w; vec2 p = vec2(vUv.x * 2., (vUv.y - uTime * vSfa.x) * (br > .001 ? .14 : .3)); float fm = vSfa.y, k = 1.;      // falling: longer streaks
  if(br > .001){ vec2 q = vec2(vUv.x * 1.1 + 3.7, (vUv.y - uTime * vSfa.x * .9) * .34); k = smoothstep(br * .72 - .08, br * .72 + .07, n2(q) * .62 + n2(q * vec2(2.6, 2.1) + vec2(4.1, 2.3)) * .38); }
  float a = n2(p) * .5 + n2(p * vec2(2.3, 2.9) + vec2(5.2, 1.3)) * .32 + n2(p * vec2(5.1, 6.3) + vec2(1.7, 8.1)) * .18, f = clamp(smoothstep(.66 - .4 * fm, .9 - .25 * fm, a) * (.35 + .65 * fm) + fm * .25, 0., 1.);
  vec3 c = mix(vec3(.14, .22, .23), vec3(.8, .86, .85), f) * uLight;
  o = vec4(mix(c, uFogCol, vFog), clamp(vSfa.z * (.7 + .45 * f), 0., 1.) * k); }`) : null;
// Last of all: the cabin site's dithering. Each low-res pixel is nudged by an 8x8 ordered pattern into 32 steps per channel,
// looked up in a table of two palette colours and a mix amount, and the pattern picks one of the two. Then it is scaled up whole.
const POST = program(`
const vec2 P[3] = vec2[3](vec2(-1,-1), vec2(3,-1), vec2(-1,3)); void main(){ gl_Position = vec4(P[gl_VertexID], 0., 1.); }`, `
uniform sampler2D uScene, uHud, uOne, uTwo; uniform ivec2 uLow, uOff; uniform int uScale, uDither, uHudK; out vec4 o;
int bayer(int x, int y){ int v = 0; for(int b = 0; b < 3; b++){ v = v * 4 + (((x ^ y) & 1) * 2 + (y & 1)); x >>= 1; y >>= 1; } return v; }
void main(){
  ivec2 f = ivec2(gl_FragCoord.xy) - uOff; if(f.x < 0 || f.y < 0){ o = vec4(0, 0, 0, 1); return; }
  ivec2 p = f / uScale; if(p.x >= uLow.x || p.y >= uLow.y){ o = vec4(0, 0, 0, 1); return; }
  vec3 c = texelFetch(uScene, p, 0).rgb; vec4 h = texelFetch(uHud, ivec2(p.x, uLow.y - 1 - p.y) / uHudK, 0); c = mix(c, h.rgb, h.a);
  if(uDither == 0){ o = vec4(c, 1.); return; }
  int X = p.x, Y = uLow.y - 1 - p.y; float q = float(bayer((X + 5) & 7, (Y + 3) & 7));
  ivec3 s = clamp(ivec3(floor((floor(c * 255. + .5) * 31. + q * 4.) / 255.)), 0, 31); int i = s.r << 10 | s.g << 5 | s.b;
  vec4 a = texelFetch(uOne, ivec2(i & 1023, i >> 10), 0); vec3 b = texelFetch(uTwo, ivec2(i & 1023, i >> 10), 0).rgb;
  o = vec4(float(bayer(X & 7, Y & 7)) < floor(a.a * 255. + .5) ? b : a.rgb, 1.); }`);

// The table for that last step, built from the palette exactly as the cabin site builds it (index.html: table()).
function ditherTables(b64 = SUMMER ? PALETTE_SUMMER : PALETTE){      // TOD: any look's palette
  const pal = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), n = pal.length / 3;
  const near = (r, g, b) => { let best = 1e9, k = 0; for(let i = 0, j = 0; i < n; i++, j += 3){ const x = r - pal[j], y = g - pal[j + 1], z = b - pal[j + 2], d = 3 * x * x + 4 * y * y + 2 * z * z; if(d < best){ best = d; k = i; } } return k; };
  const one = new Uint8Array(32768 * 4), two = new Uint8Array(32768 * 4);
  for(let i = 0; i < 32768; i++){
    const r = (i >> 10) * 255 / 31, g = (i >> 5 & 31) * 255 / 31, b = (i & 31) * 255 / 31, a = near(r, g, b), A = a * 3;
    const c = near(2 * r - pal[A], 2 * g - pal[A + 1], 2 * b - pal[A + 2]), C = c * 3, x = pal[C] - pal[A], y = pal[C + 1] - pal[A + 1], z = pal[C + 2] - pal[A + 2], l = x * x + y * y + z * z;
    one.set([pal[A], pal[A + 1], pal[A + 2], l ? clamp(Math.round(64 * ((r - pal[A]) * x + (g - pal[A + 1]) * y + (b - pal[A + 2]) * z) / l), 0, 64) : 0], i * 4);
    two.set([pal[C], pal[C + 1], pal[C + 2], 255], i * 4);
  }
  return [one, two].map(d => texture(1024, 32, d, gl.NEAREST));
}
function texture(w, h, data, filter, fmt = gl.RGBA, ifmt = gl.RGBA8, wrap = gl.CLAMP_TO_EDGE){
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, w, h, 0, fmt, gl.UNSIGNED_BYTE, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap); return t;
}
let ONE = null, TWO = null;      // TOD: the dither tables, built for the look (TOD.set) before the first picture

// ---- Meshes: flat-shaded triangles with a colour per face (or per vertex for the ground) ----------------------------
class Mesh {
  constructor(){ this.d = []; }
  tri(a, b, c, col, out){      // out: a point the face must face away from (inside of a solid), or an 'up' direction
    if(SUMMER && col === SNOWW) return;      // summer: the snow on roofs, rails, benches and drifts is simply left out
    let n = norm(cross(sub(b, a), sub(c, a)));
    if(out && dot(n, out.dir ?? sub(a, out)) < 0){ [b, c] = [c, b]; n = mul(n, -1); }
    for(const p of [a, b, c]) this.d.push(...p, ...n, ...(col.length === 3 ? col : col(p)));
  }
  quad(a, b, c, d, col, out){ this.tri(a, b, c, col, out); this.tri(a, c, d, col, out); }
  hexa(v, col, cols){      // 8 corners, ordered like a box: bottom face 0-3 then top face 4-7, each anticlockwise seen from above
    const c = mul(v.reduce(add, [0, 0, 0]), 1 / 8), F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
    F.forEach((f, i) => this.quad(v[f[0]], v[f[1]], v[f[2]], v[f[3]], cols?.[i] ?? col, c));
  }
  box(x0, y0, z0, x1, y1, z1, col, cols, m){ let v = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]; if(m) v = v.map(m); this.hexa(v, col, cols); }
  beam(a, b, w, h, col){      // a box from a to b, w wide and h tall
    const d = norm(sub(b, a)), s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)), u = cross(d, s), W = mul(s, w / 2), H = mul(u, h / 2);
    this.hexa([sub(sub(a, W), H), sub(add(a, W), H), sub(add(b, W), H), sub(sub(b, W), H), add(sub(a, W), H), add(add(a, W), H), add(add(b, W), H), add(sub(b, W), H)].map((p, i) => p), col);
  }
  cone(cx, cy, cz, r0, r1, h, n, col, top, rot = 0){      // a ring from radius r0 at cy up to r1 at cy+h, capped
    const c = [cx, cy + h / 2, cz];
    for(let k = 0; k < n; k++){
      const a = rot + 2 * Math.PI * k / n, b = rot + 2 * Math.PI * (k + 1) / n, P = (r, y, t) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
      this.quad(P(r0, cy, a), P(r0, cy, b), P(r1, cy + h, b), P(r1, cy + h, a), col, c);
      if(r1 > .001) this.tri([cx, cy + h, cz], P(r1, cy + h, a), P(r1, cy + h, b), top ?? col, {dir:[0, 1, 0]});
      this.tri([cx, cy, cz], P(r0, cy, b), P(r0, cy, a), col, {dir:[0, -1, 0]});
    }
  }
  upload(){
    const a = new Float32Array(this.d), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    for(let i = 0; i < 3; i++){ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
    gl.bindVertexArray(null); return {vao, n:a.length / 9, buf:b};
  }
}

// ---- The valley -----------------------------------------------------------------------------------------------------
// The real valley around the cabin, 6.2 km square (world/: valley.png, forest.png and valley.json from tools/build_world.py,
// world.json from the cabin). Game axes: X = east, Y = up, Z = south, so a place at (east x, north y, up z) on the cabin's map
// is (x, z, -y) here. The cabin is at the origin.
const POWDER = 0, TRAIL = 1, ICE = 2, WATER = 3;      // WATER: an open creek bed, which you sink into
let WJ, VJ, CELL = 7.5, NC = 2, NR = 2, X0 = 0, Z0 = 0, HT, SURF, FOREST;
const M2G = (x, y, z = 0) => [x, z, -y];
async function pixels(url){
  const bmp = await createImageBitmap(await (await fetch(url)).blob(), {colorSpaceConversion:'none', premultiplyAlpha:'none'});
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height; const g = c.getContext('2d', {willReadFrequently:true}); g.drawImage(bmp, 0, 0);
  return g.getImageData(0, 0, c.width, c.height).data;
}
async function loadWorld(){
  const [vj, wj, V, Fo] = await Promise.all([fetch('world/valley.json?v=04933ec3').then(r => r.json()), fetch('world/world.json?v=04933ec3').then(r => r.json()), pixels('world/valley.png?v=04933ec3'), pixels('world/forest.png?v=04933ec3')]);
  VJ = vj; WJ = wj; CELL = vj.cell; NC = vj.columns; NR = vj.rows; X0 = vj.x0; Z0 = -vj.y1;
  const n = NC * NR, Q = new Int32Array(n); HT = new Float32Array(n); SURF = new Uint8Array(n); FOREST = new Uint8Array(n);
  for(let j = 0, k = 0; j < NR; j++) for(let i = 0; i < NC; i++, k++){      // each height is stored as its change from what its neighbours predict
    const zz = V[k * 4] * 256 + V[k * 4 + 1], r = zz & 1 ? -(zz + 1) / 2 : zz / 2;
    Q[k] = r + (k === 0 ? 0 : j === 0 ? Q[k - 1] : i === 0 ? Q[k - NC] : Q[k - 1] + Q[k - NC] - Q[k - NC - 1]);
    HT[k] = Q[k] / 10 - 100; SURF[k] = V[k * 4 + 2]; FOREST[k] = Fo[k * 4];
  }
  if(Q[0] !== vj.check.z_at_0_0 || Q[(NR >> 1) * NC + (NC >> 1)] !== vj.check.z_mid) console.warn('valley.png did not decode exactly');
}
function cellAt(x, z){ const gx = clamp((x - X0) / CELL, 0, NC - 1.0001), gz = clamp((z - Z0) / CELL, 0, NR - 1.0001), i = Math.floor(gx), j = Math.floor(gz); return [gx - i, gz - j, j * NC + i]; }
function heightAt(x, z){ if(DALEQ !== null && x > DALEQ[0] && x < DALEQ[1] && z > DALEQ[2] && z < DALEQ[3]){ const h = daleHeight(x, z); if(h !== null) return h; } if(TRUCKQ !== null && x > TRUCKQ[0] && x < TRUCKQ[1] && z > TRUCKQ[2] && z < TRUCKQ[3]){ const h = truckHeight(x, z); if(h !== null) return h; } if(BUSQ !== null && x > BUSQ[0] && x < BUSQ[1] && z > BUSQ[2] && z < BUSQ[3]){ const h = busHeight(x, z); if(h !== null) return h; } const b = BRCELL && bridgeAt(x, z); if(b) return b.h; if(HILL && hillIn(x, z)) return hillHeight(x, z); const g = groundAt(x, z); return FZ ? Math.max(g, iceAt(x, z)) : g; }
function groundAt(x, z){ return CREEK && inCreek(x, z) ? creekHeight(x, z) : POND && inPond(x, z) ? pondHeight(x, z) : STUNT && inStunt(x, z) ? stuntHeight(x, z) : FZ && FZ.am ? Math.max(baseHeight(x, z), apronAt(x, z)) : baseHeight(x, z); }      // under the winter creeks' ice, and the snow banked beside it
function normalAt(x, z){ if(DALEQ !== null && x > DALEQ[0] && x < DALEQ[1] && z > DALEQ[2] && z < DALEQ[3]){ const h = daleNormal(x, z); if(h !== null) return h; } if(TRUCKQ !== null && x > TRUCKQ[0] && x < TRUCKQ[1] && z > TRUCKQ[2] && z < TRUCKQ[3]){ const h = truckNormal(x, z); if(h !== null) return h; } if(BUSQ !== null && x > BUSQ[0] && x < BUSQ[1] && z > BUSQ[2] && z < BUSQ[3]){ const h = busNormal(x, z); if(h !== null) return h; } const b = BRCELL && bridgeAt(x, z); if(b) return b.B.n; if(HILL && hillIn(x, z)) return hillNormal(x, z); if(FZ && iceAt(x, z) > groundAt(x, z)) return iceNormal(x, z); if(CREEK && inCreek(x, z)) return creekNormal(x, z); if(POND && inPond(x, z)) return pondNormal(x, z); return STUNT && inStunt(x, z) ? stuntNormal(x, z) : FZ && FZ.am && apronAt(x, z) > baseHeight(x, z) ? iceNormal(x, z) : baseNormal(x, z); }
// ---- Bridges (valley.json "bridges": deck ends a and b on the bank tops, cabin map x, y, h): the deck is solid and straight from end to
// end, so the sled rides over the creek's little valley rather than down into it. BRCELL marks the 7.5 m cells a deck touches.
let BRIDGES = [], BRCELL = null, BRIDGEM = null;
const BR_S = .3, BR_R = 5; let brOff = false, brLow = null, brUp = 2.6;      // where a bank has slumped below a deck end, a packed ramp (BR_S rise a metre, at most BR_R long) leads up instead of a step; brOff: the ground under it
function loadBridges(){
  BRIDGES = (VJ.bridges || []).map(b => { const ax = b.a[0], az = -b.a[1], bx = b.b[0], bz = -b.b[1], L = Math.hypot(bx - ax, bz - az) || 1, dx = (bx - ax) / L, dz = (bz - az) / L, g = (b.b[2] - b.a[2]) / L;
    return {ax, az, ah:b.a[2], bh:b.b[2], L, dx, dz, w:b.width, route:b.route, n:norm([-g * dx, 1, -g * dz]), ra:{n:norm([-BR_S * dx, 1, -BR_S * dz])}, rb:{n:norm([BR_S * dx, 1, BR_S * dz])}}; });
  if(!BRIDGES.length) return; BRCELL = new Uint8Array(NC * NR);
  for(const B of BRIDGES) for(let t = -BR_R - 1; t <= B.L + BR_R + 1; t += 1) for(let o = -B.w / 2 - 1; o <= B.w / 2 + 1; o += 1){ const x = B.ax + B.dx * t - B.dz * o, z = B.az + B.dz * t + B.dx * o; BRCELL[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)] = 1; }
}
function bridgeAt(x, z){ const r = bridgeAt0(x, z); return r && brLow !== null && brLow < r.h - (brFoot && r.B.route === 'spur' ? BR_STEP : brUp) ? null : r; }      // brLow: under a high deck, the creek's the ground (brUp: how far under its top still counts as on it)
// The sled is only on a deck from within a step of its top (BR_STEP, a ramp's or the deck's; its middle rides SLED_FOOT over its skis), so a bank beside a
// deck can't snap it up there and fling it. Lower than that, where it's too tall to pass under, the deck's side is a wall (a ramp's is
// solid snow all the way down)
const BR_STEP = .6, BR_SLAB = .67, SLED_FOOT = .45, SLED_TALL = 1.6, BR_UP_SLED = BR_STEP - SLED_FOOT;
let brFoot = false; const FOOT_TALL = 1.8;      // brFoot: him on foot (his step in physStep, and the camera and the snowshoe clearance that follow him). The spur's deck is the only high one he can get under: from within BR_STEP of its top it's his ground, lower down its side is a wall (the low decks he still hops onto)
function brFootWall(k, rad){ if(brLow === null) return false; const v = [k.v[0], (k.p[1] - brLow) * 240, k.v[2]]; if(!brKeepOut(k.p, v, 1 / 240, rad, k.p[1], BR_STEP, FOOT_TALL, 1, 'spur')) return false; k.v[0] = v[0]; k.v[2] = v[2]; return true; }      // (v[1]: his rise this step, so a bank climbing up under the deck counts as walking into its side)
function brKeepOut(p, v, dt, rad, foot, up, tall, k, route){      // p, v: as moved this step; true if a deck's side stopped it
  if(!BRCELL) return false;
  const blocked = (x, z, foot) => { for(const B of BRIDGES){ if(route && B.route !== route) continue; const rx = x - B.ax, rz = z - B.az, t = rx * B.dx + rz * B.dz, o = -rx * B.dz + rz * B.dx, hw = B.w / 2; if(t < -BR_R || t > B.L + BR_R || Math.abs(o) >= hw + rad) continue;
      const oe = clamp(o, .01 - hw, hw - .01), r = bridgeAt0(B.ax + B.dx * t - B.dz * oe, B.az + B.dz * t + B.dx * oe); if(r && foot < r.h - up && (t < 0 || t > B.L || foot + tall > r.h - BR_SLAB)) return B; } return null; };
  const B = blocked(p[0], p[2], foot); if(!B) return false; const px = p[0] - v[0] * dt, pz = p[2] - v[2] * dt; if(blocked(px, pz, foot - v[1] * dt)) return false;      // (already in there: leave it be)
  const rx = px - B.ax, rz = pz - B.az, t0 = rx * B.dx + rz * B.dz, o0 = -rx * B.dz + rz * B.dx, hv = Math.hypot(v[0], v[2]) || 1;
  const n = Math.abs(o0) >= B.w / 2 + rad ? [-B.dz, B.dx] : t0 < 0 || t0 > B.L ? [B.dx, B.dz] : [v[0] / hv, v[2] / hv];      // at its side, at an end, or from under it as the room runs out
  p[0] = px; p[2] = pz; const vn = v[0] * n[0] + v[2] * n[1]; v[0] -= n[0] * vn * k; v[2] -= n[1] * vn * k; return true; }
function bridgeAt0(x, z){
  if(brOff || !BRCELL[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)]) return null;
  for(const B of BRIDGES){ const rx = x - B.ax, rz = z - B.az, t = rx * B.dx + rz * B.dz, o = -rx * B.dz + rz * B.dx; if(t >= 0 && t <= B.L && Math.abs(o) <= B.w / 2) return {B, h:mix(B.ah, B.bh, t / B.L) + .02};
    if(t >= -BR_R && t <= B.L + BR_R && Math.abs(o) <= B.w / 2){ const h = brRamp(B, x, z, t); if(h !== null) return {B:{n:norm(t < 0 ? [-brSl * B.dx, 1, -brSl * B.dz] : [brSl * B.dx, 1, brSl * B.dz]), route:B.route}, h}; } }
  return null;
}
let brSl = BR_S;
function brRamp(B, x, z, t){      // off a deck end: the ramp's height there, or null where the ground is already as high. It runs straight down to
  // the ground BR_R out (at BR_S at most, where that's lower still), so a dip in the bank just off the deck is filled rather than jumped
  const a = t < B.L / 2, h0 = a ? B.ah : B.bh, u = a ? -t : t - B.L, o = -(x - B.ax) * B.dz + (z - B.az) * B.dx, te = a ? -BR_R : B.L + BR_R;
  brOff = true; const g = heightAt(x, z), gE = heightAt(B.ax + B.dx * te - B.dz * o, B.az + B.dz * te + B.dx * o); brOff = false;
  brSl = clamp((h0 - gE) / BR_R, 0, BR_S); const h = h0 - u * brSl + .02; return h > g ? h : null;
}
// ---- The long bridges' middle bents stood on the creeks' ice, in the skating line. In winter each one stands aside along its deck, its
// nearer post at least BENT_OUT m of bank off the strip's edge, to whichever side it clears soonest, never so far up the bank that it's
// a stump; in summer, in the water, where it always was. The spur's nearest the cabin stands where the HD bridge scene has it, all year
// (SPUR_BENT: its three posts, map x, y, on the cabin's side). Every post is solid (BRPOSTS, brPostHit): the sled and on foot you bump
// them, on skates you glance off them as off the ice's edge
const BENT_OUT = .5, SPUR_BENT = {posts:[[-128.94, -201.93], [-131.22, -201.03], [-133.5, -200.14]], r:.165}, BRPOSTS = [];
function bentAt(B){
  const mid = B.L / 2, hw = B.w / 2; if(SUMMER || !FZ || typeof creekLineAt !== 'function') return mid;
  const posts = t => [-hw * .6, hw * .6].map(o => [B.ax + B.dx * t - B.dz * o, B.az + B.dz * t + B.dx * o]);
  const clear = t => posts(t).every(([x, z]) => { const l = creekLineAt(x, -z, 8); return !l || l.d - l.hw - .175 >= BENT_OUT; }), tall = t => posts(t).every(([x, z]) => groundAt(x, z) < mix(B.ah, B.bh, t / B.L) - 1.3);
  if(clear(mid)) return mid; let best = null;
  for(const s of [1, -1]) for(let d = .25; d < mid - 1.5; d += .25){ const t = mid + s * d; if(!tall(t)) break; if(clear(t)){ if(!best || d < best.d) best = {t, d}; break; } }
  if(!best) console.warn('a bridge bent left on the ice', B.route, Math.round(B.ax), Math.round(-B.az)); return best ? best.t : mid;
}
function spurBent(B){      // SPUR_BENT's posts (game x, 0, z) and where along the deck they stand, if B is the deck they're under
  if(B.route !== 'spur') return null; const P = SPUR_BENT.posts.map(([x, y]) => [x, 0, -y]), ts = P.map(([x, , z]) => (x - B.ax) * B.dx + (z - B.az) * B.dz), t = ts.reduce((a, b) => a + b) / ts.length;
  return t > 0 && t < B.L && P.every(([x, , z]) => Math.abs(-(x - B.ax) * B.dz + (z - B.az) * B.dx) < B.w) ? {t, posts:P} : null;
}
function brPostHit(k, r, glance){      // a body (k.p, k.v; radius r) pushed out of the posts, below their caps; glance: skates, turned along it and a little slowed, as off the ice's edge
  for(const q of BRPOSTS){ const p = k.p, v = k.v, dx = p[0] - q.x, dz = p[2] - q.z, R = r + q.r; if(dx > R || dx < -R || dz > R || dz < -R || p[1] > q.top) continue; const d = Math.hypot(dx, dz); if(d >= R) continue;
    const nx = d > 1e-3 ? dx / d : 1, nz = d > 1e-3 ? dz / d : 0, vn = v[0] * nx + v[2] * nz; p[0] = q.x + nx * R; p[2] = q.z + nz * R; if(vn >= 0) continue;
    v[0] -= nx * vn * (glance ? 1 : 1.4); v[2] -= nz * vn * (glance ? 1 : 1.4); if(!glance) continue; v[0] *= .97; v[2] *= .97;
    const sg = v[0] * -nz + v[2] * nx >= 0 ? 1 : -1; let da = Math.atan2(-nz * sg, nx * sg) - k.yaw; while(da > Math.PI) da -= 2 * Math.PI; while(da < -Math.PI) da += 2 * Math.PI; k.yaw += da * .5; }
}
function buildBridges(){      // a cheap forest-road bridge: log stringers, a plank deck dusted with snow, curb logs, log cribs at the ends
  if(!BRIDGES.length) return; const m = new Mesh(), PLANK = [.5, .42, .33], PLANK2 = [.44, .36, .28], DUST = SUMMER ? [.47, .39, .3] : [.82, .84, .88];
  for(const B of BRIDGES){
    const P = (t, o, dy = 0) => [B.ax + B.dx * t - B.dz * o, mix(B.ah, B.bh, t / B.L) + dy, B.az + B.dz * t + B.dx * o], hw = B.w / 2;
    for(let t = .15, i = 0; t < B.L - .1; t += .32, i++) m.beam(P(t, -hw, -.06), P(t, hw, -.06), .3, .12, i % 7 === 3 ? PLANK2 : (i % 3 ? PLANK : DUST));      // deck planks, across
    for(const o of [-hw * .7, -hw * .25, hw * .25, hw * .7]) m.beam(P(-.6, o, -.42), P(B.L + .6, o, -.42), .45, .45, LOG2);      // stringers
    for(const o of [-hw + .15, hw - .15]) m.beam(P(-.3, o, .14), P(B.L + .3, o, .14), .3, .28, LOG);      // curb logs
    for(const t of [-.3, B.L + .3]) for(let k = 0; k < 4; k++){ const dy = -.75 - k * .42, w = hw + .4; if(k % 2) m.beam(P(t - .7, -w, dy), P(t - .7, w, dy), .4, .4, LOG2), m.beam(P(t + .7, -w, dy), P(t + .7, w, dy), .4, .4, LOG2);
      else m.beam(P(t - .9, -w + .3, dy), P(t + .9, -w + .3, dy), .4, .4, LOG), m.beam(P(t - .9, w - .3, dy), P(t + .9, w - .3, dy), .4, .4, LOG); }      // cribs
    if(B.L > 13){ const sp = spurBent(B), t = B.bent = sp ? sp.t : bentAt(B), g = baseHeight(...[P(t, 0)[0], P(t, 0)[2]]), top = mix(B.ah, B.bh, t / B.L) - .65, posts = sp ? sp.posts : [-hw * .6, hw * .6].map(o => P(t, o));      // a middle bent on long ones (off the ice in winter: bentAt; the spur's: SPUR_BENT)
      for(const [x, , z] of posts){ const r = sp ? SPUR_BENT.r : .175; m.beam([x, Math.min(g, groundAt(x, z)) - .3, z], [x, top, z], r * 2, r * 2, LOG2); BRPOSTS.push({x, z, r, top}); }
      if(sp){ const a = posts[0], b = posts.at(-1), d = norm(sub(b, a)), y = top - .1; m.beam([a[0] - d[0] * .6, y, a[2] - d[2] * .6], [b[0] + d[0] * .6, y, b[2] + d[2] * .6], .4, .4, LOG); } else m.beam(P(t, -hw - .3, -.75), P(t, hw + .3, -.75), .4, .4, LOG); }
  }
  const RAMP = SUMMER ? [.45, .38, .29] : [.86, .88, .92];      // the ramps, packed snow (summer: dirt), with their sides down to the ground
  for(const B of BRIDGES) for(const e of [0, 1]) for(let u = 0; u < BR_R; u += .5){ const hw = B.w / 2, T = v => e ? B.L + v : -v, Q = (v, o, top) => { const t = T(v), x = B.ax + B.dx * t - B.dz * o, z = B.az + B.dz * t + B.dx * o, r = brRamp(B, x, z, t); brOff = true; const g = heightAt(x, z); brOff = false; return [x, top ? (r ?? g) + .03 : g - .05, z]; }, RP = SKIHILL_ON && B.route?.startsWith('ski_lane') && !SUMMER ? [.76, .775, .815] : RAMP;
    if(brRamp(B, B.ax + B.dx * T(u), B.az + B.dz * T(u), T(u)) === null) break;
    m.quad(Q(u, -hw, 1), Q(u, hw, 1), Q(u + .5, hw, 1), Q(u + .5, -hw, 1), RP, {dir:[0, 1, 0]}); for(const o of [-hw, hw]) m.quad(Q(u, o, 1), Q(u + .5, o, 1), Q(u + .5, o, 0), Q(u, o, 0), RP, {dir:[-B.dz * o, 0, B.dx * o]}); }
  BRIDGEM = m.upload();
}
// ---- Winter: every creek frozen and drifted, to ride, skate or walk. The beds are part filled with snow (not in the gully's, the pond's or
// the park's own ground, nor by the lake), so the banks are easier, and down each bed a strip of ice lies level, drifted at its edges.
// Summer runs and fords as before. FZ: the strips (seg: ax, az, bx, bz, level at a, at b, half width, 1 | 2 at a chain's start | end), by 7.5 m cell; FZC: the old water cells
let FZ = null, FZC = null;
const FZ_EDGE = .6, FZ_TAPER = 1, FZ_W = 1.6;      // the strip's last FZ_EDGE m fall away at 1 in FZ_TAPER wherever the bank is lower than the ice (never a face)
const FZ_HW = 2.25, ICE_GUARD = 1.2, ICE_OUT = .64;      // FZ_HW: a strip's half width; skates within ICE_GUARD of its edge glance off it (by its falling edge, FZ_EDGE, they're turned right along it), unless heading out more squarely than ICE_OUT (the cosine)
function iceAt(x, z){      // the ice's top here, or -1e9 off the strips
  const k = clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1); if(!FZ.mask[k]) return -1e9;
  const S = FZ.seg; let h = -1e9, g = null;
  for(const i of FZ.cell.get(k)){ const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, u = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-6), f = S[o + 7];
    const t = clamp(u, 0, 1), hw = S[o + 6], d = Math.hypot(ax + dx * t - x, az + dz * t - z), e = u < 0 && !(f & 1) || u > 1 && !(f & 2) ? u : t;      // round at every joint (else a bend's outside is bare); past a joint
    const dL = S[o + 5] - S[o + 4]; if(d < hw){ const L = S[o + 4] + Math.min(dL * t, dL * e), f = Math.max(0, d - (hw - FZ_EDGE)) * FZ_TAPER; if(f > 0 && g === null) g = groundAt(x, z); h = Math.max(h, f > 0 ? Math.max(L - f, Math.min(L, g + .02)) : L); } }      // past its lower end a link's slope runs on (so down a steep creek the step above doesn't overhang), past its upper end it's level
  return h;
}
// Beside each strip the snow is banked up to it (FZ.ap, 8 a segment: on each side, how far out it reaches at either end and the
// ground's height there). On the 7.5 m ground the cut under a 4.5 m strip drags the ground beside it down too, leaving a trench along
// its edges you could slide into and not climb out of; and where the ice stands over its banks it would be a face. The bank runs level
// from the ice's edge out to where the ground comes up to the ice (within 5 m), or where it's proud, slopes gently down to the ground.
// Never in the gully's, the pond's or the park's own ground, onto the lake or another strip's ice, or past a chain's end
const FZ_BANK = 5;
function apronAt(x, z){      // the banked snow's top here, or -1e9
  const k = clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1); if(!FZ.am[k]) return -1e9;
  const S = FZ.seg, P = FZ.ap; let a = -1e9, top = -1e9, en = 1e9; const E = [];
  for(const i of FZ.ac.get(k)){ const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, u = ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-6), f = S[o + 7];
    const t = clamp(u, 0, 1), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(px - x, pz - z), hw = S[o + 6], dL = S[o + 5] - S[o + 4], e = u < 0 && !(f & 1) || u > 1 && !(f & 2) ? u : t, L = S[o + 4] + Math.min(dL * t, dL * e);      // (the ice's level as iceAt has it, past a joint too)
    if(d >= hw){ E.push(d - hw, L); en = Math.min(en, d - hw); } else top = Math.max(top, L);
    if(u < 0 && (f & 1) || u > 1 && (f & 2) || d < hw - FZ_EDGE) continue; const q = o + ((x - px) * -dz + (z - pz) * dx >= 0 ? 4 : 0), A = P[q] + (P[q + 1] - P[q]) * t; if(A <= 0 || d > hw + A) continue;      // (round a bend's outside; none past a chain's end)
    const L0 = L - .04; a = Math.max(a, d <= hw ? L0 : Math.min(L0 + .25 * (d - hw), L0 + (P[q + 2] + (P[q + 3] - P[q + 2]) * t - L0) * (d - hw) / A)); }      // (from just under the ice's edge, so there's no lip to step up, and never rising faster than 1 in 4)
  if(top > -1e8) return Math.min(a, top - .04);      // (under the ice, just below it: kept below the lowest, the edges would dip at every joint)
  let Ln = -1e9; for(let j = 0; j < E.length; j += 2) if(E[j] <= en + .5) Ln = Math.max(Ln, E[j + 1]); return Math.min(a, Ln - .04 + .25 * en); }      // (beside it, no higher than the nearest ice's edge and 1 in 4 up from it)
function fzAprons(chains, scan){      // scan: work out how far out each bank goes (p.ba, p.bb: quarter metres, right and left; 0 for none), else they're as baked
  const own = (x, z) => CREEK && inCreek(x, z) || POND && inPond(x, z) || STUNT && inStunt(x, z), cellK = (x, z) => clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1);
  if(scan) for(const C of chains) for(const p of C.p){ const hw = p.hw || C.hw; p.ba = p.bb = 0; if(C.lane || own(p.x, p.z)) continue;
    for(const sg of [1, -1]){ let hit = 0, best = 0, bv = -1e9;
      for(let q = 4; q <= FZ_BANK * 4; q++){ const d = hw + q / 4, x = p.x + p.nx * sg * d, z = p.z + p.nz * sg * d; if(own(x, z) || SURF[cellK(x, z)] === ICE || iceAt(x, z) > -1e8){ hit = q; break; }      // (up to the gully's or the pond's ground, the lake, or another strip)
        const g = groundAt(x, z); if(g >= p.L - .1){ hit = q; break; } const v = (g - p.L) / (d - hw); if(v > bv + .005){ bv = v; best = q; } }      // out to where the ground comes up to the ice; else to where the slope down to it is gentlest
      p[sg > 0 ? 'ba' : 'bb'] = hit || best; } }
  const n = NC * NR, S = FZ.seg, m = []; let si = 0;      // each end's ground found square off its segment (as the strips' own floats, so it's the same baked or not)
  for(const C of chains){ const P = C.p; for(let i = 0; i + 1 < P.length; i++, si++){ const o = si * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, hw = S[o + 6];
    const end = (q, e, sg) => { const A = (sg > 0 ? q.ba : q.bb) / 4, d = hw + A; const x = ax + dx * e + nx * sg * d, z = az + dz * e + nz * sg * d; const h = Math.max(groundAt(x, z), iceAt(x, z)), L = S[o + 4 + e]; return [A, A ? (h < L - .1 ? h - .2 : h) : 0]; }, l0 = end(P[i], 0, -1), l1 = end(P[i + 1], 1, -1), r0 = end(P[i], 0, 1), r1 = end(P[i + 1], 1, 1);      // (an end lower than the ice aimed a little under the ground, so the bank meets it without a step)
    m.push(l0[0], l1[0], l0[1], l1[1], r0[0], r1[0], r0[1], r1[1]); } }
  const ap = new Float32Array(m), am = new Uint8Array(n), ac = new Map();
  for(let i = 0; i < S.length / 8; i++){ const o = i * 8, R = S[o + 6] + Math.max(ap[o], ap[o + 1], ap[o + 4], ap[o + 5]);
    for(let J = Math.round((Math.min(S[o + 1], S[o + 3]) - R - Z0) / CELL); J <= Math.round((Math.max(S[o + 1], S[o + 3]) + R - Z0) / CELL); J++) for(let I = Math.round((Math.min(S[o], S[o + 2]) - R - X0) / CELL); I <= Math.round((Math.max(S[o], S[o + 2]) + R - X0) / CELL); I++){
      if(I < 0 || J < 0 || I >= NC || J >= NR) continue; const k = J * NC + I; am[k] = 1; let a = ac.get(k); if(!a) ac.set(k, a = []); a.push(i); } }
  Object.assign(FZ, {ap, am, ac}); }
function onIce(x, z){ const i = iceAt(x, z); return i > -1e8 && i >= groundAt(x, z) - .03; }      // the ice on top, not tucked under the bank
// the nearest frozen strip's centre line to the map point (x, y) (y north), within R m: {x, y, dx, dy (its way along), hw (half width), L (ice level), d}, or null
function creekLineAt(x, y, R = 12){ if(!FZ) return null; const z = -y, S = FZ.seg; let best = null;
  for(let J = Math.round((z - R - Z0) / CELL); J <= Math.round((z + R - Z0) / CELL); J++) for(let I = Math.round((x - R - X0) / CELL); I <= Math.round((x + R - X0) / CELL); I++){ if(I < 0 || J < 0 || I >= NC || J >= NR) continue; const c = FZ.cell.get(J * NC + I); if(!c) continue;
    for(const i of c){ const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, l2 = dx * dx + dz * dz || 1e-6, t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
      if(d <= R && (!best || d < best.d)){ const l = Math.sqrt(l2); best = {x:px, y:-pz, dx:dx / l, dy:-dz / l, hw:S[o + 6], L:S[o + 4] + (S[o + 5] - S[o + 4]) * t, d}; } } }
  return best; }
function nearIce(x, z, m){ return [[0, 0], [m, 0], [-m, 0], [0, m], [0, -m]].some(([a, b]) => iceAt(x + a, z + b) > -1e8); }
// skates on a frozen creek, brushing its edge where snow lies beyond: he glances off along the ice, a little slowed. Steering out
// firmly (heading out more squarely than ICE_OUT) he goes; past the strip's end into a lake, a trail or another strip, on he goes
function iceGuard(k, dt){
  const x = k.p[0], z = k.p[2], c = FZ.cell.get(clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)); if(!c) return; const S = FZ.seg; let e = -1e9, nx = 0, nz = 0;
  for(const i of c){ const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, l2 = dx * dx + dz * dz || 1e-6, t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
    if(S[o + 6] - d > e){ e = S[o + 6] - d; const l = Math.sqrt(l2); nx = d > 1e-3 ? (x - px) / d : -dz / l; nz = d > 1e-3 ? (z - pz) / d : dx / l; } }
  if(e < -.05 || e > ICE_GUARD) return; const vn = k.v[0] * nx + k.v[2] * nz, fx = Math.sin(k.yaw), fz = Math.cos(k.yaw), fn = fx * nx + fz * nz; if(vn <= 0 && fn <= 0) return;
  if(surfaceAt(x + nx * (e + .35), z + nz * (e + .35)) !== POWDER || (fn > ICE_OUT && (fz * nx - fx * nz) * input.steer < .1)) return;      // ice or a trail beyond; or he means it (heading squarely out, not steering back)
  const w = smooth(ICE_GUARD, FZ_EDGE, e); if(vn > 0){ k.v[0] -= nx * vn * w; k.v[2] -= nz * vn * w; } const sl = 1 - dt * 1.2 * w; k.v[0] *= sl; k.v[2] *= sl;
  if(fn > 0){ const sg = fz * nx - fx * nz >= 0 ? 1 : -1; let da = Math.atan2(-nz * sg, nx * sg) - k.yaw; while(da > Math.PI) da -= 2 * Math.PI; while(da < -Math.PI) da += 2 * Math.PI; k.yaw += da * Math.min(1, dt * 10 * w); }      // and his blades turned along it
}
function iceNormal(x, z){ const e = .3, H = (a, b) => Math.max(groundAt(a, b), iceAt(a, b)); return norm([H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)]); }
// The frozen strips take a second or so to work out (more on a phone), so they're baked: tools/bake_ice.mjs serves the game, a page
// opened at ?bakeice=1 works them out as usual and sends them back, and it writes world/creek_ice.bin.gz (the chains' points and the ground
// they changed, about 100 KB). At load that file is used instead, if its fingerprint (the world as freezeCreeks finds it, and the code
// that works the strips out) matches; if it doesn't, or it's missing, or the browser can't unzip it, they're worked out as before.
// ?bakeice=0 always works them out. Rerun the tool whenever the creeks, the world or this code change (else it's only slower)
const BAKEQ = new URLSearchParams(location.search).get('bakeice'), BAKING = BAKEQ === '1', FZ_BAKE = 2; let ICE_FROM = null;      // 'file' once the baked ice was used (__game.iceFrom)
function fzHash(){
  let h = 2166136261; const mixA = a => { for(let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); }, f32 = a => new Uint32Array(a.buffer, a.byteOffset, a.length);
  const u8 = a => { const m = a.byteOffset % 4 ? 0 : a.length >> 2; mixA(new Uint32Array(a.buffer, a.byteOffset, m)); mixA(a.subarray(m * 4)); };      // (four at a time)
  mixA(f32(HT)); if(HT0) mixA(f32(HT0)); u8(SURF); if(CREEK) u8(CREEK.ss || CREEK.surf); if(POND) u8(POND.surf);
  const t = (JSON.stringify(VJ.creeks || []) + freezeCreeks + fzBuild + fzNormals + fzAprons + apronAt + iceAt + groundAt + baseHeight + creekHeight + pondHeight + stuntHeight + [FZ_EDGE, FZ_TAPER, FZ_W, FZ_HW, FZ_BANK, NC, NR, X0, Z0, CELL]).replace(/\r/g, '');      // (the same whichever line endings it's served with)
  for(let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619);
  return h >>> 0; }
function fzPack(H, pre){      // the chains (each point's x, z, level and half width as float32: each column's second differences, zigzag varints) and the ground (changed corners, and by how much)
  const out = [], u32 = v => out.push(v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255), vint = v => { while(v >= 128){ out.push(v % 128 + 128); v = Math.floor(v / 128); } out.push(v); }, zz = d => d >= 0 ? 2 * d : -2 * d - 1;
  const f = new Float32Array(1), b = new Uint32Array(f.buffer), bits = v => { f[0] = v; return b[0]; }, C = FZ.chains;
  u32(0x31425a46); u32(FZ_BAKE); u32(H); vint(C.length); for(const c of C){ vint(c.p.length); out.push(c.lane ? 1 : 0); u32(bits(c.hw)); }
  for(const key of ['x', 'z', 'L', 'hw']) for(const c of C){ let a = 0, a1 = 0; c.p.forEach((p, i) => { const v = bits(p[key] || 0); vint(zz(v - (i > 1 ? 2 * a - a1 : i ? a : 0))); a1 = a; a = v; }); }
  for(const key of ['ba', 'bb']) for(const c of C) for(const p of c.p) out.push(p[key] || 0);      // the banks' reach
  const idx = []; for(let v = 0; v < HT.length; v++) if(HT[v] !== pre.HT[v] || HT0 && HT0[v] !== pre.HT0[v]) idx.push(v);
  vint(idx.length); let last = 0; for(const v of idx){ vint(v - last); last = v; }
  const D = idx.map(v => bits(HT[v] - pre.HT[v])); for(let k = 0; k < 32; k += 8) for(const d of D) out.push(d >>> k & 255);      // (in byte planes: they zip better)
  const ex = [], ex0 = []; idx.forEach((v, i) => { f[0] = HT[v] - pre.HT[v]; const d = f[0]; f[0] = pre.HT[v] + d; if(f[0] !== HT[v]) ex.push(i, bits(HT[v])); if(HT0){ f[0] = pre.HT0[v] + d; if(f[0] !== HT0[v]) ex0.push(i, bits(HT0[v])); } });
  for(const E of [ex, ex0]){ vint(E.length / 2); for(let i = 0; i < E.length; i += 2){ vint(E[i]); u32(E[i + 1]); } }      // (where adding it back wouldn't give the very same float)
  u32(0x31425a46); return new Uint8Array(out); }
function fzUnpack(u, H){      // the chains, and the ground changed as it was when baked; false (and nothing changed) if the file doesn't fit
  let o = 0; const u32 = () => { if(o + 4 > u.length) throw 0; const v = (u[o] | u[o + 1] << 8 | u[o + 2] << 16 | u[o + 3] << 24) >>> 0; o += 4; return v; }, vint = () => { let v = 0, m = 1, c; do { if(o >= u.length) throw 0; c = u[o++]; v += (c & 127) * m; m *= 128; } while(c & 128); return v; }, unz = v => v % 2 ? -(v + 1) / 2 : v / 2;
  const f = new Float32Array(1), b = new Uint32Array(f.buffer), fl = v => { b[0] = v; return f[0]; };
  try {
    if(u32() !== 0x31425a46 || u32() !== FZ_BAKE || u32() !== H) return false;
    const nc = vint(), chains = []; for(let i = 0; i < nc; i++){ const m = vint(), lane = u[o++] === 1, hw = fl(u32()); chains.push({hw, lane, p:Array.from({length:m}, () => ({}))}); }
    for(const key of ['x', 'z', 'L', 'hw']) for(const c of chains){ let a = 0, a1 = 0; for(let i = 0; i < c.p.length; i++){ const v = unz(vint()) + (i > 1 ? 2 * a - a1 : i ? a : 0); c.p[i][key] = fl(v >>> 0); a1 = a; a = v; } }
    for(const key of ['ba', 'bb']) for(const c of chains) for(const p of c.p){ if(o >= u.length) return false; p[key] = u[o++]; }
    const ni = vint(), idx = new Int32Array(ni); let last = 0; for(let i = 0; i < ni; i++){ last += vint(); if(last >= HT.length) return false; idx[i] = last; }
    if(o + ni * 4 > u.length) return false; const D = new Float32Array(ni), DB = new Uint32Array(D.buffer); for(let k = 0; k < 32; k += 8) for(let i = 0; i < ni; i++) DB[i] |= u[o++] << k;
    const ex = [[], []]; for(const E of ex){ const ne = vint(); for(let i = 0; i < ne; i++){ const at = vint(); if(at >= ni) return false; E.push(at, fl(u32())); } }
    if(u32() !== 0x31425a46 || o !== u.length || ex[1].length && !HT0) return false;
    for(let i = 0; i < ni; i++){ const v = idx[i]; HT[v] += D[i]; if(HT0) HT0[v] += D[i]; }
    for(let i = 0; i < ex[0].length; i += 2) HT[idx[ex[0][i]]] = ex[0][i + 1]; for(let i = 0; i < ex[1].length; i += 2) HT0[idx[ex[1][i]]] = ex[1][i + 1];
    for(const C of chains) for(const p of C.p) if(!p.hw) delete p.hw;
    fzNormals(chains); FZ = fzBuild(chains); fzAprons(chains, false); ICE_FROM = 'file'; return true;
  } catch(e){ return false; } }
function loadIceBake(){      // world/creek_ice.bin.gz unzipped, or null
  if(SUMMER || BAKEQ === '0' || BAKING || typeof DecompressionStream === 'undefined') return Promise.resolve(null);
  return fetch('world/creek_ice.bin.gz?v=04933ec3').then(r => r.ok ? r.arrayBuffer() : null).then(a => { if(!a) return null; const u = new Uint8Array(a); if(u[0] !== 0x1f || u[1] !== 0x8b) return u;      // (a server may have unzipped it already)
    return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then(b => new Uint8Array(b)); }).catch(() => null); }
function fzBuild(chains){      // the strips' segments, and which cells each is in
  const n = NC * NR, seg = [];
  for(const C of chains){ const P = C.p, m = P.length, hw = C.hw;
    P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1, g = (b.L - a.L) / l; p.n = norm([-g * (b.x - a.x) / l, 1, -g * (b.z - a.z) / l]); });
    for(let i = 0; i + 1 < m; i++) seg.push(P[i].x, P[i].z, P[i + 1].x, P[i + 1].z, P[i].L, P[i + 1].L, (C.lane ? Math.min : Math.max)(P[i].hw || hw, P[i + 1].hw || hw), (i ? 0 : 1) | (i + 2 < m ? 0 : 2)); }
  const S = new Float32Array(seg), mask = new Uint8Array(n), cell = new Map(); seg.length = 0;
  for(let i = 0; i < S.length / 8; i++){ const o = i * 8, hw = S[o + 6];
    for(let J = Math.round((Math.min(S[o + 1], S[o + 3]) - hw - Z0) / CELL); J <= Math.round((Math.max(S[o + 1], S[o + 3]) + hw - Z0) / CELL); J++) for(let I = Math.round((Math.min(S[o], S[o + 2]) - hw - X0) / CELL); I <= Math.round((Math.max(S[o], S[o + 2]) + hw - X0) / CELL); I++){
      if(I < 0 || J < 0 || I >= NC || J >= NR) continue; const k = J * NC + I; mask[k] = 1; let a = cell.get(k); if(!a) cell.set(k, a = []); a.push(i); } }
  return {seg:S, mask, cell, chains};
}
function fzNormals(chains){ for(const C of chains){ const P = C.p, m = P.length; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.nx = -(b.z - a.z) / l; p.nz = (b.x - a.x) / l; }); } }
function freezeCreeks(bake){
  const n = NC * NR, W = new Uint8Array(n), N8 = [1, -1, NC, -NC, NC + 1, NC - 1, 1 - NC, -1 - NC]; let nw = 0; for(let k = 0; k < n; k++) if(SURF[k] === WATER){ W[k] = 1; nw++; } if(!nw) return;
  const H = (bake || BAKING) && fzHash(), pre = BAKING && {HT:HT.slice(), HT0:HT0 && HT0.slice()}; if(bake && fzUnpack(bake, H)) return fzThaw(W);      // baked (see fzHash)
  const boxD = (x, z) => { let d = 1e9; for(const B of [CREEK, POND, STUNT]) if(B){ const y = -z; d = Math.min(d, Math.hypot(Math.max(B.x0 - x, 0, x - B.x0 - B.nx), Math.max(B.y0 - y, 0, y - B.y0 - B.ny))); } return d; };
  const lake = new Uint8Array(n).fill(9); let fr = []; for(let k = 0; k < n; k++) if(SURF[k] === ICE){ lake[k] = 0; fr.push(k); }
  for(let st = 1; st < 5 && fr.length; st++){ const nx = []; for(const k of fr) for(const o of N8){ const q = k + o; if(q >= 0 && q < n && lake[q] > st){ lake[q] = st; nx.push(q); } } fr = nx; }
  // 1. the beds filled to 1.6 m under their banks (by at most 2.2 m, and never above the lowest bank less half a metre), easing off by the lake and the special ground
  const R = new Float32Array(n), cap = new Float32Array(n);
  for(let k = NC + 1; k < n - NC - 1; k++){ if(!W[k]) continue; let sm = 0, c = 0, lo = 1e9; for(const o of N8){ const q = k + o; if(W[q]) continue; sm += HT[q]; c++; lo = Math.min(lo, HT[q]); } if(!c) continue;
    const x = X0 + (k % NC) * CELL, z = Z0 + Math.floor(k / NC) * CELL; R[k] = cap[k] = clamp(Math.min(sm / c - HT[k] - 1.6, lo - HT[k] - .5), 0, 2.2) * smooth(10, 35, boxD(x, z)) * clamp((lake[k] - 1) / 3, 0, 1); }
  for(let k = NC + 1; k < n - NC - 1; k++){ if(!W[k]) continue; let sm = R[k], c = 1; for(const o of N8) if(W[k + o]){ sm += R[k + o]; c++; } const r = Math.min(cap[k], sm / c); if(r > 0){ HT[k] += r; if(HT0) HT0[k] += r; } }
  // 2. chains of water cells down each creek. In the gully's and the pond's own ground only their open bits (and the gully's run from where its ice fades out) get one
  const open = (x, z) => { if(STUNT && inStunt(x, z)) return false; if(CREEK && inCreek(x, z)){ const [sc, dc] = creekSD(CREEK.C, x, -z); return (CREEK.ss || CREEK.surf)[creekCell(x, z)] === WATER || sc > CREEK.sIce - 15 && Math.abs(dc) < 8; }
    return !(POND && inPond(x, z)) || POND.surf[pondCell(x, z)] === WATER; };
  const chains = [];
  for(const c of VJ.creeks || []){ const P = c.points; let ch = []; const end = () => { if(ch.length >= 2) chains.push({hw:c.width / 2 + .35, v:ch}); ch = []; };
    for(let i = 0; i + 1 < P.length; i++){ const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) || 1;
      for(let t = 0; t < L; t += 1){ const I = clamp(Math.round((mix(P[i][0], P[i + 1][0], t / L) - X0) / CELL), 0, NC - 1), J = clamp(Math.round((-mix(P[i][1], P[i + 1][1], t / L) - Z0) / CELL), 0, NR - 1), k = J * NC + I;
        const vx = X0 + I * CELL, vz = Z0 + J * CELL, gul = CREEK && inCreek(vx, vz);
        if(!W[k] && !(gul && open(vx, vz))){ if(gul || POND && inPond(vx, vz) || STUNT && inStunt(vx, vz)) end(); continue; }      // (gaps: where a trail's way over was snowed over, say)
        if(ch.slice(-3).includes(k)) continue; if(!open(vx, vz)){ end(); continue; }
        const last = ch.at(-1); if(last !== undefined && Math.max(Math.abs(last % NC - I), Math.abs(Math.floor(last / NC) - J)) > 6) end(); ch.push(k); } }      // (on over a short gap in the map's water)
    end(); }
  // and the pond's way in, from below its first steps to the dam gap: a strip of its own, inside its snowbanks, so its steps ice over as ramps a skate can take
  if(POND){ const R = POND.chans[0], q = []; for(let s = 24; s <= R.len + 3; s += 2.5){ const [x, y] = pondPt(R.C, Math.min(s, R.len), 0), [x1, y1] = pondPt(R.C, R.len, 0), [x0, y0] = pondPt(R.C, R.len - 1, 0), e = Math.max(0, s - R.len); q.push([x + (x1 - x0) * e, -(y + (y1 - y0) * e), clamp(R.hw(clamp(s, 0, R.len)) + .35, 1.5, 2.4)]); } chains.push({hw:1.5, q, lane:true}); }      // (on past its end, into the pond)
  // 3. each chain smoothed and cut every 2.5 m or so, and a level for its ice: up to the lower bank a strip's width across (at most 1.6 m over the
  // bed), never above its neighbours' levels, never under the bed; where a chain ends at another it runs on into it at that one's level, and
  // where it ends on its own it comes down to the bed
  const seg = [];
  for(const C of chains){ let q = C.q; if(!q){ q = C.v.map(k => [X0 + (k % NC) * CELL, Z0 + Math.floor(k / NC) * CELL]); const sm = [q[0]]; for(let i = 0; i + 1 < q.length; i++) sm.push([mix(q[i][0], q[i + 1][0], .25), mix(q[i][1], q[i + 1][1], .25)], [mix(q[i][0], q[i + 1][0], .75), mix(q[i][1], q[i + 1][1], .75)]); sm.push(q.at(-1));
    q = [sm[0]]; for(let i = 0; i + 1 < sm.length; i++){ const a = sm[i], b = sm[i + 1], u = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); for(let t = 1; t <= u; t++) q.push([mix(a[0], b[0], t / u), mix(a[1], b[1], t / u)]); } }
    const hw = C.hw, m = q.length, P = q.map(([x, z], i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(m - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l, g0 = groundAt(x, z);
      return {x, z, nx, nz, g0, r:clamp(Math.min(groundAt(x + nx * hw, z + nz * hw), groundAt(x - nx * hw, z - nz * hw)), g0 + .05, g0 + 1.6)}; });
    P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)]; p.L = Math.max(Math.min(p.r, a.r, b.r), p.g0 + .04, groundAt((p.x + a.x) / 2, (p.z + a.z) / 2) + .04, groundAt((p.x + b.x) / 2, (p.z + b.z) / 2) + .04); });
    // a creek running slantwise over the grid has a bed of pits and saddles (its cells only touch at their corners): the ice lies level
    // over them, filling each pit up to the lower of the saddles either side (a closing over 7.5 m). Steady falls along it are kept
    P.forEach(p => { p.L0 = p.L; });
    const D = P.map((p, i) => { let v = -1e9; for(let j = Math.max(0, i - 3); j <= Math.min(m - 1, i + 3); j++) v = Math.max(v, P[j].L); return v; });
    P.forEach((p, i) => { if(i < 3 || i > m - 4) return; let v = 1e9; for(let j = i - 3; j <= i + 3; j++) v = Math.min(v, D[j]); p.L = Math.max(p.L, v); });      // (not at its ends: there it'd only lift them)
    // then eased along, so a creek stepping down cell by cell has a skateable slope rather than a stair; never into the ground under it
    const fl = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)]; return Math.max(p.g0, groundAt((p.x + a.x) / 2, (p.z + a.z) / 2), groundAt((p.x + b.x) / 2, (p.z + b.z) / 2), Math.min(p.r, Math.max(groundAt(p.x + p.nx * FZ_W, p.z + p.nz * FZ_W), groundAt(p.x - p.nx * FZ_W, p.z - p.nz * FZ_W)))) + .04; });      // FZ_W: ice at least this far out each side, up to the bank
    for(let it = 0; it < 3; it++){ const A = P.map((p, i) => { const w = Math.min(3, i, m - 1 - i); let s = 0; for(let j = i - w; j <= i + w; j++) s += P[j].L; return s / (2 * w + 1); }); P.forEach((p, i) => { p.L = Math.max(A[i], fl[i]); }); }      // (the window narrowing to its ends, which stay put)
    // a steep mountain creek (falling more than a quarter over 20 m) keeps to its bed: frozen in steps, not hung over it as a slab
    P.forEach((p, i) => { const a = P[Math.max(0, i - 4)], b = P[Math.min(m - 1, i + 4)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.steep = !C.lane && Math.abs(b.g0 - a.g0) / l > .25; if(p.steep) p.L = Math.min(p.L, p.L0); });
    C.p = P; C.hw = hw; if(C.lane) P.forEach((p, i) => { p.hw = q[i][2]; }); }
  // a little creek drawn along a bigger (longer) one's bank: where its ice would stand over the other's, lying alongside, it's dropped there, and
  // what's left of it joins the bigger one below (the joins next)
  { const H = new Map(), hk = (x, z) => Math.floor(x / 8) + ',' + Math.floor(z / 8); chains.forEach((C, ci) => C.p.forEach(p => { const k = hk(p.x, p.z); if(!H.has(k)) H.set(k, []); H.get(k).push([p, ci, C.hw, C.p.length]); }));
    const out = []; chains.forEach((C, ci) => { let cur = [], cut = false;
      for(const p of C.p){ let sh = false; const X = Math.floor(p.x / 8), Z = Math.floor(p.z / 8);
        for(let a = -1; a <= 1 && !sh; a++) for(let b = -1; b <= 1 && !sh; b++){ const L = H.get((X + a) + ',' + (Z + b)); if(L) for(const [o, cj, ow, on] of L) if(cj !== ci && !C.lane && on > C.p.length && o.L < p.L - .4 && Math.hypot(o.x - p.x, o.z - p.z) < C.hw + ow + 1){ sh = true; break; } }
        if(sh){ if(cur.length > 5) out.push({...C, p:cur}); cur = []; cut = true; } else cur.push(p); }
      if(cur.length > (cut ? 5 : 1)) out.push({...C, p:cur}); });      // the stubs left, under 15 m, go too
    chains.length = 0; chains.push(...out); }
  const toRoute = p => { const C = POND.chans[0].C; let best = null, bd = 25; for(let i = 0; i < C.length; i += 2){ const d = Math.hypot(C[i][1] - p.x, -C[i][2] - p.z); if(d < bd){ bd = d; best = [C[i][1], -C[i][2]]; } } return best; };      // a lane point near a chain's end
  const near = (p, C0) => { let best = null, bd = 9; for(const C of chains) if(C !== C0) for(const o of C.p){ const d = Math.hypot(o.x - p.x, o.z - p.z); if(d < bd){ bd = d; best = o; } } return best; };
  for(const C of chains){ const P = C.p;
    for(const end of [0, 1]){ const p = end ? P.at(-1) : P[0], o = near(p, C);
      if(o){ const j = {...o, nx:p.nx, nz:p.nz, ref:o}; if(end) P.push(j); else P.unshift(j); continue; }      // into the other chain, at its level
      const rp = POND && toRoute(p); if(rp){ const L = Math.hypot(rp[0] - p.x, rp[1] - p.z), u = Math.max(1, Math.round(L / 2.5)), nx = -(rp[1] - p.z) / L, nz = (rp[0] - p.x) / L, add = [];      // on into the pond's way in, over the snow between
        const top = (t0, t1) => { let m = -1e9; for(let q = 0; q <= 6; q++){ const t = mix(t0, t1, q / 6); m = Math.max(m, groundAt(mix(p.x, rp[0], t), mix(p.z, rp[1], t))); } return m + .04; };      // over every hump between
        p.L = Math.max(p.L, top(0, 1 / u)); for(let t = 1; t <= u; t++){ const x = mix(p.x, rp[0], t / u), z = mix(p.z, rp[1], t / u), g0 = groundAt(x, z); add.push({x, z, nx, nz, g0, r:g0, L:Math.max(top((t - 1) / u, t / u), t < u ? top(t / u, (t + 1) / u) : -1e9)}); }
        if(end) P.push(...add); else P.unshift(...add.reverse()); continue; }
      const m = P.length; for(let e = 0; e < Math.min(4, m >> 1); e++){ const i = end ? m - 1 - e : e; P[i].L = mix(P[i].g0 + .03, P[i].L, e / 4); } } }
  const build = () => fzBuild(chains);
  FZ = build();
  for(let k = 0; k < n; k++) if(W[k]){ const i = iceAt(X0 + (k % NC) * CELL, Z0 + Math.floor(k / NC) * CELL); if(i > -1e8 && i - .2 > HT[k]){ HT[k] = i - .2; if(HT0) HT0[k] = HT[k]; } }      // the bed under the ice filled up to it
  for(const C of chains){ const P = C.p, hw = C.hw; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], g = groundAt(p.x, p.z), side = (o) => Math.max(groundAt(p.x + p.nx * o, p.z + p.nz * o), groundAt(p.x - p.nx * o, p.z - p.nz * o)), r = Math.min(groundAt(p.x + p.nx * hw, p.z + p.nz * hw), groundAt(p.x - p.nx * hw, p.z - p.nz * hw), g + 1.6);
    p.L = Math.max(p.L, g + .04, groundAt((p.x + a.x) / 2, (p.z + a.z) / 2) + .04, p.steep ? -1e9 : Math.min(r, side(FZ_W)) + .04); }); }
  for(const C of chains){ const P = C.p, m = P.length, fl = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)]; return Math.max(groundAt(p.x, p.z), groundAt((p.x + a.x) / 2, (p.z + a.z) / 2), groundAt((p.x + b.x) / 2, (p.z + b.z) / 2)) + .04; });      // then eased along once more, down to the bed:
    for(let it = 0; it < 2; it++){ const A = P.map((p, i) => { const w = Math.min(3, i, m - 1 - i); let s = 0; for(let j = i - w; j <= i + w; j++) s += P[j].L; return s / (2 * w + 1); }); P.forEach((p, i) => { if(!p.steep) p.L = Math.max(A[i], fl[i]); }); } }      // no humps where the widening met a high bank      // and the ice kept over it where that's raised a corner, and out to FZ_W a side over the filled bed
  FZ = build();
  // 5. each strip smoothed and widened. Built from the 7.5 m cells, a creek slanting over the grid was a staircase of right-angled bends,
  // and the bank's 7.5 m triangles bit into it. Now its line is a smooth curve (a join follows the line it joins), FZ_HW a side (the
  // pond's way in keeps its own floor's width, a steep mountain creek its own bed), its level eased along it, and the ground under it
  // lowered just below the ice, and filled a little at its edges where it dips, so the ice doesn't hang over a hollow
  const pinned = p => p.ref || p.pin, follow = () => { for(const C of chains) for(const p of C.p) if(p.ref){ p.x = p.ref.x; p.z = p.ref.z; p.L = p.ref.L; p.hw = p.ref.hw; } };
  const normals = () => fzNormals(chains);
  const own = (x, z) => CREEK && inCreek(x, z) || POND && inPond(x, z) || STUNT && inStunt(x, z);      // the gully's, the pond's and the park's own ground: not to be dug
  for(const C of chains){ C.p[0].pin = C.p.at(-1).pin = true; if(!C.lane) for(const p of C.p) if(!p.ref) p.hw = p.steep ? C.hw : FZ_HW; }
  for(let round = 0; round < 2; round++){ for(const C of chains){ if(C.lane) continue; const P = C.p, m = P.length;
    for(let it = 0; it < 8; it++){ const X = P.map(p => p.x), Z = P.map(p => p.z); for(let i = 1; i < m - 1; i++) if(!pinned(P[i])){ P[i].x = (X[i - 1] + 2 * X[i] + X[i + 1]) / 4; P[i].z = (Z[i - 1] + 2 * Z[i] + Z[i + 1]) / 4; } } }
    follow(); }
  // two strips side by side (a creek drawn twice, or one along the other's bank) would make a step where they overlap: the shorter
  // gives way there (the pond's way in never does), and what's left of it joins the other
  { const H = new Map(), hk = (x, z) => Math.floor(x / 8) + ',' + Math.floor(z / 8); chains.forEach((C, ci) => C.p.forEach(p => { const k = hk(p.x, p.z); if(!H.has(k)) H.set(k, []); H.get(k).push([p, ci, C.lane ? 1e9 : C.p.length]); }));
    const out = []; chains.forEach((C, ci) => { if(C.lane){ out.push(C); return; } let cur = [], cut = false;
      for(const p of C.p){ let sh = false; const X = Math.floor(p.x / 8), Z = Math.floor(p.z / 8);
        if(!p.ref) for(let a = -1; a <= 1 && !sh; a++) for(let b = -1; b <= 1 && !sh; b++){ const L = H.get((X + a) + ',' + (Z + b)); if(L) for(const [o, cj, on] of L) if(cj !== ci && !o.ref && on > C.p.length && Math.hypot(o.x - p.x, o.z - p.z) < (p.hw + o.hw) * .8){ sh = true; break; } }
        if(sh){ if(cur.length > 5) out.push({...C, p:cur}); cur = []; cut = true; } else cur.push(p); }
      if(cur.length > (cut ? 5 : 1)) out.push({...C, p:cur}); });
    chains.length = 0; chains.push(...out);
    for(const C of chains){ if(C.lane) continue; const P = C.p; for(const end of [0, 1]){ const p = end ? P.at(-1) : P[0]; if(p.ref) continue; let best = null, bd = 9;
      for(const D of chains) if(D !== C) for(const o of D.p){ if(o.ref) continue; const d = Math.hypot(o.x - p.x, o.z - p.z); if(d < bd && Math.abs(o.L - p.L) < 1){ bd = d; best = o; } }
      if(best){ const j = {...best, ref:best}; if(end) P.push(j); else P.unshift(j); } else p.pin = true; } } }
  follow();
  for(const C of chains){ if(C.lane) continue; const P = C.p, m = P.length, L1 = P.map(p => p.L);      // the level: eased over 25 m, by at most a metre down and a quarter up, and never at a join or a steep bed
    for(let it = 0; it < 3; it++){ const A = P.map((p, i) => { const w = Math.min(5, i, m - 1 - i); let s = 0; for(let j = i - w; j <= i + w; j++) s += P[j].L; return s / (2 * w + 1); }); P.forEach((p, i) => { if(!pinned(p) && !p.steep) p.L = clamp(A[i], L1[i] - 1, L1[i] + .25); }); } }
  follow(); normals(); for(const C of chains) for(const p of C.p) p.L0 = p.L;
  for(const C of chains){ const P = C.p, m = P.length, top = P.map(p => { if(!C.lane && !own(p.x, p.z)) return -1e9; let h = -1e9; const w = C.lane ? Math.min(.85, Math.max(0, p.hw - 1.1)) : Math.max(0, p.hw - .7); for(let d = -w; d <= w + .01; d += .5) h = Math.max(h, groundAt(p.x + p.nx * d, p.z + p.nz * d) + .04); return h; });      // (across the strip, short of its edges)
    if(top.every(h => h < -1e8)) continue; P.forEach((p, i) => { if(!p.ref) p.L = Math.max(p.L, top[i]); });      // where the ground can't be dug, the ice is lifted clear of it across the strip
    for(let it = 0; it < 2; it++){ const A = P.map((p, i) => { const w = Math.min(3, i, m - 1 - i); let s = 0; for(let j = i - w; j <= i + w; j++) s += P[j].L; return s / (2 * w + 1); }); P.forEach((p, i) => { if(!pinned(p) && !p.steep) p.L = Math.max(A[i], top[i]); }); } }
  for(const C of chains){ const P = C.p, m = P.length; for(const dir of [1, -1]) for(let k = 1; k < m; k++){ const i = dir > 0 ? k : m - 1 - k, j = i - dir, p = P[i], q = P[j];      // and nowhere falling off a lifted bit faster than 1 in 16
    if(!pinned(p) && !p.steep) p.L = Math.max(p.L, p.L0 + (q.L - q.L0) - .06 * Math.hypot(p.x - q.x, p.z - q.z)); } }      // (what's eased off is the lift, not the bed's own fall)
  follow();
  // where a strip joins another, the other comes up to meet it (the pond's way in to the creek coming over its bank, say), easing back down
  // at 1 in 25 either way; and a short strip each way round the corner, so the bend into it is a curve, not a point
  for(const C of chains){ const P = C.p, m = P.length; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m - 1, i + 1)]; p.drape = !C.lane && !p.ref && !p.pin && !own(p.x, p.z) && (p.steep || Math.abs(b.L - a.L) > .12 * (Math.hypot(b.x - a.x, b.z - a.z) || 1)); }); }
  for(const C of chains) for(const p of C.p) if(p.drape){ let h = -1e9; const w = C.lane ? Math.min(.85, Math.max(0, p.hw - 1.1)) : Math.max(0, p.hw - .7); for(let a = -.6; a <= .61; a += .6) for(let d = -w; d <= w + .01; d += .5) h = Math.max(h, groundAt(p.x + p.nz * a + p.nx * d, p.z - p.nx * a + p.nz * d)); p.L = h + .06; }      // down a steep bed (not the falls' own) the ice lies on the ground, clear of it across the strip
  follow(); for(const C of chains) if(C.lane){ const P = C.p; for(let i = P.length - 2; i >= 0; i--) if(!pinned(P[i])) P[i].L = Math.max(groundAt(P[i].x, P[i].z) + .04, Math.min(P[i].L, P[i + 1].L + .05 * Math.hypot(P[i].x - P[i + 1].x, P[i].z - P[i + 1].z)));
    let run = 0; for(let i = P.length - 2; i >= 0 && run < 20; i--){ const d = Math.hypot(P[i].x - P[i + 1].x, P[i].z - P[i + 1].z); run += d; if(!pinned(P[i])) P[i].L = Math.max(P[i].L, P[i + 1].L - .05 * d); } }      // the pond's way in never stands above the pond's ice it runs out onto, and comes up to it at 1 in 20
  for(const C of chains) for(const p of C.p) p.Lb = p.L; const fil = []; for(const C of chains){ const P = C.p, m = P.length; for(const end of [0, 1]){ const p = end ? P[m - 1] : P[0]; if(!p.ref || m < 4) continue; const qL = Math.max(...[1, 2, 3, 4].map(k => { const o = P[end ? Math.max(0, m - 1 - k) : Math.min(m - 1, k)]; return o.L - .04 * Math.hypot(o.x - p.x, o.z - p.z); })), D = chains.find(D => D !== C && D.p.includes(p.ref)); if(!D) continue;
      const j = D.p.indexOf(p.ref), lift = Math.max(0, Math.min(qL, p.ref.L + .8) - p.ref.Lb); D.p.forEach(o => { const d = Math.hypot(o.x - p.ref.x, o.z - p.ref.z); if(d < 40 && !o.steep && !o.ref) o.L = Math.max(o.L, o.Lb + lift - .04 * d); });
      let a = end ? m - 2 : 1; while(a > 0 && a < m - 1 && Math.hypot(P[a].x - p.x, P[a].z - p.z) < 7) a += end ? -1 : 1; const A = P[a];
      for(const sg of [-3, 3]){ const B = D.p[j + sg]; if(!B || A.steep || B.steep) continue; const M = {x:(A.x + B.x) / 2 * .8 + p.ref.x * .2, z:(A.z + B.z) / 2 * .8 + p.ref.z * .2, hw:FZ_HW, L:0}; M.L = Math.max((A.L + B.L) / 2, groundAt(M.x, M.z) + .04);      // (level between its ends, and clear of the ground)
        fil.push({hw:FZ_HW, fillet:true, p:[{x:A.x, z:A.z, hw:FZ_HW, L:A.L}, M, {x:B.x, z:B.z, hw:FZ_HW, L:B.L}]}); } } }
  follow(); chains.push(...fil); normals();
  FZ = build();
  { const tri = (x, z) => { const [fx, fz, k] = cellAt(x, z); return fx > fz ? [[k, 1 - fx], [k + 1, fx - fz], [k + NC + 1, fz]] : [[k, 1 - fz], [k + NC, fz - fx], [k + NC + 1, fx]]; };
    const S = FZ.seg, pts = [], H1 = HT.slice(), SK = []; for(const C of chains) for(let i = 0; i + 1 < C.p.length; i++) SK.push(!!(C.p[i].drape && C.p[i + 1].drape)); const lower = (x, z, L) => [[2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, b]) => { const i = iceAt(x + a, z + b); return i > -1e8 && i < L - .3; });
    for(let i = 0; i < S.length / 8; i++){ const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, l = Math.hypot(dx, dz) || 1, hw = S[o + 6], nx = -dz / l, nz = dx / l, steep = SK[i]; if(steep) continue; const near = own(ax, az) || own(ax + dx, az + dz) || own(ax + dx / 2, az + dz / 2);      // (a steep bed's ice lies on the ground as it is: a 7.5 m slope can't be cut to it)
      for(let t = 0; t < l; t += 1.5) for(let d = -hw - 1.5; d <= hw + 1.51; d += .75){ const x = ax + dx * t / l + nx * d, z = az + dz * t / l + nz * d; if(near && own(x, z)) continue; const ia = Math.abs(d) < hw ? 0 : iceAt(x, z), b = baseHeight(x, z);
        const L = S[o + 4] + (S[o + 5] - S[o + 4]) * t / l; if(ia > -1e8){ const h = Math.abs(d) < hw ? L - .12 : Math.min(L, ia + .6) - .12; if(b > h - .4) pts.push(x, z, h, 1); } else if(b < L + .05 && !lower(x, z, L)) pts.push(x, z, L - .35, -1); } }      // (what's well clear already is left out)      // under the ice, edge and all: below it; just off it: not more than .35 under it
    for(let it = 0; it < 11; it++){ let bad = 0;      // the bank's fill gives way to the ice's carve: half measures at first, then the carve alone till it's clean
      for(let q = 0; q < pts.length; q += 4){ const x = pts[q], z = pts[q + 1], sg = pts[q + 3]; if(sg < 0 && it >= 8) continue; const e = sg * (baseHeight(x, z) - pts[q + 2]); if(e <= .005) continue; const T = tri(x, z), c = sg < 0 ? .5 : 1; let s2 = 0; for(const [, w] of T) s2 += w * w;
        for(const [v, w] of T) if(SURF[v] !== ICE) HT[v] = clamp(HT[v] - sg * c * e * w / s2, H1[v] - 2.2, H1[v] + 1.2); if(sg > 0) bad++; }      // (never the lake's)
      if(!bad && it >= 8) break; }
    if(HT0) for(let v = 0; v < n; v++) HT0[v] += HT[v] - H1[v]; }
  { let todo = null; for(let it = 0; it < 3; it++){ const two = [], S = FZ.seg, next = new Set(); for(const C of chains) for(let i = 0; i + 1 < C.p.length; i++) two.push([C.p[i], C.p[i + 1]]);      // last, wherever the ground still shows through the strip (a bed too steep or too tight for the 7.5 m ground to follow), the ice comes up over it
    for(let i = 0; i < S.length / 8; i++){ if(todo && !todo.has(i)) continue; const o = i * 8, ax = S[o], az = S[o + 1], dx = S[o + 2] - ax, dz = S[o + 3] - az, l = Math.hypot(dx, dz) || 1, w = Math.max(0, S[o + 6] - FZ_EDGE), nx = -dz / l, nz = dx / l, H = own(ax + dx / 2, az + dz / 2) ? groundAt : baseHeight; let ex = 0;
      for(let t = 0; t <= l; t += .25) for(const f of [-1, -.5, 0, .5, 1]){ const x = ax + dx * t / l + nx * f * w, z = az + dz * t / l + nz * f * w; ex = Math.max(ex, H(x, z) + .03 - (S[o + 4] + (S[o + 5] - S[o + 4]) * t / l)); }
      if(ex > 0){ next.add(i - 1).add(i).add(i + 1); for(const p of two[i]){ const q = p.ref || p; q.up = Math.max(q.up || 0, ex + .01); } } }
    if(!next.size) break; todo = next; for(const C of chains) for(const p of C.p) if(p.up){ p.L += p.up; p.up = 0; } follow(); normals(); FZ = build(); } }
  fzAprons(chains, true);
  if(BAKING){ const u = fzPack(H, pre); fetch('bake', {method:'POST', body:u}).then(r => r.text()).then(t => { window.__baked = t; document.title = 'baked: ' + t; console.log('baked:', t); }, e => { window.__baked = 'failed: ' + e; }); }
  fzThaw(W);
}
function fzThaw(W){
  // 4. no open water left: the map's water cells and the open bits in the gully's and the pond's ground are snow now (the trees still keep off them)
  const n = NC * NR; for(let k = 0; k < n; k++) if(W[k]) SURF[k] = POWDER;
  if(CREEK){ const A = CREEK.ss || CREEK.surf; for(let q = 0; q < A.length; q++) if(A[q] === WATER && creekSD(CREEK.C, CREEK.x0 + q % CREEK.nx, CREEK.y0 + Math.floor(q / CREEK.nx))[0] > CREEK.sIce) A[q] = POWDER; }
  if(POND) for(let q = 0; q < POND.surf.length; q++) if(POND.surf[q] === WATER) POND.surf[q] = POWDER;
  FZC = W;
}
function buildIce(){      // the strips drawn, three across and level: black ice in streaks down the middle, dusted grey, drifted white to the banks
  if(!FZ) return; const per = new Map(), BLK = [.19, .26, .3], DST = [.64, .72, .8], DRF = [.87, .9, .95];
  const SN = [.94, .96, 1], bank = (d, p, hw, sg) => { const A = (sg > 0 ? p.ba : p.bb) / 4; if(!A) return null; const x = p.x + p.nx * sg * (hw + A), z = p.z + p.nz * sg * (hw + A), mx = p.x + p.nx * sg * (hw + A / 2), mz = p.z + p.nz * sg * (hw + A / 2);
    const nn = normalAt(x, z), st = vnoise(x / 5 + z / 9, z / 1.4 + x / 6) - .5; d.v.push(x, groundAt(x, z) + .03, z, ...nn, SN[0] + .015 * st, SN[1] + .015 * st, SN[2], 0); d.n++; return {k:d.n - 1, show:apronAt(mx, mz) > baseHeight(mx, mz) + .02}; };      // (show: it stands over the ground, else it's under it)
  const emit = (d, p, hw) => { for(const o of [-hw, 0, hw]){ const x = p.x + p.nx * o, z = p.z + p.nz * o, edge = Math.abs(o) === hw, y = edge ? Math.min(p.L + .04, Math.max(groundAt(x, z) + .03, p.L - FZ_EDGE * FZ_TAPER)) : p.L + .04;
      const st = vnoise(x / 5 + z / 9, z / 1.4 + x / 6) - .5, bl = smooth(.45, .65, vnoise(x / 4.5, z / 4.5) + .25 * st), dr = Math.max(edge ? .85 : 0, smooth(.5, .72, vnoise(x / 9 + 4, z / 9 - 2)));
      const c = mix3(mix3(DST, BLK, bl), DRF, dr); d.v.push(x, y, z, ...p.n, c[0] + .025 * st, c[1] + .025 * st, c[2] + .035 * st, 0); } d.n += 3; };
  FZ.chains.forEach((C, ci) => { const P = C.p;
    for(let i = 0; i + 1 < P.length; i++){ const ch = chunkAt((P[i].x + P[i + 1].x) / 2, (P[i].z + P[i + 1].z) / 2); let d = per.get(ch); if(!d) per.set(ch, d = {v:[], i:[], n:0, m:new Map()});
      const vi = j => { const key = ci * 1e5 + j; let o = d.m.get(key); if(o === undefined){ o = {c:d.n}; d.m.set(key, o); emit(d, P[j], P[j].hw || C.hw); o.r = bank(d, P[j], P[j].hw || C.hw, 1); o.l = bank(d, P[j], P[j].hw || C.hw, -1); } return o; }, a = vi(i), b = vi(i + 1), A = a.c, B = b.c;
      for(let c = 0; c < 2; c++) d.i.push(A + c, B + c, B + c + 1, A + c, B + c + 1, A + c + 1);
      if(a.l && b.l && (a.l.show || b.l.show)) d.i.push(a.l.k, b.l.k, B, a.l.k, B, A); if(a.r && b.r && (a.r.show || b.r.show)) d.i.push(A + 2, B + 2, b.r.k, A + 2, b.r.k, a.r.k); } });
  for(const [ch, d] of per){ const vao = gl.createVertexArray(), b = gl.createBuffer(), e = gl.createBuffer(), big = d.n > 65535; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d.v), gl.STATIC_DRAW);
    for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, big ? new Uint32Array(d.i) : new Uint16Array(d.i), gl.STATIC_DRAW); gl.bindVertexArray(null);
    ch.ice = {vao, n:d.i.length, type:big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT}; }
}
function baseHeight(x, z){      // exactly the triangle that is drawn there (up close), so the sled never floats or sinks
  const [fx, fz, k] = cellAt(x, z), h00 = HT[k], h10 = HT[k + 1], h01 = HT[k + NC], h11 = HT[k + NC + 1];
  return fx > fz ? h00 + (h10 - h00) * fx + (h11 - h10) * fz : h00 + (h11 - h01) * fx + (h01 - h00) * fz;
}
function baseNormal(x, z){
  const [fx, fz, k] = cellAt(x, z), h00 = HT[k], h10 = HT[k + 1], h01 = HT[k + NC], h11 = HT[k + NC + 1];
  return fx > fz ? norm([-(h10 - h00), CELL, -(h11 - h10)]) : norm([-(h11 - h01), CELL, -(h01 - h00)]);
}
const surfaceAt = (x, z) => BRCELL && bridgeAt(x, z) ? TRAIL : HILL && hillIn(x, z) ? hillSurf(x, z) : FZ && onIce(x, z) ? ICE : CREEK && inCreek(x, z) ? (CREEK.ss || CREEK.surf)[creekCell(x, z)] : POND && inPond(x, z) ? POND.surf[pondCell(x, z)] : STUNT && inStunt(x, z) ? STUNT.surf[stuntCell(x, z)] : SURF[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)];

// ---- Summer water (?season=summer): the lake (surface 2) is open water as well as the creeks (3). DEPTH holds how deep the water is in each
// cell, in cm: the creeks by how wide they are (35-90 cm), the lake shelving from 60 cm at its edge to 2.5 m, and a gravel ford, 15 cm deep,
// wherever a survey line or an old trail crosses a creek (FORDS). The routes cross every creek on a bridge, so they need no ford.
let DEPTH = null; const FORDS = [];
function loadWater(){
  const n = NC * NR, cellOf = (x, y) => clamp(Math.round((-y - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1); DEPTH = new Uint8Array(n);
  for(const c of VJ.creeks || []){ const d = clamp(Math.round(25 + 9 * c.width), 35, 90);
    for(const p of c.points){ const k = cellOf(p[0], p[1]); for(const o of [0, 1, -1, NC, -NC, NC + 1, NC - 1, 1 - NC, -1 - NC]){ const q = k + o; if(q >= 0 && q < n && SURF[q] === WATER && !DEPTH[q]) DEPTH[q] = d; } } }
  for(let q = 0; q < n; q++) if(SURF[q] === WATER && !DEPTH[q]) DEPTH[q] = 50;
  let ring = []; for(let q = 0; q < n; q++) if(SURF[q] === ICE && [1, -1, NC, -NC].some(o => SURF[q + o] !== ICE)){ DEPTH[q] = 60; ring.push(q); }
  for(let d = 120; ring.length; d = Math.min(250, d + 60)){ const next = []; for(const q of ring) for(const o of [1, -1, NC, -NC]){ const r = q + o; if(SURF[r] === ICE && !DEPTH[r]){ DEPTH[r] = d; next.push(r); } } ring = next; }
  for(const l of [...(VJ.clearings?.survey || []), ...(VJ.clearings?.oldtrails || [])]){ const p = l.points; let last = null;
    for(let i = 0; i + 1 < p.length; i++){ const L = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) || 1;
      for(let t = 0; t <= L; t += 2){ const x = mix(p[i][0], p[i + 1][0], t / L), y = mix(p[i][1], p[i + 1][1], t / L), k = cellOf(x, y); if(SURF[k] !== WATER) continue;
        for(const o of [0, 1, -1, NC, -NC]) if(SURF[k + o] === WATER) DEPTH[k + o] = 15;
        if(!last || Math.hypot(x - last[0], y - last[1]) > 30){ FORDS.push({name:l.name, x:Math.round(x), y:Math.round(y)}); last = [x, y]; } } } }
}
function waterDepth(x, z){      // metres of water at a point (summer): 0 on dry ground and on a bridge
  if(!DEPTH || BRCELL && bridgeAt(x, z) || STUNT && inStunt(x, z)) return 0;
  if(CREEK && inCreek(x, z)) return CREEK.wd ? CREEK.wd[creekCell(x, z)] : 0;      // the remote creek's gully: its own (creekSummer)
  if(POND?.wd && inPond(x, z)) return POND.wd[pondCell(x, z)];      // the hidden pond's own water
  return DEPTH[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)] / 100;
}
// the surface for riding in summer: water too deep to drive through reads as WATER (the lake too), a ford's gravel bar as TRAIL
function wetSurface(x, z){ const sf = surfaceAt(x, z); if(sf !== ICE && sf !== WATER || CREEK && inCreek(x, z)) return sf; const d = waterDepth(x, z); return d > .3 ? WATER : d > 0 ? TRAIL : sf; }
// The fords in summer: the creek's V where a line crosses it is too steep for a quad (banks of 25-30 deg at the bottom). Round each one
// off in the 7.5 m ground itself, so what's drawn and what's ridden stay the same: within 45 m of a ford, neighbouring heights are drawn
// together (the bank let down, the bed built up into a gravel bar) until no slope is over about 13 deg, then the bottom is rounded.
// Summer only; in winter the ford is under snow and the ground is left exactly as it was
function shapeFords(){
  const R = 6, LIM = 1.2, P = [...(VJ.clearings?.survey || []), ...(VJ.clearings?.oldtrails || [])];
  for(const f of FORDS){ const x = f.x, z = -f.y; let bd = 1e9;      // which way the line crosses: for testing, and for anyone riding it
    for(const l of P) if(l.name === f.name) for(let i = 0; i + 1 < l.points.length; i++){ const a = l.points[i], b = l.points[i + 1], [d, t] = segD(x, z, a[0], -a[1], b[0], -b[1]); if(d < bd){ bd = d; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; f.dx = (b[0] - a[0]) / L; f.dz = -(b[1] - a[1]) / L; f.px = mix(a[0], b[0], t); f.pz = -mix(a[1], b[1], t); } }
    if(CREEK && inCreek(x, z) || POND && inPond(x, z)) continue;      // the remote creek's gully (and the pond) have their own ground: left alone
    // the gravel bar as wide as the line's clearing and then some: every bit of creek within 11 m of the line, 32 m either way of the ford
    if(f.dx !== undefined) for(let dj = -6; dj <= 6; dj++) for(let di = -6; di <= 6; di++){ const i = Math.round((f.px - X0) / CELL) + di, j = Math.round((f.pz - Z0) / CELL) + dj, k = j * NC + i, cx = X0 + i * CELL - f.px, cz = Z0 + j * CELL - f.pz;
      if(SURF[k] === WATER && Math.abs(cx * f.dz - cz * f.dx) <= 11 && Math.abs(cx * f.dx + cz * f.dz) <= 32) DEPTH[k] = 15; }
    const ci = Math.round(((f.px ?? x) - X0) / CELL), cj = Math.round(((f.pz ?? z) - Z0) / CELL), cells = [], W = new Map();
    for(let dj = -R; dj <= R; dj++) for(let di = -R; di <= R; di++){ const i = ci + di, j = cj + dj; if(i < 1 || j < 1 || i >= NC - 1 || j >= NR - 1) continue; const w = smooth(R, 2.5, Math.hypot(di, dj)); if(w > 0){ cells.push(j * NC + i); W.set(j * NC + i, w); } }
    const pairs = []; for(const k of cells) for(const [o, lim] of [[1, LIM], [NC, LIM], [NC + 1, LIM * 1.41], [NC - 1, LIM * 1.41]]) if(W.has(k + o)) pairs.push([k, k + o, lim, Math.min(W.get(k), W.get(k + o))]);
    for(let it = 0; it < 150; it++) for(const [a, b, lim, w] of pairs){ const d = HT[a] - HT[b], ex = Math.abs(d) - lim; if(ex <= 0) continue; const m = ex * .5 * w * Math.sign(d); HT[a] -= m; HT[b] += m; }
    for(let it = 0; it < 2; it++){ const nh = new Map(); for(const k of cells){ const w = W.get(k) * .5; nh.set(k, HT[k] * (1 - w) + w * (HT[k - 1] + HT[k + 1] + HT[k - NC] + HT[k + NC]) / 4); } for(const [k, h] of nh) HT[k] = h; }      // and the bottom rounded
  }
}
// the lake as one sheet of water at a level, so its shore follows the ground; the creeks as running water down their beds, near you only
let LAKEM = null;
function buildSummerWater(){
  let L = 0, nL = 0; for(let k = 0; k < NC * NR; k++) if(SURF[k] === ICE){ L += HT[k]; nL++; }
  if(nL){ const m = new Mesh(), lv = L / nL + .12, col = p => { const v = vnoise(p[0] / 6, p[2] / 6) - .5; return [ICEC[0] + .03 * v, ICEC[1] + .04 * v, ICEC[2] + .05 * v]; };
    for(let j = 0; j + 1 < NR; j++) for(let i = 0; i + 1 < NC; i++){ const k = j * NC + i; if(SURF[k] !== ICE && SURF[k + 1] !== ICE && SURF[k + NC] !== ICE && SURF[k + NC + 1] !== ICE) continue;
      const x = X0 + i * CELL, z = Z0 + j * CELL; m.quad([x, lv, z], [x + CELL, lv, z], [x + CELL, lv, z + CELL], [x, lv, z + CELL], col, {dir:[0, 1, 0]}); }
    LAKEM = m.upload(); }
  const per = new Map(), cellOf = (x, z) => clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1);
  for(const c of VJ.creeks || []){
    const P = c.points, pts = [], hw = Math.max(1.3, c.width / 2);
    for(let i = 0; i + 1 < P.length; i++){ const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); for(let k = 0; k < n; k++) pts.push([mix(a[0], b[0], k / n), -mix(a[1], b[1], k / n), mix(a[2], b[2], k / n)]); }
    const e = P[P.length - 1]; pts.push([e[0], -e[1], e[2]]);
    const lvl = pts.map(p => Math.max(p[2] + .3, baseHeight(p[0], p[1]) + .06));      // level across the bed, so the banks cut its edges
    for(let i = 0; i + 1 < pts.length; i++){
      const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, sx = -dz / l * hw, sz = dx / l * hw;
      if(CREEK && (inCreek(a[0], a[1]) || inCreek(b[0], b[1])) || POND && (inPond(a[0], a[1]) || inPond(b[0], b[1]))) continue;
      const ch = chunkAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if(!per.has(ch)) per.set(ch, []); const d = per.get(ch);
      const V = (x, z, h) => { const v = vnoise(x / 4, z / 4) - .5, c = DEPTH[cellOf(x, z)] === 15 ? [.42, .5, .47] : [WATERC[0] + .04 * v, WATERC[1] + .05 * v, WATERC[2] + .05 * v]; d.push(x, h, z, 0, 1, 0, ...c, 0); };
      V(a[0] - sx, a[1] - sz, lvl[i]); V(b[0] + sx, b[1] + sz, lvl[i + 1]); V(b[0] - sx, b[1] - sz, lvl[i + 1]); V(a[0] - sx, a[1] - sz, lvl[i]); V(a[0] + sx, a[1] + sz, lvl[i]); V(b[0] + sx, b[1] + sz, lvl[i + 1]);
    }
  }
  for(const [ch, d] of per){ const a = new Float32Array(d), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
    gl.bindVertexArray(null); ch.water = {vao, n:a.length / 10}; }
}

// The routes (rideable versions, valley.json): R puts you back on the nearest one, facing along it.
const TRAILPTS = [];
function loadRoutes(){
  for(const [name, r] of Object.entries(VJ.routes)){ const p = r.points;
    for(let i = 0; i < p.length; i++){ const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dz = -(b[1] - a[1]), l = Math.hypot(dx, dz) || 1;
      TRAILPTS.push({x:p[i][0], z:-p[i][1], dx:dx / l, dz:dz / l, name}); } }
}
// ---- The stunt park (valley.json 'stunt', laid out by tools/build_world.py): a winding track like a homemade MX track, cut through the
// forest south-east of the cabin by one person with a dozer, so the trees stand right up to it and in the infield. Tabletops, doubles,
// a big gap, whoops, rollers, a step-up, a log hop and braking bumps; every tight turn is banked on its outside. It lies over the 7.5 m
// ground as its own 1 m grid of triangles: the sled rides exactly what is drawn, and the track is packed.
let STUNT = null;
function stuntLine(P){      // a closed smooth curve through P, every metre along it: [s, x, y, tangent x, tangent y, curvature (+ turning left)]
  const n = P.length, raw = [];
  for(let i = 0; i < n; i++){ const p0 = P[(i + n - 1) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    for(let k = 0; k < 24; k++){ const t = k / 24, t2 = t * t, t3 = t2 * t; raw.push([0, 1].map(c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3))); } }
  const N = raw.length, acc = [0]; for(let i = 0; i < N; i++){ const a = raw[i], b = raw[(i + 1) % N]; acc.push(acc[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const len = acc[N], pts = []; let j = 0;
  for(let s = 0; s < len - .5; s += 1){ while(acc[j + 1] < s) j++; const a = raw[j], b = raw[(j + 1) % N], t = (s - acc[j]) / (acc[j + 1] - acc[j]); pts.push([s, mix(a[0], b[0], t), mix(a[1], b[1], t)]); }
  const M = pts.length, at = i => pts[(i + M) % M], ang = [];
  for(let i = 0; i < M; i++){ const a = at(i - 1), b = at(i + 1), l = Math.hypot(b[1] - a[1], b[2] - a[2]); pts[i].push((b[1] - a[1]) / l, (b[2] - a[2]) / l); ang.push(Math.atan2(b[2] - a[2], b[1] - a[1])); }
  const turn = (i, k) => { let d = ang[(i + k + M) % M] - ang[(i - k + M) % M]; while(d > Math.PI) d -= 2 * Math.PI; while(d < -Math.PI) d += 2 * Math.PI; return d / (2 * k); };
  for(let i = 0; i < M; i++) pts[i].push(turn(i, 4));
  return {pts, len};
}
function stuntShape(S, s, d, k){      // how high the snow is built up, s metres along the track and d metres right of its middle, on a turn of curvature k
  const w = S.width / 2, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, side = 1 - sm(w, w + 2.5, Math.abs(d)); let h = 0;
  for(const F of S.features){ const q = F.s;
    if(F.type === 'table') h += F.h * sm(q[0], q[1], s) * (1 - sm(q[2], q[3], s)) * side;
    else if(F.type === 'kicker'){ if(s >= q[0] && s <= q[1]) h += F.h * ((s - q[0]) / (q[1] - q[0])) ** 2 * side; else if(s > q[1] && s < q[1] + 1.2) h += F.h * (1 - (s - q[1]) / 1.2) * side; }      // curved face, steep back
    else if(F.type === 'landing'){ if(s >= q[0] && s <= q[2]) h += F.h * (s < q[1] ? (s - q[0]) / (q[1] - q[0]) : 1 - sm(q[1], q[2], s)) * side; }
    else if(F.type === 'whoops' || F.type === 'chop'){ if(s >= q[0] && s <= q[1]) h += F.h * Math.sin(Math.PI * F.n * (s - q[0]) / (q[1] - q[0])) ** 2 * side; }
    else if(F.type === 'logs') for(const c of q){ const u = (s - c) / .17; if(Math.abs(u) < 1) h += F.h * Math.sqrt(1 - u * u) * (Math.abs(d) < w + .3 ? 1 : 0); }      // round logs laid across
  }
  const R = 1 / Math.max(Math.abs(k), 1e-4), hb = 1.7 * clamp((24 - R) / 12, 0, 1), o = k > 0 ? d : -d;      // banked on the outside of the turn
  if(hb > 0) h += hb * (o <= w ? clamp((o + w) / (2 * w), 0, 1) ** 2 : 1 - sm(w, w + 4, o));
  return h;
}
function buildStunt(){
  const S = VJ.stunt; if(!S?.points) return; const [bx0, by0, bx1, by1] = S.box, nx = bx1 - bx0 + 1, ny = by1 - by0 + 1, w = S.width / 2;
  const {pts, len} = stuntLine(S.points), M = pts.length;
  const H = new Float32Array(nx * ny), surf = new Uint8Array(nx * ny), lift = new Float32Array(nx * ny), clear = new Uint8Array(nx * ny);
  for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++){
    const x = bx0 + i, y = by0 + j, e = q => (q[1] - x) ** 2 + (q[2] - y) ** 2; let bi = 0;
    for(let m = 0; m < M; m += 4) if(e(pts[m]) < e(pts[bi])) bi = m;
    for(let m = bi - 4; m <= bi + 4; m++){ const c = (m + M) % M; if(e(pts[c]) < e(pts[bi])) bi = c; }
    const b = pts[bi], ox = x - b[1], oy = y - b[2], s = (b[0] + ox * b[3] + oy * b[4] + len) % len, d = ox * b[4] - oy * b[3], k = j * nx + i;
    lift[k] = stuntShape(S, s, d, b[5]); H[k] = baseHeight(x, -y) + lift[k] + .03; surf[k] = Math.abs(d) < w + 1 || routeGap(x, -y) < .5 ? TRAIL : POWDER;      // the lane in stays packed clear[k] = Math.abs(d) < w + 2.2 || lift[k] > .05 ? 1 : 0;
  }
  STUNT = {x0:bx0, y0:by0, nx, ny, H, surf, clear, len, pts, S};
  for(let m = 0; m < M; m += 4){ const [, x, y, dx, dy] = pts[m]; TRAILPTS.push({x, z:-y, dx, dz:-dy, name:'stunt'}); }      // one of the places R puts you back on
  // what's drawn: every metre square that is built up or packed, in the ground's own vertex layout
  const d = [], nrm = (i, j) => { const h = (a, b) => H[clamp(b, 0, ny - 1) * nx + clamp(a, 0, nx - 1)]; return norm([h(i - 1, j) - h(i + 1, j), 2, h(i, j + 1) - h(i, j - 1)]); };
  const V = (i, j) => { const k = j * nx + i, x = bx0 + i, y = by0 + j, n = nrm(i, j), v = vnoise(x / 3, y / 3) * .04, c = surf[k] === TRAIL || SUMMER && lift[k] > .05 ? [PACKEDC[0] - v, PACKEDC[1] - v, PACKEDC[2] - v * .5] : SUMMER ? groundColour(clamp(Math.round((-y - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1), n[1], x, -y) : SNOWC; d.push(x, H[k], -y, ...n, ...c, 0); };      // summer: dirt on the track and its jumps, the ground's own grass beside it
  for(let j = 0; j + 1 < ny; j++) for(let i = 0; i + 1 < nx; i++){
    const ks = [j * nx + i, j * nx + i + 1, (j + 1) * nx + i, (j + 1) * nx + i + 1]; if(!ks.some(k => lift[k] > .005 || surf[k] === TRAIL)) continue;
    V(i, j); V(i + 1, j); V(i + 1, j + 1); V(i, j); V(i + 1, j + 1); V(i, j + 1);      // split along the same diagonal as stuntHeight
  }
  const a = new Float32Array(d), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
  gl.bindVertexArray(null); STUNT.mesh = {vao, n:a.length / 10};
  // the cheap homemade bits: old tyres half sunk along the outside of the tight turns, the logs of the log hop, and a plank sign over the start
  const m = new Mesh(), TYRE = [.07, .07, .08], ROT = [.36, .27, .19], at = (s, o) => { const p = pts[Math.round(s) % M]; return [p[1] + p[4] * o, p[2] - p[3] * o]; };
  for(let s = 0; s < len; s += 1.7){ const p = pts[Math.round(s) % M]; if(Math.abs(p[5]) < 1 / 11) continue; const [x, y] = at(s, (p[5] > 0 ? 1 : -1) * (w + .35)), g = heightAt(x, -y);
    m.box(x - .32, g - .1, -y - .32, x + .32, g + .38, -y + .32, TYRE); }
  // orange cones down both edges: the line you mustn't cross on a timed lap (none across the mouth of the lane in, nor on another stretch of track)
  const lane = VJ.routes.stunt_lane?.points.at(-1), ORANGE = [.95, .4, .07];
  for(let s = 0; s < len; s += 5) for(const side of [-1, 1]){ const [x, y] = at(s, side * (w + 1.2)); if(lane && Math.hypot(x - lane[0], y - lane[1]) < 8) continue;
    const k = clamp(Math.round(y - by0), 0, ny - 1) * nx + clamp(Math.round(x - bx0), 0, nx - 1); if(surf[k] === TRAIL) continue; cone(m, x, heightAt(x, -y) - .03, y, ORANGE); }
  for(const F of S.features) if(F.type === 'logs') for(const c of F.s){ const A = at(c, -w - .4), B = at(c, w + .4), g = baseHeight((A[0] + B[0]) / 2, -(A[1] + B[1]) / 2) + .03;
    m.beam([A[0], g + F.h * .55, -A[1]], [B[0], g + F.h * .55, -B[1]], F.h * 1.25, F.h * 1.25, ROT); }      // a little proud of its snow bump, so it shows whole
  { const A = at(20, w + 1), B = at(20, -w - 1), g = Math.min(heightAt(A[0], -A[1]), heightAt(B[0], -B[1]));
    for(const [px, py] of [A, B]) m.box(px - .1, g - .1, -py - .1, px + .1, g + 3.4, -py + .1, ROT);
    m.beam([A[0], g + 3.05, -A[1]], [B[0], g + 3.05, -B[1]], .08, .45, BOARD); }
  STUNT.props = m.upload();
}
const inStunt = (x, z) => x >= STUNT.x0 && x <= STUNT.x0 + STUNT.nx - 1.001 && -z >= STUNT.y0 && -z <= STUNT.y0 + STUNT.ny - 1.001;
const stuntCell = (x, z) => clamp(Math.round(-z - STUNT.y0), 0, STUNT.ny - 1) * STUNT.nx + clamp(Math.round(x - STUNT.x0), 0, STUNT.nx - 1);
function stuntTri(x, z){ const gx = x - STUNT.x0, gy = -z - STUNT.y0, i = Math.floor(gx), j = Math.floor(gy), k = j * STUNT.nx + i, H = STUNT.H; return [gx - i, gy - j, H[k], H[k + 1], H[k + STUNT.nx], H[k + STUNT.nx + 1]]; }
function stuntHeight(x, z){ const [fx, fy, h00, h10, h01, h11] = stuntTri(x, z); return fx > fy ? h00 + (h10 - h00) * fx + (h11 - h10) * fy : h00 + (h11 - h01) * fx + (h01 - h00) * fy; }
function stuntNormal(x, z){ const [fx, fy, h00, h10, h01, h11] = stuntTri(x, z); return fx > fy ? norm([-(h10 - h00), 1, h11 - h10]) : norm([-(h11 - h01), 1, h01 - h00]); }      // y here is north, so -z: the slope's sign flips
function nearTrail(x, z){ let best = 1e18, bi = 0; TRAILPTS.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if(d < best){ best = d; bi = i; } }); return {i:bi, d:Math.sqrt(best)}; }
// ---- The frozen creek and the falls: far up in the north-east, in the steep V of valley.json creek 1, well over a kilometre from any road.
// An old trail half grown in leaves the lookout trail and winds through the timber to it, then comes down a bench cut across the south
// bank onto the ice. From there it's a long, gentle ride up the frozen creek to a spruce that has come down across it (the sled stops
// there; on foot you climb over), then a flat, wide run-up, then a short steep chute of bare ice you only get up with speed, and at the
// top a round bowl with the falls frozen into columns over a small frozen pool.
// The gully is one welded mesh of big irregular triangles laid over the 7.5 m ground (the ground under it let down out of sight) and sewn
// to it on untouched ground, and it's what you stand on, too. Its sides go up in steps: a ramp of ice off the floor, a band of steep rock to
// a corniced lip, then a snowy bank with trees that steepens into the valley's sides. The rock is solid (a fence of distance field along
// it), and nothing gets to the top of it: below the tree the banks are too steep to get up, and a few metres back from the lip all round
// young spruce stand as close as a hedge, so from the hillside you can't get through to the edge.
// s is metres down the creek from `near` (a point of the creek's line well above the falls), d metres to the left of it looking downstream
// (map axes), e how far outside the floor. The floor's heights are above its height at the choke (set from the creek's bed when built).
const FALLS = {near:[1975.2, 2742.5], sChoke:338, sRun:296, sTop:285, fChoke:0, fRun:.4, fTop:2.8, bowl:{s:270.5, R:11.5}, pool:{s:265.5, R:5.2},
  wA:2.6, wChoke:2.4, wRun:3.5, wChute:2.4, eI:1.6, hI:.9, up:.62, slot:{s:337, d:.25, w:1}, skateSlip:5, fine:.25,
  cut:3, wander:2.4, sIce:490, bankK:1.2, ramp:{m:[1465, 2688], b:[1503, 2711.3]}, deep:1.25, fordK:.2};      // summer: the pool's extra depth, the slope of the ford's far bank
// The old trail to the falls (map axes, every 10 m): off the lookout trail and away north-east through the timber, a narrow gap half grown
// in, over two little creeks on the snow and on to the top of the bench down to the ice (FALLS.ramp). Unpacked; trees are kept off it like
// the other old trails, and where it crosses the creeks they're snowed over
const FALLS_TRAIL = [
  [574.6, 2127.5], [581.2, 2135], [588.3, 2142.1], [596.2, 2148.3], [604.7, 2153.8], [613.1, 2158.7], [621.3, 2162.6], [629.5, 2165.2],
  [638.4, 2167.3], [647.8, 2170.6], [656.6, 2174.7], [665.7, 2178.6], [675.4, 2182], [685.4, 2185.3], [695.4, 2188.2], [705.4, 2190.3],
  [715.4, 2191.5], [725.4, 2191.6], [735.4, 2190.7], [745.4, 2189.1], [755.4, 2187.2], [765.4, 2185.2], [775.4, 2183.7], [785.4, 2182.8],
  [795.4, 2182.8], [805.2, 2184.2], [814.1, 2188], [821.5, 2194.2], [828.3, 2201.2], [835.1, 2208.4], [842.5, 2215.1], [850.5, 2221.2],
  [859.1, 2226.8], [868, 2232], [877.1, 2237], [886, 2242.3], [894.5, 2248], [902.2, 2254.3], [909.2, 2261.5], [915.4, 2269.4], [920.9, 2278],
  [926.1, 2287.1], [931, 2296.2], [936.2, 2305.2], [942.1, 2313.7], [949, 2321.3], [956.8, 2327.8], [965, 2333.4], [973.2, 2338.8], [981.3, 2344.6],
  [989.2, 2350.8], [996.7, 2357.4], [1004, 2364.4], [1011.4, 2371.3], [1020, 2377.4], [1030.1, 2381.6], [1040.5, 2383.9], [1050.7, 2385.4],
  [1060.7, 2386.1], [1070.7, 2385.8], [1080.7, 2384.5], [1090.6, 2382.2], [1100.5, 2379.6], [1110.9, 2378.5], [1121.8, 2380.4], [1131.9, 2384.9],
  [1140.6, 2390.4], [1148.2, 2396.3], [1155.2, 2401.9], [1162.7, 2407.5], [1170.9, 2413.9], [1178.4, 2421.7], [1184.9, 2429.9], [1191.1, 2437.9],
  [1197.7, 2445.5], [1204.8, 2452.6], [1212.3, 2459.2], [1220.1, 2465.5], [1227.9, 2471.9], [1235.5, 2478.4], [1242.6, 2485.5], [1249.1, 2493.1],
  [1255.1, 2501.3], [1260.5, 2509.9], [1265.7, 2518.9], [1270.9, 2527.9], [1276.3, 2536.6], [1282.4, 2544.7], [1289.1, 2552.1], [1296.7, 2558.6],
  [1305.1, 2564.5], [1314.2, 2569.7], [1323.9, 2574.2], [1333.7, 2578], [1343.3, 2581.9], [1352.4, 2586.9], [1360.6, 2593.1], [1367.9, 2600.1],
  [1374.4, 2607.7], [1380.7, 2615.6], [1386.9, 2623.6], [1393.3, 2631.2], [1400.5, 2638], [1408.9, 2643.3], [1417.9, 2647.5], [1426.5, 2652.8],
  [1434.1, 2659.5], [1437.5, 2662.5]];
function fallsTrail(){
  const T = [...FALLS_TRAIL, FALLS.ramp.m, FALLS.ramp.b], c = VJ.clearings ||= {}; (c.oldtrails ||= []).push({name:'Old trail to the falls', kind:'old trail', points:T, width:2.5}); if(SUMMER) return;      // in summer it fords them
  for(let i = 0; i + 1 < T.length; i++){ const [ax, ay] = T[i], [bx, by] = T[i + 1], L = Math.hypot(bx - ax, by - ay);
    for(let t = 0; t <= L; t += 2) for(let o = -6; o <= 6; o += 2){ const x = mix(ax, bx, t / L) - (by - ay) / L * o, y = mix(ay, by, t / L) + (bx - ax) / L * o, q = clamp(Math.round((-y - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1); if(SURF[q] === WATER) SURF[q] = POWDER; } }
}
let CREEK = null;
function creekLine(P){      // the creek's centre line every half metre, smoothed: [s, x, y, tangent x, tangent y] (map axes, downstream)
  const raw = []; let s = 0;
  for(let i = 0; i + 1 < P.length; i++){ const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for(let t = 0; t < L; t += .5) raw.push([s + t, mix(a[0], b[0], t / L), mix(a[1], b[1], t / L)]); s += L; }
  raw.push([s, P.at(-1)[0], P.at(-1)[1]]);
  for(let pass = 0; pass < 3; pass++){ const c = raw.map(p => p.slice()); for(let i = 0; i < raw.length; i++){ let x = 0, y = 0; for(let k = -10; k <= 10; k++){ const q = c[clamp(i + k, 0, raw.length - 1)]; x += q[1]; y += q[2]; } raw[i][1] = x / 21; raw[i][2] = y / 21; } }
  for(let i = 0; i < raw.length; i++){ const a = raw[Math.max(0, i - 1)], b = raw[Math.min(raw.length - 1, i + 1)], l = Math.hypot(b[1] - a[1], b[2] - a[2]) || 1; raw[i].push((b[1] - a[1]) / l, (b[2] - a[2]) / l); }
  return raw;
}
function creekSD(C, x, y){      // s and d of a point (map axes)
  let bi = 0, be = 1e18; for(let i = 0; i < C.length; i += 6){ const e = (C[i][1] - x) ** 2 + (C[i][2] - y) ** 2; if(e < be){ be = e; bi = i; } }
  for(let i = Math.max(0, bi - 6); i <= Math.min(C.length - 1, bi + 6); i++){ const e = (C[i][1] - x) ** 2 + (C[i][2] - y) ** 2; if(e < be){ be = e; bi = i; } }
  const c = C[bi], ox = x - c[1], oy = y - c[2]; return [c[0] + ox * c[3] + oy * c[4], -ox * c[4] + oy * c[3]];
}
function creekPoint(C, s, d){ const c = C[clamp(Math.round(s / .5), 0, C.length - 1)], t = s - c[0]; return [c[1] + c[3] * t - c[4] * d, c[2] + c[4] * t + c[3] * d]; }
function buildCreek(){
  const F = FALLS, cr = VJ.creeks?.find(c => c.points.some(p => Math.hypot(p[0] - F.near[0], p[1] - F.near[1]) < 1)); if(!cr) return;
  // the creek's line from `near` down, wandering a little from side to side through the gully (the valley's own line runs dead straight)
  const i0 = cr.points.findIndex(p => Math.hypot(p[0] - F.near[0], p[1] - F.near[1]) < 1); let acc = 0;
  const P = cr.points.slice(i0).map((p, i, A) => { if(i) acc += Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]); const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const o = F.wander * Math.sin(acc / 12 + .7) * smooth(120, 170, acc) * smooth(470, 420, acc); return [p[0] - (b[1] - a[1]) / l * o, p[1] + (b[0] - a[0]) / l * o, p[2]]; });
  const C = creekLine(P), tanAt = s => C[clamp(Math.round(s / .5), 0, C.length - 1)];
  { const C0 = creekLine(cr.points), sB = C0[clamp(Math.round(cr.points.slice(0, i0 + 1).reduce((a, p, i, A) => i ? a + Math.hypot(p[0] - A[i - 1][0], p[1] - A[i - 1][1]) : 0, 0) / .5), 0, C0.length - 1)][0] + F.bowl.s;
    let ax = 1e9, bx = -1e9, ay = 1e9, by = -1e9; for(const c of C0) if(c[0] < sB){ ax = Math.min(ax, c[1]); bx = Math.max(bx, c[1]); ay = Math.min(ay, c[2]); by = Math.max(by, c[2]); }      // above the falls the creek is frozen and snowed over, right up to its source
    for(let J = 0; J < NR; J++){ const y = -(Z0 + J * CELL); if(y < ay - 12 || y > by + 12) continue; for(let I = 0; I < NC; I++){ const q = J * NC + I, x = X0 + I * CELL; if(SURF[q] !== WATER || x < ax - 12 || x > bx + 12) continue; const [s, d] = creekSD(C0, x, y); if(!SUMMER && s < sB - 1 && Math.abs(d) < 9) SURF[q] = POWDER; } } }      // (in summer it runs, on into the falls)
  const bedAt = s => { let a = 0; for(let i = 0; i + 1 < P.length; i++){ const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); if(s <= a + L) return mix(P[i][2], P[i + 1][2], (s - a) / L); a += L; } return P.at(-1)[2]; };
  { const dz = bedAt(F.sChoke) - F.cut - F.fChoke; F.fChoke += dz; F.fRun += dz; F.fTop += dz; }      // the floor let down into the bed: `cut` at the choke, more up the run-up
  const sIce = F.sIce;      // the ice runs on down past the foot of the old trail's way down
  const fIce = bedAt(sIce) + .1, rise = F.fTop - F.fRun, L = F.sRun - F.sTop, a = 2.2, k = rise / (L - a);
  const floorAt = s => s >= F.sChoke ? mix(F.fChoke, fIce, clamp((s - F.sChoke) / (sIce - F.sChoke), 0, 1)) : s >= F.sRun ? mix(F.fRun, F.fChoke, (s - F.sRun) / (F.sChoke - F.sRun))
    : s <= F.sTop ? F.fTop : F.fRun + (u => u < a ? k * u * u / (2 * a) : u < L - a ? k * (u - a / 2) : rise - k * (L - u) ** 2 / (2 * a))(F.sRun - s);      // the chute: a steady grade, its foot and lip rounded
  const wAt = s => s > F.sChoke ? F.wA : s > F.sChoke - 6 ? mix(F.wRun, F.wChoke, smooth(F.sChoke - 6, F.sChoke, s)) : s > F.sRun + 3 ? F.wRun : mix(F.wChute, F.wRun, smooth(F.sRun - 1, F.sRun + 3, s));
  const [bx, by] = creekPoint(C, F.bowl.s, 0), [px, py] = creekPoint(C, F.pool.s, 0), back = Math.atan2(-tanAt(F.bowl.s)[4], -tanAt(F.bowl.s)[3]);      // the bowl's back wall: straight upstream
  const bowlR = th => F.bowl.R * (1 + .07 * Math.sin(3 * th + 1) + .04 * Math.sin(5 * th + 2.3));
  // the old trail's last stretch (FALLS_TRAIL): a bench cut down across the south bank, onto the ice heading up the creek. Unpacked, like the trail
  const PP = [FALLS_TRAIL.at(-1), F.ramp.m, F.ramp.b], PH = PP.map(q => baseHeight(q[0], -q[1]));
  { const [sb] = creekSD(C, ...F.ramp.b), l1 = Math.hypot(PP[1][0] - PP[0][0], PP[1][1] - PP[0][1]), l2 = Math.hypot(PP[2][0] - PP[1][0], PP[2][1] - PP[1][1]); PH[2] = floorAt(sb) + .02; PH[1] = mix(PH[0], PH[2], l1 / (l1 + l2)); }
  const onPath = (x, y) => { let best = [1e9, 0]; for(let i = 0; i + 1 < PP.length; i++){ const [ax, ay] = PP[i], dx = PP[i + 1][0] - ax, dy = PP[i + 1][1] - ay, l2 = dx * dx + dy * dy, t = clamp(((x - ax) * dx + (y - ay) * dy) / l2, 0, 1), d = Math.hypot(ax + dx * t - x, ay + dy * t - y); if(d < best[0]) best = [d, mix(PH[i], PH[i + 1], t)]; } return best; };
  const ramp = (o, x, y) => { const [dp, ph] = onPath(x, y);
    if((o.sf !== ICE || SUMMER) && dp < 4.5){ const hm = mix(ph, o.H, smooth(1.7, 4.5, dp)); o.H = o.sf === ICE ? Math.max(o.H, hm) : hm; if(o.sf < 0) o.sf = POWDER; o.clear = true; }      // flat across where you ride, cut into the bank above and built out below (in summer out over the bed too, as a gravel bar)
    if(dp < 5.5) o.clear = true;
    return o; };
  // summer: the ford at the ramp's foot (FORDS: 'Old trail to the falls'). Straight on across the creek from the ramp the far (north) bank
  // is let down to about 11 degrees and rounded into the ground, fading back to the steep bank 5 to 10 m either side of the line
  const FD = (() => { const [ax, ay] = F.ramp.m, [qx, qy] = F.ramp.b, l = Math.hypot(qx - ax, qy - ay); return [qx, qy, (qx - ax) / l, (qy - ay) / l]; })();
  const fordW = (x, y, d) => { if(d >= 0) return 0; const dx = x - FD[0], dy = y - FD[1]; return smooth(10, 5, Math.abs(dx * FD[3] - dy * FD[2])) * smooth(-4, 0, dx * FD[2] + dy * FD[3]); };
  const smin = (a, b, k) => { const q = clamp(.5 + .5 * (b - a) / k, 0, 1); return mix(b, a, q) - k * q * (1 - q); };
  // how deep the gully is (to the ground 9 m out from the floor's edge) on each side, a metre at a time and smoothed; round the bowl by angle
  const s0 = Math.floor(F.bowl.s - F.bowl.R - 8), s1 = Math.ceil(F.sChoke + 12);
  const DEP = [1, -1].map(sg => { const raw = []; for(let s = s0; s <= s1; s++){ const [x, y] = creekPoint(C, s, sg * (wAt(s) + 9)); raw.push(baseHeight(x, -y) - floorAt(s)); }
    return raw.map((_, i) => { let a = 0, n = 0; for(let j = Math.max(0, i - 5); j <= Math.min(raw.length - 1, i + 5); j++, n++) a += raw[j]; return a / n; }); });
  const depAt = (s, d) => { const A = DEP[d > 0 ? 0 : 1], u = clamp(s - s0, 0, A.length - 1.001), i = Math.floor(u); return mix(A[i], A[i + 1], u - i); };
  const DB = [...Array(72)].map((_, k) => { const t = k / 72 * 2 * Math.PI, r = bowlR(t) + 9; return baseHeight(bx + Math.cos(t) * r, -(by + Math.sin(t) * r)) - F.fTop; });
  const depB = t => { const u = ((t / (2 * Math.PI) * 72) % 72 + 72) % 72, i = Math.floor(u); let a = 0; for(let j = -3; j <= 3; j++) a += mix(DB[(i + j + 72) % 72], DB[(i + j + 73) % 72], u - i); return a / 7; };
  const angD = (a, b) => Math.abs(((a - b) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI);
  // the bank's shape outward from the floor's edge: a ramp of ice eI wide and hI high, a band of rock wR wide and hR high (about half the
  // depth) up to the lip, then snow at `up`, steepening into the ground round about. At the back of the bowl, where the falls come over,
  // the rock goes up sheer to the top
  const prm = (s, d, eS, eB, th) => {
    const hRg = clamp(.46 * depAt(clamp(s, s0, s1), d) - F.hI, 2.2, 8), g = {eI:F.eI, hI:F.hI, hR:hRg, wR:hRg * .6, back:0, wb:0};
    const wb = smooth(2.5, -2.5, eB - eS); if(wb <= 0) return g;
    const b = smooth(1.15, .35, angD(th, back)), dB = depB(th), hRb = mix(clamp(.46 * dB - F.hI, 2.5, 8.5), dB, b), B = {eI:mix(F.eI, .5, b), hI:mix(F.hI, .3, b), hR:hRb, wR:hRb * mix(.6, .13, b), back:b, wb};
    if(wb >= 1) return B; for(const k of ['eI', 'hI', 'hR', 'wR']) B[k] = mix(g[k], B[k], wb); B.back = b * wb; return B;
  };
  const bankH = (e, fl, P, N) => {      // hp: the shape itself; h: where it meets the ground round about (a soft min, so the rim is rounded off)
    const eL = P.eI + P.wR, h = e < P.eI ? fl + P.hI * e / P.eI : e < eL ? fl + P.hI + P.hR * (e - P.eI) / P.wR : fl + P.hI + P.hR + F.up * (e - eL);
    const k = .9, q = clamp(.5 + .5 * (h - N) / k, 0, 1); return {hp:h, h:mix(mix(h, N, q) - k * q * (1 - q), N, smooth(eL + 9, eL + 18, e))};
  };
  // one spot (map x, y): e = how far outside the floor (negative on it), H = height, sf = surface (-1: as it was), kind = which ice;
  // eI, eL: where the rock band starts and where it ends at the lip, hR how high it is
  const spot = (x, y) => {
    const N = baseHeight(x, -y), [s, d] = creekSD(C, x, y), ad = Math.abs(d), eS = s < F.bowl.s ? 1e9 : ad - wAt(s), db = Math.hypot(x - bx, y - by), th = Math.atan2(y - by, x - bx), eB = db - bowlR(th), e = Math.min(eS, eB);
    const o = {s, d, e, eS, eB, N, H:N + .02, hp:N, sf:-1, kind:0, clear:false, eI:0, eL:0, hR:0, hI:0, back:0, fl:0};
    if(s > sIce + 6 || e > 30) return ramp(o, x, y);
    const gorge = () => {      // the floor, then the bank up to the ground round about
      let fl; const inBowl = eB < eS || s < F.sTop;
      if(inBowl){      // in the bowl: the pool and the ice coming in from the chute, snow banked up round them
        const dp = Math.hypot(x - px, y - py), iceD = Math.min(dp - F.pool.R, s >= F.pool.s && s <= F.sTop + 1 ? ad - F.wChute : 1e9);
        fl = F.fTop + smooth(0, 1.8, iceD) * (.3 + .55 * smooth(F.bowl.R - 4, F.bowl.R, db));
        if(SUMMER && dp < F.pool.R) fl -= F.deep * smooth(0, 2.8, F.pool.R - dp);      // summer: the pool open, and over a metre deep
        if(e <= 0){ o.sf = iceD < 0 ? ICE : POWDER; o.kind = iceD < 0 ? (dp < F.pool.R ? 3 : 2) : 0; }
      } else { fl = floorAt(s); if(e <= 0){ o.sf = ICE; o.kind = s < F.sRun ? 2 : 1; } }
      const P = prm(s, d, eS, eB, th); o.eI = P.eI; o.eL = P.eI + P.wR; o.wR = P.wR; o.hR = P.hR; o.hI = P.hI; o.back = P.back; o.fl = fl;
      if(e <= 0) return fl;
      const ice = P.wb < .5 || P.back > .5;      // the ice runs up the ramp to the foot of the rock (in the bowl only under the falls), and a little under it
      o.sf = ice && e < P.eI + .9 ? ICE : e < o.eL + 3 ? POWDER : -1; o.kind = o.sf === ICE ? (P.wb < .5 && s >= F.sRun ? 1 : 2) : 0;
      const b = bankH(e, fl, P, N); o.hp = b.hp; return b.h;
    };
    if(s <= F.sChoke){ o.H = gorge(); o.clear = e < o.eL + 1.2; return o; }
    // below the fallen tree: a long ribbon of ice between banks too steep to get up, the gully dying out into it; far down the ice fades out
    const f = floorAt(s), u = smooth(sIce + .5, sIce + 5, s), fw = SUMMER ? fordW(x, y, d) : 0;
    let h = mix(fw > 0 ? smin(N, f + mix(F.bankK, F.fordK, fw) * Math.max(0, ad - F.wA - .9), .9 * fw * smooth(0, 1.5, ad - F.wA - .9) + 1e-3) : Math.min(N, f + F.bankK * Math.max(0, ad - F.wA - .9)), N, u) + .02;
    if(SUMMER){ const w = Math.sin((s - F.sChoke) / 13); h += .11 * Math.abs(w) * smooth(1.5, 0, Math.abs(d - F.wA * .55 * Math.sign(w))) * smooth(F.sChoke + 4, F.sChoke + 10, s) * smooth(sIce - 2, sIce - 8, s); }      // summer: gravel bars, one side then the other, the water over them shallow
    if(s < F.sChoke + 6){ const g = gorge(); h = mix(g, h, smooth(F.sChoke, F.sChoke + 6, s)); }
    o.H = h; o.sf = ad < F.wA + .2 && s <= sIce ? ICE : ad < F.wA + 6 && u < 1 ? POWDER : -1; o.kind = o.sf === ICE ? 1 : 0;
    o.clear = ad < F.wA + 5 || (s < F.sChoke + 6 && e < o.eL + 1.2); return ramp(o, x, y);
  };
  // the 1 m grid (what's under you, how far out, which way the rock goes), out to well beyond anything changed
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for(const c of C) if(c[0] > F.bowl.s - 25 && c[0] < sIce + 10){ x0 = Math.min(x0, c[1]); x1 = Math.max(x1, c[1]); y0 = Math.min(y0, c[2]); y1 = Math.max(y1, c[2]); }
  for(const q of PP){ x0 = Math.min(x0, q[0] - 14); x1 = Math.max(x1, q[0] + 14); y0 = Math.min(y0, q[1] - 14); y1 = Math.max(y1, q[1] + 14); }      // and the way down
  const MG = 44; x0 = Math.floor(x0 - MG); y0 = Math.floor(y0 - MG); x1 = Math.ceil(x1 + MG); y1 = Math.ceil(y1 + MG);
  const nx = x1 - x0 + 1, ny = y1 - y0 + 1, n = nx * ny, H = new Float32Array(n), N0 = new Float32Array(n), E = new Float32Array(n), S = new Float32Array(n), EI = new Float32Array(n), EL = new Float32Array(n), HR = new Float32Array(n);
  const surf = new Uint8Array(n), kind = new Uint8Array(n), clear = new Uint8Array(n), foot = new Uint8Array(n);
  for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++){ const x = x0 + i, y = y0 + j, q = j * nx + i, o = spot(x, y);
    H[q] = o.H; N0[q] = o.N; E[q] = o.e; S[q] = o.s; EI[q] = o.eI; EL[q] = o.eL; HR[q] = o.hR; kind[q] = o.kind; clear[q] = o.clear ? 1 : 0; foot[q] = o.foot ? 1 : 0;
    surf[q] = o.sf >= 0 ? o.sf : SURF[clamp(Math.round((-y - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)]; }
  CREEK = {C, x0, y0, nx, ny, H, N0, E, S, EI, EL, HR, surf, kind, clear, foot, sIce, fIce, path:PP, floorAt, wAt, bx, by, px, py, back, bowlR, spot, tanAt, bedAt, P, rocks:[], said:{}};
  // the lines the mesh follows exactly, each a run of points: up each side and round the bowl the floor's edge, the top of the ice, the foot,
  // middle and lip of the rock, the snow on the lip and a line up the bank; the pool's edge; the ice and its banks below the tree; the footpath
  const FL = [], TAGS = [['edge', P => 0], ['ice', P => P.eI - .3], ['foot', P => P.eI], ['rock', (P, h) => P.eI + P.wR * (.17 + .14 * h)], ['rock2', (P, h) => P.eI + P.wR * (.44 + .12 * h)], ['rock3', (P, h) => P.eI + P.wR * (.7 + .12 * h)], ['lip', P => P.eI + P.wR], ['snow', P => P.eI + P.wR + .45], ['bank', P => P.eI + P.wR + 3.2]];
  const keepRun = (tag, pts) => { if(pts.length > 1) FL.push({tag, pts}); return []; };
  const onShape = (o, tag) => tag === 'edge' || o.H > o.hp - .25;      // not where the ground round about cuts the shape off
  for(const [tag, ef] of TAGS){
    for(const sg of [1, -1]){ let cur = [];
      for(let s = F.sChoke + 5, i = 0; s > F.bowl.s - F.bowl.R - 2; s -= 1.45 + .35 * hash(i * 1.3, sg + 2), i++){
        const [xa, ya] = creekPoint(C, s, sg * wAt(s)), oa = spot(xa, ya); if(!(oa.eL > 0)){ cur = keepRun(tag, cur); continue; }
        const e = ef(oa, hash(i * .7, sg * 3.3 + tag.length)), [x, y] = creekPoint(C, s, sg * (wAt(s) + e)), o = spot(x, y), t = tanAt(s);
        if(Math.abs(o.eS - e) < .15 && o.eS <= o.eB && onShape(o, tag)) cur.push({x, y, ox:-t[4] * sg, oy:t[3] * sg, hR:o.hR, back:o.back, dh:tag.startsWith('rock') ? Math.min(.9, .09 * o.hR) * (2 * vnoise(i * .37 + tag.length, sg * 5 + 1) - 1) : 0});
        else cur = keepRun(tag, cur); }
      keepRun(tag, cur); }
    { let cur = []; const nb = Math.ceil(2 * Math.PI * (F.bowl.R + 3) / 1.5);      // round the bowl, starting from where the chute comes in
      for(let i = 0; i <= nb; i++){ const t = back + Math.PI + 2 * Math.PI * (i + .3 * hash(i, 7.1)) / nb, r0 = bowlR(t), oa = spot(bx + Math.cos(t) * r0, by + Math.sin(t) * r0);
        const e = ef(oa, hash(i * .9, 4.4 + tag.length)), x = bx + Math.cos(t) * (r0 + e), y = by + Math.sin(t) * (r0 + e), o = spot(x, y);
        if(Math.abs(o.eB - e) < .15 && o.eB < o.eS && onShape(o, tag)) cur.push({x, y, ox:Math.cos(t), oy:Math.sin(t), hR:o.hR, back:o.back, dh:tag.startsWith('rock') ? Math.min(.9, .09 * o.hR) * (2 * vnoise(i * .41 + tag.length, 9) - 1) : 0});
        else cur = keepRun(tag, cur); }
      keepRun(tag, cur); }
  }
  { let cur = []; for(let i = 0, nb = Math.ceil(2 * Math.PI * F.pool.R / 1.3); i <= nb; i++){ const t = 2 * Math.PI * i / nb, x = px + Math.cos(t) * F.pool.R, y = py + Math.sin(t) * F.pool.R, o = spot(x, y);
      if(o.e < -.3 && !(o.s >= F.pool.s && o.s <= F.sTop + 1 && Math.abs(o.d) < F.wChute + .3)) cur.push({x, y, dh:0}); else cur = keepRun('pool', cur); } keepRun('pool', cur); }
  for(const sg of [1, -1]){ let cur = []; for(let s = F.pool.s; s <= F.sTop + 1; s += 1.4){ const [x, y] = creekPoint(C, s, sg * F.wChute), o = spot(x, y); if(o.e < -.3 && Math.hypot(x - px, y - py) > F.pool.R + .3) cur.push({x, y, dh:0}); else cur = keepRun('pool', cur); } keepRun('pool', cur); }
  for(const [dd, tag] of [[.2, 'ribbon'], [.9, 'rbank']]) for(const sg of [1, -1]){ const cur = []; for(let s = F.sChoke + 1.5; s <= sIce; s += 1.5){ const [x, y] = creekPoint(C, s, sg * (F.wA + dd)); cur.push({x, y, dh:0}); } keepRun(tag, cur); }
  for(const off of [1.7, 3.2]) for(const sg of [1, -1]) for(let i = 0; i + 1 < PP.length; i++){ const [ax, ay] = PP[i], [qx, qy] = PP[i + 1], L = Math.hypot(qx - ax, qy - ay), ux = (qx - ax) / L, uy = (qy - ay) / L, cur = [];
    for(let t = 0; t <= L; t += Math.min(1.5, L / 2)) cur.push({x:ax + ux * t - uy * off * sg, y:ay + uy * t + ux * off * sg, dh:0}); keepRun('path', cur); }
  CREEK.feat = FL;
  creekValley(); creekFence(); creekLeanSites(); buildGully(FL); creekRocks(); creekLean(); CREEK.props = buildCreekProps(); if(SUMMER) creekSummer();
}
// ---- The gully in summer (all of it behind SUMMER: winter is as it was). No ice, no snow: the creek runs open over a bed of stones, about
// 17 cm deep on the gentle floor (the quad fords it; on foot it's a wade), shallow and white down the chute, and it pours off the back of
// the bowl into a pool over a metre deep. On the gully's 1 m grid: how deep the water is (CREEK.wd, metres) and what's underfoot (the bed
// gravel, the pool water: CREEK.ss, put in place once the trees are in). And what's drawn: one small mesh of moving water (CREEK.flow,
// the FLOW program) for the creek's surface, the pool, the falls and the splash at their foot. Map axes unless it says game.
function creekSummer(){
  const c = CREEK, F = FALLS, C = c.C, n = c.nx * c.ny, lvP = F.fTop + .06;
  const Hg = (x, y) => { const gx = clamp(x - c.x0, 0, c.nx - 1.001), gy = clamp(y - c.y0, 0, c.ny - 1.001), i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j, q = j * c.nx + i; return mix(mix(c.H[q], c.H[q + 1], u), mix(c.H[q + c.nx], c.H[q + c.nx + 1], u), v); };
  const out = p => !inCreek(p[0], -p[1]), iOut = c.P.findIndex((p, i) => i && out(p) && !out(c.P[i - 1])), iIn = c.P.findIndex((p, i) => i + 1 < c.P.length && out(p) && !out(c.P[i + 1]));
  const sEnd = iOut > 0 ? creekSD(C, c.P[iOut][0], c.P[iOut][1])[0] + .5 : c.sIce + 30, sUp = iIn >= 0 ? creekSD(C, c.P[iIn][0], c.P[iIn][1])[0] - .5 : F.bowl.s - F.bowl.R - 40;      // on out to the valley's own water either end
  // the water's level down the creek: just over the bowl's floor, shallow down the chute, 17 cm on the run and below the tree, then the valley's own
  const dep = s => s < F.sTop ? .06 : s < F.sRun ? mix(.06, .11, smooth(F.sTop, F.sTop + 2, s)) : s <= F.sChoke ? mix(.11, .17, smooth(F.sRun, F.sRun + 4, s)) : .19;
  const lev = s => { if(s <= c.sIce) return c.floorAt(s) + dep(s); const [x, y] = creekPoint(C, s, 0); return mix(c.floorAt(c.sIce) + .19, Math.max(c.bedAt(s) + .3, Hg(x, y) + .06), smooth(c.sIce, c.sIce + 8, s)); };
  const spd = s => s < F.sTop ? .35 : s < F.sRun ? 2.4 : s <= F.sChoke ? 1.1 : s <= c.sIce ? .8 : .6;      // how fast it runs (m/s), and how white
  const foam = s => s < F.sTop - 1 ? .12 : s < F.sRun ? .55 : Math.max(mix(.6, .16, smooth(F.sRun, F.sRun + 6, s)), .5 * smooth(F.sChoke - 3, F.sChoke - .5, s) * smooth(F.sChoke + 4, F.sChoke + .5, s));
  const VB = [], IB = [], vert = (x, h, y, u, v, sp, fm, al, br = 0) => { VB.push(x, h, -y, u, v, sp, fm, al, br); return VB.length / 9 - 1; };      // br: how far a falling sheet has broken up
  // the surface: a strip down the creek a row every .75 m, out each side to where the bank comes up through it
  const edge = (s, sg, L, emax) => { let e = 0; for(; e < emax; e += .2){ const [x, y] = creekPoint(C, s, sg * e); if(Hg(x, y) > L + .01) break; } return Math.min(emax, e + .15); };
  const alpha = s => s < F.sTop ? .72 : s < F.sRun ? .7 : .58, ribbon = (s0, s1, L, emax, sp, fm) => { let prev = null;
    for(let s = s0; s <= s1 + 1e-6; s += .75){ const l = L(s), row = [];
      for(const sg of [-1, 1]){ const e = edge(s, sg, l, emax(s)), [x, y] = creekPoint(C, s, sg * e); row[sg < 0 ? 0 : 2] = vert(x, l, y, sg * e, s, sp(s), fm(s), alpha(s)); }
      { const [x, y] = creekPoint(C, s, 0); row[1] = vert(x, l, y, 0, s, sp(s), fm(s), alpha(s) + .03); }
      if(prev) for(let k = 0; k < 2; k++) IB.push(prev[k], row[k], row[k + 1], prev[k], row[k + 1], prev[k + 1]);
      prev = row; } };
  ribbon(F.pool.s + F.pool.R + .8, sEnd, lev, s => s <= F.sChoke ? c.wAt(s) + 3 : s <= c.sIce - 25 ? F.wA + 3 : 9, spd, foam);      // (wider at the ford, where the ramp runs in under it)
  { let sLip = F.bowl.s - F.bowl.R; for(let s = sUp; s < F.bowl.s; s += .25){ const [x, y] = creekPoint(C, s, 0), q = creekCell(x, -y); if(c.EL[q] > 0 && c.E[q] < c.EL[q] + .25){ sLip = s; break; } }      // above the falls, to the lip
    const Lu = s => { let a = 0; for(const o of [-1.5, 0, 1.5]){ const [x, y] = creekPoint(C, Math.min(sLip, s + o), 0); a += Hg(x, y); } return a / 3 + .08; };
    if(sLip > sUp + 2) ribbon(sUp, sLip, Lu, () => 5, () => .9, () => .22); }
  // the pool: out from its middle to where the bed comes up through it; foam where the falls come in
  const mains = c.cols.filter(k => k.frac === 1), feet = mains.map(k => [c.bx + k.o[0] * (k.r0 - 1.5), c.by + k.o[1] * (k.r0 - 1.5)]);
  { const NA = 40, ctr = vert(c.px, lvP, c.py, 0, 0, .06, .1, .9), ring = [], fmAt = (x, y) => .1 + .6 * Math.max(0, ...feet.map(f => smooth(4.5, .5, Math.hypot(x - f[0], y - f[1]))));
    for(let i = 0; i < NA; i++){ const a = 2 * Math.PI * i / NA, dx = Math.cos(a), dy = Math.sin(a); let r = 0; for(; r < F.pool.R + 1; r += .15) if(Hg(c.px + dx * r, c.py + dy * r) > lvP + .01) break;
      r = Math.min(F.pool.R + 1, r + .15); const x = c.px + dx * r, y = c.py + dy * r; ring.push(vert(x, lvP, y, x - c.px, y - c.py, .06, fmAt(x, y), .88)); }
    for(let i = 0; i < NA; i++) IB.push(ctr, ring[i], ring[(i + 1) % NA]); }
  // the falls, where the frozen columns stand in winter: two broad curtains side by side across the whole lip, a strip of dark rock between.
  // Each comes over the lip smooth and whole, out from the rock as it drops (further the further it falls), then streaks, frays at its
  // edges and opens into gaps lower down, and goes white onto the wet rock at its foot; foam spreading out over the pool, mist off it
  const wall = (t, e) => { const r = c.bowlR(t) + e; return [c.bx + Math.cos(t) * r, c.by + Math.sin(t) * r]; }, ND = 8, SP = 3.4;
  for(const [a0, a1, cs] of [[-4.6, -.45, 1.3], [.1, 4.4, 2.9]]){
    const NJ = Math.max(4, Math.round((a1 - a0) / .4)), G = [];
    for(let j = 0; j <= NJ; j++){ const a = mix(a0, a1, j / NJ) + (j && j < NJ ? .12 * (hash(j, cs) - .5) : .2 * (hash(cs, j) - .5)), t = c.back + a / F.bowl.R, Pw = c.spot(...wall(t, .05));
      const eI = Pw.eI, eL = Pw.eL, wR = eL - eI, base = Pw.fl + Pw.hI, H = (e, dy) => { const [x, y] = wall(t, e); return Hg(x, y) + dy; }, yl = H(eL, .05);
      const ed = Math.min(j, NJ - j), fr = ed === 0 ? 1 : ed === 1 ? .45 : 0, un = .86 + .14 * hash(j * 1.7, cs * 3.1);      // how near the edge (frays), and a little uneven across
      const R = [[eL + 1.2, H(eL + 1.2, .07), .3, .7, 0], [eL + .35, H(eL + .35, .07), .3, .78, 0], [eL - .1, yl, .5, .92, 0]];      // [e, height, foam, alpha, break-up]
      for(let i = 1; i <= ND; i++){ const u = i / ND, y = mix(yl - .25, base + .15, u), face = eI + clamp((y - base) / Math.max(1, yl - base), 0, 1) * wR;
        R.push([face - .1 - .55 * Math.sqrt(u), y, mix(.55, 1, smooth(0, .6, u)), mix(.95, .85, u) * mix(1, 1 - .9 * u, fr) * (fr ? 1 : un), .7 * u ** 1.5 + .25 * fr * u]); }
      for(const [e, al, br] of [[eI - .7, .6, 0], [-.6, .4, 0], [-1.1, .2, 0], [-1.7, 0, 0]]) R.push([e, Math.max(lvP + .02, H(e, .07)), 1, al * (1 - .5 * fr), br]);
      let v = 0; G.push(R.map(([e, y, fm, al, br], i) => { if(i) v += Math.hypot(e - R[i - 1][0], y - R[i - 1][1]); const [x, yy] = wall(t, e); return vert(x, y, yy, a, v, SP, fm, al, br); }));
      // mist at its foot, two veils one behind the other drifting up; foam spreading out from it over the pool
      G[j].mist = [-1.2, -2.6].map((e, m) => { const [x, yy] = wall(t, e), y0 = Math.max(lvP, H(e, 0)) - .1; return [0, 1.5, 3.6].map((h, k) => vert(x, y0 + h * (1 + .4 * m), yy, a * 1.3, h, .7, .95, [.55, .28, 0][k] * (1 - fr) * (m ? .7 : 1), .55)); });
      G[j].foam = [-1, -1.9, -2.9, -4.1].map((e, k) => { const [x, yy] = wall(t, e); return vert(x, Math.max(lvP + .03, H(e, .05)), yy, a, -e, .6, [1, .85, .55, .3][k], [.7, .5, .25, 0][k] * (1 - .6 * fr)); }); }
    const quads = (A, B) => { for(let i = 0; i + 1 < A.length; i++) IB.push(A[i], B[i], B[i + 1], A[i], B[i + 1], A[i + 1]); };
    for(let j = 0; j < NJ; j++){ quads(G[j], G[j + 1]); quads(G[j].mist[0], G[j + 1].mist[0]); quads(G[j].mist[1], G[j + 1].mist[1]); quads(G[j].foam, G[j + 1].foam); } }
  const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(VB), gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 2, 12], [2, 4, 20]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 36, off); }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(IB), gl.STATIC_DRAW); gl.bindVertexArray(null);
  c.flow = {vao, n:IB.length, verts:VB.length / 9, at:[feet[0][0], lvP + 2, -feet[0][1]]};
  // how deep, and what's underfoot: the pool and the creek down to where it leaves the gully
  const wd = new Float32Array(n), ss = new Uint8Array(n);
  for(let j = 0; j < c.ny; j++) for(let i = 0; i < c.nx; i++){ const q = j * c.nx + i, x = c.x0 + i, y = c.y0 + j, s = c.S[q];
    let L = -1e9; if(Math.hypot(x - c.px, y - c.py) < F.pool.R + 1.2) L = lvP; else if(c.E[q] < 8 && s > F.bowl.s - F.bowl.R - 2 && s < sEnd) L = lev(s);
    wd[q] = Math.max(0, L - c.H[q]); const sf = c.surf[q];
    ss[q] = wd[q] > .3 ? WATER : sf === ICE || sf === WATER || (c.E[q] <= 0 && s <= c.sIce + 6) ? TRAIL : sf; }
  c.wd = wd; c.ssP = ss;
}
// Delaunay triangles of a handful of points (Bowyer-Watson): a flat array of index triples
function delaunay(X, Z){
  const n = X.length; let xa = Infinity, xb = -Infinity, za = Infinity, zb = -Infinity; for(let i = 0; i < n; i++){ xa = Math.min(xa, X[i]); xb = Math.max(xb, X[i]); za = Math.min(za, Z[i]); zb = Math.max(zb, Z[i]); }
  const D = Math.max(xb - xa, zb - za) * 40 + 1, mx = (xa + xb) / 2, mz = (za + zb) / 2, px = [...X, mx - D, mx + D, mx], pz = [...Z, mz - D, mz - D, mz + D], T = [];
  const add = (a, b, c) => { const ax = px[a], az = pz[a], bx = px[b], bz = pz[b], cx = px[c], cz = pz[c], d = 2 * (ax * (bz - cz) + bx * (cz - az) + cx * (az - bz));
    const a2 = ax * ax + az * az, b2 = bx * bx + bz * bz, c2 = cx * cx + cz * cz, ux = (a2 * (bz - cz) + b2 * (cz - az) + c2 * (az - bz)) / d, uz = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
    T.push({a, b, c, ux, uz, r2:(ax - ux) ** 2 + (az - uz) ** 2}); };
  add(n, n + 1, n + 2);
  for(let i = 0; i < n; i++){ const x = px[i], z = pz[i], E = new Map();
    for(let t = T.length - 1; t >= 0; t--){ const q = T[t]; if((x - q.ux) ** 2 + (z - q.uz) ** 2 < q.r2 * (1 - 1e-12)){
      for(const [u, v] of [[q.a, q.b], [q.b, q.c], [q.c, q.a]]){ const k = u < v ? u * 4096 + v : v * 4096 + u; if(E.has(k)) E.delete(k); else E.set(k, [u, v]); } T[t] = T[T.length - 1]; T.pop(); } }
    for(const [u, v] of E.values()) add(u, v, i); }
  const out = []; for(const q of T) if(q.a < n && q.b < n && q.c < n) out.push(q.a, q.b, q.c); return out;
}
// The gully's mesh: every 7.5 m cell of ground the creek changes, and a ring of untouched ones round them, cut into irregular triangles
// (a point every 1.5 m or so in the gully, 2.5 to 3.75 m up the banks, and every point of the lines), a cell at a time so neighbours
// share their edges and the outermost lie exactly on the valley's own. Snow, rock and ice by the corner, as the ground is coloured.
// It's what's drawn and what you stand on: heights and slopes come from its triangles
let HT0 = null;
function buildGully(FL){
  const c = CREEK, gk = (I, J) => J * NC + I, ROCKS = [[.3, .29, .28], [.34, .32, .3], [.28, .27, .27], [.35, .32, .29], [.31, .3, .3], [.33, .3, .28]];
  const Imin = Math.ceil((c.x0 - X0) / CELL), Imax = Math.floor((c.x0 + c.nx - 1 - X0) / CELL) - 1, Jmin = Math.ceil((-(c.y0 + c.ny - 1) - Z0) / CELL), Jmax = Math.floor((-c.y0 - Z0) / CELL) - 1;
  const baseSurf = (x, z) => SURF[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)];
  // what each cell needs: 3 the gully and anything finely made, 2 the banks, 1 the faint edges of it, 0 the untouched ring
  const LV = new Map();
  for(let J = Jmin + 1; J < Jmax; J++) for(let I = Imin + 1; I < Imax; I++){ const xa = X0 + I * CELL, za = Z0 + J * CELL; let lv = -1;
    for(let z = Math.ceil(za - 1); z <= za + CELL + 1; z++) for(let x = Math.ceil(xa - 1); x <= xa + CELL + 1; x++){ const q = (-z - c.y0) * c.nx + x - c.x0, dH = Math.abs(c.H[q] - c.N0[q] - .02), sD = c.surf[q] !== baseSurf(x, z);
      if(dH > .02 || sD){ lv = Math.max(lv, dH > .25 ? 2 : 1); if((c.EL[q] > 0 && c.E[q] < c.EL[q] + 1.5) || c.foot[q] || (sD && c.surf[q] !== POWDER)) lv = 3; } }
    if(lv >= 0) LV.set(gk(I, J), lv); }
  for(const k of [...LV.keys()]) for(const dj of [-1, 0, 1]) for(const di of [-1, 0, 1]) if(!LV.has(k + dj * NC + di)) LV.set(k + dj * NC + di, 0);
  const inR = (I, J) => LV.has(gk(I, J)), kOf = (I, J) => inR(I, J) ? [2, 2, 3, 5][LV.get(gk(I, J))] : 1;
  // the vertices: where, what line they're on, how much to lift them, and whether they're on the seam with the valley
  const VX = [], VZ = [], VT = [], VD = [], VS = [], addV = (x, z, tag, dh, seam) => { VX.push(x); VZ.push(z); VT.push(tag); VD.push(seam ? 0 : dh); VS.push(seam); return VX.length - 1; };
  // where the lines cross the cells' edges ('v' I,J: x = I, z from J to J + 1; 'h' I,J: z = J, x from I to I + 1), and their points inside the cells
  const XE = new Map(), FP = new Map(), put = (M, k, v) => { let a = M.get(k); if(!a) M.set(k, a = []); a.push(v); };
  for(const {tag, pts} of FL){ const P = pts.map(p => ({x:p.x, z:-p.y, dh:p.dh || 0}));
    for(const p of P){ const I = Math.floor((p.x - X0) / CELL), J = Math.floor((p.z - Z0) / CELL); put(FP, gk(I, J), {x:p.x, z:p.z, tag, dh:p.dh}); }
    for(let i = 0; i + 1 < P.length; i++){ const a = P[i], b = P[i + 1]; if(Math.hypot(b.x - a.x, b.z - a.z) > 3.5) continue;
      const ia = (a.x - X0) / CELL, ib = (b.x - X0) / CELL, ja = (a.z - Z0) / CELL, jb = (b.z - Z0) / CELL;
      for(let I = Math.ceil(Math.min(ia, ib)); I <= Math.floor(Math.max(ia, ib)); I++){ if(ia === ib) break; const t = (I - ia) / (ib - ia); if(t < 0 || t > 1) continue; const jz = mix(ja, jb, t), J = Math.floor(jz); put(XE, 'v' + I + ',' + J, {u:jz - J, tag, dh:mix(a.dh, b.dh, t)}); }
      for(let J = Math.ceil(Math.min(ja, jb)); J <= Math.floor(Math.max(ja, jb)); J++){ if(ja === jb) break; const t = (J - ja) / (jb - ja); if(t < 0 || t > 1) continue; const ix = mix(ia, ib, t), I = Math.floor(ix); put(XE, 'h' + I + ',' + J, {u:ix - I, tag, dh:mix(a.dh, b.dh, t)}); } } }
  const CV = new Map(), corner = (I, J) => { const k = gk(I, J); if(!CV.has(k)) CV.set(k, addV(X0 + I * CELL, Z0 + J * CELL, 'fill', 0, !(inR(I - 1, J - 1) && inR(I, J - 1) && inR(I - 1, J) && inR(I, J)))); return CV.get(k); };
  const EP = new Map(), edge = (vert, I, J) => {      // the points along one edge, shared by the cells either side
    const key = (vert ? 'v' : 'h') + I + ',' + J; if(EP.has(key)) return EP.get(key);
    const [AI, AJ] = vert ? [I - 1, J] : [I, J - 1], k = Math.max(kOf(AI, AJ), kOf(I, J)), seam = !(inR(AI, AJ) && inR(I, J)), X = [];
    for(const p of (XE.get(key) || []).sort((a, b) => a.u - b.u)) if(p.u > .04 && p.u < .96 && !X.some(q => Math.abs(q.u - p.u) * CELL < .35)) X.push(p);
    const pts = X.slice(); for(let i = 1; i < k; i++){ const u = i / k; if(!X.some(p => Math.abs(p.u - u) * CELL < .5)) pts.push({u, tag:'fill', dh:0}); }
    pts.sort((a, b) => a.u - b.u); for(const p of pts) p.gi = addV(vert ? X0 + I * CELL : X0 + (I + p.u) * CELL, vert ? Z0 + (J + p.u) * CELL : Z0 + J * CELL, p.tag, p.dh, seam);
    EP.set(key, pts); return pts; };
  // each cell: its corners, its edges' points, the lines' points inside it and a jittered grid of points filling the rest; triangulated
  const TRI = [], cellV = new Map(); let bad = 0;
  for(const [key, lv] of LV){ const I = key % NC, J = Math.floor(key / NC), xa = X0 + I * CELL, za = Z0 + J * CELL, k = kOf(I, J), sp = CELL / k, L = [];
    const addL = (x, z, gi) => L.push({x:x - xa, z:z - za, gi});
    for(const [i, j] of [[I, J], [I + 1, J], [I + 1, J + 1], [I, J + 1]]){ const g = corner(i, j); addL(VX[g], VZ[g], g); }
    for(const [v, i, j] of [[false, I, J], [false, I, J + 1], [true, I, J], [true, I + 1, J]]) for(const p of edge(v, i, j)) addL(VX[p.gi], VZ[p.gi], p.gi);
    const near = (x, z, r) => L.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < r * r);
    for(const p of FP.get(key) || []){ const x = p.x - xa, z = p.z - za; if(x < .25 || z < .25 || x > CELL - .25 || z > CELL - .25 || near(x, z, .35)) continue; addL(p.x, p.z, addV(p.x, p.z, p.tag, p.dh, false)); }
    for(let b = 0; b < k; b++) for(let a = 0; a < k; a++){ const x = (a + .5 + .6 * (hash(I * 7 + a, J * 5 + b) - .5)) * sp, z = (b + .5 + .6 * (hash(J * 3 + b, I * 11 + a + .5) - .5)) * sp;
      if(x < .3 || z < .3 || x > CELL - .3 || z > CELL - .3 || near(x, z, .55 * sp)) continue; addL(xa + x, za + z, addV(xa + x, za + z, 'fill', 0, false)); }
    const t = delaunay(L.map(p => p.x), L.map(p => p.z)); let area = 0;
    for(let i = 0; i < t.length; i += 3){ const A = L[t[i]], B = L[t[i + 1]], C2 = L[t[i + 2]], ar = ((B.x - A.x) * (C2.z - A.z) - (C2.x - A.x) * (B.z - A.z)) / 2; if(Math.abs(ar) < 1e-5) continue; area += Math.abs(ar); TRI.push(A.gi, B.gi, C2.gi); }
    if(Math.abs(area - CELL * CELL) > .02) bad++; cellV.set(key, L.map(p => p.gi)); }
  // heights: the shape, or exactly the valley's own on the seam (worked out before the ground under it is let down)
  const nv = VX.length, VH = new Float32Array(nv), VO = [];
  for(let i = 0; i < nv; i++){ if(VS[i]){ VH[i] = baseHeight(VX[i], VZ[i]); VO.push(null); continue; } const o = c.spot(VX[i], -VZ[i]); let h = o.H; if(Math.abs(h - o.N - .02) < 1e-4) h = o.N; VH[i] = h + VD[i]; VO.push(o); }
  // slopes: each corner's from the triangles round it; the valley's own (and its colour) worked out the way the ground's are, to blend into at the seam
  const VN = new Float32Array(nv * 3), nt = TRI.length / 3, TR = new Float32Array(nt * 9), TN = new Float32Array(nt * 3);
  for(let t = 0; t < nt; t++){ const a = TRI[t * 3], b = TRI[t * 3 + 1], d = TRI[t * 3 + 2], A = [VX[a], VH[a], VZ[a]], B = [VX[b], VH[b], VZ[b]], D = [VX[d], VH[d], VZ[d]]; let n = cross(sub(B, A), sub(D, A)); if(n[1] < 0) n = mul(n, -1);
    for(const v of [a, b, d]){ VN[v * 3] += n[0]; VN[v * 3 + 1] += n[1]; VN[v * 3 + 2] += n[2]; } TR.set([...A, ...B, ...D], t * 9); TN.set(norm(n), t * 3); }
  HT0 = HT.slice();
  const gN = k => { const i = k % NC, j = Math.floor(k / NC); return norm([HT0[j * NC + Math.max(0, i - 1)] - HT0[j * NC + Math.min(NC - 1, i + 1)], 2 * CELL, HT0[Math.max(0, j - 1) * NC + i] - HT0[Math.min(NR - 1, j + 1) * NC + i]]); };
  const ground = (x, z) => { const fx = (x - X0) / CELL, fz = (z - Z0) / CELL, i = clamp(Math.floor(fx), 0, NC - 2), j = clamp(Math.floor(fz), 0, NR - 2), u = fx - i, w = fz - j, k = j * NC + i;
    const [K, W] = u > w ? [[k, k + 1, k + NC + 1], [1 - u, u - w, w]] : [[k, k + NC, k + NC + 1], [1 - w, w - u, u]]; let col = [0, 0, 0], nn = [0, 0, 0], fo = 0;
    for(let m = 0; m < 3; m++){ const q = K[m], gn = gN(q), g = groundColour(q, gn[1], X0 + (q % NC) * CELL, Z0 + Math.floor(q / NC) * CELL); col = madd(col, g, W[m]); nn = madd(nn, gn, W[m]); fo += FOREST[q] * W[m]; } return {col, nn, fo}; };
  const V = new Float32Array(nv * 11), EARTHC = [.3, .24, .19];
  for(let i = 0; i < nv; i++){ const x = VX[i], z = VZ[i], h = VH[i], o = VO[i], tag = VT[i], g = ground(x, z), mn = norm([VN[i * 3], VN[i * 3 + 1], VN[i * 3 + 2]]);
    const chg = o ? clamp(Math.max(Math.abs(h - o.N) / .35, o.sf >= 0 && o.sf !== baseSurf(x, z) ? 1 : 0, tag !== 'fill' && tag !== 'bank' ? 1 : 0), 0, 1) : 0;
    let col = g.col, nn = g.nn, rk = 0;
    if(chg > 0){ const y = -z, v = vnoise(x / 2.3, y / 2.3) - .5, st = vnoise(x / 6, y / 1.1) - .5, ny = mn[1]; let gc;
      if(tag === 'foot' || tag.startsWith('rock') || tag === 'lip' || (o.eL > 0 && o.e > o.eI + .1 && o.e < o.eL - .1 && o.sf !== ICE)){      // rock in layers, each corner its own shade, glazed at its foot
        const Lr = Math.floor((h - 30) / 1.1 + .8 * vnoise(x / 5, y / 5)), r = ROCKS[Math.floor(hash(Lr, 1.1) * 6)], t = .88 + .18 * hash(x * 3.1, y * 1.7) * (.6 + .4 * vnoise(x / 1.6 + Lr, y / 1.6)), wet = tag === 'foot' ? .22 : 0;
        const sn = tag === 'foot' ? 0 : clamp(smooth(.42, .66, ny + .34 * (vnoise(x / 3.3, y / 3.3) - .5)) + (o.e < o.eI + 1.9 ? .55 * smooth(.3, .5, ny) : 0), 0, 1);      // snow lying on the ledges and between the rocks, drifted against the foot
        gc = [mix(mix(r[0] * t, .48, wet), SNOWC[0] + .03 * v, sn), mix(mix(r[1] * t, .56, wet), SNOWC[1] + .03 * v, sn), mix(mix(r[2] * t, .64, wet), SNOWC[2] + .02 * v, sn)]; rk = 1 - sn;
        if(SUMMER){ const ms = sn * .4, dk = tag === 'foot' ? .6 : .8; gc = [mix(r[0] * t * dk, .2, ms), mix(r[1] * t * dk, .25, ms), mix(r[2] * t * dk, .13, ms)]; rk = 1 - ms; } }      // summer: wet and dark, moss where the snow would lie
      else if(o.sf === ICE && SUMMER){ const pb = .82 + .3 * hash(x * 2.3, y * 2.9); rk = o.e > .05 ? .6 : 0;      // summer: the ice ramps wet rock, the bed stones, the pool dark
        gc = o.e > .05 ? [.21 * pb, .2 * pb, .19 * pb] : o.kind === 3 ? [.12 + .03 * v, .14 + .03 * v, .13 + .03 * v] : [(.3 + .05 * st) * pb, (.27 + .04 * st) * pb, (.22 + .03 * st) * pb]; }
      else if(o.sf === ICE){ const K = o.kind; gc = K === 3 ? [.4 + .04 * v, .55 + .05 * v, .64 + .04 * v] : K === 2 ? [.52 + .08 * st, .74 + .07 * st, .8 + .05 * st] : [.6 + .05 * v, .73 + .05 * v, .84 + .03 * v]; }
      else if(o.sf === TRAIL && o.foot){ const t = vnoise(x * 1.9, y * 1.9) - .5; gc = [.71 + .07 * t, .72 + .07 * t, .78 + .06 * t]; }      // the footpath: tramped, greyer than the snow
      else if(o.sf === TRAIL) gc = PACKEDC; else if(o.sf === WATER) gc = WATERC;
      else { const rock = Math.max(smooth(.8, .6, ny), tag === 'snow' ? 0 : smooth(.66, .8, vnoise(x / 7, y / 7)) * smooth(.95, .84, ny)) * (tag === 'snow' ? .3 : 1) * (o.eL > 0 ? smooth(o.eL + 5, o.eL + 1.5, o.e) : .5);      // snow, with rock showing on the steep and here and there up the bank
        gc = SUMMER ? mix3(g.col, [.3, .3, .29], rock) : [mix(SNOWC[0], ROCKC[0], rock) + .03 * v, mix(SNOWC[1], ROCKC[1], rock) + .03 * v, mix(SNOWC[2], ROCKC[2], rock) + .02 * v]; rk = rock; }
      if(o.eL > 0 && o.sf !== ICE) for(const S of c.slump){ if(Math.sign(o.d) !== S.sg || o.s < S.a - 1 || o.s > S.b + 1) continue;      // dark earth slumped down the bank under the trees going over
        const w = clamp(smooth(S.len + 1, S.len * .4, Math.abs(o.s - S.s)) * smooth(o.eI + .9, o.eI + 1.6, o.e) * smooth(o.eL + 1.4, o.eL + .2, o.e) * (.5 + 1.2 * (vnoise(x / 1.2, y / 1.2) - .35)), 0, .92);
        gc = [mix(gc[0], EARTHC[0] * (1 + v), w), mix(gc[1], EARTHC[1] * (1 + v), w), mix(gc[2], EARTHC[2] * (1 + v), w)]; rk *= 1 - w; }
      col = [mix(col[0], gc[0], chg), mix(col[1], gc[1], chg), mix(col[2], gc[2], chg)]; nn = norm([mix(nn[0], mn[0], chg), mix(nn[1], mn[1], chg), mix(nn[2], mn[2], chg)]); }
    V.set([x, h, z, ...nn, ...col, g.fo * (1 - (o ? chg : 0)) / 255, rk * chg], i * 11); }
  // stood on: the triangles in buckets 2 m square
  const bn = [Math.ceil(c.nx / 2), Math.ceil(c.ny / 2)], cnt = new Uint32Array(bn[0] * bn[1] + 1), each = (t, f) => { let xa = 1e9, xb = -1e9, ya = 1e9, yb = -1e9; for(let m = 0; m < 3; m++){ const x = TR[t * 9 + m * 3], y = -TR[t * 9 + m * 3 + 2]; xa = Math.min(xa, x); xb = Math.max(xb, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
    for(let j = clamp(Math.floor((ya - c.y0) / 2), 0, bn[1] - 1); j <= clamp(Math.floor((yb - c.y0) / 2), 0, bn[1] - 1); j++) for(let i = clamp(Math.floor((xa - c.x0) / 2), 0, bn[0] - 1); i <= clamp(Math.floor((xb - c.x0) / 2), 0, bn[0] - 1); i++) f(j * bn[0] + i); };
  for(let t = 0; t < nt; t++) each(t, b => cnt[b + 1]++); for(let b = 0; b < bn[0] * bn[1]; b++) cnt[b + 1] += cnt[b];
  const list = new Uint32Array(cnt[bn[0] * bn[1]]), fill = cnt.slice(); for(let t = 0; t < nt; t++) each(t, b => { list[fill[b]++] = t; });
  c.tri = TR; c.tn = TN; c.gb = {nx:bn[0], ny:bn[1], start:cnt, list};
  // let the ground down under the mesh: every 7.5 m point inside it, well under the lowest of the mesh round it
  const lo = new Map(); for(const [key, L] of cellV){ let m = 1e9; for(const g of L) m = Math.min(m, VH[g]); lo.set(key, m); }
  let low = 0; for(const key of LV.keys()){ const I = key % NC, J = Math.floor(key / NC);      // the cell's top-left point, if all four cells round it are in
    if(inR(I - 1, J - 1) && inR(I, J - 1) && inR(I - 1, J)){ const m = Math.min(lo.get(key), lo.get(gk(I - 1, J - 1)), lo.get(gk(I, J - 1)), lo.get(gk(I - 1, J))); if(HT[key] > m - .6){ HT[key] = m - .6; low++; } } }
  c.lowered = low; c.cells = LV.size; c.badCells = bad;
  const big = nv > 65535, vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 2, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 44, off); }      // the last two: forest, and how much is bare rock (for its texture)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, big ? new Uint32Array(TRI) : new Uint16Array(TRI), gl.STATIC_DRAW); gl.bindVertexArray(null);
  let mx = 0, mz = 0; for(let i = 0; i < nv; i++){ mx += VX[i]; mz += VZ[i]; } mx /= nv; mz /= nv; let r = 0; for(let i = 0; i < nv; i++) r = Math.max(r, Math.hypot(VX[i] - mx, VZ[i] - mz));
  c.mesh = {vao, n:TRI.length, type:big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, c:[mx, FALLS.fTop, mz], r:r + 30, verts:nv};
}
const inCreek = (x, z) => x >= CREEK.x0 && x <= CREEK.x0 + CREEK.nx - 1.001 && -z >= CREEK.y0 && -z <= CREEK.y0 + CREEK.ny - 1.001;
const BARY = new Float64Array(3);
function creekFind(x, z){      // the mesh's triangle under a point (game x, z), its corners' weights in BARY; -1 off the mesh
  const c = CREEK, G = c.gb, bi = Math.floor((x - c.x0) / 2), bj = Math.floor((-z - c.y0) / 2); if(bi < 0 || bj < 0 || bi >= G.nx || bj >= G.ny) return -1;
  const b = bj * G.nx + bi, T = c.tri;
  for(let k = G.start[b]; k < G.start[b + 1]; k++){ const t = G.list[k], o = t * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8];
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz), l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, l3 = 1 - l1 - l2;
    if(l1 >= -1e-5 && l2 >= -1e-5 && l3 >= -1e-5){ BARY[0] = l1; BARY[1] = l2; BARY[2] = l3; return t; } }
  return -1;
}
function creekHeight(x, z){ const t = creekFind(x, z); if(t < 0) return baseHeight(x, z); const T = CREEK.tri, o = t * 9; return BARY[0] * T[o + 1] + BARY[1] * T[o + 4] + BARY[2] * T[o + 7]; }
function creekNormal(x, z){ const t = creekFind(x, z); if(t < 0) return baseNormal(x, z); const N = CREEK.tn; return [N[t * 3], N[t * 3 + 1], N[t * 3 + 2]]; }
const creekCell = (x, z) => clamp(Math.round(-z - CREEK.y0), 0, CREEK.ny - 1) * CREEK.nx + clamp(Math.round(x - CREEK.x0), 0, CREEK.nx - 1);
const creekClear = (x, z) => CREEK && inCreek(x, z) && CREEK.clear[creekCell(x, z)];
// The fence: the band of rock up each side and round the bowl, from its foot (e = eI) to its lip (e = eL), on a fine grid; a signed
// distance to it (metres, negative inside) pushes anything round out of the rock, from below or from the rim
// The valley the falls are in: a wild, timbered canyon, not a ski slope. A strength on the world's cells (1 near the creek, nothing ~130 m
// out) that lets spruce stand in clumps up the steep sides, where the rest of the world leaves them bare, and puts dark rock bands and
// outcrops on the steepest faces, which no tree takes. It changes no height: the sides are as steep as they were, and as unclimbable.
function creekValley(){
  const c = CREEK, F = FALLS, pts = []; for(let i = 0; i < c.C.length; i += 4){ const q = c.C[i]; if(q[0] >= F.bowl.s - 80 && q[0] <= c.sIce + 120) pts.push([q[1], q[2]]); }
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for(const [x, y] of pts){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const i0 = clamp(Math.floor((x0 - 140 - X0) / CELL), 0, NC - 1), i1 = clamp(Math.ceil((x1 + 140 - X0) / CELL), 0, NC - 1), j0 = clamp(Math.floor((-y1 - 140 - Z0) / CELL), 0, NR - 1), j1 = clamp(Math.ceil((-y0 + 140 - Z0) / CELL), 0, NR - 1);
  const ni = i1 - i0 + 1, nj = j1 - j0 + 1, a = new Float32Array(ni * nj);
  for(let j = 0; j < nj; j++) for(let i = 0; i < ni; i++){ const x = X0 + (i0 + i) * CELL, y = -(Z0 + (j0 + j) * CELL); let d = 1e9;
    for(let p = 0; p + 1 < pts.length; p++){ const [ax, ay] = pts[p], [bx, by] = pts[p + 1], dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); d = Math.min(d, Math.hypot(ax + dx * t - x, ay + dy * t - y)); }
    a[j * ni + i] = smooth(135, 45, d); }
  c.val = {i0, j0, ni, nj, a};
}
function valleyAt(x, z){ const v = CREEK?.val; if(!v) return 0; const i = Math.round((x - X0) / CELL) - v.i0, j = Math.round((z - Z0) / CELL) - v.j0; return i < 0 || j < 0 || i >= v.ni || j >= v.nj ? 0 : v.a[j * v.ni + i]; }
function valleyRockAt(x, z, ny, h){      // 0..1: how much bare rock shows here (bands along the contours, and outcrops, on the steepest faces)
  const v = valleyAt(x, z); if(!v) return 0; const steep = smooth(.84, .6, ny); if(!steep) return 0;
  const band = smooth(.6, .72, .5 + .5 * Math.sin(h * .26 + 5 * vnoise(x / 60, z / 60))), crop = smooth(.5, .7, vnoise(x / 34 + 3.3, z / 34 - 5.1));
  return v * steep * Math.max(band * .85, crop);
}
const DARKROCK = SUMMER ? [.25, .24, .23] : [.2, .2, .23];
function valleyRock(col, k, ny, x, z){ const r = CREEK?.val ? valleyRockAt(x, z, ny, HT[k]) : 0; return r ? mix3(col, DARKROCK, r * .9) : col; }
function valleyForest(x, z, f){ const v = valleyAt(x, z); return v ? Math.max(f, v * (.3 + .65 * smooth(.32, .58, vnoise(x / 38 + 1.7, z / 38 + 9.2)))) : f; }      // spruce scattered up the sides, and in clumps
function creekRim(x, z){ const c = CREEK; if(!c || !inCreek(x, z)) return false; const q = creekCell(x, z); return c.surf[q] === ICE || c.clear[q] || (c.EL[q] > 0 ? c.E[q] - c.EL[q] < 9.4 : c.E[q] < 15); }      // the gully itself, its rim and the hedge: the creek's own trees there
function creekFence(){
  const c = CREEK, h = FALLS.fine, fx = Math.round((c.nx - 1) / h) + 1, fy = Math.round((c.ny - 1) / h) + 1, band = new Uint8Array(fx * fy);
  const lerp = (A, x, y) => { const i = Math.min(Math.floor(x), c.nx - 2), j = Math.min(Math.floor(y), c.ny - 2), u = x - i, v = y - j, q = j * c.nx + i; return mix(mix(A[q], A[q + 1], u), mix(A[q + c.nx], A[q + c.nx + 1], u), v); };
  for(let j = 0; j < fy; j++) for(let i = 0; i < fx; i++){ const e = lerp(c.E, i * h, j * h), s = lerp(c.S, i * h, j * h), eI = lerp(c.EI, i * h, j * h), eL = lerp(c.EL, i * h, j * h); band[j * fx + i] = eL > eI + .3 && e > eI && e < eL && s <= FALLS.sChoke + .6 ? 1 : 0; }
  const dist = on => { const d = new Float32Array(fx * fy), R2 = Math.SQRT2; for(let q = 0; q < d.length; q++) d[q] = band[q] === on ? 0 : 1e6;
    for(let j = 0; j < fy; j++) for(let i = 0; i < fx; i++){ const q = j * fx + i; if(i) d[q] = Math.min(d[q], d[q - 1] + 1); if(j){ d[q] = Math.min(d[q], d[q - fx] + 1); if(i) d[q] = Math.min(d[q], d[q - fx - 1] + R2); if(i < fx - 1) d[q] = Math.min(d[q], d[q - fx + 1] + R2); } }
    for(let j = fy - 1; j >= 0; j--) for(let i = fx - 1; i >= 0; i--){ const q = j * fx + i; if(i < fx - 1) d[q] = Math.min(d[q], d[q + 1] + 1); if(j < fy - 1){ d[q] = Math.min(d[q], d[q + fx] + 1); if(i < fx - 1) d[q] = Math.min(d[q], d[q + fx + 1] + R2); if(i) d[q] = Math.min(d[q], d[q + fx - 1] + R2); } }
    return d; };
  const out = dist(1), inn = dist(0), sd = new Float32Array(fx * fy); for(let q = 0; q < sd.length; q++) sd[q] = band[q] ? -(inn[q] - .5) * h : (out[q] - .5) * h;
  c.fence = {fx, fy, sd};
}
function fenceSD(x, y){      // map axes
  const c = CREEK, f = c.fence, h = FALLS.fine, gx = clamp((x - c.x0) / h, 0, f.fx - 1.001), gy = clamp((y - c.y0) / h, 0, f.fy - 1.001), i = Math.floor(gx), j = Math.floor(gy), u = gx - i, v = gy - j, q = j * f.fx + i;
  return mix(mix(f.sd[q], f.sd[q + 1], u), mix(f.sd[q + f.fx], f.sd[q + f.fx + 1], u), v);
}
// pushes a circle (game x, z, radius r) out of the rock and the boulders: [normal x, normal z, depth, what] or null
function creekPush(x, z, r, onFoot = false, cam = false){
  if(!CREEK || !inCreek(x, z)) return null; let best = null;
  const y = -z, sd = fenceSD(x, y);
  if(sd < r){ const g = .2, gx = fenceSD(x + g, y) - fenceSD(x - g, y), gy = fenceSD(x, y + g) - fenceSD(x, y - g), l = Math.hypot(gx, gy);
    if(l > 1e-6) best = [gx / l, -gy / l, r - sd, 'wall']; }
  for(const o of CREEK.rocks){ if(cam && (o.what === 'tree' || o.what === 'snag' || o.what === 'log')) continue;      // the camera passes over trunks lying low
    const or = o.what === 'tree' && onFoot ? Math.max(.05, .45 - r) : o.r, dx = x - o.x, dz = z - o.z; if(Math.abs(dx) > or + r || Math.abs(dz) > or + r) continue; const d = Math.hypot(dx, dz), dep = or + r - d;      // on foot the trunk stops you with your feet .45 m from its middle
    if(dep > 0 && d > 1e-4 && (!best || dep > best[2])) best = [dx / d, dz / d, dep, o.what]; }
  return best;
}
// one round thing (position p, velocity v, game axes) kept out of the rock: slides along it, losing what went into it (times bounce)
function creekKeepOut(p, v, r, bounce = 1, onFoot = false){
  let hit = null;
  for(let it = 0; it < 3; it++){ const h = creekPush(p[0], p[2], r, onFoot); if(!h) break; p[0] += h[0] * h[2]; p[2] += h[1] * h[2]; const vn = v[0] * h[0] + v[2] * h[1];
    if(vn < 0){ v[0] -= h[0] * vn * bounce; v[2] -= h[1] * vn * bounce; } if(!hit || vn < hit.vn) hit = {vn, what:h[3], n:[h[0], h[1]]}; }
  return hit;
}
function creekSay(key, text){ if(CREEK.said[key]) return; CREEK.said[key] = true; toast = {text, until:clock + 3.5}; }
// the sled: three circles down its length, about as wide as its skis. It stops at the fallen tree
function creekSled(s){
  if(!CREEK || fall || !inCreek(s.p[0], s.p[2])) return; const F = qrot(s.q, [0, 0, 1]), f = norm2([F[0], F[2]]), sp0 = Math.hypot(s.v[0], s.v[2]);
  for(const o of [1.05, .1, -.85]){ const c = [s.p[0] + f[0] * o, 0, s.p[2] + f[1] * o], c0 = c.slice(), h = creekKeepOut(c, s.v, .6, 1.3);
    if(h){ s.p[0] += c[0] - c0[0]; s.p[2] += c[2] - c0[2]; s.w = mul(s.w, .7); if(h.vn < -3) landed = Math.max(landed, -h.vn * .8);
      if(GORGE_SPLAT && h.what === 'wall' && h.vn < -GAG.faceV && !gagHit && -h.vn > .85 * sp0) gagHit = {kind:'face', c:[c[0] - h.n[0] * .6, heightAt(c[0], c[2]) + 1, c[2] - h.n[1] * .6], n:[h.n[0], 0, h.n[1]], wall:true};      // square into the gully's rock wall: the splat
      if(h.what === 'tree') creekSay('sledtree', QUAD ? "A tree's down across the creek. No getting the quad past that. On foot from here." : "A tree's down across the creek. On foot from here."); } }
}
// the round solid things: the fallen tree, boulders in the bowl, the fallen log, the feet of the frozen falls
// ---- Trees going over the edge: the ground is wearing away under the lip. A few clusters where the bank has given way, quiet stretches
// between; in each, trees at different stages of falling: just tilting with a bent trunk, leaning well out over the ice, or already
// slid down the bank with their tops by the creek. Mostly spruce, a bare poplar or two. Sites first (the gully's colours need the slumps),
// the trees themselves once the ground's mesh is made.
function creekLeanSites(){
  const c = CREEK, F = FALLS, C = c.C, L = c.lean = [], S = c.slump = [];
  const CL = [[331.5, 1, [[0, 1], [1.8, 0], [-2.3, 2]]], [322, -1, [[0, 0, 'p'], [2.5, 1]]], [311.5, 1, [[0, 2], [2, 1], [3.8, 0]]], [302.5, -1, [[0, 1], [-2.2, 2]]], [290.5, 1, [[0, 0], [2.3, 1, 'p']]], [285.5, -1, [[0, 1]]]];
  CL.forEach(([s0, sg, T], ci) => { let a = 1e9, b = -1e9;
    for(const [ds, stage, p] of T){ const s = s0 + ds, w = c.wAt(s), [x, y] = creekPoint(C, s, sg * (w + 3)), o = c.spot(x, y); a = Math.min(a, s); b = Math.max(b, s);
      L.push({s, sg, stage, ci, eL:o.eL, eI:o.eI, hR:o.hR, seed:L.length * 7.31 + 1.7, kind:p ? 'poplar' : 'spruce'}); }
    S.push({s:(a + b) / 2, sg, len:(b - a) / 2 + 2.4, a:a - 1.5, b:b + 1.5}); });
  S.push({s:F.slot.s + .2, sg:-1, len:2.6, a:F.slot.s - 1.6, b:F.slot.s + 1.8, fallen:true});      // where the spruce across the way in came down from
}
// Dead and dying spruce, for the trees gone over past about 45 degrees (and the fallen one): cards drawn here, not loaded. Four 128x256 cards
// in one 512x256 texture, the trunk up the middle of each (the trunk itself is the tube), its top at the top:
// 0, 1  dead: thin grey-brown branches, broken off short low down, denser and drooping towards the top, twigs, snow along some of them
// 2     dead, and still a few rusty needle tufts and some hanging lichen (on one or two trees only)
// 3     dying (about 25 to 45 degrees over): thin, browning needles on branches that still hold up
const DEADCARD = k => ['dead' + k, k * .25 + .004, (k + 1) * .25 - .004, 3.4, 8];
function deadCardTex(){
  const W = 128, H = 256, cv = document.createElement('canvas'); cv.width = W * 4; cv.height = H; const g = cv.getContext('2d'); g.lineCap = 'round';
  let r = 0; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, col = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
  const line = (P, w0, w1, c) => { for(let i = 0; i + 1 < P.length; i++){ g.strokeStyle = c; g.lineWidth = w0 + (w1 - w0) * i / (P.length - 1); g.beginPath(); g.moveTo(...P[i]); g.lineTo(...P[i + 1]); g.stroke(); } };
  for(let k = 0; k < 4; k++){ r = 7919 * (k + 3); const cx = k * W + W / 2, dying = k === 3, tufts = k === 2;
    for(let y = 7; y < H - 6; y += dying ? 4 + 5 * y / H : 2.6 + 7 * y / H){      // y down from the top; more of them up there
      const f = y / H, sd = R() < .5 ? -1 : 1, broken = !dying && R() < .15 + .45 * f, L = (W / 2 - 5) * (.22 + .78 * Math.pow(f, .7)) * (broken ? .18 + .25 * R() : .75 + .25 * R());
      const droop = dying ? -.15 + .35 * f + .2 * R() : .25 + .55 * (1 - f) + .25 * R(), P = [[cx + sd * 1.5, y]];
      for(let i = 1; i <= 5; i++){ const u = i / 5, a = droop * (.4 + u * .9); P.push([cx + sd * (1.5 + L * u * Math.cos(a * .6)), y + L * u * Math.sin(a) * .8]); }
      const bc = dying ? col([92, 80, 66], [122, 108, 92], R()) : col([104, 99, 94], [148, 142, 134], R()); line(P, dying ? 2.2 : 2.6, 1.1, bc);
      if(!SUMMER && !dying && R() < .45){ line(P.slice(0, 4).map(([x, yy]) => [x, yy - 1.3]), 1.6, 1, '#eef2f8'); }      // snow along it
      if(broken) continue;
      for(let j = 1; j < P.length - 1; j++){ const n = dying ? 0 : 1 + (R() < .5); for(let q = 0; q < n; q++){ const [x, yy] = P[j], a = Math.atan2(P[j + 1][1] - yy, P[j + 1][0] - x) + (R() < .5 ? -1 : 1) * (.5 + .4 * R()) + .25, l = 4 + 8 * R();
          line([[x, yy], [x + Math.cos(a) * l, yy + Math.sin(a) * l]], 1.2, 1, bc);
          if(tufts && R() < .12){ for(let s = 0; s < 7; s++){ const b = 6.3 * R(), ex = x + Math.cos(a) * l, ey = yy + Math.sin(a) * l; line([[ex, ey], [ex + Math.cos(b) * 3.5, ey + Math.sin(b) * 3.5]], 1.2, 1, col([136, 82, 46], [158, 100, 58], R())); } } } }
      if(tufts && R() < .3){ const [x, yy] = P[2 + Math.floor(R() * 3)]; let px = x, py = yy, Q = [[px, py]]; const l = 7 + 14 * R(); for(let i = 0; i < 5; i++){ px += (R() - .5) * 2.2; py += l / 5; Q.push([px, py]); } line(Q, 1.4, 1, col([160, 172, 140], [190, 196, 168], R())); }      // lichen hanging
      if(dying) for(let j = 0; j < P.length - 1; j++) for(let q = 0; q < 5; q++){ const u = R(), x = P[j][0] + (P[j + 1][0] - P[j][0]) * u, yy = P[j][1] + (P[j + 1][1] - P[j][1]) * u, a = 1.2 + R() * 1.1, l = 2.5 + 2.5 * R(), s2 = q % 2 ? 1 : -1;
          if(R() < .45) continue; line([[x, yy], [x + Math.cos(a) * l * sd, yy + s2 * Math.sin(a) * l * .7]], 1.3, 1, R() < .4 ? col([66, 80, 54], [84, 94, 60], R()) : col([112, 100, 62], [136, 116, 72], R())); }      // thinning, browning needles
    } }
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.bindTexture(gl.TEXTURE_2D, null);
  return {tex, canvas:cv};
}
const RPLATE = [[.145, .127, .113], [.18, .16, .142], [.118, .104, .095], [.22, .205, .188], [.3, .295, .285]], RPROOT = [.23, .2, .175];      // root plates: dark peat, a lighter soil, darker still, grey soil, a stone; the roots
function rplateTri(m, a, b, c, out){      // one wedge of a root plate's face (a, b on its rim, c the middle), cut into small bits, each its own shade by where it is
  const sh = p => { const h = hash(p[0] * 7.31 + p[2] * 3.17, p[1] * 5.3); return RPLATE[h < .42 ? 0 : h < .7 ? 1 : h < .9 ? 2 : h < .98 ? 3 : 4]; }, N = 4, P = (i, u) => mix3(c, mix3(a, b, u), i / N);
  for(let i = 0; i < N; i++) for(let k = 0; k < 2; k++){ const u0 = k / 2, u1 = (k + 1) / 2, p00 = P(i, u0), p01 = P(i, u1), p10 = P(i + 1, u0), p11 = P(i + 1, u1);
    if(!i){ m.tri(p10, p11, c, sh(mix3(p10, p11, .4)), out); continue; } m.tri(p00, p10, p11, sh(mix3(p00, p10, .6)), out); m.tri(p00, p11, p01, sh(mix3(p01, p11, .6)), out); } }
function creekLean(){
  const c = CREEK, C = c.C, m = new Mesh(), cd = [], dd = [], H = (x, y) => creekHeight(x, -y), G = (x, y, h) => [x, h, -y];
  const DEAD = [[.45, .41, .37], [.39, .36, .33], [.5, .46, .41]];      // weathered grey-brown, the bark half gone
  const BARK = [[.33, .27, .22], [.28, .23, .19], [.38, .31, .25]], PBARK = [[.56, .58, .52], [.47, .49, .44], [.63, .64, .59]], EARTH = [.31, .25, .2], EARTH2 = [.23, .19, .16], SNOWL = [.9, .92, .96], ROOT = [.33, .26, .2], STICK = [[.36, .3, .25], [.42, .38, .33], [.28, .24, .2]];
  const ptAt = (s, e, sg) => creekPoint(C, s, sg * (c.wAt(s) + e)), inDir = (s, sg) => { const t = c.tanAt(s); return [sg * t[4], -sg * t[3]]; }, dnDir = s => { const t = c.tanAt(s); return [t[3], t[4]]; };      // map axes
  const eAt = (s, sg, k) => { const [x, y] = ptAt(s, 3, sg), o = c.spot(x, y); return o[k]; };
  const snag = (p, r) => c.rocks.push({x:p[0], z:p[2], r, vr:r, h:0, what:'snag', skip:true});
  // a trunk: rings round a line of points, snow on the faces turned up when it's lying over far enough
  const tube = (P, R, cols, lean, aRef) => { const N = P.length, rings = P.map((p, i) => { const t = norm(sub(P[Math.min(N - 1, i + 1)], P[Math.max(0, i - 1)])), a = aRef ? norm(sub(aRef, mul(t, dot(aRef, t)))) : norm(cross(t, [0, 1, 0])), b = cross(a, t);
      return [...Array(6)].map((_, q) => { const an = 2 * Math.PI * q / 6, v = add(p, add(mul(a, Math.cos(an) * R[i]), mul(b, Math.sin(an) * R[i]))); v.bq = q; v.bi = i; return v; }); });
    const sd = P[0][0] * .37, bark = v => cols[0].map(x => x * (.78 + .34 * hash(v.bq, sd)) * (.9 + .2 * vnoise(v.bi * .45 + sd, v.bq * 1.7)));      // one bark all along it: its grain in streaks down the trunk
    for(let i = 0; i + 1 < N; i++) for(let q = 0; q < 6; q++){ const A = rings[i], B = rings[i + 1], ctr = mul(add(P[i], P[i + 1]), .5), f = sub(mul(add(A[q], A[(q + 1) % 6]), .5), P[i]), up = f[1] / (Math.hypot(...f) || 1);
      m.quad(A[q], A[(q + 1) % 6], B[(q + 1) % 6], B[q], lean && up > .55 && !SUMMER ? SNOWL : bark, ctr); }
    const e = P[N - 1], B = rings[N - 1]; for(let q = 0; q < 6; q++) m.tri(B[q], B[(q + 1) % 6], add(e, mul(norm(sub(e, P[N - 2])), .15)), cols[0], P[N - 2]); };
  // the needles: two cards crossed along the trunk, bending with it; the upper edge lighter where the snow lies, the under side dark
  const cardsAlong = (P, side, card, half, tint, out = cd) => { const [, u0, u1, cw, ch] = typeof card === 'number' ? CARDS[card] : card, N = P.length; let len = 0; for(let i = 1; i < N; i++) len += Math.hypot(...sub(P[i], P[i - 1]));
    const W = cw * len / ch * .5, um = (u0 + u1) / 2, V = []; let run = 0;
    for(let i = 0; i < N; i++){ if(i) run += Math.hypot(...sub(P[i], P[i - 1])); const t = norm(sub(P[Math.min(N - 1, i + 1)], P[Math.max(0, i - 1)])), a = side(i, t), b = norm(cross(a, t)), v = 1 - run / len;
      V.push({p:P[i], a, b:b[1] < 0 ? mul(b, -1) : b, v}); }
    for(let i = 0; i + 1 < N; i++){ const A = V[i], B = V[i + 1];
      for(const [k, lo, hi] of [['a', -1, 1], ['b', half ? 0 : -1, 1]]){ const w0 = lo * W, w1 = hi * W, ua = lo < 0 ? u0 : um, ub = u1, ti = s => tint * (k === 'b' ? (s > 0 ? 1.12 : .7) : .96);
        const p = (X, w) => add(X.p, mul(X[k], w)), q = [[p(A, w0), ua, A.v, ti(w0)], [p(A, w1), ub, A.v, ti(w1)], [p(B, w1), ub, B.v, ti(w1)], [p(B, w0), ua, B.v, ti(w0)]];
        for(const j of [0, 1, 2, 0, 2, 3]) out.push(...q[j][0], 0, 0, q[j][1], q[j][2], q[j][3]); } } };
  // a root plate torn up on edge: a ragged disc of earth across the trunk's foot, snow along its top, roots hanging off its lower edge
  const plate = (pc, t, r, seed) => { let a = cross(t, [0, 1, 0]); a = Math.hypot(...a) < .2 ? [1, 0, 0] : norm(a); const b = cross(a, t);
    const PL = [...Array(12)].map((_, q) => { const an = 2 * Math.PI * q / 12, rr = r * (.75 + .4 * hash(q, seed)); return add(mul(a, Math.cos(an) * rr), mul(b, Math.sin(an) * rr)); });
    const pt = (q, off) => add(add(pc, mul(t, off)), PL[q % 12]);
    for(let q = 0; q < 12; q++){ rplateTri(m, pt(q, .12), pt(q + 1, .12), add(pc, mul(t, .12)), add(pc, mul(t, -1))); rplateTri(m, pt(q, -.32), pt(q + 1, -.32), add(pc, mul(t, -.5)), add(pc, mul(t, 1)));
      m.quad(pt(q, .12), pt(q + 1, .12), pt(q + 1, -.32), pt(q, -.32), PL[q][1] > r * .45 && !SUMMER ? SNOWL : RPLATE[q % 2 ? 2 : 0], pc); }
    for(let q = 0; q < 8; q++){ const an = 2 * Math.PI * (q + hash(q, seed * 1.3)) / 8, p0 = add(pc, add(mul(a, Math.cos(an) * r * .8), mul(b, Math.sin(an) * r * .8))); if(p0[1] > pc[1] + r * .3) continue;
      const len = .5 + 1.1 * hash(q, seed * 2.1); m.beam(p0, add(p0, [(hash(q, 3.3) - .5) * .5, -len, (hash(q, 4.4) - .5) * .5]), .06, .06, RPROOT); } };
  const pit = (x, y, r, seed) => { const P = [...Array(10)].map((_, q) => { const an = 2 * Math.PI * q / 10, rr = r * (.75 + .4 * hash(q, seed)), px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr; return G(px, py, H(px, py) + .07); });
    const ctr = G(x, y, H(x, y) + .02); for(let q = 0; q < 10; q++) m.tri(P[q], P[(q + 1) % 10], ctr, q % 3 ? EARTH2 : EARTH, {dir:[0, 1, 0]}); };
  c.leanInfo = []; let k0 = 0, nDead = 0;
  for(const T of c.lean){ const h = hash(T.seed, 2.9), h2 = hash(T.seed, 6.1), pop = T.kind === 'poplar', cols = pop ? PBARK : BARK, card = pop ? 4 + (h > .5 ? 1 : 0) : [0, 1, 3][Math.floor(h2 * 3)];
    const dIn = inDir(T.s, T.sg), dDn = dnDir(T.s), sk = (h - .5) * .7, dir = norm2([dIn[0] + dDn[0] * sk, dIn[1] + dDn[1] * sk]);
    let P = [], R = [], Lt;
    if(T.stage < 2){      // still rooted at the lip: tilting with a bent trunk (its top grown back towards the sky), or leaning well out
      const [bx, by] = ptAt(T.s, T.eL + (T.stage ? .15 : .4), T.sg), g = H(bx, by); Lt = (T.stage ? 9 : 8) + 4 * h2; const th0 = T.stage ? .95 + .2 * h : pop ? .3 + .16 * h : [.36, .62, .7][k0++ % 3], N = 8; T.tilt = T.stage ? th0 - .14 : th0;
      let p = G(bx, by, g - .25); P.push(p);
      for(let i = 0; i < N; i++){ const u = (i + .5) / N, th = T.stage ? th0 - .28 * u : th0 * (1 - .9 * u), sn = Math.sin(th); p = add(p, mul([dir[0] * sn, Math.cos(th), -dir[1] * sn], Lt / N)); P.push(p); }
      T.bx = bx; T.by = by; snag(P[0], .38);
      if(T.stage){ plate(add(P[0], [0, .25, 0]), norm(sub(P[1], P[0])), (1 + .3 * h) * Lt / 10, T.seed); pit(bx - dir[0] * .9, by - dir[1] * .9, .85, T.seed); } }
    else {      // slid down: lying along the bank, its root plate where it stopped half way down, its top out by the ice at the side
      const sgn = h > .5 ? 1 : -1, eB = mix(T.eI, T.eL, .55), eT = T.eI - .3, sB = T.s, [bx, by] = ptAt(sB, eB, T.sg); Lt = 8 + 3 * h2;
      const gB = H(bx, by), [tx0, ty0] = ptAt(sB, eT, T.sg), drop = gB - H(tx0, ty0), across = eB - eT, along = Math.sqrt(Math.max(1, Lt * Lt - across * across - drop * drop)), sT = sB + sgn * along, N = 9;
      for(let i = 0; i <= N; i++){ const u = i / N, s = mix(sB, sT, u), e = mix(eB, eT, u), [x, y] = ptAt(s, e, T.sg), r = mix(.2 + .015 * Lt, .05, u); P.push(G(x, y, H(x, y) + r * .8 + .04)); }
      T.bx = bx; T.by = by; T.tx = P[N][0]; T.ty = -P[N][2]; T.tilt = Math.PI / 2;
      plate(add(P[0], [0, .35, 0]), norm(sub(P[1], P[0])), (1 + .25 * h) * Lt / 10, T.seed); const lp = ptAt(sB, T.eL + .5, T.sg); pit(lp[0], lp[1], .8, T.seed);
      for(let i = 0; i <= N; i++){ const e = mix(eB, eT, i / N); if(e < T.eI + 1.4 && i < N) for(let k = 0; k < 2; k++){ const p = mix3(P[i], P[i + 1], k / 2); snag(p, .3); } } }
    const r0 = .2 + .015 * Lt; for(let i = 0; i < P.length; i++) R.push(mix(r0, .05, i / (P.length - 1)));
    const look = pop || T.tilt < .44 ? 'live' : T.tilt < .79 ? 'dying' : 'dead'; T.look = look;      // past about 45 degrees: dead; 25 to 45: dying; under 25: as it was
    tube(P, R, look === 'dead' ? [DEAD[nDead % 3]] : cols, T.stage > 0 || pop, T.stage < 2 ? [dir[1], 0, dir[0]] : null);
    const dir3 = [dir[0], 0, -dir[1]], side = T.stage < 2 ? (i, t) => norm([-dir3[2], 0, dir3[0]]) : (i, t) => { const n = creekNormal(P[i][0], P[i][2]); return norm(cross(t, n)); };
    const Pc = T.stage < 2 ? P : P.map((p, i) => add(p, mul(creekNormal(p[0], p[2]), .25)));
    if(look === 'live') cardsAlong(Pc, side, card, T.stage === 2, .86 + .2 * h2);
    else if(look === 'dying') cardsAlong(Pc, side, DEADCARD(3), T.stage === 2, .9 + .15 * h2, dd);
    else { cardsAlong(Pc, side, DEADCARD(nDead === 0 || nDead === 4 ? 2 : nDead % 2), T.stage === 2, .92 + .16 * h2, dd);      // the tufts and lichen on two of them only
      for(let i = 1; i < P.length - 1; i++) for(let q = 0; q < 2; q++){ if(hash(i * 2 + q, T.seed) < .35) continue;      // snapped stubs all along it
        const t = norm(sub(P[i + 1], P[i])), an = 6.283 * hash(i, T.seed + q), a = norm(cross(t, [0, 1, 0])), b = cross(a, t), d = add(mul(a, Math.cos(an)), mul(b, Math.sin(an))), p = mix3(P[i], P[i + 1], hash(q, i + T.seed));
        m.beam(p, add(p, mul(norm(add(d, mul(t, .35))), R[i] + .2 + .35 * hash(i, q + 9))), .055, .05, DEAD[(i + q) % 3]); }
      nDead++; }
    if(pop) for(let i = 0; i < 6; i++){ const k = 3 + Math.floor(hash(i, T.seed) * (P.length - 4)), p = P[k], br = add(p, mul(norm(add([hash(i, 1.1) - .5, .6, hash(i, 2.2) - .5], mul(norm(sub(P[k + 1], p)), .8))), 1 + 1.5 * hash(i, 3.3))); m.beam(p, br, .06, .06, PBARK[i % 3]); }
    c.leanInfo.push({stage:T.stage, kind:T.kind, look:T.look, tilt:+(T.tilt * 57.3).toFixed(0), base:P[0].map(v => +v.toFixed(1)), top:P.at(-1).map(v => +v.toFixed(1)), len:+Lt.toFixed(1)}); }
  // at each slump: the lip undercut, its snow overhanging a raw earth face with roots hanging out of it; clods of earth down the bank,
  // the snow broken up over them; and broken branches lying about
  for(const S of c.slump){ const sg = S.sg;
    for(let s = S.a; s < S.b; s += .7){ const s2 = Math.min(S.b, s + .7), mk = s => { const eL = eAt(s, sg, 'eL'), [x, y] = ptAt(s, eL, sg), g = H(x, y), d = inDir(s, sg), j = .15 * vnoise(s * 1.7, sg * 3);
        const at = (o, dy) => G(x + d[0] * o, y + d[1] * o, g + dy); return {top:at(-.2, .3 + j), out:at(.95 + j * 2, .1 + j), und:at(.75 + j, -.08), ftop:at(.3, -.04), fbot:at(.58, -1.25 - j * 3), back:at(-1.5, -1)}; };
      const A = mk(s), B = mk(s2);
      m.quad(A.top, B.top, B.out, A.out, SUMMER ? [.3, .36, .18] : SNOWL, {dir:[0, 1, 0]}); m.quad(A.out, B.out, B.und, A.und, SUMMER ? [.26, .26, .17] : [.78, .82, .88], A.back); m.quad(A.und, B.und, B.ftop, A.ftop, SUMMER ? [.22, .19, .15] : [.66, .7, .78], A.back);      // summer: sod hanging over, not snow
      m.quad(A.ftop, B.ftop, B.fbot, A.fbot, p => { const k = .75 + .5 * vnoise(p[0] * 1.7, p[2] * 1.7); return (p[1] > A.ftop[1] - .3 ? EARTH : EARTH2).map(v => v * k); }, A.back);
      if(hash(s * 1.9, sg + 2) < .7){ const p0 = mix3(A.ftop, A.fbot, .25 + .4 * hash(s, 9.1)); m.beam(p0, add(p0, [(hash(s, 1.4) - .5) * .4, -.5 - .9 * hash(s, 2.8), (hash(s, 3.7) - .5) * .4]), .05, .05, ROOT); } }
    for(let k = 0; k < (S.fallen ? 3 : 6); k++){ const s = mix(S.a, S.b, hash(k, S.s)), eI = eAt(s, sg, 'eI'), eL = eAt(s, sg, 'eL'), e = mix(eI + 1.3, eL - .6, hash(k, S.s * 1.7)), [x, y] = ptAt(s, e, sg), r = .2 + .22 * hash(k, 5.5), g = H(x, y);      // clods of earth, snow on some
      const V6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((v, q) => G(x + v[0] * r * (.8 + .4 * hash(q, k)), y + v[2] * r * (.8 + .4 * hash(q, k + 3)), g + v[1] * r * .7 * (.8 + .4 * hash(q, k + 5)))), ctr = G(x, y, g), top = hash(k, 7.7) < .5 && !SUMMER ? SNOWL : EARTH;
      for(const [i0, i1] of [[0, 4], [4, 1], [1, 5], [5, 0]]) for(const v of [2, 3]) m.tri(V6[i0], V6[i1], V6[v], v === 2 ? top : EARTH2, ctr); }
  }
  // broken branches and small deadfall: on the banks round the slumps, and lying at the edges of the ice all the way up
  const stick = (x, y, len, an, k) => { const ax = Math.cos(an) * len / 2, ay = Math.sin(an) * len / 2, a = G(x - ax, y - ay, H(x - ax, y - ay) + .05), b = G(x + ax, y + ay, H(x + ax, y + ay) + .05), th = len > 1.8 ? .14 : .07;
    m.beam(a, b, th, th * .85, STICK[k % 3]); if(hash(k, 4.1) < .5 && !SUMMER) m.beam(add(a, [0, th * .6, 0]), add(b, [0, th * .6, 0]), th * .7, .03, SNOWL);
    for(let j = 0; j < 2; j++){ const p = mix3(a, b, .3 + .4 * hash(k, j)), sd = j ? 1 : -1, q = add(p, [Math.cos(an + sd * .9) * .45, .12, -Math.sin(an + sd * .9) * .45]); m.beam(p, q, .035, .035, STICK[(k + 1) % 3]); } };
  let ns = 0;
  for(const S of c.slump){ for(let k = 0; k < 4; k++){ const s = mix(S.a - 2, S.b + 2, hash(k, S.s * 3.3)), up = hash(k, S.s * 4.4) < .5, e = up ? eAt(s, S.sg, 'eL') + 1 + 4 * hash(k, 1.9) : eAt(s, S.sg, 'eI') + 1 + .6 * hash(k, 2.9), [x, y] = ptAt(s, e, S.sg);
      stick(x, y, .8 + 1.4 * hash(k, S.s), hash(k, S.s * 5.5) * 6.3, ns++); } }
  for(let s = 297; s < 336; s += 2.3 + 2.2 * hash(s, 8.8)) for(const sg of [1, -1]) if(hash(s, sg * 3.1) < .45){ const e = eAt(s, sg, 'eI') + .95 + .6 * hash(s, sg), [x, y] = ptAt(s, e, sg), dn = dnDir(s);
    stick(x, y, .7 + 1.1 * hash(sg, s), Math.atan2(dn[1], dn[0]) + (hash(s, 1.3) - .5) * 1.4, ns++); }
  c.sticks = ns;
  if(c.tree){ const T = c.tree, P = [];      // the fallen spruce across the way in: its crown up the bank, dead (its trunk and where you climb it are as they were)
    for(let d = T.tip - .8; d <= T.tip + 2.7; d += .7){ const x = T.c[0] + T.ax[0] * d, z = T.c[2] + T.ax[1] * d; P.push([x, Math.max(T.cy + .05, creekHeight(x, z) + .35), z]); }
    const S3 = [T.n[0], 0, T.n[1]]; cardsAlong(P, () => norm(add([0, 1, 0], S3)), DEADCARD(0), false, .95, dd); cardsAlong(P, () => norm(sub([0, 1, 0], S3)), DEADCARD(1), false, .85, dd); }
  c.leanM = m.upload();
  if(dd.length){ const a = new Float32Array(dd), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
    gl.bindVertexArray(null); c.deadC = {vao, n:a.length / 8, ...deadCardTex()}; }
  const a = new Float32Array(cd), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
  gl.bindVertexArray(null); c.leanC = {vao, n:a.length / 8};
}
function creekRocks(){
  const c = CREEK, F = FALLS, C = c.C, R = c.rocks, put = (x, y, r, h, what) => { R.push({x, z:-y, r:r * .97, vr:r, h, g:creekHeight(x, -y), what, seed:R.length * 1.37 + .5}); };
  // the fallen spruce: level across the floor (its top .85 m up) from its root plate against the rock on the right to its top in the bank
  // on the left; circles all along it, from the rock on one side to the rock on the other, so there's no way round its ends
  { const s = F.slot.s, t = c.tanAt(s), fl = c.floorAt(s), w = c.wAt(s), [x, y] = creekPoint(C, s, 0), r = .33;
    c.tree = {s, c:[x, fl, -y], n:[t[3], -t[4]], ax:[-t[4], -t[3]], top:fl + .85, r, cy:fl + .85 - r, w, root:-(w + .7), tip:w + F.eI + .4};
    for(let d = -(w + F.eI + .4); d <= w + F.eI + .4; d += .3){ const [px, py] = creekPoint(C, s, d); R.push({x:px, z:-py, r, vr:r, h:0, what:'tree', skip:true}); } }
  const dir = t => [Math.cos(t), Math.sin(t)], wallAt = (t, e) => { const r = c.bowlR(t) + e; return [c.bx + Math.cos(t) * r, c.by + Math.sin(t) * r]; };
  for(const [dt, r, h] of [[1.05, 1.1, 1.3], [1.55, .7, .8], [2.25, 1.3, 1.4], [2.75, .8, .9], [-1.0, .9, 1.0], [-2.0, 1.2, 1.2], [-2.55, .6, .7], [-1.45, .55, .6]]){      // in the bowl, by the foot of the banks
    const [x, y] = wallAt(c.back + dt, -(r * .7 + .6)), [s, d] = creekSD(C, x, y);
    if(s >= F.pool.s - 2 && s <= F.sTop + 3 && Math.abs(d) < F.wChute + r + .6) continue; if(Math.hypot(x - c.px, y - c.py) < F.pool.R + r + .4) continue; put(x, y, r, h, 'rock'); }
  // a few boulders on the banks: up on the snow above the lip, and sat on ledges part way down, well clear of the ice
  for(let i = 0; i < 16; i++){ const s = 292 + 44 * hash(i, 6.6), sg = hash(i, 2.4) < .5 ? 1 : -1, w = c.wAt(s), [x0, y0] = creekPoint(C, s, sg * (w + 3)), o = c.spot(x0, y0), hi = i < 9;
    if(!hi && o.eL - o.eI < 3.4) continue; if(c.lean.some(T => Math.abs(T.s - s) < 3 && T.sg === sg)) continue;
    const e = hi ? o.eL + 1.3 + 3 * hash(i, 3.8) : o.eI + 1.9 + (o.eL - o.eI - 2.6) * hash(i, 4.9), [x, y] = creekPoint(C, s, sg * (w + e)), r = hi ? .5 + .45 * hash(i, 5.1) : .35 + .25 * hash(i, 5.1);
    if(creekNormal(x, -y)[1] < (hi ? .7 : .45)) continue; put(x, y, r, r * 1.1, 'rock'); }
  // the fallen log: its root end up on a boulder by the bank, its top lying out towards the pool
  { const t = c.back - 1.75, [ax, ay] = wallAt(t, -1.7), [ux, uy] = norm2([ax - c.px, ay - c.py]), bx2 = c.px + ux * (F.pool.R + .9) + uy * 1.2, by2 = c.py + uy * (F.pool.R + .9) - ux * 1.2;
    put(ax, ay, .75, .8, 'rock'); const ga = creekHeight(ax, -ay) + .95, gb = creekHeight(bx2, -by2) + .2, L = Math.hypot(bx2 - ax, by2 - ay);
    c.log = {a:[ax, ga, -ay], b:[bx2, gb, -by2]}; for(let t2 = .9; t2 <= L; t2 += .45){ const u = t2 / L; R.push({x:mix(ax, bx2, u), z:-mix(ay, by2, u), r:.27, vr:.27, h:0, what:'log', skip:true}); } }
  // the frozen falls: two big columns with a dark gap between, thinner ones hanging either side, all against the sheer rock at the back
  c.cols = [];
  const hang = [...Array(9)].map((_, i) => { const r = hash(i, 3.3); return [-4.6 + 9.2 * (i + .5 * hash(i, 1.7)) / 9, .1 + .35 * r, .25 + .5 * r, .15 + .45 * hash(i, 5.9)]; });      // thinner ones of all lengths in between
  for(const [off, hw, dd, frac] of [[-1.85, 1.45, 1.5, 1], [1.55, 1.3, 1.35, 1], [-3.95, .45, .7, .55], [3.6, .5, .75, .7], [-3.2, .3, .5, .35], [2.85, .25, .45, .45], [-.08, .16, .3, .25], ...hang]){
    const t = c.back + off / F.bowl.R, o = dir(t), [ex, ey] = wallAt(t, .05), P = c.spot(ex, ey), r0 = c.bowlR(t), base = P.fl + P.hI;
    const [tx, ty] = wallAt(t, P.eL + .3), top = creekHeight(tx, -ty) + .12, [gx, gy] = wallAt(t, -1.6), floor = creekHeight(gx, -gy), [fx, fy] = wallAt(t, P.eI);
    c.cols.push({t, fx, fy, o, hw, dd, frac, top, floor, r0, eI:P.eI, wR:P.eL - P.eI, base});
    if(frac === 1 && !SUMMER) for(const sd of [-.5, .5]) put(fx - o[0] * .55 + -o[1] * sd * hw, fy - o[1] * .55 + o[0] * sd * hw, Math.min(1.05, hw * .7), 0, 'ice');
  }
}
// everything solid that's not the ground: the frozen falls, the cornice along the lip and its icicles, the fallen tree, boulders, the log, stakes
function buildCreekProps(){
  const c = CREEK, F = FALLS, C = c.C, m = new Mesh(), H = (x, y) => creekHeight(x, -y), G = (x, y, h) => [x, h, -y];
  const SNOWL = [.9, .92, .96], ICEC2 = [[.5, .76, .78], [.64, .85, .86], [.38, .66, .7], [.78, .92, .92], [.45, .72, .75]];
  // the cornice: snow blown out over the lip of the rock, its underside shadowed, icicles off it here and there; over the falls just icicles
  for(const {tag, pts} of c.feat) if(tag === 'lip' && !SUMMER) for(let i = 0; i + 1 < pts.length; i++){ const p = pts[i], q = pts[i + 1]; if(Math.hypot(q.x - p.x, q.y - p.y) > 2.6) continue;
    if(p.back <= .5){ const [ps, pd] = creekSD(C, p.x, p.y); if(c.slump.some(S => Math.sign(pd) === S.sg && ps > S.a - .4 && ps < S.b + .4)) continue; }      // where the bank's given way the slump has its own
    if(p.back > .5){ if(hash(p.x * 1.7, p.y) < .75){ const len = .4 + 2.4 * hash(p.x, 5.5) ** 2, g = H(p.x, p.y); m.cone(p.x - p.ox * .15, g - len, -(p.y - p.oy * .15), 0, .06 + .1 * hash(p.y, 2.2), len, 5, ICEC2[i % 5]); } continue; }
    if(p.hR < 2.8) continue;
    const at = (P, e, dy) => G(P.x + P.ox * e, P.y + P.oy * e, H(P.x, P.y) + dy), o1 = .3 + .25 * hash(i, p.x), o2 = .3 + .25 * hash(i + 1, q.x), up = .12 + .1 * hash(p.y, i);
    const Tp = G(p.x + p.ox * .5, p.y + p.oy * .5, H(p.x + p.ox * .5, p.y + p.oy * .5) + .05), Tq = G(q.x + q.ox * .5, q.y + q.oy * .5, H(q.x + q.ox * .5, q.y + q.oy * .5) + .05);
    const Fp = at(p, -o1, up), Fq = at(q, -o2, up), Up = at(p, -o1 * .5, -.35), Uq = at(q, -o2 * .5, -.35), Bp = at(p, -.05, -.5), Bq = at(q, -.05, -.5), back = G(p.x + p.ox * 2, p.y + p.oy * 2, H(p.x, p.y) - .6);
    m.quad(Tp, Tq, Fq, Fp, SNOWL, {dir:[0, 1, 0]}); m.quad(Fp, Fq, Uq, Up, [.8, .84, .9], back); m.quad(Up, Uq, Bq, Bp, [.7, .74, .82], back);
    if(hash(p.x * 3.1, p.y) < .4){ const len = .3 + 1.3 * hash(p.y, 7.7) ** 1.5; m.cone(Up[0], Up[1] - len, Up[2], 0, .05 + .06 * hash(p.x, 1.3), len, 4, ICEC2[i % 5]); } }
  // the falls: each column a stack of rings up the sheer rock at the back, fluted top to bottom so it catches the light in long streaks,
  // blue-green in the grooves and pale on the ridges, bulging and running together at the foot, icicles all down its edges
  const ICED = [.13, .42, .46], ICEP = [.76, .93, .9], vc = p => p.c || ICED;
  if(!SUMMER) c.cols.forEach((k, ci) => {
    const T = [-k.o[1], k.o[0]], bot = k.frac === 1 ? k.floor - .3 : k.top - k.frac * (k.top - k.floor), nl = Math.max(3, Math.ceil((k.top - bot) / .9)), rings = [], NQ = 12, FQ = [...Array(NQ)].map((_, q) => hash(q, ci * 2.3 + .7));
    for(let l = 0; l <= nl; l++){ const y = mix(bot, k.top, l / nl), u = l / nl;
      let hw = k.hw * (1 + .1 * Math.sin(y * 1.3 + ci * 9) + .3 * (vnoise(y * .5, ci * 3.1) - .5) + .28 * (vnoise(y * 1.4 + 7, ci * 5.3) - .5)), dd = k.dd * (.78 + .16 * Math.sin(y * 1.1 + ci * 5) + .2 * (vnoise(y * .4 + 4, ci) - .5));
      if(k.frac === 1){ dd += 1.2 * smooth(1.8, 0, y - k.floor); hw *= 1 + .25 * smooth(1.5, 0, y - k.floor); } else { hw *= mix(.12, 1, smooth(0, .7, u)); dd *= mix(.3, 1, smooth(0, .7, u)); }
      const ef = k.r0 + k.eI + clamp((y - k.base) / Math.max(1, k.top - k.base), 0, 1) * k.wR - dd * .45, cx = c.bx + k.o[0] * ef, cy = c.by + k.o[1] * ef, ring = [];
      for(let q = 0; q < NQ; q++){ const ph = 2 * Math.PI * q / NQ, j = l === 0 || l === nl ? 1 : (.8 + .32 * FQ[q]) * (.95 + .1 * vnoise(y * .3 + ci * 5, q * 1.9)) * (1 + .34 * (hash(l * 7 + q, ci * 1.9) - .45) * Math.cos(ph) ** 2), a = Math.cos(ph) * hw * j, b = Math.sin(ph) * dd * .5 * j, p = G(cx + T[0] * a - k.o[0] * b, cy + T[1] * a - k.o[1] * b, y);
        p.c = mix3(ICED, ICEP, clamp(.05 + .8 * FQ[q] ** 1.5 + .5 * (vnoise(q * 1.3 + ci * 7, y * .2) - .5) + .3 * smooth(1.6, 0, y - k.floor) + .15 * smooth(k.top - 1.5, k.top, y), 0, 1)); ring.push(p); }
      rings.push({ring, c:G(cx, cy, y)}); }
    for(let l = 0; l < nl; l++) for(let q = 0; q < NQ; q++){ const A = rings[l].ring, B = rings[l + 1].ring; m.quad(A[q], A[(q + 1) % NQ], B[(q + 1) % NQ], B[q], vc, mul(add(rings[l].c, rings[l + 1].c), .5)); }
    const tc = add(rings[nl].c, [0, .25, 0]); for(let q = 0; q < NQ; q++) m.tri(rings[nl].ring[q], rings[nl].ring[(q + 1) % NQ], tc, ICEP, rings[nl].c);      // the crown over the lip
    if(k.frac < 1){ const tip = add(rings[0].c, [0, -.5 - k.hw, 0]); for(let q = 0; q < NQ; q++) m.tri(rings[0].ring[q], rings[0].ring[(q + 1) % NQ], tip, vc, rings[1].c); }      // a hanging column ends in a point
    for(let n = 0; n < (k.frac === 1 ? 20 : 5); n++){ const l = Math.min(nl, 1 + Math.floor((nl - 1) * hash(n, ci * 4.1))), q = [0, 1, 11, 5, 6, 7, 8, 9, 10][Math.floor(hash(n * 3, ci) * 9)], r = rings[l].ring[q], len = .35 + 1.5 * hash(n, ci * 1.9) ** 1.5;      // icicles down its edges and face
      m.cone(r[0], r[1] - len, r[2], 0, .04 + .06 * hash(n, ci), len, 4, mix3(ICED, ICEP, .35 + .6 * hash(n, 7.3))); }
  });
  // the fallen spruce: a tapering seven-sided trunk with snow on its upper faces, the root plate torn up against the rock with roots
  // and earth hanging off it, and at the other end its top's branches spread up the snow of the bank
  if(c.tree){ const BARK = [[.36, .29, .23], [.3, .24, .19], [.41, .34, .27]], T = c.tree, A3 = [T.ax[0], 0, T.ax[1]], S3 = [T.n[0], 0, T.n[1]], at = (d, dy = 0) => [T.c[0] + T.ax[0] * d, T.cy + dy, T.c[2] + T.ax[1] * d], rad = d => T.r + (0 - d) * .017;
    const ring = (d, r) => [...Array(7)].map((_, q) => { const a = 2 * Math.PI * q / 7 + .2, v = add(at(d), add(mul(S3, Math.cos(a) * r), [0, Math.sin(a) * r, 0])); v.bq = q; v.bd = d; return v; });
    const bark = v => BARK[0].map(x => x * (.8 + .3 * hash(v.bq, 3.3)) * (.9 + .2 * vnoise(v.bd * .5, v.bq * 1.3)));      // one bark the length of it, its grain running along
    const D = []; for(let d = T.root; d < T.tip; d += .8) D.push(d); D.push(T.tip);
    for(let i = 0; i + 1 < D.length; i++){ const A = ring(D[i], rad(D[i])), B = ring(D[i + 1], rad(D[i + 1])), mid = at((D[i] + D[i + 1]) / 2);
      for(let q = 0; q < 7; q++){ const up = Math.sin(2 * Math.PI * (q + .5) / 7 + .2); m.quad(A[q], A[(q + 1) % 7], B[(q + 1) % 7], B[q], up > .75 && !SUMMER ? SNOWL : bark, mid); } }
    { const B = ring(T.tip, rad(T.tip)), e = at(T.tip); for(let q = 0; q < 7; q++) m.tri(B[q], B[(q + 1) % 7], e, [.6, .48, .32], at(T.tip - 1)); }
    // the root plate: a ragged disc of earth and roots on edge, its back to the rock, snow along its top
    const pc = at(T.root - .25, .25), PL = [...Array(12)].map((_, q) => { const a = 2 * Math.PI * q / 12, r = .95 + .45 * hash(q, 3.7); return [Math.cos(a) * r, Math.sin(a) * r * .85]; });
    const pt = (q, off) => add(add(pc, mul(A3, off)), add(mul(S3, PL[q % 12][0]), [0, PL[q % 12][1], 0])), EARTH = [.36, .29, .22], EARTH2 = [.29, .24, .19];
    for(let q = 0; q < 12; q++){ rplateTri(m, pt(q, .25), pt(q + 1, .25), add(pc, mul(A3, .25)), add(pc, mul(A3, -1))); rplateTri(m, pt(q, -.3), pt(q + 1, -.3), add(pc, mul(A3, -.45)), add(pc, mul(A3, 1)));
      m.quad(pt(q, .25), pt(q + 1, .25), pt(q + 1, -.3), pt(q, -.3), PL[q][1] > .4 && !SUMMER ? SNOWL : RPLATE[q % 2 ? 2 : 0], pc); }
    for(let q = 0; q < 9; q++){ const a = 2 * Math.PI * (q + hash(q, 1.9)) / 9, r = 1 + .3 * hash(q, 4.4), p0 = add(pc, add(mul(S3, Math.cos(a) * r * .8), [0, Math.sin(a) * r * .8, 0])), p1 = add(add(p0, mul(A3, -.7 - .6 * hash(q, 2.6))), add(mul(S3, Math.cos(a) * .5), [0, Math.sin(a) * .5 - .2, 0])); m.beam(p0, p1, .09, .09, RPROOT); }
    // the branches: snapped stubs along the trunk away from the crossing, and the top's boughs lying up the bank, snow on them
    for(const [d, a] of [[T.root + 1.2, 1.2], [T.root + 1.7, -1], [T.tip - 1.6, .6]]){ const p = at(d, rad(d) * .6), dir = add(mul(S3, Math.cos(a)), [0, Math.sin(a) * .8 + .3, 0]); m.beam(p, add(p, mul(dir, .45)), .07, .07, [.45, .41, .37]); }
    for(let i = 0; i < 9; i++){ const d = T.tip - 1.3 + .45 * i, sg = i % 2 ? 1 : -1, len = 1.3 + 1.2 * hash(i, 8.1), p = at(Math.min(d, T.tip), .05), dir = norm(add(add(mul(S3, sg * (.6 + .4 * hash(i, 2))), mul(A3, .7)), [0, .45, 0]));
      const e = add(p, mul(dir, len)); e[1] = Math.max(e[1], creekHeight(e[0], e[2]) + .12); const DB = [[.45, .41, .37], [.39, .36, .33]][i % 2]; m.beam(p, e, .09, .08, DB); if(i % 3 === 0 && !SUMMER) m.beam(add(p, [0, .06, 0]), add(mix3(p, e, .6), [0, .06, 0]), .07, .03, SNOWL);      // bare and grey: it's long dead
      for(let j = 0; j < 2; j++){ const q = mix3(p, e, .35 + .3 * j), tw = add(q, mul(norm(add(mul(S3, (j ? 1 : -1) * .7), [0, .5, 0])), .35 + .3 * hash(i, j))); m.beam(q, tw, .04, .04, DB); } } }
  // boulders: a lumpy twenty-sided stone, snow on whatever faces up
  const PHI = 1.618, IV = [[-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0], [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI], [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]].map(norm);
  const IF = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for(const r of c.rocks){ if(r.skip || r.what === 'ice') continue; const cy = r.g + r.h * .3, ctr = [r.x, cy, r.z], sd = r.seed;
    const V = IV.map((v, i) => { const j = .88 + .24 * hash(i + sd, sd * 3.1); return [r.x + v[0] * r.vr * j, cy + v[1] * r.h * .62 * j, r.z + v[2] * r.vr * j]; });
    for(const f of IF){ const a = V[f[0]], b = V[f[1]], cc = V[f[2]], nn = norm(cross(sub(b, a), sub(cc, a))), up = nn[1] * (dot(nn, sub(a, ctr)) > 0 ? 1 : -1);
      m.tri(a, b, cc, up > .5 ? (SUMMER ? [.26, .29, .21] : SNOWL) : [.3, .29, .3].map(v => v * (.85 + .3 * hash(f[0] + sd, f[1]))), ctr); } }
  // the log: a six-sided trunk with snow along its top and a few snapped-off branches
  if(c.log){ const {a, b} = c.log, ax = norm(sub(b, a)), s1 = norm(cross(ax, [0, 1, 0])), s2 = cross(s1, ax), R0 = .24, ring = (p, r) => [...Array(6)].map((_, q) => add(p, add(mul(s1, Math.cos(q * Math.PI / 3) * r), mul(s2, Math.sin(q * Math.PI / 3) * r))));
    const A = ring(a, R0 * 1.15), B = ring(b, R0 * .8); for(let q = 0; q < 6; q++) m.quad(A[q], A[(q + 1) % 6], B[(q + 1) % 6], B[q], q % 2 ? LOG : LOG2, mul(add(a, b), .5));
    for(const [P0, Q] of [[A, a], [B, b]]) for(let q = 0; q < 6; q++) m.tri(P0[q], P0[(q + 1) % 6], Q, [.6, .48, .32], mul(add(a, b), .5));
    if(!SUMMER) m.beam(add(a, mul(s2, R0 * .95)), add(b, mul(s2, R0 * .7)), .3, .1, SNOWL);
    for(const [u, dir] of [[.35, 1], [.55, -1], [.75, 1]]){ const p = add(mix3(a, b, u), mul(s1, R0 * .8 * dir)); m.beam(p, add(p, add(mul(s1, .7 * dir), [0, .35, 0])), .08, .08, LOG2); } }
  return m.upload();
}
const mix3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
// spruce up the banks, thicker round the bowl, and brush (little spruce and bare willow) along the lip; where the rock under the lip is
// low the brush and trees stand thick along it, so the sled can't get to the edge there
// The old trail to the falls is barely a gap through the timber: spruce close along both sides of it all the way (a few young ones
// leaning in at its edges), whatever the forest is like round about, and clear of the lookout trail it leaves and of open water.
function fallsTrailTrees(){
  const P = FALLS_TRAIL; let n = 0, run = 0;
  for(let i = 0; i + 1 < P.length; i++){ const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay) || 1, tx = (bx - ax) / L, ty = (by - ay) / L;
    for(let u = 0; u < L; u += 1.7, run += 1.7){ if(run < 14) continue;      // the mouth onto the lookout trail left open
      for(const sg of [1, -1]){ const h = hash(run * .37, sg * 5.1); if(h > .82) continue; const young = h < .12, off = OLD_OUT + (young ? 1.55 + .3 * hash(run, sg) : 2.3 + 2.6 * hash(sg * 2.3, run * .71));
        const x = ax + tx * u - ty * off * sg + (hash(run, sg * 3) - .5) * .8, y = ay + ty * u + tx * off * sg + (hash(sg * 7, run) - .5) * .8, z = -y;
        if(surfaceAt(x, z) !== POWDER || normalAt(x, z)[1] < .55 || routeGap(x, z) < 2 || (CREEK && inCreek(x, z))) continue;
        const k = hash(x * .13, y * .29); chunkAt(x, z).exact.push(treeFor(x, z, 'spruce', young ? 2.2 + 1.6 * k : 5 + 10 * k ** .8, k)); n++; } } }
  return n;
}
function creekTrees(){
  const c = CREEK; if(!c) return; let n = 0, b = 0; c.trailTrees = fallsTrailTrees();
  for(let y = c.y0 + 2; y < c.y0 + c.ny - 2; y += 1.9) for(let x = c.x0 + 2; x < c.x0 + c.nx - 2; x += 1.9){
    const px2 = x + (hash(x, y) - .5) * 1.6, py2 = y + (hash(y, x) - .5) * 1.6, q = creekCell(px2, -py2), e = c.E[q], s = c.S[q], eL = c.EL[q], u = e - eL;
    if(!(eL > 0) || s > FALLS.sChoke + 8 || u < .9 || u > 20 || c.clear[q] || c.surf[q] !== POWDER || routeGap(px2, -py2) < 3 || (u > 5.2 && u < 9.4)) continue;
    if(normalAt(px2, -py2)[1] < .72) continue;
    if(c.lean.some(T => Math.hypot(px2 - T.bx, py2 - T.by) < 3.6)) continue; { const [ps, pd] = creekSD(c.C, px2, py2); if(u < 7 && c.slump.some(S => Math.sign(pd) === S.sg && ps > S.a - 1 && ps < S.b + 1)) continue; }
    const low = c.HR[q] < 4.5, nearBowl = Math.hypot(px2 - c.bx, py2 - c.by) < FALLS.bowl.R + 16, h = hash(px2 * .13, py2 * .29), r = hash(px2 * .31, py2 * .17);
    if(u < 3.2){ if(r > (low ? .85 : .3)) continue; const kind = hash(px2, py2 * 1.7) < .45 ? 'birch' : 'spruce'; chunkAt(px2, -py2).exact.push(treeFor(px2, -py2, kind, (kind === 'birch' ? 2.2 : 1.3) + 1.8 * h, h)); b++; continue; }      // brush along the lip
    if(r > (low && u < 6 ? .8 : (nearBowl ? .5 : .3) * (1 - u / 26))) continue;
    chunkAt(px2, -py2).exact.push(treeFor(px2, -py2, 'spruce', 6 + 9 * h, h)); n++; }
  c.trees = n; c.brush = b; creekHedge(); if(c.ssP) c.ss = c.ssP;      // summer: what's underfoot in the gully, once every tree's in
}
// the hedge: young spruce standing as close as they grow in a thicket, a band of them all round a few metres back from the lip and right
// over the creek above the falls, down past the tree to where the banks below it are too steep to get up, and across to them there.
// Nothing gets through it to the edge from the hillside: there's never a gap you'd fit through, on foot, on skis or on the sled
function creekHedge(){
  const c = CREEK, F = FALLS, eLc = [1, -1].map(sg => { const s = F.sChoke - 1, [x, y] = creekPoint(c.C, s, sg * (c.wAt(s) + 1)); return c.spot(x, y).eL; }), SP = 1;
  const inHedge = (x, y) => { const q = creekCell(x, -y), e = c.E[q], s = c.S[q], eL = c.EL[q]; if(c.surf[q] === ICE) return false;
    const L = eLc[creekSD(c.C, x, y)[1] > 0 ? 0 : 1], T = c.tree;
    if(s > F.sChoke - 2.5 && s <= F.sChoke + 16 && e >= (eL > 0 ? eL - .3 : 4.5) && e <= L + 8.6)      // thicket from the very lip at the choke's mouth, so a sled flying up the bank off the ice
      return !(T && (Math.hypot(x - T.c[0] - T.ax[0] * T.root, -y - T.c[2] - T.ax[1] * T.root) < 1.5 || (() => { const d = clamp((x - T.c[0]) * T.ax[0] + (-y - T.c[2]) * T.ax[1], T.root, T.tip + 2.7); return Math.hypot(x - T.c[0] - T.ax[0] * d, -y - T.c[2] - T.ax[1] * d) < 1.3; })()));      // lands in trees, not on top of the walls (not through the fallen spruce, its root plate or its crown)
    if(c.clear[q]) return false;
    if(eL > 0 && s <= F.sChoke + 6 && e - eL >= 6 && e - eL <= 8.6) return true; if(s <= F.sChoke + 4 || s > F.sChoke + 16) return false;
    return (e >= L + 6 && e <= L + 8.6) || (s >= F.sChoke + 13 && e >= 4.5 && e <= L + 8.6); };
  let n = 0;
  for(let j = 0, y = c.y0 + 1; y < c.y0 + c.ny - 1; y += SP * .866, j++) for(let x = c.x0 + 1 + (j % 2) * SP / 2; x < c.x0 + c.nx - 1; x += SP){
    const px2 = x + (hash(x, y * 1.3) - .5) * .2, py2 = y + (hash(y, x * 1.7) - .5) * .2; if(!inHedge(px2, py2)) continue;
    const h = hash(px2 * .7, py2 * .3), T = SUMMER ? treeFor(px2, -py2, 'birch', 2.6 + 2.8 * h, h) : treeFor(px2, -py2, 'spruce', 3.2 + 5.5 * h ** 1.5, h); T.r = Math.max(T.r, .28); chunkAt(px2, -py2).exact.push(T); n++; }
  for(let y = c.y0 + 2; y < c.y0 + c.ny - 2; y += 3) for(let x = c.x0 + 2; x < c.x0 + c.nx - 2; x += 3){      // and the timber, thinning out up the steep sides behind it
    const px2 = x + (hash(x * 1.1, y) - .5) * 2.6, py2 = y + (hash(y * 1.3, x) - .5) * 2.6, q = creekCell(px2, -py2), s = c.S[q], gorge = c.EL[q] > 0, u = gorge ? c.E[q] - c.EL[q] : c.E[q] - 6;
    if((!gorge && (s <= F.sChoke || s > F.sIce - 25)) || u < 9.2 || u > 42 || c.clear[q] || c.surf[q] === ICE || inHedge(px2, py2) || hash(px2 * .21, py2 * .37) > (gorge ? .8 : .55) * smooth(42, 10, u)) continue;
    const h = hash(px2 * .13, py2 * .29); chunkAt(px2, -py2).exact.push(treeFor(px2, -py2, 'spruce', 5 + 9 * h, h)); n++; }
  c.hedge = n; c.inHedge = inHedge;
}

// ---- The hidden pond (S/pond/place.json, the same plan the HD scene is built from): a small pond about half the size of the lake, east of
// the big creek, ringed by old spruce standing so thick that the sled can't get through it. The one easy way in is to follow the creek:
// down off the end of the old trail onto creek 0, up it north to the fork, then right up the little creek (34) to an old beaver dam whose
// slumped gap is the only opening. Both legs are frozen and snowed over; upstream the inlet is choked with deadfall.
// It lies over the 7.5 m ground the way the frozen creek's gully does: a 1 m grid of what's there (height, surface, where no trees grow),
// and one welded mesh of irregular triangles that is both what's drawn and what you stand on. Map axes (x east, y north) unless it says game.
const PONDP = {ice:-5, c:[800, 520], damTop:.3, damFoot:-5.6, snow:.3, trail:[560, 330], w1:3.8, w2:3.2, wIn:4.5,
  outline:[[764.1, 526.1], [764.1, 529.1], [765.2, 531.9], [767.3, 534], [770, 535.5], [772.7, 536.7], [775.6, 537.7], [778.6, 538.3], [781.6, 538.2], [784.6, 537.8], [787.6, 537.8], [790.6, 538.4], [793.5, 539.3], [796.4, 540.3], [799.1, 541.4], [801.9, 542.7], [804.7, 543.9], [807.6, 544.7], [810.6, 545.2], [813.6, 545.4], [816.6, 545.2], [819.6, 544.5], [822.3, 543.3], [824.9, 541.6], [827.1, 539.5], [828.9, 537.1], [830.4, 534.5], [831.7, 531.8], [832.9, 529], [833.9, 526.1], [834.9, 523.2], [836.1, 520.4], [837.4, 517.7], [838.5, 514.9], [838.9, 511.9], [837.5, 509.3], [835, 507.6], [832.4, 506.1], [829.7, 504.8], [826.8, 503.9], [823.7, 503.8], [820.8, 504.3], [818, 505.5], [815.4, 507.2], [812.7, 508.5], [809.7, 508.5], [806.8, 507.6], [804.1, 506.3], [801.6, 504.5], [799.2, 502.7], [796.6, 501.1], [793.8, 500], [790.9, 499.1], [787.9, 498.7], [784.9, 499], [782, 499.8], [779.2, 501], [776.6, 502.6], [774.3, 504.5], [772.3, 506.8], [770.5, 509.2], [768.9, 511.8], [767.5, 514.5], [766.4, 517.3], [765.4, 520.2], [764.6, 523.1]],
  leg1:[[585.5, 339.1, -11.32], [582.8, 348.8, -11.32], [580.2, 358.4, -11.32], [577.9, 368.2, -11.32], [576.4, 378, -11.32], [575.6, 388, -11.32], [575.2, 398, -11.32], [575.1, 408, -11.32], [575, 418, -11.32], [575, 428, -11.32], [575.1, 438, -11.32], [575.4, 448, -11.32], [576.1, 458, -11.32], [577.3, 467.9, -11.32], [579.4, 477.7, -11.32], [582.6, 487.2, -11.32], [586.8, 496.3, -11.32], [592, 504.8, -11.32], [597.8, 512.9, -11.32], [604.2, 520.6, -11.32], [610.9, 528, -11.32], [617.8, 535.3, -11.32], [624.8, 542.5, -11.32], [631.6, 549.8, -11.32], [638.1, 557.4, -11.32], [644, 565.5, -11.32]],
  leg2:[[645.8, 568.4, -11.25], [655.8, 567.5, -10.41], [665.7, 567.5, -10.16], [675.7, 567.5, -9.08], [685.6, 566.4, -8.62], [693.9, 561, -8.46], [701.3, 554.4, -8.23], [709.7, 549, -7.87], [719, 545.6, -7.5], [728.9, 544.7, -7.14], [738.5, 541.9, -6.78], [747.4, 537.5, -6.42], [756.3, 533.1, -6.05], [764.4, 528.7, -5.9]],
  dam:[[763.1, 518.4], [761.8, 523.2], [761.3, 528.6], [762.6, 533.2], [766.2, 537.8]], gap:[[761.43, 527.18], [762.27, 532.04]],      // the HD scene's dam line; its gap 5 m wide round where the creek went through, [761.7, 529.6]
  inlet:[[834.0, 513.2], [838.7, 513.0], [845.0, 510.2], [852.0, 507.6], [862.0, 507.5], [872.0, 507.5], [884.0, 507.5], [898.0, 507.5]],
  bank:[[0, 0], [.6, .35], [2.5, .7], [6, 1.15], [14, 1.7], [24, 2.1]], lodge:{at:[814.7, 537.2], r:3.4, h:1.5}};
// What stands on and round the ice: the HD scene's own objects (S/pond/snags.json), one for one, so the two match.
// snags: [x, y, height, radius at the ice, lean in degrees, which way it leans in degrees from east]; fallen: [foot x, y, top x, y,
// radius, uprooted]; deadfall (across the inlet): [s along the inlet, angle off square, length, lift]; trees: every tree within 8 m of
// the ice, [x, y, height, lean, which way] (the ride's tree cards stand upright, so the lean is not drawn). Further out the rings below
// are still grown, and so are the trees lining the little creek. PONDADD: trees the ride adds among them, where the HD layout leaves
// a gap a sled could squeeze through (none needed so far)
const PONDSET = {
  snags:[
    [803.5, 538.5, 5.5, 0.15, 5, 34], [806.0, 540.0, 3.2, 0.13, 8, 115], [808.2, 537.6, 7.4, 0.17, 3, 252], [820.5, 540.5, 4.1, 0.14, 9, 189],
    [823.6, 538.2, 6.6, 0.16, 4, 69], [828.4, 533.5, 2.4, 0.13, 4, 11], [830.6, 530.2, 5.0, 0.15, 11, 195], [831.8, 527.0, 3.6, 0.13, 5, 252],
    [782.0, 503.6, 6.2, 0.16, 6, 63], [784.5, 502.4, 2.8, 0.12, 3, 178], [795.0, 504.6, 4.6, 0.14, 9, 34], [799.5, 506.0, 7.8, 0.17, 4, 109],
    [819.0, 507.8, 3.4, 0.13, 6, 126], [826.0, 506.5, 5.4, 0.15, 5, 103], [817.0, 513.5, 4.6, 0.145, 6, 40], [791.0, 530.6, 6.8, 0.14, 4, 286],
    [788.4, 533.0, 3.1, 0.15, 9, 17], [793.6, 532.4, 2.0, 0.16, 3, 57], [821.8, 526.2, 1.4, 0.15, 4, 149]],
  fallen:[
    [780.6, 539.6, 785.38, 528.42, 0.17, 0], [807.9, 546.0, 803.17, 534.93, 0.15, 1], [836.3, 523.6, 825.44, 521.51, 0.2, 0],
    [812.0, 507.1, 808.94, 517.15, 0.15, 0], [790.4, 497.7, 793.78, 509.37, 0.19, 1], [769.4, 508.1, 778.32, 514.91, 0.16, 0]],
  deadfall:[[17, 0.35, 10, 0], [22, -0.2, 9, 0.35], [29, 0.15, 11, 0], [36, -0.4, 10, 0.3], [43, 0.25, 9.5, 0]],
  trees:[
    [765.21, 533.54, 14.3, 0, 0], [771.91, 505.26, 13.9, 0, 0], [834.05, 506.22, 21.7, 0, 0], [763.89, 523.04, 13.7, 0, 0], [764.28, 518.26, 13.3, 0, 0], [797.12, 500.39, 11.7, 0, 0],
    [814.73, 505.41, 8.4, 5.0, 66], [801.98, 543.25, 12.2, 0, 0], [836.71, 522.29, 14.3, 0, 0], [808.16, 506.98, 11.2, 12.0, 108], [825.65, 542.5, 14.9, 0, 0], [776.51, 539.16, 22.8, 12.0, -45],
    [799.38, 542.96, 14.7, 5.0, -79], [810.06, 545.92, 17.1, 0, 0], [776.86, 501.45, 15.3, 0, 0], [771.75, 537.47, 10.1, 0, 0], [792.61, 497.78, 9.5, 0, 0], [839.19, 516.69, 9.0, 0, 0],
    [811.39, 507.56, 12.0, 0, 0], [784.9, 498.02, 10.0, 24.0, 66], [832.84, 531.03, 9.7, 0, 0], [823.47, 543.92, 19.7, 0, 0], [818.43, 504.21, 11.2, 0, 0], [816.23, 547.03, 13.1, 0, 0],
    [812.45, 547.03, 14.8, 0, 0], [828.12, 539.6, 15.4, 0, 0], [830.51, 535.32, 12.5, 0, 0], [786.29, 539.7, 14.0, 19.0, -90], [795.06, 541.08, 10.3, 0, 0], [766.81, 512.51, 11.1, 5.0, 29],
    [821.2, 545.07, 10.7, 0, 0], [778.91, 499.45, 15.7, 0, 0], [805.03, 505.66, 11.3, 0, 0], [827.24, 503.16, 12.4, 5.0, 66], [837.58, 518.75, 15.3, 7.0, 174], [789.49, 539.85, 15.7, 0, 0],
    [830.72, 504.73, 12.7, 0, 0], [766.13, 516.17, 10.3, 19.0, 0], [788.81, 497.36, 14.4, 0, 0], [771.05, 507.68, 17.8, 9.0, 37], [762.98, 525.41, 15.4, 15.0, 24], [782.74, 539.63, 14.5, 0, 0],
    [800.51, 501.98, 17.2, 19.0, 135], [823.39, 502.64, 11.5, 0, 0], [837.11, 508.2, 19.7, 0, 0], [834.77, 526.68, 18.1, 9.0, 180], [838.75, 508.41, 16.0, 0, 0], [768.77, 510.52, 15.6, 7.0, 24],
    [796.98, 542.22, 17.7, 0, 0], [803.76, 545.11, 16.2, 0, 0], [818.96, 546.28, 11.9, 15.0, -107], [820.86, 502.53, 14.1, 0, 0], [781.33, 499.21, 12.1, 0, 0], [768.4, 535.78, 10.4, 12.0, -53],
    [792.58, 540.78, 11.9, 0, 0], [780.32, 539.67, 10.4, 0, 0], [773.42, 503.14, 18.7, 0, 0], [802.23, 503.47, 14.4, 0, 0], [806.51, 545.17, 15.2, 0, 0], [805.09, 500.53, 12.8, 0, 0],
    [792.02, 545.96, 12.3, 0, 0], [778.46, 543.94, 18.6, 0, 0], [759.0, 518.93, 13.7, 0, 0], [829.57, 543.34, 17.8, 0, 0], [773.24, 540.48, 13.0, 0, 0], [845.45, 514.08, 14.7, 0, 0],
    [812.47, 502.01, 12.1, 0, 0], [767.2, 509.03, 11.1, 0, 0], [824.47, 495.92, 18.0, 0, 0], [816.44, 498.84, 9.2, 0, 0], [804.01, 496.87, 17.0, 0, 0], [805.27, 548.72, 12.2, 0, 0],
    [816.21, 500.7, 19.6, 0, 0], [840.76, 507.2, 13.7, 0, 0], [808.02, 550.05, 17.9, 0, 0], [844.64, 515.59, 12.6, 0, 0], [835.83, 538.45, 17.1, 0, 0], [811.72, 551.7, 14.3, 0, 0],
    [767.02, 501.12, 20.4, 0, 0], [819.49, 552.55, 13.7, 0, 0], [781.58, 544.53, 17.4, 0, 0], [843.27, 519.05, 9.7, 0, 0], [828.77, 545.69, 18.6, 0, 0], [821.71, 498.29, 12.3, 0, 0],
    [831.55, 536.98, 17.2, 0, 0], [776.11, 545.32, 23.0, 0, 0], [788.29, 543.66, 12.3, 0, 0], [797.1, 494.66, 11.3, 0, 0], [806.93, 548.68, 17.6, 0, 0], [770.27, 503.68, 20.5, 0, 0],
    [781.79, 496.47, 13.7, 0, 0], [761.3, 514.47, 9.0, 0, 0], [767.77, 504.25, 19.6, 0, 0], [786.68, 494.33, 16.3, 0, 0], [841.48, 517.81, 14.3, 0, 0], [772.03, 498.77, 16.1, 0, 0],
    [759.35, 516.91, 20.7, 0, 0], [797.46, 547.9, 16.3, 0, 0], [761.03, 519.34, 16.1, 0, 0], [800.94, 547.3, 19.7, 0, 0], [799.06, 499.64, 15.6, 0, 0], [793.9, 492.81, 23.7, 0, 0],
    [803.66, 500.05, 9.7, 0, 0], [793.86, 545.13, 11.5, 0, 0], [764.55, 537.33, 15.2, 0, 0], [795.03, 495.58, 13.9, 0, 0], [829.58, 499.67, 10.6, 0, 0], [843.29, 504.67, 10.8, 0, 0],
    [759.58, 525.41, 8.8, 0, 0], [808.47, 499.97, 11.0, 0, 0], [765.33, 505.56, 12.3, 0, 0], [837.29, 504.78, 19.5, 0, 0], [826.33, 499.67, 13.0, 0, 0], [768.26, 539.88, 15.9, 0, 0],
    [796.24, 546.65, 14.9, 0, 0], [785.27, 541.14, 17.2, 0, 0], [781.0, 541.78, 9.6, 0, 0], [818.13, 502.05, 11.4, 0, 0], [818.29, 496.84, 13.7, 0, 0], [765.42, 538.84, 16.4, 0, 0],
    [779.67, 496.09, 18.4, 0, 0], [833.28, 499.09, 15.1, 0, 0], [763.57, 509.86, 22.2, 0, 0], [802.96, 548.35, 12.1, 0, 0], [765.28, 541.88, 25.1, 0, 0], [790.22, 492.41, 11.9, 0, 0],
    [800.91, 549.75, 15.5, 0, 0], [817.15, 551.28, 13.3, 0, 0], [776.6, 497.01, 18.8, 0, 0], [831.96, 543.0, 18.0, 0, 0], [839.55, 525.99, 20.8, 0, 0], [831.23, 546.26, 12.9, 0, 0],
    [839.03, 529.3, 10.6, 0, 0], [842.51, 513.96, 19.1, 0, 0], [802.59, 551.11, 12.6, 0, 0], [769.2, 499.55, 14.4, 0, 0], [797.9, 544.33, 16.6, 0, 0], [823.01, 499.73, 12.4, 0, 0],
    [780.14, 493.59, 17.9, 0, 0], [792.71, 495.58, 14.4, 0, 0], [788.65, 495.63, 13.1, 0, 0], [786.31, 491.84, 17.0, 0, 0], [790.01, 542.77, 15.8, 0, 0], [800.41, 496.27, 10.3, 0, 0],
    [839.65, 521.55, 14.3, 0, 0], [835.68, 500.82, 16.1, 0, 0], [835.1, 532.82, 16.1, 0, 0], [757.59, 520.27, 17.2, 0, 0], [797.39, 496.81, 12.5, 0, 0], [769.4, 542.7, 20.4, 0, 0],
    [762.18, 511.52, 16.1, 0, 0], [834.36, 502.63, 18.9, 0, 0], [783.16, 543.15, 15.0, 0, 0], [805.17, 503.5, 9.7, 0, 0], [774.47, 498.71, 10.0, 0, 0], [758.12, 522.46, 11.9, 0, 0],
    [771.45, 501.19, 18.0, 0, 0], [759.56, 535.53, 12.2, 0, 0], [819.28, 498.22, 17.3, 0, 0], [764.05, 514.61, 13.7, 0, 0], [821.22, 548.14, 12.3, 0, 0], [837.36, 535.28, 16.2, 0, 0],
    [809.1, 501.38, 13.6, 0, 0], [827.02, 498.03, 12.0, 0, 0], [836.18, 530.64, 15.9, 0, 0], [773.78, 496.44, 20.8, 0, 0], [830.8, 541.27, 20.0, 0, 0], [817.7, 552.8, 17.5, 0, 0],
    [762.4, 534.19, 17.4, 0, 0], [763.9, 507.82, 14.6, 0, 0], [787.79, 492.54, 12.8, 0, 0], [825.04, 548.59, 14.5, 0, 0], [808.99, 551.65, 8.7, 0, 0], [831.01, 498.21, 20.1, 0, 0],
    [839.61, 519.02, 22.6, 0, 0], [814.6, 500.5, 11.9, 0, 0], [806.08, 551.81, 12.8, 0, 0], [778.13, 541.33, 22.1, 0, 0], [804.36, 498.5, 19.7, 0, 0], [814.54, 547.55, 15.8, 0, 0],
    [802.86, 501.73, 9.1, 0, 0], [760.01, 521.14, 20.2, 0, 0], [782.53, 492.48, 15.9, 0, 0], [821.4, 496.13, 12.5, 0, 0], [791.84, 542.67, 17.0, 0, 0], [819.58, 549.92, 19.8, 0, 0],
    [761.82, 522.55, 14.9, 0, 0], [820.71, 499.61, 14.8, 0, 0], [790.56, 494.26, 10.6, 0, 0], [839.64, 501.63, 15.0, 0, 0], [811.95, 504.93, 18.4, 0, 0], [837.31, 528.43, 14.4, 0, 0],
    [841.57, 520.44, 23.4, 0, 0], [825.36, 544.9, 14.0, 0, 0], [773.53, 500.75, 12.3, 0, 0], [769.62, 538.12, 18.2, 0, 0], [811.03, 548.5, 11.3, 0, 0], [785.65, 543.6, 10.7, 0, 0],
    [783.77, 493.07, 1.6, 0, 0], [810.23, 548.05, 2.8, 0, 0], [833.1, 505.5, 4.0, 0, 0], [774.8, 539.45, 2.3, 0, 0], [819.72, 547.04, 5.1, 0, 0], [839.51, 506.89, 2.4, 0, 0],
    [773.14, 504.18, 4.0, 0, 0], [772.51, 504.62, 1.8, 0, 0], [825.28, 502.76, 1.6, 0, 0], [766.84, 537.35, 2.5, 0, 0], [835.2, 505.79, 2.1, 0, 0], [787.04, 541.96, 1.3, 0, 0],
    [762.78, 538.38, 5.2, 0, 0], [811.16, 553.19, 3.9, 0, 0], [761.84, 524.23, 3.0, 0, 0], [830.51, 539.37, 1.4, 0, 0], [772.32, 497.41, 3.1, 0, 0], [771.39, 541.45, 3.0, 0, 0],
    [840.79, 526.48, 1.5, 0, 0], [796.13, 499.18, 1.2, 0, 0], [769.76, 536.54, 4.3, 0, 0], [764.42, 513.21, 2.7, 0, 0], [763.65, 535.29, 2.5, 0, 0], [840.41, 520.93, 4.5, 0, 0],
    [806.24, 550.34, 2.1, 0, 0], [828.7, 498.6, 3.0, 0, 0], [763.34, 515.78, 3.4, 0, 0], [794.0, 540.63, 4.8, 0, 0], [821.87, 551.81, 3.0, 0, 0], [837.36, 503.32, 1.9, 0, 0],
    [771.58, 544.43, 2.9, 0, 0], [805.83, 503.1, 2.1, 0, 0], [819.78, 502.56, 2.3, 0, 0], [807.01, 546.76, 2.7, 0, 0], [815.36, 505.84, 2.6, 0, 0], [824.01, 496.61, 1.7, 0, 0],
    [792.87, 543.57, 4.3, 0, 0], [785.3, 542.87, 2.7, 0, 0], [760.69, 512.0, 2.5, 0, 0], [780.79, 542.82, 3.8, 0, 0], [834.67, 538.27, 3.0, 0, 0], [814.46, 506.78, 3.3, 0, 0],
    [787.79, 497.83, 1.9, 0, 0], [794.8, 492.19, 1.5, 0, 0], [756.23, 526.46, 2.1, 0, 0], [810.26, 500.74, 2.5, 0, 0], [765.52, 507.34, 2.6, 0, 0], [801.54, 549.15, 3.9, 0, 0],
    [761.08, 527.03, 5.2, 0, 0], [769.88, 507.83, 4.3, 0, 0], [841.47, 502.65, 4.4, 0, 0], [843.23, 520.74, 2.2, 0, 0], [774.31, 542.36, 4.3, 0, 0], [765.27, 536.99, 3.8, 0, 0],
    [764.24, 510.46, 3.7, 0, 0], [815.7, 550.05, 3.8, 0, 0], [840.04, 506.32, 4.9, 0, 0], [844.86, 510.86, 3.8, 0, 0], [835.51, 528.38, 2.8, 0, 0], [818.86, 549.35, 1.1, 0, 0],
    [764.3, 533.72, 4.4, 0, 0], [802.95, 498.06, 1.5, 0, 0], [801.36, 500.45, 3.0, 0, 0], [818.65, 551.88, 1.9, 0, 0], [759.41, 515.54, 2.9, 0, 0], [839.33, 531.83, 5.0, 0, 0],
    [811.02, 500.5, 2.5, 0, 0], [782.3, 541.31, 2.1, 0, 0], [757.83, 524.43, 1.9, 0, 0], [830.63, 503.61, 5.0, 0, 0], [801.87, 547.31, 3.8, 0, 0], [784.07, 544.45, 5.4, 0, 0],
    [793.08, 544.7, 5.1, 0, 0], [826.2, 550.25, 3.0, 0, 0], [784.04, 541.69, 3.8, 0, 0], [839.66, 503.79, 2.5, 0, 0], [836.4, 502.0, 1.9, 0, 0], [841.57, 507.69, 1.8, 0, 0],
    [834.07, 534.07, 5.3, 0, 0], [814.83, 552.61, 1.1, 0, 0], [775.74, 542.89, 1.8, 0, 0], [785.1, 495.24, 5.1, 0, 0], [816.58, 502.29, 5.4, 0, 0], [777.57, 494.87, 2.7, 0, 0],
    [828.51, 502.23, 4.5, 0, 0], [845.62, 512.25, 1.6, 0, 0], [769.89, 502.72, 1.9, 0, 0], [841.14, 517.03, 2.3, 0, 0], [816.95, 552.76, 2.3, 0, 0], [772.61, 538.07, 2.3, 0, 0],
    [841.37, 505.93, 5.1, 0, 0], [813.76, 502.21, 4.6, 0, 0], [838.93, 524.49, 2.5, 0, 0], [838.67, 526.15, 1.4, 0, 0], [792.72, 494.75, 1.5, 0, 0], [805.63, 499.58, 1.7, 0, 0],
    [844.2, 520.42, 2.2, 0, 0], [760.07, 536.77, 2.3, 0, 0], [790.71, 498.14, 3.2, 0, 0], [775.02, 501.94, 5.3, 0, 0], [835.74, 525.7, 4.4, 0, 0], [786.43, 493.19, 1.9, 0, 0],
    [778.97, 492.42, 1.2, 0, 0], [787.82, 544.3, 1.7, 0, 0], [791.42, 540.44, 2.7, 0, 0], [812.84, 552.13, 2.9, 0, 0], [776.98, 542.62, 4.3, 0, 0], [764.48, 540.8, 2.6, 0, 0],
    [814.69, 549.44, 3.7, 0, 0], [814.54, 550.7, 2.9, 0, 0], [799.85, 499.1, 1.7, 0, 0], [782.08, 498.17, 3.0, 0, 0], [762.84, 519.01, 1.1, 0, 0], [803.49, 546.99, 3.0, 0, 0],
    [813.62, 549.72, 2.7, 0, 0], [834.37, 535.54, 2.7, 0, 0], [818.23, 497.84, 1.9, 0, 0], [771.07, 536.89, 3.0, 0, 0], [761.16, 535.79, 2.5, 0, 0], [764.77, 519.43, 3.7, 0, 0],
    [803.14, 499.04, 4.2, 0, 0], [765.02, 512.05, 1.2, 0, 0], [823.77, 549.79, 2.4, 0, 0], [793.83, 494.93, 4.3, 0, 0], [780.92, 493.6, 1.5, 0, 0], [789.1, 545.15, 2.4, 0, 0],
    [808.27, 505.4, 2.1, 0, 0], [830.86, 497.05, 2.3, 0, 0], [801.92, 496.32, 3.0, 0, 0], [836.75, 523.2, 1.8, 0, 0], [766.32, 504.29, 3.5, 0, 0], [835.38, 541.19, 2.5, 0, 0],
    [766.08, 510.65, 1.2, 0, 0], [829.96, 547.48, 1.6, 0, 0], [801.68, 550.16, 2.7, 0, 0], [767.51, 540.88, 2.7, 0, 0], [822.25, 500.69, 4.4, 0, 0], [795.37, 548.23, 4.5, 0, 0],
    [829.29, 542.03, 1.9, 0, 0], [813.23, 549.0, 2.7, 0, 0], [789.82, 541.22, 2.3, 0, 0], [817.09, 503.16, 1.1, 0, 0], [761.15, 524.57, 2.2, 0, 0], [798.03, 545.71, 2.2, 0, 0],
    [778.72, 539.57, 1.7, 0, 0], [836.71, 538.44, 2.6, 0, 0], [806.33, 500.46, 4.8, 0, 0], [832.63, 502.2, 1.9, 0, 0], [761.05, 518.42, 5.4, 0, 0], [839.63, 527.27, 5.4, 0, 0],
    [814.22, 499.66, 3.0, 0, 0], [791.76, 498.23, 2.9, 0, 0], [823.59, 547.87, 3.9, 0, 0], [844.07, 517.87, 1.9, 0, 0], [792.98, 498.45, 2.0, 0, 0], [787.88, 539.88, 4.5, 0, 0],
    [762.28, 535.75, 1.3, 0, 0], [836.85, 525.28, 1.5, 0, 0], [817.02, 546.78, 1.2, 0, 0], [774.99, 541.81, 2.0, 0, 0], [838.41, 520.46, 3.2, 0, 0], [772.99, 497.92, 5.1, 0, 0],
    [774.88, 500.36, 1.8, 0, 0], [809.12, 547.47, 2.9, 0, 0], [842.66, 522.76, 2.9, 0, 0], [792.28, 498.8, 2.2, 0, 0], [831.64, 539.99, 2.1, 0, 0], [804.42, 501.45, 1.5, 0, 0],
    [776.92, 496.25, 2.1, 0, 0], [777.46, 539.38, 1.3, 0, 0], [774.11, 543.15, 2.1, 0, 0], [820.33, 547.92, 2.0, 0, 0], [807.31, 500.93, 2.7, 0, 0], [813.32, 500.02, 2.4, 0, 0],
    [761.09, 537.95, 2.5, 0, 0], [824.11, 502.08, 3.9, 0, 0], [844.48, 512.8, 1.8, 0, 0], [799.34, 493.78, 5.4, 0, 0], [812.37, 507.67, 2.3, 0, 0], [813.09, 546.59, 5.1, 0, 0],
    [785.82, 494.86, 2.2, 0, 0], [783.6, 494.88, 5.1, 0, 0], [775.26, 544.54, 3.2, 0, 0], [841.99, 524.08, 1.7, 0, 0], [759.72, 513.38, 2.2, 0, 0], [778.37, 542.12, 1.4, 0, 0],
    [835.78, 529.11, 3.3, 0, 0], [824.76, 543.28, 3.1, 0, 0], [816.3, 549.59, 2.8, 0, 0], [761.87, 538.35, 3.0, 0, 0]]};
const PONDADD = [];
const SNAGR = r => Math.max(.16, r * 1.3), FALLR = r => Math.max(.22, r * 1.4);      // drawn a little thicker than the HD trunks, so they still read at the ride's size
const PRINGS = [{e:[2, 12], a:1.95, j:.1, h:[9, 19], rmin:.32}, {e:[12, 45], a:3, j:.35, h:[8, 18]}, {e:[45, 90], a:3.4, j:.5, h:[6, 16], fade:.35}];      // a: spacing (tighter than the HD plan's 2.3 by the inner ring, so no gap is wide enough for the sled)
let POND = null;
const segD = (x, y, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, t = clamp(((x - ax) * dx + (y - ay) * dy) / l2, 0, 1); return [Math.hypot(ax + dx * t - x, ay + dy * t - y), t]; };
function pondE(x, y){      // how far outside the pond's edge (negative out on the ice)
  const O = PONDP.outline, n = O.length; let d = 1e9, inside = false;
  for(let i = 0, j = n - 1; i < n; j = i++){ const ax = O[j][0], ay = O[j][1], bx = O[i][0], by = O[i][1];
    if((ay > y) !== (by > y) && x < ax + (y - ay) * (bx - ax) / (by - ay)) inside = !inside;
    const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy), 0, 1), q = (ax + dx * t - x) ** 2 + (ay + dy * t - y) ** 2; if(q < d) d = q; }
  return inside ? -Math.sqrt(d) : Math.sqrt(d);
}
function damAt(x, y){      // [distance to the dam's line, metres along it, 1 on its creek (west) side]
  const D = PONDP.dam; let best = [1e9, 0, 0], a = 0;
  for(let i = 0; i + 1 < D.length; i++){ const dx = D[i + 1][0] - D[i][0], dy = D[i + 1][1] - D[i][1], L = Math.hypot(dx, dy), [d, t] = segD(x, y, D[i][0], D[i][1], D[i + 1][0], D[i + 1][1]); if(d < best[0]) best = [d, a + t * L, dx * (y - D[i][1]) - dy * (x - D[i][0]) > 0 ? 1 : 0]; a += L; }
  return best;
}
const pondBank = e => { const B = PONDP.bank; for(let i = 0; i + 1 < B.length; i++) if(e <= B[i + 1][0]) return mix(B[i][1], B[i + 1][1], (e - B[i][0]) / (B[i + 1][0] - B[i][0])); return B.at(-1)[1]; };
function pondDrift(x, y){      // how deep the snow has drifted against the north-east shore (at the shore itself)
  const u = (x - PONDP.c[0]) / 37, v = (y - PONDP.c[1]) / 23, l = Math.hypot(u, v) || 1;
  return .32 * smooth(-.15, .45, (u * .55 + v * .84) / l) * (.75 + .5 * vnoise(x / 4.3, y / 4.3));
}
// the two channels: the way in (the old trail's end, leg 1 up creek 0, leg 2 up creek 34 to the dam) and the flooded inlet. Each: its
// centre line (creekLine), the floor and half width along it, and where it fades in and out
function pondChans(){
  const P = PONDP, raw = [P.trail, ...P.leg1.map(p => p.slice(0, 2)), ...P.leg2.map(p => p.slice(0, 2))], sv = [0];
  for(let i = 1; i < raw.length; i++) sv.push(sv[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const fv = [baseHeight(P.trail[0], -P.trail[1]), ...P.leg1.map(p => p[2] + P.snow), ...P.leg2.map(p => p[2] + P.snow)], len = sv.at(-1), sFork = sv[1 + P.leg1.length], s1 = sv[1];
  const lin = s => { let i = 0; while(i + 2 < sv.length && sv[i + 1] < s) i++; return mix(fv[i], fv[i + 1], clamp((s - sv[i]) / (sv[i + 1] - sv[i]), 0, 1)); };
  const sA = len - 70, sB = len - 4.5, fA = lin(sA), NS = 6;
  const floor = s => {      // leg 2's last 70 m climbs in a few low ice steps to the dam's foot, then up through the gap to the ice
    if(s < sA) return lin(s);
    if(s < sB - 4){ const u = Math.min((s - sA) / (sB - 4 - sA) * NS, NS - 1e-6), k = Math.floor(u); return mix(fA, P.damFoot, (k + smooth(.86, 1, u - k)) / NS); }
    if(s < sB) return P.damFoot;
    return mix(P.damFoot, P.ice - .03, smooth(sB, len - 1.8, s)) + .03 * smooth(len - 1.8, len, s); };
  const hw = s => s < sFork ? P.w1 / 2 : mix(mix(P.w2 / 2, 2.5, smooth(len - 15, len - 8, s)), 5, smooth(len - 8, len - 4, s));      // 3.2 m, opening out below the dam into the pool at its foot
  const route = {name:'route', C:creekLine(raw), len, sFork, s1, floor, hw, a:[-4, 0], b:[len + 2, len + 6], sf:SUMMER ? POWDER : ICE, kind:6, sA, sB, sh:.4};      // sh: how far its snowbanks stand over its floor where it's filled over the old gully
  const iraw = P.inlet, il = iraw.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - iraw[i][0], p[1] - iraw[i][1]), 0);
  const inlet = {name:'inlet', C:creekLine(iraw), len:il, floor:s => P.ice - .7 * smooth(4, 16, s), hw:() => P.wIn / 2, a:[-3, 0], b:[50, 62], sf:ICE, kind:7, iceTo:56, sh:.35};      // snowed nearly level with the woods: its old trench is drifted in
  return [route, inlet];
}
function pondAt(C, s){ let a = 0, b = C.length - 1; while(b - a > 1){ const m = (a + b) >> 1; if(C[m][0] <= s) a = m; else b = m; } return C[a]; }      // the centre line's sample at s (creekLine's samples aren't evenly spaced: each segment starts afresh)
function pondPt(C, s, d){ const c = pondAt(C, s), t = s - c[0]; return [c[1] + c[3] * t - c[4] * d, c[2] + c[4] * t + c[3] * d]; }
function chanAt(ch, x, y, N){      // the channel's cross-section at a spot: the floor, then cut down into the ground or banked up over it
  const [s, d] = creekSD(ch.C, x, y), w = smooth(ch.a[0], ch.a[1], s) * (1 - smooth(ch.b[0], ch.b[1], s)); if(w <= 0) return null;
  const sc = clamp(s, 0, ch.len), f = ch.floor(sc), hw = ch.hw(sc), g = Math.abs(d) - hw; if(g > 30) return null;
  const hc = f + Math.max(0, Math.min(N - f, .6 * g)), hf = mix(f + smooth(0, 3.5, g) * ch.sh, N, smooth(3.5, 10, g)), t = smooth(0, .8, f - N);
  const h = g <= 0 ? f : mix(hc, hf, t), step = ch.kind === 6 && sc < ch.sB - 4 && ch.floor(Math.min(sc + .5, ch.len)) - ch.floor(Math.max(sc - .5, 0)) > .12;
  return {h:mix(N, h, w), g, s, w, f, hw, on:g < 0 && w > .5 && (!ch.iceTo || s < ch.iceTo), step};
}
// one spot (map x, y): H height, sf surface (-1: as it was), kind (1 ice, 3 drift, 4 lodge, 5 dam, 6 creek floor, 7 inlet ice, 8 an ice step),
// e how far outside the pond's edge, g how far outside the nearest channel's floor, clear: no trees, fine: wants small triangles
function pondSpot(x, y){
  const P = PONDP, N = baseHeight(x, -y), e = pondE(x, y), o = {N, H:N, e, sf:-1, kind:0, clear:false, fine:false, lane:false, g:99, b:0, dr:0, dam:0, wd:0};
  let Nc = N;
  for(const ch of POND.chans){ const r = chanAt(ch, x, y, Nc); if(!r) continue; Nc = r.h;
    if(r.g < o.g && r.w > .3) o.g = r.g; if(r.on){ o.sf = ch.kind === 6 && !SUMMER ? POWDER : ch.sf; o.kind = r.step ? 8 : ch.kind; if(SUMMER && ch.kind === 6){ o.sf = WATER; o.wd = PONDW.creek; } } if(r.g < 1.8 && r.w > .3) o.clear = o.lane = true; if(r.g > -1 && r.g < 1.4 && r.w > .3) o.fine = true; }
  let H;
  if(e <= 0 && SUMMER){      // summer: open water at the ice's level over a muddy bed, shallow at the edge and deepening to the middle; the lodge an island
    const L = P.lodge, dl = Math.hypot(x - L.at[0], y - L.at[1]);
    H = P.ice - PONDW.edge - PONDW.mid * smooth(0, PONDW.shelf, -e) * (.85 + .3 * vnoise(x / 9, y / 9)); o.sf = ICE; o.kind = 1; o.clear = true; if(e > -2.5) o.fine = true;
    if(dl < L.r + 4){ const top = dl < L.r ? P.ice + L.h * (1 - (dl / L.r) ** 2) ** .75 * (.92 + .16 * vnoise(x * 1.3, y * 1.3)) : P.ice - (dl - L.r) * .5; if(top > H){ H = top; if(dl < L.r){ o.sf = TRAIL; o.kind = 4; } } }
    if(dl < L.r + 1.2) o.fine = true;
    o.wd = Math.max(0, P.ice - H);
  } else if(e <= 0){      // the ice: dead flat, drifted along the north-east shore, black through the middle and the south; the lodge in the north-east bay
    const dr = pondDrift(x, y) * smooth(-8, -1.2, e), u = (x - P.c[0]) / 37, v = (y - P.c[1]) / 23;
    H = P.ice + dr; o.dr = dr; o.sf = dr > .07 ? POWDER : ICE; o.kind = dr > .07 ? 3 : 1; o.clear = true; if(e > -2.5) o.fine = true;
    o.b = .45 - .6 * v + .3 * (1 - Math.min(1, Math.abs(u))) + .7 * (fbm(x / 7, y / 7, 3) - .45) - 3 * dr;
    const L = P.lodge, dl = Math.hypot(x - L.at[0], y - L.at[1]);
    if(dl < L.r){ H += L.h * (1 - (dl / L.r) ** 2) ** .75 * (.92 + .16 * vnoise(x * 1.3, y * 1.3)); o.sf = POWDER; o.kind = 4; }
    if(dl < L.r + 1.2) o.fine = true;
  } else {      // the bank: its own shape for 6 m, easing into the ground round about by 24 m; cut down to the channel's floor where it comes in
    let sh = e < 24 ? mix(P.ice + pondBank(e), Nc, smooth(6, 24, e)) : Nc;
    if(e < 2.5 && !SUMMER) sh = Math.max(sh, P.ice + pondDrift(x, y) * (1 - smooth(0, 2.5, e)));      // the drift spills over the shore; nowhere else (the creek's valley lies below the ice)
    H = mix(Math.min(sh, Nc), sh, smooth(1, 3, o.g));
    if(e < 45) o.clear = true; if(e < 3) o.fine = true;
  }
  const [dd, t, west] = damAt(x, y);
  if(west && dd < 7){ const wt = smooth(-1.5, 1.5, t) * smooth(POND.dl + 1.5, POND.dl - 1.5, t), lowH = mix(Math.min(H, P.damFoot), H, smooth(1.3, 6.5, dd)), h2 = mix(H, lowH, wt);      // the pool at the dam's foot, the whole length of it
    if(h2 < H - .01){ H = h2; if(dd < 5 && o.sf < 0){ o.sf = SUMMER ? WATER : POWDER; o.kind = 6; if(SUMMER) o.wd = PONDW.creek; } } if(dd < 4 && wt > .3){ o.fine = true; o.clear = o.lane = true; } }
  if(dd < 2){ const crest = P.ice + P.damTop + .05 * (vnoise(t * .9, 1.7) - .5), hd = crest - .53 * dd * dd, wg = smooth(2.2, 3, Math.abs(t - POND.tg)) * smooth(-.6, .9, t) * smooth(POND.dl + .6, POND.dl - .9, t);
    const hh = mix(H, Math.max(H, hd), wg); if(hh > H + .01){ H = hh; o.sf = SUMMER ? TRAIL : POWDER; o.kind = 5; o.wd = 0; } o.dam = wg; o.fine = true; o.clear = true; }
  if(SUMMER && o.kind === 7) o.wd = Math.max(0, P.ice - H);      // the flooded inlet: open water at the pond's level
  o.H = H; return o;
}
// summer: how deep the pond is (m): at its edge, how much deeper in the middle, and over how many metres it shelves down; and the creek
// legs' running water, shallow enough to ride up
const PONDW = {edge:.12, mid:1.5, shelf:13, creek:.15};
function buildPond(){
  const P = PONDP; POND = {chans:null, said:{}}; POND.chans = pondChans();
  { const D = P.dam; let a = 0; for(let i = 0; i + 1 < D.length; i++) a += Math.hypot(D[i + 1][0] - D[i][0], D[i + 1][1] - D[i][1]); POND.dl = a; POND.tg = damAt((P.gap[0][0] + P.gap[1][0]) / 2, (P.gap[0][1] + P.gap[1][1]) / 2)[1]; }
  const [route, inlet] = POND.chans;
  // the 1 m grid: round the pond and its banks, and along both channels
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const grow = (x, y, m) => { x0 = Math.min(x0, x - m); x1 = Math.max(x1, x + m); y0 = Math.min(y0, y - m); y1 = Math.max(y1, y + m); };
  for(const [x, y] of P.outline) grow(x, y, 32); for(const ch of POND.chans) for(const c of ch.C) if(c[0] > ch.a[0] && c[0] < ch.b[1]) grow(c[1], c[2], 16);
  x0 = Math.floor(x0); y0 = Math.floor(y0); x1 = Math.ceil(x1); y1 = Math.ceil(y1);
  // the creek beds under the way in and round the pond, open water on the map, are frozen and snowed over (the 7.5 m map too, so the
  // ground's colour and its trees agree); creek 0 above the fork and below the trail's end, and creek 34 above the deadfall, stay open
  for(let J = 0; J < NR; J++){ const y = -(Z0 + J * CELL); if(y < y0 || y > y1) continue;
    for(let I = 0; I < NC; I++){ const q = J * NC + I, x = X0 + I * CELL; if(SURF[q] !== WATER || x < x0 || x > x1) continue;
      const [s, d] = creekSD(route.C, x, y), [s2, d2] = creekSD(inlet.C, x, y);
      if((Math.abs(d) < 9 && s > -6 && s < route.len + 6) || (Math.abs(d2) < 9 && s2 < inlet.iceTo) || pondE(x, y) < 30) SURF[q] = POWDER; } }
  const nx = x1 - x0 + 1, ny = y1 - y0 + 1, n = nx * ny, H = new Float32Array(n), N0 = new Float32Array(n), surf = new Uint8Array(n), clear = new Uint8Array(n), fine = new Uint8Array(n), lane = new Uint8Array(n), wd = SUMMER ? new Float32Array(n) : null;
  Object.assign(POND, {x0, y0, nx, ny, H, N0, surf, clear, fine, lane, wd, spot:pondSpot});
  for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++){ const x = x0 + i, y = y0 + j, q = j * nx + i, o = pondSpot(x, y);
    H[q] = o.H; N0[q] = o.N; clear[q] = o.clear ? 1 : 0; if(wd) wd[q] = o.wd; fine[q] = o.fine ? 1 : 0; lane[q] = o.lane || o.dam > 0 ? 1 : 0;
    surf[q] = o.sf >= 0 ? o.sf : SURF[clamp(Math.round((-y - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)]; }
  // the lines the mesh follows exactly: the ice's edge, the bank's lip and shoulder, both edges of each channel's floor, the dam's crest
  // and its feet, the lodge's foot
  const FL = [], run = (tag, pts) => { if(pts.length > 1) FL.push({tag, pts}); return []; }, O = P.outline, no = O.length;
  { const cur = []; for(let i = 0; i <= no; i++){ const a = O[i % no], b = O[(i + 1) % no]; cur.push({x:a[0], y:a[1], dh:0}); if(i < no) cur.push({x:(a[0] + b[0]) / 2, y:(a[1] + b[1]) / 2, dh:0}); } run('edge', cur); }
  for(const [tag, off] of [['lip', .6], ['bank', 2.5], ['shoulder', 6]]){ let cur = [];
    for(let i = 0; i <= no * 2; i++){ const k = i / 2, a = O[Math.floor(k) % no], b = O[(Math.floor(k) + 1) % no], f = k - Math.floor(k), px = mix(a[0], b[0], f), py = mix(a[1], b[1], f);
      const pa = O[(Math.floor(k) + no - 1) % no], pb = O[(Math.floor(k) + 2) % no]; let tx = pb[0] - pa[0], ty = pb[1] - pa[1]; const l = Math.hypot(tx, ty); tx /= l; ty /= l;
      let qx = px + ty * off, qy = py - tx * off; if(pondE(qx, qy) < 0){ qx = px - ty * off; qy = py + tx * off; }
      const o = pondSpot(qx, qy); if(Math.abs(o.e - off) < .25 && o.g > 2 && o.dam < .05) cur.push({x:qx, y:qy, dh:0}); else cur = run(tag, cur); }
    run(tag, cur); }
  for(const ch of POND.chans) for(const sg of [1, -1]) for(const [tag, ex] of [['floor', 0], ['cbank', 1.6]]){ let cur = [];
    for(let s = Math.max(0, ch.a[1]); s < ch.b[0]; s += 1.5){ const [x, y] = pondPt(ch.C, s, sg * (ch.hw(s) + ex)), o = pondSpot(x, y); if(o.e > .4 && o.dam < .05 && Math.abs(o.g - ex) < .3) cur.push({x, y, dh:0}); else cur = run(tag, cur); }
    run(tag, cur); }
  for(const off of [0, .8, -.8, 1.4]){ let cur = []; const D = P.dam;
    for(let i = 0; i + 1 < D.length; i++){ const L = Math.hypot(D[i + 1][0] - D[i][0], D[i + 1][1] - D[i][1]), ux = (D[i + 1][0] - D[i][0]) / L, uy = (D[i + 1][1] - D[i][1]) / L;
      for(let t = 0; t < L; t += 1){ const x = D[i][0] + ux * t - uy * off, y = D[i][1] + uy * t + ux * off, o = pondSpot(x, y); if(o.dam > .5 && o.e > .3) cur.push({x, y, dh:0}); else cur = run('dam', cur); } }
    run('dam', cur); }
  for(const r of [P.lodge.r, P.lodge.r * .55]){ const cur = []; for(let i = 0; i <= 18; i++){ const a = 2 * Math.PI * i / 18; cur.push({x:P.lodge.at[0] + Math.cos(a) * r, y:P.lodge.at[1] + Math.sin(a) * r, dh:0}); } run('lodge', cur); }
  POND.feat = FL;
  buildPondMesh(FL);      // what's solid and the props come with the trees (pondTrees), once the dead poles among them are known
  if(SUMMER) POND.water = buildPondWater();
}
// summer: the pond's water, a sheet at the ice's level that the banks cut the edge of; the little creek running shallow down its floor and
// the flooded inlet; lily pads round the edges, a few in flower
function buildPondWater(){
  const P = PONDP, m = new Mesh(), lv = P.ice - .02, [route, inlet] = POND.chans, col = (k, a) => p => { const v = vnoise(p[0] / 5, p[2] / 5) - .5; return [k[0] + a * v, k[1] + a * 1.3 * v, k[2] + a * 1.4 * v]; };
  let xa = 1e9, xb = -1e9, ya = 1e9, yb = -1e9; for(const [x, y] of P.outline){ xa = Math.min(xa, x); xb = Math.max(xb, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
  for(let y = Math.floor(ya) - 3; y < yb + 3; y += 1.5) for(let x = Math.floor(xa) - 3; x < xb + 3; x += 1.5){ if(pondE(x + .75, y + .75) > 2.2) continue;
    m.quad([x, lv, -y], [x + 1.5, lv, -y], [x + 1.5, lv, -y - 1.5], [x, lv, -y - 1.5], col(ICEC, .05), {dir:[0, 1, 0]}); }
  for(const [ch, top, w] of [[route, s => route.floor(s) + PONDW.creek, s => route.hw(s) + .4], [inlet, () => lv, () => inlet.hw(0) + .5]]){
    const s0 = Math.max(0, ch.a[1]), s1 = ch === inlet ? ch.iceTo : ch.len - 1.5;
    for(let s = s0; s < s1; s += 1.5){ const t = Math.min(s + 1.5, s1), [ax, ay] = pondPt(ch.C, s, -w(s)), [bx, by] = pondPt(ch.C, s, w(s)), [cx, cy] = pondPt(ch.C, t, w(t)), [dx, dy] = pondPt(ch.C, t, -w(t));
      m.quad([ax, top(s), -ay], [bx, top(s), -by], [cx, top(t), -cy], [dx, top(t), -dy], col(WATERC, .06), {dir:[0, 1, 0]}); } }
  const PAD = [[.27, .44, .17], [.32, .5, .2], [.24, .4, .16]];
  const seeds = []; for(let k = 0; k < 4000 && seeds.length < 14; k++){ const x = mix(xa, xb, hash(k, 3.1)), y = mix(ya, yb, hash(k, 7.7)), e = pondE(x, y); if(e < -1 && e > -4.5 && !seeds.some(s => Math.hypot(s[0] - x, s[1] - y) < 9)) seeds.push([x, y]); }      // beds of them, here and there round the edge
  for(let k = 0, n = 0; k < 3000 && n < 220; k++){ const sd = seeds[k % seeds.length], a = 6.283 * hash(k, 4.4), rr = 3.2 * Math.sqrt(hash(k, 8.8)), x = sd[0] + Math.cos(a) * rr, y = sd[1] + Math.sin(a) * rr, e = pondE(x, y), q = pondCell(x, -y), d = POND.wd[q];
    if(e > -.5 || e < -6 || d < .1 || d > 1.1 || Math.hypot(x - P.lodge.at[0], y - P.lodge.at[1]) < P.lodge.r + .5) continue; n++;
    const r = .3 + .35 * hash(k, 1.3), a0 = 6.28 * hash(k, 2.9), c = PAD[k % 3], h = lv + .012 + .004 * (k % 3), N = 7;
    for(let i = 0; i < N; i++){ if(i === 0) continue; const a = a0 + 6.283 * i / N, b = a0 + 6.283 * (i + 1) / N; m.tri([x, h, -y], [x + Math.cos(a) * r, h, -y - Math.sin(a) * r], [x + Math.cos(b) * r, h, -y - Math.sin(b) * r], c, {dir:[0, 1, 0]}); }      // a pad with its notch
    if(hash(k, 5.5) < .14){ const f = hash(k, 6.6) < .5 ? [.95, .95, .9] : [.95, .85, .35], fh = h + .05; for(let i = 0; i < 4; i++){ const a = a0 + 1.57 * i, b = a + .9; m.tri([x, fh + .03, -y], [x + Math.cos(a) * .09, fh, -y - Math.sin(a) * .09], [x + Math.cos(b) * .09, fh, -y - Math.sin(b) * .09], f, {dir:[0, 1, 0]}); } } }      // and here and there a flower
  return m.upload();
}
// The mesh: every 7.5 m cell of ground the pond changes and a ring of untouched ones round them, cut into irregular triangles (finest
// round the ice's edge, the dam and the lodge, coarse out on the flat ice), a cell at a time so neighbours share their edges and the outermost
// lie exactly on the valley's own. The gully's way of doing it (buildGully), with the pond's own colours
function buildPondMesh(FL){
  const c = POND, gk = (I, J) => J * NC + I;
  const Imin = Math.ceil((c.x0 - X0) / CELL), Imax = Math.floor((c.x0 + c.nx - 1 - X0) / CELL) - 1, Jmin = Math.ceil((-(c.y0 + c.ny - 1) - Z0) / CELL), Jmax = Math.floor((-c.y0 - Z0) / CELL) - 1;
  const baseSurf = (x, z) => SURF[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)];
  const LV = new Map();      // 3 fine, 2 the banks, 1 flat ice or a faint change, 0 the untouched ring
  for(let J = Jmin + 1; J < Jmax; J++) for(let I = Imin + 1; I < Imax; I++){ const xa = X0 + I * CELL, za = Z0 + J * CELL; let lv = -1, ice = true;
    for(let z = Math.ceil(za - 1); z <= za + CELL + 1; z++) for(let x = Math.ceil(xa - 1); x <= xa + CELL + 1; x++){ const q = (-z - c.y0) * c.nx + x - c.x0, dH = Math.abs(c.H[q] - c.N0[q]), sD = c.surf[q] !== baseSurf(x, z);
      if(c.surf[q] !== ICE || c.fine[q]) ice = false; if(dH > .02 || sD){ lv = Math.max(lv, dH > .25 ? 2 : 1); if(c.fine[q]) lv = 3; } }
    if(lv >= 0) LV.set(gk(I, J), ice ? 1 : lv); }
  for(const k of [...LV.keys()]) for(const dj of [-1, 0, 1]) for(const di of [-1, 0, 1]) if(!LV.has(k + dj * NC + di)) LV.set(k + dj * NC + di, 0);
  const inR = (I, J) => LV.has(gk(I, J)), kOf = (I, J) => inR(I, J) ? [2, 2, 3, 4][LV.get(gk(I, J))] : 1;
  const VX = [], VZ = [], VT = [], VD = [], VS = [], addV = (x, z, tag, dh, seam) => { VX.push(x); VZ.push(z); VT.push(tag); VD.push(seam ? 0 : dh); VS.push(seam); return VX.length - 1; };
  const XE = new Map(), FP = new Map(), put = (M, k, v) => { let a = M.get(k); if(!a) M.set(k, a = []); a.push(v); };
  for(const {tag, pts} of FL){ const Q = pts.map(p => ({x:p.x, z:-p.y, dh:p.dh || 0}));
    for(const p of Q){ const I = Math.floor((p.x - X0) / CELL), J = Math.floor((p.z - Z0) / CELL); put(FP, gk(I, J), {x:p.x, z:p.z, tag, dh:p.dh}); }
    for(let i = 0; i + 1 < Q.length; i++){ const a = Q[i], b = Q[i + 1]; if(Math.hypot(b.x - a.x, b.z - a.z) > 3.5) continue;
      const ia = (a.x - X0) / CELL, ib = (b.x - X0) / CELL, ja = (a.z - Z0) / CELL, jb = (b.z - Z0) / CELL;
      for(let I = Math.ceil(Math.min(ia, ib)); I <= Math.floor(Math.max(ia, ib)); I++){ if(ia === ib) break; const t = (I - ia) / (ib - ia); if(t < 0 || t > 1) continue; const jz = mix(ja, jb, t), J = Math.floor(jz); put(XE, 'v' + I + ',' + J, {u:jz - J, tag, dh:0}); }
      for(let J = Math.ceil(Math.min(ja, jb)); J <= Math.floor(Math.max(ja, jb)); J++){ if(ja === jb) break; const t = (J - ja) / (jb - ja); if(t < 0 || t > 1) continue; const ix = mix(ia, ib, t), I = Math.floor(ix); put(XE, 'h' + I + ',' + J, {u:ix - I, tag, dh:0}); } } }
  const CV = new Map(), corner = (I, J) => { const k = gk(I, J); if(!CV.has(k)) CV.set(k, addV(X0 + I * CELL, Z0 + J * CELL, 'fill', 0, !(inR(I - 1, J - 1) && inR(I, J - 1) && inR(I - 1, J) && inR(I, J)))); return CV.get(k); };
  const EP = new Map(), edge = (vert, I, J) => {
    const key = (vert ? 'v' : 'h') + I + ',' + J; if(EP.has(key)) return EP.get(key);
    const [AI, AJ] = vert ? [I - 1, J] : [I, J - 1], k = Math.max(kOf(AI, AJ), kOf(I, J)), seam = !(inR(AI, AJ) && inR(I, J)), X = [];
    for(const p of (XE.get(key) || []).sort((a, b) => a.u - b.u)) if(p.u > .04 && p.u < .96 && !X.some(q => Math.abs(q.u - p.u) * CELL < .35)) X.push(p);
    const pts = X.slice(); for(let i = 1; i < k; i++){ const u = i / k; if(!X.some(p => Math.abs(p.u - u) * CELL < .5)) pts.push({u, tag:'fill', dh:0}); }
    pts.sort((a, b) => a.u - b.u); for(const p of pts) p.gi = addV(vert ? X0 + I * CELL : X0 + (I + p.u) * CELL, vert ? Z0 + (J + p.u) * CELL : Z0 + J * CELL, p.tag, p.dh, seam);
    EP.set(key, pts); return pts; };
  const TRI = [], cellV = new Map(); let bad = 0;
  for(const [key] of LV){ const I = key % NC, J = Math.floor(key / NC), xa = X0 + I * CELL, za = Z0 + J * CELL, k = kOf(I, J), sp = CELL / k, L = [];
    const addL = (x, z, gi) => L.push({x:x - xa, z:z - za, gi});
    for(const [i, j] of [[I, J], [I + 1, J], [I + 1, J + 1], [I, J + 1]]){ const g = corner(i, j); addL(VX[g], VZ[g], g); }
    for(const [v, i, j] of [[false, I, J], [false, I, J + 1], [true, I, J], [true, I + 1, J]]) for(const p of edge(v, i, j)) addL(VX[p.gi], VZ[p.gi], p.gi);
    const near = (x, z, r) => L.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < r * r);
    for(const p of FP.get(key) || []){ const x = p.x - xa, z = p.z - za; if(x < .25 || z < .25 || x > CELL - .25 || z > CELL - .25 || near(x, z, .35)) continue; addL(p.x, p.z, addV(p.x, p.z, p.tag, p.dh, false)); }
    for(let b = 0; b < k; b++) for(let a = 0; a < k; a++){ const x = (a + .5 + .6 * (hash(I * 7 + a, J * 5 + b) - .5)) * sp, z = (b + .5 + .6 * (hash(J * 3 + b, I * 11 + a + .5) - .5)) * sp;
      if(x < .3 || z < .3 || x > CELL - .3 || z > CELL - .3 || near(x, z, .55 * sp)) continue; addL(xa + x, za + z, addV(xa + x, za + z, 'fill', 0, false)); }
    const t = delaunay(L.map(p => p.x), L.map(p => p.z)); let area = 0;
    for(let i = 0; i < t.length; i += 3){ const A = L[t[i]], B = L[t[i + 1]], C2 = L[t[i + 2]], ar = ((B.x - A.x) * (C2.z - A.z) - (C2.x - A.x) * (B.z - A.z)) / 2; if(Math.abs(ar) < 1e-5) continue; area += Math.abs(ar); TRI.push(A.gi, B.gi, C2.gi); }
    if(Math.abs(area - CELL * CELL) > .02) bad++; cellV.set(key, L.map(p => p.gi)); }
  const nv = VX.length, VH = new Float32Array(nv), VO = [];
  for(let i = 0; i < nv; i++){ if(VS[i]){ VH[i] = baseHeight(VX[i], VZ[i]); VO.push(null); continue; } const o = pondSpot(VX[i], -VZ[i]); VH[i] = o.H + VD[i]; VO.push(o); }
  const VN = new Float32Array(nv * 3), nt = TRI.length / 3, TR = new Float32Array(nt * 9), TN = new Float32Array(nt * 3);
  for(let t = 0; t < nt; t++){ const a = TRI[t * 3], b = TRI[t * 3 + 1], d = TRI[t * 3 + 2], A = [VX[a], VH[a], VZ[a]], B = [VX[b], VH[b], VZ[b]], D = [VX[d], VH[d], VZ[d]]; let nn = cross(sub(B, A), sub(D, A)); if(nn[1] < 0) nn = mul(nn, -1);
    for(const v of [a, b, d]){ VN[v * 3] += nn[0]; VN[v * 3 + 1] += nn[1]; VN[v * 3 + 2] += nn[2]; } TR.set([...A, ...B, ...D], t * 9); TN.set(norm(nn), t * 3); }
  if(!HT0) HT0 = HT.slice();
  const H0 = HT0, gN = k => { const i = k % NC, j = Math.floor(k / NC); return norm([H0[j * NC + Math.max(0, i - 1)] - H0[j * NC + Math.min(NC - 1, i + 1)], 2 * CELL, H0[Math.max(0, j - 1) * NC + i] - H0[Math.min(NR - 1, j + 1) * NC + i]]); };
  const ground = (x, z) => { const fx = (x - X0) / CELL, fz = (z - Z0) / CELL, i = clamp(Math.floor(fx), 0, NC - 2), j = clamp(Math.floor(fz), 0, NR - 2), u = fx - i, w = fz - j, k = j * NC + i;
    const [K, W] = u > w ? [[k, k + 1, k + NC + 1], [1 - u, u - w, w]] : [[k, k + NC, k + NC + 1], [1 - w, w - u, u]]; let col = [0, 0, 0], nn = [0, 0, 0], fo = 0;
    for(let m = 0; m < 3; m++){ const q = K[m], g = gN(q), gc = groundColour(q, g[1], X0 + (q % NC) * CELL, Z0 + Math.floor(q / NC) * CELL); col = madd(col, gc, W[m]); nn = madd(nn, g, W[m]); fo += FOREST[q] * W[m]; } return {col, nn, fo}; };
  const V = new Float32Array(nv * 11), BLACKI = [.19, .26, .3], DUSTI = [.64, .72, .8], STICK = [.33, .26, .19];
  for(let i = 0; i < nv; i++){ const x = VX[i], z = VZ[i], h = VH[i], o = VO[i], tag = VT[i], g = ground(x, z), mn = norm([VN[i * 3], VN[i * 3 + 1], VN[i * 3 + 2]]);
    const chg = o ? clamp(Math.max(Math.abs(h - o.N) / .35, o.sf >= 0 && o.sf !== baseSurf(x, z) ? 1 : 0, tag !== 'fill' ? 1 : 0, SUMMER && o.kind === 0 ? smooth(9, 4, o.e) : 0), 0, 1) : 0;      // summer: the banks all green, not the creek's old mud
    let col = g.col, nn = g.nn;
    if(chg > 0){ const y = -z, v = vnoise(x / 2.3, y / 2.3) - .5, K = o.kind; let gc;
      if(SUMMER && K !== 0 && K !== 3){ const MUD = [.3, .26, .19], DEEP = [.17, .19, .16], DRY = [.5, .44, .35], sk = smooth(.5, .8, vnoise(x * 2.1, y * 2.1));      // summer: mud under the water, sticks on the lodge and the dam, gravel up the creek
        gc = K === 1 || K === 7 ? mix3(MUD, DEEP, smooth(0, 1.2, o.wd)).map(c => c + .02 * v) : K === 4 ? mix3(MUD, DRY, .25 + sk * .6) : K === 5 ? mix3(MUD, STICK, .3 + sk * .5) : K === 8 ? [.47 + .03 * v, .45 + .03 * v, .4 + .03 * v] : [.44 + .04 * v, .41 + .04 * v, .34 + .03 * v]; }
      else if(K === 1){ const st = vnoise(x / 5 + y / 9, y / 1.4) - .5, bl = smooth(.42, .62, o.b + .25 * st);      // black ice in streaks, grey where the snow's dusted it, whiter at the margin
        gc = mix3(mix3(DUSTI, BLACKI, bl), [.82, .86, .92], smooth(-1.4, 0, o.e) * .6).map((c, k) => c + .025 * st * (k === 2 ? 1.4 : 1)); }
      else if(K === 3) gc = mix3(DUSTI, SNOWC, smooth(.07, .2, o.dr)).map(c => c + .02 * v);
      else if(K === 4){ const sk = smooth(.55, .8, vnoise(x * 2.1, y * 2.1)); gc = mix3([.9, .91, .95], STICK, sk * .55); }      // the lodge: snow, with sticks showing through
      else if(K === 5){ const sk = smooth(.45, .75, vnoise(x * 2.6, y * 1.7)); gc = mix3(SNOWC, STICK, .15 + sk * .5); }      // the dam: snow over sticks and mud
      else if(K === 7){ const st = vnoise(x / 3, y / 1.2) - .5; gc = [.5 + .04 * st, .6 + .05 * st, .68 + .04 * st]; }      // the inlet: grey ice, flooded and refrozen
      else if(K === 8) gc = [.6 + .03 * v, .74 + .03 * v, .82 + .02 * v];      // the frozen steps up the little creek: bare ice
      else if(K === 6 && o.sf === ICE){ const st = vnoise(x / 5 + y / 9, y / 1.4 + x / 6) - .5, bl = smooth(.45, .65, vnoise(x / 4.5, y / 4.5) + .25 * st);      // the way in, frozen like every creek: black ice and dusted grey, drifted white in patches
        gc = mix3(mix3(DUSTI, BLACKI, bl), [.87, .9, .95], smooth(.5, .72, vnoise(x / 9 + 4, y / 9 - 2))).map((c, k) => c + .025 * st * (k === 2 ? 1.4 : 1)); }
      else if(SUMMER){ const w = vnoise(x / 7 + 3, y / 7), lush = [.3 + .05 * v, .47 + .05 * v, .2 + .03 * v];      // summer banks: lush green down to the water, a little dark mud right at its edge, sedge in tufts
        gc = mix3(mix3(lush, [.42, .52, .25], smooth(.4, .75, w)), [.27, .25, .17], smooth(.7, .1, o.e) * .8); }
      else gc = [SNOWC[0] + .03 * v, SNOWC[1] + .03 * v, SNOWC[2] + .02 * v];      // snow: the banks and the snowed-over creek
      col = mix3(col, gc, chg); nn = norm(mix3(nn, mn, chg)); }
    V.set([x, h, z, ...nn, ...col, g.fo * (1 - (o ? chg : 0)) / 255, 0], i * 11); }
  const bn = [Math.ceil(c.nx / 2), Math.ceil(c.ny / 2)], cnt = new Uint32Array(bn[0] * bn[1] + 1), each = (t, f) => { let xa = 1e9, xb = -1e9, ya = 1e9, yb = -1e9; for(let m = 0; m < 3; m++){ const x = TR[t * 9 + m * 3], y = -TR[t * 9 + m * 3 + 2]; xa = Math.min(xa, x); xb = Math.max(xb, x); ya = Math.min(ya, y); yb = Math.max(yb, y); }
    for(let j = clamp(Math.floor((ya - c.y0) / 2), 0, bn[1] - 1); j <= clamp(Math.floor((yb - c.y0) / 2), 0, bn[1] - 1); j++) for(let i = clamp(Math.floor((xa - c.x0) / 2), 0, bn[0] - 1); i <= clamp(Math.floor((xb - c.x0) / 2), 0, bn[0] - 1); i++) f(j * bn[0] + i); };
  for(let t = 0; t < nt; t++) each(t, b => cnt[b + 1]++); for(let b = 0; b < bn[0] * bn[1]; b++) cnt[b + 1] += cnt[b];
  const list = new Uint32Array(cnt[bn[0] * bn[1]]), fill = cnt.slice(); for(let t = 0; t < nt; t++) each(t, b => { list[fill[b]++] = t; });
  c.tri = TR; c.tn = TN; c.gb = {nx:bn[0], ny:bn[1], start:cnt, list};
  const lo = new Map(); for(const [key, L] of cellV){ let m = 1e9; for(const g of L) m = Math.min(m, VH[g]); lo.set(key, m); }
  let low = 0; for(const key of LV.keys()){ const I = key % NC, J = Math.floor(key / NC);
    if(inR(I - 1, J - 1) && inR(I, J - 1) && inR(I - 1, J)){ const m = Math.min(lo.get(key), lo.get(gk(I - 1, J - 1)), lo.get(gk(I, J - 1)), lo.get(gk(I - 1, J))); if(HT[key] > m - .6){ HT[key] = m - .6; low++; } } }
  c.lowered = low; c.cells = LV.size; c.badCells = bad;
  const big = nv > 65535, vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 2, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 44, off); }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, big ? new Uint32Array(TRI) : new Uint16Array(TRI), gl.STATIC_DRAW); gl.bindVertexArray(null);
  let mx = 0, mz = 0, my = 0; for(let i = 0; i < nv; i++){ mx += VX[i]; mz += VZ[i]; my += VH[i]; } mx /= nv; mz /= nv; my /= nv; let r = 0; for(let i = 0; i < nv; i++) r = Math.max(r, Math.hypot(VX[i] - mx, VZ[i] - mz));
  c.mesh = {vao, n:TRI.length, type:big ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, c:[mx, my, mz], r:r + 20, verts:nv};
}
const inPond = (x, z) => x >= POND.x0 && x <= POND.x0 + POND.nx - 1.001 && -z >= POND.y0 && -z <= POND.y0 + POND.ny - 1.001;
function pondFind(x, z){      // the mesh's triangle under a point (game x, z), its corners' weights in BARY; -1 off the mesh
  const c = POND, G = c.gb, bi = Math.floor((x - c.x0) / 2), bj = Math.floor((-z - c.y0) / 2); if(bi < 0 || bj < 0 || bi >= G.nx || bj >= G.ny) return -1;
  const b = bj * G.nx + bi, T = c.tri;
  for(let k = G.start[b]; k < G.start[b + 1]; k++){ const t = G.list[k], o = t * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8];
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz), l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, l3 = 1 - l1 - l2;
    if(l1 >= -1e-5 && l2 >= -1e-5 && l3 >= -1e-5){ BARY[0] = l1; BARY[1] = l2; BARY[2] = l3; return t; } }
  return -1;
}
function pondHeight(x, z){ const t = pondFind(x, z); if(t < 0) return baseHeight(x, z); const T = POND.tri, o = t * 9; return BARY[0] * T[o + 1] + BARY[1] * T[o + 4] + BARY[2] * T[o + 7]; }
function pondNormal(x, z){ const t = pondFind(x, z); if(t < 0) return baseNormal(x, z); const N = POND.tn; return [N[t * 3], N[t * 3 + 1], N[t * 3 + 2]]; }
const pondCell = (x, z) => clamp(Math.round(-z - POND.y0), 0, POND.ny - 1) * POND.nx + clamp(Math.round(x - POND.x0), 0, POND.nx - 1);
const pondClear = (x, z) => POND && ((inPond(x, z) && POND.clear[pondCell(x, z)]) || (Math.abs(x - PONDP.c[0]) < 90 && Math.abs(z + PONDP.c[1]) < 80 && pondE(x, -z) < 45));      // the rings' own trees stand there instead
// ---- The forest round the pond: rings of old spruce out from the ice (the plan's rings), the inner one so close that the sled can't get
// between its trunks anywhere (its centre must keep .85 m plus the trunk's radius off each one); only the two channels and the dam are clear.
// Some dead grey poles among them. Up the little creek the trees close in over it from both banks, so the fork is easy to miss
function pondTreeList(){
  const P = PONDP, out = [], [route, inlet] = POND.chans;
  const blocked = (x, y, pad) => { for(const ch of POND.chans){ const [s, d] = creekSD(ch.C, x, y); if(s > ch.a[0] - 1 && s < ch.b[0] && Math.abs(d) < ch.hw(clamp(s, 0, ch.len)) + pad) return true; } const [dd, t, west] = damAt(x, y); return dd < 1.7 || (west && dd < 4.5 && t > .5 && t < POND.dl - .5); };
  const near = PONDSET.trees ? 8 : 0; if(near) for(const [x, y, h] of [...PONDSET.trees, ...PONDADD]) out.push({x, y, h, ring:1, rmin:.3});
  const O = P.outline, no = O.length; let per = 0; const segL = O.map((a, i) => { const L = Math.hypot(O[(i + 1) % no][0] - a[0], O[(i + 1) % no][1] - a[1]); per += L; return L; });
  for(let s = 0, i = 0, a = 0; s < per; s += 3){ while(a + segL[i] < s) a += segL[i++]; const A = O[i], B = O[(i + 1) % no], f = (s - a) / segL[i], px = mix(A[0], B[0], f), py = mix(A[1], B[1], f);      // right at the ice
    const tx = (B[0] - A[0]) / segL[i], ty = (B[1] - A[1]) / segL[i], e = .5 + 1.2 * hash(s, 3.3); let x = px + ty * e, y = py - tx * e; if(pondE(x, y) < 0){ x = px - ty * e; y = py + tx * e; }
    if(!near && !blocked(x, y, .9)) out.push({x, y, h:10 + 8 * hash(s, 1.1), ring:0}); }
  PRINGS.forEach((R, ri) => { const dy = R.a * Math.sqrt(3) / 2;
    for(let row = 0, y = P.c[1] - 125; y < P.c[1] + 125; row++, y += dy) for(let x = P.c[0] - 135 + (row % 2) * R.a / 2; x < P.c[0] + 135; x += R.a){
      const px = x + (hash(x * .71, y * 1.3) - .5) * 2 * R.j, py = y + (hash(y * .53, x * 1.7) - .5) * 2 * R.j, e = pondE(px, py); if(e < Math.max(R.e[0], near) || e >= R.e[1]) continue;
      if(R.fade && hash(px * 1.9, py * .37) > R.fade * (1 - (e - R.e[0]) / (R.e[1] - R.e[0]))) continue;      // thinning out into the ordinary woods
      if(blocked(px, py, 1.5)) continue; const h = hash(px * .13, py * .29);
      if(ri === 1 && hash(px * 2.3, py * 3.1) < .008){ out.push({x:px, y:py, h:5 + 7 * h, pole:true}); continue; }
      out.push({x:px, y:py, h:R.h[0] + (R.h[1] - R.h[0]) * h ** .8, ring:ri + 1, rmin:R.rmin || 0}); } });
  for(let s = route.sFork + 3; s < route.len; s += 1.8) for(const sg of [1, -1]){ const ad = route.hw(s) + 1.7 + .8 * hash(s, sg + 4) + 2.2 * smooth(route.sFork + 14, route.sFork + 3, s),      // set back at the fork, so there's room to make the turn
      [x, y] = pondPt(route.C, s, sg * ad);      // lining the little creek
    if(pondE(x, y) > 2 && !blocked(x, y, 1.5)) out.push({x, y, h:6 + 9 * hash(s * 1.3, sg), ring:4, rmin:.32}); }      // close enough that no sled gets in from the side: the creek's own mouth is the only way onto it
  return out;
}
function pondTrees(){
  if(!POND) return; let n = 0; POND.poles = [];
  for(const t of pondTreeList()){ if(t.pole){ POND.poles.push(t); continue; } const g = treeFor(t.x, -t.y, 'spruce', t.h, hash(t.x * .37, t.y * .11)); g.pond = true; g.wall = t.ring !== 3; if(t.rmin) g.r = Math.max(g.r, t.rmin); chunkAt(g.x, g.z).exact.push(g); n++; }
  POND.trees = n; pondSolids(); POND.props = buildPondProps(); POND.walls = buildPondWalls();
}
// ---- The pond's forest as walls: turning cards this close together cut through each other and swapped places as you moved, so instead
// pictures of whole groups of trees (tools/render_pond_walls.py, packed by pack_pond_walls.py) stand fixed in rows round the ice, nine deep
// out to 37 m, each row a little staggered so no two walls ever lie in one plane; and the same along both sides of the little creek up to
// the dam and of the inlet. Out past 45 m the outer ring's trees are cards again, thinning into the woods. Running into it is still per tree.
// left, right and top edge in the texture, width and height in metres
const PWALLS = SUMMER ? [[0.0, 0.22484, 0.0, 17.9, 23.12], [0.22799, 0.41352, 0.52973, 14.75, 10.92], [0.41667, 0.59277, 0.38378, 13.96, 14.27], [0.59591, 0.84906, 0.11351, 20.16, 20.47], [0.8522, 0.99528, 0.51351, 11.34, 11.28]] : [[0.0, 0.22484, 0.0, 17.9, 23.12], [0.22799, 0.41352, 0.52973, 14.75, 10.92], [0.41667, 0.59277, 0.38378, 13.96, 14.27], [0.59591, 0.84906, 0.11351, 20.16, 20.47], [0.8522, 0.99528, 0.51351, 11.36, 11.3]];
let wallTex = null;
function buildPondWalls(){
  { const im = new Image(); im.onload = () => { wallTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, wallTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }; im.src = SUMMER ? 'summer_pond_walls.png?v=04933ec3' : 'pond_walls.png?v=04933ec3'; }
  const P = PONDP, [route, inlet] = POND.chans, out = [], segs = [], HD = PONDSET.trees || [];
  const blocked = (x, y, pad) => { for(const ch of POND.chans){ const [s, d] = creekSD(ch.C, x, y); if(s > ch.a[0] - 1 && s < ch.b[0] && Math.abs(d) < ch.hw(clamp(s, 0, ch.len)) + pad) return true; } const [dd, t, west] = damAt(x, y); return dd < 1.7 || (west && dd < 4.5 && t > .5 && t < POND.dl - .5); };
  const fits = (A, B, ok) => { for(let i = 0; i <= 8; i++){ const x = mix(A[0], B[0], i / 8), y = mix(A[1], B[1], i / 8); if(!ok(x, y)) return false; } return true; };
  const tall = (x, y) => { const h = HD.filter(t => t[2] > 4 && Math.hypot(t[0] - x, t[1] - y) < 7).map(t => t[2]).sort((a, b) => a - b); return h.length > 2 ? h[Math.floor(h.length * .8)] : 0; };      // the HD trees' height just here
  const wall = (A, B, v, k, flip, tint) => { const [u0, u1, v0, , hm] = PWALLS[v], top = hm * k; segs.push([A, B, v]);      // A to B (map x, y), in four columns, each foot on the ground
    for(let i = 0; i < 4; i++){ const c = [i, i + 1].map(j => { const x = mix(A[0], B[0], j / 4), y = mix(A[1], B[1], j / 4), g = heightAt(x, -y) - .3, u = mix(u0, u1, flip ? 1 - j / 4 : j / 4); return [[x, g, -y, u, 1, tint], [x, g + top, -y, u, v0, tint]]; });
      out.push(c[0][0], c[1][0], c[1][1], c[0][0], c[1][1], c[0][1]); } };
  // round the ice: rows along the shore at set distances out
  const O = P.outline, no = O.length;
  [1, 3.2, 5.8, 8.8, 12.5, 17, 22.5, 29, 37].forEach((e, row) => {
    const pts = [];
    for(let i = 0; i < no; i++){ const A = O[i], B = O[(i + 1) % no], L = Math.hypot(B[0] - A[0], B[1] - A[1]), tx = (B[0] - A[0]) / L, ty = (B[1] - A[1]) / L;
      let nx = ty, ny = -tx; if(pondE(mix(A[0], B[0], .5) + nx * .5, mix(A[1], B[1], .5) + ny * .5) < 0){ nx = -nx; ny = -ny; }
      for(let f = 0; f < L; f += 1){ const q = [A[0] + tx * f + nx * e, A[1] + ty * f + ny * e]; if(Math.abs(pondE(...q) - e) < .5) pts.push(q); } }      // not where the shore turns in on itself
    const sv = [0]; for(let i = 1; i < pts.length; i++) sv.push(sv[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const at = s => { s = ((s % sv.at(-1)) + sv.at(-1)) % sv.at(-1); let i = 0; while(i + 2 < sv.length && sv[i + 1] < s) i++; const f = clamp((s - sv[i]) / (sv[i + 1] - sv[i] || 1), 0, 1); return [mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f)]; };
    for(let s = 11 * hash(row, 2.7), n = 0; s < sv.at(-1); n++){
      const h = hash(s * .37 + row, row * 1.3), v = Math.floor(hash(s, row + .5) * PWALLS.length), m = [mix(...[at(s)[0], at(s + 6)[0]], .5), mix(...[at(s)[1], at(s + 6)[1]], .5)];
      const want = e < 8 ? Math.max(tall(...m), 9) : 11 + 7 * h, k = clamp(want / PWALLS[v][4], .55, 1.2), w = PWALLS[v][3] * k;
      let A = at(s), B = at(s + w); const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      if(L < .75 * w){ s += 2; continue; }
      const nx = (B[1] - A[1]) / L, ny = -(B[0] - A[0]) / L, sg = pondE((A[0] + B[0]) / 2 + nx, (A[1] + B[1]) / 2 + ny) > pondE((A[0] + B[0]) / 2, (A[1] + B[1]) / 2) ? 1 : -1, off = sg * (n % 2 ? .35 : -.35);      // stagger: every other one a little further out
      A = [A[0] + nx * off, A[1] + ny * off]; B = [B[0] + nx * off, B[1] + ny * off];
      if(!fits(A, B, (x, y) => pondE(x, y) > .3 && !blocked(x, y, 1))){ s += 3; continue; }
      wall(A, B, v, k, hash(row, s) < .5, .88 + .2 * hash(s, row * 3.1)); s += w * (.6 + .2 * hash(row * 7.1, s));
    } });
  // and both sides of the little creek in from the fork, and of the inlet: rows that follow the bends
  const lane = (C, s0, s1, ad, okE, sd) => { for(let s = s0 + 7 * hash(sd, 1.9), n = 0; s < s1; n++){
    const v = Math.floor(hash(s, sd) * PWALLS.length), k = clamp((10 + 4 * hash(sd, s)) / PWALLS[v][4], .5, 1.1), w = PWALLS[v][3] * k, sg = sd > 0 ? 1 : -1, j = (n % 2 ? .3 : -.3);
    const A = pondPt(C, s, sg * (ad(s) + j)), B = pondPt(C, Math.min(s + w, s1 + 4), sg * (ad(Math.min(s + w, s1 + 4)) + j));
    if(fits(A, B, (x, y) => pondE(x, y) > okE && !blocked(x, y, 1.1))) wall(A, B, v, k, hash(s, sd * 2) < .5, .88 + .2 * hash(sd, s * 1.7));
    s += w * (.6 + .2 * hash(sd * 3, s)); } };
  [1, -1].forEach(sg => [[2.2, 0], [4.8, 1], [8, 2]].forEach(([o, r]) => {
    lane(route.C, route.sFork + 3, route.len, s => route.hw(s) + o + 2.2 * smooth(route.sFork + 14, route.sFork + 3, s), 2, sg * (r + 1));
    lane(inlet.C, 1, inlet.b[0], () => inlet.hw() + o - .4, .3, sg * (r + 11)); }));
  const d = new Float32Array(out.flat()), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindVertexArray(null);
  return {vao, n:out.length, segs, c:[P.c[0], P.ice, -P.c[1]], r:140};
}
// what's solid: the snags and dead poles, the lodge, the dam either side of its gap (circles), and the fallen trees and the deadfall (logs);
// game axes. On foot you step over a log; the sled and skis stop at it
function pondSolids(){
  const P = PONDP, S = POND.solid = [], L = POND.logs = [], inl = POND.chans[1];
  for(const [x, y, h, r] of PONDSET.snags) S.push({x, z:-y, r:SNAGR(r) * 1.15 + .05, what:'snag'});
  for(const t of POND.poles || []) S.push({x:t.x, z:-t.y, r:.2, what:'snag'});
  S.push({x:P.lodge.at[0], z:-P.lodge.at[1], r:P.lodge.r * .85, what:'lodge'});
  { const D = P.dam; let a = 0; for(let i = 0; i + 1 < D.length; i++){ const Lg = Math.hypot(D[i + 1][0] - D[i][0], D[i + 1][1] - D[i][1]);
      for(let t = i ? .7 : -.5; t <= Lg + (i === D.length - 2 ? .5 : 0); t += .7){ const ta = a + t; if(Math.abs(ta - POND.tg) < 3.1) continue; S.push({x:mix(D[i][0], D[i + 1][0], t / Lg), z:-mix(D[i][1], D[i + 1][1], t / Lg), r:.6, what:'dam'}); } a += Lg; } }
  for(const [ax, ay, bx, by, r] of PONDSET.fallen) L.push({ax, az:-ay, bx, bz:-by, r:FALLR(r) + .05, what:'log'});
  for(const [s, ang, len, lift] of PONDSET.deadfall){ const c = pondAt(inl.C, s), ca = Math.cos(ang), sa = Math.sin(ang), nx2 = -c[4] * ca + c[3] * sa, ny2 = c[3] * ca + c[4] * sa;
    L.push({ax:c[1] - nx2 * len / 2, az:-(c[2] - ny2 * len / 2), bx:c[1] + nx2 * len / 2, bz:-(c[2] + ny2 * len / 2), r:.3, what:'deadfall', lift}); }
  let xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9; for(const o of S){ xa = Math.min(xa, o.x - o.r); xb = Math.max(xb, o.x + o.r); za = Math.min(za, o.z - o.r); zb = Math.max(zb, o.z + o.r); }
  for(const o of L){ xa = Math.min(xa, o.ax, o.bx); xb = Math.max(xb, o.ax, o.bx); za = Math.min(za, o.az, o.bz); zb = Math.max(zb, o.az, o.bz); }
  POND.bb = [xa - 3, za - 3, xb + 3, zb + 3];
}
function pondPush(x, z, r, onFoot = false){      // a circle (game x, z, radius r) pushed out of whatever's solid: [normal x, normal z, depth, what] or null
  if(!POND?.bb || x < POND.bb[0] || x > POND.bb[2] || z < POND.bb[1] || z > POND.bb[3]) return null; let best = null;
  for(const o of POND.solid){ const dx = x - o.x, dz = z - o.z; if(Math.abs(dx) > o.r + r || Math.abs(dz) > o.r + r) continue; const d = Math.hypot(dx, dz), dep = o.r + r - d; if(dep > 0 && d > 1e-4 && (!best || dep > best[2])) best = [dx / d, dz / d, dep, o.what]; }
  if(!onFoot) for(const o of POND.logs){ const [d, t] = segD(x, z, o.ax, o.az, o.bx, o.bz), dep = o.r + r - d; if(dep <= 0 || d < 1e-4) continue;
    const qx = mix(o.ax, o.bx, t), qz = mix(o.az, o.bz, t); if(!best || dep > best[2]) best = [(x - qx) / d, (z - qz) / d, dep, o.what]; }
  return best;
}
function pondKeepOut(p, v, r, bounce = 1, onFoot = false){
  let hit = null;
  for(let it = 0; it < 3; it++){ const h = pondPush(p[0], p[2], r, onFoot); if(!h) break; p[0] += h[0] * h[2]; p[2] += h[1] * h[2]; const vn = v[0] * h[0] + v[2] * h[1];
    if(vn < 0){ v[0] -= h[0] * vn * bounce; v[2] -= h[1] * vn * bounce; } if(!hit || vn < hit.vn) hit = {vn, what:h[3]}; }
  return hit;
}
function pondSay(key, text){ if(POND.said[key]) return; POND.said[key] = true; toast = {text, until:clock + 3.5}; }
function pondSled(s){      // the sled: three circles down its length, as in the gully
  if(!POND?.bb || fall) return; const F = qrot(s.q, [0, 0, 1]), f = norm2([F[0], F[2]]);
  for(const o of [1.05, .1, -.85]){ const c = [s.p[0] + f[0] * o, 0, s.p[2] + f[1] * o], c0 = c.slice(), h = pondKeepOut(c, s.v, .6, 1.3); if(!h) continue;
    s.p[0] += c[0] - c0[0]; s.p[2] += c[2] - c0[2]; s.w = mul(s.w, .7); if(h.vn < -3) landed = Math.max(landed, -h.vn * .8);
    if(h.what === 'deadfall') pondSay('deadfall', "Deadfall right across the creek. The sled's not getting through that."); else if(h.what === 'dam') pondSay('dam', "An old beaver dam. The creek went through the gap."); }
}
function pondSlow(k){      // on foot: pushing through the thick spruce round the pond is slow, and so is climbing over a log
  if(!POND?.bb) return 1; const x = k.p[0], z = k.p[2]; if(Math.abs(x - PONDP.c[0]) > 80 || Math.abs(z + PONDP.c[1]) > 70) return 1; let f = 1;
  for(const o of POND.logs){ if(segD(x, z, o.ax, o.az, o.bx, o.bz)[0] < o.r + .5){ f = .3; footSay('pondlog', 'Over the deadfall, one log at a time.'); break; } }
  const e = pondE(x, -z); if(e > 1.8 && e < 30 && !(inPond(x, z) && POND.lane[pondCell(x, z)])){ f = Math.min(f, e < 12 ? .22 : .32); footSay('thicket', 'Thick old spruce. Hard going through here.'); }
  return f;
}
// the props: drowned snags, grey and bare; the fallen trees from the shore out onto the ice; the deadfall jammed across the inlet; sticks
// showing through the snow on the lodge and the dam; the dead poles among the spruce
function buildPondProps(){
  const P = PONDP, m = new Mesh(), H = (x, y) => heightAt(x, -y), SNOWL = SUMMER ? null : [.9, .92, .96], GREY = [[.7, .68, .64], [.62, .61, .58], [.77, .75, .71]], BARK = [[.36, .29, .23], [.3, .24, .19], [.41, .34, .27]], EARTH = [.36, .29, .22], EARTH2 = [.29, .24, .19];
  const pole = (x, y, h, r0, sd, lean = null, dir = 0) => {      // a snag: a tapering six-sided pole flared at its foot, weathered grey, its top snapped off, stubs and a broken limb or two
    const g = H(x, y) - .15, tl = lean === null ? 0 : Math.tan(lean * Math.PI / 180), lx = lean === null ? .2 * (hash(sd, 1.1) - .5) : tl * Math.cos(dir * Math.PI / 180), ly = lean === null ? .2 * (hash(sd, 2.2) - .5) : tl * Math.sin(dir * Math.PI / 180), at = u => [x + lx * u * h, g + u * h, -(y + ly * u * h)], N = 6, ring = (u, r) => [...Array(N)].map((_, q) => { const a = 2 * Math.PI * q / N + sd; return add(at(u), [Math.cos(a) * r * (.9 + .2 * hash(q, sd)), 0, Math.sin(a) * r * (.9 + .2 * hash(q, sd))]); });
    const U = [0, .1, .5, 1], R = [r0 * 1.35, r0, r0 * .68, r0 * .34], col = GREY[Math.floor(hash(sd, 3) * 3)];
    for(let i = 0; i < 3; i++){ const A = ring(U[i], R[i]), B = ring(U[i + 1], R[i + 1]), mid = at((U[i] + U[i + 1]) / 2); for(let q = 0; q < N; q++) m.quad(A[q], A[(q + 1) % N], B[(q + 1) % N], B[q], col.map(c => c * (.82 + .26 * hash(q, sd + i))), mid); }
    { const B = ring(1, R[3]), tip = add(at(1), [.06, .3 + .35 * hash(sd, 4), 0]); for(let q = 0; q < N; q++) m.tri(B[q], B[(q + 1) % N], tip, col.map(c => c * 1.06), at(.95)); }      // the snapped top, splintered pale
    for(let k = 0; k < 3 + Math.floor(h / 2); k++){ const u = .25 + .65 * hash(k, sd), a = 6.28 * hash(sd, k + 7), p = at(u), big = k < 2 && h > 4, d = [Math.cos(a), big ? .45 : .2 + .3 * hash(k, sd * 2), Math.sin(a)];
      m.beam(p, add(p, mul(d, big ? 1 + .9 * hash(sd, k) : .3 + .4 * hash(sd, k))), big ? .11 : .07, big ? .11 : .07, col); } };
  for(const [x, y, h, r, lean, dir] of PONDSET.snags) pole(x, y, h, SNAGR(r), x * .1 + y * .07, lean || 0, dir || 0);
  for(const t of POND.poles || []) pole(t.x, t.y, t.h, .2, t.x * .13 + t.y * .05);
  const trunk = (a, b, r0, r1, sides, col, snowUp = .7) => {      // a log from a to b (game axes): rings round it, snow on the faces turned up
    const ax = norm(sub(b, a)), s1 = norm(cross(ax, [0, 1, 0])), s2 = cross(s1, ax), L = len(sub(b, a)), n = Math.max(2, Math.ceil(L / 2.5));
    const ring = (u, r) => [...Array(sides)].map((_, q) => { const t = 2 * Math.PI * q / sides + .3; return add(add(a, mul(ax, u * L)), add(mul(s1, Math.cos(t) * r), mul(s2, Math.sin(t) * r))); });
    for(let i = 0; i < n; i++){ const A = ring(i / n, mix(r0, r1, i / n)), B = ring((i + 1) / n, mix(r0, r1, (i + 1) / n)), mid = add(a, mul(ax, (i + .5) / n * L));
      for(let q = 0; q < sides; q++){ const up = Math.sin(2 * Math.PI * (q + .5) / sides + .3); m.quad(A[q], A[(q + 1) % sides], B[(q + 1) % sides], B[q], up > snowUp && SNOWL ? SNOWL : col.map(c => c * (.85 + .25 * hash(q, i))), mid); } }
    for(const [u, r, k] of [[0, r0, -1], [1, r1, 1]]){ const R = ring(u, r), c = add(a, mul(ax, u * L)); for(let q = 0; q < sides; q++) m.tri(R[q], R[(q + 1) % sides], c, [.6, .48, .32], add(c, mul(ax, -k))); }
    return {ax, s1, s2, L}; };
  PONDSET.fallen.forEach(([fx, fy, tx, ty, r0, up], i) => { const r = FALLR(r0);      // from the shore onto the ice, its top toward the middle: torn out by the roots, snow along its top
    const ga = H(fx, fy), gb = H(tx, ty), a = [fx, ga + r * .85 + .15, -fy], b = [tx, gb + r * .4, -ty], col = BARK[i % 3], T = trunk(a, b, r, r * .3, 7, col, .45), sd = i * 3.7 + 1;
    if(SNOWL) m.beam(add(a, mul(T.s2, r * .92)), add(b, mul(T.s2, r * .38)), r * 1.05, .1, SNOWL);      // a ridge of snow along it
    if(!up){ const st = [fx - T.ax[0] * .15, ga - .15, -fy - T.ax[2] * .15], sh = .55 + .5 * hash(i, 7.7); trunk(st, add(st, [0, sh, 0]), r * 1.15, r * 1.05, 7, col, 2);      // snapped, not uprooted: the stump it broke from
      for(let q = 0; q < 5; q++){ const t = 6.283 * q / 5 + i, p = add(st, [Math.cos(t) * r * .8, sh, Math.sin(t) * r * .8]); m.tri(add(p, [Math.cos(t + 1.3) * r * .5, 0, Math.sin(t + 1.3) * r * .5]), add(p, [Math.cos(t - 1.3) * r * .5, 0, Math.sin(t - 1.3) * r * .5]), add(p, [0, .15 + .3 * hash(q, i), 0]), [.62, .52, .38], add(p, [Math.cos(t), 0, Math.sin(t)])); } }      // splinters
    if(up){
    const pc = add(a, mul(T.ax, -.35)), RP = Math.max(1.05, r * 4), PL = [...Array(12)].map((_, q) => { const t = 2 * Math.PI * q / 12, rr = RP * (.8 + .4 * hash(q, sd)); return [Math.cos(t) * rr, Math.sin(t) * rr * .85 + RP * .25]; });      // the root plate up on edge
    const pt = (q, off) => add(add(pc, mul(T.ax, off)), add(mul(T.s1, PL[q % 12][0]), [0, PL[q % 12][1], 0]));
    for(let q = 0; q < 12; q++){ m.tri(pt(q, .2), pt(q + 1, .2), add(pc, mul(T.ax, .2)), EARTH, add(pc, mul(T.ax, -1))); m.tri(pt(q, -.3), pt(q + 1, -.3), add(pc, mul(T.ax, -.4)), EARTH2, add(pc, mul(T.ax, 1)));
      m.quad(pt(q, .2), pt(q + 1, .2), pt(q + 1, -.3), pt(q, -.3), PL[q][1] > RP * .6 && SNOWL ? SNOWL : EARTH2, pc); }
    for(let q = 0; q < 7; q++){ const t = 2 * Math.PI * (q + hash(q, sd)) / 7, p0 = add(pc, add(mul(T.s1, Math.cos(t) * RP * .7), [0, Math.sin(t) * RP * .6 + RP * .25, 0])), p1 = add(add(p0, mul(T.ax, -.5 - .6 * hash(q, sd + 2))), add(mul(T.s1, Math.cos(t) * .4), [0, -.3, 0])); m.beam(p0, p1, .08, .08, LOG2); } }      // roots hanging off it
    for(let k = 0; k < 10; k++){ const u = .12 + .8 * k / 10, p = add(a, mul(sub(b, a), u)), rr = mix(r, r * .3, u), sg = k % 2 ? 1 : -1, d = norm(add(add(mul(T.s1, sg), mul(T.ax, .45)), [0, .2 + .5 * hash(k, i), 0])), e = add(p, mul(d, rr + (u < .6 ? .25 + .4 * hash(k, sd) : (1.5 - u) * (1.2 + hash(k, i * 3)))));      // snapped stubs, longer bare limbs toward the top
      e[1] = Math.max(e[1], H(e[0], -e[2]) + .08); m.beam(p, e, u < .6 ? .1 : .07, u < .6 ? .1 : .07, u < .6 ? col : GREY[1]); } });
  for(const o of POND.logs) if(o.what === 'deadfall'){ const ga = H(o.ax, -o.az), gb = H(o.bx, -o.bz), gm = H((o.ax + o.bx) / 2, -(o.az + o.bz) / 2), lift = o.lift || 0;      // the jam across the inlet
    const a = [o.ax, Math.max(ga, gm) + .25 + lift, o.az], b = [o.bx, Math.max(gb, gm) + .2 + lift, o.bz], T = trunk(a, b, .3, .2, 6, BARK[Math.floor(hash(o.ax, 2) * 3)]);
    for(let k = 0; k < 5; k++){ const p = add(a, mul(sub(b, a), .15 + .17 * k)), d = norm(add(mul(T.s2, .6), mul(T.s1, k % 2 ? .8 : -.8))); m.beam(p, add(p, mul(d, .6 + .5 * hash(k, o.ax))), .07, .07, GREY[0]); } }
  { const L = P.lodge; for(let k = 0; k < 46; k++){ const a = 6.283 * hash(k, 5.5), rr = L.r * (.15 + .85 * hash(k, 6.6)), a2 = a + (hash(k, 1) - .5) * .9, r2 = rr + (hash(k, 2) < .3 ? -1 : 1) * (.7 + .8 * hash(k, 3)), lift = hash(k, 4) < .35 ? .25 : .05;      // the lodge's sticks, laid over its snow every which way
      const x = L.at[0] + Math.cos(a) * rr, y = L.at[1] + Math.sin(a) * rr, x2 = L.at[0] + Math.cos(a2) * r2, y2 = L.at[1] + Math.sin(a2) * r2; m.beam([x, H(x, y) + .02, -y], [x2, H(x2, y2) + lift, -y2], .08, .06, SUMMER ? (k % 3 ? [.52, .45, .36] : GREY[2]) : k % 3 ? SEAM : GREY[1]); } }
  { const D = P.dam; let a = 0; for(let i = 0; i + 1 < D.length; i++){ const Lg = Math.hypot(D[i + 1][0] - D[i][0], D[i + 1][1] - D[i][1]), ux = (D[i + 1][0] - D[i][0]) / Lg, uy = (D[i + 1][1] - D[i][1]) / Lg;      // sticks through the dam's snow
      for(let t = .2; t < Lg; t += .38){ if(Math.abs(a + t - POND.tg) < 2.7) continue; const k = a + t, o = (hash(k, 1.3) - .5) * 1.8, x = D[i][0] + ux * t - uy * o, y = D[i][1] + uy * t + ux * o, g = H(x, y), an = (hash(k, 2.4) - .5) * 2.4, d = norm([ux * Math.cos(an) - uy * Math.sin(an), .25 + .3 * hash(k, 3), -(uy * Math.cos(an) + ux * Math.sin(an))]);
        const ln = .8 + .7 * hash(k, 5); m.beam([x - d[0] * ln * .6, g - .15, -y - d[2] * ln * .6], [x + d[0] * ln, g + d[1] * ln * 1.1, -y + d[2] * ln], .09, .07, hash(k, 4) < .7 ? SEAM : GREY[1]); }      // dark, mud-stained, a few peeled pale
      for(const sg of [-1, 1]) if(Lg > 2 && Math.abs(a + Lg / 2 - POND.tg) > Lg / 2 + 1){ const t0 = .3, t1 = Lg - .3, o = sg * .35; m.beam([D[i][0] + ux * t0 - uy * o, H(D[i][0] + ux * t0 - uy * o, D[i][1] + uy * t0 + ux * o) + .05, -(D[i][1] + uy * t0 + ux * o)], [D[i][0] + ux * t1 - uy * o, H(D[i][0] + ux * t1 - uy * o, D[i][1] + uy * t1 + ux * o) + .05, -(D[i][1] + uy * t1 + ux * o)], .1, .1, LOG2); }      // poles laid along its crest
      a += Lg; } }
  const M = m.upload(); let xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9; for(let i = 0; i < m.d.length; i += 9){ xa = Math.min(xa, m.d[i]); xb = Math.max(xb, m.d[i]); za = Math.min(za, m.d[i + 2]); zb = Math.max(zb, m.d[i + 2]); }
  M.c = [(xa + xb) / 2, P.ice, (za + zb) / 2]; M.r = Math.hypot(xb - xa, zb - za) / 2 + 12; M.tris = m.d.length / 27; return M;
}
function pondSpotTP(){ const g = PONDP.gap, gx = (g[0][0] + g[1][0]) / 2, gy = (g[0][1] + g[1][1]) / 2;
  if(SUMMER){ const R = POND.chans[0], a = pondPt(R.C, R.len - 22, 0), b = pondPt(R.C, R.len - 18, 0); return [a, norm2([b[0] - a[0], b[1] - a[1]])]; }      // summer: up the little creek below the dam, facing the gap
  return [[786, 524], norm2([gx - 786, gy - 524])]; }      // on the ice, facing the dam

// ---- Ground: chunks of 32 x 32 cells (240 m), each made at up to four levels of detail; far ones use every 2nd, 4th or 8th point.
// Skirts hang down from every chunk's edges to hide the cracks where two levels meet.
const CH = 32, LODS = [1, 2, 4, 8], LOD_FAR = [300, 750, 1700, 1e9], SNOWC = SUMMER ? [.45, .58, .27] : [.94, .96, 1], PACKEDC = SUMMER ? [.55, .44, .31] : [.86, .86, .89], ICEC = SUMMER ? [.15, .3, .35] : [.6, .72, .83], ROCKC = [.43, .43, .46], WATERC = SUMMER ? [.2, .34, .36] : [.2, .27, .31];
let CHUNKS = [], NCH = 0; const IDX = {};
function lodIndex(s){
  if(IDX[s]) return IDX[s]; const m = CH / s, n = m + 1, idx = [];
  for(let b = 0; b < m; b++) for(let a = 0; a < m; a++){ const v = b * n + a; idx.push(v, v + n + 1, v + 1, v, v + n, v + n + 1); }      // same diagonal as heightAt
  const base = n * n, edge = [a => a, a => m * n + a, b => b * n, b => b * n + m];
  edge.forEach((e, ei) => { for(let t = 0; t < m; t++){ const P = base + ei * n + t; idx.push(e(t), e(t + 1), P + 1, e(t), P + 1, P); } });
  const buf = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  return IDX[s] = {buf, n:idx.length};
}
function groundColour(k, ny, x, z){
  if(SUMMER) return valleyRock(MUDS ? mix3(summerGround(k, ny, x, z), MUDC, .8 * mudAt(x, z)) : summerGround(k, ny, x, z), k, ny, x, z);      // mud: dark from afar too
  const s = SURF[k], v = vnoise(x / 11, z / 11) - .5, rock = smooth(.74, .56, ny) * (s === POWDER ? 1 : 0);
  const c = FZC && FZC[k] ? [.84, .89, .95] : s === WATER ? WATERC : s === ICE ? ICEC : s === TRAIL ? (HILL && HILL.lanePaint.has(k) ? SNOWC : PACKEDC) : SNOWC;      // (a frozen creek's bed: drifted, a little blue)
  return valleyRock([mix(c[0], ROCKC[0], rock) + .03 * v, mix(c[1], ROCKC[1], rock) + .03 * v, mix(c[2], ROCKC[2], rock) + .02 * v], k, ny, x, z);
}
// Summer: meadow grass in the open (drier and yellower in patches), darker moss under the trees, dirt on the trails, mud and gravel along
// the creeks and the lake shore, bare rock on the steep faces, and a little old snow left only on the highest tops
const MEADOW = [.5, .6, .28], DRYGRASS = [.64, .6, .34], MOSS = [.3, .44, .21], BANKC = [.47, .41, .3], GRAVEL = [.5, .5, .44], OLDSNOW = [.9, .92, .95];
function summerGround(k, ny, x, z){
  const s = SURF[k], v = vnoise(x / 11, z / 11) - .5, w = vnoise(x / 53 + 7, z / 53 - 3);
  if(s === ICE) return ICEC;
  if(s === WATER) return DEPTH && DEPTH[k] < 30 ? GRAVEL : [WATERC[0] + .02 * v, WATERC[1] + .03 * v, WATERC[2] + .03 * v];
  if(s === TRAIL) return mix3([PACKEDC[0] + .05 * v, PACKEDC[1] + .045 * v, PACKEDC[2] + .03 * v], MEADOW, .4);      // worn verges; the ribbon on top is the dirt itself
  let c = mix3(mix3(MEADOW, DRYGRASS, smooth(.55, .8, w)), MOSS, smooth(.1, .6, FOREST[k] / 255));
  for(const d of [1, -1, NC, -NC, NC + 1, NC - 1, 1 - NC, -1 - NC]){ const q = SURF[k + d]; if(q === WATER || q === ICE){ c = mix3(c, BANKC, .7); break; } }
  c = mix3(c, ROCKC, smooth(.74, .56, ny)); c = mix3(c, OLDSNOW, smooth(470, 488, HT[k] + 24 * (w - .5)) * smooth(.62, .8, ny));
  return [c[0] + .03 * v, c[1] + .03 * v, c[2] + .02 * v];
}
function buildChunk(ch, s){
  const m = CH / s, n = m + 1, d = new Float32Array((n * n + 4 * n) * 10); let o = 0;
  const vert = (i, j, drop) => { i = Math.min(i, NC - 1); j = Math.min(j, NR - 1); const k = j * NC + i, x = X0 + i * CELL, z = Z0 + j * CELL;
    const HN = HT0 || HT, hl = HN[j * NC + Math.max(0, i - s)], hr = HN[j * NC + Math.min(NC - 1, i + s)], hu = HN[Math.max(0, j - s) * NC + i], hd = HN[Math.min(NR - 1, j + s) * NC + i];      // slopes from the ground as it was, not let down under the gully
    const nn = norm([hl - hr, 2 * s * CELL, hu - hd]), c = groundColour(k, nn[1], x, z);
    d[o++] = x; d[o++] = HT[k] - drop - (s === 1 && HILL && ch.hillReady && hillHidden(i, j) ? HILL_DROP : 0); d[o++] = z; d[o++] = nn[0]; d[o++] = nn[1]; d[o++] = nn[2]; d[o++] = c[0]; d[o++] = c[1]; d[o++] = c[2]; d[o++] = FOREST[k] / 255; };
  for(let b = 0; b < n; b++) for(let a = 0; a < n; a++) vert(ch.i0 + a * s, ch.j0 + b * s, 0);
  const skirt = 3 + s * 5;
  for(let a = 0; a < n; a++) vert(ch.i0 + a * s, ch.j0, skirt);
  for(let a = 0; a < n; a++) vert(ch.i0 + a * s, ch.j0 + m * s, skirt);
  for(let b = 0; b < n; b++) vert(ch.i0, ch.j0 + b * s, skirt);
  for(let b = 0; b < n; b++) vert(ch.i0 + m * s, ch.j0 + b * s, skirt);
  const I = lodIndex(s), vao = gl.createVertexArray(), vb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, I.buf); gl.bindVertexArray(null);
  return ch.lods[s] = {vao, vb, n:I.n};
}
function dropLod(ch, s){ const L = ch.lods[s]; if(!L) return; gl.deleteVertexArray(L.vao); gl.deleteBuffer(L.vb); delete ch.lods[s]; }
function makeChunks(){
  NCH = Math.ceil((NC - 1) / CH); if(SUMMER) placeMud();      // summer's mud first: the ground's colour shows it
  for(let cj = 0; cj < NCH; cj++) for(let ci = 0; ci < NCH; ci++){
    const i0 = ci * CH, j0 = cj * CH; let lo = 1e9, hi = -1e9;
    for(let j = j0; j <= Math.min(j0 + CH, NR - 1); j++) for(let i = i0; i <= Math.min(i0 + CH, NC - 1); i++){ const h = HT[j * NC + i]; lo = Math.min(lo, h); hi = Math.max(hi, h); }
    const x0 = X0 + i0 * CELL, z0 = Z0 + j0 * CELL, w = CH * CELL;
    CHUNKS.push({ci, cj, i0, j0, x0, z0, x1:x0 + w, z1:z0 + w, cx:x0 + w / 2, cz:z0 + w / 2, ymid:(lo + hi) / 2, r:Math.hypot(w / 2, w / 2, (hi - lo) / 2), lods:{}, trees:null, obst:null, cards:null, ribbon:null, exact:[]});
  }
  if(MUDS) buildMud();
  for(const ch of CHUNKS) buildChunk(ch, 8);      // the coarsest of every chunk, at once; the finer ones as you come near
}
const chunkAt = (x, z) => CHUNKS[clamp(Math.floor((z - Z0) / CELL / CH), 0, NCH - 1) * NCH + clamp(Math.floor((x - X0) / CELL / CH), 0, NCH - 1)];

// ---- Trees: the exact ones from the cabin's pictures near the cabin, then cards wherever the forest map says, made a chunk at a time
// as you come within reach, the same every visit. Beyond the cards' reach the forest map darkens the ground instead.
const TREE_R = 430, SPRUCE_CARDS = [0, 1, 2, 3], BIRCH_CARDS = [4, 5];
function treeFor(x, z, kind, height, h){
  const pick = kind === 'birch' ? BIRCH_CARDS[h < .5 ? 0 : 1] : SPRUCE_CARDS[Math.floor(h * 4) % 4], c = CARDS[pick], s = height / c[4];
  return {x, z, card:pick, w:c[3] * s, h:height, tint:.86 + .22 * hash(x * .37, z * .91), r:kind === 'birch' ? .18 : clamp(.03 * height, .2, .45)};
}
// ---- Survey lines and old trails (valley.json "clearings"): too narrow for the 7.5 m forest grid, so trees are kept off them exactly here
let CLEARSEG = null;
// The small trails a bit roomier (2026-12-23): the packed trail up to the lookout and the bypass drawn 5 m wide (were 3.5), the old
// trails cleared 3.5 m wide (were 2.5; their trees kept that much further off). The road, the spur, the stunt lane and the survey lines as they were
const SMALLW = {trail_to_lookout:5, bypass:5}, OLDW = 3.5, OLD_OUT = .5;      // OLD_OUT: how much further out each side an old trail's edge now is
function widenSmallTrails(){ for(const [n, w] of Object.entries(SMALLW)) if(VJ.routes[n]) VJ.routes[n].width = Math.max(VJ.routes[n].width, w); for(const l of VJ.clearings?.oldtrails || []) l.width = Math.max(l.width, OLDW); }
// The old trail from North Ridge starts on the ridge's crest and comes straight down its north flank, steep and across a side slope a
// quad slides off. Under its first BENCH.s1 m a bench is cut as a skid trail is: level across, one even grade down, the cut bank on the
// uphill side and the fill below, in the 7.5 m ground itself so what's drawn and what's ridden stay the same. Still powder, unpacked
const BENCH = {name:'Old trail from North Ridge to the lookout trail', s0:8, s1:125, flat:3.5, out:11, fade:20};
function benchNorthRidge(){
  const l = (VJ.clearings?.oldtrails || []).find(t => t.name === BENCH.name); if(!l) return;
  const P = l.points.map(q => [q[0], -q[1]]), S = [0]; for(let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const at = v => { let i = 0; while(i < P.length - 2 && S[i + 1] < v) i++; const t = clamp((v - S[i]) / (S[i + 1] - S[i] || 1), 0, 1); return [mix(P[i][0], P[i + 1][0], t), mix(P[i][1], P[i + 1][1], t)]; };
  const h0 = baseHeight(...at(BENCH.s0)), h1 = baseHeight(...at(BENCH.s1)), n = S.findIndex(v => v > BENCH.s1 + BENCH.fade), seg = P.slice(0, (n < 0 ? P.length : n + 1)), m = BENCH.out + CELL, nh = [];
  const i0 = Math.floor((Math.min(...seg.map(p => p[0])) - m - X0) / CELL), i1 = Math.ceil((Math.max(...seg.map(p => p[0])) + m - X0) / CELL), j0 = Math.floor((Math.min(...seg.map(p => p[1])) - m - Z0) / CELL), j1 = Math.ceil((Math.max(...seg.map(p => p[1])) + m - Z0) / CELL);
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ const x = X0 + i * CELL, z = Z0 + j * CELL; let bd = 1e9, bs = 0;
    for(let k = 0; k + 1 < seg.length; k++){ const [d, t] = segD(x, z, seg[k][0], seg[k][1], seg[k + 1][0], seg[k + 1][1]); if(d < bd){ bd = d; bs = mix(S[k], S[k + 1], t); } }
    const w = smooth(BENCH.out, BENCH.flat, bd) * smooth(BENCH.s1 + BENCH.fade, BENCH.s1, bs); if(w <= 0) continue;
    const want = bs <= BENCH.s0 ? h0 : bs <= BENCH.s1 ? mix(h0, h1, (bs - BENCH.s0) / (BENCH.s1 - BENCH.s0)) : baseHeight(...at(bs)); nh.push([j * NC + i, mix(HT[j * NC + i], want, w)]); }
  for(const [k, h] of nh) HT[k] = h;
}
// ---- The old trail through the snapped poplars (2026-12-23), as the HD scene has it (S/poplar, by way of mapwork/build/poplar_area.json;
// map metres, x east and y north, the trail every 4 m). Six patches of poplar all snapped at one height over the snow, most tops still
// hanging from the break down to the snow, a ragged fringe of living aspen at some edges; the old trail through them like the other old
// trails (3.5 m, powder, cleared), blocked 287 m in by a big spruce down across it roots and all with a tangle behind it (the HD walk ends
// there); a lichen-grey boulder with two step stones and old footprints out to it from the trail; and a heap of windfall that could, at a
// stretch, be a shelter: a big fallen spruce for a ridge, poles and boughs against it, the drift banked on the weather side and a hollow
// under the open side, old footprints up to it too. The HD scene stands in thick spruce: no forest was mapped this far north-west, so it's
// filled in round the area, and the packed strip left in valley.png by the lookout trail's old line is taken out here
// The way in (POPLAR_WAYIN, 2026-12-23): the old trail never met another trail in the ride, its way-in end deep in the spruce. An old cutline
// now leaves the lookout trail at its bend south of the poplars (POPLAR.wayin, map metres): two straight legs, a dogleg west of the trail's far
// end so it never comes near it, cleared like the other old trails (3.5 m, powder). Where it leaves the lookout trail there's no sign: two old
// cut stumps at the edge and a faint dip in the snow going in (poplarArea). POPLAR_WAYIN = false leaves the trail as it was.
// (POPLAR_WAYIN is one of the release switches at the top of the file.)
const POPLAR = {name:'Old trail through the snapped poplars', BREAK:2.85, keep:2.1, a:1.6, ghost:80, wood:[35, 75],
  trail:[[-401.6, 2838.5], [-397.6, 2838.1], [-393.6, 2837.6], [-389.7, 2837.1], [-385.7, 2836.7], [-381.7, 2836.2], [-377.7, 2835.8], [-373.7, 2835.4], [-369.7, 2835], [-365.7, 2834.3], [-361.8, 2833.5], [-357.9, 2832.4], [-354.2, 2831], [-350.4, 2829.6], [-346.6, 2828.3], [-342.8, 2827.1], [-338.9, 2826], [-335, 2825.3], [-331, 2824.7], [-327, 2824.2], [-323, 2823.8], [-319, 2823.3], [-315, 2822.7], [-311.1, 2822], [-307.1, 2821.3], [-303.1, 2821], [-299.1, 2821.2], [-295.1, 2821.6], [-291.1, 2821.1], [-287.5, 2819.4], [-284.1, 2817.3], [-280.8, 2815], [-277.8, 2812.3], [-275, 2809.4], [-272.2, 2806.6], [-269.2, 2803.9], [-266, 2801.4], [-262.8, 2799], [-259.8, 2796.4], [-256.9, 2793.5], [-254.4, 2790.4], [-252.4, 2786.9], [-250.9, 2783.2], [-250, 2779.3], [-249.9, 2775.3], [-250.2, 2771.3], [-250.8, 2767.3], [-251.5, 2763.4], [-252.4, 2759.4], [-253.6, 2755.6], [-255.3, 2752], [-257.3, 2748.5], [-259.9, 2745.4], [-262.9, 2742.8], [-266.3, 2740.7], [-269.8, 2738.7], [-273.5, 2736.9], [-277.2, 2735.6], [-281.2, 2735.5], [-285.1, 2736.5], [-289, 2737.5], [-293, 2737.7], [-297, 2737.5], [-301, 2737.5], [-305, 2737.8], [-309, 2738.1], [-313, 2738.5], [-317, 2738.8], [-321, 2739.2], [-325, 2739.6], [-329, 2740.2], [-332.9, 2741], [-336.8, 2742.2], [-340.5, 2743.7], [-344.3, 2745], [-348.2, 2745.8], [-352.2, 2746.5], [-356.2, 2746.8], [-360.2, 2747.4], [-364.1, 2748.3], [-367.9, 2749.4], [-371.7, 2750.7], [-375.4, 2752.3], [-379.1, 2753.9], [-382.7, 2755.6], [-386.4, 2757.3]],
  patches:[[[-329.7, 2835.9], [-327.3, 2835.1], [-324.1, 2830.4], [-320.8, 2829.3], [-318.2, 2822.7], [-313.3, 2821.6], [-310.9, 2819.3], [-311.6, 2817.3], [-309.6, 2813.6], [-307.1, 2811.7], [-306.9, 2810.6], [-308.5, 2809], [-311.3, 2808.3], [-312.1, 2809.1], [-317, 2807], [-320, 2807.5], [-322.7, 2808.9], [-325.1, 2808.1], [-325.4, 2808.7], [-334.9, 2805.5], [-338.1, 2808.6], [-337.4, 2810.5], [-339.2, 2816.3], [-337, 2818.3], [-337.8, 2820.6], [-332.8, 2824.8], [-333.9, 2827.8], [-333, 2829], [-333.5, 2830.8], [-331.9, 2832.4], [-332.2, 2834.6], [-330.3, 2835.5]],
    [[-282.1, 2848.2], [-280.6, 2846.2], [-278.3, 2847], [-277.5, 2846.2], [-277.6, 2844.2], [-270.2, 2831.3], [-269.7, 2827.9], [-274, 2821.4], [-273.6, 2819.2], [-275.7, 2817.8], [-275.3, 2817.1], [-277.5, 2815.2], [-277.4, 2814.1], [-279.3, 2813.2], [-280.4, 2814.6], [-283.5, 2813], [-284.8, 2812.3], [-286.7, 2813], [-291, 2817.5], [-290.5, 2818.9], [-292.6, 2822.2], [-293.8, 2826.8], [-291.3, 2831.3], [-291.8, 2834.6], [-291, 2837], [-289.6, 2838.1], [-290.1, 2839.8], [-288.2, 2842.4], [-288.7, 2845.7], [-282.7, 2847.9]],
    [[-295, 2803.6], [-293.1, 2801.4], [-290.7, 2800.6], [-288.8, 2796.8], [-286.6, 2797.1], [-285, 2795.6], [-282.6, 2796.4], [-280.1, 2794.5], [-278.3, 2795], [-277.2, 2793.6], [-273.1, 2793.3], [-271.7, 2791.2], [-265, 2790.7], [-262.6, 2788.3], [-262.5, 2787.2], [-263.9, 2786.1], [-262.3, 2782.9], [-260.5, 2783.4], [-254.6, 2777.3], [-255.4, 2774.9], [-254.9, 2771.6], [-258.2, 2769.5], [-260.1, 2767], [-265.8, 2767.3], [-266.6, 2768], [-269.9, 2767.5], [-273.7, 2773.5], [-273, 2774.3], [-273.8, 2776.7], [-265.9, 2783.1], [-267.5, 2786.2], [-275.1, 2783.9], [-276.2, 2785.4], [-277.9, 2784.9], [-278.3, 2785.5], [-287.6, 2784.3], [-289.5, 2784.9], [-290.9, 2787], [-295.2, 2788.4], [-296.5, 2790.9], [-295.4, 2794.2], [-297.8, 2801.3], [-295.6, 2803.2]],
    [[-242.5, 2804.9], [-240.6, 2802.7], [-240.6, 2799.5], [-238, 2794.5], [-234.7, 2795], [-231.3, 2790.8], [-231.8, 2789.3], [-230.2, 2786.2], [-228.8, 2785.7], [-228.1, 2779.7], [-229.3, 2775.9], [-229, 2773.7], [-231.7, 2770.4], [-232.8, 2770.2], [-236.1, 2772.9], [-236.4, 2773.5], [-239.4, 2772.4], [-241.2, 2775], [-246.6, 2777.8], [-253.6, 2790.1], [-253, 2792], [-254.1, 2795], [-252.7, 2796.1], [-253.7, 2799.6], [-252.3, 2800.7], [-252.3, 2802.3], [-250.9, 2803.4], [-249.5, 2803], [-246.3, 2804.6], [-243.1, 2804.6]],
    [[-302.4, 2751.8], [-299.3, 2749.8], [-297.6, 2750.3], [-295.5, 2746.9], [-293.6, 2746.3], [-289.5, 2741.3], [-288, 2737.7], [-286.1, 2737.1], [-283.1, 2731.9], [-280.9, 2730.6], [-279.4, 2727], [-274, 2727.3], [-272, 2725.6], [-269.3, 2725.8], [-268.5, 2725], [-268.6, 2721.4], [-270, 2720.3], [-271.4, 2716], [-274.7, 2712.3], [-278.3, 2709.3], [-279.4, 2709.1], [-280.5, 2710.5], [-286.7, 2709.4], [-300.3, 2704.9], [-303.9, 2705], [-306.1, 2706.2], [-305.7, 2707.7], [-307.6, 2711.4], [-311.7, 2713.3], [-314.1, 2715.7], [-311, 2725.2], [-307.7, 2727.3], [-307.1, 2729.2], [-309, 2734.5], [-307.6, 2735.6], [-308.8, 2740.2], [-306.1, 2743.5], [-307.1, 2748.6], [-303, 2751.5]],
    [[-356.3, 2775.1], [-352, 2770.6], [-347.7, 2770.7], [-346, 2768.1], [-343.3, 2768.2], [-338.8, 2765.8], [-336.4, 2763.4], [-333.2, 2757.1], [-331.8, 2756.6], [-329.6, 2753.8], [-328.9, 2751], [-330.8, 2748.4], [-332.2, 2748.9], [-338.8, 2746.3], [-339.2, 2746.9], [-341.5, 2746.1], [-343.3, 2747.2], [-346.6, 2746.7], [-350.9, 2748.1], [-353.7, 2747.5], [-359.8, 2753.1], [-360.4, 2752.8], [-363, 2756.2], [-364.7, 2755.8], [-373, 2765.8], [-374.4, 2766.3], [-374.4, 2769.4], [-371, 2772], [-368.4, 2771.7], [-364.5, 2774.1], [-362.3, 2774.4], [-361.5, 2773.6], [-356.9, 2774.8]]],
  dead:[-335.75, 2741.8], deadBrg:30, deadOn:-73.8, boulder:[-259.05, 2776.92, 3.1, 2.5, 2.35, 1.385, 146.4], stones:[[-257.92, 2778.39, 1.45, 1.2, 1.15, .52, 71.9], [-259.66, 2778.74, 1, .8, .8, .3, 328.8]],
  shelter:{a:[-323.11, 2777.87], b:[-321.52, 2771.26], weather:256.5},      // a: the fallen spruce's root end, low; b: its top end, higher
  tracks:[[[-251, 2783.7], [-252.2, 2782.8], [-253.4, 2781.7], [-254.6, 2780.6], [-256, 2779.6], [-257.3, 2778.8]], [[-313.9, 2738.7], [-313.9, 2742], [-312.9, 2745.8], [-312.9, 2750.6], [-313.3, 2755.4], [-313.9, 2759.6], [-314.3, 2763.7], [-315.3, 2767.4], [-315.8, 2769.1]]],
  walk:[-352.02, 2830.22], wayin:[[-350.3, 2692.3], [-440, 2765], [-401.6, 2838.5]], A:null, said:{}};      // walk: where the HD walk starts, 50 m in from the trail's way-in end (a future link into the hybrid scene)
const inPoly = (o, x, y) => { let c = false; for(let i = 0, j = o.length - 1; i < o.length; j = i++) if((o[i][1] > y) !== (o[j][1] > y) && x < (o[j][0] - o[i][0]) * (y - o[i][1]) / (o[j][1] - o[i][1]) + o[i][0]) c = !c; return c; };
const lineD = (P, x, y) => { let b = 1e9; for(let i = 0; i + 1 < P.length; i++) b = Math.min(b, segD(x, y, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1])[0]); return b; };
function poplarPatchD(x, y){      // how far a point is outside the nearest patch (0 inside)
  let b = 1e9; for(const p of POPLAR.poly){ if(x < p.bb[0] - b || x > p.bb[2] + b || y < p.bb[1] - b || y > p.bb[3] + b) continue; if(inPoly(p.o, x, y)) return 0; b = Math.min(b, lineD([...p.o, p.o[0]], x, y)); }
  return b;
}
function poplarLoad(){      // before the ground and the trees are made: the trail's clearing, the forest round it, the patches open under the poplars
  const P = POPLAR, c = VJ.clearings ||= {}; (c.oldtrails ||= []).push({name:P.name, kind:'old trail', points:P.trail, width:3.5}); if(POPLAR_WAYIN) c.oldtrails.push({name:P.name + ', the way in', kind:'old trail', points:P.wayin, width:3.5});
  P.poly = P.patches.map(o => ({o, bb:[Math.min(...o.map(q => q[0])), Math.min(...o.map(q => q[1])), Math.max(...o.map(q => q[0])), Math.max(...o.map(q => q[1]))]}));
  const m = Math.max(P.ghost, P.wood[1]), xs = P.trail.map(q => q[0]), ys = P.trail.map(q => q[1]); P.bb = [Math.min(...xs) - m, Math.min(...ys) - m, Math.max(...xs) + m, Math.max(...ys) + m];
  const R = []; for(const r of Object.values(VJ.routes)) for(let i = 0; i + 1 < r.points.length; i++){ const a = r.points[i], b = r.points[i + 1]; if(Math.max(a[0], b[0]) > P.bb[0] - 30 && Math.min(a[0], b[0]) < P.bb[2] + 30 && Math.max(a[1], b[1]) > P.bb[1] - 30 && Math.min(a[1], b[1]) < P.bb[3] + 30) R.push(a, b, null); }
  const routeD = (x, y) => { let b = 1e9; for(let i = 0; i < R.length; i += 3) b = Math.min(b, segD(x, y, R[i][0], R[i][1], R[i + 1][0], R[i + 1][1])[0]); return b; };
  for(let j = Math.floor((-P.bb[3] - Z0) / CELL); j <= Math.ceil((-P.bb[1] - Z0) / CELL); j++) for(let i = Math.floor((P.bb[0] - X0) / CELL); i <= Math.ceil((P.bb[2] - X0) / CELL); i++){
    const x = X0 + i * CELL, y = -(Z0 + j * CELL), k = j * NC + i, pd = poplarPatchD(x, y), d = Math.min(pd, lineD(P.trail, x, y));
    if(SURF[k] === TRAIL && d < P.ghost && routeD(x, y) > 12) SURF[k] = POWDER;
    FOREST[k] = pd < 1.5 ? Math.min(FOREST[k], 25) : Math.max(FOREST[k], Math.round(255 * smooth(P.wood[1], P.wood[0], d) * (.8 + .2 * hash(i * .71, j * 1.37)))); }      // open under the poplars (so in summer it's grass)
}
function poplarClear(x, z){      // no forest tree in a patch, or on the boulder, the heap or the deadfall
  const P = POPLAR, y = -z; if(!P.A || x < P.bb[0] || x > P.bb[2] || y < P.bb[1] || y > P.bb[3]) return false;
  return poplarPatchD(x, y) < .8 || P.A.solid.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 2.5) || P.A.logs.some(o => segD(x, z, o.ax, o.az, o.bx, o.bz)[0] < o.r + 2);
}
function poplarArea(){      // after the chunks: the stems as trees you can hit, the aspens as tree cards, and the meshes
  const P = POPLAR, A = P.A = {solid:[], logs:[], meshes:[]}, G = (x, y) => heightAt(x, -y), deg = b => [Math.sin(b * Math.PI / 180), Math.cos(b * Math.PI / 180)];
  const BARKW = [[.76, .75, .71], [.68, .68, .65], [.82, .81, .77]], BASE = [.4, .39, .37], WOODB = [.86, .8, .66], SN = SUMMER ? null : [.93, .95, .99], EARTH = [.36, .29, .22], LOGG = [.55, .53, .5];
  const stick = (m, a, b, r0, r1, n, col, off = 0) => {      // a plain n-sided pole from a to b, no ends
    const ax = norm(sub(b, a)), s1 = norm(cross(Math.abs(ax[1]) > .95 ? [1, 0, 0] : [0, 1, 0], ax)), s2 = cross(ax, s1), ring = (p, r) => [...Array(n)].map((_, q) => { const t = 2 * Math.PI * q / n + off; return add(p, add(mul(s1, Math.cos(t) * r), mul(s2, Math.sin(t) * r))); });
    const A0 = ring(a, r0), B0 = ring(b, r1), mid = mul(add(a, b), .5); for(let q = 0; q < n; q++) m.quad(A0[q], A0[(q + 1) % n], B0[(q + 1) % n], B0[q], typeof col === 'function' ? col : col.map(c => c * (.85 + .25 * hash(q, a[0] + a[2]))), mid); };
  const finish = (m, near, tex = 0) => { const M = m.upload(); M.tex = tex; let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for(let i = 0; i < m.d.length; i += 9) for(let k = 0; k < 3; k++){ lo[k] = Math.min(lo[k], m.d[i + k]); hi[k] = Math.max(hi[k], m.d[i + k]); }
    M.c = mul(add(lo, hi), .5); M.r = len(sub(hi, lo)) / 2 + 4; M.near = near; M.tris = m.d.length / 27; A.meshes.push(M); };
  // the snapped stems, a patch to a mesh: grey-white, dark at the foot, the break jagged and pale; most (eight in ten) with the top still hanging from
  // it down to the snow, one in ten with it lying broken off beside; as thin as the HD ones (S/poplar: about 5 cm across at the break, 7 at the foot); in summer brush under them
  const sh = P.shelter, keepOff = (x, y, e) => Math.hypot(x - P.boulder[0], y - P.boulder[1]) < 2.6 + e || P.stones.some(q => Math.hypot(x - q[0], y - q[1]) < 1.3 + e) || P.tracks.some(T => lineD(T, x, y) < .9 + e) || lineD([sh.a, sh.b], x, y) < 4 + e;      // room round the boulder, the stones, the footpaths and the heap
  let stems = 0; P.poly.forEach((pp, pi) => { const m = new Mesh(), [x0, y0, x1, y1] = pp.bb, a = P.a;
    for(let row = 0, y = y0; y <= y1; row++, y += a * .866) for(let x = x0 + (row % 2) * a / 2; x <= x1; x += a){
      const px = x + (hash(x * 1.3, y * .7) - .5) * a * .8, py = y + (hash(y * 1.1, x * .9) - .5) * a * .8; if(!inPoly(pp.o, px, py) || lineD(P.trail, px, py) < P.keep || keepOff(px, py, 0)) continue;
      const h = hash(px * .37, py * .53), g = G(px, py), r = .024 + .02 * h, lx = (hash(px, 3.3) - .5) * .26, ly = (hash(py, 4.4) - .5) * .26, top = g + P.BREAK + .3 * (hash(h, 5.5) - .5), col = BARKW[Math.floor(hash(h, 6.6) * 3)];
      const base = [px, g - .15, -py], B = [px + lx, top, -(py + ly)], ring = (p, rr, o, up = 0) => [0, 1, 2, 3, 4].map(q => add(p, [Math.cos(q * 1.2566 + o) * rr, up * (hash(q, h * 7) - .62) * .2, Math.sin(q * 1.2566 + o) * rr])), o = h * 6.3;
      const R0 = ring(base, r * 1.45, o), R1 = ring(B, r, o, 1), bark = p => p[1] < g + .45 ? BASE : col; for(let q = 0; q < 5; q++) m.quad(R0[q], R0[(q + 1) % 5], R1[(q + 1) % 5], R1[q], bark, add(base, [0, (top - g) / 2, 0]));      // the top ring uneven
      { const sp = Math.floor(hash(h, 2.1) * 5), big = Math.floor(hash(h, 3.1) * 6), teeth = []; for(let q = 0; q < 5; q++){ const a = R1[q], b = R1[(q + 1) % 5]; if(q === sp){ const M = mix3(a, b, .35 + .3 * hash(h, 4.1)); teeth.push([a, M], [M, b]); } else teeth.push([a, b]); }      // the break: six splinters round the rim,
        teeth.forEach(([a, b], i) => { const f = hash(i, h * 11), L = i === big ? .3 + .3 * hash(i, h * 5) : f < .55 ? .03 + .08 * hash(i, h * 3) : f < .85 ? .12 + .14 * hash(i, h * 4) : .26 + .22 * hash(i, h * 6), e = mix3(a, b, .3 + .4 * hash(i, h * 2)), tip = add(mix3(e, B, .15 + .4 * hash(i, h * 8)), [(hash(i, h * 9) - .5) * .03, L, (hash(i, h * 10) - .5) * .03]);      // mostly short, some longer, one tall
          m.tri(a, b, tip, L > .2 ? col : WOODB, B); m.tri(b, a, tip, WOODB, add(B, [0, -1, 0])); }); }      // the tall ones with their bark on the outside
      let yaw = 6.283 * hash(h, 7.7), kind = hash(h, 8.8); const reach = kind < .45 ? 5 : kind < .82 ? 2.8 : 7.5, clear = t => [.3, .6, 1].every(f => lineD(P.trail, px + Math.cos(t) * reach * f, py + Math.sin(t) * reach * f) > 1.9);      // no top across the trail
      { const y0 = yaw; for(const t of [Math.PI, Math.PI / 2, -Math.PI / 2]){ if(clear(yaw)) break; yaw = y0 + t; } } if(!clear(yaw)) kind = 1; const [dx, dy] = [Math.cos(yaw), Math.sin(yaw)];
      if(kind < .82){ const D = 1 + 1.6 * hash(h, 9.9), tx = px + lx + dx * D, ty = py + ly + dy * D, T = [tx, G(tx, ty) + .05, -ty]; stick(m, B, T, r * .8, .012, 3, col);      // hung from the break to the snow
        if(kind < .45){ const ex = tx + dx * 2.2, ey = ty + dy * 2.2; stick(m, T, [ex, G(ex, ey) + .03, -ey], .012, .007, 3, col); } }      // and on along it
      else if(kind < .92){ const sx = px + dx * .7, sy = py + dy * .7, L = 4 + 3 * hash(h, 1.2), ex = sx + dx * L, ey = sy + dy * L; stick(m, [sx, G(sx, sy) + r * .5, -sy], [ex, G(ex, ey) + .04, -ey], r * .8, .012, 3, col); }      // broken off, lying beside it
      chunkAt(px, -py).exact.push({x:px, z:-py, r:r * 1.45 + .02, h:P.BREAK, card:4, w:0, tint:1, wall:true, prop:true}); stems++; }
    if(SUMMER) for(let y = y0; y <= y1; y += 2.6) for(let x = x0; x <= x1; x += 2.6){ const px = x + 2 * hash(x, y * 1.7), py = y + 2 * hash(y, x * 1.3), h = hash(px * 2.1, py); if(h > .6 || !inPoly(pp.o, px, py) || lineD(P.trail, px, py) < 2 || keepOff(px, py, .5)) continue;      // brush under the poplars
      const g = G(px, py) - .05, r = .5 + .6 * hash(h, 2), ht = .2 + .4 * hash(h, 3), c = [[.28, .42, .18], [.36, .48, .2], [.42, .46, .22], [.5, .47, .27]][Math.floor(hash(h, 4) * 4)], tp = [px + (hash(h, 5) - .5) * r * .6, g + ht, -py + (hash(h, 6) - .5) * r * .6], rim = q => { const t = q * 1.0472 + h * 6, rr = r * (.75 + .4 * hash(q, h * 3)); return [px + Math.cos(t) * rr, g, -py + Math.sin(t) * rr]; }, mid = q => mix3(mix3(rim(q), rim(q + 1), .5), tp, .45).map((v, i) => i === 1 ? v + ht * .25 : v);      // a low mound of brush
      for(let q = 0; q < 6; q++){ const cc = c.map(v => v * (.82 + .34 * hash(q, h))), o = [px, g - .5, -py]; m.tri(rim(q), rim(q + 1), mid(q), cc, o); m.tri(rim(q + 1), mid(q + 1), mid(q), cc, o); m.tri(mid(q), mid(q + 1), tp, cc.map(v => v * 1.08), o); } }
    finish(m, true); });
  // the living aspens: a thin ragged fringe at some of the edges, tree cards
  for(const pp of P.poly){ const o = pp.o, cx = o.reduce((s, q) => s + q[0], 0) / o.length, cy = o.reduce((s, q) => s + q[1], 0) / o.length;
    for(let i = 0; i < o.length; i++){ const a = o[i], b = o[(i + 1) % o.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for(let t = 0; t < L; t += 2.4){ const h = hash(a[0] + t, a[1] * 1.3); if(h > .42) continue; const x = mix(a[0], b[0], t / L), y = mix(a[1], b[1], t / L), [ux, uy] = norm2([x - cx, y - cy]), e = .6 + 2 * hash(h, 1.9), ax = x + ux * e, ay = y + uy * e;
        if(inPoly(o, ax, ay) || lineD(P.trail, ax, ay) < 2.8) continue; const T = treeFor(ax, -ay, 'birch', 7 + 6 * hash(h, 2.7), hash(h, 3.9)); chunkAt(T.x, T.z).exact.push(T); } } }
  // the props, one mesh: the boulder and its step stones, the heap, the deadfall, the footprints
  const m = new Mesh();
  const rock = (cx, cy, L, W, Ht, top, brg, sd) => {      // a rough lump, its long axis turned to brg, top over the snow at top; snow on whatever faces up
    const g = G(cx, cy), yc = g + top - Ht / 2, [ux, uy] = deg(brg), NA = 10, NL = 6, C = [cx, yc, -cy];
    const V = (i, l) => { if(l === 0 || l === NL) return [cx, yc + (l ? Ht / 2 * .92 : -Ht / 2), -cy]; const t = 2 * Math.PI * (i % NA) / NA, ph = -Math.PI / 2 + Math.PI * l / NL, n = .74 + .4 * hash(i % NA + sd, l + sd * 2), u = Math.cos(ph) * Math.cos(t) * L / 2 * n, w = Math.cos(ph) * Math.sin(t) * W / 2 * n;
      return [cx + ux * u + uy * w, yc + Math.sin(ph) * Ht / 2 * (ph > 0 ? .85 : 1) * n, -(cy + uy * u - ux * w)]; };
    for(let l = 0; l < NL; l++) for(let i = 0; i < NA; i++){ const a = V(i, l), b = V(i + 1, l), c = V(i + 1, l + 1), d = V(i, l + 1), f = hash(i + sd, l * 3.1); let n = norm(cross(sub(l ? b : c, a), sub(l === NL - 1 ? c : d, a))); if(dot(n, sub(a, C)) < 0) n = mul(n, -1);
      const col = SN && n[1] > .5 ? SN : f < .3 ? [.58, .6, .46] : f < .45 ? [.63, .61, .53] : f < .75 ? [.5, .5, .48] : [.41, .41, .4]; if(l === 0) m.tri(a, c, d, col, C); else if(l === NL - 1) m.tri(a, b, c, col, C); else m.quad(a, b, c, d, col, C); } };      // lichen in grey-green and pale patches
  { const [x, y, L, W, Ht, top, brg] = P.boulder, [ux, uy] = deg(brg); rock(x, y, L, W, Ht, top, brg, 3.1); for(const s of [-.55, .55]) A.solid.push({x:x + ux * s, z:-(y + uy * s), r:1.15, what:'boulder'});
    P.stones.forEach(([sx, sy, sL, sW, sH, st, sb], i) => { rock(sx, sy, sL, sW, sH, st, sb, 7.7 + i); A.solid.push({x:sx, z:-sy, r:(sL + sW) / 4, what:'boulder'}); }); }
  { const S = P.shelter, [ax, ay] = S.a, [bx, by] = S.b, Lr = Math.hypot(bx - ax, by - ay), u = [(bx - ax) / Lr, (by - ay) / Lr], wv = deg(S.weather), RZ = s => 1.02 + .105 * s;      // the heap: s along the ridge from its root end, w out toward the weather side, h over the snow
    const Pt = (s, w, h) => { const x = ax + u[0] * s + wv[0] * w, y = ay + u[1] * s + wv[1] * w; return [x, G(x, y) + h, -y]; }, BOUGH = SUMMER ? [.32, .27, .16] : [.15, .23, .15], POLE = [[.45, .42, .38], [.38, .25, .15], [.55, .53, .5]];
    stick(m, Pt(0, 0, RZ(0)), Pt(Lr, 0, RZ(Lr)), .25, .2, 6, [.36, .29, .23]); stick(m, Pt(Lr, 0, RZ(Lr)), Pt(Lr + 4.5, -.3, .3), .2, .07, 5, [.36, .29, .23]);      // the big spruce, and its top on past the end
    { const c = Pt(-.35, 0, 1.05), N = 12, RP = 1.3; for(let q = 0; q < N; q++){ const t0 = 2 * Math.PI * q / N, t1 = t0 + 2 * Math.PI / N, e = (t, r) => add(c, add(mul([wv[0], 0, -wv[1]], Math.cos(t) * r), [0, Math.sin(t) * r * .85, 0]));      // its root plate, up on edge: the wall at that end
      const r0 = RP * (.8 + .4 * hash(q, 1.3)), r1 = RP * (.8 + .4 * hash((q + 1) % N, 1.3)), up = Math.sin(t0) > .45 && SN; m.tri(c, e(t0, r0), e(t1, r1), up ? SN : EARTH, add(c, [u[0], 0, -u[1]])); m.tri(c, e(t1, r1), e(t0, r0), [.29, .24, .19], add(c, [-u[0], 0, u[1]])); } }
    for(let k = 0; k < 11; k++){ const s = .2 + 6.4 * (k + hash(k, 2.2)) / 11, w = 1.9 + .6 * hash(k, 3.3), s2 = s + (hash(k, 4.4) - .5) * 1.2; stick(m, Pt(s, w, -.1), Pt(s2, -.3, RZ(s2) + .2), .06 + .03 * hash(k, 5), .05, 4, POLE[k % 3]); }      // poles on the weather side
    for(let k = 0; k < 5; k++){ const s = .6 + 5.6 * (k + hash(k, 6.6)) / 5, w = -1.5 - .5 * hash(k, 7.7); stick(m, Pt(s, w, -.1), Pt(s + .4, .35, RZ(s) + .15), .06, .05, 4, POLE[(k + 1) % 3]); }      // and a few, steeper, on the open side
    for(let s = 0; s < Lr; s += .85){ const s1 = Math.min(Lr, s + .85), j0 = hash(s, 1), j1 = hash(s1, 1), k0 = .62 + .2 * (hash(s, 2) - .5), k1 = .62 + .2 * (hash(s1, 2) - .5);      // boughs over the weather side; in winter the drift banked over them, ragged along the top
      m.quad(Pt(s, 2.2, .05), Pt(s1, 2.2, .05), Pt(s1, .05, RZ(s1) + .12), Pt(s, .05, RZ(s) + .12), BOUGH, Pt(s + .4, -1, .5));
      if(SN){ const t0 = RZ(s) - .08 - .45 * j0, t1 = RZ(s1) - .08 - .45 * j1, w0 = 2.7 + .5 * hash(s, 3), w1 = 2.7 + .5 * hash(s1, 3); m.quad(Pt(s, w0, -.05), Pt(s1, w1, -.05), Pt(s1, 1.25, t1 * k1), Pt(s, 1.25, t0 * k0), SN, Pt(s + .4, -1, .3)); m.quad(Pt(s, 1.25, t0 * k0), Pt(s1, 1.25, t1 * k1), Pt(s1, .3 + .3 * j1, t1), Pt(s, .3 + .3 * j0, t0), SN, Pt(s + .4, -1, .3)); } }
    for(let s = .2; s < Lr + 1; s += .35 + .4 * hash(s, 9)){ const h = RZ(Math.min(s, Lr)) + .1 * (hash(s, 7) - .5); m.tri(Pt(s - .3, .1, h + .28), Pt(s + .3, .1, h + .26), Pt(s + (hash(s, 2) - .5) * .5, -.75 - .4 * hash(s, 3), h - .35 - .3 * hash(s, 4)), BOUGH, Pt(s, 1, h)); m.tri(Pt(s + .3, .1, h + .26), Pt(s - .3, .1, h + .28), Pt(s + (hash(s, 2) - .5) * .5, -.75 - .4 * hash(s, 3), h - .35 - .3 * hash(s, 4)), BOUGH, Pt(s, 1, h + 3)); }      // and hanging a little way down the open side
    if(SN) stick(m, Pt(0, 0, RZ(0) + .22), Pt(Lr, 0, RZ(Lr) + .2), .14, .12, 4, SN, .785);      // snow along the ridge
    { const hc = SUMMER ? [.27, .22, .15] : [.7, .75, .84], E = q => { const t = q * Math.PI / 6, rr = .85 + .25 * hash(q, 8.1); return Pt(Lr / 2 + Math.cos(t) * (Lr / 2 - .5) * rr, -.7 + Math.sin(t) * .7 * rr, .05); }; for(let q = 0; q < 12; q++) m.tri(Pt(Lr / 2, -.7, .05), E(q), E(q + 1), hc, {dir:[0, 1, 0]}); }      // the hollow under the open side, pressed and in shadow
    const c0 = Pt(-.8, .5, 0), c1 = Pt(Lr + 1, .5, 0); A.logs.push({ax:c0[0], az:c0[2], bx:c1[0], bz:c1[2], r:1.25, rf:.85, what:'heap'}); }
  { const [dx0, dy0] = P.dead, v = deg(P.deadBrg), Lp = (s, h) => { const x = dx0 + v[0] * s, y = dy0 + v[1] * s; return [x, G(x, y) + h, -y]; }, BARKS = [.33, .26, .2];      // the big spruce down across the trail, roots and all
    stick(m, Lp(-6, 1), Lp(0, .55), .32, .28, 6, BARKS); stick(m, Lp(0, .55), Lp(11, .25), .28, .08, 6, BARKS); if(SN){ stick(m, Lp(-5.8, 1.3), Lp(0, .82), .17, .15, 4, SN, .785); stick(m, Lp(0, .82), Lp(9, .38), .15, .05, 4, SN, .785); }      // snow along its top
    { const c = Lp(-6.4, 1.05), N = 12, RP = 1.6, side = [v[1], 0, v[0]]; for(let q = 0; q < N; q++){ const t0 = 2 * Math.PI * q / N, t1 = t0 + 2 * Math.PI / N, e = (t, r) => add(c, add(mul(side, Math.cos(t) * r), [0, Math.sin(t) * r * .85, 0])), r0 = RP * (.8 + .4 * hash(q, 2.3)), r1 = RP * (.8 + .4 * hash((q + 1) % N, 2.3)), up = Math.sin(t0) > .45 && SN;
      m.tri(c, e(t0, r0), e(t1, r1), up ? SN : EARTH, add(c, [v[0], 0, -v[1]])); m.tri(c, e(t1, r1), e(t0, r0), [.29, .24, .19], add(c, [-v[0], 0, v[1]])); } }
    for(let k = 0; k < 14; k++){ const s = -3 + 13 * k / 14, p = Lp(s, s < 0 ? mix(1, .55, (s + 6) / 6) : mix(.55, .25, s / 11)), a = 6.283 * hash(k, 9.1), l = s > 6 ? 1.2 + .8 * hash(k, 1) : .4 + .4 * hash(k, 2); stick(m, p, add(p, [Math.cos(a) * l, .15 + .4 * hash(k, 3), Math.sin(a) * l]), .05, .02, 3, s > 6 ? [.2, .27, .18] : LOGG); }      // stubs, and dead boughs toward its top
    const back = deg(P.deadOn), lg = [[2.5, -3, 6, 40, .3], [3.5, 1, 7, -25, .5], [5, -1.5, 5.5, 70, .2], [2, 4, 5, 10, .7]];      // the tangle behind it, along the trail on the far side
    for(const [f, o, L, an, lift] of lg){ const x = dx0 + back[0] * f + v[0] * o, y = dy0 + back[1] * f + v[1] * o, [ex, ey] = deg(P.deadOn + 90 + an), a = [x - ex * L / 2, G(x - ex * L / 2, y - ey * L / 2) + .2 + lift * .4, -(y - ey * L / 2)], b = [x + ex * L / 2, G(x + ex * L / 2, y + ey * L / 2) + .15 + lift * .6, -(y + ey * L / 2)];
      stick(m, a, b, .2, .1, 5, LOGG); A.logs.push({ax:a[0], az:a[2], bx:b[0], bz:b[2], r:.35, rf:.3, what:'deadfall'}); }
    const a = Lp(-7.5, 0), b = Lp(11, 0); A.logs.push({ax:a[0], az:a[2], bx:b[0], bz:b[2], r:.5, rf:.45, what:'deadfall'}); }
  finish(m, false);
  // the old footprints, long snowed in: soft dimples on the snow's own texture, darker in the middle and gone at the rim, uneven in size,
  // spacing and shape, a few filled in altogether, no left and right
  if(SN){ const dm = new Mesh(), C0 = [.84, .875, .95];
    for(const T of P.tracks) for(let i = 0; i + 1 < T.length; i++){ const [x0, y0] = T[i], [x1, y1] = T[i + 1], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
      for(let t = hash(x0, y0) * .5; t < L; t += .55 + .5 * hash(t, x0 + y1)){ const h = hash(x0 + t * 1.7, y0 - t), w = (hash(h, 1.3) - .5) * .5, cx = x0 + ux * t - uy * w, cy = y0 + uy * t + ux * w; if(h < .22) continue;
        const r = .2 + .16 * hash(h, 2.1), e = 1 + .35 * hash(h, 3.2), a = 6.283 * hash(h, 4.3), ca = Math.cos(a), sa = Math.sin(a), c = [cx, G(cx, cy) + .03, -cy], col = p => p === c ? C0 : SNOWC;
        const rim = q => { const t2 = q * .8976, rr = r * (.8 + .4 * hash(q, h * 5)), lx = Math.cos(t2) * rr * e, ly = Math.sin(t2) * rr, x = cx + lx * ca - ly * sa, y = cy + lx * sa + ly * ca; return [x, G(x, y) + .03, -y]; };
        const R = [0, 1, 2, 3, 4, 5, 6].map(rim); for(let q = 0; q < 7; q++) dm.tri(c, R[q], R[(q + 1) % 7], col, {dir:[0, 1, 0]}); } }
    finish(dm, false, 1); }
  // the turnoff (POPLAR_WAYIN): no sign, no flagging. Two old stumps, cut high the way winter logging leaves them, either side of the gap at the edge of the lookout trail and a third
  // a little way in, and a faint dip in the snow going in, fading out by 34 m. s is metres in along the first leg, w metres to its right
  if(POPLAR_WAYIN){ const W = P.wayin, [jx, jy] = W[0], L0 = Math.hypot(W[1][0] - jx, W[1][1] - jy), u = [(W[1][0] - jx) / L0, (W[1][1] - jy) / L0], v = [u[1], -u[0]], at = (s, w) => [jx + u[0] * s + v[0] * w, jy + u[1] * s + v[1] * w];
    const sm = new Mesh(), BARKC = [.36, .3, .25], CUT = [.55, .5, .42];
    for(const [s, w, ht, r] of [[5.9, 2.3, .85, .27], [5.7, -2.2, .7, .24], [13, -2.4, .45, .21]]){ const [x, y] = at(s, w), g = G(x, y), o = hash(x, y) * 6.3;
      sm.cone(x, g - .2, -y, r * 1.12, r, ht + .2, 7, BARKC, SN || CUT, o); if(SN) sm.cone(x, g + ht, -y, r * 1.08, r * .5, .09, 7, SN, SN, o);
      if(s < 8) A.solid.push({x, z:-y, r:r + .05, what:'stump'}); }
    finish(sm, false);
    if(SN){ const dp = new Mesh(), DC = [.83, .865, .94], HW = 1.4, P0 = (s, w) => { const [x, y] = at(s, w); return [x, G(x, y) + .03, -y]; };
      const col = p => { const x = p[0] - jx, y = -p[2] - jy, s = x * u[0] + y * u[1], w = x * v[0] + y * v[1]; return mix3(SNOWC, DC, Math.max(0, 1 - (w / HW) ** 2) * smooth(4.5, 7, s) * (1 - smooth(20, 34, s))); };
      for(let s = 4.5; s < 34; s += 1.5) for(let k = 0; k < 4; k++){ const w0 = -HW + k * HW / 2; dp.quad(P0(s, w0), P0(s + 1.5, w0), P0(s + 1.5, w0 + HW / 2), P0(s, w0 + HW / 2), col, {dir:[0, 1, 0]}); }
      finish(dp, false, 1); } }
  let xa = 1e9, xb = -1e9, za = 1e9, zb = -1e9; for(const o of A.solid){ xa = Math.min(xa, o.x - o.r); xb = Math.max(xb, o.x + o.r); za = Math.min(za, o.z - o.r); zb = Math.max(zb, o.z + o.r); }
  for(const o of A.logs){ xa = Math.min(xa, o.ax - o.r, o.bx - o.r); xb = Math.max(xb, o.ax + o.r, o.bx + o.r); za = Math.min(za, o.az - o.r, o.bz - o.r); zb = Math.max(zb, o.az + o.r, o.bz + o.r); }
  A.bb = [xa - 3, za - 3, xb + 3, zb + 3]; A.stems = stems; window.__poplar = POPLAR;      // for tests
}
function poplarPush(x, z, r, onFoot = false){      // a circle pushed out of the boulder, the heap or the deadfall: [normal x, normal z, depth, what] or null
  const A = POPLAR.A; if(!A || x < A.bb[0] || x > A.bb[2] || z < A.bb[1] || z > A.bb[3]) return null; let best = null;
  for(const o of A.solid){ const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz), dep = o.r + r - d; if(dep > 0 && d > 1e-4 && (!best || dep > best[2])) best = [dx / d, dz / d, dep, o.what]; }
  for(const o of A.logs){ const [d, t] = segD(x, z, o.ax, o.az, o.bx, o.bz), dep = (onFoot ? o.rf : o.r) + r - d; if(dep <= 0 || d < 1e-4) continue; if(!best || dep > best[2]) best = [(x - mix(o.ax, o.bx, t)) / d, (z - mix(o.az, o.bz, t)) / d, dep, o.what]; }
  return best;
}
function poplarKeepOut(p, v, r, bounce = 1, onFoot = false){
  let hit = null;
  for(let it = 0; it < 3; it++){ const h = poplarPush(p[0], p[2], r, onFoot); if(!h) break; p[0] += h[0] * h[2]; p[2] += h[1] * h[2]; const vn = v[0] * h[0] + v[2] * h[1];
    if(vn < 0){ v[0] -= h[0] * vn * bounce; v[2] -= h[1] * vn * bounce; } if(!hit || vn < hit.vn) hit = {vn, what:h[3]}; }
  if(hit?.what === 'deadfall' && !POPLAR.said.dead){ POPLAR.said.dead = true; toast = {text:onFoot ? "A big spruce down right across the trail, roots and all. That's as far as I go." : "A big spruce down right across the trail, roots and all. Not getting past that.", until:clock + 3.5}; }
  return hit;
}
function poplarSled(s){      // the sled or the quad: three circles down its length, as at the pond
  if(!POPLAR.A || fall) return; const F = qrot(s.q, [0, 0, 1]), f = norm2([F[0], F[2]]);
  for(const o of [1.05, .1, -.85]){ const c = [s.p[0] + f[0] * o, 0, s.p[2] + f[1] * o], c0 = c.slice(), h = poplarKeepOut(c, s.v, .6, 1.3); if(!h) continue;
    s.p[0] += c[0] - c0[0]; s.p[2] += c[2] - c0[2]; s.w = mul(s.w, .7); if(h.vn < -3) landed = Math.max(landed, -h.vn * .8); }
}
function loadClearings(){
  widenSmallTrails(); benchNorthRidge(); poplarLoad(); const c = VJ.clearings; if(!c) return; CLEARSEG = new Map();
  for(const l of [...(c.survey || []), ...(c.oldtrails || [])]){ const p = l.points, hw = l.width / 2 + .9;
    for(let i = 0; i + 1 < p.length; i++){ const sg = [p[i][0], -p[i][1], p[i + 1][0], -p[i + 1][1], hw], L = Math.hypot(sg[2] - sg[0], sg[3] - sg[1]);
      for(let t = 0; t <= L + CELL; t += CELL / 2){ const u = Math.min(t, L) / (L || 1), x = mix(sg[0], sg[2], u), z = mix(sg[1], sg[3], u), i0 = Math.floor((x - X0) / CELL), j0 = Math.floor((z - Z0) / CELL);
        for(let dj = -1; dj <= 1; dj++) for(let di = -1; di <= 1; di++){ const k = (j0 + dj) * NC + i0 + di; if(!CLEARSEG.has(k)) CLEARSEG.set(k, new Set()); CLEARSEG.get(k).add(sg); } } } }
}
function onClearing(x, z){
  const set = CLEARSEG?.get(Math.floor((z - Z0) / CELL) * NC + Math.floor((x - X0) / CELL)); if(!set) return false;
  for(const [ax, az, bx, bz, hw] of set){ const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1, t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1); if(Math.hypot(ax + dx * t - x, az + dz * t - z) < hw) return true; }
  return false;
}
function chunkTrees(ch){
  if(ch.trees) return ch.trees; const list = ch.exact.slice(), near = [];
  for(const t of ch.exact) if(!t.pond && !t.prop) near.push(t);      // the pond's rings are kept clear of the others whole (pondClear)
  for(let j = ch.j0; j < Math.min(ch.j0 + CH, NR - 1); j++) for(let i = ch.i0; i < Math.min(ch.i0 + CH, NC - 1); i++){
    const f = valleyForest(X0 + i * CELL, Z0 + j * CELL, (HILL ? hillForest(i, j) : FOREST[j * NC + i]) / 255); if(f <= 0) continue;
    for(let t = 0; t < 2; t++){
      if(hash(i * 2 + t + .5, j + .25) >= f * (t ? .45 : .95)) continue;
      const x = X0 + (i + hash(i + 3.1, j * 7 + t)) * CELL, z = Z0 + (j + hash(j + 1.7, i * 5 + t + 11)) * CELL;
      const ny = normalAt(x, z)[1], vt = valleyAt(x, z) > .3 && valleyRockAt(x, z, ny, heightAt(x, z)) < .35 && !creekRim(x, z);      // the canyon's sides take trees steeper than anywhere else, not on its rock
      if(x * x + z * z < 55 * 55 || surfaceAt(x, z) !== POWDER || HILL && hillClear(x, z) || FZC && FZC[clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1)] || FZ && nearIce(x, z, 1.4) || ny < (vt ? .42 : .6) || (STUNT && inStunt(x, z) && STUNT.clear[stuntCell(x, z)]) || shackClear(x, -z) || onClearing(x, z) || daleClear(x, z) || creekClear(x, z) || pondClear(x, z) || poplarClear(x, z)) continue;
      if(near.some(e => Math.abs(e.x - x) < 4 && Math.abs(e.z - z) < 4)) continue;
      const h = hash(x * .13, z * .29), birch = hash(z * .7, x * .3) < (SUMMER ? .3 : .07) && HT[j * NC + i] < 200;
      list.push(treeFor(x, z, birch ? 'birch' : 'spruce', birch ? 6 + 4 * h : 5 + 11 * h ** .8, h));
    }
    if(SUMMER) summerFlowers(list, i, j);
  }
  ch.obst = new Map(); for(const t of list){ if(t.soft) continue; const k = Math.floor((t.z - Z0) / CELL) * NC + Math.floor((t.x - X0) / CELL); if(!ch.obst.has(k)) ch.obst.set(k, []); ch.obst.get(k).push(t); }
  return ch.trees = list;
}
function summerFlowers(list, i, j){      // now and then a clump of fireweed or yellow arnica in the open, never on a trail, a bank or a steep face
  const f = FOREST[j * NC + i] / 255, r = hash(i * 1.31 + .2, j * .77 + 5.1); if(f > .45 || r > .05 * (1 - f * 2)) return;
  const x = X0 + (i + hash(i + 8.3, j)) * CELL, z = Z0 + (j + hash(j + 2.9, i)) * CELL;
  if(x * x + z * z < 14 * 14 || surfaceAt(x, z) !== POWDER || HILL && hillIn(x, z) && hillTowAt(x, z) || normalAt(x, z)[1] < .8 || (STUNT && inStunt(x, z) && STUNT.clear[stuntCell(x, z)]) || shackClear(x, -z)) return;
  const card = r < .022 ? 7 : 6, c = CARDS[card], s = .75 + .5 * hash(x, z);
  list.push({x, z, card, w:c[3] * s, h:c[4] * s, tint:.9 + .2 * hash(z, x), r:0, soft:true});
}
function buildCards(ch){
  const list = chunkTrees(ch).filter(t => !t.wall), d = new Float32Array(list.length * 48); let o = 0;
  for(const t of list){ const [, u0, u1] = CARDS[t.card], y = heightAt(t.x, t.z) - (t.soft ? .04 : .3), W = t.w;
    for(const [cx, cy, u, v] of [[-W / 2, 0, u0, 1], [W / 2, 0, u1, 1], [W / 2, t.h, u1, 0], [-W / 2, 0, u0, 1], [W / 2, t.h, u1, 0], [-W / 2, t.h, u0, 0]]){ d.set([t.x, y, t.z, cx, cy, u, v, t.tint], o); o += 8; } }
  const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
  gl.bindVertexArray(null); ch.shade = TOD.treeShade(list); return ch.cards = {vao, b, n:list.length * 6};      // TOD: their long shadows, at sunrise and sunset
}
function dropCards(ch){ TOD.dropShade(ch); if(!ch.cards) return; gl.deleteVertexArray(ch.cards.vao); gl.deleteBuffer(ch.cards.b); ch.cards = null; }
function routeGap(x, z){      // how far a point is from the edge of the nearest packed trail (negative: on it)
  let best = 1e9;
  for(const r of Object.values(VJ.routes)){ const p = r.points;
    for(let i = 0; i + 1 < p.length; i++){ const ax = p[i][0], az = -p[i][1], dx = p[i + 1][0] - ax, dz = -p[i + 1][1] - az, l2 = dx * dx + dz * dz || 1, t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
      best = Math.min(best, Math.hypot(ax + dx * t - x, az + dz * t - z) - r.width / 2); } }
  return best;
}
let droppedTrees = 0;
function placeExactTrees(){ truckTrees();      // the cabin's own trees, all but the few standing on a trail's line, which would block it
  for(const [kind, x, y, z, height] of WJ.trees){ const [gx, , gz] = M2G(x, y); if(Math.hypot(gx, gz) > 6 && routeGap(gx, gz) < 1){ droppedTrees++; continue; } chunkAt(gx, gz).exact.push(treeFor(gx, gz, kind, height, hash(x, y))); }
  poplarArea();      // the snapped poplars: their stems go in as exact trees too
}
// what you can hit: trees (by cell, around you), and the yard's buildings and props (boxes on the ground, in game X/Z)
const BOXES = [];
function hitList(x, z){
  const out = [], i0 = Math.floor((x - X0) / CELL), j0 = Math.floor((z - Z0) / CELL);
  for(let j = j0 - 1; j <= j0 + 1; j++) for(let i = i0 - 1; i <= i0 + 1; i++){ const ch = chunkAt(X0 + (i + .5) * CELL, Z0 + (j + .5) * CELL); chunkTrees(ch); const a = ch.obst.get(j * NC + i); if(a) out.push(...a); }
  return out;
}

// ---- Packed trails drawn on the snow: the road, the spur to the cabin and the trail up to the lookout, a ribbon per chunk
function buildRibbons(){
  const per = new Map();
  for(const r of Object.values(VJ.routes)){
    const p = r.points.map(q => [q[0], -q[1]]), pts = [];
    for(let i = 0; i + 1 < p.length; i++){ const a = p[i], b = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); for(let k = 0; k < n; k++) pts.push([mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)]); }
    pts.push(p[p.length - 1]); const hw = r.width / 2;
    for(let i = 0; i + 1 < pts.length; i++){
      const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, sx = -dz / l * hw, sz = dx / l * hw;
      if(BRCELL && (bridgeAt(a[0], a[1]) || bridgeAt(b[0], b[1]))) continue;      // the deck shows its planks
      const ch = chunkAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if(!per.has(ch)) per.set(ch, []); const d = per.get(ch);
      const V = (x, z) => { const n = normalAt(x, z), v = vnoise(x / 3, z / 3) * .04; d.push(x, heightAt(x, z) + .07, z, ...n, PACKEDC[0] - v, PACKEDC[1] - v, PACKEDC[2] - v * .5, 0); };
      V(a[0] - sx, a[1] - sz); V(b[0] + sx, b[1] + sz); V(b[0] - sx, b[1] - sz); V(a[0] - sx, a[1] - sz); V(a[0] + sx, a[1] + sz); V(b[0] + sx, b[1] + sz);
    }
  }
  for(const [ch, d] of per){ const a = new Float32Array(d), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
    gl.bindVertexArray(null); ch.ribbon = {vao, n:a.length / 10}; }
}

// ---- The ski hill: eleven runs cut by hand down the hill behind the old bus, all of them ending at its door (world/skihill.png and
// skihill.json, made by skihill_world.py; laid out by hill_build.py). The valley's 7.5 m corners under the hill are moved to its broad shape,
// and along the runs, the tow lane, the summit and the clearing lies its own ground, a point every 1.25 m: what's drawn near you is what's
// ridden. At the edge of the fine ground its points lie exactly on the valley's triangles, so there's no seam. The creek and its ice, and
// everything outside the hill's box, are as they were. Map metres: x east, y north (game z = -y)
const SKIHILL = {on:SKIHILL_ON, ready:false, top:[-2783.7, -512.7], bus:{at:[-2030, -614], bearing:94}, tow:{a:[-2052, -612], b:[-2790.9, -543.8]}, base:1.2, runs:[], rails:[], keep:[[-2106, -620.5, 8], [-2094, -624, 3.5], [-2086, -627, 3], [-2105.4, -612.3, 2.5]], half:null,
  truck:{at:[-2106, -620.5], bearing:93, line:{a:[-2110, -620.3], b:[-2318, -611]}},      // top: where the rope's end turns him to look; half: the shelf halfway up; rails: [{name, run, kind, pts:[[x, y, height of its top]...], w}]; truck: the dead lift's
 
  inHill:(x, z) => !!HILL && hillIn(x, z), runAt:(x, z) => hillRun(x, z)};
const HILL_DROP = 6, HILL_NEAR = [70, 140, 300], HILL_FAR = 850, HILL_T = 8;      // the coarse ground under the fine is let down this much; full detail nearer than, every 2nd point nearer than, every 3rd nearer than (else every 6th); nearer than HILL_FAR the fine ground is what's drawn; a tile's cells
let HILLD = null, HILL = null;
async function hillLoad(){
  if(!SKIHILL_ON) return;
  try { const [j, d] = await Promise.all([fetch('world/skihill.json?v=04933ec3').then(r => { if(!r.ok) throw Error(r.status); return r.json(); }), pixels('world/skihill.png?v=04933ec3')]); HILLD = {j, d}; } catch(e){ console.warn('the ski hill did not load', e); }
}
function hillRoutes(){      // the lane in for the sled, off the forest road over the creek, as the other routes and bridges have it
  if(!HILLD) return; const J = HILLD.j; VJ.routes.ski_lane = {width:J.lane.width, points:J.lane.points}; VJ.routes.ski_lane_fork = {width:J.fork.width, points:J.fork.points}; (VJ.bridges ||= []).push(...J.bridges);
}
function hillGround(){      // after the ice is laid: the corners moved, then the fine ground
  if(!HILLD) return; const {j:J, d} = HILLD, {n, m, k:K, i0, j0} = J, w = n * K + 1, h = m * K + 1, un = v => v & 1 ? -(v + 1) / 2 : v / 2, F = CELL / K;
  const dens = new Uint8Array((n + 1) * (m + 1)), flag = new Uint8Array(w * h), cov = new Uint8Array(n * m), D = new Int32Array(w * h);
  for(let j = 0; j <= m; j++) for(let i = 0; i <= n; i++){ const p = ((h + j) * w + i) * 4, q = (j0 + j) * NC + i0 + i, dz = un(d[p] * 256 + d[p + 1]) / 100; HT[q] += dz; if(HT0) HT0[q] += dz; dens[j * (n + 1) + i] = d[p + 2]; }
  for(let j = 0, q = 0; j < h; j++) for(let i = 0; i < w; i++, q++){ const p = q * 4; D[q] = un(d[p] * 256 + d[p + 1]) + (j ? D[q - w] : 0) + (i ? D[q - 1] : 0) - (i && j ? D[q - w - 1] : 0); flag[q] = d[p + 2]; }
  for(let j = 0; j < m; j++) for(let i = 0; i < n; i++) cov[j * n + i] = flag[(j * K + (K >> 1)) * w + i * K + (K >> 1)] >> 2 & 1;
  const H = new Float32Array(w * h), X = X0 + i0 * CELL, Z = Z0 + j0 * CELL; for(let j = 0, q = 0; j < h; j++) for(let i = 0; i < w; i++, q++) H[q] = D[q] / 100 + baseHeight(X + i * F, Z + j * F);
  const hide = new Uint8Array((n + 1) * (m + 1)); for(let j = 1; j < m; j++) for(let i = 1; i < n; i++) hide[j * (n + 1) + i] = cov[j * n + i] & cov[j * n + i - 1] & cov[(j - 1) * n + i] & cov[(j - 1) * n + i - 1];
  const thick = new Float32Array((n + 1) * (m + 1)); for(let j = 0; j <= m; j++) for(let i = 0; i <= n; i++){ const q = (j0 + j) * NC + i0 + i, c = j * (n + 1) + i; thick[c] = Math.max(FOREST[q], dens[c]) / 255; const fl = flag[j * K * w + i * K]; FOREST[q] = fl & 2 && (hide[c] || !(fl & 4)) ? 0 : Math.max(FOREST[q], dens[c]); }
  const lanes = [J.lane, J.fork].flatMap(l => l.points.slice(1).map((p, i) => [...l.points[i].slice(0, 2), ...p.slice(0, 2), l.width / 2]));      // the lane in: packed, and no trees on it
  if(J.apron) lanes.push(...J.apron);      // the broad packed mouth where it leaves the road
  const lanePaint = new Set(), inn = Math.ceil(HILL_FADE / CELL); for(let j = 1; j < m; j++) for(let i = 1; i < n; i++){ const q = (j0 + j) * NC + i0 + i; if(SURF[q] === POWDER && !hide[j * (n + 1) + i] && lanes.some(l => segD(X + i * CELL, -(Z + j * CELL), l[0], l[1], l[2], l[3])[0] < l[4] + 1.6)){ SURF[q] = TRAIL; if(i > inn && j > inn && i < n - inn && j < m - inn) lanePaint.add(q); } }
  HILL = {lanes, lanePaint, mask:hillMask(J, thick, flag, lanes, n, m, K, w, h, X, Z), fence:J.fence || [], J, n, m, K, i0, j0, w, h, F, X, Z, X1:X + n * CELL, Z1:Z + m * CELL, H, flag, cov, dens, hide, tiles:0};
  Object.assign(SKIHILL, {ready:true, top:J.top, bus:J.bus, tow:J.tow, base:J.base, runs:J.runs, rails:J.rails, half:J.half, truck:J.truck}); HILLD.d = null;
}
const HILL_FADE = 22;
// The hill as it's seen from afar: one picture of it, 1.25 m a dot. Red: how thick the forest is (none on the runs, the tow lane, the clearing and
// the lane in); green: packed snow; blue: 0 at the box's edge, 255 from HILL_FADE m in; alpha: a run or the tow's lane. The ground's shader reads it at every distance, so
// the runs keep their shape however coarse the ground under them is drawn, and nothing changes as finer ground comes in
function hillMask(J, thick, flag, lanes, n, m, K, w, h, X, Z){
  const F = CELL / K, d = new Uint8Array(w * h * 4);
  for(let j = 0, q = 0; j < h; j++) for(let i = 0; i < w; i++, q++){ const a = Math.min(n - 1, Math.floor(i / K)), c = Math.min(m - 1, Math.floor(j / K)), u = i / K - a, v = j / K - c, o = c * (n + 1) + a, t = mix(mix(thick[o], thick[o + 1], u), mix(thick[o + n + 1], thick[o + n + 2], u), v), f = flag[q];
    d[q * 4] = f & 2 ? 0 : 255 * t; d[q * 4 + 1] = f & 1 && !SUMMER ? 255 : 0; d[q * 4 + 2] = 255 * smooth(0, HILL_FADE, Math.min(i, j, w - 1 - i, h - 1 - j) * F); d[q * 4 + 3] = f & 1 ? 255 : 0; }
  for(const r of J.runs) for(const p of r.pts){ const R = r.hw ?? r.width / 2, a = (p[0] - X) / F, c = (-p[1] - Z) / F, e = R / F + 1; for(let y = Math.max(0, Math.ceil(c - e)); y <= Math.min(h - 1, c + e); y++) for(let x = Math.max(0, Math.ceil(a - e)); x <= Math.min(w - 1, a + e); x++){ const q = (y * w + x) * 4 + 3, v = 255 * clamp(e - Math.hypot(x - a, y - c), 0, 1); if(v > d[q]) d[q] = v; } }
  for(const l of lanes){ const R = l[4] + 2.6, x0 = Math.min(l[0], l[2]) - R, x1 = Math.max(l[0], l[2]) + R, y0 = Math.min(l[1], l[3]) - R, y1 = Math.max(l[1], l[3]) + R;
    for(let j = Math.max(0, Math.floor((-y1 - Z) / F)); j <= Math.min(h - 1, (-y0 - Z) / F); j++) for(let i = Math.max(0, Math.floor((x0 - X) / F)); i <= Math.min(w - 1, (x1 - X) / F); i++){ const e = segD(X + i * F, -(Z + j * F), l[0], l[1], l[2], l[3])[0] - l[4], q = (j * w + i) * 4; d[q] *= smooth(1.2, 2.5, e); if(!SUMMER) d[q + 1] = Math.max(d[q + 1], 255 * (1 - smooth(-.6, .9, e))); } }
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D);
  for(const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const an = gl.getExtension('EXT_texture_filter_anisotropic'); if(an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));      // seen from the road it's nearly edge on: without this the runs smear into the forest
  return t;
}
function hillMaskOn(u){ if(!HILL){ gl.uniform4f(u.uHillW, 0, 0, 0, 0); return; } const A = HILL, e = A.F / 2; gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, A.mask); gl.uniform1i(u.uHill, 6); gl.uniform4f(u.uHillW, A.X - e, A.Z - e, 1 / (A.w * A.F), 1 / (A.h * A.F)); gl.uniform3f(u.uHillC, PACKEDC[0] / SNOWC[0], PACKEDC[1] / SNOWC[1], PACKEDC[2] / SNOWC[2]); }
function hillIn(x, z){ if(x <= HILL.X || z <= HILL.Z || x >= HILL.X1 || z >= HILL.Z1) return false; return HILL.cov[Math.floor((z - HILL.Z) / CELL) * HILL.n + Math.floor((x - HILL.X) / CELL)] === 1; }
function hillHeight(x, z){ const A = HILL, gx = (x - A.X) / A.F, gz = (z - A.Z) / A.F, i = Math.min(A.w - 2, Math.floor(gx)), j = Math.min(A.h - 2, Math.floor(gz)), fx = gx - i, fz = gz - j, k = j * A.w + i, H = A.H, a = H[k], d = H[k + A.w + 1]; if(fx > fz){ const b = H[k + 1]; return a + (b - a) * fx + (d - b) * fz; } const c = H[k + A.w]; return a + (d - c) * fx + (c - a) * fz; }
const hillAny = (x, z) => hillIn(x, z) ? hillHeight(x, z) : baseHeight(x, z);
function hillNormal(x, z){ const e = .55; return norm([hillAny(x - e, z) - hillAny(x + e, z), 2 * e, hillAny(x, z - e) - hillAny(x, z + e)]); }
const hillFlag = (x, z) => HILL.flag[Math.round((z - HILL.Z) / HILL.F) * HILL.w + Math.round((x - HILL.X) / HILL.F)];
const hillSurf = (x, z) => hillFlag(x, z) & 1 && (!SUMMER || hillTowAt(x, z)) ? TRAIL : POWDER;      // summer: the runs are grass, only the clearing is worn bare
function hillTowAt(x, z){ const p = HILL.J.pad; return Math.hypot(x - p[0], -z - p[1]) < p[2]; }
const hillHidden = (i, j) => { const a = i - HILL.i0, c = j - HILL.j0; return a > 0 && c > 0 && a < HILL.n && c < HILL.m && HILL.hide[c * (HILL.n + 1) + a]; };
function hillForest(i, j){ const a = i - HILL.i0, c = j - HILL.j0, f = FOREST[j * NC + i]; return a < 0 || c < 0 || a > HILL.n || c > HILL.m ? f : Math.max(f, HILL.dens[c * (HILL.n + 1) + a]); }      // grown thick along the runs, so they're cuts through a forest
function hillClear(x, z){
  const y = -z; if(HILL.lanes.some(l => segD(x, y, l[0], l[1], l[2], l[3])[0] < l[4] + 1.6)) return true; if(x <= HILL.X || z <= HILL.Z || x >= HILL.X1 || z >= HILL.Z1) return false;
  if(hillFlag(x, z) & 2) return true; for(const [a, c, r] of SKIHILL.keep) if(Math.hypot(x - a, y - c) < r) return true; if(hillFence(x, y) < 1.5) return true; const O = SKIHILL.truck.line; if(segD(x, y, ...O.a, ...O.b)[0] < 4.5) return true;
  return HILL.J.signs.some(s => { const dx = x - s[0], dy = y - s[1]; if(Math.hypot(dx, dy) < 5) return true; const a = s[2] * Math.PI / 180, t = dx * Math.sin(a) + dy * Math.cos(a); return t > 0 && t < 52 && Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < 5; });      // nor in front of a sign
}
function hillFence(x, y){ const P = HILL.fence; let d = 99; for(let i = 0; i + 1 < P.length; i++) if(Math.abs(P[i][0] - x) < 9 && Math.abs(P[i][1] - y) < 9) d = Math.min(d, segD(x, y, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1])[0]); return d; }
function hillRun(x, z){
  if(!HILL || !hillIn(x, z)) return null; let best = null, bd = 1e9; const y = -z;
  for(const r of SKIHILL.runs) for(let i = 0; i + 1 < r.pts.length; i++){ const a = r.pts[i]; if(Math.abs(a[0] - x) > r.hw + 6 || Math.abs(a[1] - y) > r.hw + 6) continue; const [d] = segD(x, y, a[0], a[1], r.pts[i + 1][0], r.pts[i + 1][1]); if(d < bd && d < r.hw){ bd = d; best = r; } }
  return best;
}
// What's drawn: the fine ground in tiles of 8 x 8 cells, made as you come near, each at four levels of detail with skirts at its sides. A
// chunk of the valley lets its own ground down under them only once all its tiles are in
function hillTiles(){
  for(const ch of CHUNKS){ const list = []; for(let tj = 0; tj < CH; tj += HILL_T) for(let ti = 0; ti < CH; ti += HILL_T){ const a = ch.i0 + ti - HILL.i0, c = ch.j0 + tj - HILL.j0; let any = false;
      for(let j = 0; j < HILL_T; j++) for(let i = 0; i < HILL_T; i++){ const p = a + i, q = c + j; if(p >= 0 && q >= 0 && p < HILL.n && q < HILL.m && HILL.cov[q * HILL.n + p]) any = true; }
      if(any) list.push({a, c, v:null}); } if(list.length) ch.hill = list; }
}
function hillColour(i, j, ny, x, z){
  const A = HILL, q = j * A.w + i, w = A.w, F = A.flag, v = vnoise(x / 11, z / 11) - .5, v2 = vnoise(x / 2.3, z / 2.3) - .5; let on = 0; for(const o of [0, 1, -1, w, -w]) on += F[q + o] & 1; on /= 5;
  const H = A.H, up = clamp((H[q] - (H[q + 2] + H[q - 2] + H[q + 2 * w] + H[q - 2 * w]) / 4) * .55, -.16, .1);      // crests a little brighter, hollows a little darker and bluer, so jumps and bumps can be read
  if(SUMMER){ const k = clamp(Math.round((z - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((x - X0) / CELL), 0, NC - 1), g = summerGround(k, ny, x, z), p = on && hillTowAt(x, z) ? on : 0; return [mix(g[0], PACKEDC[0], p) + up * .5, mix(g[1], PACKEDC[1], p) + up * .5, mix(g[2], PACKEDC[2], p) + up * .4]; }
  const rock = smooth(.66, .5, ny) * (1 - on), c = SNOWC;      // (packed snow's own grey: hillMask)
  return [mix(c[0], ROCKC[0], rock) + .03 * v + .025 * v2 * on + up, mix(c[1], ROCKC[1], rock) + .03 * v + .025 * v2 * on + up * .92, mix(c[2], ROCKC[2], rock) + .02 * v + .02 * v2 * on + up * .7];
}
function hillBuild(T){
  const A = HILL, K = A.K, N = HILL_T * K, s1 = N + 1, V = new Float32Array((s1 * s1 + 4 * s1) * 10), w = A.w; let o = 0, lo = 1e9, hi = -1e9;
  const cn = (i, j) => { const a = clamp(i, 1, NC - 2), c = clamp(j, 1, NR - 2), G = HT0 || HT; return norm([G[c * NC + a - 1] - G[c * NC + a + 1], 2 * CELL, G[(c - 1) * NC + a] - G[(c + 1) * NC + a]]); }, CN = new Map(), cnm = (i, j) => { const q = j * NC + i; let r = CN.get(q); if(!r) CN.set(q, r = cn(i, j)); return r; };
  const vert = (i, j, drop) => {
    const p = clamp(T.a * K + i, 0, A.w - 1), q = clamp(T.c * K + j, 0, A.h - 1), k = q * w + p, x = A.X + p * A.F, z = A.Z + q * A.F, H = A.H, h = H[k];
    if(p < 2 || q < 2 || p > A.w - 3 || q > A.h - 3){ V.set([x, h - drop, z, 0, 1, 0, ...SNOWC, 0], o); o += 10; return; }
    let nn = norm([H[k - 1] - H[k + 1], 2 * A.F, H[k - w] - H[k + w]]);
    const ci = Math.min(A.n - 1, Math.floor(p / K)), cj = Math.min(A.m - 1, Math.floor(q / K)), fx = p / K - ci, fz = q / K - cj, hd = (a, c) => A.hide[c * (A.n + 1) + a], t = smooth(.05, .7, mix(mix(hd(ci, cj), hd(ci + 1, cj), fx), mix(hd(ci, cj + 1), hd(ci + 1, cj + 1), fx), fz));
    if(t < 1){ const I = A.i0 + ci, J = A.j0 + cj, a = cnm(I, J), b = cnm(I + 1, J), c = cnm(I, J + 1), d = cnm(I + 1, J + 1), m = [0, 1, 2].map(e => mix(mix(a[e], b[e], fx), mix(c[e], d[e], fx), fz)); nn = norm([0, 1, 2].map(e => mix(m[e], nn[e], t))); }      // towards its edge, lit as the valley's own ground beside it is
    const c = hillColour(p, q, nn[1], x, z); if(!drop){ lo = Math.min(lo, h); hi = Math.max(hi, h); }
    V[o++] = x; V[o++] = h - drop; V[o++] = z; V[o++] = nn[0]; V[o++] = nn[1]; V[o++] = nn[2]; V[o++] = c[0]; V[o++] = c[1]; V[o++] = c[2]; V[o++] = 0; };
  for(let j = 0; j <= N; j++) for(let i = 0; i <= N; i++) vert(i, j, 0);
  for(let t = 0; t <= N; t++) vert(t, 0, 1.2); for(let t = 0; t <= N; t++) vert(t, N, 1.2); for(let t = 0; t <= N; t++) vert(0, t, 1.2); for(let t = 0; t <= N; t++) vert(N, t, 1.2);
  const C = (i, j) => { const p = T.a + i, q = T.c + j; return i >= 0 && j >= 0 && i < HILL_T && j < HILL_T && p >= 0 && q >= 0 && p < A.n && q < A.m && A.cov[q * A.n + p]; }, idx = [], part = [];
  for(const s of [1, 2, 3, 6]){ const from = idx.length;
    for(let j = 0; j < HILL_T; j++) for(let i = 0; i < HILL_T; i++){ if(!C(i, j)) continue;
      for(let y = 0; y < K; y += s) for(let x = 0; x < K; x += s){ const v = (j * K + y) * s1 + i * K + x, r = v + s * s1; idx.push(v, r + s, v + s, v, r, r + s); }      // the same diagonal as hillHeight
      const B = s1 * s1; for(let x = 0; x < K; x += s){ const p = i * K + x, q = j * K + x;
        if(j === 0) idx.push(p, p + s, B + p + s, p, B + p + s, B + p); if(j === HILL_T - 1){ const e = N * s1; idx.push(e + p, e + p + s, B + s1 + p + s, e + p, B + s1 + p + s, B + s1 + p); }
        if(i === 0) idx.push(q * s1, (q + s) * s1, B + 2 * s1 + q + s, q * s1, B + 2 * s1 + q + s, B + 2 * s1 + q); if(i === HILL_T - 1) idx.push(q * s1 + N, (q + s) * s1 + N, B + 3 * s1 + q + s, q * s1 + N, B + 3 * s1 + q + s, B + 3 * s1 + q); } }
    part.push([from * 2, idx.length - from]); }
  const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW);
  for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW); gl.bindVertexArray(null);
  const W2 = HILL_T * CELL / 2; T.v = {vao, vb, ib, part}; T.x = A.X + T.a * CELL + W2; T.z = A.Z + T.c * CELL + W2; T.y = (lo + hi) / 2; T.r = Math.hypot(W2, W2, (hi - lo) / 2 + 1.2); HILL.tiles++;
}
function hillPlan(ch, L, eye){      // the ground to draw for a chunk that has fine tiles: its own as it is until they're all in, then let down under them
  if(ch.hillReady) return L; const left = ch.hill.filter(T => !T.v), d = T => Math.hypot(HILL.X + T.a * CELL + 30 - eye[0], HILL.Z + T.c * CELL + 30 - eye[2]); left.sort((a, b) => d(a) - d(b));
  while(left.length && budget > 0){ hillBuild(left.shift()); budget -= 3; } if(left.length) return L; ch.hillReady = true; dropLod(ch, 1); return buildChunk(ch, 1);
}
function hillDraw(drawn, planes, eye){ truckHeapDraw(planes, eye);
  for(const {ch, L} of drawn){ if(!ch.hillReady || L !== ch.lods[1]) continue;
    for(const T of ch.hill){ if(!T.v || !planes.every(p => p[0] * T.x + p[1] * T.y + p[2] * T.z + p[3] > -T.r)) continue; const d = Math.hypot(T.x - eye[0], T.y - eye[1], T.z - eye[2]) - 30, P = T.v.part[d < HILL_NEAR[0] ? 0 : d < HILL_NEAR[1] ? 1 : d < HILL_NEAR[2] ? 2 : 3];
      gl.bindVertexArray(T.v.vao); gl.drawElements(gl.TRIANGLES, P[1], gl.UNSIGNED_SHORT, P[0]); } }
}
// The signs, the bamboo, the things to slide on and the trees set by hand. One picture for all the boards: planks painted white by hand, one word in
// black as big as it goes, and the end cut to a point the way it sends you, painted the run's colour. A post or two of peeled spruce with a board or
// two nailed on. A sign has ONE size, however far off it's seen: to be read sooner it's made bigger or put in a better place
let HILLSIGN = null;
function hillThings(){
  if(!HILL) return; hillTiles(); const J = HILL.J;
  for(const [x, y, h] of J.trees){ if(SKIHILL.keep.some(([a, c, r]) => Math.hypot(x - a, y - c) < r)) continue; chunkAt(x, -y).exact.push(treeFor(x, -y, 'spruce', h, hash(x * .13, y * .29))); }
  for(const [x, y, h] of J.young){ const t = treeFor(x, -y, 'spruce', h, hash(x * .13, y * .29)); t.r = .1; chunkAt(x, -y).exact.push(t); }      // the old lift line, growing in
  const m = new Mesh(), POST = [.5, .4, .28], BACK = [.42, .34, .25], BAM = [.8, .69, .4], FLAG = [.98, .42, .08], ROPEC = [.86, .5, .16], PW = 400, PH = 160, all = J.signs.flatMap(s => s[3]), cv = document.createElement('canvas'), list = []; cv.width = PW * 2; cv.height = PH * Math.ceil(all.length / 2); const g = cv.getContext('2d'); let q = 0;
  for(const [x, y, deg, boards, size, leg] of J.signs){ const a = deg * Math.PI / 180, f = [Math.sin(a), 0, -Math.cos(a)], r = [f[2], 0, -f[0]], z = -y, gy = Math.min(heightAt(x, z), heightAt(x + r[0], z + r[2]), heightAt(x - r[0], z - r[2])), at = (o, h, e) => [r[0] * o + f[0] * e, h, r[2] * o + f[2] * e], b = new Mesh(), faces = [];      // f: the way it faces; r: to its reader's right
    const H2 = .82 * size, W2 = 2.05 * size, S = H2 * 2 + .08, top = leg + boards.length * S, PO = 1.25 * size; for(const o of [-PO, PO]) b.beam(at(o, -1, -.14), at(o * 1.02, top + .1, -.14), .18, .18, POST);
    boards.forEach(([words, level, arrow], i) => { const c = top - H2 - i * S, sk = (hash(x + i, y) - .5) * .04, u = q % 2, v = Math.floor(q / 2), rows = cv.height / PH, tip = arrow === '<' ? -1 : arrow === '>' ? 1 : 0; q++; hillPaint(g, u * PW, v * PH, PW, PH, words[0], level, tip, q);
      const P = (o, h, e) => at(o, c + h + o * sk, e), E = .07; b.hexa([P(-W2, -H2, -.05), P(W2, -H2, -.05), P(W2, -H2, .0), P(-W2, -H2, .0), P(-W2, H2, -.05), P(W2, H2, -.05), P(W2, H2, .0), P(-W2, H2, .0)], BACK);
      const uv = (s, t) => [(u + .003 + s * .994) / 2, (v + .004 + t * .992) / rows], put = (o, h, s, t) => faces.push(...P(o, h, E), f[0], .12, f[2], ...uv(s, t)); for(const [o, h, s, t] of [[-1, -1, 0, 1], [1, -1, 1, 1], [1, 1, 1, 0], [-1, -1, 0, 1], [1, 1, 1, 0], [-1, 1, 0, 0]]) put(o * W2, h * H2, s, t);
      if(tip){ const e = tip * W2, d = tip * 1.25 * size, s0 = tip > 0 ? .985 : .015, V = [[e, -H2, s0, 1], [e + d, 0, s0, .5], [e, H2, s0, 0]]; if(tip < 0) V.reverse(); for(const p of V) put(...p); b.tri(P(e, -H2, -.05), P(e, H2, -.05), P(e + d, 0, -.05), BACK, {dir:mul(f, -1)}); } });      // cut to a point the way it sends you
    const d = new Float32Array(faces), vao = gl.createVertexArray(), vb = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [3, 2, 24]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, off); } gl.bindVertexArray(null);
    list.push({M:basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [x, gy, z]), at:[x, gy, z], mesh:b.upload(), face:{vao, n:d.length / 8}}); for(const o of [-PO, PO]){ const p = at(o, 0, -.14); BOXES.push([x + p[0] - .1, z + p[2] - .1, x + p[0] + .1, z + p[2] + .1]); } }
  { let run = 0, last = null; const P = J.fence || [], posts = []; for(let i = 0; i + 1 < P.length; i++){ const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.hypot(bx - ax, by - ay); for(let s = run; s < L; s += 8){ posts.push([ax + (bx - ax) * s / L, ay + (by - ay) * s / L]); run = s + 8 - L; } if(run < 0) run = 0; }      // the fence along the far edge: peeled poles, two old ropes, rags
    for(const [x, y] of posts){ const z = -y, h = heightAt(x, z), t = (hash(x, y) - .5) * .22, o = [x + t, h, z + t * .7]; m.beam([x, h - .4, z], [x + t, h + 1.42 + .2 * hash(y, x), z + t * .7], .09, .09, POST);
      if(last) for(const e of [.62, 1.18]){ const M = [(last[0] + o[0]) / 2, 0, (last[2] + o[2]) / 2]; M[1] = Math.max((last[1] + o[1]) / 2 + e - .13, heightAt(M[0], M[2]) + .22 + e * .3); const A = [last[0], last[1] + e, last[2]], B = [o[0], o[1] + e, o[2]]; m.beam(A, M, .045, .045, ROPEC); m.beam(M, B, .045, .045, ROPEC); if(e > 1) for(const u of [.3, .74]){ const c = u < .5 ? mix3(A, M, u * 2) : mix3(M, B, u * 2 - 1), dx = (o[0] - last[0]) * .035, dz = (o[2] - last[2]) * .035; for(const s of [-1, 1]) m.quad([c[0] - dx, c[1], c[2] - dz], [c[0] + dx, c[1], c[2] + dz], [c[0] + dx * .7, c[1] - .42, c[2] + dz * .7], [c[0] - dx * .8, c[1] - .36, c[2] - dz * .8], FLAG, {dir:[dz * s, 0, -dx * s]}); } }
      last = o; } }
  for(const [x, y] of J.poles){ const z = -y, h = heightAt(x, z), t = hash(x, y) * .16 - .08, e = 1.75 + .3 * hash(y, x); m.beam([x, h - .3, z], [x + t, h + e, z + t * .6], .05, .05, BAM); const p = [x + t, h + e - .12, z + t * .6], w = hash(x, x) * 6.28; m.tri(p, [p[0] + .5 * Math.cos(w), p[1] - .14, p[2] + .5 * Math.sin(w)], [p[0], p[1] - .26, p[2]], FLAG, {dir:[0, 1, 0]}); m.tri(p, [p[0], p[1] - .26, p[2]], [p[0] + .5 * Math.cos(w), p[1] - .14, p[2] + .5 * Math.sin(w)], FLAG, {dir:[0, -1, 0]}); }
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, 3); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  HILLSIGN = {mesh:m.upload(), list, tex, rails:hillRails()};
}
function hillPaint(g, x, y, w, h, word, level, tip, seed){      // one board: whitewashed unevenly, one word, and the run's colour at the end that points
  const R = i => hash(seed * 7.3 + i, i * 3.1), INK = '#060505'; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  for(let i = 0; i < 3; i++){ const v = 246 + 8 * R(i); g.fillStyle = `rgb(${v},${v - 5},${v - 16})`; g.fillRect(x, y + h * i / 3, w, h / 3 + 1); g.fillStyle = 'rgba(120,94,64,.45)'; g.fillRect(x, y + h * i / 3, w, 2); }
  for(let i = 0; i < 36; i++){ g.fillStyle = `rgba(150,122,88,${.07 + .13 * R(i + 9)})`; g.fillRect(x + (w - 60) * R(i + 50), y + (h - 2) * R(i + 90), 12 + 40 * R(i + 130), 2); }      // the wood showing through
  const B = tip ? 46 : 0; if(B){ g.fillStyle = level === 'green' ? '#0fa52a' : level === 'blue' ? '#0a55f5' : INK; g.fillRect(tip > 0 ? x + w - B : x, y, B, h); }
  const l = x + 14 + (tip < 0 ? B : 0), W2 = w - 28 - B; g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = '900 100px "Arial Narrow", "Roboto Condensed", sans-serif-condensed, Arial, sans-serif';
  const cap = g.measureText('H').actualBoundingBoxAscent || 72, sy = 116 / cap, tw = [...word].reduce((a, c) => a + g.measureText(c).width + 9, -9), sx = Math.min(W2 / tw, sy * 1.35); g.translate(l + (W2 - tw * sx) / 2, y + h - 22); g.scale(sx, sy); let xx = 0;
  [...word].forEach((c, n) => { g.save(); g.translate(xx, (R(n + 200) - .5) * 4); g.rotate((R(n + 300) - .5) * .04); g.fillText(c, 0, 0); g.restore(); xx += g.measureText(c).width + 9; }); g.restore();
}
// The things to slide on, all of them put together from what was lying about: a pipe on posts (its top worn bright), a long box of planks with iron
// along its edges, a stripped log. Their tops are where SKIHILL.rails says; the snow's ramp up to each is in the ground itself
function hillRails(){
  const m = new Mesh(), RUST = [.47, .29, .2], WORN = [.70, .72, .76], IRON = [.34, .35, .38], PLANK = [.62, .47, .3], SIDE = [.4, .3, .2], LOG = [.74, .58, .39], BUTT = [.86, .74, .52];
  for(const j of SKIHILL.rails){ const P = j.pts.map(([x, y, t]) => [x, t, -y]), A = P[0], B = P.at(-1), L = Math.hypot(B[0] - A[0], B[2] - A[2]), d = [(B[0] - A[0]) / L, 0, (B[2] - A[2]) / L], s = [d[2], 0, -d[0]], at = u => { let i = 0; const U = p => (p[0] - A[0]) * d[0] + (p[2] - A[2]) * d[2]; while(i < P.length - 2 && U(P[i + 1]) < u) i++; return mix3(P[i], P[i + 1], (u - U(P[i])) / (U(P[i + 1]) - U(P[i]))); };
    if(j.kind === 'box'){ const n = Math.round(L / 1.6), h = j.w / 2; for(let i = 0; i < n; i++){ const a = at(L * i / n), b = at(L * (i + 1) / n), c = i % 2 ? PLANK : mul(PLANK, .93); const ga = Math.min(a[1] - .1, heightAt(a[0], a[2]) - .15), gb = Math.min(b[1] - .1, heightAt(b[0], b[2]) - .15), q = (p, o, y) => [p[0] + s[0] * o, y ?? p[1], p[2] + s[2] * o];
          m.quad(q(a, -h), q(a, h), q(b, h), q(b, -h), c, {dir:[0, 1, 0]}); for(const e of [-1, 1]){ m.quad(q(a, e * h), q(b, e * h), q(b, e * h, gb), q(a, e * h, ga), i % 3 ? SIDE : mul(SIDE, 1.12), {dir:mul(s, e)}); m.beam(q(a, e * (h - .03), a[1] - .02), q(b, e * (h - .03), b[1] - .02), .09, .07, IRON); }
          if(!i) m.quad(q(a, -h), q(a, h), q(a, h, ga), q(a, -h, ga), SIDE, {dir:mul(d, -1)}); if(i === n - 1) m.quad(q(b, -h), q(b, h), q(b, h, gb), q(b, -h, gb), SIDE, {dir:d}); } }
    else { const log = j.kind === 'log', R = log ? j.w * .5 : .1, N = 8, ring = p => Array.from({length:N}, (_, k) => { const t = (k + .5) * 2 * Math.PI / N; return [p[0] + s[0] * R * Math.sin(t), p[1] - R + R * Math.cos(t) / Math.cos(Math.PI / N), p[2] + s[2] * R * Math.sin(t)]; });
      for(let i = 0; i + 1 < P.length; i++){ const a = ring(P[i]), b = ring(P[i + 1]), ca = [P[i][0], P[i][1] - R, P[i][2]]; for(let k = 0; k < N; k++){ const k2 = (k + 1) % N; m.quad(a[k], a[k2], b[k2], b[k], k === N - 1 ? (log ? [.82, .67, .47] : WORN) : log ? (k % 3 ? LOG : mul(LOG, .9)) : RUST, ca); } }
      for(const [p, e] of [[A, -1], [B, 1]]){ const r = ring(p), c = [p[0], p[1] - R, p[2]]; for(let k = 0; k < N; k++) m.tri(c, r[k], r[(k + 1) % N], log ? BUTT : IRON, {dir:mul(d, e)}); }
      const n = Math.max(2, Math.round(L / (log ? 4.5 : 3.6))); for(let i = 0; i <= n; i++){ const p = at(.35 + (L - .7) * i / n), y = p[1] - R * 1.5; for(const e of [-1, 1]){ const f = [p[0] + s[0] * e * (log ? .34 : .3), 0, p[2] + s[2] * e * (log ? .34 : .3)]; f[1] = heightAt(f[0], f[2]) - .25; m.beam(f, [p[0] + s[0] * e * .05, y, p[2] + s[2] * e * .05], log ? .13 : .07, log ? .13 : .07, log ? SIDE : IRON); } } } }
  return m.upload();
}
function hillSigns(u, I){      // each at its own one size; after dark their white paint throws back more of the light than the snow does
  if(!HILLSIGN || cam.p[0] < HILL.X - 350 || cam.p[0] > HILL.X1 + 350 || cam.p[2] < HILL.Z - 350 || cam.p[2] > HILL.Z1 + 350) return; drawMesh(HILLSIGN.mesh, I); drawMesh(HILLSIGN.rails, I);
  const near = HILLSIGN.list.filter(s => Math.hypot(s.at[0] - cam.p[0], s.at[2] - cam.p[2]) < 420); if(!near.length) return; for(const s of near) drawMesh(s.mesh, s.M);
  const b = TOD.dark && !SUMMER ? 1.9 : 1;      /* always under 2: from 2 up a colour means lamp glow (uMarked) */ gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, HILLSIGN.tex); for(const s of near) drawMesh(s.face, s.M, {map:1, col:[b, b, b]}); gl.activeTexture(gl.TEXTURE0); gl.vertexAttrib2f(3, 0, 0); }
function hillPlaces(){      // the debug menu's: skis on, the sled left in the clearing (summer: in boots)
  const R = n => SKIHILL.runs.find(r => r.name === n), put = (at, to) => { const u = norm2([to[0] - at[0], to[1] - at[1]]); return [[-2026, -634], [-1, 0], [at[0], at[1], u[0], u[1]]]; }, on = (n, i) => () => { const p = R(n).pts; return put(p[i], p[i + 2]); };
  return [['Ski hill: the summit', () => put([-2791, -541], SKIHILL.top), 'ski'], ['Ski hill: halfway', () => put([-2430, -570], [-2412, -548]), 'ski'], ['Ski hill: the bus clearing', () => put([-2042, -602], SKIHILL.top), 'ski'], ['Ski hill: the lane in, by sled', () => [[-1870.6, -655.2], norm2([-10.7, -5.5])]],
    ...[['Long Way Round', 4], ['Crossover', 6], ['Straight Shot', 3], ['The Hollow', 0], ['Jump Line', 0], ['Back Side', 6], ['Tree Run', 1], ['Powder Bowl', 5], ['Skyline', 1], ['Dry Gulch', 1]].map(([n, i]) => ['Ski hill: ' + n, on(n, i), 'ski']), ['Ski hill: Scrapyard, the rail line', on('Scrapyard', 1), 'ski']];
}
// ---- Skiing, with the hill to do it on. Steering tips him onto his edges and the skis turn on their own shape, as hard as the edges hold (LAT);
// standing up he runs slower than tucked; S snowploughs, and soaks up bumps. In the air he can drift a little and, holding a turn, spin; skis
// near enough along the way he's going (or straight backwards) land it. A bad landing or a tree is a tumble: over and over in a cloud of
// snow, up again within two seconds with his skis on, still moving. On the flat W skates; up a slope it's a herringbone, at a walk; S,
// stopped on the flat, steps back. On the creeks' ice and in the gully and the pond the old step (skiStep) still has him
const HSK = {sidecut:11, maxEdge:1, lat:17, grip:10, mu:{[POWDER]:.085, [TRAIL]:.04, [ICE]:.025, [WATER]:.2}, drag:.0052, tuck:.0022, deep:.035, crash:11.5, tree:6, steep:.5};
const skiOld = k => k.sideOn || surfaceAt(k.p[0], k.p[2]) === ICE || CREEK && inCreek(k.p[0], k.p[2]) || POND && inPond(k.p[0], k.p[2]);
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
function hillSki(dt){
  const k = skier; k.squash = Math.max(0, (k.squash || 0) - dt * 2.4); k.un ||= normalAt(k.p[0], k.p[2]);
  k.tuck += (input.throttle - k.tuck) * Math.min(1, dt * 5); k.brake += (mvBrake(k, dt) - k.brake) * Math.min(1, dt * 7); k.edge += (-input.steer - k.edge) * Math.min(1, dt * 7);
  if(k.down > 0){ if(SKIMOVES_ON) mvClear(k); return tumble(dt); }
  if(SKATESPOT.hook || SKATESPOT.wait || SKATESPOT.play){ k.v = [0, 0, 0]; return; }
  if(SKIMOVES_ON && mvStep(k, dt)) return;
  const g = heightAt(k.p[0], k.p[2]), n = normalAt(k.p[0], k.p[2]), sf = surfaceAt(k.p[0], k.p[2]), hc = k.carve || 0, hold = (12 + 40 * k.brake + MV.hold * hc) * dt, on = k.p[1] <= g + .02 && dot(k.v, n) < hold; let hv = Math.hypot(k.v[0], k.v[2]);
  k.un = norm(add(k.un, mul(sub(n, k.un), Math.min(1, dt * (on ? 16 : 3)))));
  if(on){
    if(k.air > .15){ const hit = -dot(k.v, n), a = Math.abs(wrapA(k.yaw - Math.atan2(k.v[0], k.v[2]))), off = Math.min(a, Math.PI - a), air = k.air; k.air = 0; k.spin = 0;
      if(hit > HSK.crash + (k.easy ? 2 : 0) || air > .35 && hv > 5 && off > 1.05){ k.p[1] = g; return skiDown(clamp((hit + hv * .4) / 16, .3, 1)); }
      if(hv > 3) k.yaw += wrapA(Math.atan2(k.v[0], k.v[2]) + (a > Math.PI / 2 ? Math.PI : 0) - k.yaw) * .7; if(hit > 1.2){ landed = Math.max(landed, 1.6 + hit * .6); k.squash = Math.min(1, .25 + hit / 8); k.puff = Math.min(1, hit / 6); } }
    k.air = 0; k.p[1] = g; const vn = dot(k.v, n); if(vn < 0) k.v = madd(k.v, n, -vn);
    const axes = () => { const f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], fs = norm(sub(f, mul(n, dot(f, n)))); return [fs, cross(n, fs)]; };
    let [fs, side] = axes(); const sp = len(k.v), back = dot(k.v, fs) < -.3 ? -1 : 1, th = k.edge * HSK.maxEdge;
    const want = sp > 1.5 ? sp * Math.sin(Math.abs(th)) / (HSK.sidecut * (1 - MV.tight * hc)) : 0, most = HSK.lat * (1 + MV.lat * hc) * (sf === ICE ? .4 : sf === POWDER ? .8 : 1) / Math.max(sp, 3), carve = Math.sign(th) * Math.min(want * (1 - .35 * k.brake), most), swivel = -input.steer * 2 * clamp(1 - sp / 5, 0, 1);
    k.yaw = wrapA(k.yaw + (carve * back + swivel * (back < 0 ? 1 - 2 * smooth(1, 2.5, sp) : 1)) * dt); [fs, side] = axes(); k.lean += (Math.atan2(carve * sp, G) - k.lean) * Math.min(1, dt * 7);
    let vf = dot(k.v, fs), vs = dot(k.v, side); const grip = HSK.grip * (1 + MV.grip * hc) * (sf === ICE ? .35 : 1) * (1 - .6 * k.brake) + 9 * k.brake * clamp(sp / 3, 0, 1), kept = vs * Math.exp(-grip * dt), keepE = clamp(.985 - .6 * k.brake - .015 * Math.abs(vs), 0, 1);
    k.skid = clamp(Math.abs(vs) / 4 + k.brake * clamp(sp / 5, 0, 1) + (want > most ? .3 : 0), 0, 1) * (1 - .75 * hc); const turned = (vs * vs - kept * kept) * keepE, q = vf * Math.abs(vf) + turned * (vf >= 0 ? 1 : fs[1] < 0 ? 1 - 2 * smooth(.5, 1.5, -vf) : -smooth(.3, 1.2, -vf)); vf = Math.sign(q) * Math.sqrt(Math.abs(q)); vs = kept;
    const mu = HSK.mu[sf] + k.brake * .42 + MV.rub * hc * Math.abs(k.edge), cd = mix(HSK.drag, HSK.tuck, k.tuck); vf -= Math.sign(vf) * Math.min(Math.abs(vf), (mu * G * n[1] + cd * vf * vf + (sf === POWDER ? HSK.deep * Math.abs(vf) : 0)) * dt);
    const slope = -G * n[1] * 0 + G * fs[1], fric = mu * G * n[1]; k.push = 0;      // slope: what the hill takes off him each second going the way he points
    if(k.tuck > .5 && input.brake < .3){
      if(fs[1] < .1 && fs[1] > -.12 && vf < 5.5){ vf += (3.4 * (1 - Math.max(0, vf) / 5.5) + fric + Math.max(0, slope)) * dt; k.push = 1; }      // skating
      else if(fs[1] >= .1 && vf < 1.25){ if(fs[1] < HSK.steep){ vf = Math.min(1.25, vf + (slope + fric + 3) * dt); k.push = 2; } else footSay('skisteep', 'Too steep to climb straight up. Go across it.'); } }      // herringbone
    else if(input.brake > .5 && sp < .9 && fs[1] > -.06){ k.stepBack = (k.stepBack || 0) + dt; if(k.stepBack > .5) vf = Math.max(-.85, vf - (fric + 2) * dt - Math.max(0, -slope) * dt); }
    if(input.brake < .5) k.stepBack = 0; k.phase = k.push ? (k.phase || 0) + dt * (k.push === 2 ? 8 : 5) : 0;
    k.v = add(mul(fs, vf), mul(side, vs)); k.v = madd(k.v, add([0, -G, 0], mul(n, G * n[1])), dt);
  } else {
    k.air += dt; k.skid = 0; k.push = 0; k.v[1] -= G * dt; k.v = mul(k.v, 1 - mix(HSK.drag, HSK.tuck, k.tuck) * .6 * len(k.v) * dt); k.lean += (0 - k.lean) * Math.min(1, dt * 3);
    const w = k.easy ? mvSpin(k, hv, dt) : -input.steer * (1.2 + 4.4 * clamp(k.air / .5, 0, 1)); k.spin = (k.spin || 0) + (w - (k.spin || 0)) * Math.min(1, dt * 6); if(k.air > .12) k.yaw = wrapA(k.yaw + k.spin * dt); if(hv > 1){ const s = input.steer * 2.6 * dt / hv, x = k.v[0], z = k.v[2]; k.v[0] -= z * s; k.v[2] += x * s; } }
  k.p = madd(k.p, k.v, dt); const g2 = heightAt(k.p[0], k.p[2]);
  if(k.p[1] < g2) k.p[1] = g2; else if(on && k.p[1] - g2 < .15){ const n2 = normalAt(k.p[0], k.p[2]), away = dot(k.v, n2); if(away < hold){ k.p[1] = g2; if(away > 0) k.v = madd(k.v, n2, -away); } }      // his knees keep him on the snow over small things; over a real lip he flies
  hillHits(k, dt);
}
function hillHits(k, dt){      // trees, the solid things in the yard and by the bus, a bridge's side, the deadfall
  const up = () => { const g = heightAt(k.p[0], k.p[2]); if(k.p[1] < g) k.p[1] = g; };
  const slow = 1 - smooth(1.2, 3, Math.hypot(k.v[0], k.v[2]));      // at a walk he squeezes between trees that stand close, so no thicket can hold him
  for(const o of hitList(k.p[0], k.p[2])){ const dx = k.p[0] - o.x, dz = k.p[2] - o.z, d = Math.hypot(dx, dz), m = mix(o.r + SKI.r, o.r * .5 + .16, slow); if(d >= m || d < 1e-3 || k.p[1] - heightAt(o.x, o.z) > o.h * .8) continue; const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = o.x + nx * m; k.p[2] = o.z + nz * m; up(); if(vn >= 0) continue;
    k.v[0] -= nx * vn * 1.35; k.v[2] -= nz * vn * 1.35; if(k.down > 0) continue; if(vn < -HSK.tree){ skiDown(clamp(-vn / 16, .3, .9)); continue; } const f = [Math.sin(k.yaw), Math.cos(k.yaw)], sg = f[1] * nx - f[0] * nz >= 0 ? 1 : -1; if(f[0] * nx + f[1] * nz < -.2) k.yaw = wrapA(k.yaw + sg * (vn < -.8 ? Math.min(.5, -vn * .12) : .008)); }      // a glance turns him round it
  if(HILL && k.p[1] - heightAt(k.p[0], k.p[2]) < 2.6) for(let i = 0, P = HILL.fence; i + 1 < P.length; i++){ const ax = P[i][0], az = -P[i][1]; if(Math.abs(k.p[0] - ax) > 9 || Math.abs(k.p[2] - az) > 9) continue; const ux = P[i + 1][0] - ax, uz = -P[i + 1][1] - az, t = clamp(((k.p[0] - ax) * ux + (k.p[2] - az) * uz) / (ux * ux + uz * uz), 0, 1), dx = k.p[0] - ax - ux * t, dz = k.p[2] - az - uz * t, d = Math.hypot(dx, dz), m = SKI.r + .1; if(d >= m || d < 1e-4) continue;      // the ropes along the far edge give, and turn him back along them; square on and fast, he's in the snow
    const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] += nx * (m - d); k.p[2] += nz * (m - d); up(); if(vn >= 0) continue; k.v[0] -= nx * vn * 1.25; k.v[2] -= nz * vn * 1.25; if(k.down > 0) continue; if(vn < -HSK.tree * 1.3){ skiDown(clamp(-vn / 18, .3, .7)); continue; }
    const l = Math.hypot(ux, uz), sg = k.v[0] * ux + k.v[2] * uz > 0 || Math.hypot(k.v[0], k.v[2]) < .5 ? 1 : -1, e = wrapA(Math.atan2(ux * sg / l + nx * .25, uz * sg / l + nz * .25) - k.yaw); if(Math.sin(k.yaw) * nx + Math.cos(k.yaw) * nz < .1) k.yaw = wrapA(k.yaw + clamp(e, -5 * dt - .2 * (vn < -1), 5 * dt + .2 * (vn < -1))); }
  if(brFootWall(k, SKI.r)) up(); if(POPLAR.A && poplarKeepOut(k.p, k.v, SKI.r, 1.3, true)) up();
  for(const b of BOXES){ const qx = clamp(k.p[0], b[0], b[2]), qz = clamp(k.p[2], b[1], b[3]), dx = k.p[0] - qx, dz = k.p[2] - qz, d = Math.hypot(dx, dz); if(d >= SKI.r || d < 1e-3) continue; const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = qx + nx * SKI.r; k.p[2] = qz + nz * SKI.r; up(); if(vn < 0){ k.v[0] -= nx * vn * 1.3; k.v[2] -= nz * vn * 1.3; if(vn < -HSK.tree && !(k.down > 0)) skiDown(.4); } }
  k.p[0] = clamp(k.p[0], X0 + 20, X0 + (NC - 1) * CELL - 20); k.p[2] = clamp(k.p[2], Z0 + 20, Z0 + (NR - 1) * CELL - 20);
}
function skiDown(s){ const k = skier; k.down = k.downT = 1.15 + .6 * s; k.turns = s > .62 ? 2 : 1; k.tilt = Math.random() < .5 ? -1 : 1; k.air = 0; k.squash = 0; k.falls = (k.falls || 0) + 1; landed = Math.max(landed, 5 + 4 * s); shake = Math.max(shake, .25 * s); k.puff = 1; const n = normalAt(k.p[0], k.p[2]), vn = dot(k.v, n); k.v = madd(k.v, n, 1 + 1.1 * s - vn); }      // (a little hop off the snow, not up out of it)
function tumble(dt){      // over and over down the slope, slowing; then up, facing a way that's open
  const k = skier; k.down -= dt; const g = heightAt(k.p[0], k.p[2]), n = normalAt(k.p[0], k.p[2]); k.un = norm(add(k.un, mul(sub(n, k.un), Math.min(1, dt * 8)))); k.v[1] -= G * dt; k.skid = 0; k.lean = 0;
  if(k.p[1] <= g + .02){ const vn = dot(k.v, n); if(vn < 0) k.v = madd(k.v, n, -vn * (vn < -2.5 ? 1.3 : 1)); const sp = len(k.v); if(sp > .01) k.v = mul(k.v, Math.max(0, 1 - (.34 * G + .12 * sp * sp * .2) * dt / sp)); k.rub = Math.min(1, sp / 8); } else k.rub = 0;
  k.p = madd(k.p, k.v, dt); const g2 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g2) k.p[1] = g2; hillHits(k, dt); if(k.down > 0) return;
  k.down = 0; k.p[1] = Math.min(k.p[1], heightAt(k.p[0], k.p[2]) + .02); const hv = Math.hypot(k.v[0], k.v[2]), dn = Math.hypot(n[0], n[2]), way = hv > 1.5 ? Math.atan2(k.v[0], k.v[2]) : dn > .06 ? Math.atan2(n[0], n[2]) : k.yaw, T = hitList(k.p[0], k.p[2]); let best = way, bs = -1e9;
  for(let i = 0; i < 12; i++){ const a = way + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .5, fx = Math.sin(a), fz = Math.cos(a); let s = -Math.abs(wrapA(a - way)); for(const o of T){ const dx = o.x - k.p[0], dz = o.z - k.p[2], al = dx * fx + dz * fz; if(al > 0 && al < 5 && Math.abs(dx * fz - dz * fx) < o.r + .8) s -= 4 - al * .4; } if(s > bs){ bs = s; best = a; } }
  k.yaw = wrapA(best); const f = [Math.sin(k.yaw), Math.cos(k.yaw)], sp = Math.max(Math.min(hv, 6) * Math.max(.4, Math.cos(best - way)), dn > .06 ? 1.5 : 0); k.v = [f[0] * sp, 0, f[1] * sp]; k.edge = 0; k.spin = 0; k.squash = .8;
}
const tumbleTurn = () => { const k = skier, u = 1 - k.down / k.downT; return u < .62 ? 2 * Math.PI * k.turns * u / .62 + 1.35 * u / .62 : 2 * Math.PI * k.turns + 1.35 * (1 - smooth(.72, 1, u)); };      // head over heels, then flat out, then up
function tumbleBasis(){ const k = skier, n = k.un || [0, 1, 0], f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], u0 = norm(add(n, [0, 1, 0])), F0 = norm(sub(f, mul(u0, dot(f, u0)))), S = cross(u0, F0), a = tumbleTurn(), w = k.tilt * .5 * Math.sin(Math.min(Math.PI, Math.PI * (1 - k.down / k.downT) * 1.2)), U1 = add(mul(u0, Math.cos(a)), mul(F0, Math.sin(a))), F1 = add(mul(F0, Math.cos(a)), mul(u0, -Math.sin(a)));
  const U = norm(add(mul(U1, Math.cos(w)), mul(S, Math.sin(w)))), R = norm(cross(U, F1)); return {R, U, F:cross(R, U)}; }
function tumbleAt(U){ const k = skier; if(!(k.down > 0 && k.downT)) return k.push ? madd(k.p, U, .03 * Math.abs(Math.sin(k.phase))) : k.p; const h = mix(.3, .85, Math.abs(U[1])), n = k.un || [0, 1, 0]; return add(madd(k.p, n, Math.min(h, U[1] > .97 ? .85 : h)), mul(U, -.85)); }      // turning about his middle, not his boots
const hillTuck = () => { const k = skier; if(k.down > 0) return .8; return clamp(Math.max(k.push ? .25 + .25 * Math.sin(k.phase) : k.air > .1 ? Math.max(.35, k.tuck * .8) : k.tuck, k.squash || 0, (k.crouch || 0) * .9, k.grind ? .3 : 0), 0, 1); };
function hillTracks(){      // two lines, wider and shallower as he skids; deep in powder; a trough where he tumbled
  const k = skier; followMarks(k.p[0], k.p[2]); if(k.air || k.grind) return; if(k.last && Math.hypot(k.p[0] - k.last[0], k.p[2] - k.last[2]) < .12) return; k.last = k.p.slice();
  if(k.down > 0){ if(k.p[1] - heightAt(k.p[0], k.p[2]) < .25) press(k.p[0], k.p[2], .42, 120); return; } const rx = Math.cos(k.yaw), rz = -Math.sin(k.yaw), sk = k.skid || 0, deep = surfaceAt(k.p[0], k.p[2]) === POWDER; for(const sd of [-.19, .19]) press(k.p[0] + rx * sd, k.p[2] + rz * sd, .1 + .09 * sk + .025 * (k.carve || 0), deep ? 215 : 150 - 40 * sk + 85 * (k.carve || 0));
}
function hillSpray(dt){      // off the edges to the outside of the turn, off a landing, and all round him as he tumbles
  const k = skier; if(!skier.on || k.mode !== 'ski' || SUMMER) return; const sp = Math.hypot(k.v[0], k.v[2]), deep = surfaceAt(k.p[0], k.p[2]) === POWDER, L = [Math.cos(k.yaw), 0, -Math.sin(k.yaw)], F = [Math.sin(k.yaw), 0, Math.cos(k.yaw)];
  const one = (o, v, life, size) => { if(spray.length < SPRAY) spray.push({p:add(k.p, o), v, life, size}); };
  if(k.puff){ for(let i = 0; i < 50 * k.puff; i++){ const a = Math.random() * 6.283, r = 1 + 3 * Math.random() * k.puff; one([Math.cos(a) * .4, .1, Math.sin(a) * .4], [Math.cos(a) * r + k.v[0] * .5, .8 + 2.4 * Math.random() * k.puff, Math.sin(a) * r + k.v[2] * .5], .4 + .6 * Math.random(), 1 + 1.6 * Math.random()); } k.puff = 0; }
  if(k.down > 0){ for(let i = (k.rub || 0) * 110 * dt + Math.random(); i >= 1; i--) one([(Math.random() - .5) * .9, .1 + .5 * Math.random(), (Math.random() - .5) * .9], [k.v[0] * .6 + (Math.random() - .5) * 3, 1 + 2 * Math.random(), k.v[2] * .6 + (Math.random() - .5) * 3], .4 + .6 * Math.random(), 1 + 1.8 * Math.random()); return; }
  if(k.grind) return mvScrape(k, dt, one); if(k.air || sp < 2) return; const e = Math.abs(k.edge) * clamp((sp - 5) / 9, 0, 1), rate = (e * (60 + 170 * (k.carve || 0)) + (k.skid || 0) * sp * 13 + (deep ? sp * 3.5 : 0)), out = k.edge > 0 ? -1 : 1;      // edge + : a turn to his left, so it flies off to his right
  for(let i = rate * dt + Math.random(); i >= 1; i--){ const s = (k.skid || 0) > .5 && Math.abs(k.edge) < .2 || deep && e < .2 ? (Math.random() < .5 ? -1 : 1) : out, q = .5 + Math.random(); one(add(mul(L, s * .22), add(mul(F, -.4 + Math.random() * .9), [0, .05, 0])), add(add(mul(L, s * q * (1 + sp * .13)), [0, .5 + q * (.5 + sp * .06), 0]), [k.v[0] * .45, 0, k.v[2] * .45]), .3 + .45 * Math.random(), .8 + 1.2 * Math.random()); }
}
let hillWide = 0;
function hillFov(dt){ const w = skier.on && skier.mode === 'ski' ? 9 * smooth(8, 26, Math.hypot(skier.v[0], skier.v[2])) : 0; hillWide += (w - hillWide) * Math.min(1, dt * 2.5); return hillWide; }      // a wider look at speed
function hillCam(dt){      // behind him along the way he's going, further back as he speeds up, looking down the run ahead; in the air, down at where he'll land
  const k = skier, hv = Math.hypot(k.v[0], k.v[2]), sk = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], q = clamp((hv - 1.5) / 4, 0, 1) * (k.air > .1 ? 1 : .7), kf = hv > .5 ? norm(add(mul(sk, 1 - q), mul([k.v[0], 0, k.v[2]], q / hv))) : sk, s = smooth(6, 24, hv), fly = k.air > .15 ? 1 : 0;
  const want = add(k.p, add(mul(kf, -(4.5 + 1.7 * s)), [0, 1.9 + .3 * s, 0])); brFoot = true; brLow = k.p[1] + .5; want[1] = Math.max(want[1], heightAt(want[0], want[2]) + 1.45); brLow = null; cam.p = add(cam.p, mul(sub(want, cam.p), 1 - Math.exp(-dt * (4 + 3 * s))));
  brLow = Math.min(cam.p[1], k.p[1] + .5); const gy = heightAt(cam.p[0], cam.p[2]) + 1.2, d = 2 + 5 * s, ax = k.p[0] + kf[0] * d, az = k.p[2] + kf[2] * d, ah = heightAt(ax, az); brLow = null; brFoot = false; if(cam.p[1] < gy) cam.p[1] = gy;
  const y = mix(k.p[1], clamp(ah, k.p[1] - 6, k.p[1] + 3), fly ? .45 : .6) + .75; cam.look = add(cam.look, mul(sub([ax, y, az], cam.look), 1 - Math.exp(-dt * 7)));
}
// ---- Moves on skis: Space jumps, S held in a turn carves hard, and the rails, boxes and logs (SKIHILL.rails) slide.
// Sides: + is his left, as with skier.edge. What the drawing needs is on skier: carve, crouch, pop (popV), grind (ski2/MOVES_STATE.md).
// The jump goes off as Space is let go, along the slope's normal: a tap is a hop, held it loads up (MV.load s to full). Let go up to
// MV.late s after a lip it still counts, and up to MV.early s before he lands it goes off as he touches down. How long it was held comes from
// the key events' own times, so it's the same at any frame rate. In a jump of his own, or off a rail, his skis come round for the landing.
// On the rope tow Space and the JUMP button are the tow's own: nothing here reads them, and one still held as the rope lets go is let go first
const MV = {hop:2.9, full:5, tap:.1, load:.5, late:.15, early:.16, lip:.9,
  tight:.34, lat:.7, grip:.9, rub:.15, hold:24,      // hard carve: tighter shape, more hold sideways, less slip, what it costs, how well he keeps to the snow
  snap:.6, up:.35, ride:.65, cos:.72, r:.3, yaw:1.35, mu:{rail:.018, box:.032, log:.045}};      // rails: how far off to the side and how far under the top still counts, how high a start he can just ride on to, how straight he has to come
const MVJ = {on:new Set(), t0:0, tap:null, dead:false, hint:0, said:-99}, MVR = {src:null, n:-1, L:[]};
const mvSki = () => SKIMOVES_ON && skier.on && skier.mode === 'ski' && !skier.sideOn && !mvGully(skier);      // down in the creek and on the pond Space brakes as it did, and there's no JUMP
function mvPress(who, t){ if(!MVJ.on.size) MVJ.t0 = t; MVJ.on.add(who); if(skier.tow) MVJ.dead = true; }
function mvLift(who, t, no){ if(!MVJ.on.delete(who) || MVJ.on.size) return; MVJ.tap = no || MVJ.dead || skier.tow ? null : {held:Math.max(0, t - MVJ.t0) / 1000, at:performance.now()}; MVJ.dead = false; }
function mvClear(k){ k.load = 0; k.crouch = 0; k.jbuf = 0; k.jWas = false; k.pop = -1; k.easy = false; k.grind = null; k.carve = 0; k.thru = null; k.railT = 0; k.airT = 0; k.turned = 0; k.slid = false; }
function mvTow(){ mvClear(skier); MVJ.tap = null; MVJ.dead = MVJ.on.size > 0 || input.jump > 0; }      // on the rope
const mvLevel = () => { if(MVJ.dead && !MVJ.on.size && !(input.jump > 0)) MVJ.dead = false; return !MVJ.dead && (MVJ.on.size > 0 || input.jump > 0); };      // (input.jump: for tests)
function mvPad(pad){ const b = !!(pad && mvSki() && (pad.buttons[2]?.pressed || pad.buttons[5]?.pressed)), t = performance.now(); if(b) MVJ.on.has('pad') || mvPress('pad', t); else mvLift('pad', t); }      // a gamepad's X, or its right shoulder button
if(SKIMOVES_ON){
  addEventListener('keydown', e => { if(e.code === 'Space' && !e.repeat && running && !asking && !mapOpen && mvSki()) mvPress('key', e.timeStamp); });
  addEventListener('keyup', e => { if(e.code !== 'Space') return; if(running && mvSki()) e.preventDefault(); mvLift('key', e.timeStamp); }); addEventListener('blur', () => { mvLift('key', 0, true); mvLift('touch', 0, true); });
  const d = document.createElement('div'); d.className = 'pad off'; d.id = 'jumppad'; d.innerHTML = '<button aria-label="Jump: hold for a bigger one">JUMP</button>'; document.body.append(d);
  const css = document.createElement('style'); css.textContent = '#jumppad { right: 18px; bottom: 108px; } #jumppad.off { display: none; }'; document.head.append(css);
  const b = d.firstChild, off = no => e => { e.preventDefault(); b.classList.remove('on'); mvLift('touch', e.timeStamp, no); };
  b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch {} mvPress('touch', e.timeStamp); }); b.addEventListener('pointerup', off(false)); b.addEventListener('pointercancel', off(true)); b.addEventListener('contextmenu', e => e.preventDefault());
  MVJ.pad = d; document.getElementById('keys')?.insertAdjacentHTML('beforeend', '<br>On skis: space jumps (hold it for a bigger one) &nbsp; S in a turn carves hard');
}
function mvFrame(dt){      // once a frame: the phone's button is there only on skis (on the rope it's the tow's: left alone); what the keys do, the first time out
  if(!SKIMOVES_ON) return; const k = skier, ski = mvSki(); if(k.tow){ MVJ.shown = null; return; }
  const show = ski && !zoneBusy && !SKATESPOT.play && !SKATESPOT.hook; if(show !== MVJ.shown){ MVJ.shown = show; MVJ.pad.classList.toggle('off', !show); const b = MVJ.pad.firstChild; b.textContent = 'JUMP'; b.setAttribute('aria-label', 'Jump: hold for a bigger one'); if(!show){ mvLift('touch', 0, true); mvLift('key', 0, true); } }
  if(ski && MVJ.hint < 11 && Math.hypot(k.v[0], k.v[2]) > 3){ MVJ.hint += dt; if(TOUCH && MVJ.hint > 5 && (!toast || clock > toast.until)) footSay('mvstop', 'Hold STOP in a turn to carve hard.'); }
}
const mvHint = () => mvSki() && !skier.tow && MVJ.hint > 0 && MVJ.hint < 11 ? 'Space: jump, hold: higher   S+A/D: carve hard' : '';
const MV_SAY = {grind:['Clean.', 'Smooth.', 'Still got it.'], air:['Stuck it.', 'That was a big one.'], round:['All the way round.']};
function mvSay(kind){ if(clock - MVJ.said < 40 || toast && clock < toast.until) return; MVJ.said = clock; const L = MV_SAY[kind], i = MVJ[kind] = (MVJ[kind] ?? -1) + 1; toast = {text:L[i % L.length], until:clock + 1.8}; }      // now and then, never one after another

// S while steering: the harder he steers, the more of it goes into the edges and the less into the plough. Kept up for a moment between two turns
function mvBrake(k, dt){
  if(!SKIMOVES_ON) return input.brake; const st = Math.abs(input.steer), sp = Math.hypot(k.v[0], k.v[2]), w = input.brake > .02 ? smooth(.2, .6, st) * smooth(3.5, 7, sp) : 0;
  k.link = w > .5 ? .2 : Math.max(0, (k.link || 0) - dt); const t = input.brake > .02 && k.link > 0 && st < .2 ? smooth(3.5, 7, sp) : w; k.carve = (k.carve || 0) + (t * input.brake - (k.carve || 0)) * Math.min(1, dt * 8); if(k.carve < .001) k.carve = 0; return input.brake * (1 - t);
}

function mvStep(k, dt){      // before each step of the skiing; true: he's on a rail and it has him
  if(k.railT > 0) k.railT -= dt; const on = mvLevel(); let rel = -1;
  if(on){ k.load = Math.min(MV.load, (k.load || 0) + dt); k.jWas = true; k.crouch = Math.max(k.crouch || 0, k.load / MV.load); } else k.crouch = k.crouch > .01 ? k.crouch * Math.exp(-dt * 22) : 0;
  if(MVJ.tap){ if(performance.now() - MVJ.tap.at < 250) rel = MVJ.tap.held; MVJ.tap = null; k.jWas = on; k.load = 0; } else if(!on && k.jWas){ rel = k.load; k.jWas = false; k.load = 0; }
  if(rel >= 0){ k.jv = mix(MV.hop, MV.full, clamp((rel - MV.tap) / (MV.load - MV.tap), 0, 1)); k.jbuf = MV.early; } else if(k.jbuf > 0) k.jbuf -= dt;
  if(k.grind) return mvGrind(k, dt);
  if(k.air > 0){ k.airT = k.air; k.turned = (k.turned || 0) + (k.spin || 0) * dt; } else if(k.airT){ if(k.airT > .5) (Math.abs(k.turned) > 5.2 ? mvSay('round') : k.airT > 1.6 ? mvSay('air') : k.slid && mvSay('grind')); k.airT = 0; k.turned = 0; k.slid = false; }
  if(k.pop >= 0){ k.pop += dt; if(k.air === 0){ k.pop = -1; k.easy = false; } } else if(k.air === 0) k.easy = false;
  if(mvRails(k, dt)) return true;
  if(!(k.air > 0)){ k.gn = normalAt(k.p[0], k.p[2]); if(k.jbuf > 0 && k.p[1] <= heightAt(k.p[0], k.p[2]) + .05) mvJump(k, k.gn, 1); }
  else if(k.jbuf > 0 && !(k.pop >= 0) && !k.easy && k.air < MV.late && k.gn) mvJump(k, k.gn, 1 - .35 * k.air / MV.late);
  return false;
}
function mvJump(k, n, w){      // off a lip that's already throwing him up it adds rather less, or he'd be over the trees
  const hv = Math.hypot(k.v[0], k.v[2]), lip = hv > 3 ? clamp(k.v[1] / hv - (heightAt(k.p[0] + k.v[0] / hv * 9, k.p[2] + k.v[2] / hv * 9) - heightAt(k.p[0], k.p[2])) / 9, 0, .8) : 0, vn = dot(k.v, n), v = k.jv * w / (1 + MV.lip * lip); if(vn < 0) k.v = madd(k.v, n, -vn); k.v = madd(k.v, n, v); k.air = Math.max(k.air, 1 / 240); k.pop = 0; k.popV = v; k.easy = true; k.jbuf = 0; k.squash = 0; k.spin = 0; k.turned = 0; }
const mvGully = k => CREEK && inCreek(k.p[0], k.p[2]) || POND && inPond(k.p[0], k.p[2]);
const mvIce = k => !k.sideOn && !mvGully(k) && (mvLevel() || k.jWas || !!MVJ.tap || k.jbuf > 0 || k.pop >= 0);      // a hop on the lake; not down in the gullies, whose walls the old step keeps
function mvSpin(k, hv, dt){      // in the air by his own jump or off a rail: turning as he steers, and for the last bit his skis come round to the way he's going, or right round backwards if that's nearer
  let w = -input.steer * (.6 + 5.6 * smooth(.25, .7, k.air)), q = 6;
  if(!(k.etaN > 0)){ k.etaN = 8; let t = .04; for(; t < .5; t += .06) if(k.p[1] + k.v[1] * t - G * t * t / 2 < heightAt(k.p[0] + k.v[0] * t, k.p[2] + k.v[2] * t)) break; k.eta = t; } k.etaN--; k.eta -= dt;
  if(hv > 1.5 && k.eta < .4){ const a = wrapA(k.yaw - Math.atan2(k.v[0], k.v[2])), e = Math.max(k.eta, .05), b = a + (k.spin || 0) * Math.min(e, .3) * .8; let m = Math.round(b / Math.PI); if(m % 2 && Math.abs(b - m * Math.PI) > .7) m += b > m * Math.PI ? 1 : -1; w = clamp((m * Math.PI - a) / e, -9, 9); q = 18; }
  k.spin = (k.spin || 0) + (w - (k.spin || 0)) * Math.min(1, dt * q); return k.spin;
}

// ---- Rails. s: metres along (on the flat) from the start, d: metres to the left of it
function mvRailList(){
  const S = SKIHILL.rails || [], M = MVR; if(M.src === S && M.n === S.length) return M.L; if(!SKIHILL.ready) return M.L; M.src = S; M.n = S.length;
  M.L = S.filter(r => r.pts?.length > 1).map(r => { const P = r.pts.map(p => [p[0], p[2], -p[1]]), C = [0], T = []; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for(let i = 0; i < P.length; i++){ x0 = Math.min(x0, P[i][0]); x1 = Math.max(x1, P[i][0]); z0 = Math.min(z0, P[i][2]); z1 = Math.max(z1, P[i][2]); if(i + 1 < P.length){ const a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1e-3, y = (b[1] - a[1]) / l, c = 1 / Math.hypot(1, y); C.push(C[i] + l); T.push({x:(b[0] - a[0]) / l, z:(b[2] - a[2]) / l, y, c}); } }
    return {r, P, C, T, len:C.at(-1), hw:(r.w || .1) / 2, box:[x0 - 4, x1 + 4, z0 - 4, z1 + 4]}; });
  return M.L;
}
function mvNear(R, x, z){ let b = null, bd = 1e9; for(let i = 0; i < R.T.length; i++){ const a = R.P[i], T = R.T[i], l = R.C[i + 1] - R.C[i], u = (x - a[0]) * T.x + (z - a[2]) * T.z, t = clamp(u, 0, l), d = Math.hypot(x - a[0] - T.x * t, z - a[2] - T.z * t); if(d < bd - 1e-6){ bd = d; b = {i, s:R.C[i] + t, d:(x - a[0]) * T.z - (z - a[2]) * T.x, over:i === 0 && u < 0 ? u : i === R.T.length - 1 && u > l ? u - l : 0, dist:d, top:a[1] + T.y * t}; } } return b; }
function mvAt(R, s){ let i = 0; while(i < R.T.length - 1 && s > R.C[i + 1]) i++; const T = R.T[i], t = clamp(s - R.C[i], 0, R.C[i + 1] - R.C[i]), a = R.P[i]; return {T, p:[a[0] + T.x * t, a[1] + T.y * t, a[2] + T.z * t]}; }
function mvRails(k, dt){
  const L = mvRailList(); for(const R of L){ const x = k.p[0], z = k.p[2]; if(x < R.box[0] || x > R.box[1] || z < R.box[2] || z > R.box[3]) continue;
    const q = mvNear(R, x, z), T = R.T[q.i], hv = Math.hypot(k.v[0], k.v[2]), al = k.v[0] * T.x + k.v[2] * T.z, sg = al < 0 ? -1 : 1, cs = hv > .5 ? Math.abs(al) / hv : 0, lat = Math.abs(q.d), dy = k.p[1] - q.top, fly = k.air > 0, vy = k.v[1] - al * T.y, off = R === k.railR && k.railT > 0, o = sg > 0 ? q.over : -q.over;      // o: how far before (-) or past (+) the piece's end he is, the way he's going
    if(!off && k.thru !== R && hv > 1.5 && cs > MV.cos && o <= 0){
      const near = -(R.hw + MV.r + .1), in0 = sg > 0 ? q.s : R.len - q.s; if(fly && o > near && lat < R.hw + MV.snap && dy < .1 && (in0 < .9 && cs > .85 ? dy > -MV.ride && vy < 3 : dy > -MV.up && vy < .7)) return mvGrindOn(k, R, q, sg);
      if(!fly && lat < R.hw + .5 && (dy > -.15 && o === 0 || o > near && in0 < .9 && cs > .85 && dy > -MV.ride)) return mvGrindOn(k, R, q, sg);
      if(fly && o > -2.5 && dy > 0 && dy < 3 && lat < R.hw + 1.4 && cs > .85){      // coming down close beside or over it: he's drawn in to it, unless he's steering away
        const tf = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * G * dy))) / G, vl = k.v[0] * T.z - k.v[2] * T.x, w = clamp(-q.d / Math.max(tf, .12), -2.4, 2.4), a = clamp(w - vl, -12 * dt, 12 * dt), away = -input.steer * sg * q.d > .25 * lat; if(!away && tf < .9){ k.v[0] += T.z * a; k.v[2] -= T.x * a; } }
    }
    if(!fly && hv < .6 && q.dist < R.hw + MV.r + .9 && dy < -.12 && input.throttle > .3 && Math.abs(input.steer) < .2) k.yaw = wrapA(k.yaw + clamp(wrapA(Math.atan2(T.x, T.z) + (T.y > 0 ? Math.PI : 0) - k.yaw), -2 * dt, 2 * dt));      // stopped against its side and pushing: he turns down along it, rather than leaning on it for ever
    if(fly && vy > 0 && dy + vy * vy / (2 * G) > -MV.up) continue;      // still on his way up, and high enough: a hop a bit late clears its end
    if(mvBlock(R, q, k.p, k.v, MV.r, k, dt)){ const g = heightAt(k.p[0], k.p[2]); if(k.p[1] < g) k.p[1] = g; if(k.down > 0) return false; } }
  return false;
}
// A rail from the side: he's turned along it. Its end, straight on and fast, is a fall; anything less goes round it. High ones he passes under; leaned on for a second he steps over (k: null for the sled)
function mvBlock(R, q, p, v, r, k, dt){
  if(!k && MVR.thru === R) return false;
  if(k && k.thru === R){ if(q.dist > R.hw + r + .15) k.thru = null; return false; } const m = R.hw + r; if(q.dist >= m || p[1] > q.top - .12) return false; if(q.top - heightAt(R.P[q.i][0], R.P[q.i][2]) > 1.9) return false;
  const T = R.T[q.i], sd = q.d < 0 ? -1 : 1; let nx = T.z * sd, nz = -T.x * sd, push = m - Math.abs(q.d);
  if(q.over){ const a = mvAt(R, q.s).p, dx = p[0] - a[0], dz = p[2] - a[2], l = Math.hypot(dx, dz), vn = l > 1e-3 ? (v[0] * dx + v[2] * dz) / l : 0; if(k && k.mode === 'ski' && vn < -HSK.tree && Math.abs(q.d) < R.hw + .14){ v[0] *= .4; v[2] *= .4; skiDown(clamp(-vn / 18, .3, .7)); k.thru = R; return true; }
    if(l > 1e-3){ nx = nx * .8 + dx / l; nz = nz * .8 + dz / l; const n = Math.hypot(nx, nz); nx /= n; nz /= n; } push = m - q.dist; }
  p[0] += nx * push; p[2] += nz * push; const vn = v[0] * nx + v[2] * nz; if(vn >= 0) return true; v[0] -= nx * vn * 1.05; v[2] -= nz * vn * 1.05; if(!k && Math.hypot(v[0], v[2]) < .8 && (Math.abs(input.throttle) > .3 || input.brake > .3)){ MVR.lean = (MVR.lean || 0) + dt; if(MVR.lean > 4){ MVR.lean = 0; MVR.thru = R; } } else if(!k && vn < -1) MVR.lean = 0;      // the sled wedged against one with the gas on: it climbs over
  if(!k){ if(vn < -3) landed = Math.max(landed, -vn * .7); return true; }
  if(k.mode === 'ski' && !q.over){ const sg = v[0] * T.x + v[2] * T.z < 0 ? -1 : 1, e = wrapA(Math.atan2(T.x * sg + nx * .15, T.z * sg + nz * .15) - k.yaw); if(Math.sin(k.yaw) * nx + Math.cos(k.yaw) * nz < .1) k.yaw = wrapA(k.yaw + clamp(e, -6 * dt - .25 * (vn < -1), 6 * dt + .25 * (vn < -1))); }
  if(Math.hypot(v[0], v[2]) < 1.2 && input.throttle > .3){ k.lean0 = (k.lean0 || 0) + dt; if(k.lean0 > .8){ k.lean0 = 0; k.thru = R; } } else k.lean0 = 0; return true;
}
function mvGrindOn(k, R, q, sg){
  const T = R.T[q.i], t = [T.x * T.c * sg, T.y * T.c * sg, T.z * T.c * sg], va = dot(k.v, t), hv = Math.hypot(k.v[0], k.v[2]), dn = Math.max(0, -(k.v[1] - va * t[1])), yr = Math.atan2(T.x * sg, T.z * sg), way = Math.cos(k.yaw - yr) < 0 ? -1 : 1, b = yr + (way < 0 ? Math.PI : 0), a = mvAt(R, q.s).p, v = Math.max(1.5, va + .5 * Math.max(0, hv - va));
  k.grind = {rail:R.r, R, s:q.s, s0:q.s, sg, way, base:b, turn:clamp(wrapA(k.yaw - b) / MV.yaw, -1, 1), side:0, bal:clamp(q.d * .6 * way * sg, -.5, .5), t:0, v, slow:0, off:sub(k.p, a)}; k.turned = 0; k.airT = 0; k.air = 0; k.pop = -1; k.easy = false; k.spin = 0; k.squash = Math.min(1, .35 + dn / 10); landed = Math.max(landed, 2.6 + dn * .3); k.last = null; return mvGrind(k, 1 / 240);
}
function mvGrind(k, dt){
  const g = k.grind, R = g.R, st = input.steer; g.t += dt; let {T, p} = mvAt(R, g.s); const mu = (MV.mu[R.r.kind] ?? .02) * (1 + .8 * Math.abs(g.turn)) + input.brake * .12;
  g.v += (-G * T.y * T.c * g.sg - mu * G * T.c - .0035 * g.v * g.v) * dt; g.slow = g.v < .9 ? g.slow + dt : 0; g.v = Math.max(g.v, .3);
  g.turn += clamp((Math.abs(st) > .2 ? -st : 0) - g.turn, -3.6 * dt, 3.6 * dt); g.side = g.turn > .5 ? 1 : g.turn < -.5 ? -1 : 0; g.bal += (clamp(-st * .7 + .2 * Math.sin(g.s * .9) + .1 * Math.sin(g.s * 2.3 + 1), -1, 1) - g.bal) * Math.min(1, dt * 3);
  g.s += g.sg * g.v * T.c * dt; const end = g.s <= 0 || g.s >= R.len; g.s = clamp(g.s, 0, R.len); ({T, p} = mvAt(R, g.s)); const t = [T.x * T.c * g.sg, T.y * T.c * g.sg, T.z * T.c * g.sg], l = [T.z * g.sg, 0, -T.x * g.sg], up = cross(t, l);
  g.base += wrapA(Math.atan2(T.x * g.sg, T.z * g.sg) + (g.way < 0 ? Math.PI : 0) - g.base) * Math.min(1, dt * 20); k.yaw = wrapA(g.base + g.turn * MV.yaw); k.un = norm(add(k.un || up, mul(sub(up, k.un || up), Math.min(1, dt * 18))));
  k.p = madd(p, g.off, Math.exp(-g.t * 16)); k.v = mul(t, g.v); k.air = 0; k.lean += (0 - k.lean) * Math.min(1, dt * 10); k.skid = 0; k.push = 0; k.carve = 0; k.stepBack = 0; k.phase = 0;
  const jump = k.jbuf > 0; if(!jump && !end && g.slow < .3) return true;
  k.grind = null; k.railR = R; k.railT = end && !jump ? .3 : .7; k.easy = true; k.air = 1 / 240; k.airT = k.air; k.turned = 0; k.slid = g.t > .7 && Math.abs(g.s - g.s0) > Math.min(5, R.len * .5); k.gn = null; k.etaN = 0;      // off it: the end, his own hop, or it has run out of speed under him
  if(jump || !end){ const free = sd => { const x = p[0] + l[0] * sd * 1.4 + k.v[0] * .4, z = p[2] + l[2] * sd * 1.4 + k.v[2] * .4; return hitList(x, z).every(o => Math.hypot(o.x - x, o.z - z) > o.r + .8); }; let sd = Math.abs(st) > .2 ? -Math.sign(st) : g.bal < 0 ? -1 : 1; if(!free(sd) && free(-sd)) sd = -sd;
    k.v = madd(k.v, l, sd * (jump ? 1.5 + Math.abs(st) * .8 : 1.4)); if(jump){ k.v = madd(k.v, up, k.jv); k.pop = 0; k.popV = k.jv; k.jbuf = 0; } else k.v = madd(k.v, up, .8); }
  return true;
}
function mvScrape(k, dt, one){      // snow and frost off the edges of his skis, down both sides of the rail
  const g = k.grind, L = [Math.cos(g.base), 0, -Math.sin(g.base)]; for(let i = (14 + g.v * 3.2) * (1 + Math.abs(g.turn)) * dt + Math.random(); i >= 1; i--){ const s = Math.random() < .5 ? -1 : 1, q = Math.random(), a = Math.random() - .6; one([L[0] * s * .08 + k.v[0] * .03 * a, .02, L[2] * s * .08 + k.v[2] * .03 * a], [L[0] * s * (.6 + 1.8 * q) + k.v[0] * (.3 + .4 * q), .5 + 1.6 * Math.random(), L[2] * s * (.6 + 1.8 * q) + k.v[2] * (.3 + .4 * q)], .16 + .26 * Math.random(), .5 + .6 * Math.random()); }
}
function mvSolid(){      // on foot and for the sled (and the quad): something to go round
  const L = mvRailList(); if(!L.length) return; const near = (R, p) => p[0] > R.box[0] && p[0] < R.box[1] && p[2] > R.box[2] && p[2] < R.box[3], k = skier, s = sled; if(MVR.thru && mvNear(MVR.thru, s.p[0], s.p[2]).dist > MVR.thru.hw + 2) MVR.thru = null;
  for(const R of L){ if(k.on && k.mode !== 'ski' && near(R, k.p) && mvBlock(R, mvNear(R, k.p[0], k.p[2]), k.p, k.v, .3, k, 1 / 240)) k.p[1] = heightAt(k.p[0], k.p[2]);
    if(near(R, s.p) && !(fall && fall.gag)){ const F = qrot(s.q, [0, 0, 1]); for(const e of [.8, -.8]){ const q = [s.p[0] + F[0] * e, s.p[1] - .3, s.p[2] + F[2] * e], a = q[0], c = q[2]; if(mvBlock(R, mvNear(R, a, c), q, s.v, .62, null, 1 / 240)){ s.p[0] += q[0] - a; s.p[2] += q[2] - c; } } } }
}
// ---- end of the ski hill

// ---- The yard: simple versions of the cabin and everything around it, from the cabin's own measurements (world.json boxes)
const LOG = [.45, .3, .19], LOG2 = [.38, .25, .15], SEAM = [.22, .15, .1], BOARD = [.34, .25, .18], SNOWW = [.93, .95, .99], WARM = [.9, .66, .38], WOOD = [.5, .37, .24], IRON = [.2, .2, .21], RUST = [.45, .24, .14];
// The cabin itself, measured from the HD scene (rig/cabin_ref/measurements.md; cabin's map, x east, y north, z up): round logs 0.224 m
// thick in 0.208 m courses, the side walls half a course up, every log running on past the corners to x -4.62 / 2.72, y +-2.72. The
// roof ridge runs east-west over y 0 at a pitch of 0.8 (38.7 degrees) down to the eaves at y +-2.52, then the front carries on at a
// shallow 0.14 over the porch to y -4.85; log gables east and west, the east one with the loft window. Thick snow on all of it.
const CAB = {xw:-4.31, xe:2.41, yf:-2.41, yb:2.41, r:.112, lh:.208, z0:-.28, top:2.6, endW:-4.62, endE:2.72, endY:2.72,
  ridge:4.616, slope:.8, brk:-2.52, porchY:-4.85, back:3.15, rx0:-5.13, rx1:3.23, board:.13, snow:.3};
const cabRoofZ = y => y > CAB.brk ? CAB.ridge - Math.abs(y) * CAB.slope : CAB.ridge + CAB.brk * CAB.slope - (CAB.brk - y) * .14;      // top of the boards
function buildCabin(m, B){
  const C = CAB, P = (x, y, z) => [x, z, -y], D = (x, y, z) => ({dir:[x, z, -y]}), r = C.r;
  const LOGHI = [.47, .31, .17], LOGLO = [.31, .19, .10], ENDS = [.64, .46, .27], DARK = [.22, .14, .08], MID = [.40, .26, .14], LIGHT = [.56, .39, .22],
    TEAL = [.20, .37, .41], GLASSW = [2.95, 2.70, 2.40], PIPE = [.40, .42, .44];
  // a log course on a wall: two faces, the upper one catching the light and the lower one in shade, so every course shows
  const courseX = (y, s, xa, xb, zc) => {      // wall along x at y, s = which way is out (-1 south, +1 north)
    const a = y + s * .55 * r, b = y + s * r;
    m.quad(P(xa, b, zc), P(xb, b, zc), P(xb, a, zc + r * .93), P(xa, a, zc + r * .93), LOGHI, D(0, s, .8));
    m.quad(P(xa, a, zc - r * .93), P(xb, a, zc - r * .93), P(xb, b, zc), P(xa, b, zc), LOGLO, D(0, s, -.8)); };
  const courseY = (x, s, ya, yb, zc) => {      // wall along y at x, s = -1 west, +1 east
    const a = x + s * .55 * r, b = x + s * r;
    m.quad(P(b, ya, zc), P(b, yb, zc), P(a, yb, zc + r * .93), P(a, ya, zc + r * .93), LOGHI, D(s, 0, .8));
    m.quad(P(a, ya, zc - r * .93), P(a, yb, zc - r * .93), P(b, yb, zc), P(b, ya, zc), LOGLO, D(s, 0, -.8)); };
  // the walls: a solid core, then the courses on the outside; the front and back walls' logs at z0 + k lh, the ends' half a course up
  B(C.xw - .06, C.yf - .06, C.z0 - .1, C.xe + .06, C.yb + .06, C.top, DARK);
  for(let z = C.z0; z < C.top + .01; z += C.lh){ courseX(C.yf, -1, C.endW, C.endE, z); courseX(C.yb, 1, C.endE, C.endW, z); }
  for(let z = C.z0 - C.lh / 2; z < C.top + .01; z += C.lh){ courseY(C.xw, -1, C.endY, -C.endY, z); courseY(C.xe, 1, -C.endY, C.endY, z); }
  // the gables: the end walls' logs carry on up under the roof, each course shorter
  for(const [x, s] of [[C.xw, -1], [C.xe, 1]]){
    B(x - .06, -2.2, C.top - .05, x + .06, 2.2, C.top + .1, DARK);
    m.quad(P(x + s * .02, -2.52, C.top - .05), P(x + s * .02, 2.52, C.top - .05), P(x + s * .02, 0, C.ridge - .2), P(x + s * .02, 0, C.ridge - .2), DARK, D(s, 0, 0));
    for(let z = C.top + C.lh / 2; z < C.ridge - .3; z += C.lh){ const hw = (C.ridge - .2 - z) / C.slope; if(hw < .25) break;
      if(s > 0 && z > 3.16 && z < 3.96){ if(hw > .53){ courseY(x, s, -hw, -.51, z); courseY(x, s, .51, hw, z); } } else courseY(x, s, -hw, hw, z); }
  }
  // the log ends past each corner: the end grain of every course, front and back walls' ends facing east-west, the end walls' facing north-south
  for(const [x, sx] of [[C.endW, -1], [C.endE, 1]]) for(const [y, sy] of [[C.yf, -1], [C.yb, 1]]){
    const xc = sx < 0 ? C.xw : C.xe, yc = y;
    B(Math.min(x, xc), yc - r * .9, C.z0 - r, Math.max(x, xc), yc + r * .9, C.top + r * .6, DARK);
    for(let z = C.z0; z < C.top + .01; z += C.lh) m.quad(P(x + sx * .004, yc - r * .85, z - r * .85), P(x + sx * .004, yc + r * .85, z - r * .85), P(x + sx * .004, yc + r * .85, z + r * .85), P(x + sx * .004, yc - r * .85, z + r * .85), ENDS, D(sx, 0, 0));
    const ye = sy * C.endY;
    B(xc - r * .9, Math.min(ye, yc), C.z0 - C.lh / 2 - r, xc + r * .9, Math.max(ye, yc), C.top + r * .6, DARK);
    for(let z = C.z0 - C.lh / 2; z < C.top + .01; z += C.lh) m.quad(P(xc - r * .85, ye + sy * .004, z - r * .85), P(xc + r * .85, ye + sy * .004, z - r * .85), P(xc + r * .85, ye + sy * .004, z + r * .85), P(xc - r * .85, ye + sy * .004, z + r * .85), ENDS, D(0, sy, 0));
  }
  // windows: a dark frame standing just proud of the logs, warm light through the panes, a cross bar, a sill with snow on it
  const winX = (xa, xb, y, s, za = 1.05, zb = 1.85) => { const f = .065, o = y + s * (r + .02);
    B(xa - f, Math.min(o, y), za - .02, xb + f, Math.max(o, y), zb + f, DARK);
    const g = y + s * (r + .025); m.quad(P(xa, g, za), P(xb, g, za), P(xb, g, zb), P(xa, g, zb), GLASSW, D(0, s, 0));
    const c = y + s * (r + .03), xm = (xa + xb) / 2, zm = (za + zb) / 2;
    m.quad(P(xm - .018, c, za), P(xm + .018, c, za), P(xm + .018, c, zb), P(xm - .018, c, zb), DARK, D(0, s, 0)); m.quad(P(xa, c, zm - .018), P(xb, c, zm - .018), P(xb, c, zm + .018), P(xa, c, zm + .018), DARK, D(0, s, 0));
    B(xa - f - .04, Math.min(y, y + s * (r + .09)), za - f - .02, xb + f + .04, Math.max(y, y + s * (r + .09)), za - .02, MID);
    B(xa - f, Math.min(y + s * r, y + s * (r + .1)), za - .02, xb + f, Math.max(y + s * r, y + s * (r + .1)), za + .03, SNOWW); };
  winX(-3.6, -2.9, C.yf, -1); winX(-1.7, -1.0, C.yf, -1); winX(-2.67, -2.05, C.yb, 1); winX(.15, .77, C.yb, 1);
  { const x = C.xe, o = x + r + .02, g = x + r + .025, c = x + r + .03, f = .065, za = 3.22, zb = 3.9;      // the loft window, high in the east gable
    B(x, -.48 - f, za - .02, o, .48 + f, zb + f, DARK); m.quad(P(g, -.48, za), P(g, .48, za), P(g, .48, zb), P(g, -.48, zb), GLASSW, D(1, 0, 0));
    m.quad(P(c, -.018, za), P(c, .018, za), P(c, .018, zb), P(c, -.018, zb), DARK, D(1, 0, 0)); m.quad(P(c, -.48, 3.542), P(c, .48, 3.542), P(c, .48, 3.578), P(c, -.48, 3.578), DARK, D(1, 0, 0));
    B(x, -.48 - f - .04, za - f - .02, x + r + .09, .48 + f + .04, za - .02, MID); }
  // the door: teal boards in a dark frame, a window in its top half, iron strap hinges on the west, a brass latch on the east
  { const y = C.yf, o = y - r - .02, d = y - r - .045;
    B(-.18, o, 0, .88, y, 2.08, DARK); B(-.1, d, .01, .8, y, 1.99, TEAL);
    m.quad(P(.58, d - .003, 1.33), P(.11, d - .003, 1.33), P(.11, d - .003, 1.81), P(.58, d - .003, 1.81), GLASSW, D(0, -1, 0));
    for(const z of [.5, 1.12]) m.quad(P(.45, d - .004, z), P(-.1, d - .004, z), P(-.1, d - .004, z + .055), P(.45, d - .004, z + .055), IRON, D(0, -1, 0));
    B(.69, d - .03, .88, .75, d, 1.06, [.79, .64, .31]); }
  // the porch: a plank floor out to y -4.6, five log posts holding a log beam under the porch roof, rails with balusters, two steps
  { const FR = -4.6, PY = -4.45, ft = -.04, beam = cabRoofZ(PY) - .22;
    B(-4.5, FR, -.1, 2.6, C.yf - .1, ft, MID); B(-4.45, FR - .02, -.42, 2.55, FR + .06, -.1, DARK);
    for(let i = 1; i < 12; i++){ const y = -2.75 - i * .185 + .17; m.quad(P(-4.5, y - .006, ft + .002), P(2.6, y - .006, ft + .002), P(2.6, y + .006, ft + .002), P(-4.5, y + .006, ft + .002), DARK, D(0, 0, 1)); }
    for(const x of [-4.35, -1.95, -.36, 1.08, 2.45]) m.cone(x, ft, -PY, .085, .085, beam - ft, 6, LOGLO, ENDS, Math.PI / 6);
    m.beam(P(-4.8, PY, beam + .05), P(2.9, PY, beam + .05), .18, .18, LOGLO);
    m.quad(P(-4.8, PY - .09, beam - .04), P(-4.8, PY + .09, beam - .04), P(-4.8, PY + .09, beam + .14), P(-4.8, PY - .09, beam + .14), ENDS, D(-1, 0, 0));
    m.quad(P(2.9, PY + .09, beam - .04), P(2.9, PY - .09, beam - .04), P(2.9, PY - .09, beam + .14), P(2.9, PY + .09, beam + .14), ENDS, D(1, 0, 0));
    const rail = (ax, ay, bx, by) => { const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / .16)), dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy), ox = -dy / l * .02, oy = dx / l * .02;
      for(const z of [.1, .72]) m.beam(P(ax, ay, z), P(bx, by, z), .07, .07, LIGHT);
      for(let i = 1; i < n; i++){ const x = ax + dx * i / n, y = ay + dy * i / n;
        for(const s of [1, -1]) m.quad(P(x - s * oy, y + s * ox, .1), P(x + s * oy, y - s * ox, .1), P(x + s * oy, y - s * ox, .72), P(x - s * oy, y + s * ox, .72), LIGHT, D(s * ox * 50, s * oy * 50, 0)); } };
    rail(-4.35, PY, -1.95, PY); rail(-1.95, PY, -.36, PY); rail(1.08, PY, 2.45, PY); rail(2.45, PY, 2.45, -2.6); rail(-4.35, PY, -4.35, -2.6);
    B(-.28, FR - .3, -.4, 1.0, FR - .02, -.15, MID); B(-.28, FR - .58, -.4, 1.0, FR - .3, -.27, MID);
    B(-.28, FR - .3, -.15, 1.0, FR - .17, -.11, SNOWW); B(-.28, FR - .58, -.27, 1.0, FR - .35, -.22, SNOWW);
    // the drift along the front of the porch (gap at the steps), and the three snowy shrubs beside it
    for(const [xa, xb] of [[-5.35, -.35], [1.07, 2.75]]) m.hexa([P(xa, -5.52, -.4), P(xb, -5.52, -.4), P(xb, -4.6, -.4), P(xa, -4.6, -.4), P(xa + .3, -5.3, -.2), P(xb - .3, -5.3, -.2), P(xb - .1, -4.66, -.02), P(xa + .1, -4.66, -.02)], SNOWW);
    for(const [cx, cy, rr, h] of [[-1.83, -5.49, .7, .5], [-1.33, -5.32, .5, .4], [-5.12, -5.4, .9, .6]]){ m.cone(cx, -.45, -cy, rr, rr * .8, h * .4, 7, [.16, .27, .24]); m.cone(cx, -.45 + h * .4, -cy, rr * .85, rr * .25, h * .6, 7, SUMMER ? [.2, .37, .16] : SNOWW, SUMMER ? [.24, .42, .18] : SNOWW); }
    // split wood stacked on the porch east of the door, snowshoes hung on the wall above it
    B(1.304, -3.11, ft, 2.424, -2.65, .76, DARK); for(let k = 0; k < 6; k++) for(let j = 0; j < 5; j++){ const x = 1.39 + k * .17 + (j % 2) * .08, z = ft + .09 + j * .155; if(x < 2.36) m.quad(P(x - .07, -3.115, z - .068), P(x + .07, -3.115, z - .068), P(x + .07, -3.115, z + .068), P(x - .07, -3.115, z + .068), ENDS, D(0, -1, 0)); }
    for(const s of [-1, 1]){ const x = 1.85 + s * .1, y = C.yf - r - .03; m.quad(P(x - .1, y, 1.0), P(x + .1, y, 1.0), P(x + .12, y, 1.88), P(x - .12, y, 1.88), [.66, .5, .32], D(0, -1, 0)); } }
  // the roof: boards in three planes (front slope, porch, back slope), fascia boards along the gables and the porch edge,
  // then the snow, a thick blanket on every plane with its rim rounded over the edges; icicles along the porch eave
  const edges = [[C.porchY, C.brk], [C.brk, 0], [0, C.back]];
  for(const [a, c] of edges){ const za = cabRoofZ(a), zc = cabRoofZ(c);
    m.hexa([P(C.rx0, a, za - C.board), P(C.rx1, a, za - C.board), P(C.rx1, c, zc - C.board), P(C.rx0, c, zc - C.board), P(C.rx0, a, za), P(C.rx1, a, za), P(C.rx1, c, zc), P(C.rx0, c, zc)], DARK);
    for(const x of [C.rx0 - .03, C.rx1 + .03]) m.hexa([P(x - .035, a, za - .2), P(x + .035, a, za - .2), P(x + .035, c, zc - .2), P(x - .035, c, zc - .2), P(x - .035, a, za + .03), P(x + .035, a, za + .03), P(x + .035, c, zc + .03), P(x - .035, c, zc + .03)], MID); }
  { const z = cabRoofZ(C.porchY); B(C.rx0 - .06, C.porchY - .05, z - .2, C.rx1 + .06, C.porchY + .02, z + .03, MID); }
  const sx0 = C.rx0 - .1, sx1 = C.rx1 + .1, sz = y => (y > C.brk ? C.ridge - Math.sqrt(y * y + .03) * C.slope + .12 : cabRoofZ(y)) + .01;
  const xs = [sx0, sx0 + .22, sx1 - .22, sx1], ys = [C.porchY - .12, C.porchY + .1, -3.7, C.brk, -1.2, -.25, 0, .25, 1.2, C.back - .1, C.back + .08], nx = xs.length - 1, ny = ys.length - 1;
  const SP = (i, j, up = true) => P(xs[i], ys[j], sz(ys[j]) - .01 + (up ? (i % nx ? 1 : .45) * (j % ny ? 1 : .45) * C.snow : -.02));
  for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++) m.quad(SP(i, j), SP(i + 1, j), SP(i + 1, j + 1), SP(i, j + 1), SNOWW, D(0, 0, 1));
  for(let j = 0; j < ny; j++) for(const i of [0, nx]) m.quad(SP(i, j, false), SP(i, j + 1, false), SP(i, j + 1), SP(i, j), SNOWW, D(i ? 1 : -1, 0, 0));
  for(let i = 0; i < nx; i++) for(const j of [0, ny]) m.quad(SP(i, j, false), SP(i + 1, j, false), SP(i + 1, j), SP(i, j), SNOWW, D(0, j ? 1 : -1, 0));
  if(!SUMMER){ const z = cabRoofZ(C.porchY) - .2; for(let i = 0; i < 26; i++){ const x = C.rx0 + .15 + i * (C.rx1 - C.rx0 - .3) / 25 + (hash(i, 3) - .5) * .12, l = .12 + hash(i, 7) * .2, y = C.porchY - .06;
    m.tri(P(x - .025, y, z), P(x + .025, y, z), P(x, y, z - l), [.86, .9, .95], D(0, -1, 0)); } }
  // the stovepipe, on the back slope above the hearth, with a collar where it comes through and a cap on top
  { const x = -.95, y = 1.7, zr = cabRoofZ(y), top = C.ridge + 1.15;
    m.cone(x, zr - .1, -y, .1, .1, top - zr + .1, 8, PIPE); m.cone(x, top - .95 , -y, .112, .112, .03, 8, IRON); m.cone(x, top - .5, -y, .112, .112, .03, 8, IRON);
    m.cone(x, top + .09, -y, .19, .02, .11, 8, PIPE); m.cone(x, zr + .05, -y, .2, .11, .2, 8, PIPE, SNOWW); }
}
function buildYard(){
  const m = new Mesh(), B = (x0, y0, z0, x1, y1, z1, col) => m.box(x0, z0, -y1, x1, z1, -y0, col);      // a box given on the cabin's map
  const bx = WJ.boxes, hit = (x0, y0, x1, y1) => BOXES.push([x0, -y1, x1, -y0]);
  // the cabin and its porch (buildCabin), and what you can hit of them: the walls with the log ends, the porch out to its steps
  buildCabin(m, B); { const [[ox0, oy0], [ox1, oy1]] = WJ.cabin.walls, [[px0, py0], [px1]] = WJ.cabin.porch; hit(ox0, oy0, ox1, oy1); hit(px0, py0, px1, bx['Door log wall'][0][1]); }
  // firewood stacked against the back wall, between the splitting block and the sled
  { const z0 = heightAt(-1.1, -2.8) - .05; B(-1.9, 2.58, z0, -.15, 3.04, .82, [.30, .21, .14]);      // in a rack: the split ends facing out, a post each side, a board on top
    for(let r = 0; r < 7; r++) for(let k = 0; k < 10; k++){ const x = -1.83 + k * .17 + (r % 2) * .06, z = z0 + .1 + r * .155; if(x > -.2) continue; m.quad([x - .075, z - .07, -3.045], [x + .075, z - .07, -3.045], [x + .075, z + .07, -3.045], [x - .075, z + .07, -3.045], r * 7 + k * 3 & 4 ? [.70, .55, .36] : [.60, .46, .29], {dir:[0, 0, -1]}); }
    for(const x of [-1.995, -.135]) B(x, 2.58, z0, x + .08, 3.06, .86, [.36, .23, .13]); B(-2.02, 2.56, .82, -.03, 3.1, .864, [.36, .23, .13]);
    B(-2.02, 2.554, .864, -.026, 3.1, .948, SNOWW); hit(-2.02, 2.5, -.03, 3.12); }
  // fence: split rails running east from the porch corner, out toward the road
  { const f = bx.Fence, A = [f[0][0], f[0][1]], Bp = [f[1][0], f[1][1]], at = t => [mix(A[0], Bp[0], t), mix(A[1], Bp[1], t)], gy = p => heightAt(p[0], -p[1]);
    for(let k = 0; k <= 4; k++){ const p = at(k / 4), g = gy(p); B(p[0] - .07, p[1] - .07, g - .3, p[0] + .07, p[1] + .07, g + .95, LOG2); B(p[0] - .08, p[1] - .08, g + .95, p[0] + .08, p[1] + .08, g + 1.0, SNOWW);
      if(k < 4){ const q = at((k + .5) / 4); BOXES.push([q[0] - 1.3, -q[1] - .3, q[0] + 1.3, -q[1] + .3]); } }
    for(const h of [.35, .72]) m.beam([A[0], gy(A) + h, -A[1]], [Bp[0], gy(Bp) + h, -Bp[1]], .1, .1, LOG); }
  // fire pit: an old crusher cone, rusty steel, wider at the bottom, with char inside
  { const f = bx['Fire pit'], cx = (f[0][0] + f[1][0]) / 2, cy = (f[0][1] + f[1][1]) / 2, r = (f[1][0] - f[0][0]) / 2;
    m.cone(cx, f[0][2], -cy, r, r * .66, f[1][2] - f[0][2], 12, RUST, [.1, .09, .08]); hit(cx - r, cy - r, cx + r, cy + r); }
  for(const [name, [a, b]] of Object.entries(bx)){
    if(/^Bench \d( leg \d)?$/.test(name)) B(a[0], a[1], a[2], b[0], b[1], b[2], name.includes('leg') ? LOG2 : LOG);
    else if(/^Bench \d snow$/.test(name)) B(a[0], a[1], a[2], b[0], b[1], b[2], SNOWW);
    if(/^Bench \d$/.test(name)) hit(a[0], a[1], b[0], b[1]);
  }
  { const s = bx['Splitting block'], cx = (s[0][0] + s[1][0]) / 2, cy = (s[0][1] + s[1][1]) / 2; m.cone(cx, s[0][2], -cy, .3, .28, .75, 8, LOG2, [.7, .58, .42]); m.cone(cx, s[0][2] + .75, -cy, .28, .25, .06, 8, SNOWW, SNOWW); hit(cx - .3, cy - .3, cx + .3, cy + .3); }
  // the outhouse and the mailbox down at the road end of the path
  { const [a, b] = bx.Outhouse, x0 = a[0] + .35, x1 = b[0] - .35, y0 = a[1] + .35, y1 = b[1] - .35;
    B(x0, y0, a[2], x1, y1, b[2] - .35, BOARD); B((x0 + x1) / 2 - .4, y0 - .03, a[2] + .3, (x0 + x1) / 2 + .4, y0, b[2] - .55, [.20, .37, .41]);      // its teal door faces south, as in the HD scene
    m.hexa([[x0 - .25, b[2] - .2, -y0 + .25], [x1 + .25, b[2] - .45, -y0 + .25], [x1 + .25, b[2] - .45, -y1 - .25], [x0 - .25, b[2] - .2, -y1 - .25], [x0 - .25, b[2] + .05, -y0 + .25], [x1 + .25, b[2] - .2, -y0 + .25], [x1 + .25, b[2] - .2, -y1 - .25], [x0 - .25, b[2] + .05, -y1 - .25]], SUMMER ? [.3, .27, .25] : SNOWW);
    hit(x0, y0, x1, y1); }
  { const [a, b] = bx.Mailbox, cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2; B(cx - .05, cy - .05, a[2], cx + .05, cy + .05, b[2] - .25, LOG2); B(a[0], a[1], b[2] - .25, b[0], b[1], b[2] - .02, [.22, .42, .46]); B(a[0], a[1] + .02, b[2] - .04, b[0], b[1] - .02, b[2] + .03, SNOWW); }
  // orange markers along the trail up to the lookout, about every 70 m, on alternate sides
  { const p = VJ.routes.trail_to_lookout.points; let run = 0, side = 1;
    for(let i = 1; i < p.length; i++){ run += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if(run < 70) continue; run = 0; side = -side;
      const dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dy) || 1, o = VJ.routes.trail_to_lookout.width / 2 + 1.45, x = p[i][0] - dy / l * o * side, y = p[i][1] + dx / l * o * side, g = heightAt(x, -y);
      B(x - .05, y - .05, g - .3, x + .05, y + .05, g + 1.4, [.95, .45, .1]); B(x - .07, y - .07, g + 1.15, x + .07, y + .07, g + 1.3, [.95, .9, .8]); } }
  buildLookout(m, B, bx);
  return m.upload();
}
// the fire lookout on the summit: four braced legs up to a deck, a cab with windows all round, a snowy hip roof, stairs inside
function buildLookout(m, B, bx){
  // world.json has the tower at the HD scene's summit height; this valley's mountains are lower, so every lookout part moves down
  // with the ground (its base sits 1.57 m above the summit there)
  { const t0 = bx['Lookout tower'], dz = heightAt((t0[0][0] + t0[1][0]) / 2, -(t0[0][1] + t0[1][1]) / 2) + 1.57 - t0[0][2];
    bx = Object.fromEntries(Object.entries(bx).map(([k, v]) => [k, k.startsWith('Lookout') ? v.map(q => [q[0], q[1], q[2] + dz]) : v])); }
  const t = bx['Lookout tower'], c = bx['Lookout cab'], cx = (t[0][0] + t[1][0]) / 2, cy = (t[0][1] + t[1][1]) / 2, top = t[1][2];
  const hb = (t[1][0] - t[0][0]) / 2 - .2, ht = (c[1][0] - c[0][0]) / 2 - .5, P = (x, y, z) => [cx + x, z, -(cy + y)], g = (x, y) => heightAt(cx + x, -(cy + y)) - .5;
  const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]], g0 = Math.min(...legs.map(([sx, sy]) => g(sx * hb, sy * hb))), wAt = z => mix(hb, ht, clamp((z - g0) / (top - g0), 0, 1));
  for(const [sx, sy] of legs) m.beam(P(sx * hb, sy * hb, g(sx * hb, sy * hb)), P(sx * ht, sy * ht, top), .28, .28, LOG2);
  const lv = [g0 + .8, mix(g0, top, .5), top - .2];
  for(let e = 0; e < 4; e++){ const [ax, ay] = legs[e], [bx2, by2] = legs[(e + 1) % 4];
    for(const z of lv) m.beam(P(ax * wAt(z), ay * wAt(z), z), P(bx2 * wAt(z), by2 * wAt(z), z), .14, .14, LOG);
    for(let k = 0; k < 2; k++){ const z0 = lv[k], z1 = lv[k + 1]; m.beam(P(ax * wAt(z0), ay * wAt(z0), z0), P(bx2 * wAt(z1), by2 * wAt(z1), z1), .1, .1, LOG); m.beam(P(bx2 * wAt(z0), by2 * wAt(z0), z0), P(ax * wAt(z1), ay * wAt(z1), z1), .1, .1, LOG); } }
  // stairs: two flights up the inside to a landing, then on to the deck
  const L = bx['Lookout landing'], lz = L[0][2]; m.beam(P(-2.6, -.6, g0 + .3), P(1.6, -.6, lz), .8, .1, WOOD); B(L[0][0] - .2, L[0][1] - .2, lz - .08, L[1][0] + .2, L[1][1] + .2, lz + .02, WOOD);
  m.beam(P(1.6, .3, lz), P(-1.6, .3, top), .8, .1, WOOD);
  // the deck, its railing, the cab and the roof
  const dk = (c[1][0] - c[0][0]) / 2, z0 = top; B(cx - dk, cy - dk, z0 - .2, cx + dk, cy + dk, z0, WOOD); B(cx - dk, cy - dk, z0, cx + dk, cy + dk, z0 + .07, SNOWW);
  for(const [sx, sy] of legs) B(cx + sx * dk - .07 * (1 + sx), cy + sy * dk - .07 * (1 + sy), z0, cx + sx * dk + .07 * (1 - sx), cy + sy * dk + .07 * (1 - sy), z0 + 1.05, LOG2);
  for(const [x0, y0, x1, y1] of [[-dk, -dk, dk, -dk + .08], [-dk, dk - .08, dk, dk], [-dk, -dk, -dk + .08, dk], [dk - .08, -dk, dk, dk]]) B(cx + x0, cy + y0, z0 + .95, cx + x1, cy + y1, z0 + 1.05, LOG);
  const cw = dk - .75, wz = z0 + 2.4; B(cx - cw, cy - cw, z0, cx + cw, cy + cw, z0 + 1.0, BOARD); B(cx - cw + .05, cy - cw + .05, z0 + 1.0, cx + cw - .05, cy + cw - .05, wz, [6.27, 6.33, 6.4]);      // TOD: +6, lit by the lookout's lamp
  for(const s1 of [-1, 0, 1]) for(const s2 of [-1, 1]){ B(cx + s1 * cw - .06, cy + s2 * cw - .06, z0 + 1, cx + s1 * cw + .06, cy + s2 * cw + .06, wz, BOARD); B(cx + s2 * cw - .06, cy + s1 * cw - .06, z0 + 1, cx + s2 * cw + .06, cy + s1 * cw + .06, wz, BOARD); }
  // as the rebuilt tower: a green door at the west end of the north wall; on the east side two shutters still down for the winter and
  // the south one propped up; the south side's are off, so its windows stay clear
  { const GREEN = [.2, .42, .26], f = cw / 2.15, sh = cw * 2 / 3;
    B(cx - 1.8 * f, cy + cw - .02, z0 + .02, cx - 1.02 * f, cy + cw + .09, z0 + 2.03, GREEN);
    for(const i of [0, 1]) B(cx + cw - .02, cy + cw - sh * (i + 1) + .03, z0 + 1.05, cx + cw + .07, cy + cw - sh * i - .03, wz - .04, GREEN);
    B(cx + cw, cy - cw + .03, wz - .14, cx + cw + 1.3, cy - cw + sh - .03, wz - .06, GREEN); B(cx + cw + .1, cy - cw + .15, wz - .06, cx + cw + 1.2, cy - cw + sh - .15, wz - .01, SNOWW); }
  const ro = dk - .1, apex = P(0, 0, c[1][2]);
  for(let e = 0; e < 4; e++){ const [ax, ay] = legs[e], [bx2, by2] = legs[(e + 1) % 4];
    m.tri(P(ax * ro, ay * ro, wz), P(bx2 * ro, by2 * ro, wz), apex, SUMMER ? [.3, .27, .25] : SNOWW, P(0, 0, wz - 9)); m.tri(P(ax * ro, ay * ro, wz - .02), apex, P(bx2 * ro, by2 * ro, wz - .02), BOARD, P(0, 0, wz + 9)); }
  // a radio mast beside it
  { const M = bx['Lookout mast'], mx = (M[0][0] + M[1][0]) / 2, my = (M[0][1] + M[1][1]) / 2; m.beam([mx, heightAt(mx, -my) - .3, -my], [mx, M[1][2], -my], .12, .12, [.55, .55, .57]); }
  for(const [sx, sy] of legs){ const x = cx + sx * hb, y = cy + sy * hb; BOXES.push([x - .5, -y - .5, x + .5, -y + .5]); }
}

// ---- Drawing the valley: which chunks, at what detail, and the trees near you. A few new pieces are made each frame at most.
function frustum(VP){ const r = i => [VP[i], VP[4 + i], VP[8 + i], VP[12 + i]], a = r(0), b = r(1), w = r(3);
  return [[w[0] + a[0], w[1] + a[1], w[2] + a[2], w[3] + a[3]], [w[0] - a[0], w[1] - a[1], w[2] - a[2], w[3] - a[3]], [w[0] + b[0], w[1] + b[1], w[2] + b[2], w[3] + b[3]], [w[0] - b[0], w[1] - b[1], w[2] - b[2], w[3] - b[3]]].map(p => { const l = Math.hypot(p[0], p[1], p[2]); return p.map(v => v / l); }); }
let budget = 0;
function planChunks(VP, eye){
  const planes = frustum(VP), drawn = [];
  for(const ch of CHUNKS){
    const dx = Math.max(ch.x0 - eye[0], 0, eye[0] - ch.x1), dz = Math.max(ch.z0 - eye[2], 0, eye[2] - ch.z1), d = Math.hypot(dx, dz);
    let want = 0; while(d > LOD_FAR[want]) want++; if(ch.hill && want < 3 && d < HILL_FAR) want = 0;
    for(const s of [0, 1, 2]) if(s < want && ch.lods[LODS[s]] && d > LOD_FAR[s] * 1.4) dropLod(ch, LODS[s]);
    if(d < TREE_R + 60 && !ch.cards && budget > 0){ buildCards(ch); budget--; } else if(d > TREE_R + 400 && ch.cards) dropCards(ch);
    if(!planes.every(p => p[0] * ch.cx + p[1] * ch.ymid + p[2] * ch.cz + p[3] > -ch.r)) continue;
    let L = ch.lods[LODS[want]]; if(!L && budget > 0){ L = buildChunk(ch, LODS[want]); budget--; }
    if(!L) for(let s = want; s < 4 && !L; s++) L = ch.lods[LODS[s]];
    if(ch.hill && want === 0 && L === ch.lods[1]) L = hillPlan(ch, L, eye);
    drawn.push({ch, L, near:want <= 1, d});
  }
  return drawn;
}

// ---- The snowmobile: an old red sled like the one under the tarp out back, and you on it in your green jacket and black toque
const RED = [.72, .15, .1], RED2 = [.55, .1, .07], BLACK = [.06, .06, .07], TRACKC = [.09, .09, .1], CHROME = [.62, .63, .66], SMOKE = [.22, .2, .18];
function buildSled(){
  const body = new Mesh(), skiL = new Mesh(), skiR = new Mesh(), bars = new Mesh();
  body.hexa([[-.46, -.12, -.05], [.46, -.12, -.05], [.3, -.02, 1.22], [-.3, -.02, 1.22], [-.48, .2, .3], [.48, .2, .3], [.3, .2, 1.25], [-.3, .2, 1.25]], RED2);      // belly pan
  body.hexa([[-.48, .2, .28], [.48, .2, .28], [.3, .2, 1.25], [-.3, .2, 1.25], [-.42, .56, .34], [.42, .56, .34], [.22, .26, 1.22], [-.22, .26, 1.22]], RED);      // hood
  body.hexa([[-.18, .26, 1.2], [.18, .26, 1.2], [.18, .26, 1.27], [-.18, .26, 1.27], [-.15, .33, 1.18], [.15, .33, 1.18], [.15, .32, 1.24], [-.15, .32, 1.24]], [.95, .9, .7]);      // headlight
  body.hexa([[-.36, .55, .32], [.36, .55, .32], [.36, .58, .36], [-.36, .58, .36], [-.3, .95, .1], [.3, .95, .1], [.3, .97, .14], [-.3, .97, .14]], SMOKE);      // windshield
  body.box(-.42, -.18, -1.4, .42, .2, .3, RED);      // tunnel
  body.box(-.3, .2, -1.25, .3, .44, .05, BLACK);      // seat
  body.box(-.27, .44, -1.2, .27, .47, -.0, [.12, .11, .11]);
  body.box(-.3, -.05, -1.62, .3, .26, -1.4, BLACK, null, p => [p[0], p[1], p[2] + (p[1] - .2) * -.25]);      // snow flap
  body.box(-.25, -.46, -1.38, .25, -.16, .2, TRACKC);      // track
  for(let z = -1.3; z < .2; z += .2) body.box(-.26, -.48, z, .26, -.44, z + .08, [.16, .16, .17]);      // lugs
  for(const s of [-1, 1]){ body.box(s * .42 - .04, .02, -.5, s * .42 + .04 * s * 0 + .04, .06, .3, CHROME); body.box(s * .5 - .1, .0, -.2, s * .5 + .1, .03, .2, BLACK); }      // footrests
  return finishSled(body, skiL, skiR, bars);
}
// you: jeans, the dark green puffy jacket, black gloves and toque. dy, dz move you to fit the sled you're on
function buildRider(dy = 0, dz = 0, feet = null){
  const body = new Mesh();
  const JEANS = [.16, .2, .3], JACKET = [.12, .26, .15], SKIN = [.85, .66, .52];
  for(const s of [-1, 1]){
    body.beam([s * .2, .52, -.72], [s * .26, .58, -.15], .19, .2, JEANS);
    if(feet){ body.beam([s * .26, .58, -.15], [s * .3, feet[0] + .1, feet[1]], .16, .17, JEANS); body.box(s * .3 - .08, feet[0], feet[1] - .14, s * .3 + .08, feet[0] + .12, feet[1] + .1, BLACK); }
    else { body.beam([s * .26, .58, -.15], [s * .3, .14, .02], .16, .17, JEANS); body.box(s * .3 - .08, .02, -.06, s * .3 + .08, .14, .18, BLACK); }
    body.beam([s * .26, 1.12, -.62], [s * .34, .92, -.28], .14, .15, JACKET); body.beam([s * .34, .92, -.28], [s * .38, .86, .04], .12, .12, JACKET);
  }
  body.hexa([[-.25, .5, -.84], [.25, .5, -.84], [.25, .5, -.5], [-.25, .5, -.5], [-.24, 1.18, -.72], [.24, 1.18, -.72], [.24, 1.18, -.42], [-.24, 1.18, -.42]], JACKET);      // torso, leaning forward
  body.box(-.13, 1.13, -.68, .13, 1.24, -.44, JACKET);      // collar
  body.box(-.11, 1.22, -.68, .11, 1.44, -.46, SKIN);
  body.hexa([[-.13, 1.36, -.7], [.13, 1.36, -.7], [.13, 1.36, -.44], [-.13, 1.36, -.44], [-.1, 1.54, -.66], [.1, 1.54, -.66], [.1, 1.54, -.48], [-.1, 1.54, -.48]], [.05, .05, .055]);      // toque
  for(let i = 0; i < body.d.length; i += 9){ body.d[i + 1] += dy; body.d[i + 2] += dz; }
  return body.upload();
}
function finishSled(body, skiL, skiR, bars){
  // skis, each on its own spindle so they can steer and ride the bumps
  for(const [m, s] of [[skiL, -1], [skiR, 1]]){
    m.box(-.07, -.06, -.55, .07, -.02, .5, BLACK); m.box(-.07, -.06, .5, .07, -.02, .72, BLACK, null, p => [p[0], p[1] + (p[2] - .5) * .9, p[2]]);
    m.box(-.03, -.02, -.12, .03, .06, .12, CHROME); m.beam([0, .05, 0], [-s * .16, .36, -.1], .06, .06, CHROME);
  }
  bars.box(-.42, -.02, -.02, .42, .02, .02, CHROME); bars.box(-.07, -.12, -.05, .07, .0, .05, BLACK);
  for(const s of [-1, 1]) bars.box(s * .42 - .06, -.03, -.03, s * .42 + .06, .03, .03, BLACK);
  return {body:body.upload(), skiL:skiL.upload(), skiR:skiR.upload(), bars:bars.upload()};
}

// ---- The ride: a rigid body on six springs (two skis, four along the track), with snow friction ---------------------
// Axes on the sled: y up, z forward, so +x is the rider's LEFT. Steering right turns the skis toward -x.
// Soft, long-travel springs (about 30 cm before the body touches down) that firm up near the end of their stroke, with more damping
// on the rebound than on the bump, so a landing sinks in and settles instead of slamming the hull into the snow and bouncing back
const G = 9.81, MASS = 260, INERTIA = [210, 220, 95], REST = .54, WHEELBASE = 1.3, REBOUND = 1.7, POWDER_SINK = .1;
const CONTACTS = [{o:[-.36, -.12, .975], ski:-1, k:1750, c:240}, {o:[.36, -.12, .975], ski:1, k:1750, c:240},
  {o:[-.2, -.12, .1], k:2000, c:270}, {o:[.2, -.12, .1], k:2000, c:270}, {o:[-.2, -.12, -.85], k:2000, c:270}, {o:[.2, -.12, -.85], k:2000, c:270}];
// The solid shape of the sled and rider: these points can't go into the snow. They take over when you land badly or roll,
// pushing straight out of the snow with strong damping, so a crash slides and settles instead of bouncing.
const HULL = [[-.4, -.14, 1.45], [.4, -.14, 1.45], [-.3, -.14, -1.05], [.3, -.14, -1.05], [-.58, .05, .55], [.58, .05, .55],
  [-.5, .45, .55], [.5, .45, .55], [-.3, .35, -1.05], [.3, .35, -1.05], [0, .83, .45], [-.42, .94, -.37], [.42, .94, -.37], [0, 1.35, -.33]]
const GRIP = {[POWDER]:[.75, .07], [TRAIL]:[.95, .028], [ICE]:[.16, .012], [WATER]:[.3, .35]}, GRIP_DRIFT = [.5, .03];      // friction, and how hard the snow drags; GRIP_DRIFT: a frozen creek's drifted ice
const sled = {p:[0, 0, 0], v:[0, 0, 0], q:[0, 0, 0, 1], w:[0, 0, 0], steer:0, lean:0, rpm:1600, comp:CONTACTS.map(() => 0), ground:0, hull:0, air:0, rev:false, upsideDown:0, speed:0, fwd:0, last:null};
function placeAt(x, z, dx, dz){
  sled.p = [x, heightAt(x, z) + .55, z]; sled.v = [0, 0, 0]; sled.w = [0, 0, 0];
  sled.q = qaxis([0, 1, 0], Math.atan2(dx, dz)); sled.rev = false; sled.air = 0; sled.upsideDown = 0; sled.last = null; sled.lean = 0; endFall(); if(QUAD) quadReset();
}
function placeOnTrail(i){ const p = TRAILPTS[i], f = dot([p.dx, 0, p.dz], qrot(sled.q, [0, 0, 1])) < 0 ? -1 : 1; placeAt(p.x, p.z, p.dx * f, p.dz * f); }      // facing the way you were going
// You start out front of the cabin, beside the path down from the porch steps, facing away down toward the road (cabin's map: x east, y north)
const START = {at:[.6, -14], facing:[0, -1]};
function placeAtStart(){ AT[startAt](); }      // where: the AT table, by the cabin's question further down
const input = {throttle:0, brake:0, steer:0};
const blowOff = v => 1.4 * Math.asinh(v / 1.4);      // a shock's valves open on a hard hit: damping eases off above about 1.4 m/s, so a big landing doesn't spike
let landed = 0;      // how hard the last landing was, for the thump
function step(dt){
  if(fall && fall.gag) return;      // a crash gag has you: the sled stays where it stopped
  const s = sled, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]);
  let force = [0, -G * MASS, 0], torque = [0, 0, 0], ground = 0, skiGrip = 0, fwdSpeed = 0, hull = 0, gm = 0;
  const vf0 = dot(s.v, F), speed = Math.hypot(s.v[0], s.v[2]);
  // steering: the skis turn less the faster you go
  const target = -input.steer * .5 / (1 + speed / 9);
  s.steer += (target - s.steer) * Math.min(1, dt * 12);
  // forward or reverse: holding brake when stopped puts it in reverse, throttle takes it out again
  if(input.brake > .5 && Math.abs(vf0) < .6 && input.throttle < .1) s.revTimer = (s.revTimer || 0) + dt; else s.revTimer = 0;
  // throttle always takes it out of reverse, even while still rolling back: the track then pulls against the roll, stops you and drives you forward
  if(s.revTimer > .4) s.rev = true; if(input.throttle > .1) s.rev = false;
  // full pull while going backwards or slowly; above that the engine's power runs out as speed builds
  const drive = s.rev ? -input.brake * 700 : input.throttle * Math.min(2300, 31000 / Math.max(1, vf0));      // about half again the top speed it had
  // rolling back without reverse picked: the brake holds; in reverse, letting go of the key lets the track drag you to a stop
  const braking = s.rev ? (input.brake ? 0 : .35) : input.brake;
  for(let n = 0; n < CONTACTS.length; n++){
    const c = CONTACTS[n], a = add(add(add(s.p, mul(R, c.o[0])), mul(U, c.o[1])), mul(F, c.o[2])), sf = SUMMER ? wetSurface(a[0], a[2]) : surfaceAt(a[0], a[2]), h = heightAt(a[0], a[2]) - (sf === POWDER ? POWDER_SINK : sf === WATER ? .55 : 0);      // powder gives under you; water lets you right in
    const ng = normalAt(a[0], a[2]), up = dot(U, ng);      // springs only work when the sled is roughly on its bottom
    if(up < .35){ s.comp[n] = 0; continue; }
    const dist = (a[1] - h) / U[1]; s.comp[n] = Math.max(0, REST - dist); if(dist >= REST) continue;
    ground++; gm = Math.max(gm, Math.hypot(ng[0], ng[2]) / ng[1]); const x = Math.min(REST - dist, REST), r = sub(a, s.p), vc = add(s.v, cross(s.w, r)), vn = dot(vc, U);
    const fs = Math.max(0, c.k * x * (1 + 2.2 * (x / REST) ** 2) - c.c * vn * (vn > 0 ? REBOUND : 1)) * smooth(.35, .7, up);
    const [mu, drag] = sf === ICE && FZ && iceAt(a[0], a[2]) > -1e8 ? GRIP_DRIFT : GRIP[sf];
    const dirF = c.ski ? add(mul(F, Math.cos(s.steer)), mul(R, Math.sin(s.steer))) : F;
    const fwd = norm(sub(dirF, mul(ng, dot(dirF, ng)))), side = cross(ng, fwd), vf = dot(vc, fwd), vs = dot(vc, side);
    let lat = -vs * (c.ski ? 2600 : 1700), lim = mu * fs * (c.ski ? 1.1 : 1); lat = clamp(lat, -lim, lim);
    let lon = -fs * drag * vf / (Math.abs(vf) + .4) - vf * 3;
    if(c.ski) skiGrip += mu * .5;
    else { lon += drive / 4; if(braking) lon -= clamp(vf * 900, -mu * fs * braking, mu * fs * braking); lon = clamp(lon, -mu * fs * 1.3, mu * fs * 1.3); fwdSpeed += vf / 4; }
    const f = add(add(mul(U, fs), mul(side, lat)), mul(fwd, lon));
    force = add(force, f); torque = add(torque, cross(r, f));
  }
  // the snow under the hull is a deep cushion: a big landing pushes the sled in up to 25 cm before it firms up
  for(const o of HULL){      // the solid body against the snow
    const a = add(add(add(s.p, mul(R, o[0])), mul(U, o[1])), mul(F, o[2])), sfh = SUMMER ? wetSurface(a[0], a[2]) : surfaceAt(a[0], a[2]), soft = sfh === POWDER || sfh === WATER, h = heightAt(a[0], a[2]) - (sfh === WATER ? .7 : soft ? POWDER_SINK * 1.5 : 0); if(a[1] >= h) continue;
    hull++; const ng = normalAt(a[0], a[2]), depth = (h - a[1]) * ng[1], r = sub(a, s.p), vc = add(s.v, cross(s.w, r)), vn = dot(vc, ng);
    const dc = Math.min(depth, .6), fn = Math.max(0, (soft ? 6000 : 9000) * dc + 60000 * Math.max(0, dc - .25) ** 1.5 * 10 - 2200 * blowOff(vn)), vt = sub(vc, mul(ng, vn)), vtl = len(vt), ft = vtl > 1e-4 ? mul(vt, -Math.min(1400 * vtl, .55 * fn) / vtl) : [0, 0, 0];
    const f = add(mul(ng, fn), ft); force = add(force, f); torque = add(torque, cross(r, f));
    if(vn < -4) landed = Math.max(landed, -vn * .7);
  }
  // the skis' grip turns the sled about as much as their angle says it should, but never more than the snow can hold
  const wU = dot(s.w, U);
  if(skiGrip > 0 && ground >= 3){
    const vf = fwdSpeed || vf0, cap = skiGrip * G * 1.9 / Math.max(Math.abs(vf), 1), want = clamp(vf * Math.tan(s.steer) / WHEELBASE, -cap, cap);
    torque = madd(torque, U, clamp((want - wU) * INERTIA[1] * 10, -2600, 2600) * Math.min(1, skiGrip / .5));
  }
  // the rider leans into the turn (toward +x, his left, is positive): with the steering as he turns in, then with how hard the turn pulls.
  // His weight moved to the inside rolls the sled that way, against the turn trying to tip it over the outside
  if(ground >= 2){ const pull = dot(cross(s.w, s.v), R) / 6; s.leanWant = clamp(Math.abs(pull) > Math.abs(input.steer) * .8 ? pull : -input.steer * .8 * Math.min(1, s.speed / 6), -1, 1); } else s.leanWant = 0;      // standing still he only turns the bars
  s.lean += ((s.leanWant || 0) - s.lean) * Math.min(1, dt * 5);
  if(ground >= 2) torque = madd(torque, F, -s.lean * (s.leanK ?? 320));
  // a sway bar between the skis: on the ground the soft springs mustn't let it rock side to side
  if(ground >= 3){ const ng = normalAt(s.p[0], s.p[2]); torque = madd(torque, F, -dot(R, ng) * 1100); torque = madd(torque, F, -dot(s.w, F) * 160); }
  force = madd(force, s.v, -.5 * len(s.v));      // air
  if(!ground && !hull){      // in the air: throttle lifts the nose (the track's spin), brake drops it; steering leans you a little
    torque = add(torque, mul(R, (input.brake - input.throttle) * 70)); torque = add(torque, mul(F, input.steer * 90)); s.air += dt;
    // the spinning track steadies it like a gyro and the air pushes on it: the nose tends to follow the arc of the jump, so a clean
    // jump lands clean; throttle and brake still tip it up or down
    const vl = len(s.v); if(vl > 4){ const ax = cross(F, mul(s.v, 1 / vl)); torque = madd(torque, R, dot(ax, R) * (s.airK ?? 340) * Math.min(1, vl / 15)); torque = madd(torque, R, -dot(s.w, R) * 60); }
  } else {
    if(s.air > .35){ landed = Math.max(landed, -s.lastVy || 0); } s.air = 0;
  }
  s.lastVy = s.v[1]; s.ground = ground; s.hull = hull; s.speed = speed; s.fwd = fwdSpeed || vf0;
  s.v = madd(s.v, force, dt / MASS); const vyCap = Math.max(s.lastVy, gm * Math.hypot(s.v[0], s.v[2]) + 3); if(s.v[1] > vyCap) s.v[1] = vyCap; s.p = madd(s.p, s.v, dt);      // going up no faster than the slope under it says (and a bump's worth more): a sudden step in the ground can't throw it
  const tb = [dot(torque, R) / INERTIA[0], dot(torque, U) / INERTIA[1], dot(torque, F) / INERTIA[2]];
  s.w = madd(s.w, add(add(mul(R, tb[0]), mul(U, tb[1])), mul(F, tb[2])), dt); s.w = mul(s.w, 1 - dt * (hull ? 2.5 : ground ? .6 : .25));
  s.q = qnorm(add4(s.q, qmul([...mul(s.w, .5 * dt), 0], s.q)));
  // trees: you bounce off them
  for(const o of hitList(s.p[0], s.p[2])){
    const dx = s.p[0] - o.x, dz = s.p[2] - o.z; if(Math.abs(dx) > 3 || Math.abs(dz) > 3) continue; const d = Math.hypot(dx, dz), m = o.r + .85;
    if(d < m && d > 1e-3){ const nx = dx / d, nz = dz / d; s.p[0] = o.x + nx * m; s.p[2] = o.z + nz * m; const vn = s.v[0] * nx + s.v[2] * nz;
      if(vn < -GAG.treeV && !fall && !gagHit && -vn > GAG.headOn * Math.hypot(s.v[0], s.v[2])) gagHit = {kind:'tree', o};      // fast and square on: the tree gag
      if(vn < 0){ s.v[0] -= nx * vn * 1.4; s.v[2] -= nz * vn * 1.4; s.w = mul(s.w, .6); if(vn < -3) landed = Math.max(landed, -vn * .8); } }
  }
  for(const b of BOXES){      // the cabin, porch, woodpile, fence and the rest: boxes on the ground
    const qx = clamp(s.p[0], b[0], b[2]), qz = clamp(s.p[2], b[1], b[3]), dx = s.p[0] - qx, dz = s.p[2] - qz, d = Math.hypot(dx, dz), m = .85; if(d >= m) continue;
    let nx, nz; if(d > 1e-3){ nx = dx / d; nz = dz / d; } else { const e = [s.p[0] - b[0], b[2] - s.p[0], s.p[2] - b[1], b[3] - s.p[2]], k = e.indexOf(Math.min(...e)); nx = [-1, 1, 0, 0][k]; nz = [0, 0, -1, 1][k]; }
    const px = d > 1e-3 ? qx : nx ? (nx < 0 ? b[0] : b[2]) : s.p[0], pz = d > 1e-3 ? qz : nz ? (nz < 0 ? b[1] : b[3]) : s.p[2]; s.p[0] = px + nx * m; s.p[2] = pz + nz * m;
    const vn = s.v[0] * nx + s.v[2] * nz; if(vn < 0){ s.v[0] -= nx * vn * 1.4; s.v[2] -= nz * vn * 1.4; s.w = mul(s.w, .6); if(vn < -3) landed = Math.max(landed, -vn * .8); }
  }
  creekSled(s);      // the gorge's rock walls and the boulders of the choke
  if(brKeepOut(s.p, s.v, dt, .85, s.p[1] - SLED_FOOT, BR_STEP, SLED_TALL, 1.4)) s.w = mul(s.w, .6);      // a low deck's side
  pondSled(s);      // the pond: its snags, the lodge, the dam, the fallen trees and the deadfall
  poplarSled(s);      // the snapped poplars' boulder, the heap and the deadfall
  s.p[0] = clamp(s.p[0], X0 + 20, X0 + (NC - 1) * CELL - 20); s.p[2] = clamp(s.p[2], Z0 + 20, Z0 + (NR - 1) * CELL - 20);
  const floor = heightAt(s.p[0], s.p[2]) - .3; if(s.p[1] < floor){ s.p[1] = floor; if(s.v[1] < 0) s.v[1] = 0; }      // a last safety net only
  // rolled over and stuck: set it back on its skis after a moment
  if(U[1] < .3 && speed < 2.5) s.upsideDown += dt; else s.upsideDown = 0;
  if(s.upsideDown > 1.2){ const yaw = Math.atan2(F[0], F[2]); s.q = qaxis([0, 1, 0], yaw); s.p[1] = heightAt(s.p[0], s.p[2]) + .6; s.v = [0, 0, 0]; s.w = [0, 0, 0]; s.upsideDown = 0; }
  // engine: a snowmobile's clutch holds the revs high while the speed builds
  const want = s.rev ? 1600 + input.brake * 3000 : 1600 + input.throttle * ((ground ? 4300 : 6400) + 2000 * clamp(Math.abs(vf0) / 30, 0, 1));
  s.rpm += (want - s.rpm) * Math.min(1, dt * (want > s.rpm ? 5 : 2.2));
}
const add4 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2], a[3] + b[3]];
// ---- Summer: the quad (?season=summer), a 450 with rear-wheel drive and a solid rear axle, and you on it in the green jacket. Its own
// rigid body on four wheels with real suspension travel (9 cm up, 7 cm down, S/quad/for_ride.md), tyres that grip by how fast they
// slide (the sled's way) and share that grip between driving and turning, and one rear axle that spins as a whole: both rear wheels turn
// together, so in a tight turn they scrub and it pushes straight on until throttle (or the brake) breaks the back loose. It moves `sled`
// (where you are, how fast, which way up), so the camera, the map, the cabin's questions, the cliff and the park all work as they do.
// Axes as on the sled: y up, z forward, +x the rider's left. Model origin: on the ground midway between the axles; the body's middle is
// QD.cg above it. Every number the tuning panel moves is in QT, read every step.
const QD = {mass:280, rider:80, I:[115, 100, 58], cg:[0, .5, 0], assist:1, up:.09, down:.07, lock:.593, rr:.255, axleI:1.3, fmax:2300,
  kF:7000, kR:8500, cF:700, cR:850, rebound:3, roll:3000};      // 200 kg of quad and 80 of you; springs (N/m), dampers (N s/m), the rear axle's stiffness against rolling
const QWH = [[.4, .268, .6, .268], [-.4, .268, .6, .268], [.405, .255, -.6, .255], [-.405, .255, -.6, .255]];      // FL, FR, RL, RR: hub x, y at rest, z, tyre radius
QD.pre = (() => { const a = QD.cg[2] - QWH[2][2], b = QWH[0][2] - QD.cg[2], W = QD.mass * G; return [W * a / (a + b) / 2, W * b / (a + b) / 2]; })();      // each spring's share of the weight at rest
// what can't go into the ground: skid plate, bumpers, fenders, bars, your head and shoulders, the tyres' outsides (a crash slides and settles)
const QHULL = [[0, .2, .35], [0, .2, -.35], [.22, .36, .93], [-.22, .36, .93], [.3, .45, -.92], [-.3, .45, -.92], [.5, .72, .6], [-.5, .72, .6], [.5, .74, -.6], [-.5, .74, -.6],
  [.42, 1.08, .32], [-.42, 1.08, .32], [0, 1.9, -.2], [.24, 1.55, -.15], [-.24, 1.55, -.15], [.56, .27, .6], [-.56, .27, .6], [.56, .27, -.6], [-.56, .27, -.6]].map(p => [p[0], p[1] - QD.cg[1], p[2] - QD.cg[2]]);
// summer ground (the surface codes): grass and meadow, dirt trail, lake water, creek water: [grip, rolling drag]
const QGRIP = {0:[.72, .035], 1:[.86, .022], 2:[.42, .3], 3:[.46, .28]};
// The tuning (panel: ?debug=1 or ?tune=1). Each is a plain multiplier except power (kW at the rear wheels) and top speed (km/h)
// [key, label, min, max, step, unit, hint]. The handling ones (version 2): how hard it turns, how fast the bars follow, the grip at each
// end, how much the back lets go on the gas, how much the bars follow a slide by themselves, and how quickly it straightens
const QT_DEF = {power:22, top:75, steer:1, resp:1, gripF:1, gripR:1, slide:1, catch:1, settle:1, stiff:1, damp:1, shift:1, jump:1, grav:1};
const QT_UI = [['power', 'Power', 8, 45, 1, ' kW', 'How hard it pulls away'], ['top', 'Top speed', 30, 120, 1, ' km/h', 'Where the engine runs out'],
  ['steer', 'Turning', .4, 1.6, .05, '', 'How sharp a full turn is'], ['resp', 'Steering response', .4, 2, .05, '', 'How fast the bars follow you'],
  ['gripF', 'Front grip', .4, 1.6, .05, '', 'Less: it pushes wide in a turn'], ['gripR', 'Rear grip', .4, 1.6, .05, '', 'Less: the back steps out sooner'],
  ['slide', 'Slide on the gas', 0, 2, .05, '', 'How much the back lets go on full throttle'], ['catch', 'Slide catch', 0, 2, .05, '', 'How much the bars follow a slide by themselves'],
  ['settle', 'Straightening', 0, 3, .05, '', 'How quickly it stops turning when you let go'],
  ['stiff', 'Suspension stiffness', .5, 2, .05, '', 'Firmer springs'], ['damp', 'Damping', .3, 2.5, .05, '', 'Less bounce after a bump'],
  ['shift', 'Weight shift', 0, 2, .05, '', 'How much leaning moves it'], ['jump', 'Jump', .3, 2.5, .05, '', 'How much the springs kick back'], ['grav', 'Gravity feel', .5, 1.5, .05, '', 'Floatier or heavier in the air']];
const QT = {...QT_DEF};
// saved settings: from before version 2 only power, top speed, the suspension, weight shift, jump and gravity carry over; the old
// steering, grip and slide numbers were tuned against the old swinging handling and go back to the new defaults
try { const o = JSON.parse(localStorage.quadTune || '{}'), old = o.v !== 2; for(const [k, , a, b] of QT_UI) if(Number.isFinite(o[k]) && !(old && ['steer', 'gripF', 'gripR', 'slide'].includes(k))) QT[k] = clamp(o[k], a, b); } catch {}
const quad = {rise:[0, 0, 0, 0], N:[0, 0, 0, 0], roll:[0, 0], spin:[0, 0], w:0, axle:0, shift:0, slip:0, wspin:0, md:[0, 0, 0, 0], mud:0, dig:0, depth:0, bog:0, dry:null, dryAt:-9};
function quadReset(){ const q = quad; q.rise.fill(0); q.N.fill(0); q.spin.fill(0); q.w = 0; q.shift = 0; q.slip = 0; q.depth = 0; q.bog = 0; q.md.fill(0); q.mud = 0; q.dig = 0; }
// How deep the water is under a wheel: the summer world's depths (DEPTH, in cm per cell; waterDepth reads them a cell at a time), here
// blended from cell to cell so a bank is a slope rather than a step. Nothing on a bridge or in the stunt park; the remote creek's gully its own.
function quadDepth(x, z){
  if(!DEPTH || BRCELL && bridgeAt(x, z) || STUNT && inStunt(x, z)) return 0;
  if(CREEK && inCreek(x, z)) return CREEK.wd ? CREEK.wd[creekCell(x, z)] : 0;
  if(POND?.wd && inPond(x, z)) return POND.wd[pondCell(x, z)];
  const gx = clamp((x - X0) / CELL, 0, NC - 1.0001), gz = clamp((z - Z0) / CELL, 0, NR - 1.0001), i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j, k = j * NC + i;
  return mix(mix(DEPTH[k], DEPTH[k + 1], fx), mix(DEPTH[k + NC], DEPTH[k + NC + 1], fx), fz) / 100;
}
const quadSink = (x, z) => POND?.wd && inPond(x, z) || CREEK?.wd && inCreek(x, z) ? 0 : quadDepth(x, z);      // how far the bed lies under what's drawn: the pond's mesh and the gully's are their beds already
// ---- Summer mud: a hole wherever a trail dips (the rain sits there) and now and then on the flat, each a dark, puddled patch laid over
// the trail that you can see coming; and the soft shallows of the pond. In it the quad's wheels go down into it (QD.mud at the middle,
// easing off to nothing at the rim), it drags and grips less, and the back wheels throw clods. mudAt: 0 (none) to 1 (the thick of it)
QD.mud = .17;      // how far the wheels go down in the thick of it
QD.dig = .14;      // and how much further once they've dug themselves in (sitting in the thick of it, spinning): down to the axle
let MUDS = null; const MUDIX = new Map(), MUDC = [.25, .18, .11], MUDWET = [.15, .11, .075], MUDPUD = [.42, .45, .45], MUDRIM = [.34, .26, .17];
const mudKey = (x, z) => (Math.floor(x / 48) + 500) * 1000 + Math.floor(z / 48) + 500;
const mudRim = (h, th) => 1 + .16 * Math.sin(2 * th + h.p) + .09 * Math.sin(3 * th + h.p * 2.3) + .05 * Math.sin(5 * th + h.p * 3.7);      // a blob, not an oval
function mudAt(x, z){
  let m = 0; const L = MUDS && MUDIX.get(mudKey(x, z));
  if(L) for(const h of L){ const dx = x - h.x, dz = z - h.z, u = (dx * h.dx + dz * h.dz) / h.a, w = (dz * h.dx - dx * h.dz) / h.b, d = u * u + w * w; if(d > 1.85) continue;
    const r = mudRim(h, Math.atan2(w, u)); m = Math.max(m, smooth(r, r * .5, Math.sqrt(d))); }
  if(MUDS && POND?.wd && inPond(x, z)){ const wd = POND.wd[pondCell(x, z)]; if(wd > 0) m = Math.max(m, smooth(0, .04, wd) * smooth(.22, .12, wd) * .85); }      // the pond's soft shallows (drawn as mud already)
  return m;
}
function placeMud(){
  MUDS = []; const far = (x, z, d) => MUDS.every(h => Math.hypot(h.x - x, h.z - z) > d);
  const dry = (x, z) => { for(const [dx, dz] of [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14], [22, 22], [-22, -22], [22, -22], [-22, 22]]){ const X = x + dx, Z = z + dz, sf = surfaceAt(X, Z);
      if(sf === WATER || sf === ICE || waterDepth(X, Z) > 0 || BRCELL && bridgeAt(X, Z) || STUNT && inStunt(X, Z) || CREEK && inCreek(X, Z) || POND && inPond(X, Z)) return false; }
    return Math.hypot(x - START.at[0], z + START.at[1]) > 120 && !BOXES.some(b => x > b[0] - 30 && x < b[2] + 30 && z > b[1] - 30 && z < b[3] + 30); };
  const put = (x, z, dx, dz, hw, sd) => { const b = hw + .9 + hash(sd, 2) * 1.2, a = b * (1.9 + .7 * hash(sd, 3)), o = (hash(sd, 4) - .5) * hw * .5;
    MUDS.push({x:x - dz * o, z:z + dx * o, dx, dz, a, b, p:hash(sd, 5) * 6.28, R:a * 1.4}); };
  for(const [name, r] of Object.entries(VJ.routes)){ if(name.startsWith('stunt')) continue; const p = r.points.map(q => [q[0], -q[1]]), pts = [], hw = (r.width || 4) / 2;
    for(let i = 0; i + 1 < p.length; i++){ const a = p[i], b = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.5)); for(let k = 0; k < n; k++) pts.push([mix(a[0], b[0], k / n), mix(a[1], b[1], k / n)]); }
    const h = pts.map(q => heightAt(q[0], q[1])), W = 14, dir = i => { const a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    let since = 160 + 200 * hash(name.length, 7);
    for(let i = W; i < pts.length - W; i++){ since += 2.5; const [x, z] = pts[i];
      let low = true; for(let j = i - W; j <= i + W && low; j++) if(h[j] < h[i]) low = false;      // the bottom of a dip at least 20 cm deep, 35 m either way
      const dip = low && Math.min(Math.max(...h.slice(i - W, i)), Math.max(...h.slice(i + 1, i + W + 1))) - h[i] > .2;
      const flat = since > 300 + 160 * hash(i, 9) && Math.abs(h[i + 4] - h[i - 4]) < .8;      // and every 300-460 m on the level
      if((dip || flat) && far(x, z, 70) && dry(x, z)){ const [dx, dz] = dir(i); put(x, z, dx, dz, hw, i * 7.3 + name.length); since = 0; } } }
  for(const h of MUDS){ for(let gx = Math.floor((h.x - h.R) / 48); gx <= Math.floor((h.x + h.R) / 48); gx++) for(let gz = Math.floor((h.z - h.R) / 48); gz <= Math.floor((h.z + h.R) / 48); gz++){ const k = (gx + 500) * 1000 + gz + 500; if(!MUDIX.has(k)) MUDIX.set(k, []); MUDIX.get(k).push(h); } }
}
// the patches themselves: a disc per hole lying on the ground just over the trail, wettest in the middle with puddles of sky in it (what
// catches your eye from down the trail), churned at the rim
function buildMud(){
  const per = new Map(), NS = 20, RINGS = [0, .25, .45, .62, .78, .9, 1];
  for(const h of MUDS){ const ch = chunkAt(h.x, h.z); if(!per.has(ch)) per.set(ch, []); const d = per.get(ch);
    const P = (ri, si) => { const th = si / NS * 2 * Math.PI, rho = RINGS[ri], r = rho * mudRim(h, th), u = r * Math.cos(th) * h.a, w = r * Math.sin(th) * h.b, x = h.x + u * h.dx - w * h.dz, z = h.z + u * h.dz + w * h.dx;
      const v = vnoise(x * .45, z * .45), wet = rho < .72 && v > .5 ? MUDPUD : mix3(MUDWET, MUDC, smooth(.2, .75, rho)), c = rho > .85 ? mix3(MUDC, MUDRIM, .6 + .4 * hash(si, ri)) : wet.map(q => q * (.9 + .2 * hash(si * 3, ri)));
      return [x, heightAt(x, z) + .08, z, ...normalAt(x, z), ...c, 0]; };
    for(let ri = 0; ri + 1 < RINGS.length; ri++) for(let si = 0; si < NS; si++){ const a = P(ri, si), b = P(ri, si + 1), c = P(ri + 1, si + 1), e = P(ri + 1, si); d.push(...a, ...e, ...c, ...a, ...c, ...b); } }
  for(const [ch, d] of per){ const a = new Float32Array(d), vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    for(const [loc, size, off] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 40, off); }
    gl.bindVertexArray(null); ch.mud = {vao, n:a.length / 10}; }
}
function quadStep(dt){
  if(fall && (fall.dunk || fall.gag)) return;      // the lake has you: dunkTick moves the quad (and a crash gag stops it dead)
  const s = sled, q = quad, T = QT, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]), g = G * T.grav, M = QD.mass, rr = QD.rr;
  let force = [0, -g * M, 0], torque = [0, 0, 0], ground = 0, hull = 0;
  const vf0 = dot(s.v, F), speed = Math.hypot(s.v[0], s.v[2]);
  // steering: the full 34 degrees standing still, less as the speed builds, and at speed no more than the front tyres can use (about
  // 0.8 g round the turn on dirt, less on grass): past that they'd only scrub, and the nose would bite and then wash out, which feels like it straightening itself
  // and once the back really steps out (past the few degrees the rear tyres slip in any turn) the bars follow it a little, the way your
  // hands would, so a slide holds instead of spinning you round. Only the slide itself: in an ordinary turn they stay where you put them
  const vs0 = dot(s.v, R), r0 = dot(s.w, U), betaR = speed > 3 && Math.abs(vf0) > .5 ? Math.atan2(vs0 + r0 * (QWH[2][2] - QD.cg[2]), Math.abs(vf0)) * Math.sign(vf0) : 0;      // how far the back is sliding
  const wb = QWH[0][2] - QWH[2][2], aLim = 9.3 * (QGRIP[wetSurface(s.p[0], s.p[2])] || QGRIP[0])[0] * (1 - .4 * q.mud) * T.gripF, full = Math.min(QD.lock * Math.min(1, T.steer) / (1 + speed / (5 * T.steer)), T.steer * (wb * aLim / Math.max(speed, 1) ** 2 + .02));
  const target = clamp(-input.steer * full + QD.assist * T.catch * Math.sign(betaR) * Math.max(0, Math.abs(betaR) - .07), -QD.lock, QD.lock);
  s.steer += (target - s.steer) * Math.min(1, dt * 9 * T.resp);
  // reverse, as on the sled: hold the brake when stopped; throttle takes it out again
  if(input.brake > .5 && Math.abs(vf0) < .6 && input.throttle < .1) s.revTimer = (s.revTimer || 0) + dt; else s.revTimer = 0;
  if(s.revTimer > .4) s.rev = true; if(input.throttle > .1) s.rev = false;
  const braking = s.rev ? (input.brake ? 0 : .35) : input.brake;
  q.shift += (clamp(input.lean || 0, -1, 1) - q.shift) * Math.min(1, dt * 7);      // your weight: back (+) or forward (-)
  // the wheels: where each hub sits at rest, and how far the ground pushes it up from there
  const C = [], fh = norm2([F[0], F[2]]);      // straight ahead, level
  for(let n = 0; n < 4; n++){
    const w = QWH[n], c = add(add(add(s.p, mul(R, w[0] - QD.cg[0])), mul(U, w[1] - QD.cg[1])), mul(F, w[2] - QD.cg[2]));
    const sf = wetSurface(c[0], c[2]), dep = quadDepth(c[0], c[2]), md = MUDS ? mudAt(c[0], c[2]) : 0, h = heightAt(c[0], c[2]) - quadSink(c[0], c[2]) - (QD.mud + QD.dig * q.dig) * md;      // in mud the wheel goes down into it
    let ng = normalAt(c[0], c[2]), dn = (c[1] - h) * ng[1];      // a round tyre: it touches when the hub is a radius off the ground, at any pitch
    for(const o of [-.7, .7]){      // ...and in a dip or against a bank the nearest ground may be ahead or behind: then it pushes from there, out along the line to the hub
      const ox = c[0] + fh[0] * o * w[3], oz = c[2] + fh[1] * o * w[3], d = [c[0] - ox, c[1] - heightAt(ox, oz) + quadSink(ox, oz) + (MUDS ? (QD.mud + QD.dig * q.dig) * mudAt(ox, oz) : 0), c[2] - oz], L = len(d);
      if(L < dn - .005 && L > .05){ dn = L; ng = mul(d, 1 / L); } }
    const up = dot(U, ng), x = (w[3] - dn) / Math.max(up, .3);      // the spring takes that along its own axis
    C.push({n, c, sf, dep, md, ng, up, dn, x, fs:0}); q.rise[n] = clamp(x, -QD.down, QD.up); q.md[n] = md;
  }
  q.mud = (q.md[0] + q.md[1] + q.md[2] + q.md[3]) / 4;
  // dug in: sit in the thick of it spinning the back wheels and they go on down, to the axle in a couple of seconds, and it's stuck (keep
  // moving and it never happens; it comes back up as you get going, or slowly once you stop spinning them)
  q.dig = clamp(q.dig + dt * (q.mud > .4 && speed < 1.5 ? .55 * q.mud * smooth(.5, 2, q.wspin) : 0) - dt * (speed > 3 || q.mud < .2 ? 1.5 : .1), 0, 1);
  const pre = [QD.pre[0] * T.grav, QD.pre[1] * T.grav], rear = [];
  for(const c of C){
    const n = c.n, fr = n < 2, x = c.x; if(c.up < .3 || x <= -QD.down) continue;
    const pc = sub(c.c, mul(c.ng, Math.min(c.dn, QWH[n][3]))), r = sub(pc, s.p), vc = add(s.v, cross(s.w, r)), vn = dot(vc, c.ng) / Math.max(c.up, .3), xs = Math.min(x, QD.up), cd = (fr ? QD.cF : QD.cR) * T.damp;      // vn: how fast the spring extends (- closing), against the ground, not the air: riding along nose-high isn't a compression
    let fs = pre[fr ? 0 : 1] + (fr ? QD.kF : QD.kR) * T.stiff * xs;
    if(x > .06) fs += 6.5e6 * (xs - .06) ** 2 * (vn < 0 ? 1 : .3);      // the bump rubber, the last 3 cm: it soaks a hit up and gives little of it back
    if(x > QD.up) fs += (40000 * (x - QD.up) - 2000 * Math.min(0, vn)) * (vn < 0 ? 1 : .3);      // past it the frame and the tyre: hard, but damped (and the hull takes the rest)
    if(!fr) fs += QD.roll * T.stiff * (xs - clamp(C[n ^ 1].x, -QD.down, QD.up));      // one solid axle: the other rear wheel's travel is this one's too
    fs -= vn > 0 ? cd * QD.rebound / T.jump * vn : cd * blowOff(vn);      // more damping out than in; Jump lets the springs give back more
    fs = clamp(fs, 0, 9000) * smooth(.3, .6, c.up) / Math.max(c.up, .3); if(fs <= 0) continue;      // the ground pushes square to itself (a bank's push isn't along the spring): as hard as it takes to give the spring its share
    const [mu0, drag0] = QGRIP[c.sf] || QGRIP[0], mu = mu0 * (1 - .4 * c.md) * (fr ? .9 * T.gripF : T.gripR * (1 - .5 * q.dig * c.md)), drag = drag0 + .2 * c.md;      // the front a little less: at the limit it pushes; mud: less grip, and it holds the tyres back
    const dirF = fr ? add(mul(F, Math.cos(s.steer)), mul(R, Math.sin(s.steer))) : F, fwd = norm(sub(dirF, mul(c.ng, dot(dirF, c.ng)))), side = cross(c.ng, fwd), vf = dot(vc, fwd), vs = dot(vc, side);
    Object.assign(c, {fs, pc, r, fwd, side, vf, vs, mu, drag, Fy:-vs * Math.min(4000, (fr ? 9 : 11) * fs / Math.max(Math.abs(vf), 2.5))});      // sideways: by slip angle, firm at walking pace
    if(fr){ c.Fx = -fs * drag * vf / (Math.abs(vf) + .4) - vf * 2; if(braking) c.Fx -= clamp(vf * 1500, -mu * fs * .8 * braking, mu * fs * .8 * braking); }      // rolling free; the front brakes
    else { c.C = Math.min(5000, 11 * fs / Math.max(Math.abs(vf), 2.5)); rear.push(c); }
    ground++;
  }
  // the rear axle: the engine turns it, the brake holds it, the two tyres drag it toward the ground's speed. Solved implicitly (a hard
  // landing can't make it ring); a tyre that's already sliding pulls with what it has
  const vmax = T.top / 3.6, wr = q.w * rr, I = QD.axleI;
  let Td = s.rev ? -input.brake * 300 * clamp(3 + wr, 0, 1) : input.throttle * Math.min(QD.fmax * rr, T.power * 1000 / Math.max(Math.abs(q.w), 1)) * clamp((vmax - wr) / 1.5, 0, 1);
  if(rear.length && Td > 0){ const vg = rear.reduce((a, c) => a + c.vf, 0) / rear.length, free = 1.2 * (.4 + .6 * T.slide); Td *= clamp(1 - (wr - vg - free) / 2, 0, 1); }      // the belt slips once the tyres spin well past the ground (more with Slide), so full throttle roosts and slides but doesn't just burn out
  if(q.bog > 0) Td *= .15;      // drowning
  const flying = !rear.length; if(flying) Td *= .5;      // off the ground the engine hits its limiter sooner: half the shove into the axle
  const nR = norm(add(C[2].ng, C[3].ng)), relP = Math.asin(clamp(dot(F, nR), -1, 1)), tgt = .45 * Math.min(1.3, T.shift);      // nose up against the ground under the back wheels; the wheelie you aim for (26 degrees)
  if(q.shift > 0 && relP > tgt) Td *= clamp(1 - (relP - tgt) / .2, .1, 1);      // past it you ease off the gas, as anyone would
  if(!s.rev && input.throttle < .05 && wr > 1.5) Td -= Math.min(45, q.w * .7);      // engine braking, once the clutch is in
  const Tb = braking * 700, cap = (c, sl) => c.mu * c.fs * (1 - .2 * T.slide * smooth(.45, .95, input.throttle) * smooth(.4, 2.5, sl) * smooth(1.5, 5, Math.abs(c.vf)));      // grip once the tyres spin on the gas (part throttle, or more speed than the engine can spin them at, holds): Slide is how much the back lets go. Crawling up a bank it digs in instead
  const sat = new Set(); let wN = q.w;
  for(let pass = 0; pass < 2; pass++){
    let A = I / dt, B = I / dt * q.w + Td;
    for(const c of rear) if(sat.has(c)) B -= rr * c.Fx; else { A += rr * rr * c.C; B += rr * c.C * c.vf; }
    wN = B / A; if(Tb){ if(Math.abs(wN) * A <= Tb) wN = 0; else wN -= Math.sign(wN) * Tb / A; }
    if(pass) break;
    for(const c of rear){ const sl = wN * rr - c.vf, Fx = c.C * sl, m = Math.hypot(Fx, c.Fy), k = cap(c, sl); if(m > k){ sat.add(c); c.Fx = Fx * k / m; } }
    if(!sat.size) break;
  }
  q.slip = 0; q.wspin = 0;
  for(const c of rear){ const sl = wN * rr - c.vf; let Fx = c.C * sl, Fy = c.Fy; const m = Math.hypot(Fx, Fy), k = cap(c, sl); if(m > k){ Fx *= k / m; Fy *= k / m; }
    c.Fx = Fx - c.fs * c.drag * c.vf / (Math.abs(c.vf) + .4); c.Fy = Fy; q.wspin = Math.max(q.wspin, sl); q.slip = Math.max(q.slip, Math.hypot(c.vs, sl)); }
  for(const c of C) if(c.fs && c.n < 2){ const m = Math.hypot(c.Fx, c.Fy), k = c.mu * c.fs; if(m > k){ c.Fx *= k / m; c.Fy *= k / m; } }
  for(const c of C){ q.N[c.n] = c.fs; if(!c.fs) continue; const f = add(add(mul(c.ng, c.fs), mul(c.side, c.Fy)), mul(c.fwd, c.Fx)); force = add(force, f); torque = add(torque, cross(c.r, f));
    if(c.n < 2) q.spin[c.n] = c.vf; }
  torque = madd(torque, R, -I * (wN - q.w) / dt * (flying ? .35 : 1)); q.w = wN; q.axle += q.w * dt;      // what spins the axle up turns the body the other way: throttle in the air lifts the nose, the brake drops it
  for(let n = 0; n < 2; n++){ q.roll[n] += q.spin[n] * dt; if(!C[n].fs) q.spin[n] *= 1 - dt * .4; }
  // the solid body against the ground
  for(const o of QHULL){
    const a = add(add(add(s.p, mul(R, o[0])), mul(U, o[1])), mul(F, o[2])), h = heightAt(a[0], a[2]) - quadSink(a[0], a[2]) - (QD.mud + QD.dig * q.dig) * q.mud; if(a[1] >= h) continue;
    hull++; const ng = normalAt(a[0], a[2]), depth = (h - a[1]) * ng[1], r = sub(a, s.p), vc = add(s.v, cross(s.w, r)), vn = dot(vc, ng);
    const fn = Math.max(0, 9000 * depth + 600000 * Math.max(0, depth - .2) ** 1.5 - 2200 * blowOff(vn)), vt = sub(vc, mul(ng, vn)), vtl = len(vt), ft = vtl > 1e-4 ? mul(vt, -Math.min(1400 * vtl, .55 * fn) / vtl) : [0, 0, 0];
    const f = add(mul(ng, fn), ft); force = add(force, f); torque = add(torque, cross(r, f)); if(vn < -4) landed = Math.max(landed, -vn * .7);
  }
  // you: your weight back or forward over the axles; leaning back on the throttle you pull the front up and hold it there with the
  // throttle, as a rider does (let go of either and it comes down); in a turn you lean in, as on the sled
  const pitch = Math.asin(clamp(F[1], -1, 1));
  if(ground){ torque = madd(torque, R, -QD.rider * g * .2 * T.shift * q.shift);
    if(q.shift > 0 && !s.rev && (C[2].fs || C[3].fs)){ const up = -dot(s.w, R);      // a wheelie: you pull it up and ride the throttle to hold it near tgt (26 degrees)
      const hold = .7 * M * g * Math.max(0, -QWH[2][2] * Math.cos(pitch) - (QD.cg[1] - QWH[2][1]) * Math.sin(pitch));      // what the weight ahead of the rear axle pulls down with: you carry that, the throttle balances the rest
      torque = madd(torque, R, clamp(-hold + 3000 * (relP - tgt) + 1300 * up, -2400, 2400) * q.shift * input.throttle * Math.min(1, T.shift)); } }
  else if(!hull) torque = madd(torque, R, -130 * T.shift * q.shift);
  if(ground >= 2){ const pull = dot(cross(s.w, s.v), R) / 6; s.leanWant = clamp(Math.abs(pull) > Math.abs(input.steer) * .8 ? pull : -input.steer * .8 * Math.min(1, s.speed / 6), -1, 1); } else s.leanWant = 0;
  s.lean += ((s.leanWant || 0) - s.lean) * Math.min(1, dt * 5);
  if(ground >= 2){ torque = madd(torque, F, -s.lean * 450 * T.shift); torque = madd(torque, F, -dot(s.w, F) * 60); }
  if(ground && ground < 4 && !hull){ torque = madd(torque, R, -dot(s.w, R) * 160 * (1 - Math.min(1, Math.abs(q.shift)))); torque = madd(torque, F, -dot(s.w, F) * 220); }      // landing on two wheels, your arms and legs soak up the slap down onto the other two
  if(ground || hull){      // and when it's going over, you throw your weight against it: back when the nose digs in, forward when it rears up past
    const nG = normalAt(s.p[0], s.p[2]), rp = Math.asin(clamp(dot(F, nG), -1, 1)), rl = Math.asin(clamp(dot(R, nG), -1, 1));      // a wheelie (unless you're leaning back), to the high side when it tips onto two wheels
    if(rp < -.3 && q.shift > -.3) torque = madd(torque, R, (rp + .3) * 2500);
    if(rp > .75 && q.shift < .5) torque = madd(torque, R, (rp - .75) * 2500);
    if(Math.abs(rl) > .35) torque = madd(torque, F, dot(cross(U, nG), F) * 2000 * smooth(.35, .7, Math.abs(rl))); }
  // straightening: let the bars go (or ask for less turn than it's doing) and it settles onto the line the front wheels point along
  // without swinging past, as your hands and the tyres' pull do on a real one; Straightening is how quickly. It never adds turn, and on
  // the gas with the back loose (a slide you're holding) it mostly leaves it to you
  if(ground >= 3 && !hull && speed > 1){ const lim = aLim / Math.max(speed, 1), e = r0 - clamp(vf0 * Math.tan(s.steer) / wb, -lim, lim);      // no more turn than the tyres can hold the line round
    if(e * r0 > 0) torque = madd(torque, U, -QD.I[1] * 6 * T.settle * e * (1 - .85 * smooth(.45, .95, input.throttle) * smooth(.5, 2, q.wspin))); }
  force = madd(force, s.v, -.45 * len(s.v));      // air
  if(!ground && !hull){      // in the air: steering tips you a little, and the nose follows the arc a little, so a clean jump lands clean
    s.air += dt; torque = madd(torque, F, input.steer * 40);
    const vl = len(s.v); if(vl > 4){ const ax = cross(F, mul(s.v, 1 / vl)); torque = madd(torque, R, dot(ax, R) * 300 * Math.min(1, vl / 12)); torque = madd(torque, R, -dot(s.w, R) * 80); }
    // and it rights itself a little toward the ground it's about to land on (less the more you throw your weight about), so a whoop
    // that kicks the back up doesn't land it on its nose
    const ah = [s.p[0] + s.v[0] * .25, s.p[2] + s.v[2] * .25], nl = norm(add(normalAt(s.p[0], s.p[2]), normalAt(ah[0], ah[1]))), er = cross(U, nl), kr = 420 * (1 - .8 * Math.min(1, Math.abs(q.shift))) * Math.min(1, s.air / .15);
    torque = madd(torque, R, dot(er, R) * kr); torque = madd(torque, F, dot(er, F) * kr * .6);
  } else { if(s.air > .35) landed = Math.max(landed, -s.lastVy || 0); s.air = 0; }
  // water: it drags, and past the hubs it bogs down (checkWater puts you back on dry ground). Shallow, it hardly drags at all: up to
  // 12 cm about a fifth of what it did, rising to all of it by 27 cm, where the hubs go under
  q.depth = quadDepth(s.p[0], s.p[2]);
  if(q.depth > .02 && ground){ force = madd(force, [s.v[0], 0, s.v[2]], -(250 + 3000 * q.depth) * mix(.22, 1, smooth(.12, .27, q.depth))); }
  if(q.mud > .02 && ground) force = madd(force, [s.v[0], 0, s.v[2]], -150 * q.mud * (1 + 3 * q.dig));      // and mud sucks at the wheels: slower in it, but you still get through
  q.bog = q.depth > .27 && ground >= 2 ? q.bog + dt : Math.max(0, q.bog - dt * 2);
  const shallow = POND?.wd && inPond(s.p[0], s.p[2]) ? .2 : 0;      // round the pond the creek runs shallow all the way: there that counts as the shore
  if(ground >= 3 && C.every(c => c.dep <= shallow) && clock - q.dryAt > .2){ q.dryAt = clock; q.dry = [s.p[0], s.p[2]]; }
  s.lastVy = s.v[1]; s.ground = ground; s.hull = hull; s.speed = speed; s.fwd = vf0;
  s.v = madd(s.v, force, dt / M); s.p = madd(s.p, s.v, dt);
  const tb = [dot(torque, R) / QD.I[0], dot(torque, U) / QD.I[1], dot(torque, F) / QD.I[2]];
  s.w = madd(s.w, add(add(mul(R, tb[0]), mul(U, tb[1])), mul(F, tb[2])), dt); s.w = mul(s.w, 1 - dt * (hull ? 2.5 : ground ? .5 : .2));
  s.q = qnorm(add4(s.q, qmul([...mul(s.w, .5 * dt), 0], s.q)));
  // trees, the yard's boxes and the gully's rock, as for the sled
  for(const o of hitList(s.p[0], s.p[2])){
    const dx = s.p[0] - o.x, dz = s.p[2] - o.z; if(Math.abs(dx) > 3 || Math.abs(dz) > 3) continue; const d = Math.hypot(dx, dz), m = o.r + .8;
    if(d < m && d > 1e-3){ const nx = dx / d, nz = dz / d; s.p[0] = o.x + nx * m; s.p[2] = o.z + nz * m; const vn = s.v[0] * nx + s.v[2] * nz;
      if(vn < -GAG.treeV && !fall && !gagHit && -vn > GAG.headOn * Math.hypot(s.v[0], s.v[2])) gagHit = {kind:'tree', o};      // fast and square on: the tree gag
      if(vn < 0){ s.v[0] -= nx * vn * 1.4; s.v[2] -= nz * vn * 1.4; s.w = mul(s.w, .6); if(vn < -3) landed = Math.max(landed, -vn * .8); } }
  }
  for(const b of BOXES){
    const qx = clamp(s.p[0], b[0], b[2]), qz = clamp(s.p[2], b[1], b[3]), dx = s.p[0] - qx, dz = s.p[2] - qz, d = Math.hypot(dx, dz), m = .8; if(d >= m) continue;
    let nx, nz; if(d > 1e-3){ nx = dx / d; nz = dz / d; } else { const e = [s.p[0] - b[0], b[2] - s.p[0], s.p[2] - b[1], b[3] - s.p[2]], k = e.indexOf(Math.min(...e)); nx = [-1, 1, 0, 0][k]; nz = [0, 0, -1, 1][k]; }
    const px = d > 1e-3 ? qx : nx ? (nx < 0 ? b[0] : b[2]) : s.p[0], pz = d > 1e-3 ? qz : nz ? (nz < 0 ? b[1] : b[3]) : s.p[2]; s.p[0] = px + nx * m; s.p[2] = pz + nz * m;
    const vn = s.v[0] * nx + s.v[2] * nz; if(vn < 0){ s.v[0] -= nx * vn * 1.4; s.v[2] -= nz * vn * 1.4; s.w = mul(s.w, .6); if(vn < -3) landed = Math.max(landed, -vn * .8); }
  }
  creekSled(s);
  poplarSled(s);
  s.p[0] = clamp(s.p[0], X0 + 20, X0 + (NC - 1) * CELL - 20); s.p[2] = clamp(s.p[2], Z0 + 20, Z0 + (NR - 1) * CELL - 20);
  const floor = heightAt(s.p[0], s.p[2]) - .3; if(s.p[1] < floor){ s.p[1] = floor; if(s.v[1] < 0) s.v[1] = 0; }
  if(U[1] < .3 && speed < 2.5) s.upsideDown += dt; else s.upsideDown = 0;      // rolled over: back on its wheels after a moment
  if(s.upsideDown > 1.2){ const yaw = Math.atan2(F[0], F[2]); s.q = qaxis([0, 1, 0], yaw); s.p[1] = heightAt(s.p[0], s.p[2]) + .65; s.v = [0, 0, 0]; s.w = [0, 0, 0]; s.upsideDown = 0; quadReset(); }
  // the engine: a centrifugal clutch and a belt, so the revs jump with the throttle and climb with the axle's speed (spinning the
  // wheels or in the air they run up); bogging in deep water it struggles
  const vr = clamp(Math.abs(q.w) * rr / vmax, 0, 1.15);
  const want = s.rev ? 1340 + input.brake * 1400 : 1340 + input.throttle * (1500 + 2900 * vr) * (q.bog > 0 ? .45 : 1) + (1 - input.throttle) * (ground ? 1500 * Math.min(vr, 1) : 0);
  s.rpm += (want - s.rpm) * Math.min(1, dt * (want > s.rpm ? 6 : 2.5));
}
// in the water past the hubs: it won't go, and after a moment you're back on the last dry ground, facing away from the water
function quadWater(){
  if(!fall && quad.depth > (POND?.wd && inPond(sled.p[0], sled.p[2]) ? .26 : .3) && surfaceAt(sled.p[0], sled.p[2]) === ICE) return startDunk();      // the lake is over the hubs at its edge: in you go (the pond shelves in gently over soft mud, so there as soon as it's over the hubs)
  if(quad.bog < .9) return; const d = quad.dry;
  if(d && Math.hypot(d[0] - sled.p[0], d[1] - sled.p[2]) < 60){ const dx = d[0] - sled.p[0], dz = d[1] - sled.p[2], l = Math.hypot(dx, dz) || 1; placeAt(d[0], d[1], dx / l, dz / l); }
  else placeOnTrail(nearTrail(sled.p[0], sled.p[2]).i);
  snapCam(); toast = {text:"Over the hubs. That's as deep as the quad goes.", until:clock + 3};
}
function quadTracks(){      // four tyre lines; the rear ones dig in when they spin
  const s = sled, q = quad; followMarks(s.p[0], s.p[2]); if(!s.ground) return;
  if(s.last && Math.hypot(s.p[0] - s.last[0], s.p[2] - s.last[2]) < .12) return; s.last = s.p.slice();
  const R = qrot(s.q, [1, 0, 0]), F = qrot(s.q, [0, 0, 1]);
  for(let n = 0; n < 4; n++) if(q.N[n] > 0){ const w = QWH[n], p = add(add(s.p, mul(R, w[0])), mul(F, w[2] - QD.cg[2])); press(p[0], p[2], .11, (n < 2 ? 140 : 170 + Math.min(70, q.slip * 35)) + 60 * q.md[n]); }
}
const dustCol = () => { sprayCol = [.8, .87, .9]; };      // water
function throwDust(dt){      // dust off the rear tyres when they spin or slide (bits of grass, a splash in the water), instead of the sled's snow; colours from summerSpray
  const s = sled, q = quad, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]), wet = q.depth > .03, kind = summerSpray(s.p[0], s.p[2]);
  if(drip > 0 || fall && fall.dunk || wet) dustCol(); if(drip > 0) drip -= dt;
  const on = (q.N[2] > 0 || q.N[3] > 0) && !skier.on, rate = on ? (Math.min(q.slip, 6) * 30 + input.throttle * Math.min(1, s.speed / 4) * 10 + (wet ? s.speed * 30 : 0)) * kind * (wet ? 1 : 1 - smooth(.05, .3, (q.md[2] + q.md[3]) / 2)) : 0;      // no dust off the mud: clods (throwClods)
  if(drip > 0) for(let k = drip * 14 * dt + Math.random(); k >= 1 && spray.length < SPRAY; k--)      // back on the shore, both of you dripping
    spray.push({p:add(add(add(s.p, mul(R, (Math.random() - .5) * 1.1)), mul(F, (Math.random() - .5) * 1.6)), mul(U, .1 + Math.random() * .9)), v:[0, -.3, 0], g:9, drag:0, life:.35 + Math.random() * .3, size:.5 + Math.random() * .5});
  for(let k = rate * dt + Math.random(); k >= 1 && spray.length < SPRAY; k--){
    const side = Math.random() < .5 ? -1 : 1, p = add(add(add(s.p, mul(F, -.85)), mul(R, side * .4)), mul(U, -.45));
    const wv = wet ? 1 + Math.min(1.5, s.speed / 5) : 0;      // in the water: up higher and out wider, the faster the more
    spray.push({p, v:add(add(mul(F, -(1 + Math.abs(s.fwd) * .25) * Math.random()), mul(U, .6 + Math.random() * 1.4 + wv * (1 + Math.random() * 1.6))), mul(R, side * Math.random() * (1.2 + wv * 1.3) + dot(s.v, R) * -.3)), life:.4 + Math.random() * .7 + wv * .25, size:1 + Math.random() * 1.6 + wv * .9});
  }
  if(wet && on && s.speed > 1.5) for(let k = s.speed * 14 * dt + Math.random(); k >= 1 && spray.length < SPRAY; k--){ const side = Math.random() < .5 ? -1 : 1;      // the bow wave off the front wheels, out to the sides
    spray.push({p:add(add(add(s.p, mul(F, .75)), mul(R, side * .5)), mul(U, -.42)), v:add(add(mul(R, side * (1.2 + Math.random() * 1.8) * Math.min(1.6, s.speed / 4)), mul(U, .9 + Math.random() * 1.6)), mul(F, s.fwd * .35)), life:.45 + Math.random() * .4, size:1.1 + Math.random() * 1.4}); }
  for(let i = spray.length - 1; i >= 0; i--){ const o = spray[i]; o.life -= dt; if(o.life <= 0){ spray.splice(i, 1); continue; } o.v[1] -= (o.g ?? (wet ? 6 : 1.5)) * dt; o.v = mul(o.v, 1 - (o.drag ?? 2.2) * dt); o.p = madd(o.p, o.v, dt); }
  throwClods(dt);
}
// mud clods off the back wheels in the mud: dark lumps flung up and back with the wheels' speed (harder when they spin), arcing down
// and lying a moment where they land. Their own few points, drawn after the spray in one dark brown
let clodsLanded = 0; const CLODN = 160, clods = [], clodData = new Float32Array(CLODN * 4), clodVao = gl.createVertexArray(), clodBuf = gl.createBuffer();
gl.bindVertexArray(clodVao); gl.bindBuffer(gl.ARRAY_BUFFER, clodBuf); gl.bufferData(gl.ARRAY_BUFFER, clodData.byteLength, gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12); gl.bindVertexArray(null);
function throwClods(dt){
  const s = sled, q = quad, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]), wr = q.w * QD.rr, sp = Math.abs(wr), wet = q.depth > .03;
  if(!skier.on && !(fall && fall.dunk) && !wet && (sp > .6 || q.wspin > .5)) for(let n = 2; n < 4; n++){ const m = q.md[n]; if(!(q.N[n] > 0) || m < .12) continue;
    const w = QWH[n], hub = add(add(add(s.p, mul(R, w[0] - QD.cg[0])), mul(U, w[1] - QD.cg[1] + q.rise[n])), mul(F, w[2] - QD.cg[2])), back = wr < 0 ? -1 : 1;
    for(let k = Math.min(110, m * (sp * 6 + q.wspin * 26)) * dt + Math.random(); k >= 1 && clods.length < CLODN; k--){ const r = Math.random();
      clods.push({p:add(add(add(hub, mul(F, -back * (.2 + .06 * Math.random()))), mul(U, -.04 + .1 * Math.random())), mul(R, (Math.random() - .5) * .2)),
        v:add(add(add(mul(s.v, .45), mul(F, -back * ((.35 + .5 * r) * sp + 2.2 * q.wspin * Math.random()))), mul(U, Math.min(6.5, 1.6 + 2.6 * Math.random() + .12 * sp))), mul(R, (Math.random() - .5) * 2.4 + (w[0] > 0 ? .5 : -.5))),
        life:1.6, size:3.4 + Math.random() * 1.8, down:false}); } }
  for(let i = clods.length - 1; i >= 0; i--){ const o = clods[i]; o.life -= dt; if(o.life <= 0){ clods.splice(i, 1); continue; } if(o.down) continue;
    o.v[1] -= 9.8 * dt; o.v = mul(o.v, 1 - .25 * dt); o.p = madd(o.p, o.v, dt); const g = heightAt(o.p[0], o.p[2]) + .1; if(o.p[1] < g && o.v[1] < 0){ o.p[1] = g; o.down = true; clodsLanded++; o.life = Math.min(o.life, .5 + .4 * Math.random()); } }
}

// ---- Into the lake on the quad: the cliff gag's timing, wet. It noses in with a splash and goes under while the camera stays at the
// surface; the engine drowns, a scream glugs up from under the water, a big bubble, a pause, one last small one, and he's back on the
// shore, facing away, dripping. Any key or tap skips it. Fords and creeks keep their bog-down; this is only the lake, over the hubs at its
// edge. The sounds are the owner's picks (sounds/README.md), timed as in their reference mix from the splash on; nothing is synthesised
const DUNK_LINES = ["Turns out the quad doesn't float.", 'Lake 1, quad 0.', "I'll be picking pondweed out of this toque for a week."];
const DUNK_CUES = [[0, 'splash'], [.18, 'engine-drown'], [.6, 'scream-under'], [.6, 'glug'], [3.35, 'bubble-big'], [4.25, 'bubble-last']];      // [seconds after the splash, sound]
const DUNK_BURSTS = [[.9, 2, .45], [1.45, 1, .4], [1.95, 2, .5], [2.55, 1, .4], [3.05, 1, .45], [3.35, 4, 1.2], [4.25, 1, .55]];      // [when, how many bubbles, how big]: glugs, the big one, a pause, the last small one
const DUNK_END = 4.6, DUNK_SOUNDS = DUNK_CUES.map(c => c[1]);
let drip = 0;
function startDunk(){
  const s = sled, F = qrot(s.q, [0, 0, 1]), d = norm2([F[0], F[2]]), lvl = heightAt(s.p[0], s.p[2]) + (POND?.wd && inPond(s.p[0], s.p[2]) ? quadDepth(s.p[0], s.p[2]) : 0), sp = Math.max(2, Math.min(8, Math.hypot(s.v[0], s.v[2])));
  const spot = [s.p[0] + d[0] * sp * .45, lvl, s.p[2] + d[1] * sp * .45];
  fall = {t:0, scream:null, ledge:null, dunk:{p0:[...s.p], d, sp, spot, yaw:Math.atan2(F[0], F[2]), next:0, cue:0, skip:false, snd:[]}};
  if(camMode){ const eye = [spot[0] - d[0] * 5, lvl + 1.4, spot[2] - d[1] * 5]; cam.p = eye; }      // from his eyes: step back to the bank and watch
  cam.look = [spot[0], lvl + .3, spot[2]];
  for(let i = 0; i < 90 && spray.length < SPRAY; i++){ const a = Math.random() * Math.PI * 2, r = Math.random();      // the splash
    spray.push({p:[s.p[0] + d[0] * .9 + Math.cos(a) * r * .6, lvl + .1, s.p[2] + d[1] * .9 + Math.sin(a) * r * .6], v:[Math.cos(a) * (1 + r * 2.5) + d[0] * sp * .3, 2.5 + Math.random() * 4.5, Math.sin(a) * (1 + r * 2.5) + d[1] * sp * .3], g:9, drag:.6, life:.7 + Math.random() * .6, size:1.2 + Math.random() * 1.8}); }
  dunkRings(spot, 1.4, 1.2);
}
// if scream-under.wav is ever missing: the ride's own scream, slowed, low-passed and wobbling. Still the real recording, nothing made up
function muffled(n, dur){
  if(!SND[n]) return null; const src = ears.createBufferSource(), lp = ears.createBiquadFilter(), g = ears.createGain(), T = ears.currentTime, N = 48, rate = new Float32Array(N), gain = new Float32Array(N);
  for(let i = 0; i < N; i++){ const x = i / (N - 1) * dur; rate[i] = .6 + .07 * Math.sin(x * 8.5) + .03 * Math.sin(x * 21); gain[i] = SND[n].vol * (.8 + .2 * Math.sin(x * 15)) * clamp((dur - x) / .9, 0, 1); }
  src.buffer = SND[n].buf; lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 5; src.connect(lp); lp.connect(g); g.connect(master);
  src.playbackRate.setValueCurveAtTime(rate, T, dur); g.gain.setValueCurveAtTime(gain, T, dur); src.start(T, .1); src.stop(T + dur); return src;
}
function dunkRings(c, r0, k){ for(let i = 0; i < 26 && spray.length < SPRAY; i++){ const a = i / 26 * Math.PI * 2; spray.push({p:[c[0] + Math.cos(a) * r0 * .3, c[1] + .03, c[2] + Math.sin(a) * r0 * .3], v:[Math.cos(a) * 1.3 * k, 0, Math.sin(a) * 1.3 * k], g:0, drag:1.4, life:1.1, size:.7}); } }
function dunkTick(dt){
  const f = fall, D = f.dunk, s = sled; f.t += dt; const t = f.t;
  // under it goes: a short glide, nose first, and down out of sight below the surface
  const glide = D.sp * .45 * (1 - Math.exp(-t * 2.5)), down = 1.9 * smooth(0, 1.2, t);
  s.p = [D.p0[0] + D.d[0] * glide, D.p0[1] - down, D.p0[2] + D.d[1] * glide]; s.v = [0, 0, 0]; s.w = [0, 0, 0];
  s.q = qmul(qaxis([0, 1, 0], D.yaw), qaxis([1, 0, 0], .75 * smooth(0, .7, t))); quad.w *= Math.exp(-dt * 4);
  while(D.cue < DUNK_CUES.length && t >= DUNK_CUES[D.cue][0]){ const n = DUNK_CUES[D.cue++][1];      // the sounds, on the game's clock
    if(!ears) continue; if(n === 'scream-under' && !SND[n]) fall.scream = muffled('scream', 2.7); else D.snd.push(playOnce(n, 1)); }
  while(D.next < DUNK_BURSTS.length && t >= DUNK_BURSTS[D.next][0]){ const [, n, b] = DUNK_BURSTS[D.next++];
    for(let i = 0; i < n && spray.length < SPRAY; i++) spray.push({p:[D.spot[0] + (Math.random() - .5) * .9, D.spot[1] + .02, D.spot[2] + (Math.random() - .5) * .9], v:[0, .5 + Math.random() * .6, 0], g:2.2, drag:1, life:.28 + Math.random() * .15, size:1.6 * b + Math.random() * b});
    dunkRings(D.spot, .5 + b * .4, .45 + b * .35); }
  if(!D.skip){ const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; if(t > .4 && pads.some(p => p.buttons.some(b => b.pressed))) D.skip = true; }
  if(D.skip && t > .4 || t >= DUNK_END) endDunk();
}
// back on the shore: where you were last on dry ground (or the nearest trail), turned away from the water, on the quad, dripping
function endDunk(){
  const D = fall.dunk; for(const n of D.snd) try { n?.stop(); } catch {} endFall();
  const d = quad.dry; if(d && Math.hypot(d[0] - D.p0[0], d[1] - D.p0[2]) < 60){ const dx = d[0] - D.p0[0], dz = d[1] - D.p0[2], l = Math.hypot(dx, dz) || 1; placeAt(d[0], d[1], dx / l, dz / l); }
  else placeOnTrail(nearTrail(D.p0[0], D.p0[2]).i);
  snapCam(); drip = 3; toast = {text:DUNK_LINES[Math.floor(Math.random() * DUNK_LINES.length)], until:clock + 3};
}
for(const ev of ['keydown', 'pointerdown']) addEventListener(ev, () => { if(fall && fall.dunk) fall.dunk.skip = true; });
// ---- The crash gags (the owner's, 23 Dec 2026), the cliff and the lake gags' way: `fall` holds the gag, the vehicle stops dead where
// it is, the camera holds still, a few sounds on the game's clock, any key, tap or button skips it after 0.4 s, and you're set back on
// firm ground. Stuck in the mud (the quad): up on the footrests, both fists in the air, ARRGG. Head-on into a tree: off over the bars,
// smack into the trunk, arms and legs round it, a pause, a quiet ouch. Fast into a rock face (the mountainsides, the gully's walls):
// splat, spread-eagled on it, sliding down. He's the on-foot body (rider_foot.glb), posed here bone by bone: there are no clips for these
const GAG = {treeV:6, headOn:.82, faceV:7, faceNy:.56, stuckT:3, stuckMove:1.2, fly:.3};      // m/s, cos of the angle off square, m/s, the face's normal.y, s, m in that time, s off the seat
const GAG_CUES = {mud:[[.15, 'arrgg']], tree:[[GAG.fly, 'treehit'], [GAG.fly + 1.35, 'ouch']], face:[[GAG.fly, 'splat']]};      // [seconds in, sound]
const GAG_END = {mud:2.5, tree:3.7, face:3.4}, GAG_SOUNDS = ['arrgg', 'treehit', 'ouch', 'splat-1', 'splat-2'];
const GAG_LINES = {mud:["Properly stuck. I'll take a run at it next time.", 'That mud wanted to keep me.', "Note to self: don't stop in the mud."],
  tree:["That tree didn't move. At all.", "I hugged a tree. It didn't hug back.", 'Ouch. I saw that one coming.'],
  face:['The mountain won.', 'Solid rock. Who knew.', "I'll feel that in the morning."]};
let gagHit = null, gagAt = 0, gagNear = 0; const gagBack = [], gagStuck = {t:0, x:0, z:0};      // a hit the physics saw this frame; where you've been on firm ground (newest last)
// firm, open ground for putting you back: no tree within reach, no mud, water, bridge, gully, pond or park, not steep, clear of the yard
function firmSpot(x, z){
  if(normalAt(x, z)[1] < .9 || (SUMMER ? wetSurface(x, z) : surfaceAt(x, z)) === WATER || SUMMER && (surfaceAt(x, z) === ICE || quadDepth(x, z) > .03)) return false;
  if(BRCELL && bridgeAt(x, z) || STUNT && inStunt(x, z)) return false;
  // the creeks and the pond's legs: in winter their ice is good footing (open water's out above), just not up against their rock, banks or trees
  if(CREEK && inCreek(x, z) && (SUMMER || creekPush(x, z, 1.4)) || POND && inPond(x, z) && (SUMMER || pondPush(x, z, 1.4))) return false;
  if(MUDS && [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3], [2.1, 2.1], [-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1]].some(([a, b]) => mudAt(x + a, z + b) > 0)) return false;
  if(BOXES.some(b => x > b[0] - 2 && x < b[2] + 2 && z > b[1] - 2 && z < b[3] + 2)) return false;
  return hitList(x, z).every(o => Math.hypot(o.x - x, o.z - z) > o.r + 1.6);
}
const plainGround = (x, z) => !(BRCELL && bridgeAt(x, z)) && !(CREEK && inCreek(x, z)) && !(POND && inPond(x, z)) && !(STUNT && inStunt(x, z));
// called every frame you're riding (not over a cliff, not on foot)
const gagFree = () => !lap.on && !(STUNT && inStunt(sled.p[0], sled.p[2]));      // not on a timed lap or in the stunt park (as on the main site)
function checkGags(dt){
  const s = sled, sp = Math.hypot(s.v[0], s.v[2]);
  if(!gagFree()){ gagHit = null; return; }
  if(s.ground >= 3 && sp > .5 && clock - gagAt > .3){ gagAt = clock; if(firmSpot(s.p[0], s.p[2])){ gagBack.push([s.p[0], s.p[2], s.v[0] / sp, s.v[2] / sp]); if(gagBack.length > 60) gagBack.shift(); } }
  if(gagHit){ const h = gagHit; gagHit = null; const at = h.o ? [h.o.x, h.o.z] : [h.c[0], h.c[2]];
    if(Math.hypot(at[0] - s.p[0], at[1] - s.p[2]) < (h.o ? h.o.r + 1.5 : 3.5)) return startGag(h); }      // (still right there: not one left over from before a reset)
  const d = sp > 1 ? [s.v[0] / sp, s.v[2] / sp] : [0, 0];
  // into a face: the ground a metre or two ahead rears up steeper than about 56 degrees, where it shows bare rock (and steeper than where you
  // are), square across your way, and you're going at it fast. Snow slopes you could nearly ride up don't count; the gorge's rock walls do
  const n0 = normalAt(s.p[0], s.p[2])[1];
  if(sp > GAG.faceV && s.ground >= 2 && n0 > .6 && plainGround(s.p[0], s.p[2])){ const h0 = heightAt(s.p[0], s.p[2]);
    for(const L of [1.2, 1.8, 2.4]){ const x = s.p[0] + d[0] * L, z = s.p[2] + d[1] * L, n = normalAt(x, z), nh = Math.hypot(n[0], n[2]) || 1, into = -(d[0] * n[0] + d[1] * n[2]) / nh;
      if(n[1] < GAG.faceNy && n0 - n[1] > .15 && into > .7 && sp * into > GAG.faceV && heightAt(x, z) - h0 > L * .9 && plainGround(x, z)){
        let c = null; for(let k = 8; k <= 50 && !c; k++){ const X = s.p[0] + d[0] * k / 10, Z = s.p[2] + d[1] * k / 10; if(heightAt(X, Z) > h0 + 1.5) c = [X, heightAt(X, Z), Z]; }      // he lands up the face, over the bonnet
        if(c) return startGag({kind:'face', c, n:normalAt(c[0], c[2])}); } } }
  // stuck: the quad's back wheels in the mud, the throttle held, and in three seconds it's got nowhere (a metre or so)
  if(QUAD && input.throttle > .5 && quad.mud > .35 && s.ground >= 2){ if(gagStuck.t === 0){ gagStuck.x = s.p[0]; gagStuck.z = s.p[2]; }
    gagStuck.t += dt; if(Math.hypot(s.p[0] - gagStuck.x, s.p[2] - gagStuck.z) > GAG.stuckMove) gagStuck.t = 0; else if(gagStuck.t > GAG.stuckT){ gagStuck.t = 0; return startGag({kind:'mud'}); } }
  else gagStuck.t = Math.max(0, gagStuck.t - dt * 2);
  // the sounds and his on-foot body, fetched the first time one of these might be coming: near mud on the quad, or going fast at trees or a face
  if(clock - gagNear > .5){ gagNear = clock; const ahead = [s.p[0] + d[0] * 10, s.p[2] + d[1] * 10];
    const soon = QUAD && mudNear < 40 || sp > GAG.treeV * .8 && (hitList(ahead[0], ahead[1]).some(o => Math.hypot(o.x - ahead[0], o.z - ahead[1]) < 6) || normalAt(ahead[0], ahead[1])[1] < .75);
    if(soon) gagWant(); }
}
function gagWant(){ if(ears) wantSounds(GAG_SOUNDS, () => {}); if(!FOOT) loadFoot().catch(e => console.warn('walker model', e)); }
// set up the gag: the body's frame (M: right = his left, up, forward, origin), where he leaves the seat, and the camera
function startGag(h){
  const s = sled, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]), f = norm([F[0], 0, F[2]]);
  gagWant(); toast = null; const G = {kind:h.kind, cue:0, skip:false, snd:[], p0:[...s.p], f:[f[0], f[2]]};      // (clears the last line: its own comes after the reset)
  const seat = QUAD ? add(sub(s.p, mul(U, QD.cg[1] - .95)), mul(F, -.1)) : add(add(s.p, mul(U, .42)), mul(F, -.35));      // where his hips are, sitting
  if(h.kind === 'tree'){ const o = h.o, gy = heightAt(o.x, o.z), Fw = norm([o.x - seat[0], 0, o.z - seat[2]]), zc = o.r + .16;
    G.r = o.r; G.zc = zc; G.M = basis(cross([0, 1, 0], Fw), [0, 1, 0], Fw, [o.x - Fw[0] * zc, gy, o.z - Fw[2] * zc]); G.look = [o.x, gy + 1, o.z];
    G.trunk = [o.x, gy - .1, o.z, o.r < .19]; G.cam = gagCam(G.look, [Fw[0], Fw[2]], 4.6, .9); }
  else if(h.kind === 'face'){ const n = h.n, Fw = mul(n, -1), Uw = norm(sub([0, 1, 0], mul(n, n[1])));
    G.M = basis(cross(Uw, Fw), Uw, Fw, h.c); G.look = h.c; G.cam = faceCam(h.c, n); G.wall = !!h.wall; }
  else { const o = QUAD ? add(sub(s.p, mul(U, QD.cg[1] - .36)), mul(F, -.02)) : add(add(s.p, mul(U, -.21)), mul(F, -.2));      // standing on the footrests
    G.M = basis(R, U, F, o); G.look = add(o, mul(U, 1.3)); }
  G.seat = G.M ? toBody(G.M, seat) : [0, .9, 0];
  fall = {t:0, scream:null, ledge:null, gag:G}; s.v = [0, 0, 0]; s.w = [0, 0, 0];
  // the camera: eased in from where it is (from his eyes too) to a few metres off, clear of the trees; for the mud round to the side, to see his face
  if(h.kind === 'mud'){ let best = null; for(const sd of [1, -1]){ const a = .95 * sd, dir = [f[0] * Math.cos(a) + f[2] * Math.sin(a), f[2] * Math.cos(a) - f[0] * Math.sin(a)], p = [G.look[0] + dir[0] * 4.6, 0, G.look[2] + dir[1] * 4.6];
      p[1] = Math.max(G.look[1] + .3, heightAt(p[0], p[2]) + 1.4); const clear = hitList(p[0], p[2]).filter(o => Math.hypot(o.x - p[0], o.z - p[2]) < 2.5).length; if(!best || clear < best[1]) best = [p, clear]; }
    G.cam = best[0]; }
  if(camMode) cam.p = add(add(s.p, mul(f, -4.5)), [0, 1.9, 0]);      // from his eyes: out from behind the bars first
}
// where the camera eases to: back from what he hits along the way he was going and off to one side (to see him past the machine), whichever has no
// trees in the way (not counting the one he's on)
function gagCam(look, fw, back, up){
  let best = null;
  for(const [b, a] of [[back, .75], [back, -.75], [back, 1.1], [back, -1.1], [back, .35], [back + 2, 0]]){ const d = [fw[0] * Math.cos(a) - fw[1] * Math.sin(a), fw[0] * Math.sin(a) + fw[1] * Math.cos(a)], p = [look[0] - d[0] * b, 0, look[2] - d[1] * b];
    p[1] = Math.max(look[1] + up, heightAt(p[0], p[2]) + 1.2); const block = camBlock(p, look);
    if(!best || block < best[1]) best = [p, block]; if(!block) break; }
  return best[0];
}
function camBlock(p, look){ let block = 0;      // how many trunks are in the way (not counting the one he's on)
  for(let i = 1; i < 9; i++){ const x = mix(p[0], look[0], i / 10), z = mix(p[2], look[2], i / 10); block += hitList(x, z).filter(o => Math.hypot(o.x - x, o.z - z) < o.r + .6 && Math.hypot(o.x - look[0], o.z - look[2]) > 1.5).length; }
  return block; }
function faceCam(c, n){      // out from the face behind him, a little to one side (so the machine at the foot isn't in the way), looking at his back
  let best = null;
  for(const a of [.35, -.35, .6, -.6, 0]){ const ca = Math.cos(a), sa = Math.sin(a), d = norm([n[0] * ca - n[2] * sa, Math.max(n[1], .2), n[0] * sa + n[2] * ca]), p = add(c, add(mul(d, 3.6), [0, .25, 0]));
    p[1] = Math.max(p[1], heightAt(p[0], p[2]) + 1.2); const b = camBlock(p, c); if(!best || b < best[1]) best = [p, b]; if(!b) break; }
  return best[0]; }
const toBody = (M, w) => { const o = [M[12], M[13], M[14]], d = sub(w, o); return [d[0] * M[0] + d[1] * M[1] + d[2] * M[2], d[0] * M[4] + d[1] * M[5] + d[2] * M[6], d[0] * M[8] + d[1] * M[9] + d[2] * M[10]]; };      // world to the body's frame
function gagTick(dt){
  const f = fall, G = f.gag, s = sled; f.t += dt; const t = f.t, cues = GAG_CUES[G.kind];
  const k = 1 - Math.exp(-dt * 2.6); cam.p = add(cam.p, mul(sub(G.cam, cam.p), k)); cam.look = add(cam.look, mul(sub(G.look, cam.look), Math.min(1, k * 2)));      // the camera in to him
  s.v = [0, 0, 0]; s.w = [0, 0, 0]; s.rpm += (1500 - s.rpm) * Math.min(1, dt * 3); if(QUAD) quad.w *= Math.exp(-dt * 3);      // the engine drops back to idle
  while(G.cue < cues.length && t >= cues[G.cue][0]){ let n = cues[G.cue][1]; if(n === 'splat') n = Math.random() < .5 ? 'splat-1' : 'splat-2';
    if(ears && !SND[n] && t < cues[G.cue][0] + .5 && SNDINFO?.[n]) break;      // still on its way: give it half a second
    G.cue++; if(ears) G.snd.push(playOnce(n, n === 'ouch' ? .8 : 1, n === 'arrgg' ? .96 + .08 * Math.random() : 1));
    if(n !== 'arrgg' && n !== 'ouch') shake = G.kind === 'face' ? .9 : .75; }
  if(G.kind === 'face' && !G.print && t >= GAG.fly && FOOT?.rig){ G.print = true; addPrint(G); }      // his print on the face
  // a button pressed afresh skips it (not the throttle you were already holding when you hit)
  if(!G.skip){ const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : []; G.held ||= new Set();
    for(const p of pads) p.buttons.forEach((b, i) => { const k = p.index + ':' + i; if(!b.pressed) G.held.delete(k); else if(t < .05) G.held.add(k); else if(!G.held.has(k) && t > .4) G.skip = true; }); }
  if(G.skip && t > .4 || t >= GAG_END[G.kind]) endGag();
}
// Where he's set down after a gag: on the nearest firm, open ground he came by, within about 20 m. Only his own breadcrumbs count (they're
// on his side of everything by definition), newest first, a few metres back (8 out of the mud, 5 off the tree or the face), and only if the
// ground straight between there and here crosses no trunk, rock wall, pond solid, log or open water: so never across a creek, never into or
// out of the pond or the gully. Frozen creek and pond-leg ice is fine footing in winter. Nothing like that within 20 m: backed off along the
// way he came in, 2-6 m (out of the mud, up to 14, or the nearest firm edge), onto firm ground if there is some, or failing that left where
// the machine stopped. He faces the way he was going, turned as little as it takes to
// have a clear way on. (R still finds a trail.)
const GAGSET = {near:20, mud:8, hit:5};
function gagLine(x0, z0, x1, z1){      // nothing solid or wet on the ground straight from one to the other
  const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .5));
  for(let i = 0; i <= n; i++){ const x = mix(x0, x1, i / n), z = mix(z0, z1, i / n);
    if(hitList(x, z).some(o => Math.hypot(o.x - x, o.z - z) < o.r + .3) || CREEK && inCreek(x, z) && creekPush(x, z, .3) || POND && pondPush(x, z, .3)) return false;
    if((SUMMER ? wetSurface(x, z) : surfaceAt(x, z)) === WATER) return false; }
  return true;
}
function gagFacing(x, z, f){      // the heading nearest f with a clear way on: no trunk, rock or solid in the next 5 m
  const ok = d => [1.5, 3, 4.5, 6, 7.5, 9].every(L => { const X = x + d[0] * L, Z = z + d[1] * L; return hitList(X, Z).every(o => Math.hypot(o.x - X, o.z - Z) > o.r + .9) && !(CREEK && inCreek(X, Z) && creekPush(X, Z, .8)) && !(POND && pondPush(X, Z, .8)); });
  for(const a of [0, .3, -.3, .6, -.6, .9, -.9, 1.3, -1.3, 1.8, -1.8, 2.4, -2.4, Math.PI]){ const d = [f[0] * Math.cos(a) - f[1] * Math.sin(a), f[0] * Math.sin(a) + f[1] * Math.cos(a)]; if(ok(d)) return d; }
  return f;
}
function endGag(){
  const G = fall.gag; for(const n of G.snd) try { n?.stop(); } catch {} endFall();
  const p = G.p0, far = G.kind === 'mud' ? GAGSET.mud : GAGSET.hit; let at = null;
  for(let i = gagBack.length - 1; i >= 0 && !at; i--){ const c = gagBack[i], d = Math.hypot(c[0] - p[0], c[1] - p[2]);
    if(d > far && d < GAGSET.near && firmSpot(c[0], c[1]) && gagLine(p[0], p[2], c[0], c[1])) at = c; }
  if(!at){ const f = G.f, Ls = G.kind === 'mud' ? [8, 10, 12, 14, 6, 4.5, 3.5] : [3.5, 4.5, 6, 2.5];      // backed off the way he came in: firm ground first, else anything clear
    const back = firm => { for(const L of Ls){ const x = p[0] - f[0] * L, z = p[2] - f[1] * L;
      if(!at && (!firm || firmSpot(x, z)) && gagLine(p[0], p[2], x, z) && hitList(x, z).every(o => Math.hypot(o.x - x, o.z - z) > o.r + 1)) at = [x, z, f[0], f[1]]; } };
    back(true);
    if(G.kind === 'mud') for(let r = 6; r <= GAGSET.near && !at; r += 2) for(let k = 0; k < 16 && !at; k++){ const a = k / 16 * 6.283, x = p[0] + Math.cos(a) * r, z = p[2] + Math.sin(a) * r;      // the mud: else the nearest firm edge
      if(firmSpot(x, z) && gagLine(p[0], p[2], x, z)) at = [x, z, Math.cos(a), Math.sin(a)]; }
    if(!at) back(false); }
  if(!at) at = [p[0], p[2], G.f[0], G.f[1]];      // where it stopped
  const d = gagFacing(at[0], at[1], norm2([at[2], at[3]])); placeAt(at[0], at[1], d[0], d[1]); sled.fwd = 0;      // (the speedometer from 0 too)
  gagBack.length = 0; snapCam(); toast = {text:GAG_LINES[G.kind][Math.floor(Math.random() * 3)], until:clock + 3};
}
for(const ev of ['keydown', 'pointerdown']) addEventListener(ev, e => { if(fall && fall.gag && !e.repeat) fall.gag.skip = true; });      // (a key held from before doesn't)
// ---- His body in the gags: the rest stance, then each limb aimed in the body's own frame (the rig's bind pose has every bone
// unrotated, so a bone's world turn is just from its bind direction to where it should point), arms and legs by two-bone IK
const GAGP = {A:null, M4:new Float32Array(16)};
function gagAim(rg, A, b, d){
  const hb = rg.head, c = rg.parent.indexOf(b), v = [hb[c * 3] - hb[b * 3], hb[c * 3 + 1] - hb[b * 3 + 1], hb[c * 3 + 2] - hb[b * 3 + 2]], W = qfromto(v, d), [Wp] = boneWorld(rg, A.q, A.p, rg.parent[b]);
  A.q.set(qmul([-Wp[0], -Wp[1], -Wp[2], Wp[3]], W), b * 4);
}
function gagLimb(rg, A, b1, target, pole){      // the hand (foot) onto target, the elbow (knee) bent toward pole; the hand (foot) as the forearm (shin)
  const hb = rg.head, b2 = rg.parent.indexOf(b1), b3 = rg.parent.indexOf(b2), seg = (a, b) => Math.hypot(hb[b * 3] - hb[a * 3], hb[b * 3 + 1] - hb[a * 3 + 1], hb[b * 3 + 2] - hb[a * 3 + 2]);
  const l1 = seg(b1, b2), l2 = seg(b2, b3), [, h1] = boneWorld(rg, A.q, A.p, b1), d = sub(target, h1), dl = len(d) || 1e-4, a = Math.min(dl, (l1 + l2) * .999), t = mul(d, 1 / dl);
  let pp = sub(pole, mul(t, dot(pole, t))); pp = len(pp) > 1e-5 ? norm(pp) : [0, 0, -1];
  const ca = clamp((l1 * l1 + a * a - l2 * l2) / (2 * l1 * a), -1, 1), E = add(h1, add(mul(t, l1 * ca), mul(pp, l1 * Math.sqrt(1 - ca * ca))));
  gagAim(rg, A, b1, sub(E, h1)); gagAim(rg, A, b2, sub(madd(h1, t, a), E)); A.q.set([0, 0, 0, 1], b3 * 4);
}
function gagPose(G, t){
  const m = FOOT, rg = m.rig, A = GAGP.A || (GAGP.A = rigPose(rg.bones.length)), B = rg.bones, bi = n => B.indexOf(n), P = A.p, side = [1, -1];
  clipAt(m.clips.rest, 0, A); const stand = rg.stand, pelvisRot = q => A.q.set(q, 0), local = (n, q) => A.q.set(q, bi(n) * 4);
  if(G.kind === 'mud'){      // up off the seat onto the footrests, both fists up and shaking, head back
    const up = smooth(0, .22, t), sh = smooth(.1, .3, t) * (1 - smooth(2.2, 2.5, t));
    P[0] = 0; P[1] = mix(.55, stand, up); P[2] = 0; pelvisRot(qaxis([1, 0, 0], -.08 * up)); local('chest', qaxis([1, 0, 0], -.14 * sh)); local('head', qaxis([1, 0, 0], -.5 * sh));
    side.forEach((sd, i) => { const L = sd > 0 ? 'L' : 'R', ph = t * 2 * Math.PI * 5.5 + i * Math.PI, rest = [sd * .3, P[1] + .05, .25];
      gagLimb(rg, A, bi('uarm' + L), mix3(rest, [sd * .3, P[1] + .78 + .07 * Math.sin(ph), .14 + .1 * Math.sin(ph + .6)], sh), [sd, -.5, -.2]);
      gagLimb(rg, A, bi('thigh' + L), [sd * .16, 0, .04], [0, 0, 1]); });
    return A; }
  // tree and face: off the seat over the bars, nose first, into the body's spot at GAG.fly; then the hug, or the splat
  const u = clamp(t / GAG.fly, 0, 1), hug = G.kind === 'tree', slide = hug ? .5 * smooth(GAG.fly + .5, GAG.fly + 2.8, t) : .9 * smooth(GAG.fly + .9, GAG.fly + 2.9, t) ** 1.6;      // the splat: a beat stuck, then down slowly
  const squash = hug ? 0 : .05 * Math.exp(-Math.max(0, t - GAG.fly) * 14) * (t > GAG.fly ? 1 : 0), end = hug ? [0, 1.25 - slide, .02] : [0, -.12 - slide, -.14 + squash], arc = Math.sin(Math.PI * u) * .35, at = [mix(G.seat[0], end[0], u), mix(G.seat[1], end[1], u) + arc, mix(G.seat[2], end[2], u)];
  P[0] = at[0]; P[1] = at[1]; P[2] = at[2]; const pitch = 1.25 * Math.sin(Math.PI * Math.min(1, u * 1.1)), q = qaxis([1, 0, 0], pitch), k = smooth(.55, 1, u), rel = o => add(P, qrot(q, o));
  pelvisRot(q); local('head', qaxis([0, 1, 0], (hug ? -1.25 : 1.3) * k)); if(hug) local('chest', qaxis([1, 0, 0], .1 * k));
  side.forEach(sd => { const L = sd > 0 ? 'L' : 'R';
    let arm, leg, ap, lp;
    if(hug){ const rr = G.r + .05, rl = G.r + .08, a = 2, b = 2.2; arm = [sd * Math.sin(a) * rr, P[1] + .45, G.zc - Math.cos(a) * rr]; leg = [sd * Math.sin(b) * rl, P[1] - .2, G.zc - Math.cos(b) * rl]; ap = [sd, 0, -.5]; lp = [sd, .3, 0]; }
    else { arm = rel([sd * .7, .8, .1]); leg = rel([sd * .4, -.84, .08]); ap = [sd * .3, -.4, -1]; lp = [sd * .3, 0, -1]; }      // an X flat on the face: hands out and up, feet wide
    gagLimb(rg, A, bi('uarm' + L), mix3(rel([sd * .24, .55, .45]), arm, k), mix3([sd * .5, 0, -1], ap, k));      // in the air: arms out in front, legs trailing
    gagLimb(rg, A, bi('thigh' + L), mix3(rel([sd * .18, -.62, -.18]), leg, k), mix3([0, 0, 1], lp, k)); });
  return A;
}
let GAGTRUNK = null;      // the spruce he's round: its card shows branches to the ground, not a trunk you could hold on to, so one is drawn while he's on it
function gagTrunk(){ if(GAGTRUNK) return GAGTRUNK; const m = new Mesh(), N = 7;
  for(let j = 0; j < 4; j++) for(let i = 0; i < N; i++){ const a0 = i / N * 6.283, a1 = (i + 1) / N * 6.283, y0 = j / 4, y1 = (j + 1) / 4, r0 = 1 - .2 * y0, r1 = 1 - .2 * y1, col = [.3 + .04 * ((i + j) % 2), .23, .17];
    m.quad([Math.cos(a0) * r0, y0, Math.sin(a0) * r0], [Math.cos(a1) * r0, y0, Math.sin(a1) * r0], [Math.cos(a1) * r1, y1, Math.sin(a1) * r1], [Math.cos(a0) * r1, y1, Math.sin(a0) * r1], col, [0, (y0 + y1) / 2, 0]); }
  return GAGTRUNK = m.upload(); }
// The print he leaves on a face: his spread shape pressed into the snow (scuffed into the grass in summer), a shade darker, laid on the
// ground right under where he hit. Like the tracks it stays: the last four, until you're well away
const PRINTS = [], PRINTC = SUMMER ? [.21, .21, .13] : [.62, .67, .78];
function addPrint(G){
  const rg = FOOT.rig, A = gagPose(G, GAG.fly + .6), bi = n => rg.bones.indexOf(n), M = G.M, R = [M[0], M[1], M[2]], U = [M[4], M[5], M[6]], o = [M[12], M[13], M[14]], up = {dir:[-M[8], -M[9], -M[10]]};
  const xy = n => { const h = boneWorld(rg, A.q, A.p, bi(n))[1]; return [h[0], h[1]]; }, pm = new Mesh();      // across and up the face (the body's x and y)
  const at = (x, y) => { const p = add(o, add(mul(R, x), mul(U, y))); if(G.wall) return add(p, mul(up.dir, .03));      // on the gorge's wall: in its plane
    const ny = Math.max(normalAt(p[0], p[2])[1], .25); return [p[0], heightAt(p[0], p[2]) + .03 / ny, p[2]]; };      // else onto the ground
  const strip = (a, b, w) => { const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1e-4, sx = -d[1] / l * w / 2, sy = d[0] / l * w / 2;
    for(let i = 0; i < 3; i++){ const P = (t, k) => at(a[0] + d[0] * t + sx * k, a[1] + d[1] * t + sy * k); pm.quad(P(i / 3, -1), P((i + 1) / 3, -1), P((i + 1) / 3, 1), P(i / 3, 1), PRINTC, up); } };
  const disc = (c, r) => { for(let k = 0; k < 8; k++){ const a0 = k / 8 * 6.283, a1 = (k + 1) / 8 * 6.283; pm.tri(at(c[0], c[1]), at(c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0)), at(c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1)), PRINTC, up); } };
  const pel = xy('pelvis'), hd = xy('head'), nk = [hd[0] - pel[0], hd[1] - pel[1]], nl = Math.hypot(nk[0], nk[1]) || 1;
  strip([pel[0] - nk[0] / nl * .14, pel[1] - nk[1] / nl * .14], hd, .36); disc([hd[0] + nk[0] / nl * .12, hd[1] + nk[1] / nl * .12], .13);      // body and head
  for(const L of 'LR'){ const a = xy('uarm' + L), e = xy('farm' + L), h = xy('hand' + L), t = xy('thigh' + L), k = xy('shin' + L), f = xy('foot' + L);
    strip(a, e, .14); strip(e, h, .12); strip(h, [h[0] + (h[0] - e[0]) * .4, h[1] + (h[1] - e[1]) * .4], .11); strip(t, k, .18); strip(k, f, .15); disc(f, .09); }
  if(PRINTS.length >= 4) dropPrint(0);
  PRINTS.push({m:pm.upload(), x:o[0], z:o[2]});
}
function dropPrint(i){ const P = PRINTS.splice(i, 1)[0]; gl.deleteVertexArray(P.m.vao); gl.deleteBuffer(P.m.buf); }
function drawPrints(I){      // (inside the ground's pulled-forward pass; I the identity)
  for(let i = PRINTS.length - 1; i >= 0; i--) if(Math.hypot(PRINTS[i].x - sled.p[0], PRINTS[i].z - sled.p[2]) > 350) dropPrint(i);
  for(const P of PRINTS) drawMesh(P.m, I);
}
const gagOff = () => fall && fall.gag && FOOT?.rig;      // his body's off the seat (drawn by drawGag)
function drawGag(u){
  const G = fall.gag, m = FOOT; skinRig(m, gagPose(G, fall.t));
  if(G.trunk && !G.trunk[3] && fall.t >= GAG.fly * .7){      // (a birch card shows its own trunk)
    const [x, y, z] = G.trunk, r = G.r * .8; drawMesh(gagTrunk(), basis([r, 0, 0], [0, 2.6, 0], [0, 0, r], [x, y, z])); }
  gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m, G.M, {map:1, col:[1, 1, 1]});
  if(FOOTHELM && wearingHelmet()){ gl.bindTexture(gl.TEXTURE_2D, FOOTHELM.tex); for(const pt of FOOTHELM.parts){ if(pt.bi < 0) pt.bi = Math.max(0, m.rig.bones.indexOf(pt.bone)); boneMat(m, pt.bi, G.M, GAGP.M4); drawMesh(pt, GAGP.M4, {map:1, col:[1, 1, 1]}); } }
  gl.activeTexture(gl.TEXTURE0);
}

// ---- Track marks: a 256 m square of texture around you that the skis and track press into. When you near its edge it moves
// along by 64 m, keeping what's still inside, so the marks behind you stay for a while.
const MK = 2048, MS = 256, marks = new Uint8Array(MK * MK), MARKS = texture(MK, MK, marks, gl.LINEAR, gl.RED, gl.R8), markO = [0, 0];
let dirty = null;
function followMarks(x, z){
  const tx = Math.round((x - MS / 2) / (MS / 4)) * (MS / 4), tz = Math.round((z - MS / 2) / (MS / 4)) * (MS / 4); if(tx === markO[0] && tz === markO[1]) return;
  const sx = Math.round((tx - markO[0]) / MS * MK), sz = Math.round((tz - markO[1]) / MS * MK); markO[0] = tx; markO[1] = tz;
  const old = marks.slice(); marks.fill(0);
  if(Math.abs(sx) < MK && Math.abs(sz) < MK) for(let j = Math.max(0, -sz); j < Math.min(MK, MK - sz); j++){ const r = (j + sz) * MK; marks.set(old.subarray(r + Math.max(0, sx), r + Math.min(MK, MK + sx)), j * MK + Math.max(0, -sx)); }
  dirty = [0, 0, MK - 1, MK - 1];
}
function press(x, z, r, v){
  const cx = (x - markO[0]) / MS * MK, cz = (z - markO[1]) / MS * MK, rr = r / MS * MK;
  for(let j = Math.floor(cz - rr); j <= Math.ceil(cz + rr); j++) for(let i = Math.floor(cx - rr); i <= Math.ceil(cx + rr); i++){
    if(i < 0 || j < 0 || i >= MK || j >= MK || (i - cx) ** 2 + (j - cz) ** 2 > rr * rr) continue; const k = j * MK + i; marks[k] = Math.max(marks[k], v);
    if(!dirty) dirty = [i, j, i, j]; else { dirty[0] = Math.min(dirty[0], i); dirty[1] = Math.min(dirty[1], j); dirty[2] = Math.max(dirty[2], i); dirty[3] = Math.max(dirty[3], j); }
  }
}
function flushMarks(){
  if(!dirty) return; const [x0, y0, x1, y1] = dirty; dirty = null; gl.bindTexture(gl.TEXTURE_2D, MARKS);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, MK); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y0);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1, gl.RED, gl.UNSIGNED_BYTE, marks);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
}
function leaveTracks(){
  if(QUAD) return quadTracks();
  const s = sled; followMarks(s.p[0], s.p[2]); if(!s.ground) return; const R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]);
  if(s.last && Math.hypot(s.p[0] - s.last[0], s.p[2] - s.last[2]) < .15) return; s.last = s.p.slice();
  const at = (x, z) => add(add(s.p, mul(R, x)), mul(F, z));
  for(const z of [-1.1, -.6]){ const p = at(0, z); if(s.comp[4] > 0 || s.comp[5] > 0) press(p[0], p[2], .3, 200); }
  for(const [n, x] of [[0, -.5], [1, .5]]) if(s.comp[n] > 0){ const p = at(x, 1.0); press(p[0], p[2], .1, 230); }
}

// ---- Snow in the air: falling flakes, and the spray thrown off the track ------------------------------------------
const FLAKES = 3000; let flakeVao; {      // TOD: 900 of them fall under a clear sky, 2400 under cloud, all of them in a heavy snowfall (?snow=)
  const d = new Float32Array(FLAKES * 4); for(let i = 0; i < FLAKES; i++) d.set([hash(i, 1), hash(i, 2), hash(i, 3), 1 + hash(i, 4) * 1.6], i * 4);
  flakeVao = gl.createVertexArray(); gl.bindVertexArray(flakeVao); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12); gl.bindVertexArray(null);
}
const SPRAY = 400, spray = []; const sprayData = new Float32Array(SPRAY * 4), sprayVao = gl.createVertexArray(), sprayBuf = gl.createBuffer();
gl.bindVertexArray(sprayVao); gl.bindBuffer(gl.ARRAY_BUFFER, sprayBuf); gl.bufferData(gl.ARRAY_BUFFER, sprayData.byteLength, gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12); gl.bindVertexArray(null);
let sprayCol = [.6, .52, .4];
function summerSpray(x, z){ const sf = wetSurface(x, z); sprayCol = sf === WATER ? [.8, .87, .9] : sf === POWDER ? [.4, .44, .27] : [.62, .53, .4]; return sf === WATER ? 1.3 : sf === POWDER ? .45 : 1.3; }      // dust off the dirt, bits of grass, spray off the water
function throwSnow(dt){
  if(QUAD) return throwDust(dt);
  const s = sled, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]);
  const rear = s.comp[4] > 0 || s.comp[5] > 0, deep = SUMMER ? summerSpray(s.p[0], s.p[2]) : surfaceAt(s.p[0], s.p[2]) === POWDER ? 1.8 : surfaceAt(s.p[0], s.p[2]) === ICE ? .2 : 1;
  const sideways = Math.abs(dot(s.v, R)), rate = rear && !skier.on ? (input.throttle * 70 + sideways * 14 + (input.brake && s.speed > 3 ? 40 : 0)) * deep : 0;
  for(let k = rate * dt + Math.random(); k >= 1 && spray.length < SPRAY; k--){
    const p = add(add(s.p, mul(F, -1.45)), mul(R, (Math.random() - .5) * .5));
    spray.push({p, v:add(add(mul(F, -(2 + Math.abs(s.fwd) * .35) * Math.random()), mul(U, 1.5 + Math.random() * 2.5)), mul(R, (Math.random() - .5) * 2 + dot(s.v, R) * -.3)), life:.5 + Math.random() * .6, size:1 + Math.random() * 1.5});
  }
  if(SKIHILL_ON) hillSpray(dt);
  for(let i = spray.length - 1; i >= 0; i--){ const o = spray[i]; o.life -= dt; if(o.life <= 0){ spray.splice(i, 1); continue; } o.v[1] -= 6 * dt; o.v = mul(o.v, 1 - 1.8 * dt); o.p = madd(o.p, o.v, dt); }
}

// ---- Sound: real recordings only (sounds/README.md). The engine is three loops crossfaded and pitched by the revs ------
let ears, master, SND = {}, SNDINFO = null, engine = [], windLoop, fallsLoop = null, creekLoop = null;
const ENGINE = QUAD ? ['quad/loop_idle', 'quad/loop_low', 'quad/loop_mid', 'quad/loop_high'] : ['idle', 'mid', 'high'];      // summer: the quad's single, the owner's plain tone
const SOUND_FILES = [...ENGINE, 'land-1', 'land-2', 'wind', 'scream', 'thud'];
async function startSound(){
  if(ears) return; ears = new AudioContext(); master = ears.createGain(); master.gain.value = muted ? 0 : .9; master.connect(ears.destination);
  const info = SNDINFO = await (await fetch('sounds/sounds.json?v=04933ec3')).json();
  // the lake gag's sounds (the quad only; each loads if sounds.json lists it). The summer creek's are fetched later, when wanted (summerWater)
  await Promise.all([...SOUND_FILES, ...(QUAD ? DUNK_SOUNDS.filter(n => info[n]) : [])].map(async n => { SND[n] = {buf:await ears.decodeAudioData(await (await fetch(`sounds/${n}.wav?v=04933ec3`)).arrayBuffer()), vol:info[n][1], rpm:info[n][2]}; }));
  engine = ENGINE.map(n => soundLoop(n)); windLoop = soundLoop('wind');
}
// a loop, silent until its gain is turned up, from a random point in it; through a low-pass filter if asked (the falls, muffled behind the rim)
function soundLoop(n, filtered){ const src = ears.createBufferSource(), g = ears.createGain(), lp = filtered ? ears.createBiquadFilter() : null; src.buffer = SND[n].buf; src.loop = true; g.gain.value = 0;
  if(lp){ lp.type = 'lowpass'; lp.frequency.value = 5200; lp.Q.value = .7; src.connect(lp); lp.connect(g); } else src.connect(g); g.connect(master); src.start(0, Math.random() * SND[n].buf.duration); return {src, g, lp, n}; }
// The summer creek's sounds (sounds/README.md), each fetched the first time it's wanted. The falls: louder the nearer you are, and muffled
// when the ground (the bowl's rim, the gully's walls) is between you and them. The creek: one quiet loop for whatever running water is
// nearest (the creeks and fords, the pond's two legs, the remote creek's gully; not the lake or the pond itself). Wading: a splash a step
const sndWant = {}, WADES = ['wade-1', 'wade-2', 'wade-3', 'wade-4'];
function wantSounds(names, then){ const k = names.join(); if(sndWant[k] || !SNDINFO) return; sndWant[k] = 1;
  Promise.all(names.filter(n => Array.isArray(SNDINFO[n])).map(async n => { SND[n] = {buf:await ears.decodeAudioData(await (await fetch(`sounds/${n}.wav?v=04933ec3`)).arrayBuffer()), vol:SNDINFO[n][1], rpm:SNDINFO[n][2]}; })).then(then, () => {}); }
let runW = null, nearW = 1e9, fallsBlk = 0, wadeStep = null, sndTick = 0;
function runningWater(){      // points every 3-4 m along all running water (game x, z), in 48 m squares
  const G = new Map(), add = (x, z) => { const k = Math.floor(x / 48) * 4096 + Math.floor(z / 48); let a = G.get(k); if(!a) G.set(k, a = []); a.push(x, z); };
  for(const c of VJ.creeks || []){ const p = c.points; for(let i = 0; i + 1 < p.length; i++){ const L = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) || 1;
    for(let t = 0; t < L; t += 4){ const x = mix(p[i][0], p[i + 1][0], t / L), z = -mix(p[i][1], p[i + 1][1], t / L); if(CREEK && inCreek(x, z) || POND && inPond(x, z)) continue; if(surfaceAt(x, z) === WATER) add(x, z); } } }      // (the lake is ICE)
  for(const C of [CREEK?.C, ...(POND?.chans || []).map(ch => ch.C)]) if(C) for(let i = 0; i < C.length; i += 6){ const x = C[i][1], z = -C[i][2]; if(waterDepth(x, z) > .02) add(x, z); }      // the gully's and the pond's own
  return G; }
function nearRunning(x, z){ const i0 = Math.floor(x / 48), j0 = Math.floor(z / 48); let b = 1e18;
  for(let i = i0 - 1; i <= i0 + 1; i++) for(let j = j0 - 1; j <= j0 + 1; j++){ const a = runW.get(i * 4096 + j); if(a) for(let k = 0; k < a.length; k += 2) b = Math.min(b, (a[k] - x) ** 2 + (a[k + 1] - z) ** 2); }
  return Math.sqrt(b); }
function summerWater(t){
  const on = skier.on, p = on ? skier.p : sled.p, ear = [p[0], p[1] + (on ? 1.6 : 1.2), p[2]], A = CREEK?.flow?.at, dA = A ? Math.hypot(ear[0] - A[0], ear[1] - A[1], ear[2] - A[2]) : 1e9;
  if(!runW) runW = runningWater();
  if(sndTick++ % 8 === 0){ nearW = nearRunning(p[0], p[2]);
    if(fallsLoop && dA < 110){ let b = -9; for(let i = 1; i < 12; i++){ const u = i / 12, x = mix(ear[0], A[0], u), z = mix(ear[2], A[2], u); b = Math.max(b, heightAt(x, z) - mix(ear[1], A[1] + 1, u)); } fallsBlk = b; } }      // how far the ground stands above the line from you to the middle of the falls
  if(nearW < 80 || on && waterDepth(p[0], p[2]) > 0) wantSounds(['creek', ...WADES], () => { if(SND.creek) creekLoop = soundLoop('creek'); });
  if(creekLoop) creekLoop.g.gain.setTargetAtTime(SND.creek.vol * .6 * (1 - smooth(2, 45, nearW)), t, .5);      // quiet: about the quad's idle at the water's edge, gone by 45 m
  if(dA < 220) wantSounds(['falls'], () => { if(SND.falls) fallsLoop = soundLoop('falls', true); });
  if(fallsLoop){ const k = smooth(.3, 3, fallsBlk); fallsLoop.g.gain.setTargetAtTime(SND.falls.vol * clamp(1 - dA / 110, 0, 1) ** 2 * mix(1, .6, k), t, .3); fallsLoop.lp.frequency.setTargetAtTime(mix(5200, 550, k), t, .3); }
  if(on && skier.mode !== 'ski' && skier.moving > .15 && !(skier.down > 0)){ const st = Math.floor(skier.phase / Math.PI + .5);      // a footfall at each end of the step cycle
    if(st !== wadeStep){ const first = wadeStep === null, d = waterDepth(p[0], p[2]); wadeStep = st; const n = WADES[Math.floor(Math.random() * 4)];
      if(!first && d > .03 && SND[n]) playOnce(n, .7 + .3 * smooth(.03, .3, d), .9 + Math.random() * .22); } }
}
// Summer mud on the quad (sounds/README.md), fetched the first time you come within about 60 m of mud. The churn loops while the back
// wheels turn in it, louder the more they spin; a splat now and then as a thrown clod lands, each at its own pitch. Volumes: sounds.json
let mudLoop = null, mudNear = 1e9, splatAt = 0, splats = 0;
function summerMud(t){
  if(sndTick % 8 === 0) mudNear = MUDS.reduce((b, h) => Math.min(b, Math.hypot(h.x - sled.p[0], h.z - sled.p[2]) - h.a), 1e9);
  if(mudNear < 60) wantSounds(['mud-churn', 'mud-splat'], () => { if(SND['mud-churn']) mudLoop = soundLoop('mud-churn'); });
  const q = quad, m = skier.on || fall ? 0 : (q.md[2] + q.md[3]) / 2, turn = Math.abs(q.w * QD.rr) + q.wspin;
  if(mudLoop){ mudLoop.want = SND['mud-churn'].vol * smooth(.05, .4, m) * smooth(.3, 2, turn) * mix(.3, 1, smooth(.3, 3, q.wspin)); mudLoop.g.gain.setTargetAtTime(mudLoop.want, t, .12); mudLoop.src.playbackRate.setTargetAtTime(.92 + .2 * smooth(.3, 4, q.wspin), t, .2); }
  if(clodsLanded && SND['mud-splat'] && t - splatAt > .07 + .2 * Math.random()){ splatAt = t; splats++; playOnce('mud-splat', .45 + .55 * Math.random(), .8 + .45 * Math.random()); } clodsLanded = 0;
}
function playOnce(n, v, rate = 1){ if(!SND[n]) return null; const s = ears.createBufferSource(), g = ears.createGain(); s.buffer = SND[n].buf; s.playbackRate.value = rate; g.gain.value = v * SND[n].vol; s.connect(g); g.connect(master); s.start(); return s; }
function sound(){
  if(!engine.length) return; const t = ears.currentTime, r = sled.rpm * parkRev(), pk = parkGain(), thr = skier.on ? 0 : input.throttle;      // parked: heard from where you stand (PARK)
  const w = [clamp(1 - (r - 1700) / 1900, 0, 1), clamp(Math.min((r - 2200) / 2400, (7900 - r) / 2200), 0, 1), clamp((r - 5000) / 2300, 0, 1)], sum = w[0] + w[1] + w[2] || 1;
  if(QUAD){      // the quad: each loop strongest at the revs it was recorded at, faded across to its neighbours; quieter at idle
    const at = engine.map(e => SND[e.n].rpm), w = at.map((a, i) => { const lo = at[i - 1], hi = at[i + 1]; return clamp(r <= a ? (lo === undefined ? 1 : (r - lo) / (a - lo)) : (hi === undefined ? 1 : (hi - r) / (hi - a)), 0, 1); }), sum = w.reduce((a, b) => a + b, 0) || 1, loud = (.6 + .4 * Math.max(thr, clamp((r - 1500) / 2500, 0, 1))) * (fall && fall.dunk ? 0 : 1) * pk;      // drowned in the lake
    engine.forEach((e, i) => { e.src.playbackRate.setTargetAtTime(clamp(r / SND[e.n].rpm, .6, 1.5), t, .04); e.g.gain.setTargetAtTime(Math.sqrt(w[i] / sum) * SND[e.n].vol * loud, t, .05); });
  } else
  engine.forEach((e, i) => { e.src.playbackRate.setTargetAtTime(clamp(r / SND[e.n].rpm, .6, 1.5), t, .04); e.g.gain.setTargetAtTime(Math.sqrt(w[i] / sum) * SND[e.n].vol * (.75 + .25 * thr) * pk, t, .05); });
  const v = len(skier.on ? skier.v : sled.v); windLoop.g.gain.setTargetAtTime(clamp(v / 30, 0, 1) ** 1.5 * SND.wind.vol * .9, t, .2); windLoop.src.playbackRate.setTargetAtTime(.85 + clamp(v / 40, 0, .4), t, .3);
  if(SUMMER) summerWater(t);      // the falls, the creeks, wading
  if(QUAD && MUDS) summerMud(t);      // the mud
  if(landed > 2.5 && !fall){ playOnce(Math.random() < .5 ? 'land-1' : 'land-2', clamp(landed / 9, .25, 1)); } landed = 0;
}
let muted = false; try { muted = localStorage.snowMuted === '1'; } catch {} if(TOD.benchOn) muted = true;
function toggleMute(){ muted = !muted; try { localStorage.snowMuted = muted ? '1' : '0'; } catch {} if(master) master.gain.setTargetAtTime(muted ? 0 : .9, ears.currentTime, .05); }

// ---- Controls: keyboard, a gamepad, or the touch buttons ------------------------------------------------------------
const keys = new Set();
addEventListener('keydown', e => {
  if(asking){ askKey(e); return; } if(mapOpen){ mapKey(e); return; } if(e.repeat) return;
  keys.add(e.code); if(e.code === 'KeyR' && !skier.on) placeOnTrail(nearTrail(sled.p[0], sled.p[2]).i); if(e.code === 'KeyC') camMode = (camMode + 1) % 2; if(e.code === 'KeyN') toggleMute(); if(e.code === 'KeyP') dither = !dither;
  if(e.code === 'KeyM' && running) openMap(); if(['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault(); });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
const touch = {left:0, right:0, gas:0, brake:0, lean:0};
for(const b of document.querySelectorAll('[data-touch]')){
  const k = b.dataset.touch, on = e => { e.preventDefault(); touch[k] = 1; b.classList.add('on'); }, off = e => { e.preventDefault(); touch[k] = 0; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('pointerleave', off);
}
function readInput(){
  const k = c => keys.has(c) ? 1 : 0; let thr = Math.max(k('KeyW'), k('ArrowUp'), touch.gas), brk = Math.max(k('KeyS'), k('ArrowDown'), mvSki() ? 0 : k('Space'), touch.brake), st = Math.max(k('KeyD'), k('ArrowRight'), touch.right) - Math.max(k('KeyA'), k('ArrowLeft'), touch.left);
  const pad = navigator.getGamepads?.()[0];
  if(pad){ const ax = pad.axes[0] || 0; if(Math.abs(ax) > .15) st = ax; thr = Math.max(thr, pad.buttons[7]?.value || 0, pad.buttons[0]?.pressed ? 1 : 0); brk = Math.max(brk, pad.buttons[6]?.value || 0, pad.buttons[1]?.pressed ? 1 : 0);
    if(pad.buttons[3]?.pressed && !readInput.y && !skier.on) placeOnTrail(nearTrail(sled.p[0], sled.p[2]).i); readInput.y = pad.buttons[3]?.pressed;
    if(pad.buttons[8]?.pressed && !readInput.back) openMap(); readInput.back = pad.buttons[8]?.pressed; }
  mvPad(pad); input.throttle = thr; input.brake = brk; input.steer = clamp(st, -1, 1);
  input.lean = Math.max(k('ShiftLeft'), k('ShiftRight'), k('KeyQ'), touch.lean) - k('KeyE');      // the quad: lean back (+) or forward
  if(pad){ const ay = pad.axes[1] || 0; if(Math.abs(ay) > .25) input.lean = clamp(ay, -1, 1); if(pad.buttons[2]?.pressed) input.lean = 1; }
}

// ---- Drawing ------------------------------------------------------------------------------------------------------
const SUN = norm([-.47, .58, .67]), FOG = SUMMER ? [.82, .85, .84] : [.84, .88, .93], TOP = SUMMER ? [.36, .57, .86] : [.5, .66, .86], FOGR = [70, 3200];      // the sun where it is in the cabin's pictures
const SUMMER_LIGHT = {sun:[.6, .53, .4], amb:[.6, .63, .66]};      // a warm summer sun
TOD.bind(SUN, FOG, TOP, FOGR);      // TOD: the look's sun, fog and sky, written into these
let W = 320, H = 240, scale = 1, offX = 0, offY = 0, fbo, sceneTex, depthRb, hud = document.createElement('canvas').getContext('2d'), hudTex = texture(1, 1, new Uint8Array(4), gl.NEAREST), camMode = 0, dither = true;
let noFilter = false, HUDW = 320, HUDH = 240, HUDK = 1;      // debug only (?debug=1): no pixel scaling and no dither; the HUD keeps its low-res size so it stays readable
function resize(){
  const dpr = devicePixelRatio || 1, cw = Math.round(innerWidth * dpr), ch = Math.round(innerHeight * dpr); canvas.width = cw; canvas.height = ch;
  scale = Math.max(1, Math.floor(Math.sqrt(cw * ch / 80000))); W = Math.ceil(cw / scale); H = Math.ceil(ch / scale); offX = Math.floor((cw - W * scale) / 2); offY = Math.floor((ch - H * scale) / 2);
  HUDK = scale; HUDW = W; HUDH = H; if(noFilter && DEBUG){ scale = 1; W = cw; H = ch; offX = offY = 0; }      // debug: the scene at full resolution
  if(fbo){ gl.deleteFramebuffer(fbo); gl.deleteTexture(sceneTex); gl.deleteRenderbuffer(depthRb); }
  sceneTex = texture(W, H, null, gl.NEAREST); depthRb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, depthRb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, W, H);
  fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depthRb);
  hud.canvas.width = W; hud.canvas.height = H; hudAt = -1;
  if(HUDK !== scale){ hud.canvas.width = HUDW; hud.canvas.height = HUDH; }
}
addEventListener('resize', resize);
// a soft snow texture for the ground, blurry like the N64's
const SNOWTEX = (() => { const n = 32, d = new Uint8Array(n * n * 4); for(let j = 0; j < n; j++) for(let i = 0; i < n; i++){ const v = SUMMER ? 168 + 87 * (fbm(i / 4, j / 4, 3) * .45 + hash(i, j) * .55) : 228 + 27 * (fbm(i / 5, j / 5, 3) * .7 + hash(i, j) * .3); d.set([v, v, v, 255], (j * n + i) * 4); } const t = texture(n, n, d, gl.LINEAR, gl.RGBA, gl.RGBA8, gl.REPEAT); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t; })();
// The gully's rock: shale in long beds of uneven thickness that wander a little and pinch out, dark gaps between them where the bed
// above overhangs, its top edge catching the light and here and there a dusting of snow on it (the green channel). It wraps both ways.
const ROCKTEX = (() => { const n = 64, d = new Uint8Array(n * n * 4), B = [], TAU = 2 * Math.PI;
  const wav = (i, k, f) => Math.sin(TAU * f * i / n + k * 2.3) * .5 + Math.sin(TAU * (f + 1) * i / n + k * 5.1) * .5;      // smooth, and repeats every 64
  for(let y = 0; y < n;){ const t = 3 + Math.floor(hash(y, 4.4) ** 1.4 * 9); B.push(y); y += t; }
  const edge = (k, i) => B[k] + 1.3 * wav(i, k, 1) + .6 * wav(i, k + 9, 3);
  for(let i = 0; i < n; i++){ const E = B.map((_, k) => edge(k, i)).concat([edge(0, i) + n]); for(let k = 1; k < E.length; k++) E[k] = Math.max(E[k], E[k - 1] + 1.6);
    for(let j = 0; j < n; j++){ let k = 0, jj = j < E[0] ? j + n : j; while(k + 1 < E.length && jj >= E[k + 1]) k++;
      const lo = E[k], hi = E[k + 1], bk = k % B.length, tone = .28 + .34 * hash(bk, 2.7), gap = wav(i, bk + 4, 2) > -.35, dust = wav(i, bk + 17, 1) > .78 && hash(bk, 8.1) < .3;
      let v = tone + .2 * (fbm(i / 13 + bk * 3, jj / 1.7, 3) - .5) + .1 * (hash(i, j) - .5), g = 0;
      if(jj - lo < 1.5 && gap) v *= .3;      // the dark gap under the bed above, broken now and then
      else if(hi - jj < 1.2){ v *= 1.2; if(dust) g = .55; }      // the bed's top edge, lit, sometimes snow on it
      else if(jj - lo < 2) v *= .85;
      d.set([clamp(v, 0, 1) * 255, g * 255, 0, 255], (j * n + i) * 4); } }
  const t = texture(n, n, d, gl.NEAREST, gl.RGBA, gl.RGBA8, gl.REPEAT); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); return t; })();
// name, left and right edge in trees.png, width and height in metres (tools/pack_cards.py prints these)
const CARDS = SUMMER ? [['spruce_tall', 0.0, 0.09766, 3.23, 8.32], ['spruce_med', 0.10156, 0.19727, 2.45, 6.36], ['spruce_small', 0.20117, 0.30664, 1.58, 3.75], ['spruce_large', 0.31055, 0.41406, 4.41, 10.69], ['poplar_a', 0.41797, 0.51172, 3.25, 8.61], ['poplar_b', 0.51562, 0.63086, 2.64, 5.73], ['fireweed', 0.63477, 0.74805, 0.55, 1.22], ['arnica', 0.75195, 0.95508, 0.41, 0.5]]      // summer_trees.png (tools/render_summer_cards.py)
  : [['spruce_tall', 0.0, 0.09766, 3.23, 8.32], ['spruce_med', 0.10156, 0.19922, 2.47, 6.36], ['spruce_small', 0.20312, 0.30859, 1.58, 3.75], ['spruce_large', 0.3125, 0.41602, 4.41, 10.69], ['birch_a', 0.41992, 0.50586, 2.89, 8.47], ['birch_b', 0.50977, 0.60938, 2.24, 5.58]];
const mip = {bias:-.8, keep:.5};      // tree mipmaps: picked by eye with sliders, sharp enough without flicker, solid far off
let treeTex = null; { const im = new Image(); im.onload = () => { treeTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, treeTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }; im.src = SUMMER ? 'summer_trees.png?v=04933ec3' : 'trees.png?v=04933ec3'; }
// ---- The snowmobile model (models/snowmobile.glb): an orange vintage sled. Read straight from the file, then split into its parts
// so the skis can steer and ride the bumps and the bars can turn. It is scaled up a little and set so its skis sit on the physics' ski springs.
const SM = {scale:1.25, at:[0, -.42, .25], skiPivot:[.29, 0, .58], barPivot:[0, .76, .07]};
let MODEL = null;
async function loadSledModel(url){
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3}[a.type];
    return a.componentType === 5126 ? new Float32Array(buf.slice(o, o + n * 4)) : a.componentType === 5123 ? new Uint16Array(buf.slice(o, o + n * 2)) : new Uint32Array(buf.slice(o, o + n * 4)); };
  const prims = J.meshes.map(m => m.primitives[0]), [main, glass] = prims;
  const P = acc(main.attributes.POSITION), N = acc(main.attributes.NORMAL), T = acc(main.attributes.TEXCOORD_0), I = acc(main.indices), nv = P.length / 3;
  // which loose part each triangle belongs to (parts touch at shared corners)
  const par = Int32Array.from({length:nv}, (_, i) => i), find = a => { while(par[a] !== a) a = par[a] = par[par[a]]; return a; }, join = (a, b) => { par[find(a)] = find(b); };
  const seen = new Map(); for(let i = 0; i < nv; i++){ const k = `${P[i * 3].toFixed(4)},${P[i * 3 + 1].toFixed(4)},${P[i * 3 + 2].toFixed(4)}`; if(seen.has(k)) join(i, seen.get(k)); else seen.set(k, i); }
  for(let t = 0; t < I.length; t += 3){ join(I[t], I[t + 1]); join(I[t], I[t + 2]); }
  const box = new Map(); for(let i = 0; i < nv; i++){ const r = find(i), b = box.get(r) || [9, 9, 9, -9, -9, -9]; for(let k = 0; k < 3; k++){ b[k] = Math.min(b[k], P[i * 3 + k]); b[k + 3] = Math.max(b[k + 3], P[i * 3 + k]); } box.set(r, b); }
  const partOf = r => { const b = box.get(r); if(b[2] > .2 && b[4] < .3 && Math.min(Math.abs(b[0]), Math.abs(b[3])) > .2) return b[0] < 0 ? 'skiL' : 'skiR';
    if(b[1] > .65 && b[2] > -.05 && b[5] < .15) return 'bars'; return 'body'; };
  const groups = {body:[], skiL:[], skiR:[], bars:[]}, S = SM.scale;
  const place = (g, x, y, z) => g === 'body' ? [x * S + SM.at[0], y * S + SM.at[1], z * S + SM.at[2]] : g === 'bars' ? [(x - SM.barPivot[0]) * S, (y - SM.barPivot[1]) * S, (z - SM.barPivot[2]) * S]
    : [(x - Math.sign(x) * SM.skiPivot[0]) * S, (y - SM.skiPivot[1]) * S, (z - SM.skiPivot[2]) * S];
  for(let t = 0; t < I.length; t += 3){ const g = groups[partOf(find(I[t]))]; for(let k = 0; k < 3; k++){ const i = I[t + k], x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
    g.push(...place(g === groups.body ? 'body' : g === groups.bars ? 'bars' : 'ski', x, y, z), N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]); } }
  const vao = d => { const a = new Float32Array(d), v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 32, 24);
    gl.bindVertexArray(null); return {vao:v, n:a.length / 8}; };
  const out = {}; for(const k in groups) out[k] = vao(groups[k]);
  // the windshield: see-through, its own tint
  const GP = acc(glass.attributes.POSITION), GN = acc(glass.attributes.NORMAL), GI = acc(glass.indices), gd = [];
  for(const i of GI) gd.push(...place('body', GP[i * 3], GP[i * 3 + 1], GP[i * 3 + 2]), GN[i * 3], GN[i * 3 + 1], GN[i * 3 + 2], 0, 0);
  out.glass = vao(gd); out.glassCol = J.materials[glass.material].pbrMetallicRoughness.baseColorFactor;
  // its painted texture
  const im = J.images[J.textures[J.materials[main.material].pbrMetallicRoughness.baseColorTexture.index].source], v = J.bufferViews[im.bufferView];
  const bmp = await createImageBitmap(new Blob([new Uint8Array(buf, bin + (v.byteOffset || 0), v.byteLength)], {type:im.mimeType}));
  out.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, out.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  out.rider = buildRider(-.21, .23, [.02, -.28]);      // boots on the running boards
  MODEL = out;
}
if(QUAD) loadQuadModel('models/quad.glb?v=04933ec3').catch(e => console.warn('quad model', e)); else loadSledModel('models/snowmobile.glb?v=04933ec3').catch(e => console.warn('sled model', e));
// ---- The quad's model (models/quad.glb, summer only): 14 parts in a tree, each with its origin where it turns (for_ride.md). Read the
// tree as it is (translations only), then every frame each part's joint is set from the ride: the bars and hubs steer, the wheels roll,
// the front arms and springs follow each wheel's travel, the swingarm the rear axle's, and the axle turns both rear wheels as one.
let QMODEL = null;
async function loadQuadModel(url){
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3}[a.type];
    return a.componentType === 5126 ? new Float32Array(buf.slice(o, o + n * 4)) : a.componentType === 5123 ? new Uint16Array(buf.slice(o, o + n * 2)) : new Uint32Array(buf.slice(o, o + n * 4)); };
  const nodes = J.nodes.map(nd => {
    const o = {name:nd.name, t:nd.translation || [0, 0, 0], kids:nd.children || [], m:null}; if(nd.mesh === undefined) return o;
    const pr = J.meshes[nd.mesh].primitives[0], P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), d = new Float32Array(I.length * 8);
    I.forEach((i, k) => d.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]], k * 8));
    const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 32, 24);
    gl.bindVertexArray(null); o.m = {vao, n:I.length}; return o; });
  const im = J.images[0], v = J.bufferViews[im.bufferView], bmp = await createImageBitmap(new Blob([new Uint8Array(buf, bin + (v.byteOffset || 0), v.byteLength)], {type:im.mimeType}));
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  QMODEL = {nodes, root:J.scenes[0].nodes[0], tex};
}
function trs(t, ax = null, a = 0, sy = 1){      // translate, then turn by a about the unit axis ax, then stretch along y: column-major 4x4
  const [x, y, z] = ax || [1, 0, 0], c = Math.cos(a), s = Math.sin(a), k = 1 - c;
  return new Float32Array([c + x * x * k, y * x * k + z * s, z * x * k - y * s, 0, (x * y * k - z * s) * sy, (c + y * y * k) * sy, (z * y * k + x * s) * sy, 0, x * z * k + y * s, y * z * k - x * s, c + z * z * k, 0, t[0], t[1], t[2], 1]);
}
const QSTEM = norm([0, .954, -.30]), armAngle = rise => Math.asin(clamp((rise - .121) / .271, -1, 1)) + .463;
function quadJoint(nd){
  const q = quad, st = sled.steer, t = nd.t, r = q.rise;
  switch(nd.name){
    case 'bars': return trs(t, QSTEM, st * .59);      // 20 degrees at full lock, as far as the sled's bars go, so the rider's gloves (posed for those) stay on the grips
    case 'hub_FL': return trs([t[0], t[1] + r[0], t[2]], [0, 1, 0], st);
    case 'hub_FR': return trs([t[0], t[1] + r[1], t[2]], [0, 1, 0], st);
    case 'wheel_FL': return trs(t, [1, 0, 0], q.roll[0] / .268);
    case 'wheel_FR': return trs(t, [1, 0, 0], q.roll[1] / .268);
    case 'arm_L': return trs(t, [0, 0, 1], armAngle(r[0]));
    case 'arm_R': return trs(t, [0, 0, 1], -armAngle(r[1]));
    case 'spring_FL': return trs(t, null, 0, 1 - 1.02 * r[0] / .391);
    case 'spring_FR': return trs(t, null, 0, 1 - 1.02 * r[1] / .391);
    case 'swingarm': return trs(t, [1, 0, 0], Math.asin(clamp(((r[2] + r[3]) / 2 - .053) / .473, -1, 1)) + .112);
    case 'axle_R': return trs(t, [1, 0, 0], q.axle);
    default: return trs(t);
  }
}
function quadNode(i, PM){ const nd = QMODEL.nodes[i], M = mmul(PM, quadJoint(nd)); if(nd.m) drawMesh(nd.m, M, {map:1, col:[1, 1, 1]}); for(const k of nd.kids) quadNode(k, M); }
function drawQuad(u, R, U, F){      // the quad, and you on it (rider_quad.glb, with the sled rider's poses) unless you've stepped off
  const s = sled, o = sub(sub(s.p, mul(U, QD.cg[1])), mul(F, QD.cg[2])), Mb = basis(R, U, F, o);
  gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2);
  if(YOU && !skier.on && !gagOff()){ const b = clamp(s.steer / QD.lock, -1, 1), l = clamp(s.lean, -1, 1), w = {barLeft:Math.max(0, b), barRight:Math.max(0, -b), leanLeft:Math.max(0, l), leanRight:Math.max(0, -l)};
    const back = -.16 * clamp(quad.shift, -1, 1) * Math.min(1.5, QT.shift), M = mmul(Mb, mmul(trs([0, .52 + .42, -.06 - .35], [1, 0, 0], back), trs([0, -.42, .35])));      // leaning back (or forward) about the seat
    pose(YOU, w); gl.bindTexture(gl.TEXTURE_2D, YOU.tex); drawMesh(YOU, M, {map:1, col:[1, 1, 1]});
    if(HELMET && wearingHelmet()){ pose(HELMET, w); gl.bindTexture(gl.TEXTURE_2D, HELMET.tex); drawMesh(HELMET, M, {map:1, col:[1, 1, 1]}); } }
  else if(skier.on && HELMET && wearingHelmet()){ pose(HELMET, {}); gl.bindTexture(gl.TEXTURE_2D, HELMET.tex); drawMesh(HELMET, mmul(Mb, trs(HELMET_SEAT.quad)), {map:1, col:[1, 1, 1]}); }      // stepped off: left on the seat
  if(QMODEL){ gl.disable(gl.CULL_FACE); gl.bindTexture(gl.TEXTURE_2D, QMODEL.tex); quadNode(QMODEL.root, Mb); gl.enable(gl.CULL_FACE); }
  gl.activeTexture(gl.TEXTURE0);
}
// ---- You (models/rider.glb): the player's own model, already seated in the sled's space, boots on the footboards and gloves on the grips.
// Until it loads, or if it can't, the box-built rider above stands in.
async function loadPart(url){
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3}[a.type];
    return a.componentType === 5126 ? new Float32Array(buf.slice(o, o + n * 4)) : a.componentType === 5123 ? new Uint16Array(buf.slice(o, o + n * 2)) : new Uint32Array(buf.slice(o, o + n * 4)); };
  const pr = J.meshes[0].primitives[0], P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), d = [];
  // positions in a buffer of their own, so the baked poses (morph targets, by name) can be blended in each frame without resending the rest
  const pos = new Float32Array(I.length * 3), rest = new Float32Array(I.length * 5), poses = {};
  I.forEach((i, k) => { pos.set(P.subarray(i * 3, i * 3 + 3), k * 3); rest.set([N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]], k * 5); });
  (pr.targets || []).forEach((t, j) => { const D = acc(t.POSITION), e = new Float32Array(I.length * 3); I.forEach((i, k) => e.set(D.subarray(i * 3, i * 3 + 3), k * 3)); poses[J.meshes[0].extras?.targetNames?.[j] ?? j] = e; });
  const vao = gl.createVertexArray(), pb = gl.createBuffer(), rb = gl.createBuffer(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, pos, Object.keys(poses).length ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 0); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 20, 12); gl.bindVertexArray(null);
  const im = J.images[J.textures[J.materials[pr.material].pbrMetallicRoughness.baseColorTexture.index].source], v = J.bufferViews[im.bufferView];
  const bmp = await createImageBitmap(new Blob([new Uint8Array(buf, bin + (v.byteOffset || 0), v.byteLength)], {type:im.mimeType}));
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return {vao, n:I.length, tex, pb, base:pos, poses, now:new Float32Array(pos.length), w:''};
}
function pose(m, w){      // blend the baked poses, w = {name: weight}; only resent when the weights have moved
  const key = Object.values(w).map(v => Math.round(v * 50)).join(); if(key === m.w) return; m.w = key; const o = m.now; o.set(m.base);
  for(const [name, k] of Object.entries(w)){ const e = m.poses[name]; if(!e || Math.abs(k) < .01) continue; for(let i = 0; i < o.length; i++) o[i] += e[i] * k; }
  gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, o);
}
// ---- On foot the rider is skinned, not morphed (models/rider_foot.glb: 15 bones, up to 4 weights a vertex, clips stored as bone
// rotations): arms and legs turn about their joints instead of sliding in straight lines and shrinking the way blended morph
// targets do. The helmet, snowshoes and skates are rigid and ride on a bone (head, footL, footR). See rig/foot2 for the build.
async function loadRig(url){
  const buf = await (await fetch(url)).arrayBuffer(), dv = new DataView(buf), jl = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 20 + jl + 8;
  const acc = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], o = bin + (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count * {SCALAR:1, VEC2:2, VEC3:3, VEC4:4}[a.type];
    const T = {5126:Float32Array, 5123:Uint16Array, 5125:Uint32Array, 5121:Uint8Array, 5122:Int16Array}[a.componentType], x = new T(buf.slice(o, o + n * T.BYTES_PER_ELEMENT));
    if(!a.normalized) return x; const s = {5121:255, 5122:32767, 5123:65535}[a.componentType]; return Float32Array.from(x, e => Math.max(-1, e / s)); };
  const me = J.meshes[0], pr = me.primitives[0], ex = me.extras || {}, P = acc(pr.attributes.POSITION), N = acc(pr.attributes.NORMAL), T = acc(pr.attributes.TEXCOORD_0), I = acc(pr.indices), n = I.length;
  const im = J.images[J.textures[J.materials[pr.material].pbrMetallicRoughness.baseColorTexture.index].source], iv = J.bufferViews[im.bufferView];
  const bmp = await createImageBitmap(new Blob([new Uint8Array(buf, bin + (iv.byteOffset || 0), iv.byteLength)], {type:im.mimeType}));
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const m = {tex, n};
  if(ex.rig){      // the body: bind-pose mesh, skinned on the CPU into a buffer of positions + normals per drawn vertex
    const rg = ex.rig, nb = rg.bones.length, clips = {}, uv = new Float32Array(n * 2);
    for(const [k, c] of Object.entries(ex.clips)) clips[k] = {n:c.n, grid:c.grid, nb, q:acc(c.rot), p:acc(c.pos), lw:c.lw, hp:c.hp};
    I.forEach((i, k) => { uv[k * 2] = T[i * 2]; uv[k * 2 + 1] = T[i * 2 + 1]; });
    m.vao = gl.createVertexArray(); m.pb = gl.createBuffer(); m.out = new Float32Array(n * 6); const ub = gl.createBuffer(); gl.bindVertexArray(m.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferData(gl.ARRAY_BUFFER, m.out, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
    gl.bindBuffer(gl.ARRAY_BUFFER, ub); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 8, 0);
    let lie = 9; for(let f = 0; f < clips.faceplant.n; f++) lie = Math.min(lie, clips.faceplant.p[f * 3 + 1]);
    Object.assign(m, {rig:{bones:rg.bones, parent:rg.parent, head:Float32Array.from(rg.head), blade:Object.entries(rg.blade).map(([bn, pts]) => [rg.bones.indexOf(bn) * 12, pts]), snow:rg.snow, lie, stand:clips.rest.p[1]}, clips, P, N, I, J:acc(pr.attributes.JOINTS_0), W:acc(pr.attributes.WEIGHTS_0),
      vp:new Float32Array(P.length), vn:new Float32Array(N.length), R:new Float32Array(nb * 9), H:new Float32Array(nb * 3), S:new Float32Array(nb * 12), key:new Float32Array(nb * 4 + 3).fill(9)});
  } else {      // a rigid prop: one draw per part, each with its bone's matrix (skis_rig.glb also brings the skier's poses)
    if(ex.clips){ m.clips = {}; for(const [k, c] of Object.entries(ex.clips)) m.clips[k] = {n:c.n, grid:c.grid, q:acc(c.rot), p:acc(c.pos)}; m.ik = ex.ik; }
    const d = new Float32Array(n * 8), b = gl.createBuffer(); I.forEach((i, k) => d.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]], k * 8));
    gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    m.parts = (ex.parts || [{bone:'pelvis', first:0, count:n}]).map(pt => { const vao = gl.createVertexArray(), o = pt.first * 32; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, o); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, o + 12); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 32, o + 24);
      return {vao, n:pt.count, bone:pt.bone, bi:-1}; });
  }
  gl.bindVertexArray(null); return m;
}
// poses: {q: a quaternion (x, y, z, w) per bone, local to its parent; p: the root (pelvis) position}
const rigPose = nb => ({q:new Float32Array(nb * 4), p:new Float32Array(3)});
function qslerp(a, ai, b, bi, t, o, oi){
  const ax = a[ai], ay = a[ai + 1], az = a[ai + 2], aw = a[ai + 3]; let bx = b[bi], by = b[bi + 1], bz = b[bi + 2], bw = b[bi + 3], d = ax * bx + ay * by + az * bz + aw * bw;
  if(d < 0){ d = -d; bx = -bx; by = -by; bz = -bz; bw = -bw; }
  let wa = 1 - t, wb = t; if(d < .9995){ const th = Math.acos(d), s = Math.sin(th); wa = Math.sin(wa * th) / s; wb = Math.sin(t * th) / s; }
  const x = wa * ax + wb * bx, y = wa * ay + wb * by, z = wa * az + wb * bz, w = wa * aw + wb * bw, l = 1 / Math.hypot(x, y, z, w); o[oi] = x * l; o[oi + 1] = y * l; o[oi + 2] = z * l; o[oi + 3] = w * l;
}
function poseMix(A, B, t, O){ for(let i = 0; i < A.q.length; i += 4) qslerp(A.q, i, B.q, i, t, O.q, i); for(let k = 0; k < 3; k++) O.p[k] = A.p[k] + (B.p[k] - A.p[k]) * t; }
function clipMix(c, i, j, t, O){      // between frames i and j of a clip
  for(let b = 0; b < c.nb; b++) qslerp(c.q, (i * c.nb + b) * 4, c.q, (j * c.nb + b) * 4, t, O.q, b * 4); for(let k = 0; k < 3; k++) O.p[k] = c.p[i * 3 + k] + (c.p[j * 3 + k] - c.p[i * 3 + k]) * t;
}
function clipAt(c, u, O){ const f = clamp(u, 0, 1) * (c.n - 1), i = Math.min(Math.max(c.n - 2, 0), Math.floor(f)); clipMix(c, i, Math.min(i + 1, c.n - 1), f - i, O); }      // u: 0..1 through the clip
function gridAt(c, s, t, O, T1, T2){      // the skating grid: push s (-1 right .. +1 left) across, hockey stop t down
  const [nc, nr] = c.grid, x = (clamp(s, -1, 1) + 1) / 2 * (nc - 1), y = clamp(t, 0, 1) * (nr - 1), i = Math.min(nc - 2, Math.floor(x)), k = Math.min(nr - 2, Math.floor(y));
  clipMix(c, k * nc + i, k * nc + i + 1, x - i, T1); clipMix(c, (k + 1) * nc + i, (k + 1) * nc + i + 1, x - i, T2); poseMix(T1, T2, y - k, O);
}
function skinRig(m, A){      // bone matrices from the pose (always), then the vertices (only when the pose has moved)
  const rg = m.rig, nb = rg.bones.length, R = m.R, H = m.H, S = m.S, hb = rg.head, q = A.q;
  for(let b = 0; b < nb; b++){
    const x = q[b * 4], y = q[b * 4 + 1], z = q[b * 4 + 2], w = q[b * 4 + 3], l00 = 1 - 2 * (y * y + z * z), l01 = 2 * (x * y - z * w), l02 = 2 * (x * z + y * w), l10 = 2 * (x * y + z * w), l11 = 1 - 2 * (x * x + z * z), l12 = 2 * (y * z - x * w), l20 = 2 * (x * z - y * w), l21 = 2 * (y * z + x * w), l22 = 1 - 2 * (x * x + y * y);
    const p = rg.parent[b], o = b * 9;
    if(p < 0){ R.set([l00, l01, l02, l10, l11, l12, l20, l21, l22], o); H[b * 3] = A.p[0]; H[b * 3 + 1] = A.p[1]; H[b * 3 + 2] = A.p[2]; }
    else { const r = p * 9; for(let i = 0; i < 3; i++){ const a0 = R[r + i * 3], a1 = R[r + i * 3 + 1], a2 = R[r + i * 3 + 2]; R[o + i * 3] = a0 * l00 + a1 * l10 + a2 * l20; R[o + i * 3 + 1] = a0 * l01 + a1 * l11 + a2 * l21; R[o + i * 3 + 2] = a0 * l02 + a1 * l12 + a2 * l22; }
      const dx = hb[b * 3] - hb[p * 3], dy = hb[b * 3 + 1] - hb[p * 3 + 1], dz = hb[b * 3 + 2] - hb[p * 3 + 2];
      for(let i = 0; i < 3; i++) H[b * 3 + i] = H[p * 3 + i] + R[r + i * 3] * dx + R[r + i * 3 + 1] * dy + R[r + i * 3 + 2] * dz; }
    for(let i = 0; i < 3; i++){ const s = b * 12 + i * 4; S[s] = R[o + i * 3]; S[s + 1] = R[o + i * 3 + 1]; S[s + 2] = R[o + i * 3 + 2]; S[s + 3] = H[b * 3 + i] - S[s] * hb[b * 3] - S[s + 1] * hb[b * 3 + 1] - S[s + 2] * hb[b * 3 + 2]; }
  }
  const K = m.key; let moved = false; for(let i = 0; i < q.length; i++) if(Math.abs(K[i] - q[i]) > 1e-5){ moved = true; break; }
  for(let k = 0; k < 3; k++) if(Math.abs(K[q.length + k] - A.p[k]) > 1e-5) moved = true;
  if(!moved) return; K.set(q); K.set(A.p, q.length);
  const P = m.P, N = m.N, Jn = m.J, W = m.W, vp = m.vp, vn = m.vn, nv = P.length / 3;
  for(let v = 0; v < nv; v++){
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], a = N[v * 3], c = N[v * 3 + 1], e = N[v * 3 + 2]; let px = 0, py = 0, pz = 0, nx = 0, ny = 0, nz = 0;
    for(let j = 0; j < 4; j++){ const w = W[v * 4 + j]; if(!w) continue; const s = Jn[v * 4 + j] * 12;
      px += w * (S[s] * x + S[s + 1] * y + S[s + 2] * z + S[s + 3]); py += w * (S[s + 4] * x + S[s + 5] * y + S[s + 6] * z + S[s + 7]); pz += w * (S[s + 8] * x + S[s + 9] * y + S[s + 10] * z + S[s + 11]);
      nx += w * (S[s] * a + S[s + 1] * c + S[s + 2] * e); ny += w * (S[s + 4] * a + S[s + 5] * c + S[s + 6] * e); nz += w * (S[s + 8] * a + S[s + 9] * c + S[s + 10] * e); }
    const l = 1 / (Math.hypot(nx, ny, nz) || 1); vp[v * 3] = px; vp[v * 3 + 1] = py; vp[v * 3 + 2] = pz; vn[v * 3] = nx * l; vn[v * 3 + 1] = ny * l; vn[v * 3 + 2] = nz * l;
  }
  const I = m.I, out = m.out; for(let k = 0; k < I.length; k++){ const i = I[k] * 3, o = k * 6; out[o] = vp[i]; out[o + 1] = vp[i + 1]; out[o + 2] = vp[i + 2]; out[o + 3] = vn[i]; out[o + 4] = vn[i + 1]; out[o + 5] = vn[i + 2]; }
  gl.bindBuffer(gl.ARRAY_BUFFER, m.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
}
function boneMat(m, b, M, o){      // o = M * (bone b's skinning transform), column-major 4x4
  const S = m.S, s = b * 12;
  for(let c = 0; c < 4; c++) for(let r = 0; r < 4; r++){ const B0 = c < 3 ? S[s + c] : S[s + 3], B1 = c < 3 ? S[s + 4 + c] : S[s + 7], B2 = c < 3 ? S[s + 8 + c] : S[s + 11], B3 = c < 3 ? 0 : 1;
    o[c * 4 + r] = M[r] * B0 + M[4 + r] * B1 + M[8 + r] * B2 + M[12 + r] * B3; }
}
// what the on-foot animation remembers between frames: when the stumble or the fall started (they play from their start each time),
// which leg went through, and the walk's amplitude eased rather than snapping when the speed jumps
const FOOTANIM = {fl0:0, flPrev:0, side:'stumbleL', dn0:0, dnPrev:0, mv:0, A:null, B:null, C:null, D:null, M4:new Float32Array(16)};
function drawFootRig(u, dt){
  const k = skier, m = FOOT, A0 = FOOTANIM, nb = m.rig.bones.length, onIce = surfaceAt(k.p[0], k.p[2]) === ICE, skating = k.mode === 'skate' && onIce;
  let lift = skating ? FOOT_LIFT.skate : k.mode === 'shoe' ? FOOT_LIFT.shoe + (onIce ? FOOT_LIFT.teeth : 0) : 0;
  if(!A0.A){ A0.A = rigPose(nb); A0.B = rigPose(nb); A0.C = rigPose(nb); A0.D = rigPose(nb); if(DEBUG) window.__foot = A0; }
  const {A, B, C, D} = A0;
  A0.mv += (k.moving - A0.mv) * (1 - Math.exp(-dt * 6));
  if(skating && m.clips.skateloop){
    // Tripo's skating stroke (skateloop: 2 strokes, stroke 0..1 the left push, on the ice for its first 0.6 like the physics' push,
    // 1..2 the right), played at the physics' own phase k.stroke, so it keeps SKATE.period's pace. How hard you push sets how much of
    // it shows: full strokes pushing from slow, narrower ones and quieter arms at speed, and over about 0.2 s into the plain glide
    // (skatestop at 0) when you stop pushing; the hockey stop is skatestop toward 1. The legs are then put back on where the blend of
    // the two poses puts the feet (two-bone IK), so a blade that is down in both stays flat on the ice
    const rg = m.rig, hv = Math.hypot(k.v[0], k.v[2]), on = input.throttle > .1 && !k.slip, K = A0.K || (A0.K = {on:0, eff:0, tq:new Float32Array(8), tp:new Float32Array(6),
      ch:['L', 'R'].map(n => ['thigh', 'shin', 'foot'].map(b => rg.bones.indexOf(b + n))), arm:rg.bones.map(b => /^(uarm|farm|hand)/.test(b))});
    K.on += ((on ? 1 : 0) - K.on) * (1 - Math.exp(-dt * 10)); K.eff += ((on ? clamp(input.throttle, 0, 1) * (1 - .7 * smooth(1.5, SKATE.top, hv)) : 0) - K.eff) * (1 - Math.exp(-dt * 3));
    const w = K.on * (.45 + .55 * K.eff) * (1 - k.stop), wa = w * (.35 + .65 * K.eff);
    clipAt(m.clips.skateloop, (k.stroke % 2) / 2, B); clipAt(m.clips.skatestop, k.stop, A);
    K.ch.forEach((ch, ci) => { const [Wl, Hl] = boneWorld(rg, B.q, B.p, ch[2]), [Wc, Hc] = boneWorld(rg, A.q, A.p, ch[2]); qslerp(Wc, 0, Wl, 0, w, K.tq, ci * 4); K.tp.set(mix3(Hc, Hl, w), ci * 3); });
    for(let b = 0; b < nb; b++) qslerp(A.q, b * 4, B.q, b * 4, K.arm[b] ? wa : w, A.q, b * 4);
    for(let i = 0; i < 3; i++) A.p[i] += (B.p[i] - A.p[i]) * w;
    if(w > .001) K.ch.forEach((ch, ci) => limbIK(rg, A, K, ci, ch, [0, 0, 0]));
    const rest = (1 - w) * (1 - k.moving) * (1 - k.stop); if(rest > .005){ clipAt(m.clips.rest, 0, B); poseMix(A, B, rest, A); }
  } else if(skating){      // (the old 9 x 3 grid, for a rider_foot.glb without the clips above) push strokes, glide and the hockey stop; standing still mixes in the plain stance
    const st = Math.max(0, Math.sin((k.stroke % 1) * Math.PI)), on = input.throttle > .1, push = on ? ((k.stroke % 2) < 1 ? st : -st) : 0;
    gridAt(m.clips.skate, push, k.stop, A, C, D); const rest = (1 - Math.abs(push)) * (1 - k.moving) * (1 - k.stop);
    if(rest > .005){ clipAt(m.clips.rest, 0, B); poseMix(A, B, rest, A); }
  } else clipAt(m.clips.walk, (Math.sin(k.phase) * A0.mv + 1) / 2, A);      // the step cycle: stepR .. stance .. stepL
  // stuck in deep snow: the stumble plays from its start each time it triggers, stretched to the flounder timer; the leg in front goes through
  if(k.flounder > A0.flPrev + .05){ A0.fl0 = k.flounder; A0.side = Math.sin(k.phase) >= 0 ? 'stumbleL' : 'stumbleR'; }
  A0.flPrev = k.flounder;
  if(k.flounder > 0 && A0.fl0 > 0){ const s = clamp(1 - k.flounder / A0.fl0, 0, 1); clipAt(m.clips[A0.side], s, B); poseMix(A, B, smooth(0, .1, s) * (1 - smooth(.9, 1, s)), A); }
  // face first (or a slip on the ice): the fall plays across the down timer. It is made for lying on deep powder (the model sunk by
  // rig.snow); on harder ground the body is lowered by the difference as it goes down
  let drop = 0;
  if(k.down > A0.dnPrev + .05) A0.dn0 = k.down;
  A0.dnPrev = k.down;
  if(k.down > 0 && A0.dn0 > 0){ const s = clamp(1 - k.down / A0.dn0, 0, 1), c = smooth(0, .05, s) * (1 - smooth(.95, 1, s)); clipAt(m.clips.faceplant, s, B); poseMix(A, B, c, A);
    drop = Math.max(0, m.rig.snow - k.sink) * clamp((m.rig.stand - A.p[1]) / (m.rig.stand - m.rig.lie), 0, 1); }
  // over a fallen tree (skier.climb = {t, dur, a, b, yaw}, set by the creek): the climb clip at s = t / dur, blended in from whatever
  // was showing over the first 0.15 s and out into the stand / walk over the last. The clip's root motion carries the body 0.9 m on,
  // over the trunk, while skier.p stays at a, so in its second half the walk pose it blends out into is moved on by the same amount
  // (p goes to b as it ends). It is made with the soles on the ground and the trunk 0.85 m up: no sinking into the snow while
  // climbing; the skates' and snowshoes' lift is kept while a foot is on the ground and let go once both are off (clip.lw), and
  // while the gloves are on the bark with the lift still on (clip.hp) the arms reach down that much further, so they stay on it
  const cl = k.climb && m.clips.climb ? k.climb : null; let wc = 0;
  if(cl){ const c = m.clips.climb, s = clamp(cl.t / cl.dur, 0, 1), f = s * (c.n - 1), i = Math.min(c.n - 2, Math.floor(f)), at = a => a[i] + (a[i + 1] - a[i]) * (f - i);
    wc = smooth(0, .15, cl.t) * (1 - smooth(cl.dur - .15, cl.dur, cl.t)); if(s > .5) A.p[2] += c.p[(c.n - 1) * 3 + 2] - c.p[2];
    clipAt(c, s, B); poseMix(A, B, wc, A); lift *= 1 - wc * (1 - at(c.lw));
    const down = lift * at(c.hp) * wc;
    if(down > .001){ const rg = m.rig, O = A0.O || (A0.O = {tq:new Float32Array(8), tp:new Float32Array(6), ch:['L', 'R'].map(n => ['uarm', 'farm', 'hand'].map(b => rg.bones.indexOf(b + n)))});
      O.ch.forEach((ch, ci) => { const [W, H] = boneWorld(rg, A.q, A.p, ch[2]); O.tq.set(W, ci * 4); O.tp.set([H[0], H[1] - down, H[2]], ci * 3); limbIK(rg, A, O, ci, ch, [0, 0, 0]); }); } }
  const hk = SKATESPOT.hook; if(hk && clock - hk.t0 > .45){ const rg = m.rig, O = A0.H || (A0.H = {tq:new Float32Array(8), tp:new Float32Array(6), ch:['L', 'R'].map(n => ['uarm', 'farm', 'hand'].map(b => rg.bones.indexOf(b + n)))});      // hooking the skates down: both hands up on the stick's shaft, the right at the butt, the left higher up it
    const g = hookGrip(), fw = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], lf = [fw[2], 0, -fw[0]], loc = w => { const d = sub(w, k.p); return [dot(d, lf), d[1] - lift, dot(d, fw)]; }, wh = smooth(.45, .7, clock - hk.t0);
    O.ch.forEach((ch, ci) => { const [W, H] = boneWorld(rg, A.q, A.p, ch[2]); O.tq.set(W, ci * 4); O.tp.set(mix3(H, loc(madd(g.hand, g.U, ci ? .02 : .4)), wh), ci * 3); limbIK(rg, A, O, ci, ch, [0, 0, 0]); }); }
  skinRig(m, A);
  // on the ice, stand the lower blade on it (blends with the plain stance can leave it a little under or over)
  let snap = 0;
  if(skating && !cl){ let lo = 9; for(const [s, pts] of m.rig.blade){ const S = m.S; for(let i = 0; i < pts.length; i += 3) lo = Math.min(lo, S[s + 4] * pts[i] + S[s + 5] * pts[i + 1] + S[s + 6] * pts[i + 2] + S[s + 7]); }
    snap = clamp(-FOOT_LIFT.skate - lo, -.05, .05); }
  const d0 = k.down; k.down = 0; const {R:kr, U:ku, F:kf} = footBasis(); k.down = d0;      // the fall is in the animation now, not a tipped body
  const tilt = k.mode === 'shoe' ? .32 * Math.tan(Math.acos(normalAt(k.p[0], k.p[2])[1]) / 2) : 0, shO = madd(add(k.p, [0, lift + tilt - k.sink * (1 - wc) - drop, 0]), ku, snap);
  const c = k.mode === 'shoe' ? shoeClear(k, kr, ku, kf, shO) : 0; A0.clr = k.mode === 'shoe' ? Math.max(c, (A0.clr || 0) + (c - (A0.clr || 0)) * (1 - Math.exp(-dt * 14))) : 0; const M = basis(kr, ku, kf, add(shO, [0, A0.clr, 0]));      // up out of a lip at once, back down eased
  gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m, M, {map:1, col:[1, 1, 1]});
  for(const p of [k.mode === 'shoe' ? SHOES : k.mode === 'skate' ? SKATES : null]) if(p){ gl.bindTexture(gl.TEXTURE_2D, p.tex); const cf = p === SHOES && gl.isEnabled(gl.CULL_FACE); if(cf) gl.disable(gl.CULL_FACE);      // no helmet: it's left on the sled. The bearpaws' lacing is one-sided
    for(const pt of p.parts){ if(pt.bi < 0) pt.bi = Math.max(0, m.rig.bones.indexOf(pt.bone)); boneMat(m, pt.bi, M, A0.M4); drawMesh(pt, A0.M4, {map:1, col:[1, 1, 1]}); } if(cf) gl.enable(gl.CULL_FACE); }
  gl.activeTexture(gl.TEXTURE0);
}
// ---- The skier is the on-foot rider's own skinned body (rider_foot.glb, helmet_foot.glb: the same 15 bones), not a morphed copy:
// the tuck used to slide every vertex in a straight line to the crouch and folded the body up on the way. models/skis_rig.glb holds
// the skis (rigid on footL/R), the poles (on handL/R) and the poses: rig/ski2 mixes the five ski poses (stance, carving either way,
// tuck, snowplough) with the game's own weights on a grid of edge x tuck x brake and solves each sample by IK. Here the bones are
// slerped between the 8 samples round the blend, then each leg and arm is put back on its interpolated contact point (the binding,
// the pole grip) by two-bone IK, so the skis stay flat on the snow and the fists on the grips in every blend.
let SKIRIG = null, SKIFAIL = false, SKILOAD = false, FOOTP = null;
const SKIANIM = {A:null, O:null, key:'', M4:new Float32Array(16), T:new Float32Array(24)};
function loadFoot(){ return FOOTP || (FOOTP = Promise.all([loadRig('models/rider_foot.glb?v=04933ec3').then(m => { FOOT = m; if(m.clips.climb) CLIMB_CLIP = true; }), loadRig('models/helmet_foot.glb?v=04933ec3').then(m => { FOOTHELM = m; })])); }
function boneWorld(rg, q, root, b){      // bone b's world rotation and head, from local rotations q and the root position
  const path = []; for(let i = b; i >= 0; i = rg.parent[i]) path.push(i); const hb = rg.head; let W = [0, 0, 0, 1], H = [root[0], root[1], root[2]], prev = -1;
  for(let k = path.length - 1; k >= 0; k--){ const i = path[k]; if(prev >= 0) H = add(H, qrot(W, [hb[i * 3] - hb[prev * 3], hb[i * 3 + 1] - hb[prev * 3 + 1], hb[i * 3 + 2] - hb[prev * 3 + 2]])); W = qmul(W, [q[i * 4], q[i * 4 + 1], q[i * 4 + 2], q[i * 4 + 3]]); prev = i; }
  return [W, H];
}
function qfromto(a, b){ a = norm(a); b = norm(b); const c = cross(a, b), d = dot(a, b); return d < -.999999 ? [1, 0, 0, 0] : qnorm([c[0], c[1], c[2], 1 + d]); }
function skiSetup(c, rg){      // once: chains as bone indices, and each grid sample's contact points (end bone's rotation, foot / fist position)
  const nb = rg.bones.length, ik = SKIRIG.ik; c.nb = nb; c.ch = ik.chains.map(ch => ch.slice(1).map(b => rg.bones.indexOf(b))); c.off = ik.chains.map(ch => ik.ends[ch[3]]);
  c.tq = new Float32Array(c.n * 16); c.tp = new Float32Array(c.n * 12);
  for(let f = 0; f < c.n; f++){ const q = c.q.subarray(f * nb * 4, (f + 1) * nb * 4), p = c.p.subarray(f * 3, f * 3 + 3);
    c.ch.forEach((ch, i) => { const [W, H] = boneWorld(rg, q, p, ch[2]); c.tq.set(W, (f * 4 + i) * 4); c.tp.set(add(H, qrot(W, c.off[i])), (f * 4 + i) * 3); }); }
}
function skiGridAt(c, e, tw, b, O, T){      // trilinear over (edge -1..1, tuck weight 0..1, brake 0..1): slerp for rotations, lerp for positions
  const [ne, nt, nk] = c.grid, x = (clamp(e, -1, 1) + 1) / 2 * (ne - 1), y = clamp(tw, 0, 1) * (nt - 1), z = clamp(b, 0, 1) * (nk - 1);
  const i = Math.min(ne - 2, Math.floor(x)), k = Math.min(nt - 2, Math.floor(y)), l = Math.min(nk - 2, Math.floor(z)), fx = x - i, fy = y - k, fz = z - l;
  const f = [0, 1, 2, 3, 4, 5, 6, 7].map(n => ((l + (n >> 2)) * nt + k + (n >> 1 & 1)) * ne + i + (n & 1));
  for(const [Q, P, OQ, OP, nq] of [[c.q, c.p, O.q, O.p, c.nb], [c.tq, c.tp, O.tq, O.tp, 4]]){
    for(let j = 0; j < nq; j++){ const o = n => (f[n] * nq + j) * 4;
      qslerp(Q, o(0), Q, o(1), fx, T, 0); qslerp(Q, o(2), Q, o(3), fx, T, 4); qslerp(T, 0, T, 4, fy, T, 8);
      qslerp(Q, o(4), Q, o(5), fx, T, 12); qslerp(Q, o(6), Q, o(7), fx, T, 16); qslerp(T, 12, T, 16, fy, T, 20); qslerp(T, 8, T, 20, fz, OQ, j * 4); }
    for(let j = 0; j < OP.length; j++){ let s = 0; for(let n = 0; n < 8; n++) s += P[f[n] * OP.length + j] * (n & 1 ? fx : 1 - fx) * (n & 2 ? fy : 1 - fy) * (n & 4 ? fz : 1 - fz); OP[j] = s; }
  }
}
function limbIK(rg, A, O, ci, [i1, i2, i3], off){      // two-bone IK: the limb's end onto its contact point, bending the way the blend bent it
  const hb = rg.head, q = A.q, hv = (a, b) => [hb[b * 3] - hb[a * 3], hb[b * 3 + 1] - hb[a * 3 + 1], hb[b * 3 + 2] - hb[a * 3 + 2]], Wt = Array.from(O.tq.subarray(ci * 4, ci * 4 + 4));
  const [Wp] = boneWorld(rg, q, A.p, rg.parent[i1]), [W1, h1] = boneWorld(rg, q, A.p, i1), tp = sub(Array.from(O.tp.subarray(ci * 3, ci * 3 + 3)), qrot(Wt, off));
  const u = qrot(W1, hv(i1, i2)), l1 = len(hv(i1, i2)), l2 = len(hv(i2, i3)), d = sub(tp, h1), dl = len(d), t = mul(d, 1 / dl), a = Math.min(dl, (l1 + l2) * .999);
  let pp = sub(u, mul(t, dot(u, t))); if(len(pp) < 1e-6) return; pp = norm(pp);
  const ca = clamp((l1 * l1 + a * a - l2 * l2) / (2 * l1 * a), -1, 1), sa = Math.sqrt(1 - ca * ca), knee = add(h1, add(mul(t, l1 * ca), mul(pp, l1 * sa))), end = madd(h1, t, a);
  const W1n = qmul(qfromto(u, sub(knee, h1)), W1), W2 = qmul(W1n, [q[i2 * 4], q[i2 * 4 + 1], q[i2 * 4 + 2], q[i2 * 4 + 3]]), W2n = qmul(qfromto(qrot(W2, hv(i2, i3)), sub(end, knee)), W2);
  const cj = w => [-w[0], -w[1], -w[2], w[3]]; q.set(qmul(cj(Wp), W1n), i1 * 4); q.set(qmul(cj(W1n), W2n), i2 * 4); q.set(qmul(cj(W2n), Wt), i3 * 4);
}
function skiPose(e, tk, br){ const A = skiPoseOn(e, tk, br); return skier.tow ? towPose(A) : A; }
function skiPoseOn(e, tk, br){      // the skier's bones from skier.edge / .tuck / .brake, with the game's weights; only worked out again when one moves
  const m = FOOT, c = SKIRIG.clips.ski, Z = SKIANIM, rg = m.rig, key = `${e},${tk},${br}`;
  if(!Z.A){ skiSetup(c, rg); Z.A = rigPose(rg.bones.length); Z.O = {q:Z.A.q, p:Z.A.p, tq:new Float32Array(16), tp:new Float32Array(12)}; if(DEBUG) window.__ski = Z; }
  if(key === Z.key) return Z.A; Z.key = key;
  skiGridAt(c, e, tk * (1 - br), br, Z.O, Z.T); for(let i = 0; i < 4; i++) limbIK(rg, Z.A, Z.O, i, c.ch[i], c.off[i]);
  return Z.A;
}
// ---- How he skis (SKIANIM_ON). No clips: each frame the skier's state (edge, lean, tuck, brake, carve, crouch, air, grind, down, tow ...) makes
// one list of numbers: hips, trunk and head, and for each side the ski (where it stands, how it's turned, edged and pitched), the knee,
// the fist and the pole. The list follows on soft springs, so nothing pops; then the bones are solved from it. Boots stay in the
// bindings and fists on the grips whatever it says, for skis and poles ride on the feet and hands, and the hips give way before a
// ski leaves the snow. All in his own axes on the slope: x his left, y square off the snow, z ahead; metres and degrees. What he
// weighs against is worked out (the turn, the slope across him), so he leans from the snow up: skis and hips in, shoulders
// level, chest down the hill. Poses are SKP below: change one there and it's changed everywhere
const SKN = 54, SKA = {x:new Float32Array(SKN), v:new Float32Array(SKN), g:new Float32Array(SKN), w:null, ab:[[0, 0, 0, 0], [0, 0, 0, 0]], fresh:true, t:0, lean:0, ang:0, b:0, bv:0, vn:0, acc:0, push:0, herr:0, back:0, ph:0, walk:0, plant:[9, 9], turn:0, air:0, up:0, trick:0, n:0, still:0, gr:[0, 0, 0, 0], bk:0, room:0, rise:0, under:[0, 0], L:new Float32Array(2), Lv:new Float32Array(2), P:[null, null], E:[null, null], H:[null, null], N:[null, null], dt:0, A:null, M:null,
  reset(){ const a = this; a.fresh = true; a.L.fill(0); a.Lv.fill(0); a.P = [null, null]; a.E = [null, null]; a.H = [null, null]; a.N = [null, null]; a.lean = a.ang = a.push = a.herr = a.back = a.up = a.still = a.turn = a.trick = a.nose = a.air = 0; a.plant = [9, 9]; a.gr.fill(0); for(const A of a.ab) A[3] = 0; }};
// hip | pelvis, chest, head: pitch (+ forward), roll (+ left), turn (+ left) | the left side: ski x, z, lift, turn, edge, tip up | knee | fist, from the top of the hips | pole's way | elbow | knuckles
function skp(hip, pel, chest, head, f, kn, g, p, e = [.55, -1, -.5], h = [0, -.4, 1]){ const L = [...f, ...kn, ...g, ...p, ...e, ...h]; return skMir([...hip, ...pel, ...chest, ...head, ...L, ...L], true); }
const SKSIGN = [-1, 1, 1, 1, -1, -1, 1, -1, -1, 1, -1, -1], SKSIDE = [-1, 1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1, -1, 1, 1, -1, 1, 1, -1, 1, 1];
function skMir(v, half){ const o = Float32Array.from(v); if(!half) for(let i = 0; i < 12; i++) o[i] = v[i] * SKSIGN[i]; for(let i = 0; i < 21; i++){ o[33 + i] = v[12 + i] * SKSIDE[i]; if(!half) o[12 + i] = v[33 + i] * SKSIDE[i]; } return o; }
const SKP = {
  stand: skp([0, .785, -.01], [6, 0, 0], [10, 0, 0], [2, 0, 0], [.14, 0, 0, 3, 0, 0], [.1, .2, 1], [.36, 0, .27], [.17, -.86, -.28]),
  ride:  skp([0, .735, -.05], [17, 0, 0], [28, 0, 0], [8, 0, 0], [.14, 0, 0, 0, 0, 0], [.05, .2, 1], [.32, -.03, .35], [.17, -.46, -.87]),
  turn:  skp([0, .715, -.06], [20, 0, 0], [33, 0, 0], [8, 0, 0], [.155, 0, 0, 0, 0, 0], [.05, .2, 1], [.36, -.01, .35], [.24, -.40, -.88]),
  low:   skp([0, .62, -.12], [34, 0, 0], [52, 0, 0], [14, 0, 0], [.16, 0, 0, 0, 0, 0], [.05, .2, 1], [.30, .03, .46], [.24, -.26, -.93]),
  tuck:  skp([0, .47, -.18], [56, 0, 0], [77, 0, 0], [20, 0, 0], [.135, 0, 0, 0, 0, 0], [.05, .2, 1], [.09, .08, .60], [.24, -.16, -1], [.12, -1, .25], [-.3, .5, 1]),
  hard:  skp([0, .70, -.08], [26, 0, 0], [42, 0, 0], [10, 0, 0], [.19, 0, 0, 0, 0, 0], [.05, .2, 1], [.38, .02, .36], [.34, -.30, -.9]),
  plow:  skp([0, .69, -.11], [20, 0, 0], [29, 0, 0], [6, 0, 0], [.29, -.02, 0, -16, -13, 0], [-.1, .2, 1], [.40, -.03, .34], [.34, -.44, -.83]),
  load:  skp([0, .51, -.16], [42, 0, 0], [54, 0, 0], [15, 0, 0], [.15, 0, 0, 0, 0, 0], [.1, .2, 1], [.36, -.07, .12], [.22, -.30, -.93], [.4, -.5, -1]),
  pop:   skp([0, .80, .01], [2, 0, 0], [5, 0, 0], [-4, 0, 0], [.13, 0, 0, 0, 0, 0], [0, .2, 1], [.38, .30, .34], [.25, -.6, -.75]),
  air:   skp([0, .51, -.12], [30, 0, 0], [36, 0, 0], [10, 0, 0], [.13, -.02, 0, 0, 0, 7], [.1, .2, 1], [.50, -.04, .24], [.42, -.32, -.85], [1, -.15, -.7]),
  spin:  skp([0, .60, -.07], [15, 0, 0], [18, 0, 0], [6, 0, 0], [.12, 0, 0, 0, 0, 3], [.05, .2, 1], [.29, .02, .32], [.26, -.42, -.86], [1, -.4, -.4]),
  eagle: skp([0, .67, -.03], [6, 0, 0], [8, 0, 0], [0, 0, 0], [.40, 0, .03, 20, 24, 6], [.6, .1, 1], [.68, .40, .04], [.55, -.35, -.75], [.8, -.35, -.6]),
  nose:  skp([0, .47, -.14], [36, 0, 0], [52, 0, 0], [12, 0, 0], [.13, .03, .03, 0, 0, 34], [.1, .3, 1], [.48, .22, .12], [.5, .1, -.85]),
  land:  skp([0, .50, -.15], [36, 0, 0], [47, 0, 0], [12, 0, 0], [.17, 0, 0, 0, 0, 0], [.1, .2, 1], [.44, -.01, .33], [.36, -.26, -.9]),
  rail:  skp([0, .61, -.08], [22, 0, 0], [26, 0, 0], [6, 0, 0], [.13, 0, 0, 0, 0, 0], [.1, .2, 1], [.58, .12, .14], [.5, -.22, -.8], [1, -.05, -.7]),
  tow:   skp([0, .75, -.06], [10, 0, 0], [13, 0, 0], [2, 0, 0], [.145, 0, 0, 0, 0, 0], [.05, .2, 1], [.30, 0, .30], [.17, -.74, -.65]),
  ball:  skp([0, .48, -.08], [40, 0, 0], [52, 0, 0], [26, 0, 0], [.17, 0, .04, 0, 0, 0], [.2, .2, 1], [.50, .16, .22], [.5, -.2, -.8]),
  seat:  skp([-.27, .175, -.20], [-10, -8, 18], [12, -4, 14], [6, 4, 10], [.15, 0, 0, 0, 0, 0], [.15, 1, .5], [.34, .02, .34], [.3, -.3, -.9])};
const skTo = (g, P, w) => { if(w > .0005) for(let i = 0; i < SKN; i++) g[i] += (P[i] - g[i]) * w; };
const SKW = Float32Array.from({length:SKN}, (_, i) => i < 3 ? 17 : i < 9 ? 13 : i < 12 ? 9 : (i - 12) % 21 < 6 ? 24 : (i - 12) % 21 < 9 ? 16 : (i - 12) % 21 < 12 ? 12 : 13);      // how quickly each follows: skis at once, hips, then trunk, hands and head
const skSpring = (x, v, i, to, w, dt) => { const e = Math.exp(-w * dt), d = x[i] - to, c = v[i] + w * d; x[i] = to + (d + c * dt) * e; v[i] = (v[i] - w * c * dt) * e; };
const skSoft = (v, most) => { const a = Math.abs(v), k = most * .6; return a <= k ? v : Math.sign(v) * (k + (most - k) * Math.tanh((a - k) / Math.max(1e-6, most - k))); };      // up to `most`, and gently
function skiAnimTick(dt){      // the state -> the numbers
  const k = skier, a = SKA, g = a.g, D = 57.29578, t = a.t += dt, un = k.un || normalAt(k.p[0], k.p[2]), sp = Math.hypot(k.v[0], k.v[1], k.v[2]), f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], F = norm(sub(f, mul(un, dot(f, un)))), S = cross(un, F), fwd = dot(k.v, F);
  const down = k.down > 0 && k.downT > 0, u = down ? clamp(1 - k.down / k.downT, 0, 1) : 0, tow = !down && k.tow, gr = !down && !tow && k.grind, fly = !down && !tow && !gr && k.air > .04, snow = !down && !tow && !gr && !fly, ease = (v, to, r) => v + (to - v) * (1 - Math.exp(-r * dt));
  const e = snow ? clamp(k.edge, -1, 1) : 0, ae = Math.abs(e), carve = snow ? (k.carve || 0) * smooth(.15, .6, ae) : 0, crouch = k.crouch || 0, backing = snow && fwd < -.05 && sp < 1.6 && !k.sideOn, rolling = smooth(.4, 3, sp), brake = snow ? k.brake * smooth(.6, 2.5, sp) * (1 - carve) * (backing ? 0 : 1) : 0;
  a.push = ease(a.push, snow && k.push === 1 ? 1 : 0, k.push === 1 ? 7 : 5); a.herr = ease(a.herr, snow && (k.push === 2 || a.herr > .3 && fwd > .6 && sp < 1.6 && F[1] > .08 && input.throttle > .5) ? 1 : 0, 6); a.back = ease(a.back, backing ? 1 : 0, 6); if(a.push < .02) a.ph = 0; else a.ph += dt * 5; a.walk += Math.abs(fwd) * dt;
  const going = 1 - Math.max(a.push, a.herr, a.back), tk = snow ? clamp(k.tuck, 0, 1) * (1 - brake) * going : 0, tuck = tk * (1 - .92 * smooth(.08, .6, ae)) * (1 - carve), low = tk - tuck;      // W and a turn: the tuck opens into a low carve
  // what he leans against: the turn, and the slope across him; standing still, straight up
  const vx = S[1], hang = Math.atan2(vx, un[1]), most = (50 + 12 * carve) / D * (1 - .35 * brake) - a.room, pit = Math.asin(clamp(F[1], -1, 1)), over = Math.sign(pit) * Math.max(0, Math.abs(pit) - .6) * .8, lean0 = snow ? clamp((k.lean || 0) * (1 - .3 * brake) + hang * mix(1, .5, smooth(3, 9, sp)) + .1 * e, -most, most) : gr ? .13 * (gr.bal || 0) : tow ? hang + (k.edge || 0) * .25 : fly ? a.lean * Math.exp(-3 * dt) : 0;
  // never further over than this from upright, whatever the slope: 57 degrees, 62 in a hard carve, 48 in the air, 9 less on a wall (hang is the lean that has him most upright, mu how upright that is)
  const mu = Math.hypot(vx, un[1]) / Math.max(.3, Math.cos(pit)) * Math.cos(pit - over), lean = snow || fly ? hang + skSoft(lean0 - hang, Math.acos(clamp(Math.cos(((fly ? 48 : 57 + 5 * carve) - 9 * smooth(.62, .95, Math.acos(clamp(un[1], 0, 1)))) / D) / Math.max(.05, mu), 0, 1))) : lean0;
  if(a.fresh) a.L.fill(0); skSpring(a.L, a.Lv, 0, lean, snow ? 24 : 18, dt); skSpring(a.L, a.Lv, 1, snow ? e * (7 + 9 * carve) * smooth(1, 6, sp) * (1 - brake) : 0, 22, dt); a.lean = a.L[0]; a.ang = a.L[1]; const al = Math.abs(a.lean), sl = Math.sign(a.lean) || 1, in_ = smooth(.05, .7, al);
  // the knees: bumps go into the legs, not the head (a mass on a spring, pushed by how the snow pushes the skis)
  const vn = k.v[1], an = dt > 0 ? clamp((vn - a.vn) / dt, -45, 60) : 0; a.vn = vn; if(snow || gr){ a.bv += (-an * .9 - a.b * 70 - a.bv * 11) * dt; const b = a.b + a.bv * dt; a.b = clamp(b, -.19, .07); if(b !== a.b) a.bv *= .5; } else { a.bv *= Math.exp(-dt * 9); a.b *= Math.exp(-dt * 7); }
  a.acc = ease(a.acc, dt > 0 ? clamp((fwd - (a.fv ?? fwd)) / dt, -9, 9) : 0, 5); a.fv = fwd; a.still = sp < .3 && snow ? a.still + dt : 0;
  // which way is down the hill: the chest looks there
  const fx = Math.hypot(un[0], un[2]), toDown = fx > .02 ? wrapA(Math.atan2(un[0], un[2]) - k.yaw) * D : 0, face = clamp(toDown, -40, 40) * smooth(.05, .18, fx) * smooth(1.5, 6, sp) * (Math.abs(toDown) > 110 ? .3 : 1) * (snow ? 1 - a.push : 0);
  // ---- the poses, laid over each other
  g.set(SKP.stand); skTo(g, SKP.ride, rolling);
  if(snow){
    skTo(g, SKP.turn, in_ * rolling); skTo(g, SKP.low, low); skTo(g, SKP.tuck, tuck); skTo(g, SKP.plow, brake); skTo(g, SKP.hard, carve); skTo(g, SKP.load, crouch * (1 - .6 * in_)); if(k.squash > 0) skTo(g, SKP.land, Math.min(1, k.squash * 1.15));
    const q = in_ * rolling, os = sl > 0 ? 33 : 12, is = sl > 0 ? 12 : 33;      // outside and inside of the turn
    g[4] += a.lean * D * .60; g[7] += a.lean * D * mix(.26, .20, carve) * (1 - .3 * tuck); g[10] += a.lean * D * .10;      // hips in, shoulders nearly level, eyes level
    g[5] += face * .30 - e * 5; g[8] += face * .72 - e * 9 * (1 - tuck); g[11] += face * .35 + e * 13 * rolling;      // and he looks where he's going
    g[is + 1] += .07 * q; g[is + 6] += sl * .30 * q; g[os + 6] += sl * .10 * q; g[os + 1] -= .02 * q;
    g[is + 10] += .06 * q; g[is + 11] += .05 * q; g[os + 10] -= .04 * q; g[os + 11] += .03 * q; g[os + 9] -= sl * .02 * q;      // the inside hand stays up and ahead
    if(tuck < .5 && carve < .5){      // a touch of the pole as each turn starts
      const want = Math.abs(e) > .12 ? Math.sign(e) : 0; if(want && want !== a.turn){ if(sp > 3.5 && a.push < .3 && brake < .3) a.plant[want > 0 ? 0 : 1] = 0; a.turn = want; } else if(!want && ae < .04) a.turn = 0; }
    for(let i = 0; i < 2; i++){ const h = a.plant[i] += dt; if(h > .5) continue; const o = 12 + 21 * i, w = smooth(0, .08, h) * (1 - smooth(.16, .34, h)) * (1 - smooth(.3, .62, al)), s = i ? -1 : 1, back = smooth(.1, .24, h); g[o + 9] += s * .02 * w; g[o + 10] += .05 * w * (1 - back); g[o + 11] += (.12 - .16 * back) * w; const P = [s * .16, -.95, mix(.42, -.55, back)]; for(let j = 0; j < 3; j++) g[o + 12 + j] += (P[j] - g[o + 12 + j]) * w; }
    if(a.push > .01) skSkate(g, a, a.push); if(a.herr > .01) skStep(g, a.walk, a.herr, .26, .87, .29, 23, -15, .12, 1); if(a.back > .01) skStep(g, -a.walk, a.back, .15, .5, .15, 0, 0, .035, -1);
    if(k.sideOn){ const s = Math.sin((k.side || 0) * Math.PI); g[12 + 2] += .05 * Math.max(0, s); g[33 + 2] += .05 * Math.max(0, -s); g[0] += .05 * s; g[12] += .03 * s; g[33] += .03 * s; }
    g[6] -= a.b * 45; g[2] -= clamp(a.acc, -6, 6) * .005; g[6] += clamp(a.acc, -6, 6) * -.6 + 6 * a.push;
    const st = smooth(.8, 2.5, a.still); if(st > 0){ const y = Math.sin(t * .55) * Math.sin(t * .23 + 1); g[11] += 34 * y * st; g[8] += 9 * y * st; g[0] += .022 * Math.sin(t * .43) * st; g[7] += 2.5 * Math.sin(t * .43) * st; }      // waiting: he looks about and shifts his weight
  } else if(fly) skAir(g, a, k, t, sp, S);
  else if(gr){ const q = clamp(gr.turn ?? gr.side ?? 0, -1, 1), aq = Math.abs(q), b = clamp(gr.bal || 0, -1, 1), w = gr.rail?.w ?? .1, x = mix(clamp(w / 2 - .046, .05, .14), .21, smooth(.15, .7, aq)), wob = Math.sin(t * 8.3) * .05 + Math.sin(t * 5.1) * .04;
    skTo(g, SKP.rail, 1); skTo(g, SKP.load, crouch * .8); if(k.squash > 0) skTo(g, SKP.land, k.squash * .5); g[12] = x; g[33] = -x; g[1] -= .035 * aq; g[5] -= q * 16; g[8] -= q * 50; g[11] -= q * 74 * (gr.way === -1 ? -.6 : 1); g[0] -= b * .055 + wob * .15; g[4] += b * 7; g[7] += b * 15 + wob * 40; g[10] -= b * 8;
    g[22] += -b * .10 + b * b * .06 + wob; g[43] += b * .10 + b * b * .06 - wob; g[21] += .05 * Math.abs(b); g[42] -= .05 * Math.abs(b); g[23] += .06 * b; g[44] -= .06 * b; }
  else if(tow){ skTo(g, SKP.tow, 1); const s = tow.side || 1, w = tow.hold || 0; g[5] += 10 * s * w; g[8] += 34 * s * w; g[11] += (6 * s + 10 * Math.sin(t * .4) * Math.sin(t * .17)) * w; g[2] -= .03 * clamp(a.acc, 0, 4) * w; g[6] -= 3 * clamp(a.acc, 0, 4) * w; g[1] += .012 * Math.sin(t * 2.1); for(const o of [12, 33]){ g[o + 12] = mix(o === 12 ? .2 : -.2, s * .2, w); g[o + 13] = -.78; g[o + 14] = -.6; } }
  else if(down){ const T = k.tilt || 1, w1 = u * 17, L = smooth(0, .08, u) * (1 - smooth(.5, .66, u)), se = smooth(.52, .66, u) * (1 - smooth(.8, .93, u)); skTo(g, SKP.ball, 1 - smooth(.55, .7, u)); for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, s = i ? -1 : 1, q = w1 + i * 2.1 * T; g[o] += s * .09 * L * Math.sin(q); g[o + 1] += .16 * L * Math.sin(q * .8 + 1); g[o + 3] += s * (10 + 16 * Math.sin(q * .9)) * L; g[o + 5] += 24 * L * Math.sin(q * .7 + 2); g[o + 10] += .26 * L * Math.sin(q * .9); g[o + 11] += .24 * L * Math.cos(q * .8); g[o + 12] += s * .5 * L * Math.sin(q); }
    g[6] += 14 * L * Math.sin(w1 * .7); g[8] += 25 * T * L * Math.sin(w1 * .5); skTo(g, T > 0 ? SKP.seat : a.seatR || (a.seatR = skMir(SKP.seat)), se); skTo(g, SKP.land, smooth(.8, .95, u) * .92); }
  if(tow || a.herr > .01 || over && (snow || fly)){ const r = tow ? clamp(pit, -.8, .8) * .75 * (tow.hold || 0) : mix(over, clamp(pit, -.8, .8) * .6, a.herr), y = g[1], z = g[2]; g[1] = y * Math.cos(r) - z * Math.sin(r); g[2] = y * Math.sin(r) + z * Math.cos(r); for(const i of [3, 6]) g[i] += r * D; }      // facing up a slope the skis lie on it, but he stands nearly upright, from the ankles; the same down a wall
  if(!down){ const n = .35 + .65 * smooth(2, 18, sp), r = (1 - .7 * tuck) * n; g[7] += .8 * Math.sin(t * 1.9) * n; g[6] += 1.1 * Math.sin(t * 1.55 + .6); g[1] += .004 * Math.sin(t * 1.55); g[22] += .013 * Math.sin(t * 5.3) * r; g[43] += .013 * Math.sin(t * 4.7 + 2) * r; g[23] += .011 * Math.sin(t * 3.9 + 1) * r; g[44] += .011 * Math.sin(t * 4.3) * r; }      // breath, and arms never quite still
  if(a.fresh){ a.fresh = false; a.x.set(g); a.v.fill(0); a.b = a.bv = a.acc = 0; a.lean = a.L[0] = lean; a.Lv.fill(0); a.up = 0; } else for(let i = 0; i < SKN; i++) skSpring(a.x, a.v, i, g[i], SKW[i] * (fly || gr ? 1.15 : 1), dt);
  // the fists that hold on to something: a rope, a ski's tip, the snow. x, y, z in his axes, and how much
  for(let i = 0; i < 2; i++){ const A = a.ab[i], s = i ? -1 : 1; let to = 0, p = null, r = 9;
    if(tow && tow.hold > 0){ const near = (tow.side || 1) === s, q = towPull(tow.s + (near ? .14 : .42)), d = sub(q, madd(k.p, un, .05)); p = [clamp(dot(d, S), -.5, .5), clamp(dot(d, un), .5, 1.3), dot(d, F)]; to = tow.hold; r = 40; }
    else if(carve > .05 && s === sl && al > .5){ p = [a.x[0] * Math.cos(al) + s * (.735 * Math.sin(al) + .26), .10, .22]; to = carve * smooth(.6, .95, al) * .9; r = 8; }
    else if(fly && a.nose && a.nose === s){ const o = 12 + 21 * i, c = a.x[o + 5] / D; p = [a.x[o], a.x[o + 2] + .68 * Math.sin(c) + .03, a.x[o + 1] + .68 * Math.cos(c)]; to = smooth(16, 32, a.x[o + 5]); r = 8; }
    else if(down && s === -(k.tilt || 1)){ p = [-(k.tilt || 1) * .60, .09, -.28]; to = smooth(.58, .66, u) * (1 - smooth(.82, .9, u)); r = 12; }
    if(p){ const h = A[3] < .02 ? 1 : 1 - Math.exp(-dt * 30); for(let j = 0; j < 3; j++) A[j] += (p[j] - A[j]) * h; } A[3] += (to - A[3]) * (1 - Math.exp(-dt * r)); }
  a.bk = down || tow ? 0 : a.b * (1 - .4 * tuck);
  if(snow && dt > 0){ const s = Math.sign(a.lean) * .6 * in_, p = add(k.p, mul(S, s)); brFoot = true; brLow = k.p[1] + .8; const up = in_ > .3 ? (heightAt(p[0], p[2]) - p[1]) * un[1] : 0; brLow = null; brFoot = false; a.room = ease(a.room, clamp(up * 1.9, 0, .5), 18); a.rise = Math.max(0, up); } else { a.room = ease(a.room, 0, 5); a.rise = 0; }      // snow that rises on his inside: less lean
  // and the snow under each pole's tip, which may be higher than the plane he stands on
  for(let i = 0; i < 2; i++){ let h = 0; const t = a.dbg && a.dbg.tip[i]; if(snow && dt > 0 && t){ const p = add(k.p, add(mul(S, t[0]), mul(F, t[2]))); brFoot = true; brLow = k.p[1] + .8; h = clamp((heightAt(p[0], p[2]) - p[1]) * un[1], 0, .5); brLow = null; brFoot = false; } a.under[i] = ease(a.under[i], h, h > a.under[i] ? 30 : 8); }
  // each ski on its own snow, for moguls and ruts: how far the snow under it is off the plane he stands on
  if(snow && dt > 0 && !k.sideOn){ brFoot = true; brLow = k.p[1] + .5; for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, y = a.x[o + 3] / D, dx = Math.sin(y) * .5, dz = Math.cos(y) * .5, h = [1, -1].map(q => { const p = add(k.p, add(mul(S, a.x[o] + q * dx), mul(F, a.x[o + 1] + q * dz))); return clamp((heightAt(p[0], p[2]) - p[1]) * un[1], -.14, .14); }), c = 1 - Math.exp(-dt * 26); a.gr[i * 2] = (a.gr[i * 2] || 0) + (clamp((h[0] + h[1]) / 2, -.06, .12) - (a.gr[i * 2] || 0)) * c; a.gr[i * 2 + 1] = (a.gr[i * 2 + 1] || 0) + (Math.atan2(h[0] - h[1], 1) * D - (a.gr[i * 2 + 1] || 0)) * c; } brLow = null; brFoot = false; }
  else for(let i = 0; i < 4; i++) a.gr[i] = (a.gr[i] || 0) * Math.exp(-dt * 8);
  const lift = fly ? smooth(.04, .3, k.air) * Math.max(0, .735 - a.x[1]) * a.high : 0; a.up += (lift - a.up) * (1 - Math.exp(-dt * 10));      // in the air it's the skis that come up to him
}
function skSkate(g, a, w){      // on the flat: off one ski's inside edge and onto the other, both poles with each push
  const c = a.ph / (2 * Math.PI) + .12, m = (i, v) => { g[i] += (v - g[i]) * w; }; for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, s = i ? -1 : 1, q = (c + i * .5) % 1, p = smooth(.12, .5, q) * (1 - smooth(.55, .92, q)), fr = q > .5 ? q - .5 : -1; m(o, s * (.135 + .23 * p)); m(o + 1, .09 - .27 * p); m(o + 2, fr >= 0 ? .085 * Math.sin(Math.PI * Math.min(1, fr / .46)) : 0); m(o + 3, s * (13 + 7 * p)); m(o + 4, -s * 24 * smooth(.14, .45, q) * (1 - smooth(.5, .7, q))); m(o + 5, fr >= 0 ? -7 * Math.sin(Math.PI * fr * 2) : 0); }
  const x = Math.cos((c - .2) * 2 * Math.PI), r = (c * 2 + .1) % 1, b = smooth(.18, .62, r) * (1 - smooth(.66, 1, r)); m(0, .085 * x); m(1, .735 - .05 * b - .02 * (1 - x * x)); m(3, 20 + 8 * b); m(4, 6 * x); m(6, 24 + 22 * b); m(7, 5 * x); m(8, 9 * x); m(9, 4); m(11, -3 * x);
  for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, s = i ? -1 : 1; m(o + 9, s * (.30 + .06 * b)); m(o + 10, .13 - .30 * b); m(o + 11, .46 - .50 * b); m(o + 12, s * .14); m(o + 13, -.95 + .45 * b); m(o + 14, -.16 - .8 * b); }
}
function skStep(g, walk, w, reach, D, x, yaw, edge, high, dir){      // steps paced by the snow that goes by, so the ski he stands on stays put: up a slope in a V, or shuffling back
  const c = walk / D, m = (i, v) => { g[i] += (v - g[i]) * w; }; for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, s = i ? -1 : 1, q = (((c + i * .5) % 1) + 1) % 1, st = q < .6, z = st ? reach - 2 * reach * q / .6 : -reach + 2 * reach * smooth(.6, 1, q), l = st ? 0 : Math.sin(Math.PI * (q - .6) / .4); m(o, s * x); m(o + 1, z); m(o + 2, high * l); m(o + 3, s * yaw); m(o + 4, s * edge * (1 - l)); m(o + 5, (dir > 0 ? 7 : 2) * l); const H = o === 12 ? 33 : 12, hs = -s; m(H + 10, .02 + .13 * l); m(H + 11, .22 + (dir > 0 ? .75 : .4) * z); m(H + 12, hs * .2); m(H + 13, -.88); m(H + 14, dir > 0 ? -.42 : .35); }
  const x2 = Math.cos((c - .3) * 2 * Math.PI); m(0, .06 * x2 * (x / .29)); m(1, .755 - .02 * Math.abs(x2)); m(2, dir > 0 ? .05 : -.05); m(3, dir > 0 ? 18 : 12); m(6, dir > 0 ? 30 : 20); m(7, 4 * x2); m(8, -7 * x2); m(9, dir > 0 ? -4 : 6);
}
function skAir(g, a, k, t, sp, S){      // the spring, then small in the air; on a long one, something for show; and legs reaching for the snow before it comes
  if(k.air < a.airAt || !a.air){ a.n++; a.trick = 0; a.nose = 0; } a.airAt = k.air; a.air = 1; const gy = heightAt(k.p[0], k.p[2]), h = Math.max(0, k.p[1] - gy), n = normalAt(k.p[0], k.p[2]), vr = -dot(k.v, n), left = vr > 0 ? (-vr + Math.sqrt(vr * vr + 2 * G * n[1] * h * n[1])) / (G * n[1]) : (-vr + Math.sqrt(vr * vr + 2 * G * n[1] * h * n[1])) / (G * n[1]);      // about how long till he's down
  const pop = k.pop >= 0 ? 1 : .45, up = pop * (1 - smooth(.07, .28, k.air)), sm = smooth(.08, .3, k.air), end = 1 - smooth(.05, .2, left), spin = clamp((k.spin || 0) / 4, -1, 1), as = Math.abs(spin); a.high = 1 - .8 * end;
  if(!a.trick && k.air > .22 && as < .35 && left > .5) a.trick = 1 + a.n % 3; if(as > .5) a.trick = 0; const show = a.trick && as < .5 ? smooth(.2, .42, k.air) * (1 - smooth(.16, .36, .52 - left)) : 0;
  skTo(g, SKP.air, sm); skTo(g, SKP.spin, smooth(.2, .8, as) * sm); if(a.trick === 2) skTo(g, SKP.eagle, show); else if(a.trick){ const s = a.trick === 1 ? -1 : 1, o = s > 0 ? 12 : 33; a.nose = s; skTo(g, SKP.nose, show); g[7] += s * 10 * show; g[8] -= s * 12 * show; g[(s > 0 ? 33 : 12) + 5] -= 20 * show; g[(s > 0 ? 33 : 12) + 1] -= .06 * show; }
  if(as > .05){ g[8] += 26 * spin * sm; g[11] += 38 * spin * sm; g[5] += 8 * spin * sm; g[7] += 5 * spin * sm; }      // shoulders and eyes lead a spin
  skTo(g, SKP.pop, up * (1 - .6 * as)); skTo(g, SKP.load, (k.crouch || 0) * (1 - end)); skTo(g, SKP.ride, end * .75); g[1] += .03 * end; g[22] += .08 * end; g[43] += .08 * end; g[12] += .02 * end; g[33] -= .02 * end;
  const wob = Math.sin(k.air * 11) * .03 * sm * (1 - as); g[22] += wob; g[43] -= wob;
}
// ---- the numbers -> the bones. Matrices as nine numbers, row by row
const SKM = {rot(p, r, y){ const c = Math.PI / 180, cp = Math.cos(p * c), s1 = Math.sin(p * c), cr = Math.cos(r * c), sr = Math.sin(r * c), cy = Math.cos(y * c), sy = Math.sin(y * c); return SKM.mul(SKM.mul([cr, sr, 0, -sr, cr, 0, 0, 0, 1], [1, 0, 0, 0, cp, -s1, 0, s1, cp]), [cy, 0, sy, 0, 1, 0, -sy, 0, cy]); },
  mul(a, b){ const o = new Array(9); for(let i = 0; i < 9; i += 3) for(let j = 0; j < 3; j++) o[i + j] = a[i] * b[j] + a[i + 1] * b[3 + j] + a[i + 2] * b[6 + j]; return o; },
  at(a, v){ return [a[0] * v[0] + a[1] * v[1] + a[2] * v[2], a[3] * v[0] + a[4] * v[1] + a[5] * v[2], a[6] * v[0] + a[7] * v[1] + a[8] * v[2]]; },
  turn(R, a, b){      // R, turned the short way so that direction a comes to b
    a = norm(a); b = norm(b); const v = cross(a, b), c = 1 / (1 + Math.max(-.9999, dot(a, b))), x = v[0], y = v[1], z = v[2]; return SKM.mul([1 - c * (y * y + z * z), c * x * y - z, c * x * z + y, c * x * y + z, 1 - c * (x * x + z * z), c * y * z - x, c * x * z - y, c * y * z + x, 1 - c * (x * x + y * y)], R); },
  frame(a, b){ a = norm(a); b = norm(sub(b, mul(a, dot(a, b)))); const c = cross(a, b); return [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]]; },
  tr:a => [a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]],
  local(P, R, q, o){      // P^T R as a quaternion
    const m = P ? SKM.mul(SKM.tr(P), R) : R, t = m[0] + m[4] + m[8]; let x, y, z, w; if(t > 0){ w = 1 + t; x = m[7] - m[5]; y = m[2] - m[6]; z = m[3] - m[1]; } else if(m[0] > m[4] && m[0] > m[8]){ x = 1 + m[0] - m[4] - m[8]; w = m[7] - m[5]; y = m[1] + m[3]; z = m[2] + m[6]; } else if(m[4] > m[8]){ y = 1 + m[4] - m[0] - m[8]; w = m[2] - m[6]; x = m[1] + m[3]; z = m[5] + m[7]; } else { z = 1 + m[8] - m[0] - m[4]; w = m[3] - m[1]; x = m[2] + m[6]; y = m[5] + m[7]; }
    const l = 1 / Math.hypot(x, y, z, w); q[o] = x * l; q[o + 1] = y * l; q[o + 2] = z * l; q[o + 3] = w * l; }};
const skSlow = (was, to, most) => { if(!was) return to; const c = clamp(dot(was, to), -1, 1); if(Math.acos(c) <= most) return to; let t = madd(to, was, -c), l = len(t); if(l < .02){ t = Math.abs(was[1]) < .8 ? [was[2], 0, -was[0]] : [0, was[2], -was[1]]; l = len(t); } return norm(madd(mul(was, Math.cos(most)), t, Math.sin(most) / l)); };      // a direction that may not swing round faster than this
function skTwo(h, to, l1, l2, pole){      // hip or shoulder h, the end at `to`: where the knee or elbow is, and the end as far as it reaches
  const d = sub(to, h), l = len(d) || 1e-6, t = mul(d, 1 / l), a = clamp(l, Math.abs(l1 - l2) + .02, (l1 + l2) * .997); let p = sub(pole, mul(t, dot(pole, t))); if(len(p) < 1e-4) p = [t[1], -t[0], 0]; p = norm(p); const ca = clamp((l1 * l1 + a * a - l2 * l2) / (2 * l1 * a), -1, 1), sa = Math.sqrt(1 - ca * ca); return [add(h, add(mul(t, l1 * ca), mul(p, l1 * sa))), madd(h, t, a), p];
}
function skiAnimPose(m){
  const a = SKA, x = a.x, rg = m.rig, hb = rg.head, D = Math.PI / 180, A = a.A || (a.A = rigPose(rg.bones.length)), B = a.B || (a.B = Object.fromEntries(rg.bones.map((n, i) => [n, i]))), H = n => [hb[B[n] * 3], hb[B[n] * 3 + 1], hb[B[n] * 3 + 2]], c = Math.cos(a.lean), s = Math.sin(a.lean);
  if(!a.K){ const E = SKIRIG.ik.ends; a.K = {hipL:sub(H('thighL'), H('pelvis')), chest:sub(H('chest'), H('pelvis')), head:sub(H('head'), H('chest')), sh:sub(H('uarmL'), H('chest')), th:sub(H('shinL'), H('thighL')), sn:sub(H('footL'), H('shinL')), ua:sub(H('farmL'), H('uarmL')), fa:sub(H('handL'), H('farmL')), an:[-.012, .172, -.028], fist:[E.handL, E.handR]};
    a.K.F0 = [1, -1].map(q => SKM.tr(SKM.frame([0, 0, -1], [q * .043, -.147, 0]))); }
  const K = a.K, side = (v, i) => i ? [-v[0], v[1], v[2]] : v, Rp = SKM.rot(x[3], x[4], x[5]), Rc = SKM.rot(x[6], x[7], x[8]), Rh = SKM.rot(x[9], x[10], x[11]), feet = [];
  const sl = Math.sign(a.lean) || 1, px = -sl * Math.min(1, Math.abs(a.lean) / .35) * Math.abs(x[a.lean > 0 ? 33 : 12]) * .7, hy = Math.max(x[1] + a.bk, .66 * smooth(.35, .95, Math.abs(a.lean)) * (a.tum ? 0 : 1)); let hip = [px + (x[0] - px) * c + hy * s, hy * c - (x[0] - px) * s, x[2] * (1 - .5 * smooth(.6, 1, Math.abs(a.lean)))];      // he leans from the outside ski
  for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, on = 1 - clamp(x[o + 2] / .06, 0, 1), ed = x[o + 4] + (a.lean / D + a.ang) * on, R0 = SKM.rot(0, 0, x[o + 3]), R = SKM.mul(SKM.mul(R0, SKM.rot(-x[o + 5] - (a.gr[i * 2 + 1] || 0), 0, 0)), SKM.rot(0, ed, 0)), e = [clamp(ed / 4, -1, 1) * .045, -.035, 0], ps = add(sub(SKM.at(R0, e), SKM.at(R, e)), [x[o], x[o + 2] + (a.gr[i * 2] || 0) - .012 * Math.min(1, Math.abs(ed) / 20), x[o + 1]]);      // tipped about the edge that bites
    feet.push({R, an:add(ps, SKM.at(R, side(K.an, i)))}); }
  const most = (len(K.th) + len(K.sn)) * .985, least = .30; for(let n = 0; n < 4; n++) for(let i = 0; i < 2; i++){ const j = add(hip, SKM.at(Rp, side(K.hipL, i))), d = sub(feet[i].an, j), l = len(d); if(l > most) hip = madd(hip, d, (l - most) / l); else if(l < least) hip = madd(hip, d, (l - least) / l); }      // the legs' reach has the last word on where the hips are
  A.p[0] = hip[0]; A.p[1] = hip[1]; A.p[2] = hip[2]; const W = {}; W.pelvis = Rp; W.chest = Rc; W.head = Rh; const ch = add(hip, SKM.at(Rp, K.chest)), Rg = SKM.rot(0, x[7], x[8] * .85); SKM.local(null, Rp, A.q, B.pelvis * 4); SKM.local(Rp, Rc, A.q, B.chest * 4); SKM.local(Rc, Rh, A.q, B.head * 4); a.dbg = {hip, ch, feet, fist:[], tip:[], miss:0};
  const legs = [], mid = (p, q, t) => add(p, mul(sub(q, p), t)); for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, n = i ? 'R' : 'L';
    const j = add(hip, SKM.at(Rp, side(K.hipL, i))), th = side(K.th, i), sn = side(K.sn, i), kp = a.N[i] = skSlow(a.N[i], norm([x[o + 6] + 1.15 * s, x[o + 7], x[o + 8]]), a.dt * 9), [kn, an] = skTwo(j, feet[i].an, len(th), len(sn), kp), Rt = SKM.turn(Rp, SKM.at(Rp, th), sub(kn, j)), Rs = SKM.turn(Rt, SKM.at(Rt, sn), sub(an, kn)); a.dbg.miss = Math.max(a.dbg.miss, len(sub(an, feet[i].an)));
    SKM.local(Rp, Rt, A.q, B['thigh' + n] * 4); SKM.local(Rt, Rs, A.q, B['shin' + n] * 4); SKM.local(Rs, feet[i].R, A.q, B['foot' + n] * 4); a.dbg['kn' + i] = kn; legs.push(kn, mid(j, kn, .55), mid(kn, an, .45), mid(kn, an, .8)); }
  const body = [mid(ch, add(ch, SKM.at(Rc, [0, .36, 0])), .2), add(ch, SKM.at(Rc, [0, .24, 0])), hip];
  for(let i = 0; i < 2; i++){ const o = 12 + 21 * i, n = i ? 'R' : 'L', sd = i ? -1 : 1;
    let G0 = add(ch, SKM.at(Rg, [x[o + 9], x[o + 10], x[o + 11]])); const T = a.ab[i]; if(T[3] > .003) G0 = mix3(G0, T, T[3]); if(!a.tum) G0[1] = Math.max(G0[1], .07 + (sd === sl ? a.rise * clamp(Math.abs(G0[0]) / .6, 0, 1.6) : 0), a.under[i] - .5);
    let P = norm([x[o + 12], x[o + 13], x[o + 14]]); const out = skier.tow?.hold > .5 ? skier.tow.side || 1 : sd; for(let q = 0; q < 2; q++) for(const [L, r] of [[legs, .115], [body, .16]]) for(const Q of L){ const t = clamp(dot(sub(Q, G0), P), .12, 1.08), v = sub(madd(G0, P, t), Q), n2 = r * r - v[1] * v[1] - v[2] * v[2]; if(n2 > 0){ const n = Math.sqrt(n2), w = n - v[0] * out; if(w > 0) P = norm(add(P, [out * Math.min(w, .25) * smooth(0, .6, n / r) / Math.max(t, .3), 0, 0])); } }      // the pole goes outside the legs and the jacket, not through them
    if(!a.tum){ const lo = clamp((a.under[i] - G0[1]) / 1.12, -1, .6); if(P[1] < lo){ const f = Math.sqrt(Math.max(.01, 1 - lo * lo)), l = Math.hypot(P[0], P[2]); P = l > .02 ? [P[0] / l * f, lo, P[2] / l * f] : [0, lo, -f]; } } P = a.P[i] = skSlow(a.P[i], P, a.dt * 13);      // the pole's tip stays on top of the snow
    const e0 = a.E[i], h0 = a.H[i], sh = add(ch, SKM.at(Rc, side(K.sh, i))), ua = side(K.ua, i), fa = side(K.fa, i), kn = [x[o + 18], x[o + 19], x[o + 20]]; let b = h0 || [0, -.4, 1], Ra, el, wr, ep, hb;
    for(let q = 0; q < 3; q++){ hb = norm(sub(b, mul(P, dot(b, P)))); if(h0) hb = skSlow(h0, hb, a.dt * 11); Ra = SKM.mul(SKM.frame(P, hb), K.F0[i]); const to = sub(G0, SKM.at(Ra, K.fist[i])); [el, wr, ep] = skTwo(sh, to, len(ua), len(fa), [x[o + 15], x[o + 16], x[o + 17]]); if(e0) [el, wr, ep] = skTwo(sh, to, len(ua), len(fa), skSlow(e0, ep, a.dt * 11)); b = add(mul(norm(sub(wr, el)), .5), mul(norm(kn), .5)); }
    a.E[i] = ep; a.H[i] = hb;
    const Ru = SKM.turn(Rc, SKM.at(Rc, ua), sub(el, sh)), Rf = SKM.turn(Ru, SKM.at(Ru, fa), sub(wr, el)); SKM.local(Rc, Ru, A.q, B['uarm' + n] * 4); SKM.local(Ru, Rf, A.q, B['farm' + n] * 4); SKM.local(Rf, Ra, A.q, B['hand' + n] * 4); a.dbg.fist[i] = add(wr, SKM.at(Ra, K.fist[i])); a.dbg.tip[i] = madd(a.dbg.fist[i], P, 1.1); a.dbg['el' + i] = el; }
  return A;
}
function skiAnim(m, dt){      // for drawSkiRig: his bones, and where to draw him
  const k = skier, a = SKA; a.dt = a.fresh ? 1 : Math.min(dt, .1); if(a.fresh || dt > 0) skiAnimTick(a.fresh ? 1e-3 : Math.min(dt, .1)); if(!k.air) a.air = 0;
  const n = k.un || normalAt(k.p[0], k.p[2]), f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)]; let U = n, F = norm(sub(f, mul(U, dot(f, U)))), R = cross(U, F), O = madd(k.p, U, .05 + a.up); a.tum = false;
  if(k.down > 0 && k.downT){ const u = 1 - k.down / k.downT, q = clamp(u / .6, 0, 1); if(q < 1){      // over and over about his middle, coming round onto his seat
      a.tum = true; const e = 1 - (1 - q) ** 1.5, r = 2 * Math.PI * (k.turns || 1) * e, w = (k.tilt || 1) * 1.1 * Math.sin(Math.PI * q), c = .45, F2 = add(mul(F, Math.cos(w)), mul(R, Math.sin(w))), S2 = cross(n, F2), U1 = add(mul(n, Math.cos(r)), mul(F2, Math.sin(r))), F1 = add(mul(F2, Math.cos(r)), mul(n, -Math.sin(r))), up = Math.cos(r), h = up > 0 ? mix(.36, c, up * up) : mix(.36, .62, up * up);
      const cw = Math.cos(-w), sw = Math.sin(-w); U = U1; F = add(mul(F1, cw), mul(S2, sw)); R = cross(U, F); O = add(madd(k.p, n, h + .05), mul(U, -c)); } }
  a.R = R; a.U = U; a.F = F; skiAnimPose(m); a.M = basis(R, U, F, O); return a;
}
// ---- end of how he skis
function drawSkiRig(u, dt){
  const m = FOOT, Z = SKIANIM, st = v => Math.round(v * 50) / 50;      // the old morphs' 1/50 steps: between them the body isn't skinned again
  const sw = skier.sideOn ? Math.sin(skier.side * Math.PI) : 0;      // sidestepping: the legs rock from edge to edge, a little lift at each step
  const SA = SKIANIM_ON ? skiAnim(m, dt) : null; if(SA) skinRig(m, SA.A); else skinRig(m, skiPose(st(clamp(skier.sideOn ? sw * .6 : skier.edge, -1, 1)), st(skier.sideOn ? 0 : SKIHILL_ON ? hillTuck() : skier.tuck), st(skier.sideOn ? 0 : skier.brake)));
  const {R:kr, U:ku, F:kf} = SA || skierBasis(), M = SA ? SA.M : basis(kr, ku, kf, madd(SKIHILL_ON ? tumbleAt(ku) : skier.p, ku, (SKIHILL_ON ? .06 : .035) + .035 * Math.abs(sw)));      // the model's origin is at the boot soles, 3.5 cm above the ski bases
  gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m, M, {map:1, col:[1, 1, 1]});
  for(const p of [SKIRIG, SKIGEAR_ON ? skiHat() : wearingHelmet() ? FOOTHELM : null]) if(p){ gl.bindTexture(gl.TEXTURE_2D, p.tex);
    for(const pt of p.parts){ if(pt.bi < 0) pt.bi = Math.max(0, m.rig.bones.indexOf(pt.bone)); boneMat(m, pt.bi, M, Z.M4); drawMesh(pt, Z.M4, {map:1, col:[1, 1, 1]}); } }
  gl.activeTexture(gl.TEXTURE0);
}
let YOU = null, HELMET = null;
loadPart(QUAD ? 'models/rider_quad.glb?v=04933ec3' : 'models/rider.glb?v=04933ec3').then(m => { YOU = m; }, e => console.warn('rider model', e));
// The helmet (models/helmet.glb, fitted to your head): you wear it once it's in your bag in the cabin (?helmet=1 to try it on).
loadPart('models/helmet.glb?v=04933ec3').then(m => { HELMET = m; }, e => console.warn('helmet model', e));
let helmetAt = -9, helmetOn = false;
function wearingHelmet(){
  const now = performance.now(); if(now - helmetAt < 1000) return helmetOn; helmetAt = now;
  if(new URLSearchParams(location.search).get('helmet') === '1') return helmetOn = true;
  try { return helmetOn = JSON.parse(localStorage.bag || '[]').includes('helmet'); } catch { return helmetOn = false; }
}
let YARD = null; const SLED = buildSled(), RIDER = buildRider();
const shadowMesh = (() => { const m = new Mesh(); for(let k = 0; k < 12; k++){ const a = k / 12 * 6.283, b = (k + 1) / 12 * 6.283; m.tri([0, 0, 0], [Math.cos(b) * .75, 0, Math.sin(b) * 1.45], [Math.cos(a) * .75, 0, Math.sin(a) * 1.45], [0, 0, 0], {dir:[0, 1, 0]}); } return m.upload(); })();
const cam = {p:[0, 5, 0], look:[0, 0, 0]};
function drawMesh(m, M, opts = {}){
  const u = SOLID.u; gl.uniformMatrix4fv(u.uM, false, M); gl.uniform1f(u.uTex, opts.tex || 0); gl.uniform1f(u.uMap, opts.map ? 1 : 0); if(opts.col) gl.vertexAttrib3f(2, ...opts.col); gl.uniform1f(u.uFogScale, opts.fog ?? 1); gl.uniform1f(u.uAlpha, opts.alpha ?? 1);
  gl.bindVertexArray(m.vao); gl.drawArrays(gl.TRIANGLES, 0, m.n);
}
let hudAt = -1; const TOUCH = matchMedia('(pointer: coarse)').matches;
function drawHud(t){
  if(t - hudAt < .1) return; hudAt = t; const g = hud; g.clearRect(0, 0, W, H); g.font = 'bold 10px monospace'; g.textBaseline = 'top';
  const kmh = Math.round((skier.on ? len(skier.v) : Math.abs(sled.fwd || 0)) * 3.6), txt = (sled.rev && !skier.on ? 'R ' : '') + kmh + ' km/h';
  const sh = (s, x, y, c = '#ffe6a0') => { g.fillStyle = '#000'; g.fillText(s, x + 1, y + 1); g.fillStyle = c; g.fillText(s, x, y); };
  const gagOn = fall && fall.gag; if(!gagOn){ g.textAlign = 'right'; sh(txt, W - 6, TOUCH ? 6 : H - 16); g.textAlign = 'left'; }      // (no speed while a crash gag plays)
  const y0 = 6 + Math.ceil(48 * (devicePixelRatio || 1) / scale);      // below the buttons at the top
  if(t < 14 && !TOUCH){ sh('W/S: go, brake, reverse   A/D: steer' + (QUAD ? '   Shift: lean back' : ''), 6, y0, '#fff'); sh((DALE_ON && skier.on ? '' : 'R: back on a trail   ') + 'C: camera   M: map   N: sound', 6, y0 + 12, '#fff'); if(window.parent !== window) sh('Esc: back to the cabin', 6, y0 + 24, '#fff'); }
  if(lap.on && hasStopwatch()){ g.textAlign = 'center'; sh(fmtLap(clock - lap.t0) + (lap.ok ? '' : '  off track'), W / 2, y0, lap.ok ? '#fff' : '#f99'); g.textAlign = 'left'; }
  if(lap.shown && clock < lap.shown.until){ g.textAlign = 'center'; sh(`Lap ${fmtLap(lap.shown.t)}   ${lap.shown.nb ? 'new best!' : 'best ' + fmtLap(lap.shown.best)}`, W / 2, y0 + 12, '#ffe6a0'); g.textAlign = 'left'; }
  if(toast && clock < toast.until && !gagOn){ g.textAlign = 'center'; sh(toast.text, W / 2, Math.round(H * .3), '#fff'); g.textAlign = 'left'; }
  { const rh = rideHint(); if(rh) sh(rh, 6, H - 30, '#fff'); }      // F: get off, or back on
  if(muted) sh('sound off (N)', W - 6 - g.measureText('sound off (N)').width, TOUCH ? 18 : H - 28, '#fff');
  if(TOUCH && DEBUG && coordsEl){ const y = Math.ceil(30 * scale / (devicePixelRatio || 1)) + 6, top = y + 'px', mw = y < 50 ? innerWidth - 222 + 'px' : ''; if(coordsEl.style.top !== top || coordsEl.style.maxWidth !== mw){ coordsEl.style.top = top; coordsEl.style.maxWidth = mw; coordsEl.style.whiteSpace = mw ? 'normal' : ''; } }      // the debug readout, top right on touch: below the speed and sound, not over them; on a short screen, wrapped clear of the Teleport menu and the pads
  gl.bindTexture(gl.TEXTURE_2D, hudTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, g.canvas);
}
function render(t, dt){
  const s = sled, R = qrot(s.q, [1, 0, 0]), U = qrot(s.q, [0, 1, 0]), F = qrot(s.q, [0, 0, 1]);
  // camera: follows behind, ignores the sled's pitch so jumps don't throw it about, and stays above the snow
  const flat = norm([F[0], 0, F[2]]);
  if(fall){}      // off a cliff: the camera stays exactly where it was, and you drop out of sight
  else if(camMode === 0 && introOn){
    // the opening shot: from in front of the sled looking back at it and the cabin, then swinging round behind it into the follow camera
    const u = smooth(0, 1, (introT - .5) / 2.8), a = Math.PI * (1 - u), d = [-flat[0] * Math.cos(a) - flat[2] * Math.sin(a), 0, flat[0] * Math.sin(a) - flat[2] * Math.cos(a)];
    cam.p = add(add(s.p, mul(d, mix(8.5, 6.2, u))), [0, mix(2.1, 2.5, u), 0]); cam.look = add(sub(s.p, mul(d, mix(7, 2.5, u))), [0, mix(1.9, .9, u), 0]);
    brLow = cam.p[1]; const gy = heightAt(cam.p[0], cam.p[2]) + 1.1; brLow = null; if(cam.p[1] < gy) cam.p[1] = gy; if(u >= 1) introOn = false;
  } else if(SKIHILL_ON && skier.on && skier.mode === 'ski'){ hillCam(dt);
  } else if(skier.on){
    // behind you along the way you're going (not the way the skis point, which swings about in a turn), and kept well up off the
    // slope, which behind a skier is usually uphill
    const hv = Math.hypot(skier.v[0], skier.v[2]), sk = [Math.sin(skier.yaw), 0, Math.cos(skier.yaw)], kf = hv > 2 ? norm(add(mul(sk, .4), mul([skier.v[0], 0, skier.v[2]], .6 / hv))) : sk;
    const kp = skier.climb ? climbAt(skier.climb) : skier.p;      // over the fallen tree: eased across from one side to the other
    const fw = skier.mode === 'walk' || skier.mode === 'shoe', want = add(kp, add(mul(kf, fw ? -3.6 : -4.6), [0, fw ? 1.7 : 1.9, 0])); brFoot = true; brLow = kp[1] + .5; want[1] = Math.max(want[1], heightAt(want[0], want[2]) + (fw ? 1.3 : 1.5)); brLow = null; cam.p = add(cam.p, mul(sub(want, cam.p), 1 - Math.exp(-dt * 3.5)));
    brLow = Math.min(cam.p[1], kp[1] + .5); const gy = heightAt(cam.p[0], cam.p[2]) + 1.3; brLow = null; brFoot = false; if(cam.p[1] < gy) cam.p[1] = gy;      // under a high deck by where he is, not the camera (brFoot: the spur deck by his rule on foot)
    cam.look = add(cam.look, mul(sub(add(add(kp, mul(kf, 1.5)), [0, .7, 0]), cam.look), 1 - Math.exp(-dt * 8)));
  } else if(camMode === 0){
    const want = add(add(s.p, mul(flat, -6.2)), [0, 2.5, 0]); cam.p = add(cam.p, mul(sub(want, cam.p), 1 - Math.exp(-dt * 4.5)));
    brLow = Math.min(cam.p[1], s.p[1] + .5); const gy = heightAt(cam.p[0], cam.p[2]) + 1.1; brLow = null; if(cam.p[1] < gy) cam.p[1] = gy;
    cam.look = add(cam.look, mul(sub(add(add(s.p, mul(flat, 2.5)), [0, .9, 0]), cam.look), 1 - Math.exp(-dt * 9)));
  } else { cam.p = QUAD ? add(add(s.p, mul(U, 1.3)), mul(F, -.12)) : add(add(s.p, mul(U, 1.45)), mul(F, -.55)); cam.look = add(cam.p, add(mul(F, 10), mul(U, -.8))); }
  if(CREEK && !fall){ const h = creekPush(cam.p[0], cam.p[2], .5, false, true); if(h){ cam.p[0] += h[0] * h[2]; cam.p[2] += h[1] * h[2]; } }      // the camera stays out of the gorge's rock and boulders
  busCam(dt);
  if(window.__camAt){ const o = window.__camAt; cam.p = add(add(add(s.p, mul(R, o[0])), mul(U, o[1])), mul(F, o[2])); cam.look = add(s.p, mul(U, .3)); }      // debug: look at the sled from a set spot
  if(window.__view){ cam.p = window.__view[0]; cam.look = window.__view[1]; }      // debug: a camera at a set place, looking at a set point (game axes)
  if(FLY.on){ cam.p = FLY.p.slice(); cam.look = add(FLY.p, flyDir()); }      // debug fly: everything below culls and streams around cam.p
  const P = perspective((62 + (SKIHILL_ON ? hillFov(dt) : 0)) * Math.PI / 180, W / H, .25, 7000), jolt = shake > 0 ? [0, 1, 2].map(() => (Math.random() - .5) * shake * .9) : [0, 0, 0], Vw = lookAt(add(cam.p, jolt), add(cam.look, mul(jolt, 2.5)), camMode && !fall ? U : [0, 1, 0]), VP = mmul(P, Vw); cam.VP = VP;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
  gl.useProgram(SKY.p); gl.uniformMatrix4fv(SKY.u.uInv, false, invert(VP)); gl.uniform3fv(SKY.u.uCam, cam.p); gl.uniform3fv(SKY.u.uFogCol, FOG); gl.uniform3fv(SKY.u.uTop, TOP); TOD.sky(SKY.u, t);
  gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
  gl.useProgram(SOLID.p); const u = SOLID.u;
  gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniform3fv(u.uSun, SUN); gl.uniform3fv(u.uSunCol, SUMMER ? SUMMER_LIGHT.sun : TOD.L.sunCol); gl.uniform3fv(u.uAmb, SUMMER ? SUMMER_LIGHT.amb : TOD.L.amb); gl.uniform3fv(u.uCam, cam.p); TOD.frame(u, cam.p);
  gl.uniform2f(u.uFog, ...FOGR); gl.uniform3fv(u.uFogCol, FOG); gl.uniform3f(u.uMarkW, markO[0], markO[1], MS); gl.uniform1f(u.uTreeFar, TREE_R); if(SKIHILL_ON) hillMaskOn(u);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, SNOWTEX); gl.uniform1i(u.uSnow, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, MARKS); gl.uniform1i(u.uMarks, 1); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, ROCKTEX); gl.uniform1i(u.uRockT, 3);
  const I = basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]);
  // the valley: ground chunks near to far, the packed trails on the near ones, then the yard and the lookout
  const drawn = planChunks(VP, cam.p); drawn.sort((a, b) => a.d - b.d); gl.disable(gl.CULL_FACE);
  gl.uniformMatrix4fv(u.uM, false, I); gl.uniform1f(u.uTex, 1); gl.uniform1f(u.uMap, 0); gl.uniform1f(u.uFogScale, .92); gl.uniform1f(u.uAlpha, 1);
  for(const {L} of drawn){ gl.bindVertexArray(L.vao); gl.drawElements(gl.TRIANGLES, L.n, gl.UNSIGNED_SHORT, 0); }
  if(HILL) hillDraw(drawn, frustum(VP), cam.p);
  if(CREEK?.mesh && frustum(VP).every(p => p[0] * CREEK.mesh.c[0] + p[1] * CREEK.mesh.c[1] + p[2] * CREEK.mesh.c[2] + p[3] > -CREEK.mesh.r)){ gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4); gl.vertexAttrib2f(3, 0, 0); gl.bindVertexArray(CREEK.mesh.vao); gl.drawElements(gl.TRIANGLES, CREEK.mesh.n, CREEK.mesh.type, 0); }
  if(POND?.mesh && frustum(VP).every(p => p[0] * POND.mesh.c[0] + p[1] * POND.mesh.c[1] + p[2] * POND.mesh.c[2] + p[3] > -POND.mesh.r)){ gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4); gl.vertexAttrib2f(3, 0, 0); gl.bindVertexArray(POND.mesh.vao); gl.drawElements(gl.TRIANGLES, POND.mesh.n, POND.mesh.type, 0); }      // the pond, its banks and the frozen creek up to it
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); gl.vertexAttrib2f(3, 0, 0);
  for(const {ch, near} of drawn) if(near && ch.ribbon){ gl.bindVertexArray(ch.ribbon.vao); gl.drawArrays(gl.TRIANGLES, 0, ch.ribbon.n); }
  for(const {ch, near} of drawn) if(near && ch.ice){ gl.bindVertexArray(ch.ice.vao); gl.drawElements(gl.TRIANGLES, ch.ice.n, ch.ice.type, 0); }      // winter: the creeks' ice
  if(MUDS){ gl.polygonOffset(-2, -4); for(const {ch, near} of drawn) if(near && ch.mud){ gl.bindVertexArray(ch.mud.vao); gl.drawArrays(gl.TRIANGLES, 0, ch.mud.n); } gl.polygonOffset(-1, -2); }      // summer's mud, over the trail
  if(SUMMER) for(const {ch, near} of drawn) if(near && ch.water){ gl.bindVertexArray(ch.water.vao); gl.drawArrays(gl.TRIANGLES, 0, ch.water.n); }      // the creeks' running water
  if(STUNT?.mesh){ gl.polygonOffset(-2, -4); gl.bindVertexArray(STUNT.mesh.vao); gl.drawArrays(gl.TRIANGLES, 0, STUNT.mesh.n); }
  if(PRINTS.length){ gl.polygonOffset(-2, -4); drawPrints(I); }      // his prints on the faces
  gl.polygonOffset(-1, -2); gl.vertexAttrib2f(3, 0, 0); drawDaleSnow();      // the old trail to the trapper's cabin, and the drifts about it
  gl.disable(gl.POLYGON_OFFSET_FILL); gl.vertexAttrib2f(3, 0, 0);
  TOD.drawShade(VP, drawn, cam.p, FOGR);      // TOD: the trees' long shadows
  gl.enable(gl.CULL_FACE); if(YARD) drawMesh(YARD, I); if(LAKEM) drawMesh(LAKEM, I); if(POND?.water){ gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -6); drawMesh(POND.water, I); gl.disable(gl.POLYGON_OFFSET_FILL); }      // pulled forward past the pond's bed (drawn pulled forward itself) where it's shallow
  if(HILL) hillSigns(u, I); if(STUNT?.props) drawMesh(STUNT.props, I); if(SHACKM) drawMesh(SHACKM, I); if(BRIDGEM) drawMesh(BRIDGEM, I);      // own line: a comment before them on the pond's line hid the stunt props, the shack and the bridges
  const climbKeep = climbLift();      // over the fallen tree, until the clip's in
  if(skier.on && skier.mode !== 'ski' && FOOT?.rig) drawFootRig(u, dt);
  else if(skier.on && skier.mode !== 'ski'){ const k = skier, {R:kr, U:ku, F:kf} = footBasis(), onIce = surfaceAt(k.p[0], k.p[2]) === ICE, skating = k.mode === 'skate' && onIce, lift = skating ? FOOT_LIFT.skate : k.mode === 'shoe' ? FOOT_LIFT.shoe + (onIce ? FOOT_LIFT.teeth : 0) : 0;
    const tilt = k.mode === 'shoe' ? .32 * Math.tan(Math.acos(normalAt(k.p[0], k.p[2])[1]) / 2) : 0, shO = add(k.p, [0, lift + tilt - k.sink + (k.down > 0 ? .25 : 0), 0]), M = basis(kr, ku, kf, k.mode === 'shoe' ? add(shO, [0, shoeClear(k, kr, ku, kf, shO), 0]) : shO), sw = Math.sin(k.phase) * k.moving, fl = clamp(k.flounder, 0, 1);
    const st = Math.max(0, Math.sin((k.stroke % 1) * Math.PI)), on = skating && input.throttle > .1, pushL = on && (k.stroke % 2) < 1 ? st : 0, pushR = on && (k.stroke % 2) >= 1 ? st : 0;
    const w = skating ? {stepL:0, stepR:0, flounder:0, skateL:pushL * (1 - k.stop), skateR:pushR * (1 - k.stop), skateGlide:(1 - pushL - pushR) * k.moving * (1 - k.stop), stop:k.stop}
      : {stepL:Math.max(0, sw) * (1 - fl), stepR:Math.max(0, -sw) * (1 - fl), flounder:fl, skateL:0, skateR:0, skateGlide:0, stop:0};
    const body = SKIER, parts = [body, null, null];      // (the helmet's left on the sled)      // the skinned walker isn't in yet: the skier stands in
    if(body){ for(const m of parts) if(m) pose(m, FOOT ? w : {}); gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); for(const m of parts) if(m){ gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m, M, {map:1, col:[1, 1, 1]}); } gl.activeTexture(gl.TEXTURE0); }
    else { if(!SKIM) SKIM = buildSkierStandIn(); drawMesh(SKIM, M); } }
  else if(skier.on && SKIRIG && FOOT?.rig && FOOTHELM && !SKIFAIL) drawSkiRig(u, dt);
  else if(skier.on){ const {R:kr, U:ku, F:kf} = skierBasis(), M = basis(kr, ku, kf, madd(skier.p, ku, .035));      // the old morph skier: only if the bone version didn't load
    if(SKIER){ const e = clamp(skier.edge, -1, 1), w = {carveLeft:Math.max(0, e), carveRight:Math.max(0, -e), tuck:skier.tuck * (1 - skier.brake), brake:skier.brake};
      pose(SKIER, w); if(SKIHELM) pose(SKIHELM, w); if(SKIPOLES) pose(SKIPOLES, w); gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2);
      for(const m of [SKIER, SKIPOLES, SKIGEAR_ON || wearingHelmet() ? SKIHELM : null]) if(m){ gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m, M, {map:1, col:[1, 1, 1]}); } gl.activeTexture(gl.TEXTURE0); }
    else { if(!SKIM) SKIM = buildSkierStandIn(); drawMesh(SKIM, M); } }
  if(climbKeep) skier.p = climbKeep;
  if(gagOff()) drawGag(u);      // a crash gag: him, off the seat
  // the sled: body, then skis on their springs and steering, then the handlebars
  const body = basis(R, U, F, s.p);
  if(QUAD) drawQuad(u, R, U, F);
  else if(MODEL){
    const K = SM.scale, X = SM.skiPivot[0] * K, Z = SM.skiPivot[2] * K + SM.at[2], BY = SM.barPivot[1] * K + SM.at[1], BZ = SM.barPivot[2] * K + SM.at[2];
    if(skier.on){ if(HELMET && wearingHelmet()){ pose(HELMET, {}); gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, HELMET.tex); drawMesh(HELMET, mmul(body, trs(HELMET_SEAT.sled)), {map:1, col:[1, 1, 1]}); } }      // off the sled: the helmet's left on the seat
    else if(YOU && !gagOff()){ const b = clamp(s.steer / .5, -1, 1), l = clamp(s.lean, -1, 1), w = {barLeft:Math.max(0, b), barRight:Math.max(0, -b), leanLeft:Math.max(0, l), leanRight:Math.max(0, -l)};
      pose(YOU, w); if(HELMET) pose(HELMET, w); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, YOU.tex); gl.uniform1i(u.uPaint, 2); drawMesh(YOU, body, {map:1, col:[1, 1, 1]});
      if(HELMET && wearingHelmet()){ gl.bindTexture(gl.TEXTURE_2D, HELMET.tex); drawMesh(HELMET, body, {map:1, col:[1, 1, 1]}); } }
    else if(!gagOff()) drawMesh(MODEL.rider, body);
    gl.disable(gl.CULL_FACE); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, MODEL.tex); gl.uniform1i(u.uPaint, 2);
    drawMesh(MODEL.body, body, {map:1, col:[1, 1, 1]});
    for(const [m, n, x] of [[MODEL.skiL, 0, -X], [MODEL.skiR, 1, X]]){
      const ys = clamp(-.12 - REST + s.comp[n], -.6, -.3), sr = Math.cos(s.steer), si = Math.sin(s.steer), Fs = add(mul(F, sr), mul(R, si)), Rs = sub(mul(R, sr), mul(F, si));
      drawMesh(m, basis(mul(Rs, K), mul(U, K), mul(Fs, K), add(add(add(s.p, mul(R, x)), mul(U, ys)), mul(F, Z))), {map:1, col:[1, 1, 1]});
    }
    { const sr = Math.cos(s.steer * .7), si = Math.sin(s.steer * .7), Fb = add(mul(F, sr), mul(R, si)), Rb = sub(mul(R, sr), mul(F, si)); drawMesh(MODEL.bars, basis(mul(Rb, K), mul(U, K), mul(Fb, K), add(add(s.p, mul(U, BY)), mul(F, BZ))), {map:1, col:[1, 1, 1]}); }
    gl.enable(gl.CULL_FACE);
  } else {
  drawMesh(SLED.body, body); if(!gagOff()) drawMesh(RIDER, body);
  for(const [m, n, x] of [[SLED.skiL, 0, -.5], [SLED.skiR, 1, .5]]){
    const ys = -.12 - REST + s.comp[n] + .06, sr = Math.cos(s.steer), si = Math.sin(s.steer), Fs = add(mul(F, sr), mul(R, si)), Rs = sub(mul(R, sr), mul(F, si));
    drawMesh(m, basis(Rs, U, Fs, add(add(add(s.p, mul(R, x)), mul(U, Math.min(ys, -.1))), mul(F, 1.0))));
  }
  { const sr = Math.cos(s.steer * .7), si = Math.sin(s.steer * .7), Fb = add(mul(F, sr), mul(R, si)), Rb = sub(mul(R, sr), mul(F, si)); drawMesh(SLED.bars, basis(Rb, U, Fb, add(add(s.p, mul(U, .86)), mul(F, .06)))); }
  }
  drawDale(u);      // the trapper's cabin, and the old trail to it
  drawSkateSpot(u);      // his skates under the spur bridge, the net, the stick and the puck (SKATESPOT)
  drawBus(u); drawTruck(u); drawSkiSpot(u);      // the skis by the bus's door (SKISPOT), once the bus has its place
  if(CREEK?.props) drawMesh(CREEK.props, I);      // the frozen creek: rock walls, the frozen falls, boulders, the log
  if(POND?.props && Math.hypot(cam.p[0] - POND.props.c[0], cam.p[2] - POND.props.c[2]) < TREE_R + POND.props.r && frustum(VP).every(p => p[0] * POND.props.c[0] + p[1] * POND.props.c[1] + p[2] * POND.props.c[2] + p[3] > -POND.props.r)) drawMesh(POND.props, I);      // the pond's snags, fallen trees, deadfall, lodge and dam
  if(POPLAR.A){ const FR = frustum(VP); for(const M of POPLAR.A.meshes) if(Math.hypot(cam.p[0] - M.c[0], cam.p[2] - M.c[2]) < TREE_R + M.r && FR.every(p => p[0] * M.c[0] + p[1] * M.c[1] + p[2] * M.c[2] + p[3] > -M.r)){ gl.uniform1f(SOLID.u.uNear, M.near ? 1 : 0); drawMesh(M, I, {tex:M.tex}); } gl.uniform1f(SOLID.u.uNear, 0); }      // the snapped poplars (they dissolve close to the camera, as the tree cards do), the boulder, the heap and the deadfall
  if(CREEK?.leanM){ const cf = gl.isEnabled(gl.CULL_FACE); gl.disable(gl.CULL_FACE); gl.uniform1f(SOLID.u.uNear, 1); drawMesh(CREEK.leanM, I); gl.uniform1f(SOLID.u.uNear, 0); if(cf) gl.enable(gl.CULL_FACE); }      // trees going over the edge, and the earth they're tearing out
  // the trees: cards turned to face the camera
  if(treeTex){ gl.disable(gl.CULL_FACE); gl.useProgram(CARD.p); const c = CARD.u, fwd = sub(cam.look, cam.p), rt = norm([fwd[2], 0, -fwd[0]]);
    gl.uniformMatrix4fv(c.uVP, false, VP); gl.uniform3fv(c.uCam, cam.p); gl.uniform3fv(c.uRight, mul(rt, -1)); gl.uniform2f(c.uFog, ...FOGR); gl.uniform3fv(c.uFogCol, FOG); gl.uniform1f(c.uBias, mip.bias); gl.uniform1f(c.uKeep, mip.keep); gl.uniform1f(c.uFar, TREE_R); TOD.cards(c);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, treeTex); gl.uniform1i(c.uTrees, 0);
    for(const {ch, d} of drawn) if(ch.cards && d < TREE_R){ gl.bindVertexArray(ch.cards.vao); gl.drawArrays(gl.TRIANGLES, 0, ch.cards.n); }
    const W = POND?.walls; if(W && wallTex && Math.hypot(cam.p[0] - W.c[0], cam.p[2] - W.c[2]) < TREE_R + W.r && frustum(VP).every(p => p[0] * W.c[0] + p[1] * W.c[1] + p[2] * W.c[2] + p[3] > -W.r)){      // the pond's tree walls
      const wu = WALL.u; gl.useProgram(WALL.p); gl.uniformMatrix4fv(wu.uVP, false, VP); gl.uniform3fv(wu.uCam, cam.p); gl.uniform2f(wu.uFog, ...FOGR); gl.uniform3fv(wu.uFogCol, FOG); gl.uniform1f(wu.uBias, mip.bias); gl.uniform1f(wu.uKeep, mip.keep); gl.uniform1f(wu.uFar, TREE_R); TOD.cards(wu);
      gl.bindTexture(gl.TEXTURE_2D, wallTex); gl.uniform1i(wu.uTrees, 0); gl.bindVertexArray(W.vao); gl.drawArrays(gl.TRIANGLES, 0, W.n); gl.bindTexture(gl.TEXTURE_2D, treeTex); gl.useProgram(CARD.p); }
    if(CREEK?.leanC){ gl.uniform3f(c.uRight, 0, 0, 0); gl.bindVertexArray(CREEK.leanC.vao); gl.drawArrays(gl.TRIANGLES, 0, CREEK.leanC.n); }      // the leaning trees' needles: laid out in place, not turned
    if(CREEK?.deadC){ gl.bindTexture(gl.TEXTURE_2D, CREEK.deadC.tex); gl.bindVertexArray(CREEK.deadC.vao); gl.drawArrays(gl.TRIANGLES, 0, CREEK.deadC.n); gl.bindTexture(gl.TEXTURE_2D, treeTex); }      // and the dead and dying ones' bare branches
    gl.useProgram(SOLID.p); gl.enable(gl.CULL_FACE); }
  if(CREEK?.flow && frustum(VP).every(p => p[0] * CREEK.mesh.c[0] + p[1] * CREEK.mesh.c[1] + p[2] * CREEK.mesh.c[2] + p[3] > -CREEK.mesh.r)){      // summer: the gully's running water, see-through, last of the solid world
    gl.useProgram(FLOW.p); const fu = FLOW.u, L = SUMMER_LIGHT; gl.uniformMatrix4fv(fu.uVP, false, VP); gl.uniform3fv(fu.uCam, cam.p); gl.uniform2f(fu.uFog, ...FOGR); gl.uniform3fv(fu.uFogCol, FOG); gl.uniform1f(fu.uTime, t % 1000);
    gl.uniform3fv(fu.uLight, [0, 1, 2].map(i => L.amb[i] + L.sun[i] * Math.max(0, SUN[1]) * .8)); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -6); gl.bindVertexArray(CREEK.flow.vao); gl.drawElements(gl.TRIANGLES, CREEK.flow.n, gl.UNSIGNED_INT, 0); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.useProgram(SOLID.p); }
  // a soft shadow on the snow under you
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4);
  const gh = heightAt(s.p[0], s.p[2]), ng = normalAt(s.p[0], s.p[2]), fs = norm(sub(flat, mul(ng, dot(flat, ng)))), k = clamp(1 - (s.p[1] - gh) / 8, 0, 1) * (fall && fall.dunk ? 0 : 1);
  drawMesh(shadowMesh, TOD.shadow(basis(mul(cross(ng, fs), k), ng, mul(fs, k), [s.p[0], gh + .03, s.p[2]]), k), {alpha:TOD.L.shadow * k});      // TOD: softer or longer
  gl.disable(gl.POLYGON_OFFSET_FILL);
  if(MODEL){ const g = MODEL.glassCol; gl.disable(gl.CULL_FACE); drawMesh(MODEL.glass, body, {col:g.slice(0, 3), alpha:g[3]}); } drawBusSmoke(u);
  gl.disable(gl.BLEND); gl.depthMask(true); gl.disable(gl.CULL_FACE);
  // snow in the air
  gl.useProgram(POINTS.p); const pu = POINTS.u; gl.uniformMatrix4fv(pu.uVP, false, VP); gl.uniform3fv(pu.uCam, cam.p); gl.uniform1f(pu.uTime, t); gl.uniform1f(pu.uH, H / 22); gl.uniform2f(pu.uFog, 10, 60); gl.uniform3fv(pu.uFogCol, FOG);
  TOD.lamps(pu); if(!SUMMER){ gl.uniform3fv(pu.uCol, TOD.L.flake); gl.uniform1f(pu.uFall, 2.2); gl.uniform1f(pu.uH, H / 22 * TOD.L.flakeSize); gl.bindVertexArray(flakeVao); gl.drawArrays(gl.POINTS, 0, TOD.flakes(FLAKES)); } TOD.glowDot(pu, H);      // TOD: heavier under cloud; the headlight's glow      // summer: nothing falling
  if(spray.length){ spray.forEach((o, i) => sprayData.set([...o.p, o.size * Math.min(1, o.life * 2) * 2.2], i * 4)); gl.bindBuffer(gl.ARRAY_BUFFER, sprayBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sprayData, 0, spray.length * 4);
    gl.uniform1f(pu.uFall, 0); gl.uniform1f(pu.uH, H / 14); gl.uniform2f(pu.uFog, ...FOGR); gl.uniform3fv(pu.uCol, SUMMER ? sprayCol : TOD.L.spray); gl.bindVertexArray(sprayVao); gl.drawArrays(gl.POINTS, 0, spray.length); }
  if(QUAD && clods.length){ clods.forEach((o, i) => clodData.set([...o.p, o.size], i * 4)); gl.bindBuffer(gl.ARRAY_BUFFER, clodBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, clodData, 0, clods.length * 4);      // mud clods
    gl.uniform1f(pu.uFall, 0); gl.uniform1f(pu.uH, H / 14); gl.uniform2f(pu.uFog, ...FOGR); gl.uniform3fv(pu.uCol, [.19, .13, .08]); gl.bindVertexArray(clodVao); gl.drawArrays(gl.POINTS, 0, clods.length); }
  // to the screen, dithered
  if(HUDK !== scale){ const k = [W, H, scale]; [W, H, scale] = [HUDW, HUDH, HUDK]; drawHud(t); [W, H, scale] = k; } else drawHud(t);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.DEPTH_TEST); gl.useProgram(POST.p); const q = POST.u;
  [[sceneTex, 'uScene'], [hudTex, 'uHud'], [ONE, 'uOne'], [TWO, 'uTwo']].forEach(([tx, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx); gl.uniform1i(q[n], i); });
  gl.uniform2i(q.uLow, W, H); gl.uniform2i(q.uOff, offX, canvas.height - offY - H * scale); gl.uniform1i(q.uScale, scale); gl.uniform1i(q.uDither, dither && !(noFilter && DEBUG) ? 1 : 0); gl.uniform1i(q.uHudK, Math.max(1, HUDK / scale));
  gl.bindVertexArray(null); gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// ---- Near the cabin: ride back up to it and it asks whether you want to go in -------------------------------------------
// The cabin and its porch on the cabin's map (x east, y north). It asks once you come within HOME.ask metres, and only after you've
// been more than HOME.arm away, so starting out front or answering No doesn't make it ask again straight away.
const HOME = {x0:-4.8, x1:2.9, y0:-5.18, y1:2.72, ask:8, arm:12};
let armed = false, asking = false, askYes = true, padReady = false, padStick = 0;
const askBox = document.getElementById('ask'), yesBtn = document.getElementById('askyes'), noBtn = document.getElementById('askno');
function homeNear(p = skier.on ? skier.p : sled.p){ const x = p[0], y = -p[2], qx = clamp(x, HOME.x0, HOME.x1), qy = clamp(y, HOME.y0, HOME.y1); return {d:Math.hypot(x - qx, y - qy), ax:x - qx, ay:y - qy}; }
function checkHome(dt = 0){ const {d, ax, ay} = homeNear(); if(!armed){ if(d > HOME.arm) armed = true; homeT = 0; return; } homeT = zoneT(homeT, d, ax, ay, zoneR('home'), dt); if(homeT >= ZONE.hold){ armed = false; homeT = 0; zoneGo(goHome); } }      // in with no question (ZONE)
let askFor = 'home';      // which question is up: going back into the cabin, or climbing the lookout
// The fire lookout on the summit (the cabin's map, x east, y north): ride up to it and slow right down or stop within LOOK.ask metres
// of its footprint, and it asks whether to climb it. Driving past at speed doesn't. After Not now, or starting there, it waits until
// you've been more than LOOK.arm away.
const LOOK = {x0:-683.49, x1:-674.88, y0:2641.61, y1:2650.02, ask:13, arm:30, slow:2, hold:.5};
let lookArmed = false, lookSlow = 0;
function lookNear(){ return placeNear(LOOK, skier.on ? skier.p : sled.p).d; }      // you, on the sled or on foot
function checkLookout(dt){
  const d = lookNear(); if(!lookArmed){ if(d > LOOK.arm) lookArmed = true; return; }
  const {ax, ay} = placeNear(LOOK, skier.on ? skier.p : sled.p); lookSlow = skier.on || sled.ground >= 3 ? zoneT(lookSlow, d, ax, ay, zoneR('lookout'), dt) : 0;      // up with no question (ZONE)
  if(lookSlow >= ZONE.hold){ lookSlow = 0; lookArmed = false; zoneGo(climbLookout); }
}
// Yes: the site takes over with the lookout scene; opened on its own, the game goes to the site's lookout page instead
// (the site keeps the ride in /games/snowmobile/, so its home is above /games/; the preview serves it one folder down)
function climbLookout(){ if(window.parent === window){ const i = location.pathname.indexOf('/games/'); location.href = i >= 0 ? location.origin + location.pathname.slice(0, i + 1) + '#tower' : new URL('../#tower', location.href).href; return; } leave('lookout'); }
// parked beside the tower at the end of the trail, facing back down it (?at=lookout, or coming back from the lookout)
function placeAtLookout(){ const pts = TRAILPTS.filter(p => p.name === 'trail_to_lookout'), p = pts[pts.length - 1]; placeAt(p.x, p.z, -p.dx, -p.dz); introOn = false; lookArmed = false; lookSlow = 0; armed = true; }
// ---- Front or back of the cabin, and where the ride starts ---------------------------------------------------------------
// The cabin has two ways in: the porch out front (south; the site's #outside picture looks north at it) and the clearing behind
// (north, the woodpile; #yard looks south at the back). Yes to "Head back to the cabin?" picks one: north of the back wall it's the
// back, south of the front wall (the porch side) the front. Beside a gable end it's the side you came round from, told by your heading:
// heading north you came from the front (and #outside looks north, the way you were going), heading south the back; heading nearly
// straight east or west, the half you're in. Heading is the way you face, turned round if you're backing up (not the raw velocity,
// which a knock off the fence can flip for a moment). On foot it goes by you, not the sled.
// Each side's spot (cabin map): out back it's on the packed trail 14 m past the back wall, nose 50 degrees east of north up the
// trail. Nearer the cabin the yard's spruces and birches stand right where the follow camera sits; from here the line back to the
// camera is clear and the trail ahead is open (full throttle runs 26 m without touching a tree)
const SIDE = {front:START, back:{at:[-3, 17], facing:[.766, .643]}};
let parked = (() => { try { return JSON.parse(sessionStorage.getItem('ride.parked')) || {}; } catch { return {}; } })();      // {side: [x, y]}: where you left the sled
function homeSide(){
  const k = skier.on && skier, y = -(k || sled).p[2], v = (k || sled).v, F = k ? [Math.sin(k.yaw), -Math.cos(k.yaw)] : (f => [f[0], -f[2]])(qrot(sled.q, [0, 0, 1]));
  if(Math.hypot(v[0], v[2]) > 1 && v[0] * F[0] - v[2] * F[1] < 0){ F[0] = -F[0]; F[1] = -F[1]; }      // reversing
  if(y > CAB.endY) return 'back'; if(y < -CAB.endY) return 'front';
  return Math.abs(F[1]) > .3 ? (F[1] > 0 ? 'front' : 'back') : (y < 0 ? 'front' : 'back');
}
const siteHref = hash => { const i = location.pathname.indexOf('/games/'); return i >= 0 ? location.origin + location.pathname.slice(0, i + 1) + hash : new URL('../' + hash, location.href).href; };
// Yes: the site shows that side's picture ({snowmobile:'exit', side}); on its own page the game goes to the site's #outside or #yard.
// The sled is remembered where it stands if it's out on that side, so coming back out that way you find it there.
function goHome(){
  const side = homeSide(), x = sled.p[0], y = -sled.p[2];
  parked = (side === 'back' ? y > CAB.endY : y < -CAB.endY) && homeNear(sled.p).d < HOME.arm ? {[side]:[x, y]} : {};
  try { sessionStorage.setItem('ride.parked', JSON.stringify(parked)); } catch {}
  if(window.parent === window){ location.href = siteHref(side === 'back' ? '#yard' : '#outside'); return; }
  leave('exit', side);
}
// out on that side, on the sled where you left it (or the side's spot), facing away from the cabin; it won't ask until you've been away
function placeAtSide(side){
  const p = parked[side], q = p && homeNear([p[0], 0, -p[1]]), at = p || SIDE[side].at, f = !p ? SIDE[side].facing : q.d > .1 ? [q.ax / q.d, q.ay / q.d] : [0, side === 'back' ? 1 : -1];
  skisOff(); placeAt(at[0], -at[1], f[0], -f[1]); armed = false; lookArmed = true;
  if(p){ introOn = false; snapCam(); } else { introT = 0; introOn = true; }      // the opening shot looks back at the sled and the cabin
  parked = {}; try { sessionStorage.removeItem('ride.parked'); } catch {}
}
// ?at=... in the address, or the site's {snowmobile:'resume', at:...}: each place by name, and how to put you there ('cabin' is the front, as it always was)
const AT = {cabin:() => placeAtSide('front'), front:() => placeAtSide('front'), back:() => placeAtSide('back'),
  lookout:() => { placeAtLookout(); snapCam(); }, shack:() => { placeAtShack(); snapCam(); }, waterfall:() => linkArrive(), 'old-trail':() => sceneArrive(OLDT)};      // old-trail: back from the hybrid old trail (OLDTRAIL)      // waterfall: back from the hybrid falls (LINK)
if(!FALLS_OPEN) delete AT.waterfall; if(!OLDTRAIL_LINK && !DEBUG_ALLOWED) delete AT['old-trail'];      // release switches: neither from the address nor the site's 'resume'
let startAt = (q => Object.hasOwn(AT, q) ? q : 'cabin')(new URLSearchParams(location.search).get('at'));
function openAsk(what = 'home'){
  askFor = what; askBox.querySelector('p').textContent = {lookout:'Climb the lookout?', shack:'Go into the club shack?'}[what] || 'Head back to the cabin?'; noBtn.textContent = what === 'home' ? 'No' : 'Not now';
  asking = true; padReady = false; keys.clear(); for(const k in touch) touch[k] = 0; document.querySelectorAll('.pad button').forEach(b => b.classList.remove('on'));
  document.getElementById('askhint').textContent = TOUCH ? '' : 'Y / N, or arrows and Enter'; askBox.hidden = false; pickAsk(true);
}
function closeAsk(){ asking = false; askBox.hidden = true; }
function pickAsk(yes){ askYes = yes; yesBtn.classList.toggle('sel', yes); noBtn.classList.toggle('sel', !yes); (yes ? yesBtn : noBtn).focus({preventScroll:true}); }
function answerAsk(yes){
  closeAsk();
  if(askFor === 'lookout'){ if(yes) climbLookout(); return; }
  if(askFor === 'shack'){ if(yes) enterShack(); return; }      // Not now: carry on; it asks again once you've ridden away and come back
  if(yes){ goHome(); return; }      // in by the front or the back, whichever side you're on
  // No: turn the sled (or you, on foot) to face away from the cabin and set it a little further out, so you ride off rather than straight back in
  const me = skier.on ? skier.p : sled.p, {d, ax, ay} = homeNear(), cx = (HOME.x0 + HOME.x1) / 2, cy = (HOME.y0 + HOME.y1) / 2, x = me[0], y = -me[2];
  let fx = d > .1 ? ax / d : x - cx, fy = d > .1 ? ay / d : y - cy; const l = Math.hypot(fx, fy) || 1; fx /= l; fy /= l;
  if(skier.on) skiPlace(x + fx * 1.5, -(y + fy * 1.5), Math.atan2(fx, -fy)); else placeAt(x + fx * 1.5, -(y + fy * 1.5), fx, -fy);
}
function askKey(e){
  e.handledHere = true; if(e.repeat) return; const c = e.code;
  if(['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD', 'Tab'].includes(c)){ e.preventDefault(); pickAsk(!askYes); }
  else if(c === 'Enter' || c === 'Space'){ e.preventDefault(); answerAsk(askYes); }
  else if(c === 'KeyY'){ e.preventDefault(); answerAsk(true); }
  else if(c === 'KeyN' || c === 'Escape'){ e.preventDefault(); answerAsk(false); }
}
yesBtn.addEventListener('click', e => { e.preventDefault(); answerAsk(true); }); noBtn.addEventListener('click', e => { e.preventDefault(); answerAsk(false); });
for(const b of [yesBtn, noBtn]) b.addEventListener('pointerdown', e => e.stopPropagation());
// the gamepad while paused: A answers (or picks), B says No, the stick or d-pad moves between Yes and No; on the map the stick pans,
// the shoulder buttons zoom and B or Back closes it. A button held down when it paused has to be let go first.
function padWhilePaused(dt){
  const pad = navigator.getGamepads?.()[0]; if(!pad) return; const b = i => !!pad.buttons[i]?.pressed, any = pad.buttons.some(x => x.pressed);
  if(!padReady){ if(!any) padReady = true; return; }
  const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0, dir = b(14) || ax < -.5 ? -1 : b(15) || ax > .5 ? 1 : 0;
  if(asking){
    if(dir && dir !== padStick) pickAsk(dir < 0); padStick = dir;
    if(b(0)){ padReady = false; answerAsk(askYes); } else if(b(1)){ padReady = false; answerAsk(false); }
  } else if(mapOpen){
    if(b(1) || b(8)){ padReady = false; closeMap(); return; }
    const sp = 700 * dt; if(Math.abs(ax) > .15) view.tx -= ax * sp; if(Math.abs(ay) > .15) view.ty -= ay * sp;
    if(b(4)) zoomAt(innerWidth / 2, innerHeight / 2, Math.exp(-dt * 1.6)); if(b(5)) zoomAt(innerWidth / 2, innerHeight / 2, Math.exp(dt * 1.6)); placeSheet();
  }
}

// ---- The trail map (M): the same map as the one in the cabin's trunk, with where you are and which way you're facing -------
// world/map.webp is 2134 x 2196; the sheet maps the cabin's world to it at 3 m a pixel: px = 34 + (x + 3100) / 3, py = 34 + (3500 - y) / 3.
const MAPW = 2134, MAPH = 2196, mapEl = document.getElementById('map'), sheet = document.getElementById('sheet'), mapImg = document.getElementById('mapimg'), youEl = document.getElementById('you'), youArrow = document.getElementById('youarrow');
const toMap = (x, y) => [34 + (x + 3100) / 3, 34 + (3500 - y) / 3];
// you: on foot it's him, not the sled (left parked, a small orange mark of its own); the heading as he faces
const mapWho = () => skier.on ? {p:skier.p, F:(skier.mode === 'ski' ? skierBasis() : footBasis()).F} : {p:sled.p, F:qrot(sled.q, [0, 0, 1])};
const mapSledEl = (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;pointer-events:none'; d.hidden = true;
  d.innerHTML = '<svg width="24" height="24" viewBox="-12 -12 24 24" style="position:absolute;left:-12px;top:-12px;filter:drop-shadow(1px 1px 0 #000)"><g><rect x="-4.5" y="-8" width="9" height="16" rx="3" fill="#ff8a1f" stroke="#000" stroke-width="1.5"/><path d="M-4.5,-3 H4.5" stroke="#000" stroke-width="1.5"/></g></svg>';
  youEl.before(d); return d; })();
let mapOpen = false; const view = {z:1, tx:0, ty:0};
function fitZoom(){ return Math.min(innerWidth / MAPW, innerHeight / MAPH); }
function placeSheet(){
  const z = view.z, w = MAPW * z, h = MAPH * z;
  view.tx = w <= innerWidth ? (innerWidth - w) / 2 : clamp(view.tx, innerWidth - w, 0); view.ty = h <= innerHeight ? (innerHeight - h) / 2 : clamp(view.ty, innerHeight - h, 0);
  sheet.style.transform = `translate(${view.tx}px, ${view.ty}px) scale(${z})`;
  const {p, F} = mapWho(), [px, py] = toMap(p[0], -p[2]); mapSledEl.hidden = !skier.on;
  if(skier.on){ const S = qrot(sled.q, [0, 0, 1]), [sx, sy] = toMap(sled.p[0], -sled.p[2]); mapSledEl.style.transform = `translate(${view.tx + sx * z}px, ${view.ty + sy * z}px)`; mapSledEl.firstChild.firstChild.setAttribute('transform', `rotate(${Math.atan2(S[0], -S[2]) * 180 / Math.PI})`); }
  youEl.style.transform = `translate(${view.tx + px * z}px, ${view.ty + py * z}px)`; youArrow.setAttribute('transform', `rotate(${Math.atan2(F[0], -F[2]) * 180 / Math.PI})`);
}
function zoomAt(x, y, f){ const z = clamp(view.z * f, fitZoom(), 2.5); view.tx = x - (x - view.tx) * z / view.z; view.ty = y - (y - view.ty) * z / view.z; view.z = z; }
function openMap(){
  if(mapOpen || asking || !running || fall) return; mapOpen = true; padReady = false; keys.clear(); for(const k in touch) touch[k] = 0;
  if(!mapImg.src) mapImg.src = 'world/map.webp?v=04933ec3';      // loaded the first time it's opened, not at the start
  const {p} = mapWho(), [px, py] = toMap(p[0], -p[2]); view.z = clamp(fitZoom() * 2.4, fitZoom(), 1); view.tx = innerWidth / 2 - px * view.z; view.ty = innerHeight / 2 - py * view.z;
  mapEl.hidden = false; placeSheet();
}
function closeMap(){ mapOpen = false; mapEl.hidden = true; drags.clear(); }
function mapKey(e){
  e.handledHere = true; const c = e.code, pan = 80;
  if(c === 'KeyM' || c === 'Escape'){ e.preventDefault(); if(!e.repeat) closeMap(); return; }
  if(c === 'ArrowLeft' || c === 'KeyA') view.tx += pan; else if(c === 'ArrowRight' || c === 'KeyD') view.tx -= pan; else if(c === 'ArrowUp' || c === 'KeyW') view.ty += pan; else if(c === 'ArrowDown' || c === 'KeyS') view.ty -= pan;
  else if(c === 'Equal' || c === 'NumpadAdd') zoomAt(innerWidth / 2, innerHeight / 2, 1.25); else if(c === 'Minus' || c === 'NumpadSubtract') zoomAt(innerWidth / 2, innerHeight / 2, .8); else return;
  e.preventDefault(); placeSheet();
}
// drag to move, two fingers to pinch, the wheel to zoom
const drags = new Map(); let pinch = null;
mapEl.addEventListener('pointerdown', e => { if(e.target.closest('button')) return; e.preventDefault(); try { mapEl.setPointerCapture(e.pointerId); } catch {} drags.set(e.pointerId, [e.clientX, e.clientY]); mapEl.classList.add('drag'); pinch = null; });
mapEl.addEventListener('pointermove', e => {
  const p = drags.get(e.pointerId); if(!p) return; const pts = [...drags.values()];
  if(drags.size === 1){ view.tx += e.clientX - p[0]; view.ty += e.clientY - p[1]; }
  else if(drags.size === 2){ const [a, b] = pts, d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); drags.set(e.pointerId, [e.clientX, e.clientY]); const [c, d] = [...drags.values()], d1 = Math.hypot(c[0] - d[0], c[1] - d[1]);
    if(d0 > 0) zoomAt((c[0] + d[0]) / 2, (c[1] + d[1]) / 2, d1 / d0); view.tx += (c[0] + d[0] - a[0] - b[0]) / 2; view.ty += (c[1] + d[1] - a[1] - b[1]) / 2; placeSheet(); return; }
  drags.set(e.pointerId, [e.clientX, e.clientY]); placeSheet();
});
const endDrag = e => { drags.delete(e.pointerId); if(!drags.size) mapEl.classList.remove('drag'); };
mapEl.addEventListener('pointerup', endDrag); mapEl.addEventListener('pointercancel', endDrag);
mapEl.addEventListener('wheel', e => { e.preventDefault(); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * .0015)); placeSheet(); }, {passive:false});
document.getElementById('mapclose').addEventListener('click', e => { e.preventDefault(); closeMap(); });
const mapBtn = document.getElementById('mapbtn'); mapBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); mapBtn.blur(); if(mapOpen) closeMap(); else openMap(); });
mapBtn.addEventListener('pointerdown', e => e.stopPropagation());
addEventListener('resize', () => { if(mapOpen){ view.z = Math.max(view.z, fitZoom()); placeSheet(); } });

// ---- TEMPORARY: a coordinate readout for finding spots to put things. Remove this block, its call in frame() and #coords in index.html.
// Debug tools (this readout and the teleport menu) only show with ?debug=1 in the game's address or the site's around it
const DEBUG = (() => { const on = q => new URLSearchParams(q).get('debug') === '1'; if(on(location.search)) return true; try { return window.parent !== window && on(window.parent.location.search); } catch { return false; } })();
const coordsEl = document.getElementById('coords'); let coordsAt = 0; if(!DEBUG) coordsEl?.remove();
function showCoords(now){
  if(!DEBUG || now - coordsAt < .1 || !ready) return; coordsAt = now; const F = qrot(sled.q, [0, 0, 1]), deg = (Math.atan2(F[0], -F[2]) * 180 / Math.PI + 360) % 360;
  coordsEl.textContent = `x ${sled.p[0].toFixed(1)} E   y ${(-sled.p[2]).toFixed(1)} N   height ${sled.p[1].toFixed(1)} m   heading ${Math.round(deg)}° ${['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]}`;
}

// ---- Off a cliff: if you sail out over a real drop, the camera stops dead at the top and you go over the edge out of sight. You
// never see the fall, only hear the scream, then a thud from far below shakes the screen, and you're put back at the top facing away.
let fall = null, shake = 0, ledge = null, ledgeAt = 0;
// ---- Into the creek: sit in open water for a moment and you're put back on the nearest trail
let wet = 0;
function checkWater(dt){
  if(QUAD && !skier.on) return quadWater();
  const sAt = SUMMER ? wetSurface : surfaceAt, inWater = skier.on ? sAt(skier.p[0], skier.p[2]) === WATER && !skier.air : sled.ground >= 2 && sAt(sled.p[0], sled.p[2]) === WATER;
  wet = inWater ? wet + dt : 0; if(wet < 1.1) return; wet = 0; const lake = SUMMER && (skier.on ? surfaceAt(skier.p[0], skier.p[2]) : surfaceAt(sled.p[0], sled.p[2])) === ICE;
  if(skier.on){ const n = nearTrail(skier.p[0], skier.p[2]), p = TRAILPTS[n.i]; skiPlace(p.x, p.z, Math.atan2(p.dx, p.dz)); } else placeOnTrail(nearTrail(sled.p[0], sled.p[2]).i);
  snapCam(); toast = {text:lake ? 'Soaked. The lake is too deep to ride.' : 'Soaked. That creek needs a bridge.', until:clock + 3};
}
function checkCliff(dt){
  const s = sled, h = heightAt(s.p[0], s.p[2]);
  // remember where you last were on solid, fairly level ground, and which way you were heading
  if((s.ground >= 3 || s.hull) && clock - ledgeAt > .1 && normalAt(s.p[0], s.p[2])[1] > .8){ ledgeAt = clock; const sp = Math.hypot(s.v[0], s.v[2]), F = qrot(s.q, [0, 0, 1]), d = sp > 1 ? [s.v[0] / sp, s.v[2] / sp] : norm2([F[0], F[2]]); ledge = {x:s.p[0], z:s.p[2], d}; }
  // just left the snow: if the way you're flying puts you 7 m up off the ground in under a second and 12 m in a second and a half,
  // there's nothing under you. That's no jump (the stunt park's biggest gap peaks under 3 m)
  const up = t => s.p[1] + s.v[1] * t - G / 2 * t * t - heightAt(s.p[0] + s.v[0] * t, s.p[2] + s.v[2] * t);
  if(s.air > .12 && ledge && up(.8) > 7 && up(1.5) > 12 && !(CREEK && creekPush(s.p[0], s.p[2], 2.5))) startFall();      // not by the frozen creek's rock
}
const norm2 = v => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
function startFall(){
  // the follow camera just stops where it is; from the rider's eyes it stays at the edge, looking out over the drop
  if(camMode){ const e = ledge, eye = [e.x, heightAt(e.x, e.z) + 1.5, e.z]; cam.p = eye; cam.look = add(eye, [e.d[0] * 10, -1.5, e.d[1] * 10]); }
  const scream = ears ? playOnce('scream', 1) : null;
  fall = {t:0, scream, thudAt:(SND.scream ? SND.scream.buf.duration : 4.25) - .05, thud:false, ledge};
}
function fallTick(dt){
  if(fall.dunk) return dunkTick(dt);      // the quad in the lake
  if(fall.gag) return gagTick(dt);      // a crash gag
  fall.t += dt;
  if(!fall.thud && fall.t >= fall.thudAt){ fall.thud = true; if(ears) playOnce('thud', 1, .62); shake = 1; }
  if(fall.thud && fall.t >= fall.thudAt + 1.1) respawnTop(fall.ledge);
}
function endFall(){ if(!fall) return; try { fall.scream?.stop(); } catch {} fall = null; }
// back at the top: a few metres back from the edge you went over, on ground about as high, turned round to face away from it
function respawnTop(t){
  const h0 = heightAt(t.x, t.z); let x = t.x - t.d[0] * 4, z = t.z - t.d[1] * 4;
  for(const b of [12, 9, 6, 4]){ const px = t.x - t.d[0] * b, pz = t.z - t.d[1] * b; if(Math.abs(heightAt(px, pz) - h0) < 3){ x = px; z = pz; break; } }
  placeAt(x, z, -t.d[0], -t.d[1]); snapCam();
}
function snapCam(){ const F = qrot(sled.q, [0, 0, 1]), flat = norm([F[0], 0, F[2]]); cam.p = add(add(sled.p, mul(flat, -6.2)), [0, 2.5, 0]); cam.look = add(add(sled.p, mul(flat, 2.5)), [0, .9, 0]); }

// ---- The helmet rule: you won't ride into the stunt park without the helmet from the loft. Ride up to it bare-headed and you stop at
// the track club's shack by the entrance (the line runs round the whole park at that distance), turned back the way you came, and say so.
let outside = null, toast = null;
function checkPark(){
  if(!STUNT) return; const x = sled.p[0], y = -sled.p[2], m = STUNT.x0 - SHACK.gate, inside = x > STUNT.x0 - m && x < STUNT.x0 + STUNT.nx - 1 + m && y > STUNT.y0 - m && y < STUNT.y0 + STUNT.ny - 1 + m;
  if(!inside){ outside = [x, sled.p[2]]; return; }
  if(wearingHelmet() || !outside) return;
  const F = qrot(sled.q, [0, 0, 1]), f = norm2([F[0], F[2]]); placeAt(outside[0] - f[0] * 2, outside[1] - f[1] * 2, -f[0], -f[1]);
  toast = {text:"Not without my helmet. It's up in the loft.", until:clock + 3.5}; shackArmed = false; shackSlow = 0;      // turned back by the shack: that's not going into it
}

// ---- The track club's cabin, beside the lane where it enters the stunt park (cabin's map, x east, y north), as the site draws it: a
// small gable-roofed cabin in beige grooved siding, a pale blue six-panel door, a steel chimney, a deck with split firewood. Stop
// beside it and it asks whether to go in, where the site shows the cabin and you can take the stopwatch. Its east side is where you
// go no further without a helmet.
const SHACK = {x0:-6.8, x1:-3.2, y0:-160.8, y1:-157.2, gate:-2.5, park:[-5, -164.3], ask:6, arm:15, clear:7.2};
let SHACKM = null, shackArmed = true, shackSlow = 0;
function shackClear(x, y){      // no trees near the walls, nor in the strip its window looks out over towards the track
  const {x0, x1, y0, y1} = SHACK; if(Math.hypot(x - clamp(x, x0, x1), y - clamp(y, y0, y1)) < SHACK.clear) return true;
  if(x > 3 && x < 12.8 && y > -165.5 && y < -154) return true;
  const b = Math.atan2(x + 3.2, y + 159) * 57.3; return x > -3 && x < 16 && b > 34 && b < 97;
}
function buildShack(){
  const m = new Mesh(), {x0, x1, y0, y1} = SHACK, g = baseHeight((x0 + x1) / 2, -(y0 + y1) / 2), P = (x, h, y) => [x, g + h, -y];
  const SIDING = [.74, .66, .61], GROOVE = [.45, .39, .36], TRIM = [.45, .47, .50], DOOR = [.74, .80, .83], PANEL = [.66, .72, .76], BRASS = [.75, .60, .30], GLASS = [.16, .20, .26];
  const STEEL = [.66, .68, .70], SOOT = [.2, .2, .2], DECK = [.55, .55, .55], ENDS = [.72, .55, .34], BARK = [.30, .22, .16], TYRE = [.07, .07, .08], ORANGE = [.95, .4, .07], BLACK = [.12, .12, .12];
  const eave = 2.3, peak = 3.12, rx = -5;
  // things on the outside of the south (front) wall and the east wall, d out from the face
  const S = (xa, xb, ha, hb, d, col) => m.box(xa, g + ha, -y0 - .005, xb, g + hb, -y0 + d, col);
  const E = (ya, yb, ha, hb, d, col) => m.box(x1 - .005, g + ha, -yb, x1 + d, g + hb, -ya, col);
  const Wst = (ya, yb, ha, hb, d, col) => m.box(x0 - d, g + ha, -yb, x0 + .005, g + hb, -ya, col);
  m.box(x0, g - .3, -y1, x1, g + eave, -y0, SIDING);      // the walls up to the eaves
  const c = [rx, g + 2.6, -(y0 + y1) / 2];      // the gable ends
  m.tri(P(x0, eave, y0), P(x1, eave, y0), P(rx, peak, y0), SIDING, c); m.tri(P(x0, eave, y1), P(x1, eave, y1), P(rx, peak, y1), SIDING, c);
  for(let x = x0 + .2; x < x1 - .1; x += .2){ const top = eave + (peak - eave) * (1 - Math.abs(x - rx) / (rx - x0)) - .05; S(x - .012, x + .012, 0, top, .012, GROOVE); m.box(x - .012, g, -y1 - .012, x + .012, g + top, -y1 + .005, GROOVE); }      // grooves, front and back
  for(let y = y0 + .2; y < y1 - .1; y += .2){ E(y - .012, y + .012, 0, eave - .03, .012, GROOVE); Wst(y - .012, y + .012, 0, eave - .03, .012, GROOVE); }
  for(const [cx, cy] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) m.box(cx - .05, g, -cy - .05, cx + .05, g + eave, -cy + .05, TRIM);      // corner boards
  S(x0 + .1, x1 - .1, 2.33, 2.37, .015, GROOVE);      // the joint across the front
  // the roof: two slabs from the eaves up to the ridge (north-south at x -5), grey metal edges, snow on top, thinner at the ridge
  const ov = .26, oy = .2, ya = y0 - oy, yb = y1 + oy, ue = 2.2, ur = ue + (rx - (x0 - ov)) * .4, th = .13;
  for(const [xe, xr] of [[x0 - ov, rx], [x1 + ov, rx]]){
    const lo = Math.min(xe, xr), hi = Math.max(xe, xr), hL = xe < xr ? ue : ur, hR = xe < xr ? ur : ue, sL = xe < xr ? .2 : .08, sR = xe < xr ? .08 : .2;
    m.hexa([P(lo, hL, yb), P(hi, hR, yb), P(hi, hR, ya), P(lo, hL, ya), P(lo, hL + th, yb), P(hi, hR + th, yb), P(hi, hR + th, ya), P(lo, hL + th, ya)], TRIM);
    m.hexa([P(lo, hL + th, yb - .02), P(hi, hR + th, yb - .02), P(hi, hR + th, ya + .02), P(lo, hL + th, ya + .02), P(lo, hL + th + sL, yb - .02), P(hi, hR + th + sR, yb - .02), P(hi, hR + th + sR, ya + .02), P(lo, hL + th + sL, ya + .02)], SNOWW);
  }
  // the door: six panels, hinged on its east side, a brass knob on the west; a small black solar light above it
  S(-5.30, -4.25, .30, 2.38, .02, TRIM); S(-5.20, -4.35, .30, 2.28, .035, DOOR);
  for(let i = 0; i < 2; i++) for(let j = 0; j < 3; j++){ const xa = -5.13 + i * .4, ha = .42 + j * .62; S(xa, xa + .3, ha, ha + .5, .045, PANEL); }
  S(-5.16, -5.10, 1.23, 1.29, .07, BRASS); S(-4.83, -4.72, 2.52, 2.64, .11, BLACK); S(-4.81, -4.74, 2.5, 2.53, .1, [2.3, 2.28, 2.24]);      // TOD: its lens, lit after dark
  // the notice: a plain metal sheet, a green band along its top and a dark snowmobile shape low in the middle
  S(-6.19, -5.53, 1.55, 2.05, .02, [.78, .77, .70]); S(-6.19, -5.53, 1.95, 2.05, .025, [.20, .33, .27]); S(-5.98, -5.74, 1.62, 1.70, .028, [.18, .18, .19]);
  // the window on the east wall, looking out over the track
  E(-159.15, -158.35, 1.42, 2.02, .02, TRIM); E(-159.07, -158.43, 1.50, 1.94, .03, GLASS);
  // the chimney, shiny steel through the west slope, a flared base, a sooty top and a cap
  const chx = -5.62, chy = -157.7, chb = ue + (chx - (x0 - ov)) * .4 + th;
  m.box(chx - .3, g + chb - .05, -chy - .3, chx + .3, g + chb + .1, -chy + .3, STEEL); m.beam(P(chx, chb, chy), P(chx, 4.0, chy), .3, .3, STEEL); m.beam(P(chx, 4.0, chy), P(chx, 4.30, chy), .3, .3, SOOT);
  m.box(chx - .2, g + 4.30, -chy - .2, chx + .2, g + 4.45, -chy + .2, STEEL);
  // the deck in front, boards running east-west, snow left on it to the west and along the east side; firewood and a chopping block on it
  const dx0 = -6.12, dx1 = -2.70, dy0 = -162.45, dy1 = -160.82, dt = .24;
  m.box(dx0, g - .2, -dy1, dx1, g + dt, -dy0, DECK); for(let y = dy0 + .14; y < dy1; y += .14) m.box(dx0, g + dt, -y - .01, dx1, g + dt + .004, -y + .01, [.42, .42, .42]);
  m.box(dx0, g + dt, -dy1, -5.4, g + dt + .1, -dy0, SNOWW); m.box(-2.95, g + dt, -dy1, dx1, g + dt + .08, -dy0, SNOWW);
  m.box(-3.98, g + dt, -160.85, -3.24, g + .75, -161.2, BARK); for(let i = 0; i < 4; i++) for(let j = 0; j < 3; j++){ const cx = -3.89 + i * .185, h = dt + .09 + j * .165; m.box(cx - .07, g + h - .07, 161.2, cx + .07, g + h + .07, 161.22, ENDS); }
  m.beam(P(-2.98, dt, -161.33), P(-2.98, .64, -161.33), .3, .3, BARK); m.box(-3.13, g + .64, 161.18, -2.83, g + .66, 161.48, ENDS);
  // snow drifted up the west, north and east walls
  m.box(x0 - .4, g - .1, -y1 - .2, x0, g + .25, -y0, SNOWW); m.box(x0 - .2, g - .1, -y1 - .4, x1 + .2, g + .3, -y1, SNOWW); m.box(x1, g - .1, -y1 - .2, x1 + .4, g + .22, -y0, SNOWW);
  for(let k = 0; k < 3; k++){ const cx = -2.38, cy = -159.35, h = k * .235; m.box(cx - .32, g + h, -cy - .32, cx + .32, g + h + .22, -cy + .32, TYRE); }      // the old tyres
  for(const [cx, cy] of [[-7.35, -161.25], [-7.75, -160.9]]) cone(m, cx, baseHeight(cx, -cy), cy, ORANGE);
  SHACKM = m.upload(); BOXES.push([x0, -y1, x1, -y0]); BOXES.push([dx0, -dy1, dx1, -dy0]); BOXES.push([-2.7, 159.03, -2.06, 159.67]);
}
function cone(m, x, g, y, col){      // a traffic cone: a black square base and an orange six-sided cone
  m.box(x - .19, g, -y - .19, x + .19, g + .04, -y + .19, [.08, .08, .08]); const top = [x, g + .5, -y];
  for(let k = 0; k < 6; k++){ const a = k / 6 * Math.PI * 2, b = (k + 1) / 6 * Math.PI * 2; m.tri([x + Math.cos(a) * .15, g + .04, -y + Math.sin(a) * .15], [x + Math.cos(b) * .15, g + .04, -y + Math.sin(b) * .15], top, col, [x, g + .2, -y]); }
}
function shackNear(){ return placeNear(SHACK, skier.on ? skier.p : sled.p).d; }
function checkShack(dt){
  sceneTick(dt);      // the way into the hybrid old trail (OLDTRAIL), checked here so it runs on the sled and on foot
  const d = shackNear(); if(!shackArmed){ if(d > SHACK.arm) shackArmed = true; return; }
  const {ax, ay} = placeNear(SHACK, skier.on ? skier.p : sled.p); shackSlow = skier.on || sled.ground >= 3 ? zoneT(shackSlow, d, ax, ay, zoneR('shack'), dt) : 0;      // in with no question (ZONE)
  if(shackSlow >= ZONE.hold){ shackSlow = 0; shackArmed = false; zoneGo(enterShack); }
}
// Yes: the site shows the shack; opened on its own, the game goes to the site's shack page instead
function enterShack(){ if(window.parent === window){ const i = location.pathname.indexOf('/games/'); location.href = i >= 0 ? location.origin + location.pathname.slice(0, i + 1) + '#shack' : new URL('../#shack', location.href).href; return; } leave('shack'); }
function placeAtShack(){ placeAt(SHACK.park[0], -SHACK.park[1], 1, 0); introOn = false; shackArmed = false; shackSlow = 0; armed = true; }

// ---- The stopwatch (from the shack: 'stopwatch' in the bag, or ?stopwatch=1): time yourself round the track. The clock starts and
// stops at the plank sign; you have to pass three checkpoints on the way round, and leaving the track past the orange cones for
// more than a moment means that lap doesn't count.
const LAP = {start:20, checks:[150, 290, 430], out:1.6};
let lap = {on:false, t0:0, cp:0, ok:true, off:0, i:0, s:0, shown:null};
function hasStopwatch(){ try { if(new URLSearchParams(location.search).get('stopwatch') === '1' || DEBUG_ALLOWED && DEBUG) return true; return JSON.parse(localStorage.getItem('bag') || '[]').includes('stopwatch'); } catch(e){ return false; } }
function lapBest(){ return +localStorage.getItem('mxBest') || 0; }
const fmtLap = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
function checkLap(dt){
  if(!STUNT || !hasStopwatch()){ lap.on = false; return; } const P = STUNT.pts, M = P.length, x = sled.p[0], y = -sled.p[2], e = i => (P[i][1] - x) ** 2 + (P[i][2] - y) ** 2;
  let bi = lap.i; for(let k = -15; k <= 15; k++){ const i = (lap.i + k + M) % M; if(e(i) < e(bi)) bi = i; }
  if(e(bi) > 400){ for(let i = 0; i < M; i += 3) if(e(i) < e(bi)) bi = i; }
  const b = P[bi], ox = x - b[1], oy = y - b[2], d = ox * b[4] - oy * b[3], far = e(bi) > 30 * 30, s0 = lap.s, s1 = b[0]; lap.i = bi; lap.s = s1;
  if(far){ lap.on = false; return; }
  const crossed = c => s0 < c && s1 >= c && s1 - s0 < 20;
  if(lap.on){ if(lap.cp < LAP.checks.length && crossed(LAP.checks[lap.cp])) lap.cp++;
    if(Math.abs(d) > STUNT.S.width / 2 + LAP.out){ lap.off += dt; if(lap.off > .4 && lap.ok){ lap.ok = false; toast = {text:"Off the track: this lap won't count", until:clock + 3}; } } else lap.off = 0; }
  if(crossed(LAP.start)){
    if(lap.on && lap.ok && lap.cp === LAP.checks.length){ const t = clock - lap.t0, best = lapBest(), nb = !best || t < best; if(nb) localStorage.setItem('mxBest', t.toFixed(2)); lap.shown = {t, best:nb ? t : best, nb, until:clock + 6}; }
    lap = {...lap, on:true, t0:clock, cp:0, ok:true, off:0};
  }
}

// ---- Skis (a debug-menu prototype for now): get off the sled and ski. A skier is a point on the snow with a heading. Steering tips
// you onto your edges, and a carving ski turns on its own shape, so the faster you go the faster it turns for the same lean; it holds
// the line unless you brake (a skid). W tucks (less drag) or skates on the flat, S snowploughs. Hit a tree hard and you go down for a moment.
const SKI = {sidecut:12, maxEdge:.95, grip:9, mu:{[POWDER]:.11, [TRAIL]:.05, [ICE]:.025}, drag:.0038, tuckDrag:.0017, r:.45};
const skier = {on:false, mode:'ski', p:[0, 0, 0], v:[0, 0, 0], yaw:0, edge:0, lean:0, tuck:0, brake:0, air:0, down:0, last:null, phase:0, sink:0, flounder:0, stroke:0, stop:0, moving:0};
let SKIM = null, SKIER = null, SKIHELM = null, SKIPOLES = null;
function skiPlace(x, z, yaw){ SKA.reset(); skier.un = null; if(SKIMOVES_ON) mvClear(skier); skier.spin = 0; skier.squash = 0; skier.skid = 0; skier.tow = null; skier.downT = 0; skier.slip = false; skier.climb = null; skier.p = [x, heightAt(x, z), z]; skier.v = [0, 0, 0]; skier.yaw = yaw; skier.edge = 0; skier.lean = 0; skier.flounder = 0; skier.stop = 0; skier.air = 0; skier.down = 0; skier.last = null; }
function skisOn(){      // step off to the left of the sled, facing the way it faces (the skier's models load the first time, not before)
  if(!SKILOAD){ SKILOAD = true; loadFoot().catch(skiFallback); loadRig('models/skis_rig.glb?v=04933ec3').then(m => { SKIRIG = m; }, skiFallback); }
  const F = qrot(sled.q, [0, 0, 1]), R = qrot(sled.q, [1, 0, 0]), yaw = Math.atan2(F[0], F[2]); skiPlace(sled.p[0] + R[0] * 1.6, sled.p[2] + R[2] * 1.6, yaw); skier.on = true; introOn = false; sled.v = [0, 0, 0]; sled.w = [0, 0, 0]; cam.p = add(skier.p, [-Math.sin(yaw) * 5.6, 2.6, -Math.cos(yaw) * 5.6]); cam.look = add(skier.p, [0, .7, 0]);
}
function skiFallback(e){      // the bone version didn't load: the old morph-target skier instead
  console.warn('skier rig', e); if(SKIFAIL) return; SKIFAIL = true;
  loadPart('models/rider_ski.glb?v=04933ec3').then(m => { SKIER = m; }, e => console.warn('skier model', e)); loadPart(SKIGEAR_ON ? 'models/ski_helmet_morph.glb?v=04933ec3' : 'models/helmet_ski.glb?v=04933ec3').then(m => { SKIHELM = m; }, e => console.warn('ski helmet', e)); loadPart('models/skis_poles.glb?v=04933ec3').then(m => { SKIPOLES = m; }, e => console.warn('skis model', e));
}
function skisOff(){ skier.on = false; }
// the debug menu's gear: skis, snowshoes, plain boots or skates. Already off the sled, you change gear where you stand
function gearOn(mode){
  if(mode !== 'ski' && !FOOT) loadFoot().catch(e => console.warn('walker model', e));
  if(mode === 'shoe' && !SHOES) loadRig('models/snowshoes.glb?v=04933ec3').then(m => { SHOES = m; }, e => console.warn('snowshoes model', e));
  if(mode === 'skate' && !SKATES) loadRig('models/skates.glb?v=04933ec3').then(m => { SKATES = m; }, e => console.warn('skates model', e));
  if(!skier.on){ skisOn(); } skier.mode = mode; skier.v = [0, 0, 0]; skier.down = 0; skier.flounder = 0;
}

// ---- On foot (debug menu for now): plain boots, snowshoes and skates. W walks (or pushes off on skates), S backs up (or stops), A/D
// turns. Boots are hopeless off the packed trail: knee-deep, slow, and you keep floundering and sometimes go face first. Snowshoes
// float on the powder and climb slopes nothing else can. Skates fly on the lake and are useless anywhere else.
const FOOT_GEAR = {
  walk: {speed:{[TRAIL]:1.93, [POWDER]:.6, [ICE]:1.46, [WATER]:.53}, sink:{[TRAIL]:.04, [POWDER]:.42, [ICE]:0, [WATER]:.5}, climb:{[TRAIL]:.55, [POWDER]:.3, [ICE]:.12, [WATER]:.1}, stride:.55, r:.3},
  shoe: {speed:{[TRAIL]:1.45, [POWDER]:1.45, [ICE]:.89, [WATER]:.45}, sink:{[TRAIL]:0, [POWDER]:.015, [ICE]:0, [WATER]:.5},      // the frame and lacing stay on top of the snow
        climb:{[TRAIL]:.95, [POWDER]:.9, [ICE]:.6, [WATER]:.1}, stride:.62, r:.4},
  skate: {speed:{[TRAIL]:.55, [POWDER]:.22, [ICE]:0, [WATER]:.3}, sink:{[TRAIL]:.04, [POWDER]:.42, [ICE]:0, [WATER]:.5}, climb:{[TRAIL]:.3, [POWDER]:.2, [ICE]:.12, [WATER]:.1}, stride:.4, r:.3},
};
const SKATE = {push:4.52, top:11.3, turnV:8, mu:.007, drag:.0025, grip:12, stopDecel:9.3, period:.8, pushGrade:.2, slipGrade:.15, slipSpeed:1, holdGrade:.07};      // pushGrade: no push left going up this steep; slower than slipSpeed on slipGrade and the blades lose their bite; turnV: below it the turns tighten
let FOOT = null, FOOTHELM = null, SHOES = null, SKATES = null, footSaid = {};
function shoeClear(k, R, U, F, o){      // how far the snowshoe frames' toes and heels would be in the ground with the foot drawn at o (a lip, a step up): that much higher, at most .15 (a little sink in powder left be)
  let up = 0; brLow = k.p[1] + .3; brFoot = true; for(const x of [.167, -.16]) for(const z of [.4, -.28]){ const w = add(o, add(mul(R, x), add(mul(U, -.03), mul(F, z)))); up = Math.max(up, heightAt(w[0], w[2]) - w[1]); } brLow = null; brFoot = false; return clamp(up - .025, 0, .15); }
const FOOT_LIFT = {shoe:.03, skate:.08, teeth:.026};      // how far below the boot soles the snowshoe frames and the skate blades reach (from the models), and the bearpaws' iron teeth below the frames: in snow they sink in, on ice he stands on them
function footSay(key, text){ if(footSaid[key]) return; footSaid[key] = true; toast = {text, until:clock + 3}; }
function skateSlipAt(k){ if(!CREEK || !inCreek(k.p[0], k.p[2])) return SKATE.slipSpeed; const cs = creekSD(CREEK.C, k.p[0], -k.p[2])[0]; return cs > FALLS.sTop - 1 && cs < FALLS.sRun + 12 ? (FALLS_OPEN ? FALLS.skateSlip : Infinity) : SKATE.slipSpeed; }      // the falls' icy slope wants a run at it
function footStep(dt){
  const k = skier, G0 = FOOT_GEAR[k.mode], sf = surfaceAt(k.p[0], k.p[2]);
  if(k.climb){ const c = k.climb; c.t += dt; k.v = [0, 0, 0]; k.moving = 0; k.flounder = 0; k.slip = false; k.down = 0; k.yaw = c.yaw;      // over the fallen tree: no steering, no going, nothing else
    if(c.t >= c.dur){ k.p = c.b.slice(); k.climb = null; } else k.p = c.a.slice(); return; }
  k.sink += ((G0.sink[sf] ?? 0) - k.sink) * Math.min(1, dt * 4); k.stop = Math.max(0, k.stop - dt * 3);
  if(k.down > 0){ k.down -= dt; k.v = mul(k.v, Math.exp(-dt * 5)); k.p = madd(k.p, k.v, dt); k.p[1] = heightAt(k.p[0], k.p[2]); footCollide(k, G0.r); return; }      // down in the snow for a moment
  if(SKATESPOT.hook || SKATESPOT.wait || SKATESPOT.play){ k.v = [0, 0, 0]; k.moving = 0; k.slip = false; return; }      // getting the skates down with the stick
  if(k.laced){ if(k.mode !== 'skate' || input.throttle > .05 || input.brake > .05 || Math.abs(input.steer) > .05) k.laced = false; else { k.v = [0, 0, 0]; k.moving = 0; k.slip = false; return; } }      // just laced up: standing still till the first push or steer
  const want = input.throttle - .5 * input.brake, hv = Math.hypot(k.v[0], k.v[2]);
  if(sf !== ICE) k.slip = false;
  if(k.mode === 'skate' && sf === ICE){
    // on the ice: the blades hold their line (velocity swings round with them, like a carve), W pushes off one leg then the other,
    // S is a hockey stop. Almost nothing slows you down
    const rate = input.steer * -(1.1 + 1.4 * clamp(1 - hv / SKATE.turnV, 0, 1)); k.yaw += rate * dt; const F = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], S = [F[2], 0, -F[0]];
    // on a slope gravity pulls you down it; pushing gets you less and less going up, and slow on steep ice the blades lose their bite
    // and you slide back down, unhurt, until it levels off enough for them to hold again
    const n = normalAt(k.p[0], k.p[2]), grav = [G * n[1] * n[0], 0, G * n[1] * n[2]], steep = Math.hypot(n[0], n[2]) / n[1], up = -(n[0] * F[0] + n[2] * F[2]) / n[1];
    if(!k.slip && steep > SKATE.slipGrade && hv < skateSlipAt(k)){ k.slip = true; if(skateSlipAt(k) > SKATE.slipSpeed) k.v = mul(k.v, .25); if(CREEK && inCreek(k.p[0], k.p[2])){ const cs = creekSD(CREEK.C, k.p[0], -k.p[2])[0];      // above the chute it's the frozen fall itself you're sliding off
      if(cs < FALLS.sTop - 1) footSay('fallice', "That's a frozen waterfall. Not climbing that on skates."); else if(!FALLS_OPEN){ if(clock >= chuteT){ chuteT = clock + 6; toast = {text:'Too steep to skate up here.', until:clock + 3}; } } else footSay('skateslow', 'Not enough speed. Back down for a longer run at it.'); } }
    if(k.slip){ if(steep < SKATE.holdGrade) k.slip = false; else { k.v = madd(k.v, grav, dt); k.v = mul(k.v, 1 - SKATE.mu * 2 * dt); k.v[1] = 0; k.stroke = 0; k.moving = Math.min(1, hv / 2); k.lean *= Math.exp(-dt * 6); } }
  }
  if(k.mode === 'skate' && sf === ICE && !k.slip){
    const hv2 = hv, rate = input.steer * -(1.1 + 1.4 * clamp(1 - hv2 / SKATE.turnV, 0, 1)), F = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], S = [F[2], 0, -F[0]], n = normalAt(k.p[0], k.p[2]), grav = [G * n[1] * n[0], 0, G * n[1] * n[2]], up = -(n[0] * F[0] + n[2] * F[2]) / n[1];
    let vf = dot(k.v, F) + dot(grav, F) * dt, vs = dot(k.v, S) + dot(grav, S) * dt; const kept = vs * Math.exp(-SKATE.grip * (input.brake > .3 ? .25 : 1) * dt); vf = (vf < 0 ? -1 : 1) * Math.sqrt(vf * vf + (vs * vs - kept * kept) * .96); vs = kept;
    k.stroke = input.throttle > .1 ? (k.stroke + dt / SKATE.period) % 2 : k.stroke; const pushing = input.throttle > .1 && (k.stroke % 1) < .6;
    if(pushing && vf < SKATE.top) vf += SKATE.push * input.throttle * (1 - vf / SKATE.top * .7) * clamp(1 - Math.max(0, up) / SKATE.pushGrade, 0, 1) * dt;
    if(input.brake > .3){ vf -= Math.sign(vf) * Math.min(Math.abs(vf), SKATE.stopDecel * input.brake * dt); vs *= Math.exp(-6 * dt); k.stop = Math.min(1, k.stop + dt * 9); }
    vf -= Math.sign(vf) * Math.min(Math.abs(vf), (SKATE.mu * G + SKATE.drag * vf * vf) * dt);
    k.v = add(mul(F, vf), mul(S, vs)); k.lean += (Math.atan2(rate * vf, G) * .8 - k.lean) * Math.min(1, dt * 6);      // into the turn: the heading turns by rate, so its centre is on that side
    k.moving = Math.min(1, Math.abs(vf) / 2); k.phase = 0; k.flounder = Math.max(0, k.flounder - dt);
  } else if(!(k.mode === 'skate' && sf === ICE)){
    // walking: you turn on the spot; how fast you go is the gear on this surface, cut by the climb ahead
    k.yaw -= input.steer * 2.3 * dt; const F = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], dir = Math.sign(want || 1);
    const grade = (heightAt(k.p[0] + F[0] * .6 * dir, k.p[2] + F[2] * .6 * dir) - heightAt(k.p[0], k.p[2])) / .6, sa = sf === ICE ? surfaceAt(k.p[0] + F[0] * .6 * dir, k.p[2] + F[2] * .6 * dir) : sf, climb = (G0.climb[sa === ICE ? sf : sa] ?? .3) + busStep(k);      // stepping off the ice, it's the snow ahead you climb
    let sp = want * (G0.speed[sf] ?? .5) * clamp(1 - Math.max(0, grade) / (climb * 1.5), 0, 1) * (1 + .3 * clamp(-grade, 0, .5));
    if(grade > climb){ sp *= .1; if(Math.abs(want) > .1){ if(!(sf === ICE && CREEK && inCreek(k.p[0], k.p[2]))) footSay('steep' + k.mode, k.mode === 'shoe' ? 'Too steep, even on snowshoes.' : k.mode === 'skate' ? 'Too steep to skate up here.' : 'Too steep to get up here on foot.'); else if(k.mode === 'walk' && onChute(k)) chuteSay(); } }
    // plain boots (or skates) in powder: you keep getting stuck, and now and then you go face first
    if(k.mode !== 'shoe' && sf === POWDER && Math.abs(want) > .1){
      if(k.flounder <= 0 && Math.random() < dt * (k.mode === 'skate' ? .9 : .45)){ k.flounder = 1.1 + Math.random() * .6; footSay('deep' + k.mode, k.mode === 'skate' ? 'Skates in deep snow. Hopeless.' : 'Up to my knees. This is hard going.'); if(Math.random() < .14){ k.down = 1.7; k.flounder = 0; landed = 3; footSay('faceplant', 'Face first into the powder.'); } }
    }
    if(k.flounder > 0){ k.flounder -= dt; sp *= .12; }
    sp *= pondSlow(k);      // the thick spruce round the pond, and the deadfall
    if(CREEK?.ss && inCreek(k.p[0], k.p[2])){ const q = creekCell(k.p[0], k.p[2]), cs = CREEK.S[q];      // summer, the gully: wading's slow, and the chute's a scramble up wet rock through fast water
      if(CREEK.wd[q] > .05){ sp *= .72; if(Math.abs(want) > .1) footSay('wade', 'Ice cold. Only ankle deep, though.'); }
      if(cs > FALLS.sTop - 1 && cs < FALLS.sRun + 1 && CREEK.E[q] < 1.5){ sp *= .6; if(Math.abs(want) > .1) footSay('scramble', 'Wet rock and fast water. One step at a time.'); } }
    const target = mul(F, sp), slide = grade > climb + .15 ? mul(F, -.6 * dir) : [0, 0, 0];      // too steep: you slide back a little
    const r = sf === ICE && k.mode !== 'shoe' ? 1.2 : 7; k.v = add(k.v, mul(sub(add(target, slide), [k.v[0], 0, k.v[2]]), Math.min(1, dt * r))); k.v[1] = 0;      // on the ice your feet take a while to get going, and to stop
    if(sf !== ICE && CREEK && inCreek(k.p[0], k.p[2])){ const n = normalAt(k.p[0], k.p[2]), steep = Math.hypot(n[0], n[2]) / n[1];      // the creek's valley: its sides are too steep to stand on, whichever way you face, and you slide down them
      if(steep > (k.mode === 'shoe' ? 1 : .8)){ k.v = madd(k.v, [G * n[1] * n[0], 0, G * n[1] * n[2]], dt * 2.5); if(Math.abs(want) > .1) footSay('steepside' + k.mode, 'Too steep to stand on here.'); } }
    if(sf === ICE){ const n = normalAt(k.p[0], k.p[2]), steep = Math.hypot(n[0], n[2]) / n[1];      // boots can't stand on sloping ice: you slide down it. Dale's bearpaws have iron teeth: they bite, and up you go
      if(steep > .14 && k.mode === 'shoe'){ if(want > .1) footSay('cleats', 'The teeth bite. Up I go.'); }
      else if(steep > .14){ k.v = madd(k.v, [G * n[1] * n[0], 0, G * n[1] * n[2]], dt * .9); if(Math.abs(want) > .1){ if(onChute(k)) chuteSay(); else footSay('iceslope' + k.mode, "Bare ice. I'd need skates for this."); } } }
    if(sf === ICE && k.mode === 'walk' && hv > 1 && Math.abs(input.steer) > .5 && Math.random() < dt * .8){ k.down = 1.5; landed = 3; footSay('slip', 'Whoa. Ice.'); }
    k.moving = clamp(Math.abs(sp) / .5, 0, 1); k.phase += Math.abs(sp) * dt / G0.stride * Math.PI; k.lean *= Math.exp(-dt * 6);
  }
  if(CREEK?.ss){ const np = madd(k.p, k.v, dt); if(inCreek(np[0], np[2]) && CREEK.ss[creekCell(np[0], np[2])] === WATER && surfaceAt(k.p[0], k.p[2]) !== WATER){ k.v = [0, 0, 0]; footSay('pool', "Too deep to wade, that pool. It's over my waist."); } }
  if(k.mode === 'skate' && sf === ICE && FZ) iceGuard(k, dt);
  if(k.mode === 'walk' && !SUMMER) bootLeash(k, dt); rideBlock(k, G0.r, dt);      // boots in winter: LEASH; and the parked sled is solid
  k.p = madd(k.p, k.v, dt); k.p[1] = heightAt(k.p[0], k.p[2]); k.air = 0; footCollide(k, G0.r);
  k.p[0] = clamp(k.p[0], X0 + 20, X0 + (NC - 1) * CELL - 20); k.p[2] = clamp(k.p[2], Z0 + 20, Z0 + (NR - 1) * CELL - 20);
}
function footCollide(k, rad){      // trees and the solid things in the yard push you out (on foot nothing is hard enough to knock you down)
  if(CREEK){ const hv0 = Math.hypot(k.v[0], k.v[2]), h = creekKeepOut(k.p, k.v, rad, 1, true); if(h){ k.p[1] = heightAt(k.p[0], k.p[2]); if(h.what === 'tree') climbStart(k, hv0); } }
  if(POND && pondKeepOut(k.p, k.v, rad, 1, true)) k.p[1] = heightAt(k.p[0], k.p[2]);
  if(brFootWall(k, rad)) k.p[1] = heightAt(k.p[0], k.p[2]);      // the spur deck's side, from below
  if(POPLAR.A && poplarKeepOut(k.p, k.v, rad, 1, true)) k.p[1] = heightAt(k.p[0], k.p[2]);
  for(const o of hitList(k.p[0], k.p[2])){ const dx = k.p[0] - o.x, dz = k.p[2] - o.z, d = Math.hypot(dx, dz), m = o.r + rad; if(d < m && d > 1e-3){ const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = o.x + nx * m; k.p[2] = o.z + nz * m; if(vn < 0){ k.v[0] -= nx * vn; k.v[2] -= nz * vn; } } }
  for(const b of BOXES){ const qx = clamp(k.p[0], b[0], b[2]), qz = clamp(k.p[2], b[1], b[3]), dx = k.p[0] - qx, dz = k.p[2] - qz, d = Math.hypot(dx, dz); if(d >= rad || d < 1e-3) continue; const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = qx + nx * rad; k.p[2] = qz + nz * rad; if(vn < 0){ k.v[0] -= nx * vn; k.v[2] -= nz * vn; } }
}
// ---- Over the fallen tree on foot: walk into it square (within 50 degrees) and slowly, and you climb over. skier.climb = {t, dur, a, b,
// yaw}: a and b are where your feet are .45 m either side of the trunk's middle, square across it; you stay at a while t runs up to dur
// (the climb clip's own root motion carries the body over), then you're put at b. Until the clip's in, the body is lifted over here
let CLIMB_CLIP = false;      // set once drawFootRig plays the climb clip from skier.climb
function climbStart(k, hv0){
  const T = CREEK.tree; if(!T || k.climb || hv0 > 2.6 || input.throttle < .1) return;
  const rx = k.p[0] - T.c[0], rz = k.p[2] - T.c[2], side = Math.sign(rx * T.n[0] + rz * T.n[1]) || 1, to = [-side * T.n[0], -side * T.n[1]], F = [Math.sin(k.yaw), Math.cos(k.yaw)];
  if(F[0] * to[0] + F[1] * to[1] < Math.cos(50 * Math.PI / 180)) return;
  const al = rx * T.ax[0] + rz * T.ax[1]; if(Math.abs(al) > T.w - .45) return;      // only where it lies level over the floor
  const cx = T.c[0] + T.ax[0] * al, cz = T.c[2] + T.ax[1] * al, a = [cx - to[0] * .45, 0, cz - to[1] * .45], b = [cx + to[0] * .45, 0, cz + to[1] * .45];
  a[1] = heightAt(a[0], a[2]); b[1] = heightAt(b[0], b[2]);
  k.climb = {t:0, dur:2.0, a, b, yaw:Math.atan2(to[0], to[1])}; k.yaw = k.climb.yaw; k.v = [0, 0, 0]; k.p = a.slice();
}
function climbAt(c){ return mix3(c.a, c.b, smooth(0, 1, c.t / c.dur)); }      // the camera follows this, not the feet, so it doesn't jump
function climbLift(){      // the stand-in for the clip: the body lifted smoothly up over the trunk and down the far side. Returns where to put it back
  const c = skier.climb; if(!c || CLIMB_CLIP) return null; const keep = skier.p, u = smooth(0, 1, c.t / c.dur), p = climbAt(c);
  p[1] += (CREEK.tree.top + .1 - Math.max(c.a[1], c.b[1])) * Math.sin(Math.PI * u) ** .5; skier.p = p; return keep;
}
function creekTreeSki(){      // on skis the trunk just stops you
  const T = CREEK?.tree, k = skier; if(!T || !k.on || k.mode !== 'ski') return;
  const rx = k.p[0] - T.c[0], rz = k.p[2] - T.c[2], al = rx * T.ax[0] + rz * T.ax[1], ac = rx * T.n[0] + rz * T.n[1];
  if(Math.abs(al) < T.w + 1 && Math.abs(ac) < T.r + SKI.r + .15) footSay('treeski', 'Not climbing over that with skis on.');
}
let chuteT = 0;
const onChute = k => CREEK && inCreek(k.p[0], k.p[2]) && (s => s > FALLS.sTop - 2 && s < FALLS.sRun + 6)(creekSD(CREEK.C, k.p[0], -k.p[2])[0]);      // the frozen chute up to the falls
function chuteSay(ski){ if(clock < chuteT) return; chuteT = clock + 6; const w = ski ? 'skis' : 'boots'; toast = {text:hasItem('snowshoes') ? (ski ? 'Not on skis. Snowshoes would do it.' : 'Not in these boots. Snowshoes would do it.') : 'Too steep and slick for ' + w + '.' + (!SHOES_OPEN ? '' : daleShoes() === 'home' ? ' My snowshoes would do it.' : ' A trapper would have snowshoes.'), until:clock + 3.5}; }      // boots or skis, at its foot
function footTracks(){      // boot prints (deep holes in powder), wide snowshoe prints, or a thin line scratched by a blade on the ice
  const k = skier; followMarks(k.p[0], k.p[2]); if(k.down > 0) return; const rx = Math.cos(k.yaw), rz = -Math.sin(k.yaw), sf = surfaceAt(k.p[0], k.p[2]);
  if(k.mode === 'skate' && sf === ICE){ if(k.last && Math.hypot(k.p[0] - k.last[0], k.p[2] - k.last[2]) < .15) return; k.last = k.p.slice(); const sd = (k.stroke % 2) < 1 ? -.1 : .1; press(k.p[0] + rx * sd, k.p[2] + rz * sd, .025, 50); return; }
  const step = Math.floor(k.phase / Math.PI); if(step === k.lastStep) return; k.lastStep = step; const sd = step % 2 ? .13 : -.13, fx = Math.sin(k.yaw) * .1, fz = Math.cos(k.yaw) * .1;
  if(k.mode === 'shoe' && sf === ICE){ const x = k.p[0] + rx * sd * 1.3 + fx, z = k.p[2] + rz * sd * 1.3 + fz, y = heightAt(x, z); press(x, z, .03, 60);      // the iron teeth: a scratch, and a little spray of ice chips at each step
    for(let i = 0; i < 6 && spray.length < SPRAY; i++) spray.push({p:[x + (Math.random() - .5) * .3, y + .04, z + (Math.random() - .5) * .3], v:[(Math.random() - .5) * 1.4, .9 + Math.random() * .9, (Math.random() - .5) * 1.4], life:.22 + Math.random() * .2, size:.45 + Math.random() * .35}); }
  else if(k.mode === 'shoe') press(k.p[0] + rx * sd * 1.3 + fx, k.p[2] + rz * sd * 1.3 + fz, .2, 120); else press(k.p[0] + rx * sd + fx, k.p[2] + rz * sd + fz, sf === POWDER ? .16 : .09, sf === POWDER ? 230 : 90);
}
function skiStep(dt){ if(SKIMOVES_ON && skier.tow) mvTow();
 
  if(SKIHILL_ON){ if(skier.tow) return; if(!skiOld(skier) || SKIMOVES_ON && mvIce(skier)) return hillSki(dt); }
  const k = skier, g = heightAt(k.p[0], k.p[2]), n = normalAt(k.p[0], k.p[2]), sf = surfaceAt(k.p[0], k.p[2]);
  k.tuck += (input.throttle - k.tuck) * Math.min(1, dt * 5); k.brake += (input.brake - k.brake) * Math.min(1, dt * 6);
  k.edge += (-input.steer - k.edge) * Math.min(1, dt * 5);      // + is a turn to your left, like the sled's lean
  if(k.down > 0){ k.down -= dt; k.v = mul(k.v, Math.exp(-dt * 4)); k.p = madd(k.p, k.v, dt); k.p[1] = heightAt(k.p[0], k.p[2]); return; }      // on your backside for a moment
  if(SKATESPOT.hook || SKATESPOT.wait || SKATESPOT.play){ k.v = [0, 0, 0]; k.sideOn = false; return; }      // getting the skates down with the stick
  const onSnow = k.p[1] <= g + .05;
  if(onSnow){
    if(k.air > .3){ const vn = dot(k.v, n); if(vn < -9){ k.down = 1.4; landed = 9; } else landed = Math.max(landed, -vn * .6); } k.air = 0;
    k.p[1] = g; const vn = dot(k.v, n); if(vn < 0) k.v = madd(k.v, n, -vn);
    const axes = () => { const f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], fs = norm(sub(f, mul(n, dot(f, n)))); return [fs, cross(n, fs)]; };
    let [fs, side] = axes(); const sp = len(k.v), back = dot(k.v, fs) < 0 ? -1 : 1, th = k.edge * SKI.maxEdge;
    // the turn: carving at speed (radius = sidecut / sin of the edge angle); slow, you just swivel the skis
    const carve = sp > 2 ? sp * Math.sin(th) / SKI.sidecut * (1 - .5 * k.brake) : 0, swivel = -input.steer * 1.6 * clamp(1 - sp / 4, 0, 1);
    k.yaw += (carve + swivel) * dt * back; [fs, side] = axes();
    k.lean += (Math.atan2(carve * sp, G) - k.lean) * Math.min(1, dt * 6);      // how far you'd lean to balance the turn
    // the edges take away whatever's going sideways to the skis; on a clean carve that goes round with the skis (a rotation, so no
    // speed is lost or made), and the more you skid or brake the more of it is just scrubbed off
    let vf = dot(k.v, fs), vs = dot(k.v, side);
    const grip = SKI.grip * (sf === ICE ? .35 : 1) * (1 - .75 * k.brake) + 14 * k.brake * clamp(sp / 3, 0, 1);
    const kept = vs * Math.exp(-grip * dt), keepE = clamp(.97 - .7 * k.brake - .02 * Math.abs(vs), 0, 1);
    vf = (vf < 0 ? -1 : 1) * Math.sqrt(vf * vf + (vs * vs - kept * kept) * keepE); vs = kept;
    const mu = SKI.mu[sf] + k.brake * .45, cd = mix(SKI.drag, SKI.tuckDrag, k.tuck);
    vf -= Math.sign(vf) * Math.min(Math.abs(vf), (mu * G * n[1] + cd * vf * vf) * dt);
    if(k.tuck > .5 && Math.abs(vf) < 4 && n[1] > .97) vf += 2.2 * dt;      // skating along on the flat
    if(k.tuck > .5 && n[1] <= .97 && fs[1] > .05 && vf < .8 && sf !== ICE){ if(fs[1] < .45) vf = Math.min(.8, vf + (G * fs[1] + 2) * dt); else footSay('skisteep', 'Too steep to climb on skis.'); }      // pointed up a rise: herringbone up it, slowly
    k.v = add(mul(fs, vf), mul(side, vs)); k.v = madd(k.v, add([0, -G, 0], mul(n, G * n[1])), dt);      // gravity down the slope
    const fw = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], wrap = a => Math.atan2(Math.sin(a), Math.cos(a));      // a short bare-ice lip in the creek (not the chute), going up it: once he's stalled at it, he sidesteps up it
    if(k.sideOn === 'back' && sf !== ICE) k.sideOn = false;      // (moved elsewhere meanwhile)
    if(k.sideOn === 'back'){ const dy = wrap(Math.atan2(k.sideDir[0], k.sideDir[2]) - k.yaw); k.yaw += clamp(dy, -4 * dt, 4 * dt); k.v = [0, 0, 0]; if(Math.abs(dy) < .05) k.sideOn = false; }      // over the top: skis round to face on up the creek
    else if(k.sideOn){ const d = k.sideDir, dy = wrap(Math.atan2(d[2], -d[0]) - k.yaw), gone = (k.p[0] - k.sideAt[0]) * d[0] + (k.p[2] - k.sideAt[2]) * d[2]; k.lean = 0; k.yaw += clamp(dy, -4 * dt, 4 * dt);      // skis turned across the slope
      if(input.throttle > .5 && Math.abs(dy) < .3){ k.side += dt * 2.6; const ut = norm(sub(d, mul(n, dot(d, n)))); k.v = mul(ut, .5 * Math.abs(Math.sin(k.side * Math.PI))); }      // step, step: on up
      else { k.v = [0, 0, 0]; k.side = Math.round(k.side); }      // edged across it: they hold
      if(sf !== ICE || Math.hypot(k.p[0] - k.sideAt[0], k.p[2] - k.sideAt[2]) > k.sideLen + 1) k.sideOn = false; else if(gone > k.sideLen){ k.sideOn = 'back'; k.side = Math.round(k.side); } else if(Math.abs(input.steer) > .5 && input.throttle < .5 || input.brake > .5) k.sideOn = false; }
    else if((k.stall = sf === ICE && input.throttle > .5 && input.brake < .5 && dot(k.v, fw) < .15 ? (k.stall || 0) + dt : 0) > .6 && heightAt(k.p[0] + fw[0] * .4, k.p[2] + fw[2] * .4) - g > .06 && !(CREEK && onChute(k))){      // stalled at a rise on bare ice (any creek, not the chute): how high is it, and where does it level off?
      const h0 = g; let end = 0, flat = 0, hp = h0;
      for(let u = .1; u <= 2.5 && !end; u += .1){ const h = heightAt(k.p[0] + fw[0] * u, k.p[2] + fw[2] * u); flat = (h - hp) / .1 < .06 ? flat + .1 : 0; hp = h; if(flat > .25) end = u; }
      k.lipTall = !end || hp - h0 > .25; if(!k.lipTall){ k.sideOn = true; k.sideDir = fw; k.sideAt = k.p.slice(); k.sideLen = end - .1; k.side = 0; k.v = [0, 0, 0]; } }
  } else { k.v[1] -= G * dt; k.v = mul(k.v, 1 - SKI.drag * len(k.v) * dt); k.air += dt; }
  k.p = madd(k.p, k.v, dt); const g2 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g2) k.p[1] = g2;      // the ground falling away under you leaves you in the air
  // trees and the solid things in the yard
  for(const o of hitList(k.p[0], k.p[2])){ const dx = k.p[0] - o.x, dz = k.p[2] - o.z, d = Math.hypot(dx, dz), m = o.r + SKI.r; if(d < m && d > 1e-3){ const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = o.x + nx * m; k.p[2] = o.z + nz * m; if(vn < 0){ if(vn < -7){ k.down = 1.6; landed = 8; } k.v[0] -= nx * vn * 1.3; k.v[2] -= nz * vn * 1.3; } } }
  if(brFootWall(k, SKI.r)){ const g3 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g3) k.p[1] = g3; }      // the spur deck's side, from below
  if(CREEK){ const h = creekKeepOut(k.p, k.v, SKI.r, 1.3); if(h){ const g3 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g3) k.p[1] = g3; if(h.what === 'rim') footSay('rim', "That's a sheer drop. No way down from here."); } }
  if(POPLAR.A && poplarKeepOut(k.p, k.v, SKI.r, 1.3, true)){ const g3 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g3) k.p[1] = g3; }
  if(POND){ const h = pondKeepOut(k.p, k.v, SKI.r, 1.3); if(h){ const g3 = heightAt(k.p[0], k.p[2]); if(k.p[1] < g3) k.p[1] = g3; }
    const f = pondSlow(k); if(f < 1){ const sp = Math.hypot(k.v[0], k.v[2]), cap = 1.3 * f; if(sp > cap){ k.v[0] *= cap / sp; k.v[2] *= cap / sp; } } }      // skis are no help in the thick spruce round the pond: it's side-stepping, a ski length at a time
  if(CREEK && sf === ICE && inCreek(k.p[0], k.p[2]) && (1 - n[1] * n[1]) ** .5 / n[1] > .14 && Math.sin(k.yaw) * n[0] + Math.cos(k.yaw) * n[2] < -.05){ if(onChute(k)) chuteSay(true); else if(!k.sideOn && k.lipTall) footSay('skiice', "Skis just slide back on bare ice. I'd need skates."); }
  for(const b of BOXES){ const qx = clamp(k.p[0], b[0], b[2]), qz = clamp(k.p[2], b[1], b[3]), dx = k.p[0] - qx, dz = k.p[2] - qz, d = Math.hypot(dx, dz); if(d >= SKI.r || d < 1e-3) continue; const nx = dx / d, nz = dz / d, vn = k.v[0] * nx + k.v[2] * nz; k.p[0] = qx + nx * SKI.r; k.p[2] = qz + nz * SKI.r; if(vn < 0){ k.v[0] -= nx * vn * 1.3; k.v[2] -= nz * vn * 1.3; } }
  k.p[0] = clamp(k.p[0], X0 + 20, X0 + (NC - 1) * CELL - 20); k.p[2] = clamp(k.p[2], Z0 + 20, Z0 + (NR - 1) * CELL - 20);
}
function skiTracks(){      // two thin lines pressed into the snow
  if(SKIHILL_ON) return hillTracks();
  const k = skier; followMarks(k.p[0], k.p[2]); if(k.air || k.down > 0) return; if(k.last && Math.hypot(k.p[0] - k.last[0], k.p[2] - k.last[2]) < .12) return; k.last = k.p.slice();
  const rx = Math.cos(k.yaw), rz = -Math.sin(k.yaw); for(const sd of [-.13, .13]) press(k.p[0] + rx * sd, k.p[2] + rz * sd, .07, 150);
}
function footBasis(){      // on foot: straight up, tipped into a skating turn; down, flat on your face
  const k = skier, side0 = [Math.cos(k.yaw), 0, -Math.sin(k.yaw)], a = k.climb ? 0 : clamp(k.lean, -.5, .5);
  // on snowshoes you stand halfway between straight up and square to the slope, so the long shoes don't dig into it
  const up = k.mode === 'shoe' ? norm(add(normalAt(k.p[0], k.p[2]), [0, 1, 0])) : [0, 1, 0], f = norm(cross(side0, up)), side = cross(up, f);
  let U = norm(add(mul(up, Math.cos(a)), mul(side, Math.sin(a)))); if(k.down > 0) U = norm(add(mul(U, .25), mul(f, 1)));
  const R = norm(cross(U, f)); return {R, U, F:cross(R, U)};
}
function skierBasis(){      // forward along the slope; up halfway between square to the slope and straight up, then tipped into the turn
  if(SKIHILL_ON && skier.down > 0 && skier.downT) return tumbleBasis();
  const k = skier, n = SKIHILL_ON && k.un || normalAt(k.p[0], k.p[2]), f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], u0 = SKIHILL_ON ? n : norm(add(n, [0, 1, 0])), F0 = norm(sub(f, mul(u0, dot(f, u0)))), side = cross(u0, F0);      // (on the hill his skis lie flat along the slope and he stands square to it)
  const a = k.down > 0 ? 1.2 : clamp(k.lean - .35 * clamp(k.edge, -1, 1), -.6, .6),      // the carve poses already lean the legs ~20 degrees in
    U = norm(add(mul(u0, Math.cos(a)), mul(side, Math.sin(a)))), R = norm(cross(U, F0));
  return {R, U, F: cross(R, U)};
}
function buildSkierStandIn(){      // boxes until the posed skier model is in: boots at the origin, +x your left, +z forward
  const m = new Mesh(), JACKET = [.16, .3, .2], PANTS = [.08, .08, .09], SKIC = [.75, .3, .08], POLE = [.6, .6, .62];
  for(const sx of [-.13, .13]){ m.box(sx - .045, .0, -.85, sx + .045, .03, .75, SKIC); m.box(sx - .045, .03, .75, sx + .045, .1, .85, SKIC); m.box(sx - .07, .03, -.12, sx + .07, .14, .16, PANTS); m.beam([sx, .14, .02], [sx * .9, .55, .12], .13, .13, PANTS); m.beam([sx * .9, .55, .12], [sx * .8, .95, -.05], .15, .15, PANTS); }
  m.box(-.2, .92, -.15, .2, 1.45, .12, JACKET); m.box(-.11, 1.47, -.1, .11, 1.72, .12, PANTS);
  for(const sx of [-1, 1]){ m.beam([sx * .2, 1.38, 0], [sx * .3, 1.0, .35], .1, .1, JACKET); m.beam([sx * .32, 1.02, .38], [sx * .42, .02, .05], .025, .025, POLE); }
  return m.upload();
}

// ---- Things you carry: the site's own list, localStorage 'bag' (BAG_SLOTS slots, gear and all), is the one list of what he has with him,
// and localStorage 'trunk' what's left in the trunk at home: an item is in one place only, the valley, the bag or the trunk. Gear
// (GEAR_ITEMS) goes on from the site's inventory (its {snowmobile:'wear', name}), or with G. In the site's frame the ride never writes
// either list, nor reads the old 'ride.items': it asks ({snowmobile:'got', name}, answered {snowmobile:'got', name, ok}), says what he's
// wearing after every change ({snowmobile:'wearing', name}), and is kept up to date ({snowmobile:'bag', items, trunk}, which its
// {snowmobile:'started'} on every load asks for; till then it reads what the site last saved). On its own page the ride reads and
// writes 'bag' itself, and moves 'ride.items' into it once. ?items=skates,skis (a comma list) and
// the debug menu give (or take) things for this visit only. window.__game.items / hasItem(name)
const FRAMED = window.parent !== window, BAG_SLOTS = 8, GEAR_ITEMS = ['snowshoes', 'skis', 'skates'], GEARMSG = new Set(['bag', 'got', 'wear', 'inside', 'busin', 'busback', 'dalein', 'daleback']);
const itemMem = new Set(), itemOff = new Set(), gotNow = new Set(); let itemsAt = -1e9, itemsNow = [], siteBag = null, siteTrunk = null;
function readList(key){ try { const a = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(a) ? a.filter(n => typeof n === 'string') : []; } catch { return []; } }
if(!FRAMED) try { if(localStorage.getItem('ride.items') !== null){ const b = readList('bag'), t = readList('trunk'), t0 = t.length;      // once: the old list into the bag (what doesn't fit into the trunk), then gone
  for(const n of readList('ride.items')) if(!b.includes(n) && !t.includes(n)) (b.length < BAG_SLOTS ? b : t).push(n);
  localStorage.setItem('bag', JSON.stringify(b)); if(t.length > t0) localStorage.setItem('trunk', JSON.stringify(t)); localStorage.removeItem('ride.items'); } } catch {}
function itemList(){
  const now = performance.now(); if(now - itemsAt < 1000) return itemsNow; itemsAt = now; const a = [...(siteBag ?? readList('bag'))];
  for(const n of [...itemMem, ...gotNow]) if(!a.includes(n)) a.push(n); return itemsNow = a.filter(n => !itemOff.has(n) && (SHOES_OPEN || n !== 'snowshoes'));      // SHOES_OPEN false: never his, whoever's list says so (a bag filled elsewhere on the site, ?items=, a message)
}
function hasItem(name){ return itemList().includes(name); }
function inTrunk(name){ return (siteTrunk ?? readList('trunk')).includes(name); }
function giveItem(name, line){      // for this visit only; what he finds in the valley goes through pickUp
  if(typeof name !== 'string' || !/^[a-z][a-z0-9_-]{0,31}$/.test(name)) return false; itemMem.add(name); itemOff.delete(name); itemsAt = -1e9;
  if(line) toast = {text:line, until:clock + 3.5}; return true;
}
function takeItem(name){ itemMem.delete(name); gotNow.delete(name); itemOff.add(name); itemsAt = -1e9; if(skier.on && WORN[skier.mode] === name) gearOn('walk'); }      // the debug menu's: for this visit
if(DEBUG_ALLOWED) for(const n of (new URLSearchParams(location.search).get('items') || '').split(',')) if(n.trim()) giveItem(n.trim());      // ?items=: a test shortcut
// picking something up in the valley (S: its spot, like SKATESPOT): his if there's room, and gone from where it hung; if not, it
// stays there and he says so (S.full), and tries again once you've stepped away and come back. An older site that never answers: his for this visit
const pick = {name:null, at:0, spot:null};
function itemAway(name){ return hasItem(name) || inTrunk(name) || pick.name === name; }      // no second pair: not while one's in the bag or the trunk
function pickUp(S){
  if(pick.name || S.refused) return;
  if(!FRAMED){ const b = readList('bag'); if(!b.includes(S.item)){ if(b.length >= BAG_SLOTS){ gotFail(S); return; } b.push(S.item); try { localStorage.setItem('bag', JSON.stringify(b)); } catch {} } gotOk(S); return; }
  pick.name = S.item; pick.spot = S; pick.at = clock; window.parent.postMessage({snowmobile:'got', name:S.item}, location.origin);
}
function gotOk(S){ if(S === SKATESPOT && S.hook){ S.hook.res = clock; S.drop = clock; S.catchY = skier.p[1] + 1.15; } gotNow.add(S.item); itemOff.delete(S.item); itemsAt = -1e9; toast = {text:S.line, until:clock + 3.5}; if(S.item === 'snowshoes' && skier.on && skier.mode === 'walk' && !SUMMER) gearOn('shoe'); }      // in boots in the snow: on with the snowshoes, there and then
function gotFail(S){ if(S === SKATESPOT && S.hook) S.hook.res = clock; S.refused = true; toast = {text:S.full, until:clock + 4}; }
function pickWait(){ if(pick.name && clock - pick.at > 3){ console.warn('no answer to got', pick.name); const S = pick.spot; pick.name = null; gotOk(S); } }
addEventListener('message', e => { if(e.origin !== location.origin || e.source !== window.parent) return; const d = e.data, m = d?.snowmobile;
  if(m === 'bag'){ if(Array.isArray(d.items)) siteBag = d.items.filter(n => typeof n === 'string'); if(Array.isArray(d.trunk)) siteTrunk = d.trunk.filter(n => typeof n === 'string'); gotNow.clear(); itemsAt = -1e9; if(DALE_ON && skier.on && skier.mode === 'shoe' && !hasItem('snowshoes')) gearOn('walk'); }
  else if(m === 'got' && d.name === pick.name){ const S = pick.spot; pick.name = null; if(d.ok) gotOk(S); else gotFail(S); }
  else if(m === 'put' && d.name === putq.name){ if(d.ok) putOk(); else putFail(); }
  else if(m === 'wear') wearGear(typeof d.name === 'string' ? d.name : null); });
// ---- Gear on and off, on foot: boots always; snowshoes anywhere there's snow, skis too, skates only on the ice or at its edge (iceStep). Not on the sled, and
// not on the move (under GEAR_STOP m/s). The worn one asked for again is boots. A short line each time, whether it goes or not; the site
// is told what he wears after every change, however it came (rideTick). G steps through what he carries (on the ice skates come first),
// and on the test page alone a touch screen gets a GEAR button saying what it puts on next; in the site its inventory does that
const WEAR = {snowshoes:'shoe', skis:'ski', skates:'skate'}, WORN = {shoe:'snowshoes', ski:'skis', skate:'skates'}, GEAR_STOP = 1.2;
let wornSent;      // what the site was last told he's wearing
function surfHere(k){ brLow = k.p[1]; const s = surfaceAt(k.p[0], k.p[2]); brLow = null; return s; }      // what he stands on (under a high deck, the creek, not the deck)
function iceStep(k){      // where he laces up skates: here on the ice, or a step onto level ice from its edge or its sloping lip (a drifted lip is hard going in boots), else null
  const on = surfHere(k) === ICE, l = creekLineAt(k.p[0], -k.p[2]); if(on && (!l || l.d <= FZ_HW - 1.2)) return k.p;
  if(!l || l.d > FZ_HW + 1.4 || Math.abs(k.p[1] - l.L) > .8) return on ? k.p : null;      // (1.4: from the foot of a tramped path down to it, too)
  const u = l.d > .01 ? [(k.p[0] - l.x) / l.d, (k.p[2] + l.y) / l.d] : [0, 0];
  for(let o = Math.min(l.d, FZ_HW - 1.2); o >= 0; o -= .2){ const p = [l.x + u[0] * o, l.L, -l.y + u[1] * o]; brLow = l.L; const s = surfaceAt(p[0], p[2]), n = normalAt(p[0], p[2]); brLow = null; if(s === ICE && n[1] > .995 && Math.abs(n[0] * u[0] + n[2] * u[1]) < .03) return p; }      // level across, off the lip (down the creek it may run a little, not a lip)
  return on ? k.p : null;
}
function wearGear(name){
  const now = skier.on ? WORN[skier.mode] ?? null : null; if(name && !Object.hasOwn(WEAR, name)) name = null; if(name === now) name = null;
  const no = text => { toast = {text, until:clock + 2.5}; wornSent = undefined; return false; };      // and the site's slot is told again what he does wear
  if(!running || !ready){ wornSent = undefined; return false; }
  if(!skier.on) return no("I'd have to get off the " + rideName() + ' first.');
  if(name && (!hasItem(name) || name === 'skis' && !skisOk())) return no("I haven't got them with me.");
  if(skier.climb || skier.down > 0 || Math.hypot(skier.v[0], skier.v[2]) > GEAR_STOP) return no("I'll stop first.");
  if(name && SUMMER) return no('Not without snow.');
  const step = name === 'skates' ? iceStep(skier) : null; if(name === 'skates' && !step) return no('Skates are for the ice.');
  if(step && step !== skier.p){ skier.p = step.slice(); skier.v = [0, 0, 0]; }      // off the lip and onto the ice
  gearOn(name ? WEAR[name] : 'walk'); skier.laced = name === 'skates'; toast = {text:{snowshoes:'Snowshoes on.', skis:'Skis on.', skates:'Skates on.'}[name] ?? 'Back in my boots.', until:clock + 2}; return true;
}
function gearNext(){ if(skier.grind) return undefined;      // what G puts on next, or undefined (on the sled, or nothing but boots)
  if(!skier.on || skier.tow) return undefined; const now = WORN[skier.mode] ?? null, ice = !!iceStep(skier);
  const all = [null, ...(ice ? ['skates', 'snowshoes', 'skis'] : ['snowshoes', 'skis', 'skates'])].filter(n => n === null || n === now || hasItem(n) && (n !== 'skis' || skisOk())); if(all.length < 2) return undefined;
  const ok = all.filter(n => n !== 'skates' || ice || n === now); if(ok.length < 2) return all[(all.indexOf(now) + 1) % all.length];      // only skates, off the ice: he'll say why not
  return ok[(ok.indexOf(now) + 1) % ok.length];
}
function gearHint(){ const n = gearNext(); if(n === 'skates' && iceStep(skier)) return 'G: put on skates'; return skier.mode === 'skate' && n !== undefined && surfHere(skier) !== ICE ? 'G: change gear' : ''; }
addEventListener('keydown', e => { if(e.code !== 'KeyG' || e.repeat || asking || mapOpen || !running || FLY.on || !skier.on) return; e.preventDefault(); const n = gearNext(); if(n !== undefined) wearGear(n); });
const gearPad = document.createElement('div'); gearPad.className = 'pad off'; gearPad.id = 'gearpad'; gearPad.innerHTML = '<button aria-label="Change gear">GEAR</button>'; if(!FRAMED) document.body.append(gearPad);
{ const css = document.createElement('style'); css.textContent = '#gearpad { left: 96px; bottom: 108px; } #gearpad button { width: 64px; height: 64px; font-size: 12px; } #gearpad.off { display: none; }'; document.head.append(css);
  gearPad.firstChild.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); const n = gearNext(); if(n !== undefined) wearGear(n); }); }
let gearPadShown = '';
function gearPadShow(){ const n = FRAMED || !running || zoneBusy ? undefined : gearNext(), w = n === undefined ? '' : {snowshoes:'SHOES', skis:'SKIS', skates:'SKATES'}[n] ?? 'BOOTS'; if(w === gearPadShown) return; gearPadShown = w;
  gearPad.classList.toggle('off', !w); if(w){ gearPad.firstChild.textContent = w; gearPad.firstChild.setAttribute('aria-label', w === 'BOOTS' ? 'Back in boots' : 'Put on ' + w.toLowerCase().replace('shoes', 'snowshoes')); } }
function wornTell(){ if(!FRAMED) return; const w = skier.on ? WORN[skier.mode] ?? null : null; if(w !== wornSent){ wornSent = w; window.parent.postMessage({snowmobile:'wearing', name:w}, location.origin); } }
// ---- The skis live at the bus: they stand by its door, and he picks them up and puts them back there, never in the cabin or its trunk.
// One slot in the bag like the other gear, worn from there. SKIS_AT is the place: [map x, map y, the compass bearing the door faces], the
// skis' feet, the bus's side about .25 m behind them. Unset (null) till the bus has a place in the valley, and then there are no skis
// anywhere: the ski code stays, out of reach (skisOk). The debug menu's 'Skis at the bus (test spot)' sets a stand-in spot (a panel for the
// bus) out front of the cabin. Putting them back asks the site ({snowmobile:'put', name, at:'bus'}, answered {snowmobile:'put', name, ok},
// then its 'bag'), as picking up asks with 'got'; an older site that never answers: left there for this visit. On its own page the ride takes them off 'bag' itself
// (SKIS_AT is one of the release switches at the top of the file.)
const SKISPOT = {item:'skis', line:'My skis, right by the door.', full:"No room in the bag for the skis. They can stay here.", back:"I'll leave them by the door.", reach:{foot:1.7, ride:3.2}, leave:2.4, at:SKIS_AT, test:false, p:null, m:null, seen:220, refused:false, left:false};
const putq = {name:null, at:0};
function skisOk(){ return !!SKISPOT.at || DEBUG_ALLOWED && itemMem.has('skis'); }      // skis can be worn: the bus has its place (or, with DEBUG_ALLOWED, ?items or the debug menu gave them for this visit)
function skiSpotPlace(){ const S = SKISPOT, [x, y, b] = S.at, br = b * Math.PI / 180; S.f = [Math.sin(br), 0, -Math.cos(br)]; S.p = [x, heightAt(x, -y), -y]; S.m = null; S.refused = false; S.left = false;      // f: out of the door
  if(!S.test) return; const m = new Mesh(), s = [S.f[2], 0, -S.f[0]], c = madd(S.p, S.f, -.33), WALL = [.62, .55, .2], TRIM = [.2, .2, .2];      // the test spot's stand-in for the bus's side by the door: a panel, not a bus
  m.beam(add(madd(c, s, -1.4), [0, 1.05, 0]), add(madd(c, s, 1.4), [0, 1.05, 0]), .14, 2.3, WALL); m.beam(add(madd(c, s, -1.4), [0, 2.2, 0]), add(madd(c, s, 1.4), [0, 2.2, 0]), .16, .1, TRIM); S.m = m.upload(); }
function skiTestSpot(){      // the debug menu's: a stand-in bus spot 8 m out in front of the cabin and 4 m to the side, its door facing the cabin; the sled out front, you at the door
  const [x, y] = START.at, [fx, fy] = START.facing, p = [x + fx * 8 - fy * 4, y + fy * 8 + fx * 4], S = SKISPOT; S.at = [p[0], p[1], Math.atan2(-fx, -fy) * 180 / Math.PI]; S.test = true; S.p = null;
  return [START.at, START.facing, [p[0] - fx * 2.2, p[1] - fy * 2.2, fx, fy]]; }
function drawSkiSpot(u){ if(SKIBUS_ON) return;
  const S = SKISPOT; if(!S.at || SUMMER) return; if(!S.p) skiSpotPlace(); if(Math.hypot(cam.p[0] - S.p[0], cam.p[2] - S.p[2]) > S.seen) return;
  if(S.m) drawMesh(S.m, basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]));
  if(itemAway(S.item) || putq.name) return; if(!SKIRIG){ if(!S.loading){ S.loading = true; loadRig('models/skis_rig.glb?v=04933ec3').then(m => { SKIRIG = SKIRIG || m; }, e => console.warn('skis model', e)); } return; }
  // stood on their tails against the bus beside the door, leaning back a little, tops out, the poles either side of them baskets down: the
  // worn pair's parts (skis on footL/footR, poles on handL/handR), each turned on end (its length up) and moved in beside the others (the poles from hand height in to the wall)
  const f = S.f, s = [f[2], 0, -f[0]], U = norm(madd([0, 1, 0], f, -.16)), X = mul(s, -1), N = cross(U, X), cf = gl.isEnabled(gl.CULL_FACE); gl.disable(gl.CULL_FACE);
  gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, SKIRIG.tex);
  for(const pt of SKIRIG.parts){ const [ox, end, oy] = {footL:[.047, .772, 0], footR:[-.04, .772, 0], handL:[.229, 1.094, -.82], handR:[-.229, 1.094, -.82]}[pt.bone] ?? [0, .772, 0], q = madd(madd(S.p, s, ox), N, oy), g = heightAt(q[0], q[2]) - .05;
    drawMesh(pt, basis(X, N, U, madd([q[0], g, q[2]], U, end)), {map:1, col:[1, 1, 1]}); }
  gl.activeTexture(gl.TEXTURE0); if(cf) gl.enable(gl.CULL_FACE);
}
function skiSpotTick(){
  const S = SKISPOT; if(!S.at || SUMMER) return; if(!S.p) skiSpotPlace();
  const k = skier.on ? skier.p : sled.p, d = Math.hypot(k[0] - S.p[0], k[2] - S.p[2]), r = skier.on ? S.reach.foot : S.reach.ride; if(d > r + 1.5){ S.refused = false; S.left = false; }      // away and back: he tries again
  if(itemAway(S.item) || putq.name || S.left) return; if(d < r && !SKIBUS_ON) pickUp(S);
}
function skisBackReady(){ const S = SKISPOT, k = skier; if(SKIBUS_ON || !S.p || SUMMER || !k.on || putq.name || pick.name || !hasItem(S.item) || k.climb || k.down > 0) return false;
  return Math.hypot(k.p[0] - S.p[0], k.p[2] - S.p[2]) < S.leave && Math.hypot(k.v[0], k.v[2]) < GEAR_STOP; }
function skisBackNow(){ return skisBackReady() && (skier.mode === 'ski' || !nearRide()); }      // F by the door: the skis back (the sled beside it: back on, unless he's wearing them)
function skisBack(){ const S = SKISPOT; if(skier.mode === 'ski') gearOn('walk');      // off with them first
  if(!FRAMED){ const b = readList('bag').filter(n => n !== S.item); try { localStorage.setItem('bag', JSON.stringify(b)); } catch {} putOk(); return; }
  putq.name = S.item; putq.at = clock; window.parent.postMessage({snowmobile:'put', name:S.item, at:'bus'}, location.origin); }
function putOk(){ const S = SKISPOT; putq.name = null; itemMem.delete(S.item); gotNow.delete(S.item); itemOff.add(S.item); itemsAt = -1e9; S.left = true; toast = {text:S.back, until:clock + 3}; }
function putFail(){ putq.name = null; toast = {text:"I'll hang on to them, then.", until:clock + 3}; }
function putWait(){ if(putq.name && clock - putq.at > 3){ console.warn('no answer to put', putq.name); putOk(); } }
// ---- The bus at the foot of the ski hill, its rope tow, and the skis by its door (SKIBUS_ON) ---------------------------------------
// An old short school bus, stuck for good in its own snow, its back cut off and boarded up: a door, a landing with steps, and one jacked-up
// back wheel that drives the tow. It has two states: off, nothing lit; running, every light on, the cap on the stack up, smoke, and the rope going round.
// Bus axes: x to its left, z to its nose, y up from the snow; the hill's own numbers (SKIHILL: bus, tow, top) say where it all stands.
// One press (F, the d-pad, the round button) does one thing, and busAct() alone says what: the button, the line at the bottom and the press all ask it.
// Three places, three things: at the door he goes in, at the foot of the steps the skis go on or off, anywhere along the rope he takes hold of it.
const BUS = {ok:false, in:false, raw:false, on:false, crank:0, warm:false, flap:0, turn:0, k:0, run:0, lock:-9, page:false, room:null, wear:0, m:null, load:false, puffs:[], puffAt:0, said:{}, place:null, camP:null, camL:null, near:450, sound:{}};
const TOW = {v:8, reach:3, hand:.98, off:.22, ret:-2, skipPad:0, said:0, posts:[], free:-99, want:-99, push:0, look:[0, 0], lookAt:-9, drag:null, cam:null};
const BUS_DECK = 1.17, BUS_STEPS = [-3.74, -2.12], BUS_SKI = [-1.42, 0, -4.02], BUS_FOOT = [-.95, -4.5];      // the landing's floor; the steps' foot and top (z); where the skis stand in the snow; where he puts them on and takes them off
const BUS_SOLID = [[-1.32, .56, 1.32, 4.6], [-1.52, 1.35, -1.2, 1.6], [-1.28, -2.24, .82, .56], [.7, -.62, 1.32, .56], [-1.2, -3.74, -.02, -2.24], [.42, 7, .86, 7.6]];      // x0, z0, x1, z1: the bus, its stack, the landing, the wheel and its guard, the steps, the stump it was winched to
const BUS_SOUNDS = ['bus-start', 'bus-idle', 'bus-stop', 'rope'];      // each plays once sounds/ and sounds.json have it: until then, silence
const BUS_SNOW = [1, .94, .97];      // the heap's tint: the valley's snow, not the roof's
const busHill = () => typeof SKIHILL !== 'undefined' ? SKIHILL : {ready:true, top:[-2436, -566], bus:{at:[-2030, -614], bearing:94}, tow:{a:[-2052, -612], b:[-2431, -577]}};
if(SKIBUS_ON) try { BUS.on = BUS.warm = sessionStorage.getItem('ride.bus') === '1' && !SUMMER; BUS.k = BUS.on ? 1 : 0; BUS.flap = BUS.on ? 1.2 : 0; } catch {}      // left running, it runs on through a trip into the cabin or a reload, for the visit

function busSetup(){      // once the ground is in: where everything stands
  const H = busHill(); if(BUS.ok || !SKIBUS_ON || !ready || H.ready === false) return BUS.ok;
  const br = H.bus.bearing * Math.PI / 180, a = Math.atan2(Math.sin(br), -Math.cos(br)), c = Math.cos(a), s = Math.sin(a), x = H.bus.at[0], z = -H.bus.at[1];
  Object.assign(BUS, {x, z, yaw:a, c, s}); BUS.toW = (lx, ly, lz) => [x + lx * c + lz * s, BUS.y + ly, z - lx * s + lz * c]; BUS.toL = (X, Z) => [(X - x) * c - (Z - z) * s, (X - x) * s + (Z - z) * c];
  BUS.y = 0; let g = 0; for(const [lx, lz] of [[0, 0], [-.6, -3.6], [1, -3], [0, 4.4], [-1.2, 1], [1.2, 1]]){ const p = BUS.toW(lx, 0, lz); g += heightAt(p[0], p[2]) / 6; } BUS.y = g;
  BUS.M = basis([c, 0, -s], [0, 1, 0], [s, 0, c], [x, BUS.y, z]);
  const S = SKISPOT, p = BUS.toW(...BUS_SKI), f = BUS.toW(BUS_SKI[0], 0, -9); p[1] = heightAt(p[0], p[2]); S.p = p; S.f = norm([f[0] - p[0], 0, f[2] - p[2]]); S.at = [p[0], -p[2], (H.bus.bearing + 180) % 360]; S.reach = {foot:-1, ride:-1}; S.line = 'My skis.'; S.back = "I'll leave them by the steps."; S.full = 'No room in the bag for the skis.'; S.m = null; S.test = false;
  towSetup(H); BUS.props = busProps(); BUS.ok = true; return true;
}
// Its ground: the landing and the steps (only for him, on foot or on his skis), and the snow heaped against it, which everything rides up on
function busHeight(x, z){
  if(BUS.raw || !BUS.ok) return null; const [lx, lz] = BUS.toL(x, z);
  if((brFoot || BUS.in) && !SUMMER || brFoot){ const h = busWalk(lx, lz); if(h !== null) return BUS.y + h; }
  const d = BUS.drift; if(!d) return null; const i = (lx - d.x0) / d.st, j = (lz - d.z0) / d.st, a = Math.floor(i), b = Math.floor(j); if(a < 0 || b < 0 || a >= d.nx - 1 || b >= d.nz - 1) return null;
  const u = i - a, v = j - b, q = b * d.nx + a, h = (d.h[q] * (1 - u) + d.h[q + 1] * u) * (1 - v) + (d.h[q + d.nx] * (1 - u) + d.h[q + d.nx + 1] * u) * v; if(h < .02) return null;
  BUS.raw = true; const g = heightAt(x, z); BUS.raw = false; return g + h;
}
function busWalk(lx, lz){
  if(lz >= BUS_STEPS[1] && lz < .6 && lx > -1.28 && lx < .82) return BUS_DECK;
  if(lz < BUS_STEPS[1] && lz > BUS_STEPS[0] && lx > -1.18 && lx < -.04) return BUS_DECK * (lz - BUS_STEPS[0]) / (BUS_STEPS[1] - BUS_STEPS[0]);
  return null;
}
function busStep(k){ if(!BUS.ok) return 0; if(BUS.in) return 2; const [lx, lz] = BUS.toL(k.p[0], k.p[2]); return lx > -1.3 && lx < .1 && lz > -4.7 && lz < BUS_STEPS[0] + .1 ? 2 : 0; }      // it's a flight of steps, not a slope he can't climb
function busNormal(x, z){      // null: the ground's own
  if(BUS.raw || !BUS.ok) return null; const h = busHeight(x, z); if(h === null) return null; const e = .12, n = norm([heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)]); return n[1] < .5 ? norm([n[0], Math.hypot(n[0], n[2]) * .6, n[2]]) : n;
}
// What's solid. On the landing and the steps he's kept between the rails; anyone else goes round. r: how wide, b: how hard it bounces
function busSolid(p, v, r, b, who){
  let [lx, lz] = BUS.toL(p[0], p[2]); if(Math.abs(lx) > 6 || lz < -12 || lz > 10) return towSolid(p, v, r, b); const x0 = lx, z0 = lz;
  if(who === 'foot' && BUS.in){
    if(lz < BUS_STEPS[0]){ BUS.in = false; return; }
    if(lz < -1.98 && (lx < -.95 || lx > -.27)) lz > -2.14 ? lz = -1.98 : lx = clamp(lx, -.95, -.27); if(lz >= -1.98){ lx = clamp(lx, -.98, .52); lz = Math.min(lz, .16); }
  } else {
    if(!itemAway('skis') && !putq.name){ const gx = lx - BUS_SKI[0], gz = lz - BUS_SKI[2], gd = Math.hypot(gx, gz), gm = r * .7 + .1; if(gd < gm && gd > 1e-4){ lx = BUS_SKI[0] + gx / gd * gm; lz = BUS_SKI[2] + gz / gd * gm; } }      // his skis, standing there
    const way = who === 'foot' && skier.mode !== 'ski' && lx > -1.05 && lx < -.17 && lz < -3;      // the foot of the steps is open to him in boots
    if(way && lz > BUS_STEPS[0]){ BUS.in = true; lx = clamp(lx, -.95, -.27); }
    else { for(let i = 0; i < 6; i++){ const B = BUS_SOLID[i]; if(i === 4 && way) continue; const qx = clamp(lx, B[0], B[2]), qz = clamp(lz, B[1], B[3]), dx = lx - qx, dz = lz - qz, d = Math.hypot(dx, dz); if(d >= r) continue;
        if(d > 1e-4){ lx = qx + dx / d * r; lz = qz + dz / d * r; } else { const e = [lx - B[0], B[2] - lx, lz - B[1], B[3] - lz], k = e.indexOf(Math.min(...e)); if(k < 2) lx = k ? B[2] + r : B[0] - r; else lz = k === 3 ? B[3] + r : B[1] - r; } }
      const gx = lx - 1.14, gz = lz + 5.83, gd = Math.hypot(gx, gz), gm = r + .22; if(gd < gm && gd > 1e-4){ lx = 1.14 + gx / gd * gm; lz = -5.83 + gz / gd * gm; } }      // the post the ropes run through
  }
  if(lx !== x0 || lz !== z0) busPush(p, v, (lx - x0) * BUS.c + (lz - z0) * BUS.s, -(lx - x0) * BUS.s + (lz - z0) * BUS.c, b);
  towSolid(p, v, r, b);
}
function busPush(p, v, dx, dz, b){ const l = Math.hypot(dx, dz) || 1, nx = dx / l, nz = dz / l, vn = v[0] * nx + v[2] * nz; p[0] += dx; p[2] += dz; if(vn < 0){ v[0] -= nx * vn * b; v[2] -= nz * vn * b; if(vn < -4) landed = Math.max(landed, -vn * .7); } }
function towSolid(p, v, r, b){      // the tow's posts and the frame at the top
  const [s, d] = towAt(p[0], p[2]); if(s < -2 || s > TOW.L + 12 || Math.abs(d) > 5) return;
  for(const o of TOW.solid) if(Math.abs(o[0] - s) < 1.5){ const dx = p[0] - o[1], dz = p[2] - o[2], l = Math.hypot(dx, dz), m = o[3] + r; if(l < m && l > 1e-4) busPush(p, v, dx / l * (m - l), dz / l * (m - l), b); }
}
function busPhys(dt){      // after every physics step
  if(!BUS.ok) return; const k = skier; if(BUS.room){ if(k.on){ k.p = BUS.room.p.slice(); k.v = [0, 0, 0]; } return; }      // on his way in at the door
  if(k.on && k.tow){ brFoot = true; towStep(dt); brFoot = false; return; }
  if(k.on){ const n = Math.abs(k.p[0] - BUS.x) + Math.abs(k.p[2] - BUS.z) < 16;
    if(n && !BUS.in && k.mode !== 'ski' && input.throttle > .1){ const [lx, lz] = BUS.toL(k.p[0], k.p[2]), h = Math.cos(k.yaw - BUS.yaw), o = lx + .61;      // heading for the steps: eased over in front of them, not caught on their rail
      if(lz > -5.2 && lz < BUS_STEPS[0] && Math.abs(o) < 1.1 && h > .55){ const m = clamp(-o, -.9 * dt, .9 * dt); k.p[0] += m * BUS.c; k.p[2] -= m * BUS.s; } }
    const y = k.p[1]; busSolid(k.p, k.v, k.mode === 'ski' ? .45 : .3, 1, 'foot'); if(n && !(k.air > 0 && k.p[1] > y)){ brFoot = true; const g = heightAt(k.p[0], k.p[2]); brFoot = false; if(k.mode !== 'ski' || k.p[1] < g) k.p[1] = g; } }
  else BUS.in = false;
  const s = sled; if(Math.abs(s.p[0] - BUS.x) + Math.abs(s.p[2] - BUS.z) < 24 || towNear(s.p)){ const F = qrot(s.q, [0, 0, 1]); for(const e of [.8, -.8]){ const q = [s.p[0] + F[0] * e, 0, s.p[2] + F[2] * e], a = q[0], c = q[2]; busSolid(q, s.v, .62, 1.3, 'sled'); s.p[0] += q[0] - a; s.p[2] += q[2] - c; } }
}

// ---- The rope tow: s metres up it from its foot (SKIHILL.tow.a), d metres to the right of it going up (north). The pull rope comes off the bus's
// wheel (TOW.kn[0]), through the post beside the bus (TOW.kn[1]), slants over to d = 0 at the foot, and runs up from there at hand height, over a big old
// rake wheel at the top, and back down the posts on the left. Off, it lies on the snow. Its speed goes by its length (TOW.v): the whole ride is about a minute
function towSetup(H){
  const [ax, ay] = H.tow.a, [bx, by] = H.tow.b, L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uz = -(by - ay) / L; Object.assign(TOW, {ax, az:-ay, L, ux, uz, rx:-uz, rz:ux, yaw:Math.atan2(ux, uz), s0:-30, v:clamp(L / 61, 8, 13)});
  const n = Math.ceil(L + 42), raw = new Float32Array(n), sm = new Float32Array(n); TOW.g = sm;      // a metre apart, from s0
  for(let i = 0; i < n; i++){ const p = towP(i + TOW.s0, 0); raw[i] = heightAt(p[0], p[1]); }
  for(let i = 0; i < n; i++){ let t = 0, w = 0; for(let j = -5; j <= 5; j++){ const q = clamp(i + j, 0, n - 1), e = Math.exp(-j * j / 9); t += raw[q] * e; w += e; } sm[i] = Math.max(t / w, raw[i] - .04); }
  TOW.end = L + 8; TOW.topY = towG(TOW.end) + 2.45; TOW.solid = []; const N = Math.max(2, Math.round((L - 16) / 30));
  TOW.posts = Array.from({length:N + 1}, (_, i) => { const s = 3 + (L - 14) * i / N, e = hash(i * 3.7, 9.1), q = towP(s, TOW.ret - .42), g = heightAt(q[0], q[1]); TOW.solid.push([s, q[0], q[1], .13]); return {s, e, g, bike:i % 3 === 1, r:i % 3 === 1 ? .33 : .27, y:g + 2.75 + e * .25}; });
  for(const [ds, d] of [[8, 1], [8, -3], [5.4, -.9], [5.4, .75]]){ const q = towP(L + ds, d); TOW.solid.push([L + ds, q[0], q[1], .12]); }
  const G = [BUS.toW(1.42, 1.005, -5.8), BUS.toW(.86, .875, -5.8)]; TOW.guide = G; TOW.wheel = [BUS.toW(1.16, .92, -.02), BUS.toW(.96, .865, 0)];
  TOW.kn = [towAt(TOW.wheel[0][0], TOW.wheel[0][2]), towAt(G[0][0], G[0][2]), [0, 0]]; { const a = BUS.toW(1.2, 0, -1.1); TOW.from = towAt(a[0], a[2])[0]; }      // from: as near the wheel as he can have hold of it
}
const towLine = s => { const K = TOW.kn; return s >= 0 ? 0 : s > K[1][0] ? K[1][1] * s / K[1][0] : mix(K[1][1], K[0][1], clamp((s - K[1][0]) / (K[0][0] - K[1][0]), 0, 1)); };      // how far to the right of the line the pull rope runs at s
const towP = (s, d) => [TOW.ax + TOW.ux * s + TOW.rx * d, TOW.az + TOW.uz * s + TOW.rz * d];
const towAt = (x, z) => { const a = x - TOW.ax, b = z - TOW.az; return [a * TOW.ux + b * TOW.uz, a * TOW.rx + b * TOW.rz]; };
const towNear = p => { const [s, d] = towAt(p[0], p[2]); return s > -4 && s < TOW.L + 12 && Math.abs(d) < 5; };
function towG(s){ const f = clamp(s - TOW.s0, 0, TOW.g.length - 1.001), i = Math.floor(f); return TOW.g[i] + (TOW.g[i + 1] - TOW.g[i]) * (f - i); }
function towRope(x, z){ const [s, d] = towAt(x, z), o = d - towLine(clamp(s, TOW.kn[0][0], TOW.L)); return {s, o, r:Math.hypot(o, Math.max(0, TOW.from - s, s - TOW.L))}; }      // him and the pull rope: how far along it, how far to its right, how far off
function towBase(s){      // the pull rope at s with nobody on it, and how far it gives there (fix: not at the wheel, nor at the post). Below 0 it comes from the wheel and the post by the bus; past the end it's at the wheel up there
  const k = BUS.k, L = TOW.L, K = TOW.kn, G = TOW.guide[0];
  if(s < K[1][0]){ const W = TOW.wheel[0], u = clamp((s - K[0][0]) / (K[1][0] - K[0][0]), 0, 1); return [mix(W[0], G[0], u), mix(W[1], G[1], u), mix(W[2], G[2], u), clamp(Math.min(s - K[0][0], K[1][0] - s) / 2.2, 0, 1)]; }
  let y = towG(s) + mix(.08, TOW.hand, k) + (k > .5 ? .012 * Math.sin(s * 1.3 + clock * 11) : 0); const p = towP(s, 0);
  if(s > L + 1){ const u = clamp((s - L - 1) / (TOW.end - L - 1), 0, 1); y = mix(towG(L + 1) + mix(.25, TOW.hand, k), TOW.topY, u); }
  if(s < 0){ const u = clamp(1 - s / K[1][0], 0, 1), q = towP(0, 0); return [mix(G[0], q[0], u), mix(G[1], y, u) - (1 - k) * .5 * 4 * u * (1 - u), mix(G[2], q[1], u), clamp((s - K[1][0]) / 2.2, 0, 1)]; }
  return [p[0], y, p[1], 1];
}
function towPull(s){      // and as it is: drawn over to him and to the height of his hands where he has hold of it, along the slope as it runs
  const p = towBase(s), t = skier.tow; if(!t || !(t.hold > 0)) return p; const w = t.hold * p[3] * Math.exp(-(((s - t.s) / 3.2) ** 2)); if(w < .002) return p;
  p[1] += (skier.p[1] + TOW.hand - towBase(t.s)[1]) * w; p[0] += TOW.rx * t.sway * w; p[2] += TOW.rz * t.sway * w; return p;
}
function towBack(s){      // the return rope, wheel to wheel, sagging a little
  const P = TOW.posts, G = TOW.guide[1], sag = mix(.55, .24, BUS.k); let a, b; const g = towAt(G[0], G[2]), at = i => { const o = P[i]; return [o.s, TOW.ret, o.y]; };
  if(s <= P[0].s){ a = [g[0], g[1], G[1]]; b = at(0); } else if(s >= P.at(-1).s){ a = at(P.length - 1); b = [TOW.end, TOW.ret, TOW.topY]; } else { const i = Math.min(P.length - 2, Math.floor((s - P[0].s) / (P[1].s - P[0].s))); a = at(i); b = at(i + 1); }
  const u = clamp((s - a[0]) / (b[0] - a[0]), 0, 1), q = towP(s, mix(a[1], b[1], u)); return [q[0], mix(a[2], b[2], u) - sag * 4 * u * (1 - u), q[1]];
}
// What his skis lie on: a plane through the snow under their whole length, both of them, touching it and not in it. -> {n, y}
function skiFit(x, z, yaw){
  const f = [Math.sin(yaw), Math.cos(yaw)], U = [-.82, -.4, 0, .4, .78], hs = []; let m = 0, a = 0, b = 0, uu = 0, u0 = 0; for(const u of U) u0 += u / 5;
  for(const u of U) for(const v of [-.15, .15]){ const h = heightAt(x + f[0] * u + f[1] * v, z + f[1] * u - f[0] * v); hs.push([u, v, h]); m += h / 10; a += (u - u0) * h; uu += (u - u0) ** 2; b += Math.sign(v) * h / 10; }
  a /= uu; b /= .15; const c = m - a * u0; let y = -1e9; for(const [u, v, h] of hs) y = Math.max(y, h - a * u - b * v); return {n:norm([-(a * f[0] + b * f[1]), 1, -(a * f[1] - b * f[0])]), y:mix(c, y, .7)};
}
// Where on the rope he'd take it, standing at x, z: straight across to it, or a step along if the post is in between. null: the bus or its steps are
function towSpot(x, z){
  const R = towRope(x, z), [lx, lz] = BUS.toL(x, z), near = Math.abs(lx) < 6 && lz > -11 && lz < 8;
  for(const e of near ? [0, .9, 1.7, -.9, -1.7] : [0]){ const s = Math.max(TOW.from, R.s + e), side = s < TOW.kn[1][0] + 1.5 || R.o >= 0 ? 1 : -1, p = towP(s, towLine(s) + side * TOW.off); if(!near) return {s, side, p};
    const [qx, qz] = BUS.toL(p[0], p[1]); let ok = true;
    for(let i = 0; i <= 12 && ok; i++){ const u = i / 12, ax = mix(lx, qx, u), az = mix(lz, qz, u), in_ = (B, g) => ax > B[0] - g && ax < B[2] + g && az > B[1] - g && az < B[3] + g; ok = ![0, 2, 3, 4].some(j => in_(BUS_SOLID[j], i < 3 ? 0 : .14)) && Math.hypot(ax - 1.14, az + 5.83) > .36; }
    if(ok) return {s, side, p}; }
  return null;
}
function towGrab(){      // takes hold: over to it and round to face up, the slack comes up, then it pulls
  const k = skier, P = towSpot(k.p[0], k.p[2]); if(!P) return; const far = Math.hypot(k.p[0] - P.p[0], k.p[2] - P.p[1]), da = Math.abs(Math.atan2(Math.sin(TOW.yaw - k.yaw), Math.cos(TOW.yaw - k.yaw))), v = clamp(k.v[0] * TOW.ux + k.v[2] * TOW.uz, -5, TOW.v);
  k.tow = {mode:'on', s:P.s, side:P.side, e:[k.p[0] - P.p[0], k.p[2] - P.p[1]], dy:0, v, t:0, on:clamp(.45 + .3 * far + .22 * da, .6, 1.7), hold:0, sway:0, off:0, yaw0:k.yaw, wait:false};
  k.edge = 0; k.tuck = 0; k.brake = 0; k.air = 0; k.lean = 0; k.sideOn = false; k.skid = 0; k.spin = 0; k.carve = 0; k.crouch = 0; k.pop = -1; k.grind = null; k.push = 0; TOW.look = [0, 0]; TOW.push = 0; TOW.want = -99; BUS.lock = clock + .35; TOW.cam = null;
  k.tow.dy = k.p[1] - skiFit(k.p[0], k.p[2], k.yaw).y; if(!BUS.said.ride){ BUS.said.ride = true; toast = {text:TOUCH ? 'Drag to look around.' : 'Drag to look around. Steer hard, or F, to let go.', until:clock + 3.6}; }
}
// Letting go: he glides on up beside the rope, losing way, and swings round to his side till he looks down the hill, on the packed lane beside the rope and
// out of its way (on the left either between the rope and its posts, or outside them): from there he can ski on down it, or off it where a run is near. The
// turn begins so that he comes out there however fast he came; the first way that's clear of posts and trees is taken. By the bus
// (low), where the two ropes come down together, it's always the open side
const offAt = (o, t) => { const u = clamp(t / o.dur, 0, 1); return [mix(o.v0, o.v1, 1 - (1 - u) ** 2), o.yaw0 + o.turn * smooth(o.from, 1, u)]; };
function offRun(o, x, z, end){      // goes through it ahead of time -> [metres to the right of the rope at the end, the least room on the way]
  let room = 9; const h = .05, look = (px, pz) => { for(const q of TOW.solid) room = Math.min(room, Math.hypot(q[1] - px, q[2] - pz) - q[3] - .45); for(const q of hitList(px, pz)) room = Math.min(room, Math.hypot(q.x - px, q.z - pz) - q.r - .5);
    const [lx, lz] = BUS.toL(px, pz); if(Math.abs(lx) < 6 && lz > -11 && lz < 10) for(const B of BUS_SOLID) room = Math.min(room, Math.hypot(lx - clamp(lx, B[0], B[2]), lz - clamp(lz, B[1], B[3])) - .45, Math.hypot(lx - 1.14, lz + 5.83) - .6); };
  let a = o.yaw0; for(let t = 0; t < o.dur; t += h){ const [v, y] = offAt(o, t); a = y; x += Math.sin(a) * v * h; z += Math.cos(a) * v * h; if(end) look(x, z); }
  if(end) for(let i = 1; i < 6; i++) look(x + Math.sin(a) * i * .5, z + Math.cos(a) * i * .5); return [towRope(x, z).o, room];
}
function towLetGo(to){      // to: 1 off to the right, -1 to the left, 0 whichever side he's on; 'top': off at the top, round to the runs
  const k = skier, T = k.tow; if(!T || T.mode !== 'on') return; const low = T.s < 8, side = to === 'top' || low ? 1 : to || T.side, top = to === 'top'; TOW.free = clock; BUS.lock = clock + .35; let best = null, bs = -1e9;
  const base = {yaw0:k.yaw, v0:T.v, v1:top ? 4 : 2.4}, h = busHill().top, a = towP(TOW.L + 4, 2.6), w = Math.atan2(h[0] - a[0], -h[1] - a[1]) - k.yaw, round = Math.atan2(Math.sin(w), Math.cos(w));
  const ways = top ? [[1, round, 0]] : (low ? [1] : [side, -side]).flatMap(sd => sd > 0 ? [[1, 3.14, 1.5], [1, 3, 2], [1, 2.8, 2.5]] : [[-1, 3.14, 1.25], [-1, 3, 3.25], [-1, 2.8, 1.4]]);
  find: for(const [sd, tn, out] of ways) for(const dur of top ? [1.15, 1.35, .95, 1.6] : [2, 1.7, 2.3, 1.4, 2.7]){
    const o = {...base, dur, turn:top ? tn : -sd * tn, from:0}; if(!top){ let lo = 0, hi = .8; for(let i = 0; i < 7; i++){ o.from = (lo + hi) / 2; if(offRun(o, k.p[0], k.p[2])[0] * sd > out) lo = o.from; else hi = o.from; } }      // (a later turn: less far out)
    const room = offRun(o, k.p[0], k.p[2], true)[1], s = Math.min(room, .15) - (sd === side ? 0 : .5) - .001 * Math.abs(dur - 2); if(s > bs){ bs = s; best = o; } if(room > .15) break find; }
  k.tow = {...T, ...best, mode:'off', t:0, hold0:T.hold}; const tn = best.turn;
  TOW.cam = {t:0, D:best.dur * (top ? 1 : 1.1) + .35, g:top || tn > 0 ? tn : tn + 2 * Math.PI, a:0, b:0, lift:!top && tn > 0 ? .85 : 0, out:0};      // (busCam: off to the right the camera goes round him on the right, the far side from the ropes; to the left, between the two ropes, over the low one)
}
function towStep(dt){
  const k = skier, T = k.tow; k.air = 0; k.down = 0; k.brake = 0; k.tuck *= Math.exp(-dt * 6); k.lean *= Math.exp(-dt * 6); if(T.wait){ k.v = [0, 0, 0]; return; } T.t += dt;
  const lie = (x, z, y0) => { const S = skiFit(x, z, k.yaw), g0 = k.p[1]; k.un = norm(add(k.un || S.n, mul(sub(S.n, k.un || S.n), Math.min(1, dt * 40)))); T.dy *= Math.exp(-dt * 9); k.p = [x, S.y + T.dy, z]; return (k.p[1] - g0) / dt; };      // his skis and he follow the snow all the way: k.un is what skierBasis stands him on, and skiStep, which keeps it up elsewhere, doesn't run here
  if(T.mode === 'on'){
    const L = TOW.L, u = clamp(T.t / T.on, 0, 1), at = smooth(0, 1, u), want = Math.min(TOW.v * BUS.k, Math.sqrt(49 + 10 * Math.max(0, L - T.s)));      // (he lets it run through his gloves over the last few metres, to get off at an easy speed)
    T.v += clamp(want - T.v, -10 * dt, 3.9 * smooth(.35, 1.25, u + Math.max(0, T.t - T.on)) * dt); T.s = Math.max(TOW.from, T.s + T.v * dt); T.hold = smooth(.45, 1, u);
    const w = smooth(1, 3, T.t); T.off += ((FADE.s ? 0 : input.steer) * .3 - T.off) * Math.min(1, dt * 4); T.sway = w * (.07 * Math.sin(T.s * .21) + .03 * Math.sin(T.s * .55 + 1)) * smooth(0, 6, T.s);
    const p = towP(T.s, towLine(T.s) + T.side * TOW.off + T.off * .5 + T.sway), da = Math.atan2(Math.sin(TOW.yaw - T.yaw0), Math.cos(TOW.yaw - T.yaw0)); k.yaw = T.yaw0 + da * at + at * (-.16 * T.off + .03 * Math.cos(T.s * .21));
    const vy = lie(p[0] + T.e[0] * (1 - at), p[1] + T.e[1] * (1 - at)); k.v = [TOW.ux * T.v, clamp(vy, -9, 9), TOW.uz * T.v]; k.edge += (-T.off * .45 - .05 * w * Math.sin(T.s * .21) - k.edge) * Math.min(1, dt * 5);
    TOW.push = !FADE.s && Math.abs(input.steer) > .8 && T.t > .8 ? TOW.push + dt : 0; if(TOW.push > .5) towLetGo(Math.sign(input.steer)); else if(T.s >= L) towLetGo('top');
    return; }
  const u = clamp(T.t / T.dur, 0, 1), [v, yaw] = offAt(T, T.t); T.v = v; T.hold = T.hold0 * (1 - smooth(0, .3, T.t)); k.yaw = yaw; const sw = Math.sin(clamp((u - T.from) / (1 - T.from), 0, 1) * Math.PI); k.edge += (Math.sign(T.turn) * .32 * sw - k.edge) * Math.min(1, dt * 6); k.skid = .55 * sw * smooth(2, 6, v);
  const f = [Math.sin(yaw), Math.cos(yaw)], p = [k.p[0] + f[0] * v * dt, 0, k.p[2] + f[1] * v * dt]; k.v = [f[0] * v, 0, f[1] * v]; towSolid(p, k.v, .4, 1); k.v[1] = clamp(lie(p[0], p[2]), -9, 9); T.s = towAt(p[0], p[2])[0];
  if(u >= 1){ k.tow = null; k.last = null; k.stall = 0; k.skid = 0; }
}
// Both hands on the rope at his side: the far shoulder comes round to it and that hand goes in front, the near one behind it. Where the rope is comes
// from the rope itself (towPull), seen from the way he stands on the slope
function towPose(A){
  const T = skier.tow, m = FOOT, Z = SKIANIM, c = SKIRIG.clips.ski, rg = m.rig; if(!T || !(T.hold > 0)) return A; Z.key = '';      // worked out afresh every time he's on it
  const w = T.hold, sd = T.side, ch = rg.bones.indexOf('chest') * 4, {R, U, F} = skierBasis(), O = madd(skier.p, U, SKIHILL_ON ? .06 : .035), s = towAt(skier.p[0], skier.p[2])[0];
  const a = .75 * w * Math.asin(clamp(F[1], -1, 1)), ca = Math.cos(a), sa = Math.sin(a), pv = rg.bones.indexOf('pelvis') * 4, [, py, pz] = A.p;      // his skis lie along the slope, but he stands nearly upright on them, from the ankles, as one does being pulled up a hill: the legs then go back on the skis
  A.q.set(qmul(qaxis([1, 0, 0], a), Array.from(A.q.subarray(pv, pv + 4))), pv); A.p[1] = py * ca - pz * sa; A.p[2] = py * sa + pz * ca; for(const i of [0, 1]) limbIK(rg, A, Z.O, i, c.ch[i], c.off[i]);
  const q = qmul(qmul(qaxis([0, 1, 0], .62 * sd * w), qaxis([1, 0, 0], -.1 * w)), Array.from(A.q.subarray(ch, ch + 4))); A.q.set(q, ch); const h = rg.bones.indexOf('head') * 4, hq = qmul(qaxis([0, 1, 0], -.5 * sd * w), Array.from(A.q.subarray(h, h + 4))); A.q.set(hq, h);
  for(const [i, z] of sd > 0 ? [[2, .16], [3, .43]] : [[2, .43], [3, .16]]){ const o = i * 3, r = sub(towPull(s + z), O), to = [clamp(dot(r, R), -.45, .45), clamp(dot(r, U), .6, 1.2), dot(r, F)]; for(let j = 0; j < 3; j++) Z.O.tp[o + j] = mix(Z.O.tp[o + j], to[j], w); limbIK(rg, A, Z.O, i, c.ch[i], c.off[i]); }
  return A;
}

// ---- A dip to black and back, for anything that moves him in between: fadeThrough({out, back, mid, hold, go}). Dark over `out` s; then mid() with nothing
// to be seen; it stays dark while hold(seconds) says so; then go(), and light again over `back` s. One at a time (false: one is on already). It runs on the
// frames, so a hidden tab only stops it for as long, the map doesn't, and going back to the cabin ends it there and then. The sound dips with it
const FADE = {s:0, o:0, t:0, n:0, at:0, el:null, job:null};
function fadeThrough(job){
  if(FADE.s) return false; if(!FADE.el){ FADE.el = document.body.appendChild(document.createElement('div')); FADE.el.style.cssText = 'position:fixed;inset:0;z-index:19;background:#000;pointer-events:none;opacity:0;display:none'; }
  FADE.job = {out:.4, back:.5, ...job}; FADE.s = 1; FADE.at = performance.now(); return true;
}
function fadeOff(){ if(!FADE.s) return; const J = FADE.job; FADE.s = 0; FADE.o = 0; FADE.job = null; fadeShow(); J.off?.(); }
function fadeShow(){ const e = FADE.el.style, o = FADE.o; e.opacity = o * o * (3 - 2 * o); e.display = o > 0 ? 'block' : 'none'; if(master && !muted) master.gain.setTargetAtTime(.9 * (1 - .9 * o), ears.currentTime, .04); }
function fadeTick(){      // every frame, whatever else is going on
  if(!FADE.s) return; const now = performance.now(), dt = Math.min(.1, (now - FADE.at) / 1000), J = FADE.job, call = f => { try { f?.(); } catch(e){ console.warn('fade', e); } }; FADE.at = now; if(away && !BUS.room){ fadeOff(); return; }
  if(FADE.s === 1){ FADE.o = Math.min(1, FADE.o + dt / J.out); if(FADE.o >= 1){ FADE.s = 2; FADE.t = 0; FADE.n = 0; call(J.mid); } }
  else if(FADE.s === 2){ FADE.t += dt; if(++FADE.n > 2 && !(J.hold && J.hold(FADE.t))){ FADE.s = 3; call(J.go); } }      // (a frame or two drawn there first)
  else { FADE.o = Math.max(0, FADE.o - dt / J.back); if(FADE.o <= 0){ FADE.s = 0; FADE.job = null; } }
  if(FADE.el) fadeShow();
}
// Skipping the ride up: Space, the round SKIP button, or the pad's jump button, once he has hold. Dark, and he's at the top just as the rope brings him
// there, still holding it; it stays dark till the ground up there is made, and as it lifts he lets go as always
const canSkip = () => { const T = skier.tow; return !!T && T.mode === 'on' && T.hold > .9 && T.s < TOW.L - 25 && !FADE.s && running && !asking && !mapOpen && !fall; };
function towSkip(){ return canSkip() && fadeThrough({mid:towTop, hold:t => t < 1 && budget <= 0, go:() => { if(skier.tow) skier.tow.wait = false; }, off:() => { if(skier.tow) skier.tow.wait = false; }}); }
function towTop(){
  const k = skier, T = k.tow; if(!T || T.mode !== 'on') return; Object.assign(T, {s:TOW.L - .001, v:7, t:60, on:.6, e:[0, 0], dy:0, off:0, hold:1}); k.un = null; k.edge = 0; k.lean = 0; TOW.push = 0; towStep(1e-6); T.s = TOW.L; T.wait = true; k.v = [0, 0, 0];
  k.last = null; k.phase = 0; followMarks(k.p[0], k.p[2]); spray.length = 0; TOW.look = [0, 0]; TOW.drag = null; busCam(0, true);
}
addEventListener('keydown', e => { if(e.code !== 'Space' || !skier.tow) return; e.preventDefault(); keys.delete('Space'); if(!e.repeat) towSkip(); });      // (not a brake or a jump, here or when he gets there with it still held)
const skipPad = document.createElement('div'); skipPad.className = 'pad off'; skipPad.id = 'skippad'; skipPad.innerHTML = '<button aria-label="Skip to the top">SKIP</button>'; if(SKIBUS_ON) document.body.append(skipPad);
{ const css = document.createElement('style'); css.textContent = '#skippad { right: 18px; bottom: 108px; } #skippad button { width: 64px; height: 64px; font-size: 13px; } #skippad.off { display: none; }'; document.head.append(css); }
function skipPress(e){ if(!skier.tow) return; e.preventDefault(); towSkip(); } skipPad.firstChild.addEventListener('pointerdown', skipPress);
function skipTick(){      // once a frame: the button (JUMP's own, #jumppad, reading SKIP while he's on the rope; without one, ours in its place), the pad, and the one line about it
  const T = skier.tow, on = canSkip(), g = navigator.getGamepads?.()[0], b = PAD_JUMP.some(i => g?.buttons[i]?.pressed), J = TOW.jump ??= document.getElementById('jumppad'); if(J && !J.dataset.skip){ J.dataset.skip = 1; J.firstElementChild.addEventListener('pointerdown', skipPress); }
  const P = J || skipPad; if((T || P === skipPad) && on === P.classList.contains('off')) P.classList.toggle('off', !on); if(T && J && J.firstElementChild.textContent !== 'SKIP'){ J.firstElementChild.textContent = 'SKIP'; J.firstElementChild.setAttribute('aria-label', 'Skip to the top'); }
  if(b && !TOW.skipPad && on) towSkip(); TOW.skipPad = b;
  if(on && !BUS.said.skip && T.t > 4){ BUS.said.skip = true; toast = {text:TOUCH ? 'SKIP: straight to the top.' : 'Space: skip to the top.', until:clock + 4}; }
}
const PAD_JUMP = [2, 5];      // the pad's buttons for a jump on skis (X and the right shoulder): on the rope they skip

// ---- Going in at the door. The page round the ride shows the bus's inside (S/ski2/BUS_PAGE.md): {snowmobile:'inside', bus:true} from it says it can. Then the
// door goes in: dark, {snowmobile:'bus', on, warm, look} to the page, {snowmobile:'busin'} from it (the ride holds still from there), and {snowmobile:'busback', on, warm}
// when he comes out. No answer in 2.5 s: he's back at the door, and starts the bus from outside, as he does with no page round the ride
const busInside = () => FRAMED && BUS.page;
function busGoIn(){
  const k = skier; if(BUS.room || FADE.s) return; k.v = [0, 0, 0]; BUS.room = {p:k.p.slice(), ok:false, at:0};
  fadeThrough({back:.4, mid:() => { BUS.room.at = performance.now(); closeMap(); closeAsk(); window.parent.postMessage({snowmobile:'bus', on:BUS.on, warm:BUS.warm, look:TOD.look}, location.origin); },
    hold:() => { if(BUS.room && !BUS.room.ok && performance.now() - BUS.room.at > 2500){ console.warn('no answer to bus'); BUS.page = false; toast = {text:"The door's stuck.", until:clock + 3}; busOut(BUS.on, BUS.warm); } return !!BUS.room; }, off:() => { BUS.room = null; }});
}
function busOut(on, warm){      // at the door again, facing out, the engine as he left it
  const was = BUS.on; BUS.room = null; away = false; running = true; startBox.hidden = true; keys.clear(); if(ears) ears.resume(); BUS.crank = 0; BUS.on = on; BUS.warm = warm || on; try { on ? sessionStorage.setItem('ride.bus', '1') : sessionStorage.removeItem('ride.bus'); } catch {}
  if(!on){ BUS.k = 0; BUS.flap = 0; BUS.puffs.length = 0; } else if(!was){ BUS.k = .5; BUS.flap = 1; busPuff(9, 1.4); }
  const q = BUS.toW(-.45, 0, -.4), yaw = BUS.yaw + Math.PI, m = skier.mode; skiPlace(q[0], q[2], yaw); skier.on = true; skier.mode = m === 'ski' ? 'walk' : m; BUS.in = true; brFoot = true; skier.p[1] = heightAt(q[0], q[2]); brFoot = false; BUS.lock = clock + .8; busCam(0, true);
}
addEventListener('message', e => { if(!SKIBUS_ON || e.origin !== location.origin || e.source !== window.parent) return; const d = e.data, m = d?.snowmobile, R = BUS.room;
  if(m === 'inside') BUS.page = d.bus === true;
  else if(m === 'busin' && R && !R.dale && !R.ok && R.at){ R.ok = true; R.since = performance.now(); running = false; away = true; keys.clear(); for(const k in touch) touch[k] = 0; if(ears) ears.suspend(); }
  else if(m === 'busback' && R && !R.dale && R.at) busOut(d.on === true, d.warm === true);
  else if(m === 'resume' && R){ BUS.room = null; fadeOff(); } });      // (the page put the whole ride away meanwhile)
addEventListener('pointerdown', () => { const R = BUS.room; if(R?.ok && performance.now() - R.since > 3000) R.out ? R.out() : busOut(BUS.on, BUS.warm); }, true);      // the page's inside lies over the ride: a press that gets here means it never showed

// ---- The engine: it turns over, nearly catches, and goes on the third try (warm, on the first). Shut off, the rope runs down and lies still
const CRANK = {cold:[[.1, 1.15], [1.75, 3.05], [3.7, 4.75]], warm:[[.1, .85]]};      // when the starter turns, s from the press
function busStart(){ if(BUS.on || BUS.crank) return; BUS.crank = 1e-6; BUS.tries = BUS.warm ? CRANK.warm : CRANK.cold; BUS.cue = 0; busPlay('bus-start', BUS.warm ? .85 : 0); }
function busStop(){ BUS.on = false; BUS.crank = 0; try { sessionStorage.removeItem('ride.bus'); } catch {} busPlay('bus-stop'); toast = {text:'Quiet again.', until:clock + 2}; busPuff(3, .8); }
function busEngine(dt){
  if(BUS.crank){ const t = BUS.crank += dt, C = BUS.tries, end = C.at(-1)[1], turning = C.some(([a, b]) => t > a && t < b);
    BUS.turn += turning ? dt * 2.4 : 0; BUS.flap = turning ? .12 + .12 * Math.abs(Math.sin(t * 17)) : BUS.flap * Math.exp(-dt * 6);
    if(C.length > 1 && BUS.cue < 1 && t > C[1][1] - .25){ BUS.cue = 1; busPuff(5, 1.1); BUS.flap = 1; toast = {text:'Come on...', until:clock + 1.6}; }      // it coughs, and dies
    if(t >= end){ BUS.crank = 0; BUS.on = BUS.warm = true; busPuff(9, 1.5); toast = {text:'There we go.', until:clock + 2.5}; try { sessionStorage.setItem('ride.bus', '1'); } catch {} } }
  const w = BUS.on ? 1 : 0; BUS.k = clamp(BUS.k + clamp(w - BUS.k, -dt / 1.6, dt / 1.4), 0, 1); BUS.run = (BUS.run + dt * TOW.v * BUS.k ** 2) % 7200; BUS.turn = (BUS.turn + dt * TOW.v * BUS.k ** 2 / .29) % (Math.PI * 200);
  if(BUS.on) BUS.flap += (1.12 + .2 * Math.sin(clock * 21) * Math.sin(clock * 7.3) - BUS.flap) * Math.min(1, dt * 14); else if(!BUS.crank) BUS.flap *= Math.exp(-dt * 9);
  if(BUS.on && clock > BUS.puffAt){ BUS.puffAt = clock + .2 + Math.random() * .12; busPuff(1, 1); }
  for(let i = BUS.puffs.length - 1; i >= 0; i--){ const o = BUS.puffs[i]; o.t += dt; if(o.t > o.life){ BUS.puffs.splice(i, 1); continue; } const e = Math.exp(-dt * .9); o.v = [mix(.75, o.v[0], e), mix(.42, o.v[1], e), mix(.3, o.v[2], e)]; o.p = madd(o.p, o.v, dt); }
}
function busPuff(n, k){ for(let i = 0; i < n && BUS.puffs.length < 34; i++) BUS.puffs.push({p:BUS.toW(-1.39 + (Math.random() - .5) * .08, 3.5 + i * .05, 1.47), v:[(Math.random() - .5) * .3, 1.5 * k + Math.random() * .5, (Math.random() - .5) * .3], t:0, life:2.6 + Math.random() * 1.4, r:.13 + Math.random() * .05, k:Math.min(1, .75 + .2 * k)}); }
// Its sounds, if they're there (BUS_SOUNDS): heard from where he is. bus-start: the whole cold start, 4.75 s to where it catches (warm: from .85 s before that)
function busPlay(n, tail){ if(!SND[n] || !ears) return; const v = busEar(); if(tail){ const s = ears.createBufferSource(), g = ears.createGain(); s.buffer = SND[n].buf; g.gain.value = v * SND[n].vol; s.connect(g); g.connect(master); s.start(0, Math.max(0, 4.75 - tail)); } else playOnce(n, v); }
function busEar(){ const p = skier.on ? skier.p : sled.p; return 1 / (1 + (Math.hypot(p[0] - BUS.x, p[2] - BUS.z) / 9) ** 2); }
function busSound(near){
  if(!ears || !SNDINFO || near > 260) return; wantSounds(BUS_SOUNDS, () => { for(const n of ['bus-idle', 'rope']) if(SND[n]) BUS.sound[n] = soundLoop(n); });
  const t = ears.currentTime, a = BUS.sound['bus-idle'], b = BUS.sound.rope; if(a) a.g.gain.setTargetAtTime(BUS.on ? SND['bus-idle'].vol * busEar() : 0, t, .15); if(b) b.g.gain.setTargetAtTime(skier.tow ? SND.rope.vol * BUS.k * skier.tow.hold : 0, t, .2);
}

// ---- What one press does here, or null: nothing of the bus's (then it's the sled's, as everywhere). btn: the round button; hint: the line; no btn: nothing to press for
const BUSACT = {none:{}, letgo:{btn:'LET GO', hint:'F: let go', aria:'Let go of the rope'}, grab:{btn:'GRAB', hint:'F: grab the rope', aria:'Grab the rope'}, near:{btn:'GRAB', hint:'F: grab the rope', aria:'Grab the rope'}, far:{}, round:{}, still:{btn:'GRAB', hint:'', aria:'Grab the rope'}, boots:{},
  go:{btn:'GO IN', hint:'F: go in', aria:'Go into the bus'}, start:{btn:'START', hint:'F: start the bus', aria:'Start the bus'}, stop:{btn:'SHUT OFF', hint:'F: shut it off', aria:'Shut the bus off'},
  wear:{btn:'SKIS ON', hint:'F: skis on', aria:'Put the skis on'}, off:{btn:'SKIS OFF', hint:'F: skis off', aria:'Take the skis off'}};
for(const k in BUSACT){ const a = BUSACT[k]; a.id = k; a.btn ??= ''; a.hint ??= ''; }
function busAct(){ { const a = daleAct(); if(a) return a; }
  if(!BUS.ok || SUMMER || !running) return null; const A = BUSACT, k = skier; if(BUS.room) return A.none; if(k.on && k.tow) return FADE.s ? A.none : k.tow.mode === 'on' && clock > BUS.lock ? A.letgo : A.none; if(!k.on || k.climb) return null;
  const [lx, lz] = BUS.toL(k.p[0], k.p[2]), R = towRope(k.p[0], k.p[2]), ski = k.mode === 'ski', here = Math.abs(lx) < 6 && lz > -9 && lz < 6, by = R.s < TOW.L - 5 && R.s > TOW.from - 9 && R.r < 9; if(!here && !by && !BUS.in) return null;
  if(k.down > 0) return ski && by && R.r < 4.5 ? A.near : null; if(clock < BUS.lock || pick.name || putq.name || BUS.wear) return A.none; const sp = Math.hypot(k.v[0], k.v[2]), slow = sp < 2.6, have = hasItem('skis');
  if(BUS.in) return lz < -1.7 || !slow || BUS.crank ? A.none : busInside() ? A.go : !BUS.on ? A.start : lx > -.3 || BUS.said.start && clock - BUS.said.start > 6 ? A.stop : A.none;      // up on the landing there's only the door (or, with no page to show the inside, the starter beside it)
  const ds = nearRide() ? Math.hypot(k.p[0] - sled.p[0], k.p[2] - sled.p[2]) : 1e9, f = Math.hypot(lx - BUS_FOOT[0], lz - BUS_FOOT[1]);
  if(f < 1.5 && f < ds && slow && f < R.r && (have || !itemAway('skis'))) return ski ? A.off : A.wear;      // at the foot of the steps, where they stand
  if(!by) return null; const mine = R.r < 1.6 || R.r < ds;
  if(ski){ if(!mine) return null; if(BUS.k < .6) return R.r < 4.5 ? A.still : null; if(R.r > 4.5) return ds > 1e8 ? A.far : null; if(R.r > TOW.reach || sp >= 14 || k.p[1] - heightAt(k.p[0], k.p[2]) > .7) return A.near; return towSpot(k.p[0], k.p[2]) ? A.grab : A.round; }
  return R.r < 2.2 && R.r < ds ? have && slow ? A.wear : A.boots : null;
}
function busDo(id){
  if(id === 'none') return; if(id === 'dale'){ daleGoIn(); return; } BUS.lock = clock + .35; const stop = () => { skier.v = [0, 0, 0]; }, say = text => { toast = {text, until:clock + 2.6}; };      // (he stops for it: a press on the walk up counts)
  if(id === 'letgo') towLetGo(0); else if(id === 'grab') towGrab(); else if(id === 'go'){ stop(); busGoIn(); } else if(id === 'start'){ stop(); BUS.said.start = clock; busStart(); } else if(id === 'stop'){ stop(); busStop(); }
  else if(id === 'wear'){ stop(); if(hasItem('skis')) wearGear('skis'); else { SKISPOT.refused = false; BUS.wear = clock; pickUp(SKISPOT); } }      // his again: on they go as soon as he has them
  else if(id === 'off'){ stop(); if(Math.hypot(sled.p[0] - BUS.x, sled.p[2] - BUS.z) > 60) wearGear(null); else skisBack(); }      // back in the snow by the steps; far from the sled he keeps them with him
  else if(id === 'near' || id === 'far') TOW.want = clock + Math.max(0, skier.down); else if(id === 'round') say("The rope's on the other side."); else if(id === 'still') say(BUS_STILL); else if(id === 'boots') say(itemAway('skis') ? 'Skis first.' : BUS_BOOTS);
}
const BUS_STILL = "The bus isn't running.", BUS_BOOTS = "Skis first. They're by the steps.";      // (short enough for a phone)
function busSay(key, text, again){ if(clock - (BUS.said[key] ?? -99) < again) return; BUS.said[key] = clock; toast = {text, until:clock + 3}; }
function busTick(dt){      // every frame he's out there and not falling off something
  if(!SKIBUS_ON || !busSetup()) return; const k = skier, p = k.on ? k.p : sled.p, near = Math.hypot(p[0] - BUS.x, p[2] - BUS.z);
  if(!k.on || k.mode !== 'ski') k.tow = null; skipTick(); if(!BUS.load && near < 750){ BUS.load = true; busLoad().catch(e => console.warn('bus model', e)); }
  if(SUMMER) return; if(near < 120 && !SKILOAD){ SKILOAD = true; if(!FOOT) loadFoot().catch(skiFallback); if(!SKIRIG) loadRig('models/skis_rig.glb?v=04933ec3').then(m => { SKIRIG = SKIRIG || m; }, skiFallback); }      // on his feet before he's at the door
  if(BUS.place) busPut(); busEngine(dt); busSound(near);
  if(BUS.wear){ if(hasItem('skis')){ BUS.wear = 0; if(k.on) wearGear('skis'); } else if(!pick.name || clock - BUS.wear > 4) BUS.wear = 0; }
  if(k.on && k.tow) return; const R = towRope(p[0], p[2]), v = k.on ? k.v : sled.v, sp = Math.hypot(v[0], v[2]), by = R.s > TOW.from - .5 && R.s < 40 && R.r < 1.3 && !BUS.in;
  if(TOW.want > -90){ const a = busAct(); if(a === BUSACT.grab){ towGrab(); return; } if(clock - TOW.want > 1.3){ TOW.want = -99; if(a === BUSACT.near || a === BUSACT.far) toast = {text:sp >= 14 ? 'Too fast to grab it.' : 'A bit closer to the rope.', until:clock + 2.6}; } }      // pressed a moment early: he takes hold as he gets there
  if(R.r > 2.2) TOW.free = -99;
  if(k.on && k.mode === 'ski'){      // on his skis against it, still pushing on up: he takes hold
    TOW.wait = by && BUS.k > .9 && R.r < .95 && input.throttle > .5 && Math.abs(input.steer) < .5 && sp < 4.5 && Math.cos(k.yaw - TOW.yaw) > .6 && clock - TOW.free > 5 ? (TOW.wait || 0) + dt : 0; if(TOW.wait > .4){ TOW.wait = 0; towGrab(); return; }
    if(by && BUS.k < .1 && !BUS.crank && sp < 2) busSay('still', BUS_STILL, 25); }
  else if(by && R.r < .9 && sp < 3){ if(!k.on) busSay('sled', "That's for skis, not the sled.", 40); else if(BUS.k > .5) busSay('boots', itemAway('skis') ? 'Skis first.' : BUS_BOOTS, 40); }
}
// The debug menu's two places
const busTP = where => () => { BUS.place = {where, t:0}; const H = busHill(), b = H.bus.at, m = [b[0] + 2, b[1] - 17.5]; return [m, [-1, 0], [m[0], m[1] + 2, -1, 0]]; };
function busPut(){
  const w = BUS.place.where; BUS.place = null; if(!skier.on || !BUS.ok) return; if(!hasItem('skis')) giveItem('skis'); gearOn(w === 'door' ? 'walk' : 'ski');
  const q = w === 'door' ? BUS.toW(-.6, BUS_DECK, -.5) : (([x, z]) => [x, 0, z])(towP(1, 1.1)), yaw = w === 'door' ? BUS.yaw + Math.PI : TOW.yaw; if(w !== 'door'){ BUS.on = BUS.warm = true; BUS.k = 1; }
  skiPlace(q[0], q[2], yaw); BUS.in = w === 'door'; brFoot = true; skier.p[1] = heightAt(q[0], q[2]); brFoot = false; BUS.camP = null; const f = [Math.sin(yaw), 0, Math.cos(yaw)]; cam.p = add(skier.p, add(mul(f, -4.6), [0, 1.9, 0])); cam.look = add(skier.p, [0, .7, 0]);
}
// The camera on the landing (never inside the bus: it stays out over the steps, whichever way he faces) and on the tow, where he can look around
// After he has let go it stays with him till it's behind him again and clear of the ropes (TOW.cam), and then hands over to the skiing camera
function busCam(dt, snap){      // snap: there at once
  if(snap) BUS.camP = null; const k = skier, T = k.tow; if(TOW.cam && (snap || !k.on || k.mode !== 'ski' || fall || T?.mode === 'on')) TOW.cam = null;
  const S = TOW.cam, on = BUS.ok && k.on && !fall && (T || S || BUS.in); if(!on){ BUS.camP = null; return; }
  if(!BUS.camP){ BUS.camP = cam.p.slice(); BUS.camL = cam.look.slice(); } const K = snap ? 1 : 1 - Math.exp(-dt * (T || S ? 7 : 4)); let a, back, up, pitch = 0, low = -1e9;
  if(T || S){ const now = performance.now(), pad = T && navigator.getGamepads?.()[0], L = TOW.look, ax = pad?.axes[2] || 0, ay = pad?.axes[3] || 0; if(Math.hypot(ax, ay) > .2){ L[0] -= ax * dt * 2.4; L[1] = clamp(L[1] + ay * dt * 1.2, -.35, .7); TOW.lookAt = now; }
    if(!TOW.drag && (!T || now - TOW.lookAt > 2200)){ const e = Math.exp(-dt * 1.6); L[0] = Math.atan2(Math.sin(L[0]), Math.cos(L[0])) * e; L[1] *= e; } a = TOW.yaw + L[0]; pitch = L[1]; back = 4.6; up = 1.9; if(S) a += towCam(S, T, dt); if(S) up += S.up; }
  else { const h = Math.atan2(Math.sin(k.yaw - BUS.yaw), Math.cos(k.yaw - BUS.yaw)); a = BUS.yaw + clamp(h, -.95, .95); back = 3.9; up = 1.75; }
  const f = [Math.sin(a), 0, Math.cos(a)], want = add(k.p, add(mul(f, -back * Math.cos(pitch)), [0, up + back * Math.sin(pitch), 0])), look = add(add(k.p, mul(f, 1.5)), [0, .85, 0]); if(S) want[1] = Math.max(want[1], heightAt(want[0], want[2]) + 1.45 + S.up);
  BUS.camP = add(BUS.camP, mul(sub(want, BUS.camP), K)); if((T || S) && !snap){ const v = mul(k.v, dt); BUS.camP = add(BUS.camP, mul(v, 1 - K)); BUS.camL = add(BUS.camL, mul(v, Math.exp(-dt * 8))); }      // carried along with him: no lag at speed
  BUS.camL = add(BUS.camL, mul(sub(look, BUS.camL), snap ? 1 : 1 - Math.exp(-dt * 8))); BUS.raw = !BUS.in; const g = heightAt(BUS.camP[0], BUS.camP[2]) + 1.2; BUS.raw = false; if((T || S) && BUS.camP[1] < g) BUS.camP[1] = g;
  const w = S ? smooth(0, 1, S.out) : 0; cam.p = add(BUS.camP, mul(sub(cam.p, BUS.camP), w)); cam.look = add(BUS.camL, mul(sub(cam.look, BUS.camL), w)); if(w >= 1){ TOW.cam = null; BUS.camP = null; }      // (cam.p comes in as the skiing camera has just moved it)
}
function towCam(S, T, dt){      // how far round from looking up the rope it is by now
  S.t += dt; const k = skier, u = S.t / S.D, d = towRope(k.p[0], k.p[2]).o; if(!T){ const v = Math.hypot(k.v[0], k.v[2]), q = .7 * clamp((v - 1.5) / 4, 0, 1), h = Math.atan2(Math.sin(k.yaw) * (1 - q) + (v ? k.v[0] / v * q : 0), Math.cos(k.yaw) * (1 - q) + (v ? k.v[2] / v * q : 0)) - TOW.yaw - S.g; S.g += Math.atan2(Math.sin(h), Math.cos(h)) * Math.min(1, dt * 5); }
  let to = S.g * smooth(0, 1, u), held = false; const r = Math.atan2(Math.sin(to), Math.cos(to));
  if(d > 0 && d < 6.2 && r < 0){ const m = Math.asin(clamp((d - 1.7) / 4.6, 0, 1)), now = Math.atan2(Math.sin(S.b), Math.cos(S.b)), e = now > -Math.PI / 2 && now < Math.PI / 2 ? Math.max(r, -m) : Math.min(r, m - Math.PI); held = Math.abs(e - r) > .03; to += e - r; }      // his back to the rope and still near it: from the side, only as far round as keeps it off the rope
  const K = 1 - Math.exp(-dt * 11); S.b += clamp((to - S.b) * K, -2.8 * dt, 2.8 * dt); S.a += (S.b - S.a) * K; S.up = S.lift * smooth(0, .22, u) * (1 - smooth(.85, 1.3, u));
  if(S.out || !T && !held && u > 1.15 && Math.abs(S.a - S.g) < .12) S.out += dt / .8; return S.a;
}
canvas.addEventListener('pointerdown', e => { if(skier.tow) TOW.drag = {id:e.pointerId, x:e.clientX, y:e.clientY}; else if(SKIBUS_ON && !e.button) TOW.tap = {id:e.pointerId, x:e.clientX, y:e.clientY, t:performance.now()}; });
canvas.addEventListener('pointermove', e => { const D = TOW.drag; if(!D || D.id !== e.pointerId) return; if(!skier.tow){ TOW.drag = null; return; } const k = 3.4 / Math.min(innerWidth, 900); TOW.look[0] -= (e.clientX - D.x) * k; TOW.look[1] = clamp(TOW.look[1] + (e.clientY - D.y) * k * .7, -.35, .7); D.x = e.clientX; D.y = e.clientY; TOW.lookAt = performance.now(); });
for(const n of ['pointerup', 'pointercancel', 'pointerleave']) canvas.addEventListener(n, e => { if(TOW.drag?.id === e.pointerId) TOW.drag = null; const q = TOW.tap; TOW.tap = null;
  if(n === 'pointerup' && q && q.id === e.pointerId && performance.now() - q.t < 350 && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 12 && !asking && !mapOpen && TAPS.has(busAct()?.id)) busDo(busAct().id); });      // a tap (or a click) on the picture beside the rope is a press too
const TAPS = new Set(['grab', 'near', 'still', 'round']);

// ---- Drawing it
async function busLoad(){
  const get = async u => { const r = await fetch(u); if(!r.ok) throw Error(u + ' ' + r.status); return r; }, [a, blob] = await Promise.all([get('models/bus.bin.gz?v=04933ec3').then(r => r.arrayBuffer()), get('models/bus.webp?v=04933ec3').then(r => r.blob())]);
  let b = a; if(new Uint8Array(a, 0, 2)[0] === 31) b = await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();      // (a server may have unpacked it already)
  const hl = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), n = h.parts.reduce((t, p) => t + p.nv, 0); let o = 4 + hl; const take = (T, w, m) => { const v = new T(b.slice(o, o + m * w)); o += m * w; return v; };
  const X = take(Int16Array, 2, n), Y = take(Int16Array, 2, n), Z = take(Int16Array, 2, n), NX = take(Int8Array, 1, n), NY = take(Int8Array, 1, n), NZ = take(Int8Array, 1, n); o += o % 2; const U = take(Uint16Array, 2, n), V = take(Uint16Array, 2, n), I = take(Uint16Array, 2, h.parts.reduce((t, p) => t + p.ni, 0));
  const out = {}; let v0 = 0, i0 = 0; const snowy = (a, b, c) => { const u = (U[a] + U[b] + U[c]) / 3, v = (V[a] + V[b] + V[c]) / 3; return u < 16384 && v > 10922 && v < 21846; };
  for(const p of h.parts){ let L = Array.from(I.subarray(i0, i0 + p.ni), i => i + v0);
    if(SUMMER){ const keep = []; for(let k = 0; k < L.length; k += 3) if(p.name !== 'drift' && !(snowy(L[k], L[k + 1], L[k + 2]) && Math.max(Y[L[k]], Y[L[k + 1]], Y[L[k + 2]]) < 2.75 * h.q)) keep.push(L[k], L[k + 1], L[k + 2]); L = keep; }      // summer: no snow about it
    const d = new Float32Array(L.length * 8); L.forEach((i, k) => { let y = Y[i] / h.q; if(SUMMER && p.name === 'bus' && y > 2.85 && U[i] <= 16384 && V[i] >= 10922 && V[i] <= 21846) y = 2.85 + (y - 2.85) * .4;      // summer: a painted roof, not the snow on it
      if(p.name === 'drift'){ const w = BUS.toW(X[i] / h.q, 0, Z[i] / h.q); BUS.raw = true; y += (heightAt(w[0], w[2]) - BUS.y) * clamp(1 - y / 1.1, 0, 1); BUS.raw = false; }      // the heap laid on the ground as it runs
      let nn = [NX[i] / 127, NY[i] / 127, NZ[i] / 127]; if(p.name === 'drift'){ const w = BUS.toW(X[i] / h.q, 0, Z[i] / h.q), g = normalAt(w[0], w[2]), t = 1 - smooth(.05, 1.3, Y[i] / h.q) * .75; nn = norm(mix3(nn, [g[0] * BUS.c - g[2] * BUS.s, g[1], g[0] * BUS.s + g[2] * BUS.c], t)); }      // and lit as the ground is where it runs out into it
      d.set([X[i] / h.q, y, Z[i] / h.q, ...nn, U[i] / 65535, V[i] / 65535], k * 8); }); v0 += p.nv; i0 += p.ni; if(!L.length) continue;
    if(p.name === 'drift') busDrift(d); const vao = gl.createVertexArray(), q = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 32, 24); gl.bindVertexArray(null); out[p.name] = {vao, n:L.length, t:p.t}; }
  let bmp = await createImageBitmap(blob); if(SUMMER){ const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height; const g = c.getContext('2d'); g.drawImage(bmp, 0, 0); g.drawImage(bmp, 32, 32, 32, 32, 0, 32, 32, 32); bmp = c; }      // the roof's own paint
  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  out.tex = tex; const r = 9.5; BUSQ = [BUS.x - r, BUS.x + r, BUS.z - r, BUS.z + r]; if(!SUMMER) busGlowMesh(); BUS.m = out;
}
function busDrift(d){      // the heap's height on a grid of 20 cm, over the ground under it
  const st = .2, x0 = -5, z0 = -6.4, nx = 45, nz = 74, h = new Float32Array(nx * nz);
  for(let k = 0; k < d.length; k += 24){ const [ax, ay, az, bx, by, bz, cx, cy, cz] = [d[k], d[k + 1], d[k + 2], d[k + 8], d[k + 9], d[k + 10], d[k + 16], d[k + 17], d[k + 18]], D = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if(Math.abs(D) < 1e-6) continue;
    for(let j = Math.max(0, Math.floor((Math.min(az, bz, cz) - z0) / st)); j <= Math.min(nz - 1, (Math.max(az, bz, cz) - z0) / st); j++) for(let i = Math.max(0, Math.floor((Math.min(ax, bx, cx) - x0) / st)); i <= Math.min(nx - 1, (Math.max(ax, bx, cx) - x0) / st); i++){
      const x = x0 + i * st, z = z0 + j * st, u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / D, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / D; if(u < -.02 || v < -.02 || u + v > 1.02) continue;
      const w = BUS.toW(x, 0, z); BUS.raw = true; const y = u * ay + v * by + (1 - u - v) * cy - (heightAt(w[0], w[2]) - BUS.y); BUS.raw = false; h[j * nx + i] = Math.max(h[j * nx + i], y); } }
  BUS.drift = {st, x0, z0, nx, nz, h};
}
const BWOOD = [.33, .25, .18], BGREY = [.42, .38, .33], BRUST = [.36, .2, .12], BIRON = [.2, .2, .21], BHEMP = [.5, .39, .25], BHEMPD = [.43, .335, .21], BRAG = [.72, .16, .1];
function busWheelMesh(r, w, spokes, wood){      // a wheel in the y-z plane about x
  const m = new Mesh(), n = r > .6 ? 18 : 12, P = (q, a, x) => [x, q * Math.cos(a), q * Math.sin(a)], rim = wood ? BRUST : BIRON;
  for(let i = 0; i < n; i++){ const a = i / n * 6.2832, b = (i + 1) / n * 6.2832, i0 = r * (wood ? .9 : .84), c = P(r * .93, (a + b) / 2, 0); m.hexa([P(i0, a, -w), P(i0, a, w), P(i0, b, w), P(i0, b, -w), P(r, a, -w), P(r, a, w), P(r, b, w), P(r, b, -w)], rim); }
  for(let i = 0; i < spokes; i++){ const a = i / spokes * 6.2832; m.beam(P(r * .1, a, 0), P(r * .9, a, 0), wood ? .05 : .02, wood ? .05 : .02, wood ? BWOOD : BRUST); }
  m.box(-w * 1.5, -r * .16, -r * .16, w * 1.5, r * .16, r * .16, BRUST); return m.upload();
}
function busProps(){      // (in summer they stand there without a rope) the posts, the frame and the gate at the top, and the few things about the bus: one mesh a stretch
  TOW.rim = busWheelMesh(.27, .06, 5, false); TOW.bike = busWheelMesh(.33, .025, 8, false); TOW.big = busWheelMesh(1, .05, 8, true); const out = [], B = [TOW.ux, 0, TOW.uz], R = [TOW.rx, 0, TOW.rz], at = (s, d, y) => { const p = towP(s, d); return [p[0], y, p[1]]; };
  const done = (m, s) => { const u = m.upload(); u.at = at(s, 0, 0); out.push(u); };
  let pm = null; TOW.posts.forEach((o, i) => { const m = pm ??= new Mesh(), d0 = TOW.ret - .42, y = o.y - o.r, b = at(o.s, d0, o.g), lean = (o.e - .5) * .16, top = at(o.s + lean, d0 - .05, o.g + 3.25), wood = o.e < .4 ? BGREY : BWOOD;
    m.beam(sub(b, [0, .5, 0]), top, .19, .19, wood); m.beam(at(o.s + lean * .8, d0 - .2, y), at(o.s, TOW.ret + .3, y), .09, .11, BGREY); m.beam(at(o.s + lean * .5, d0 + .06, y - .5), at(o.s, TOW.ret + .16, y - .04), .06, .07, BWOOD);      // the pole, the arm the wheel turns on, its brace
    if(!SUMMER) m.box(top[0] - .13, top[1] - .02, top[2] - .13, top[0] + .13, top[1] + .07, top[2] + .13, SNOWW);
    if(i % 4 === 2) for(const e of [-.12, .12]) m.beam(at(o.s + e, d0, o.g + .7), at(o.s + e + lean * .5, d0, o.g + 1.9), .06, .09, BGREY);      // broken once, and splinted
    if(i % 4 === 2) for(const h of [.85, 1.3, 1.75]) m.box(b[0] - .17, o.g + h, b[2] - .17, b[0] + .17, o.g + h + .05, b[2] + .17, BIRON);
    if(i % 5 === 3){ m.beam(at(o.s - .15, d0, o.g - .2), at(o.s - 1.5, d0, o.g + 1.75), .11, .11, BWOOD); }      // and one leaning on a prop
    if(i % 3 === 2 || i === TOW.posts.length - 1){ done(m, TOW.posts[Math.max(0, i - 1)].s); pm = null; } });      // three posts to a mesh
  { const m = new Mesh(), L = TOW.L, e = TOW.end, y = TOW.topY, g = (s, d) => heightAt(...towP(s, d));      // the top: the big wheel lying under a beam between two stout legs, braced back
    for(const d of [1, -3]){ m.beam(at(e, d, g(e, d) - .5), at(e, d, y + .62), .22, .22, BWOOD); m.beam(at(e + 2.3, d, g(e + 2.3, d) - .3), at(e + .1, d, y + .3), .13, .13, BGREY); }
    m.beam(at(e, 1.4, y + .5), at(e, -3.4, y + .5), .2, .24, BWOOD); m.box(...sub(at(e, -1, y + .06), [.09, 0, .09]), ...add(at(e, -1, y + .4), [.09, 0, .09]), BIRON); { const a = at(e, 1.4, y + .64), b = at(e, -3.4, y + .64); if(!SUMMER) m.beam(a, b, .24, .08, SNOWW); }
    if(!SUMMER) for(let i = 0; i < 9; i++){ const a = i / 9 * Math.PI, b = (i + 1) / 9 * Math.PI, P = t => at(e + 1.02 * Math.sin(t), -1 + 1.02 * Math.cos(t), y); m.beam(P(a), P(b), .045, .045, BHEMP); }      // the rope round it
    const gy = Math.max(g(L + 5.4, -.9), g(L + 5.4, .75)); for(const d of [-.9, .75]) m.beam(at(L + 5.4, d, g(L + 5.4, d) - .3), at(L + 5.4, d, gy + .85), .1, .1, BGREY);      // the trip line: past here is as far as the rope takes you
    m.beam(at(L + 5.4, -.9, gy + .62), at(L + 5.4, .75, gy + .62), .02, .025, BIRON); for(const d of [-.35, .2]) m.quad(at(L + 5.4, d - .1, gy + .63), at(L + 5.4, d + .1, gy + .63), at(L + 5.42, d + .07, gy + .36), at(L + 5.42, d - .08, gy + .39), BRAG, {dir:mul(B, -1)});
    const s = L + .6, d = -1.35, y0 = g(s, d), q = (a, h, o = 0) => at(s - .05 - o, d + a, y0 + h); m.beam(at(s, d, y0 - .3), at(s, d, y0 + 1.75), .1, .1, BGREY);      // a board with an arrow: off that way
    m.hexa([q(-.42, 1.15), q(.46, 1.15), at(s + .0, d + .46, y0 + 1.15), at(s + .0, d - .42, y0 + 1.15), q(-.42, 1.62), q(.46, 1.62), at(s + .0, d + .46, y0 + 1.62), at(s + .0, d - .42, y0 + 1.62)], [.78, .72, .58]);
    const up = {dir:mul(B, -1)}, K = [.62, .12, .08]; m.quad(q(-.3, 1.33, .02), q(.1, 1.33, .02), q(.1, 1.44, .02), q(-.3, 1.44, .02), K, up); m.tri(q(.1, 1.24, .02), q(.36, 1.385, .02), q(.1, 1.53, .02), K, up); done(m, L + 4); }
  { const m = new Mesh(), W = BUS.toW, P = (x, y, z) => { const p = W(x, 0, z); return [p[0], heightAt(p[0], p[2]) + y, p[2]]; };      // about the bus: a snow shovel left in the heap, a jerry can by the steps, the starter by the door, and the stop's old sign, bent
    if(!SUMMER){ const a = P(-2.5, 1.02, .2), t = [a[0] + .1, a[1] + 1.02, a[2] + .16], n = norm(sub(t, a)), s = norm(cross(n, [0, 0, 1])); m.beam(a, t, .04, .04, [.55, .42, .24]); m.beam(sub(t, mul(s, .13)), add(t, mul(s, .13)), .04, .04, BIRON); m.beam(sub(a, mul(n, .16)), add(a, mul(n, .1)), .34, .04, [.5, .12, .1]); }
    { const [bx, by, bz] = P(-1.62, 0, -2.7), c = Math.cos(.5), s = Math.sin(.5), T = p => [bx + p[0] * c + p[2] * s, by + p[1], bz - p[0] * s + p[2] * c], RED = [.55, .13, .09]; m.box(-.18, -.05, -.09, .18, .4, .09, RED, null, T); m.box(-.11, .4, -.03, .1, .46, .03, RED, null, T); m.box(.1, .4, -.05, .17, .48, .05, BIRON, null, T); if(!SUMMER) m.box(-.17, .4, -.08, .09, .43, .08, SNOWW, null, T); }
    { const m = new Mesh(), T = p => W(...p), y = 2.12; m.box(.115, y, .5, .205, y + .17, .57, [.24, .25, .26], null, T); m.box(.14, y + .055, .475, .18, y + .115, .5, [.8, .12, .08], null, T); m.box(.152, 1.16, .54, .168, y, .56, [.08, .08, .08], null, T); BUS.starter = m.upload(); }      // a push button in a box, and its wire: only there when he has to start it from outside
    { const b = P(3.5, 0, -4.4), k = [b[0] - .1, b[1] + 1.35, b[2] + .1], t = [k[0] + .42, k[1] + .8, k[2] - .3]; m.beam(sub(b, [0, .3, 0]), k, .06, .06, [.45, .47, .48]); m.beam(k, t, .06, .06, [.45, .47, .48]);
      const n = norm(sub(t, k)), f = norm(cross(n, norm([BUS.s, 0, BUS.c]))), s = norm(cross(f, n)), O = add(k, mul(n, .5)), q = (a, h, o) => add(add(add(O, mul(f, a)), mul(n, h)), mul(s, o)), BLUE = [.12, .24, .5], WHI = [.86, .87, .86];
      m.hexa([q(-.27, -.3, -.02), q(.27, -.3, -.02), q(.27, -.3, .02), q(-.27, -.3, .02), q(-.27, .3, -.02), q(.27, .3, -.02), q(.27, .3, .02), q(-.27, .3, .02)], BLUE);
      for(const o of [-.026, .026]){ const dir = {dir:mul(s, Math.sign(o))}, r = (a, b0, c, d, col) => m.quad(q(a, b0, o), q(c, b0, o), q(c, d, o), q(a, d, o), col, dir), r2 = (a, b0, c, d, col) => m.quad(q(a, b0, o * 1.15), q(c, b0, o * 1.15), q(c, d, o * 1.15), q(a, d, o * 1.15), col, dir); r(-.2, -.12, .2, .15, WHI); r2(-.16, .01, -.05, .1, BLUE); r2(-.02, .01, .09, .1, BLUE); r(-.14, -.18, -.06, -.12, WHI); r(.06, -.18, .14, -.12, WHI); } }      // a little white bus on it
    const u = m.upload(); u.at = [BUS.x, 0, BUS.z]; out.push(u); }
  return out;
}
function busGlowMesh(){      // the light it throws on the snow after dark: soft pools on the ground, added on top. Ahead of the headlights, under the windows, off the landing
  const m = new Mesh(), n = 14, up = {dir:[0, 1, 0]}, pool = (x, z, rx, rz, col, cut) => { const at = (a, r) => { const lx = x + Math.cos(a) * rx * r, lz = Math.max(z + Math.sin(a) * rz * r, cut ?? -99), p = BUS.toW(lx, 0, lz); p[1] = heightAt(p[0], p[2]) + .05; p.k = (1 - r * r) ** 1.6; return p; }, c = p => mul(col, p.k);
    for(let i = 0; i < n; i++){ const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; let r0 = 0; for(const r1 of [.22, .45, .7, 1]){ const p = at(a, r0), q = at(b, r0), s = at(b, r1), t = at(a, r1); if(r0) m.tri(p, q, s, c, up); m.tri(p, s, t, c, up); r0 = r1; } } };
  for(const s of [-1, 1]){ pool(.78 * s, 7.6, 1.5, 3.4, [.62, .5, .3], 4.9); pool(2.9 * s, 2.2, 1.7, 2.7, [.3, .19, .08]); } pool(-.3, -3.6, 3.4, 3.6, [.26, .16, .07]);
  BUS.glow = m.upload();
}
const busDark = () => TOD.dark ? 1 : 0;
function busSpots(list, cp){ return BUS.ok && BUS.on && !SUMMER && Math.hypot(cp[0] - BUS.x, cp[2] - BUS.z) < 160 ? [...list, BUS.spot ??= {p:BUS.toW(.1, 2.55, -.75), r:10, c:[1, .7, .36]}] : list; }      // TOD: the lamp by the door, for everything near it
function busLight(u, k){ if(k){ gl.uniform3f(u.uAmb, k, k, k); gl.uniform3f(u.uSunCol, 0, 0, 0); } else { gl.uniform3fv(u.uSunCol, SUMMER ? SUMMER_LIGHT.sun : TOD.L.sunCol); gl.uniform3fv(u.uAmb, SUMMER ? SUMMER_LIGHT.amb : TOD.L.amb); } }
function busSkisDraw(u){ if(SKIGEAR_ON) skiHatDraw(u, BUS.M, SKISPOT.p[1] - BUS.y); }
function busSkis(u){      // the pair he wears (skis_rig.glb), stood on their tails in the snow, leaning towards the steps, a pole stuck in on either side
  const S = SKISPOT, f = S.f, s = [f[2], 0, -f[0]], U = norm(madd([0, 1, 0], f, -.16)), X = mul(s, -1), N = cross(U, X); gl.bindTexture(gl.TEXTURE_2D, SKIRIG.tex);
  for(const pt of SKIRIG.parts){ const [ox, end, oy, dn] = {footL:[.047, .772, 0, .14], footR:[-.04, .772, 0, .16], handL:[.2, 1.094, -.82, .1], handR:[-.2, 1.094, -.82, .12]}[pt.bone] ?? [0, .772, 0, .1], q = madd(madd(S.p, s, ox), N, oy);
    drawMesh(pt, basis(X, N, U, madd([q[0], heightAt(q[0], q[2]) - dn, q[2]], U, end)), {map:1, col:[1, 1, 1]}); }
}
function drawBus(u){
  if(!BUS.ok) return; const dc = Math.hypot(cam.p[0] - BUS.x, cam.p[2] - BUS.z), m = BUS.m, VP = cam.VP, I = basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]), cf = gl.isEnabled(gl.CULL_FACE), seen = (p, r) => { const F = BUS.fr; return F.every(q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + q[3] > -r); }; BUS.fr = frustum(VP); gl.disable(gl.CULL_FACE);
  if(m && dc < BUS.near && seen([BUS.x, BUS.y + 1.5, BUS.z], 9)){ const at = (n, J) => mmul(BUS.M, J ?? trs(m[n].t)), O = {map:1, col:[1, 1, 1]}, put = (n, J) => { if(m[n]) drawMesh(m[n], at(n, J), O); }; gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, m.tex);
    put('bus'); if(m.drift) drawMesh(m.drift, BUS.M, {map:1, col:BUS_SNOW}); put('door', trs(m.door.t, [0, 1, 0], .45)); if(!BUS.on) put('lamps_off');
    if(dc < 150){ put('rope_wheel', trs(m.rope_wheel.t, [1, 0, 0], -BUS.turn)); put('flapper', trs(m.flapper.t, [1, 0, 0], BUS.flap)); if(!SUMMER) put('rope'); if(!SUMMER && !itemAway('skis') && !putq.name && m.skis){ const p = SKISPOT.p; p[1] = heightAt(p[0], p[2]); if(SKIRIG) busSkis(u); else put('skis', trs([BUS_SKI[0], p[1] - BUS.y - .14, BUS_SKI[2]])); busSkisDraw(u); gl.bindTexture(gl.TEXTURE_2D, m.tex); } }
    if(BUS.on){ busLight(u, 1.1); put('lamps_on'); busLight(u); } gl.activeTexture(gl.TEXTURE0);
    if(BUS.on && busDark() && BUS.glow){ gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -6); busLight(u, 1); drawMesh(BUS.glow, I, {fog:0}); busLight(u); gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); } }
  if(BUS.starter && !busInside() && dc < 120) drawMesh(BUS.starter, I);
  if(BUS.props){ const [s, d] = towAt(cam.p[0], cam.p[2]); if(Math.abs(d) < 320 && s > -340 && s < TOW.L + 340){
    for(const o of BUS.props) if(Math.hypot(o.at[0] - cam.p[0], o.at[2] - cam.p[2]) < 330 && seen([o.at[0], cam.p[1], o.at[2]], 60)) drawMesh(o, I);
    const X = [TOW.rx, 0, TOW.rz], F = [TOW.ux, 0, TOW.uz], a = BUS.run, turn = (r, sg) => { const q = a * sg / r, c = Math.cos(q), n = Math.sin(q); return [[0, c, 0].map((v, i) => v + F[i] * n), [0, -n, 0].map((v, i) => v + F[i] * c)]; };
    for(const o of TOW.posts){ const p = towP(o.s, TOW.ret); if(Math.hypot(p[0] - cam.p[0], p[1] - cam.p[2]) > 130) continue; const c = [p[0], o.y - o.r, p[1]]; if(!seen(c, 1)) continue; const [U, N] = turn(o.r, -1); drawMesh(o.bike ? TOW.bike : TOW.rim, basis(X, U, N, c)); }
    { const p = towP(TOW.end, -1), c = [p[0], TOW.topY, p[1]]; if(Math.hypot(c[0] - cam.p[0], c[2] - cam.p[2]) < 200){ const q = a, k = Math.cos(q), n = Math.sin(q); drawMesh(TOW.big, basis([0, 1, 0], add(mul(F, k), mul(X, -n)), add(mul(F, n), mul(X, k)), c)); } }
    if(!SUMMER) drawRope(u, s); } }
  if(cf) gl.enable(gl.CULL_FACE);
}
// The rope: ribbons turned to face the camera, never thinner than a pixel, so it doesn't break up far off; near by, its strands slide along with it, and
// a rag tied on every 12 m shows it moving from further away
const ROPE = {d:new Float32Array(9 * 6 * 900), n:0, vao:null, b:null};
function drawRope(u, sc){
  if(!ROPE.vao){ ROPE.vao = gl.createVertexArray(); ROPE.b = gl.createBuffer(); gl.bindVertexArray(ROPE.vao); gl.bindBuffer(gl.ARRAY_BUFFER, ROPE.b); gl.bufferData(gl.ARRAY_BUFFER, ROPE.d.byteLength, gl.DYNAMIC_DRAW); for(let i = 0; i < 3; i++){ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); } gl.bindVertexArray(null); }
  const D = ROPE.d, px = 1.2 / H, C = cam.p; let n = 0; const seg = (a, b, col, fat) => { if(n > D.length - 54) return; const tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2], ex = C[0] - a[0], ey = C[1] - a[1], ez = C[2] - a[2], di = Math.hypot(ex, ey, ez); let sx = ty * ez - tz * ey, sy = tz * ex - tx * ez, sz = tx * ey - ty * ex; const l = Math.max(.02 * fat, di * px * .5 * Math.min(1.5, fat)) / (Math.hypot(sx, sy, sz) || 1); sx *= l; sy *= l; sz *= l;
    for(const [p, k] of [[a, -1], [a, 1], [b, 1], [a, -1], [b, 1], [b, -1]]){ D[n++] = p[0] + sx * k; D[n++] = p[1] + sy * k; D[n++] = p[2] + sz * k; D[n++] = 0; D[n++] = 1; D[n++] = 0; D[n++] = col[0]; D[n++] = col[1]; D[n++] = col[2]; } };
  const line = (f, lo, hi, way) => {      // way: which way it runs, + up the hill
    const c = clamp(sc, lo, hi), st = .3, ph = ((BUS.run * way) % (st * 2) + st * 2) % (st * 2), n0 = Math.max(lo, c - 13), n1 = Math.min(hi, c + 13), far = Math.hypot(...sub(C, f(c))) > 26; let a = null, sa = 0;
    const run = (from, to, step) => { a = f(from); sa = from; while(sa < to - 1e-6){ const q = Math.min(to, sa + step(Math.abs(sa - sc))), b = f(q); seg(a, b, BHEMP, 1); a = b; sa = q; } };
    if(far){ run(Math.max(lo, sc - 260), Math.min(hi, sc + 260), e => clamp(e * .12, 3, 10)); }
    else { if(n0 > lo) run(Math.max(lo, sc - 260), n0, e => clamp(e * .12, 2, 10)); if(n1 < hi) run(n1, Math.min(hi, sc + 260), e => clamp(e * .12, 2, 10));
      let i = Math.floor((n0 - ph) / st), q = n0; a = f(q); while(q < n1 - 1e-6){ const e = Math.min(n1, ph + (i + 1) * st), b = f(e); seg(a, b, i & 1 ? BHEMPD : BHEMP, 1.1); a = b; q = e; i++; } }
    const gap = 12, r0 = ((BUS.run * way) % gap + gap) % gap; for(let i = Math.ceil((Math.max(lo, sc - 110) - r0) / gap); r0 + i * gap < Math.min(hi, sc + 110); i++){ const s = r0 + i * gap, p = f(s), q = f(s + .12); seg(p, q, BRAG, 2.6); seg(p, [p[0], p[1] - .17, p[2]], BRAG, 2.2); }      // the rags
  };
  line(towPull, TOW.kn[0][0], TOW.end, 1); line(towBack, towAt(TOW.guide[1][0], TOW.guide[1][2])[0], TOW.end, -1);
  if(Math.hypot(C[0] - BUS.x, C[2] - BUS.z) < 90) for(const [i, w] of [[1, -1]]){ const A = TOW.wheel[i], B = TOW.guide[i], L = len(sub(B, A)), st = .3, ph = ((BUS.run * w) % (st * 2) + st * 2) % (st * 2); let k = Math.floor(-ph / st), q = 0; while(q < L - 1e-6){ const e = Math.min(L, ph + (k + 1) * st); seg(mix3(A, B, q / L), mix3(A, B, e / L), k & 1 ? BHEMPD : BHEMP, 1.1); q = e; k++; } }      // the return rope, from the first post in to the wheel
  gl.bindBuffer(gl.ARRAY_BUFFER, ROPE.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n); ROPE.n = n / 9; drawMesh(ROPE, basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]));
}
const BSMOKE = {d:new Float32Array(9 * 24 * 36), vao:null, b:null, n:0};
function drawBusSmoke(u){      // among the see-through things: soft discs, thinner as they spread
  const P = BUS.puffs, dc = BUS.ok ? Math.hypot(cam.p[0] - BUS.x, cam.p[2] - BUS.z) : 999, wisp = dc < 90 && !SUMMER; if(!wisp && (!P.length || dc > 300)) return;
  if(!BSMOKE.vao){ BSMOKE.vao = gl.createVertexArray(); BSMOKE.b = gl.createBuffer(); gl.bindVertexArray(BSMOKE.vao); gl.bindBuffer(gl.ARRAY_BUFFER, BSMOKE.b); gl.bufferData(gl.ARRAY_BUFFER, BSMOKE.d.byteLength, gl.DYNAMIC_DRAW); for(let i = 0; i < 3; i++){ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); } gl.bindVertexArray(null); }
  const f = norm(sub(cam.look, cam.p)), r = norm(cross(f, [0, 1, 0])), up = cross(r, f), D = BSMOKE.d; gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.bindBuffer(gl.ARRAY_BUFFER, BSMOKE.b);
  const disc = (p, R, c, n) => { for(let i = 0; i < 8; i++) for(const a of [null, i, i + 1]){ const q = a === null ? p : add(p, add(mul(r, Math.cos(a * .7854) * R), mul(up, Math.sin(a * .7854) * R))); D[n++] = q[0]; D[n++] = q[1]; D[n++] = q[2]; D[n++] = 0; D[n++] = 1; D[n++] = 0; D[n++] = c; D[n++] = c; D[n++] = c * 1.03; } return n; };
  const draw = (n, alpha) => { if(!n) return; gl.bufferSubData(gl.ARRAY_BUFFER, 0, D, 0, n); BSMOKE.n = n / 9; drawMesh(BSMOKE, basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]), {alpha}); };
  if(dc < 300) for(let g = 0; g < 4; g++){ let n = 0; for(const o of P){ const u = o.t / o.life; if(Math.min(3, Math.floor(u * 4)) === g) n = disc(o.p, o.r + u * .85, .34 + .12 * u, n); } draw(n, [.42, .27, .15, .06][g]); }
  if(wisp){ const c0 = BUS.toW(-.9, 3.56, .84), t = performance.now() / 3200; for(const g of [0, 1]){ let n = 0; for(let i = 0; i < 9; i++){ const u = (t + i / 9) % 1; if((u < .5 ? 0 : 1) !== g) continue; const w = Math.sin(t * 1.7 + i * 2.1) * .05 * u; n = disc([c0[0] + .95 * u * u + w, c0[1] + 1.35 * u, c0[2] + .4 * u * u - w], .07 + .24 * u, .7, n); } draw(n, [.3, .13][g]); } }      // the stove's own thread of smoke, whether the engine runs or not
}
// ---- end of the bus and the tow
// ---- What came with the skis: his ski helmet; and the old truck by the clearing, the hill's first engine, with what's left of its lift
// (skigear_gen.py puts this in; the models come from skigear_src/make_helmet.py and make_truck.py). SKIGEAR_ON = false: none of it
// The helmet goes on and off with the skis and takes no slot: on skis it's always this one, never the sled's. Off them it hangs on the tips of
// the pair by the bus
let SKIHAT = null, SKIHATQ = false;
function skiHat(){ if(!SKIHATQ && !SUMMER){ SKIHATQ = true; loadRig('models/ski_helmet.glb?v=04933ec3').then(m => { SKIHAT = m; }, e => console.warn('ski helmet', e)); } return SKIHAT; }
const HAT_AT = [0, 1.60, .02], HAT_HANG = [-.02, 1.49, .235];      // its middle as it's worn, and where that hangs from the skis' feet (the bus's axes)
function skiHatDraw(u, M, g){      // M: the bus's own frame; g: the snow at the skis' feet, in it
  const m = skiHat(); if(!m) return; const a = .24, c = Math.cos(a), s = Math.sin(a), t = 3.0, ct = Math.cos(t), st = Math.sin(t), X = [ct, 0, -st], Z0 = [st, 0, ct], Y = norm([0, c, s]), Z = norm(cross(X, Y)), R = cross(Y, Z);      // facing whoever comes for them, tipped back with the skis
  const p = [BUS_SKI[0] + HAT_HANG[0], g + HAT_HANG[1], BUS_SKI[2] + HAT_HANG[2]], o = madd(madd(madd(p, R, -HAT_AT[0]), Y, -HAT_AT[1]), Z, -HAT_AT[2]); gl.bindTexture(gl.TEXTURE_2D, m.tex); for(const pt of m.parts) drawMesh(pt, mmul(M, basis(R, Y, Z, o)), {map:1, col:[1, 1, 1]});
}
// The truck: map place and the way its nose points. The hill's layout says where (SKIHILL.truck); without one it stands at the spot kept for it
const TRUCK = {ok:false, sink:SUMMER ? 0 : .12, raw:false, load:false, m:null, lift:null, said:false, near:380, posts:[], solid:[], d:null, at:null};
const TRUCK_AT = {at:[-2106, -620.5], bearing:93, line:{a:[-2110, -620.3], b:[-2318, -611]}};
const TRUCK_SOLID = [[-1.0, -3.05, 1.0, 2.42], [.9, -2.02, 1.34, -1.22], [.9, .72, 1.36, 1.08]], TRUCK_TREE = [-.2, -1.9], TRUCK_POST = [1.13, -5.62], TRUCK_PULLEY = [1.40, .80, -5.60];      // left, front: the body, the rope wheel, the door hanging off it; the spruce through its bed; the guide post, its wheel
function truckPlace(){      // where it is; the heights come later
  if(TRUCK.at) return; const T = SKIHILL.truck ?? TRUCK_AT, br = T.bearing * Math.PI / 180, a = Math.atan2(Math.sin(br), -Math.cos(br)), c = Math.cos(a), s = Math.sin(a), x = T.at[0], z = -T.at[1]; Object.assign(TRUCK, {at:T.at, x, z, yaw:a, c, s});
  TRUCK.toW = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c]; TRUCK.toL = (X, Z) => [(X - x) * c - (Z - z) * s, (X - x) * s + (Z - z) * c];
  const p = TRUCK.toW(TRUCK_PULLEY[0], TRUCK_PULLEY[2]), dx = T.line.b[0] - T.line.a[0], dz = T.line.a[1] - T.line.b[1], l = Math.hypot(dx, dz); TRUCK.o = p; TRUCK.u = [dx / l, dz / l]; TRUCK.r = [-dz / l, dx / l];      // the old line: from the guide post's wheel, up the hill; r: to the right of it going up
}
const truckLine = (s, d) => [TRUCK.o[0] + TRUCK.u[0] * s + TRUCK.r[0] * d, TRUCK.o[1] + TRUCK.u[1] * s + TRUCK.r[1] * d];
const OLDPOSTS = [{s:15, lean:[.10, .06], wheel:1, h:3.1}, {s:37, lean:[-.06, -.30], wheel:0, h:2.9}, {s:60, lean:[-.22, .62], wheel:1, h:3.0}];      // lean: up the line, to the right; wheel: still has it
function truckTrees(){      // before any trees stand: none on the truck or by the posts, and young ones where the lift went up
  if(!SKIGEAR_ON) return; truckPlace(); const keep = (p, r) => SKIHILL.keep.push([p[0], -p[1], r]), put = (p, o) => { const h = hash(p[0] * .37, p[1] * .91), c = CARDS[o.card], s = o.h / c[4]; chunkAt(p[0], p[1]).exact.push({x:p[0], z:p[1], card:o.card, w:c[3] * s, h:o.h, tint:.86 + .22 * h, r:o.r ?? .14, ...(o.soft ? {soft:true} : {})}); };
  for(const z of [-5, 0, 4]) keep(TRUCK.toW(0, z), 4.6); for(const o of OLDPOSTS) keep(truckLine(o.s, 0), 2.6); for(let s = 4; s < 76; s += 4) keep(truckLine(s, 0), 2.1);
  { const A = TRUCK.toW(0, 3), t = SKIHILL.tow.a; for(let i = 1; i < 14; i++) keep([mix(A[0], t[0], i / 14), mix(A[1], -t[1], i / 14)], 3); for(let z = -24; z <= 15; z += 4.5) for(const x of [-6.5, -11]) keep(TRUCK.toW(x, z), 3.4); }      // and none in the way of seeing it: from the clearing, and from the run that passes below it
  put(TRUCK.toW(...TRUCK_TREE), {card:2, h:3.9, r:.1});
  for(const [s, d, h] of [[8.5, -1.7, 1.5], [21, 1.5, 2.2], [26, -1.1, 1.3], [31, .9, 2.8], [43, -1.4, 2.4], [47.5, .8, 1.7], [53, -.4, 3.1], [66, .5, 2.6], [70, -1.3, 3.3]]) put(truckLine(s, d), {card:2, h});
  if(SUMMER) for(let i = 0; i < 34; i++){ const a = i / 34 * 6.2832 + hash(i, 3.3) * .3, k = 1.0 + .75 * hash(i, 7.1), lx = Math.sin(a) * 1.75 * k, lz = -.6 + Math.cos(a) * 3.7 * k, card = hash(i, 1.7) < .78 ? 6 : 7; put(TRUCK.toW(lx, lz), {card, h:CARDS[card][4] * (.7 + .5 * hash(i, 5.9)), soft:true, r:0}); }
}
function truckSetup(){      // once the ground is in: it sits on it as it slopes
  if(TRUCK.ok || !SKIGEAR_ON || !ready || SKIHILL.ready === false) return TRUCK.ok; truckPlace(); const P = []; for(const lx of [-1, 0, 1]) for(const lz of [-3, -1.2, .6, 2.3]){ const w = TRUCK.toW(lx, lz); P.push([lx, lz, heightAt(...w)]); }
  let y = 0, a = 0, b = 0, aa = 0, bb = 0, mz = 0; for(const p of P){ y += p[2] / P.length; mz += p[1] / P.length; } for(const p of P){ a += p[0] * (p[2] - y); aa += p[0] * p[0]; b += (p[1] - mz) * (p[2] - y); bb += (p[1] - mz) ** 2; } a /= aa; b /= bb; y -= b * mz + TRUCK.sink;      // (deeper in the snow than it stands in summer's grass)
 
  const {x, z, c, s} = TRUCK, X = norm([c, a, -s]), F0 = [s, b, c], U = norm(cross(F0, X)), F = cross(X, U); TRUCK.y = y; TRUCK.M = basis(X, U, F, [x, y, z]); TRUCK.top = l => { const [lx, lz] = TRUCK.toL(l[0], l[2]); return y + a * lx + b * lz + (lz > -.7 && lz < 1.05 ? 1.95 : 1.35); };
  TRUCK.solid = [...OLDPOSTS.map(o => [truckLine(o.s, -.62), .13, o.h]), [TRUCK.toW(...TRUCK_POST), .14, 1.3]].map(([p, r, h]) => [...p, r, heightAt(...p) + h]); return TRUCK.ok = true;
}
// The heap drifted against it is ground, for everything
function truckHeight(x, z){
  const d = TRUCK.d; if(TRUCK.raw || !d) return null; const [lx, lz] = TRUCK.toL(x, z), i = (lx - d.x0) / d.st, j = (lz - d.z0) / d.st, a = Math.floor(i), b = Math.floor(j); if(a < 0 || b < 0 || a >= d.nx - 1 || b >= d.nz - 1 || Math.hypot(lx - TRUCK_TREE[0], lz - TRUCK_TREE[1]) < .5) return null;
  const u = i - a, v = j - b, q = b * d.nx + a, h = ((d.h[q] * (1 - u) + d.h[q + 1] * u) * (1 - v) + (d.h[q + d.nx] * (1 - u) + d.h[q + d.nx + 1] * u) * v) / 100; if(h < .02) return null;
  TRUCK.raw = true; const g = heightAt(x, z); TRUCK.raw = false; return g + h;
}
function truckNormal(x, z){ if(TRUCK.raw || !TRUCK.d || truckHeight(x, z) === null) return null; const e = .12, n = norm([heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)]); return n[1] < .5 ? norm([n[0], Math.hypot(n[0], n[2]) * .6, n[2]]) : n; }
function truckPush(p, v, dx, dz, b){ const l = Math.hypot(dx, dz); if(l < 1e-6) return; const nx = dx / l, nz = dz / l, vn = v[0] * nx + v[2] * nz; p[0] += dx; p[2] += dz; if(vn < 0){ v[0] -= nx * vn * b; v[2] -= nz * vn * b; if(vn < -4) landed = Math.max(landed, -vn * .7); } }
function truckHit(p, v, r, b, y){      // y: how high he is; over the top of a thing he's clear of it
  for(const o of TRUCK.solid){ const dx = p[0] - o[0], dz = p[2] - o[1], l = Math.hypot(dx, dz), m = o[2] + r; if(l < m && l > 1e-4 && y < o[3]) truckPush(p, v, dx / l * (m - l), dz / l * (m - l), b); }
  let [lx, lz] = TRUCK.toL(p[0], p[2]); const x0 = lx, z0 = lz; if(Math.abs(lx) > 3 || Math.abs(lz) > 5 || y > TRUCK.top(p)) return;
  for(const B of TRUCK_SOLID){ const qx = clamp(lx, B[0], B[2]), qz = clamp(lz, B[1], B[3]), dx = lx - qx, dz = lz - qz, d = Math.hypot(dx, dz); if(d >= r) continue; if(d > 1e-4){ lx = qx + dx / d * r; lz = qz + dz / d * r; continue; } const e = [lx - B[0], B[2] - lx, lz - B[1], B[3] - lz], k = e.indexOf(Math.min(...e)); if(k < 2) lx = k ? B[2] + r : B[0] - r; else lz = k === 3 ? B[3] + r : B[1] - r; }
  if(lx !== x0 || lz !== z0) truckPush(p, v, (lx - x0) * TRUCK.c + (lz - z0) * TRUCK.s, -(lx - x0) * TRUCK.s + (lz - z0) * TRUCK.c, b);
}
function truckPhys(){      // after every physics step
  if(!TRUCK.ok) return; const k = skier, s = sled, by = p => Math.abs(p[0] - TRUCK.x) + Math.abs(p[2] - TRUCK.z) < 90;
  if(k.on){ if(by(k.p) && !k.tow){ const y = k.p[1], g0 = heightAt(k.p[0], k.p[2]); truckHit(k.p, k.v, k.mode === 'ski' ? .45 : .3, 1, y); const g = heightAt(k.p[0], k.p[2]); if(g !== g0 && (k.mode !== 'ski' || y < g)) k.p[1] = k.mode === 'ski' ? g : g + (y - g0); } }
  else if(by(s.p)){ const F = qrot(s.q, [0, 0, 1]); for(const e of [.8, -.8]){ const q = [s.p[0] + F[0] * e, 0, s.p[2] + F[2] * e], a = q[0], c = q[2]; truckHit(q, s.v, .62, 1.3, s.p[1]); s.p[0] += q[0] - a; s.p[2] += q[2] - c; } }
}
function truckTick(){      // every frame he's out there
  if(!SKIGEAR_ON || !truckSetup()) return; const k = skier, p = k.on ? k.p : sled.p, d = Math.hypot(p[0] - TRUCK.x, p[2] - TRUCK.z);
  if(!TRUCK.load && d < 450){ TRUCK.load = true; truckLoad().catch(e => console.warn('truck model', e)); }
  if(!SUMMER && (k.on && k.mode === 'ski' || BUS.ok && Math.hypot(p[0] - BUS.x, p[2] - BUS.z) < 160)) skiHat();
  if(k.on && !TRUCK.said && TRUCK.m && d < 7 && Math.hypot(k.v[0], k.v[2]) < 9 && !(toast && clock < toast.until)){ TRUCK.said = true; toast = {text:'They ran it off this one first.', until:clock + 4}; }
}
async function truckLoad(){
  const get = async u => { const r = await fetch(u); if(!r.ok) throw Error(u + ' ' + r.status); return r; }, [a, blob] = await Promise.all([get('models/truck.bin.gz?v=04933ec3').then(r => r.arrayBuffer()), get('models/truck.webp?v=04933ec3').then(r => r.blob())]);
  let b = a; if(new Uint8Array(a, 0, 2)[0] === 31) b = await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const hl = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), n = h.parts.reduce((t, p) => t + p.nv, 0); let o = 4 + hl; const take = (T, w, m) => { const v = new T(b.slice(o, o + m * w)); o += m * w; return v; };
  const X = take(Int16Array, 2, n), Y = take(Int16Array, 2, n), Z = take(Int16Array, 2, n), NX = take(Int8Array, 1, n), NY = take(Int8Array, 1, n), NZ = take(Int8Array, 1, n); o += o % 2; const U = take(Uint16Array, 2, n), V = take(Uint16Array, 2, n), I = take(Uint16Array, 2, h.parts.reduce((t, p) => t + p.ni, 0)), D = h.drift, G = take(Uint8Array, 1, D.nx * D.nz);
  const out = {}; let v0 = 0, i0 = 0; if(!SUMMER){ TRUCK.d = {...D, h:G}; TRUCKQ = [TRUCK.x - 7, TRUCK.x + 7, TRUCK.z - 7, TRUCK.z + 7]; TRUCK.raw = true; }      // (raw: the ground without the heap)
  for(const p of h.parts){ const from = v0, ix = I.subarray(i0, i0 + p.ni); v0 += p.nv; i0 += p.ni; if(SUMMER && p.name !== 'truck') continue; if(p.name === 'drift'){ truckHeap(ix, i => [X[i + from] / h.q, Y[i + from] / h.q, Z[i + from] / h.q, NX[i + from] / 127, NY[i + from] / 127, NZ[i + from] / 127]); continue; } const d = new Float32Array(p.ni * 8);      // summer: nothing on it, nothing round it but what grows
    ix.forEach((e, k) => { const i = e + from, x = X[i] / h.q, z = Z[i] / h.q; const y = Y[i] / h.q, nn = [NX[i] / 127, NY[i] / 127, NZ[i] / 127];
      d.set([x, y, z, ...nn, U[i] / 65535, V[i] / 65535], k * 8); });
    const vao = gl.createVertexArray(), q = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); for(const [l, c, f] of [[0, 3, 0], [1, 3, 12], [3, 2, 24]]){ gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 32, f); } gl.bindVertexArray(null); out[p.name] = {vao, n:p.ni}; }
  TRUCK.raw = false; const bmp = await createImageBitmap(blob), tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bmp); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  out.tex = tex; TRUCK.lift = oldLift(); TRUCK.m = out;
}
function truckHeap(ix, at){      // the heap: laid on the ground as it runs, in the ground's own colours and drawn with it, so no edge shows where it runs out
  const V = new Float32Array(ix.length * 10); for(let k = 0; k < ix.length; k += 3){ const T = [0, 1, 2].map(j => { const [x, h, z, a, b, c] = at(ix[k + j]), w = TRUCK.toW(x, z), g = normalAt(...w), t = .24 * smooth(.03, .5, h), n = norm(mix3(g, [a * TRUCK.c + c * TRUCK.s, b, -a * TRUCK.s + c * TRUCK.c], t)), v = vnoise(w[0] / 11, w[1] / 11) - .5, q = .03 * v; return [w[0], heightAt(...w) + h, w[1], ...n, SNOWC[0] + q, SNOWC[1] + q, SNOWC[2] + q * .7, 0]; });
    const [p, q, r] = T; if((q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]) < 0) T.reverse(); T.forEach((v, j) => V.set(v, (k + j) * 10)); }
  const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, V, gl.STATIC_DRAW); for(const [l, c, o] of [[0, 3, 0], [1, 3, 12], [2, 3, 24], [3, 1, 36]]){ gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, gl.FLOAT, false, 40, o); } gl.bindVertexArray(null); TRUCK.heap = {vao, n:ix.length};
}
function truckHeapDraw(planes, eye){ const H = TRUCK.heap; if(!H || !TRUCK.m || Math.hypot(eye[0] - TRUCK.x, eye[2] - TRUCK.z) > TRUCK.near || !planes.every(p => p[0] * TRUCK.x + p[1] * TRUCK.y + p[2] * TRUCK.z + p[3] > -7)) return; gl.bindVertexArray(H.vao); gl.drawArrays(gl.TRIANGLES, 0, H.n); }
function truckShade(eye){      // the trees' long shadows where they cross the heap (TOD.fineShade); made again when the light changes
  if(!TRUCK.heap || !TRUCK.m || Math.hypot(eye[0] - TRUCK.x, eye[2] - TRUCK.z) > 220) return null; if(TRUCK.shadeL === TOD.L) return TRUCK.shade; if(TRUCK.shade){ gl.deleteVertexArray(TRUCK.shade.vao); gl.deleteBuffer(TRUCK.shade.b); } TRUCK.shadeL = TOD.L; const list = [];
  for(const ch of CHUNKS) if(ch.x0 < TRUCK.x + 45 && ch.x1 > TRUCK.x - 45 && ch.z0 < TRUCK.z + 45 && ch.z1 > TRUCK.z - 45) for(const t of chunkTrees(ch)) if(!t.wall && !t.soft && Math.abs(t.x - TRUCK.x) < 45 && Math.abs(t.z - TRUCK.z) < 45) list.push(t);
  return TRUCK.shade = TOD.fineShade(list, (x, z) => truckHeight(x, z) !== null);
}
function oldLift(){      // what's left up the line: three posts going over, a wheel or two rusted fast, and the rope, broken and mostly under the snow
  const m = new Mesh(), G = (s, d) => heightAt(...truckLine(s, d)), at = (s, d, h) => { const p = truckLine(s, d); return [p[0], h, p[1]]; }, B = [TRUCK.u[0], 0, TRUCK.u[1]], R = [TRUCK.r[0], 0, TRUCK.r[1]], RUST = [.37, .19, .1], RUSTD = [.24, .13, .08], ROTTEN = [.37, .35, .31], ROT2 = [.29, .26, .23], OLDR = [.45, .36, .25];
  const rope = P => { for(let i = 0; i + 1 < P.length; i++) m.beam(P[i], P[i + 1], .034, .034, i & 1 ? OLDR : mul(OLDR, .84)); }, fray = (p, d) => { for(let i = 0; i < 4; i++) m.beam(p, add(p, [d[0] * .16 + (hash(i, p[0]) - .5) * .14, -.13 - .09 * hash(i, 2.2), d[2] * .16 + (hash(i, p[2]) - .5) * .14]), .013, .013, OLDR); };
  const wheels = [];
  OLDPOSTS.forEach((o, i) => { const g = G(o.s, -.62), b = at(o.s, -.62, g), U = norm(add([0, 1, 0], add(mul(B, o.lean[0]), mul(R, o.lean[1])))), P = (h, a = 0, e = 0) => add(madd(b, U, h), add(mul(A, a), mul(E, e))), A = norm(sub(R, mul(U, dot(R, U)))), E = cross(A, U), wood = i === 1 ? ROT2 : ROTTEN;
    m.beam(madd(b, U, -.6), P(o.h), .19, .19, wood); m.beam(P(2.05, -.2), P(2.05, .92), .09, .11, wood); m.beam(P(1.55, .05), P(2.0, .74), .06, .07, ROT2); for(const h of [.8, 1.2]) m.hexa([P(h, -.12, -.12), P(h, .12, -.12), P(h, .12, .12), P(h, -.12, .12), P(h + .05, -.12, -.12), P(h + .05, .12, -.12), P(h + .05, .12, .12), P(h + .05, -.12, .12)], RUSTD);      // the pole, the arm, its brace, two hoops
    if(!SUMMER){ m.beam(P(o.h + .02, -.02), P(o.h + .10, -.02), .24, .24, SNOWW); m.beam(P(2.13, -.1), P(2.13, .9), .10, .06, SNOWW); for(const [h, r] of [[-.06, .5], [.08, .34]]) for(let k = 0; k < 7; k++){ const q = t => add(b, [Math.cos(t) * r, h - .06, Math.sin(t) * r]), a = k / 7 * 6.2832, c = (k + 1) / 7 * 6.2832; m.tri(q(a), q(c), add(b, [0, h + .14, 0]), SNOWC, {dir:[0, 1, 0]}); } }
    const c = P(1.79, .62); if(o.wheel){ wheels.push(c); const n = 11, r = .27, V = (q, t, x) => add(add(madd(c, A, x), mul(U, q * Math.cos(t))), mul(E, q * Math.sin(t))); for(let k = 0; k < n; k++){ if(i === 2 && k === 4) continue; const a = k / n * 6.2832, e = (k + 1) / n * 6.2832, f = r * .82; m.hexa([V(f, a, -.055), V(f, a, .055), V(f, e, .055), V(f, e, -.055), V(r, a, -.055), V(r, a, .055), V(r, e, .055), V(r, e, -.055)], k & 1 ? RUST : RUSTD); } for(let k = 0; k < 5; k++){ const a = k / 5 * 6.2832 + .3; m.beam(V(.03, a, 0), V(.24, a, 0), .022, .022, RUST); } m.beam(madd(c, A, -.09), madd(c, A, .09), .07, .07, RUSTD); m.beam(c, P(2.05, .62), .05, .05, RUSTD); }
    else { m.beam(P(2.0, .62), P(1.72, .66), .03, .03, RUST); }
    o.c = c; o.U = U; });
  const lie = (s0, s1, d, deep) => { const P = [], n = Math.max(2, Math.round(Math.abs(s1 - s0) / .7)); for(let i = 0; i <= n; i++){ const t = i / n, s = mix(s0, s1, t), dd = d + .22 * Math.sin(s * .9) + .1 * Math.sin(s * 2.3); P.push(at(s, dd, G(s, dd) + .02 - deep * Math.abs(Math.sin(s * .47 + 1)) * (SUMMER ? .3 : 1))); } return P; };
  const hang = (a, b, sag) => { const P = []; for(let i = 0; i <= 8; i++){ const t = i / 8, p = mix3(a, b, t); p[1] -= sag * 4 * t * (1 - t); P.push(p); } return P; };
  { const l = TRUCK_PULLEY, M = TRUCK.M, a = [0, 1, 2].map(i => M[i] * l[0] + M[4 + i] * (l[1] + .13) + M[8 + i] * l[2] + M[12 + i]), f = at(3.4, .1, G(3.4, .1) + .02), g = TRUCK.toW(1.3, -3.6), h = [g[0], heightAt(...g) + .02, g[1]]; rope([...hang(h, a, .1), ...hang(a, f, .16).slice(1), ...lie(3.4, 10.4, .1, .13).slice(1)]);      // over the guide post's wheel, down, and off along the snow
    const c = OLDPOSTS[0].c, T = madd(c, OLDPOSTS[0].U, .29), q = at(10.4, .1, G(10.4, .1) - .05), e = madd(madd(T, B, .42), [0, 1, 0], -.95); rope([...hang(q, T, .42), madd(madd(T, B, .2), [0, 1, 0], -.12), madd(madd(T, B, .36), [0, 1, 0], -.5), e]); fray(e, B); }      // up over the first post's wheel, and there it parted
  { const s = 24, P = lie(s, 34, .2, .16), A = OLDPOSTS[1], k = add(A.c, mul(A.U, .24)); fray(P[0], mul(B, -1)); rope(P); rope([...hang(P[P.length - 1], k, .3), ...hang(k, at(40.5, .3, G(40.5, .3) - .04), .2).slice(1), ...lie(40.5, 57.5, .3, .15).slice(1)]); }
  { const A = OLDPOSTS[2]; rope(hang(at(57.5, .3, G(57.5, .3) - .02), madd(A.c, A.U, .28), .12)); rope(hang(madd(A.c, A.U, .28), at(63, .9, G(63, .9) - .06), .05)); }
  if(SUMMER){ const g = [[.42, .47, .2], [.5, .5, .25], [.35, .42, .18]]; for(let i = 0; i < 90; i++){ const a = i / 90 * 6.2832 * 2, k = .95 + .5 * hash(i, 9.1), p = TRUCK.toW(Math.sin(a) * 1.35 * k, -.4 + Math.cos(a) * 3.2 * k), y = heightAt(...p) - .03, h = .28 + .4 * hash(i, 4.4); for(let j = 0; j < 3; j++){ const t = hash(i, j) * 6.28, x = Math.cos(t) * .05, z = Math.sin(t) * .05, o = [(hash(j, i) - .5) * .3, h, (hash(j + 5, i) - .5) * .3]; m.tri([p[0] - x, y, p[1] - z], [p[0] + x, y, p[1] + z], [p[0] + o[0], y + h, p[1] + o[2]], g[(i + j) % 3], {dir:[0, 0, 1]}); } } }      // the grass grown up round it
  return m.upload();
}
function drawTruck(u){
  const m = TRUCK.m; if(!m) return; const C = cam.p, dc = Math.hypot(C[0] - TRUCK.x, C[2] - TRUCK.z); if(dc > TRUCK.near) return; const F = frustum(cam.VP), seen = (p, r) => F.every(q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + q[3] > -r), cf = gl.isEnabled(gl.CULL_FACE), a = seen([TRUCK.x, TRUCK.y + 1, TRUCK.z], 7), q = truckLine(32, 0), b = seen([q[0], TRUCK.y + 3, q[1]], 40); if(!a && !b) return; gl.disable(gl.CULL_FACE);
  if(a){ gl.activeTexture(gl.TEXTURE2); gl.uniform1i(u.uPaint, 2); gl.bindTexture(gl.TEXTURE_2D, m.tex); drawMesh(m.truck, TRUCK.M, {map:1, col:[1, 1, 1]}); if(m.snow) drawMesh(m.snow, TRUCK.M, {map:1, col:BUS_SNOW}); gl.activeTexture(gl.TEXTURE0); }
  if(b) drawMesh(TRUCK.lift, basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0])); if(cf) gl.enable(gl.CULL_FACE);
}
// ---- The trapper's cabin (S/dale/BRIEF.md): a small log cabin sunk into the bank at the fork of Cold Creek, heaped with snow, and the old trapline trail
// to it from the forest road, a narrow gap in the trees that crosses the creek three times. Nobody has lived there for years. No signs: old axe
// blazes on the trunks, and a rusty trap hung by the road. At the end of the trail, and at the door, he can walk up: the page round the ride
// takes over with its own pictures (the messages: DALE_PAGE). DALE.L is the HD scene's own metres (x east, y north, z up from the snow), so what's
// built here is where it is in the pictures. In summer the snow's gone: moss and grass on the roof, and the ground lower against the walls.
// Map metres: x east, y north (game z = -y)
const DALE = {at:[-1285, 490], mouth:[[-1056.5, -399.5, 7], [-1053.8, -402.2, 4.6], [-1050.2, -401.2, 8.5], [-1060.4, -393.4, 5.2], [-1046.6, -402.6, 5.4], [-1077.4, -401.8, 5], [-1081, -399.6, 8], [-1084.6, -402.2, 4.2], [-1088.4, -400.4, 7], [-1079.4, -393.6, 5.6]], end:[-1276.6, 476.2], door:[-.39, -3.0], lift:SUMMER ? .45 : 0, y:0, page:false, lock:-9, near:330, trailNear:240, parts:[], ok:false,
  trail:[[-1046.0,-414.5],[-1051.1,-411.4],[-1056.3,-408.4],[-1061.1,-404.8],[-1065.3,-400.6],[-1069.2,-396.0],[-1072.7,-391.1],[-1075.9,-386.1],[-1078.8,-380.8],[-1081.3,-375.4],[-1083.6,-369.8],[-1085.9,-364.3],[-1088.2,-358.8],[-1090.4,-353.2],[-1092.6,-347.6],[-1094.8,-342.0],[-1097.0,-336.5],[-1099.2,-330.9],[-1101.3,-325.3],[-1103.1,-319.6],[-1104.8,-313.8],[-1107.0,-308.2],[-1109.6,-302.9],[-1112.5,-297.6],[-1115.6,-292.5],[-1119.1,-287.6],[-1122.9,-283.0],[-1127.3,-278.9],[-1132.0,-275.2],[-1136.7,-271.5],[-1141.3,-267.7],[-1145.5,-263.4],[-1149.6,-259.1],[-1153.6,-254.6],[-1157.3,-249.8],[-1160.5,-244.8],[-1163.4,-239.5],[-1165.9,-234.1],[-1168.0,-228.5],[-1169.7,-222.7],[-1170.9,-216.9],[-1171.3,-210.9],[-1171.1,-204.9],[-1170.5,-199.0],[-1169.5,-193.1],[-1168.3,-187.2],[-1166.7,-181.4],[-1164.6,-175.8],[-1162.3,-170.3],[-1160.0,-164.7],[-1158.3,-159.0],[-1157.0,-153.1],[-1156.0,-147.2],[-1155.3,-141.3],[-1155.0,-135.3],[-1155.0,-129.3],[-1155.4,-123.3],[-1156.2,-117.4],[-1157.5,-111.5],[-1159.0,-105.8],[-1161.0,-100.1],[-1163.3,-94.6],[-1166.1,-89.2],[-1169.2,-84.2],[-1172.8,-79.4],[-1176.9,-75.0],[-1181.5,-71.2],[-1186.4,-67.6],[-1191.2,-64.1],[-1196.0,-60.5],[-1200.8,-56.9],[-1205.6,-53.4],[-1210.3,-49.6],[-1214.5,-45.4],[-1218.5,-40.9],[-1222.2,-36.2],[-1225.5,-31.2],[-1228.2,-25.9],[-1230.3,-20.2],[-1231.7,-14.4],[-1232.6,-8.5],[-1233.0,-2.5],[-1233.0,3.5],[-1232.4,9.4],[-1231.1,15.3],[-1229.5,21.1],[-1228.1,26.9],[-1227.1,32.8],[-1226.8,38.8],[-1226.8,44.8],[-1227.1,50.8],[-1227.7,56.7],[-1228.7,62.6],[-1230.3,68.4],[-1232.4,74.0],[-1234.9,79.5],[-1237.3,84.9],[-1239.5,90.5],[-1241.3,96.2],[-1243.0,102.0],[-1244.4,107.8],[-1245.5,113.7],[-1246.0,119.6],[-1245.7,125.6],[-1244.8,131.5],[-1243.3,137.4],[-1241.3,143.0],[-1238.7,148.4],[-1235.4,153.4],[-1231.6,158.0],[-1227.6,162.4],[-1223.3,166.7],[-1218.8,170.6],[-1214.0,174.2],[-1209.2,177.7],[-1204.3,181.2],[-1199.3,184.5],[-1194.3,187.9],[-1189.6,191.5],[-1185.4,195.8],[-1181.5,200.3],[-1177.9,205.1],[-1174.8,210.2],[-1172.2,215.6],[-1170.2,221.3],[-1168.6,227.1],[-1167.6,233.0],[-1167.0,238.9],[-1167.1,244.9],[-1167.9,250.8],[-1169.4,256.6],[-1171.1,262.4],[-1172.8,268.1],[-1174.0,274.0],[-1174.9,279.9],[-1175.6,285.9],[-1176.1,291.8],[-1176.3,297.8],[-1176.0,303.8],[-1174.9,309.7],[-1173.0,315.4],[-1170.8,321.0],[-1169.0,326.7],[-1168.0,332.6],[-1167.9,338.6],[-1168.4,344.5],[-1169.6,350.4],[-1171.3,356.1],[-1173.6,361.7],[-1176.4,366.9],[-1179.6,372.0],[-1183.0,377.0],[-1186.5,381.9],[-1190.0,386.7],[-1193.6,391.5],[-1197.3,396.2],[-1201.2,400.7],[-1205.2,405.2],[-1209.5,409.4],[-1213.9,413.4],[-1218.5,417.3],[-1223.2,421.0],[-1227.9,424.7],[-1232.6,428.5],[-1237.2,432.2],[-1242.0,435.9],[-1246.7,439.6],[-1251.3,443.4],[-1255.9,447.3],[-1260.4,451.3],[-1264.6,455.5],[-1268.0,460.4],[-1270.7,465.8],[-1273.7,471.0],[-1276.6,476.2]],
  blaze:[[27, 1, 14.5, 1], [23, -1, 13], [57, -1, 13.5], [122, 1, 15], [196, -1, 14], [268, 1, 13], [352, -1, 15], [446, 1, 14], [530, -1, 13.5], [612, 1, 14.5], [716, -1, 14], [792, 1, 13], [872, -1, 15], [950, -1, 14]],      // metres along the trail, which side, how tall; the first has the trap. mouth: spruce thick along the road either side of where it leaves, so the gap is a gap
  old:[[2.9, -11.2, 15], [7.1, -7.9, 14.5], [-4.75, -2.9, 16], [-2.75, -3.75, 15.5], [-2.7, 3.9, 15], [1.7, 4.4, 14], [4.6, 1.9, 16], [-5.4, 1.7, 15.5], [7.6, -2.6, 13.5], [-6.3, -7.2, 14.5], [12.4, -13.4, 15]],      // the big old spruce about the cabin: x, y (its own metres), how tall
  young:[[-3.9, 4.6, 3.6], [3.5, 3.6, 2.8], [9.2, -5.2, 3.2], [-6.6, -3.4, 4.2], [8.2, 1.2, 4.6], [-1.0, 5.6, 5], [-7.4, -.8, 3], [12.2, -8.2, 3.4]]};
const daleL = (x, y, z = 0) => [DALE.at[0] + x, DALE.y + DALE.lift + z, -(DALE.at[1] + y)];
function daleTrail(){      // among the old trails, before the trees and (in summer) the fords are worked out
  if(DALE_ON) ((VJ.clearings ||= {}).oldtrails ||= []).push({name:'Old trapline trail up Cold Creek', kind:'old trail', points:DALE.trail, width:3.5}); }
function daleRoute(){      // R puts the sled back on it, too
  if(!DALE_ON) return; const p = DALE.trail; for(let i = 2; i < p.length - 1; i++){ const a = p[i - 1], b = p[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); TRAILPTS.push({x:p[i][0], z:-p[i][1], dx:(b[0] - a[0]) / l, dz:-(b[1] - a[1]) / l, name:'trapline'}); } }
function daleGround(){      // a level place for it dug into the bank, and for the sled at the end of the trail (it would roll away), in the 7.5 m ground itself, well clear of the creek; after the ice is laid
  if(!DALE_ON) return; const [cx, cy] = [DALE.at[0] + 1, DALE.at[1] - 2]; DALE.y = baseHeight(DALE.at[0], -DALE.at[1]) - .35;
  const i0 = Math.round((cx - X0) / CELL), j0 = Math.round((-cy - Z0) / CELL), nh = []; for(let dj = -4; dj <= 4; dj++) for(let di = -4; di <= 4; di++){ const q = (j0 + dj) * NC + i0 + di, x = X0 + (i0 + di) * CELL, z = Z0 + (j0 + dj) * CELL, w = Math.max(smooth(21, 9.5, Math.hypot(x - cx, -z - cy)), smooth(16, 9, Math.hypot(x - DALE.end[0], -z - DALE.end[1])));
    if(w <= 0 || SURF[q] !== POWDER || FZ && FZ.mask[q]) continue; nh.push([q, (DALE.y - HT[q]) * w]); } for(const [q, d] of nh){ HT[q] += d; if(HT0) HT0[q] += d; }
  if(!SUMMER) DALEQ = [DALE.at[0] - 5, DALE.at[0] + 5, -DALE.at[1] - 5, -DALE.at[1] + 5.5];
}
function daleDrift(x, y){      // how deep it has drifted there (the cabin's metres), as in the HD scene: to the sill on the window side, a lip slid off each eave, a heap either side of the door
  const b = Math.hypot(Math.max(0, Math.abs(x) - 1.6), Math.max(0, Math.abs(y) - 2.05)), s = (a, c, v) => smooth(a, c, v), f = .78 + .5 * vnoise(x * 1.3 + 7, y * 1.3 + 3);
  let h = .5 * Math.exp(-((b / .6) ** 1.4)) * s(.8, 1.5, x) + .42 * Math.exp(-((b / .6) ** 1.4)) * s(1.5, 2.1, y) + .28 * Math.exp(-((b / .5) ** 1.4)) * s(1, 1.5, -x);
  h += .3 * Math.exp(-(((Math.abs(x) - 2.65) / .5) ** 2)) * s(2.9, 2, Math.abs(y + .2)) + .3 * Math.exp(-((Math.max(0, -2.1 - y) / .6) ** 1.5)) * s(-1.9, -2.05, y) * Math.max(s(.1, .6, x), s(-.86, -1.2, x)) * s(2.9, 2.1, Math.abs(x));
  h += .2 * Math.exp(-(((x + 2.4) / 1.1) ** 2) - ((y + .1) / 1.6) ** 2); return h * f * s(5, 3.6, Math.max(Math.abs(x), Math.abs(y + .25)));
}
function daleHeight(x, z){ const q = DALEQ, h = daleDrift(x - DALE.at[0], -z - DALE.at[1]); if(h < .02) return null; DALEQ = null; const g = heightAt(x, z); DALEQ = q; return g + h; }
function daleNormal(x, z){ const e = .2; return daleHeight(x, z) === null ? null : norm([heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)]); }
const daleEnd = (() => { const [ax, ay] = DALE.end, bx = DALE.at[0] + DALE.door[0], by = DALE.at[1] + DALE.door[1]; return [ax, ay, bx, by]; })();
function daleClear(x, z){      // where no tree of the forest's own may stand: on it, about the door, and between the end of the trail and the door
  if(!DALE_ON) return false; const y = -z, lx = x - DALE.at[0], ly = y - DALE.at[1]; if(Math.abs(lx) > 24 || Math.abs(ly) > 26) return false;
  return Math.hypot(Math.max(0, Math.abs(lx + .6) - 2.6), Math.max(0, Math.abs(ly) - 2.4)) < 2.6 || segD(x, y, ...daleEnd)[0] < 3.6 || Math.hypot(lx + 3.7, ly + 3.3) < 3 || Math.hypot(lx - 1.5, ly + 5) < 4 || DALE.old.some(t => Math.hypot(lx - t[0], ly - t[1]) < 2.2);
}
const dalePt = s => { const P = DALE.trail, st = 6, i = clamp(Math.floor(s / st), 0, P.length - 2), t = clamp(s / st - i, 0, 1), a = P[i], b = P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [mix(a[0], b[0], t), mix(a[1], b[1], t), (b[0] - a[0]) / l, (b[1] - a[1]) / l]; };      // a place on the trail, and the way it goes there
const DALE_C = {bark:[.262, .232, .2], log:[[.4, .315, .24], [.34, .26, .2], [.45, .385, .32], [.37, .3, .25]], butt:[.62, .56, .47], moss:SUMMER ? [.3, .38, .17] : [.22, .23, .15], plank:[[.44, .4, .36], [.5, .46, .41], [.39, .345, .3], [.47, .42, .36]], pole:[[.36, .27, .19], [.42, .33, .24], [.31, .24, .18]],
  rust:[.46, .25, .13], rust2:[.35, .2, .12], sod:SUMMER ? [.34, .42, .18] : [.21, .17, .1], snow:[.93, .955, 1], cut:[.78, .64, .42], ash:[[.64, .55, .4], [.55, .49, .4], [.68, .58, .42]], rope:[.6, .5, .33], dark:[.09, .075, .06], glass:[.3, .34, .36], split:[[.66, .52, .35], [.56, .43, .29], [.6, .5, .38], [.48, .37, .26]]};
const dalePick = (a, h) => a[Math.min(a.length - 1, Math.floor(h * a.length))];
function daleLog(m, a, b, r0, r1, col, n = 6, ends = DALE_C.butt){      // a log from a to b, its sides each a shade of their own, its ends sawn
  const d = norm(sub(b, a)), s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0], d)), u = cross(d, s), R = (p, r) => Array.from({length:n}, (_, k) => { const t = (k + .5) * 2 * Math.PI / n; return add(p, add(mul(s, Math.cos(t) * r), mul(u, Math.sin(t) * r))); }), A = R(a, r0), B = R(b, r1), c = mul(add(a, b), .5), q = hash(a[0] * 3.1 + a[1] * 7.7, b[2] * 1.7 + b[1]);
  for(let k = 0; k < n; k++){ const e = (k + 1) % n, v = .86 + .24 * hash(k * 1.7 + q, q * 9); m.quad(A[k], A[e], B[e], B[k], col.map(w => w * v), c); if(ends){ m.tri(a, A[k], A[e], ends, {dir:mul(d, -1)}); m.tri(b, B[k], B[e], ends, {dir:d}); } }
}
function daleGrid(m, nx, ny, P, C, skip){      // a smooth surface: P(u, v) for u, v in 0..1, lit as one skin; C: its colour, from the point and its normal
  const p = [], n = [], w = nx + 1; for(let j = 0; j <= ny; j++) for(let i = 0; i <= nx; i++) p.push(P(i / nx, j / ny));
  for(let j = 0; j <= ny; j++) for(let i = 0; i <= nx; i++){ const a = p[j * w + Math.max(0, i - 1)], b = p[j * w + Math.min(nx, i + 1)], c = p[Math.max(0, j - 1) * w + i], d = p[Math.min(ny, j + 1) * w + i]; let q = norm(cross(sub(b, a), sub(d, c))); if(q[1] < 0) q = mul(q, -1); n.push(q); }
  for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++){ const k = j * w + i, q = [k, k + 1, k + w + 1, k + w]; if(skip && skip(q.map(e => p[e]))) continue; for(const t of [[0, 1, 2], [0, 2, 3]]){ let [a, b, c] = t.map(e => q[e]); if(cross(sub(p[b], p[a]), sub(p[c], p[a]))[1] < 0) [b, c] = [c, b]; for(const e of [a, b, c]) m.d.push(...p[e], ...n[e], ...C(p[e], n[e])); } }
}
const daleSnowC = (p, n) => { const v = (vnoise(p[0] * 2.1, p[2] * 2.1) - .5) * .05 - .1 * (1 - n[1]); return [DALE_C.snow[0] + v, DALE_C.snow[1] + v * .9, DALE_C.snow[2] + v * .5]; };
const daleMossC = (p, n) => { const v = vnoise(p[0] * 2.7, p[2] * 2.7), w = vnoise(p[0] * .9 + 5, p[2] * .9); return mix3(mix3([.25, .36, .13], [.45, .5, .2], v), [.55, .5, .27], .55 * w * w).map(c => c * (.8 + .2 * n[1])); };
// The cabin, as it's built in the HD scene (S/trapper): walls of nine logs notched at the corners, moss between them; a low roof of poles and sod out
// over the door; a stovepipe through it with an old drum for a collar; the lean-to with its wood on the west side; what was left by the door
function daleCabin(){
  const m = new Mesh(), C = DALE_C, z0 = SUMMER ? -.45 : -.2, Y = [], T = (x, y, z) => { const p = daleL(x, y, z); p[1] += -.024 * x - .019 * y; return p; };      // T: the whole of it has settled towards its north-east corner
  const WX = 1.55, WY = 2, ZT = 1.195, ZR = 1.74, roof = (x, y) => ZR - .35 * Math.abs(x) - .1 * Math.max(0, 1 - (y / 2.1) ** 2) * (1 - .22 * Math.min(2, Math.abs(x))), h = (a, b) => hash(a * 1.37 + .3, b * 2.11 + .7), wall = (a, b, k) => daleLog(m, a, b, .092 + .02 * h(k, 1), .092 + .02 * h(k, 2), dalePick(C.log, h(k, 3)));
  for(const [x, y, X, Q] of [[-WX, -WY, -WX, WY], [WX, -WY, WX, WY], [-WX, WY, WX, WY], [-WX, -WY, WX, -WY]]) m.quad(T(x, y, z0), T(X, Q, z0), T(X, Q, ZT), T(x, y, ZT), C.moss, daleL(0, 0, .5));      // what's stuffed between the logs
  for(const y of [-WY, WY]) m.tri(T(-WX, y, ZT), T(WX, y, ZT), T(0, y, ZR), C.moss, daleL(0, 0, 1));
  for(let k = 0; k < 9; k++){ const z = -.42 + k * .19; if(z < z0 - .1) continue; for(const s of [-1, 1]) wall(T(s * WX, -WY - .2 - .24 * h(k, s), z), T(s * WX, WY + .18 + .2 * h(k, s + 5), z), k + s * 20); }
  for(let k = 0; k < 10; k++){ const z = -.42 + (k - .5) * .19; if(z < z0 - .1) continue; const e = q => .2 + .24 * h(k, q); wall(T(-WX - e(6), WY, z), T(WX + e(7), WY, z), k + 60); if(z > .98) wall(T(-WX - e(8), -WY, z), T(WX + e(9), -WY, z), k + 80); else { wall(T(-WX - e(8), -WY, z), T(-.76, -WY, z), k + 80); wall(T(-.02, -WY, z), T(WX + e(9), -WY, z), k + 90); } }
  for(let k = 0, z = 1.385; z < ZR - .1; k++, z += .18) for(const s of [-1, 1]) wall(T(-(ZR - z) / .35 + .06, s * WY, z), T((ZR - z) / .35 - .06, s * WY, z), k + s * 30);
  // the door, its planks gone grey, a frame round it; the window, dark
  { const y = -WY - .02, W4 = [-.72, -.565, -.39, -.225, -.06]; for(let k = 0; k < 4; k++) m.quad(T(W4[k] + .008, y, z0), T(W4[k + 1] - .008, y, z0), T(W4[k + 1] - .008, y, .95 - .012 * (k % 2)), T(W4[k] + .008, y, .95 - .012 * (k % 2)), C.plank[k], daleL(0, 0, .4)); m.quad(T(-.74, y + .015, z0), T(-.04, y + .015, z0), T(-.04, y + .015, .98), T(-.74, y + .015, .98), C.dark, daleL(0, 0, .4));
    for(const x of [-.77, -.01]) m.beam(T(x, y - .03, z0), T(x, y - .03, 1.0), .085, .2, C.plank[2]); m.beam(T(-.84, y - .03, 1.02), T(.06, y - .03, 1.0), .2, .075, C.plank[0]); m.beam(T(-.655, y - .05, .26), T(-.655, y - .05, .49), .035, .05, C.log[1]); for(const z of [-.1, .72]) if(z > z0) m.beam(T(-.06, y - .012, z), T(-.36, y - .012, z), .02, .045, C.rust2); }
  { const x = WX + .09; m.quad(T(x, -.3, .38), T(x, .28, .38), T(x, .28, .8), T(x, -.3, .8), C.glass, daleL(0, 0, .5)); for(const [a, b] of [[[-.34, .36], [.32, .36]], [[-.34, .81], [.32, .81]], [[-.32, .34], [-.32, .82]], [[.3, .34], [.3, .82]], [[-.02, .38], [-.02, .8]]]) m.beam(T(x + .01, ...a), T(x + .01, ...b), .06, .05, C.plank[3]); }
  // the roof: the ridge and the purlins out over the door, poles side by side, their ends ragged along the eaves, a board along the front, then the sod
  for(const [x, r] of [[0, .105], [-.8, .088], [.8, .088], [-1.55, .092], [1.55, .092]]) for(const [a, b] of [[-2.9 - .12 * h(x, 4), -1.9], [1.9, 2.38 + .1 * h(x, 5)]]) daleLog(m, T(x, a, roof(x, a) - r - .01), T(x, b, roof(x, b) - r - .01), r, r, C.log[1]);
  for(const s of [-1, 1]){ const N = 5; for(let i = 0; i < N; i++){ const a = -2.8 + 5.12 * i / N, b = -2.8 + 5.12 * (i + 1) / N, X = s * 2.02, q = (x, y, z) => T(x, y, roof(x, y) + z); m.quad(q(0, a, 0), q(0, b, 0), q(X, b, 0), q(X, a, 0), C.pole[2].map(v => v * .8), {dir:[0, -1, 0]}); m.quad(q(X, a, .08), q(X, b, .08), q(X, b, .24), q(X, a, .24), C.sod, {dir:[s, 0, 0]}); }
    for(let i = 0; i < 17; i++){ const y = -2.76 + 5.02 * i / 16, x = s * (2.06 + .1 * h(i, s)); m.beam(T(s * 1.5, y, roof(1.5, y) + .045), T(x, y + .03 * h(i, 9), roof(2.05, y) + .045), .1, .08, dalePick(C.pole, h(i, s + 3))); }
    for(const y of [-2.82, 2.34]){ m.beam(T(0, y, roof(0, y) + .06), T(s * 2.16, y - .02 * s, roof(2.16, y) + .05), .07, .09, C.pole[1]); m.quad(T(0, y, roof(0, y) + .09), T(s * 2.02, y, roof(2.02, y) + .09), T(s * 2.02, y, roof(2.02, y) + .24), T(0, y, roof(0, y) + .24), C.sod, {dir:[0, 0, y < 0 ? 1 : -1]}); } }
  const deep = (x, y) => { if(SUMMER) return .06 + .1 * vnoise(x * 1.7 + 3, y * 1.7); let t = .44 + .3 * (vnoise(x * .9 + 11, y * .8 + 4) - .5) + .1 * (vnoise(x * 2.6, y * 2.4) - .5) + .12 * smooth(-.1, -1.2, x) - .12 * Math.exp(-(((x - .15) / .4) ** 2)); t *= 1 - .75 * smooth(1.2, .35, Math.hypot((x - 2) / .8, (y + 2.3) / 1.1)); return t * (1 - .8 * Math.exp(-((Math.hypot(x + 1.12, y + .62) / .3) ** 4))); };      // a winter's snow: deep in the lee, thin over the ridge and round the pipe, a piece gone off the south-east corner
  const RX = SUMMER ? 2.06 : 2.2, y0 = SUMMER ? -2.86 : -3.02, y1 = SUMMER ? 2.4 : 2.56, nx = 14, ny = 13, sq = v => { const a = 2 * v - 1; return (a * (1.32 - .32 * a * a) + 1) / 2; };      // (closer together towards the edges, where it rounds over)
  daleGrid(m, nx, ny, (u, v) => { const x = -RX + 2 * RX * sq(u), y = y0 + (y1 - y0) * sq(v), d = Math.min(RX - Math.abs(x), y - y0, y1 - y), R = SUMMER ? .12 : .34, e = Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, d / R)) ** 2)), w = SUMMER ? 0 : .13 * (vnoise(x * 1.4 + 2, y * 1.4 + 8) - .5) * (1 - Math.min(1, d / .6)); return T(x * (1 + w), y * (1 + w * .7), roof(Math.min(2.1, Math.abs(x)), y) + (SUMMER ? .2 : .17) + deep(x, y) * (.06 + .94 * e) - (SUMMER ? 0 : .12 * (1 - Math.min(1, d / .5)) ** 2)); }, SUMMER ? daleMossC : daleSnowC);
  if(!SUMMER){ const P = [], q = 26; for(let i = 0; i < q; i++){ const t = i / q * 4, k = Math.floor(t), f = t - k, x = [-RX + 2 * RX * f, RX, RX - 2 * RX * f, -RX][k], y = [y0, y0 + (y1 - y0) * f, y1, y1 - (y1 - y0) * f][k]; P.push([x, y]); } const w = (x, y) => .13 * (vnoise(x * 1.4 + 2, y * 1.4 + 8) - .5), lip = ([x, y]) => T(x * (1 + w(x, y)), y * (1 + w(x, y) * .7), roof(2.1 < Math.abs(x) ? 2.1 : x, y) + .05 + deep(x, y) * .06), inn = ([x, y]) => T(x * .9, y * .93, roof(x * .9, y * .93) + .1); for(let i = 0; i < q; i++){ const a = P[i], b = P[(i + 1) % q]; m.quad(lip(a), lip(b), inn(b), inn(a), [.7, .77, .9], {dir:[0, -1, 0]}); } }      // the underside of the lip
  else for(let i = 0; i < 60; i++){ const s = i % 3 ? (i % 2 ? 1 : -1) : 0, x = s ? s * (.3 + 1.75 * h(i, 21)) : (h(i, 22) - .5) * 3.8, y = s ? -2.7 + 5 * h(i, 23) : -2.84, z = roof(x, y) + .24 + deep(x, y), t = 6.28 * h(i, 24), l = .16 + .2 * h(i, 25), g = mix3([.36, .47, .17], [.62, .57, .3], h(i, 26)); m.tri(T(x - .06 * Math.cos(t), y - .06 * Math.sin(t), z), T(x + .06 * Math.cos(t), y + .06 * Math.sin(t), z), T(x + .1 * (h(i, 27) - .5), y + .1 * (h(i, 28) - .5), z + l), g, {dir:[0, .3, 1]}); m.tri(T(x - .06 * Math.sin(t), y + .06 * Math.cos(t), z), T(x + .06 * Math.sin(t), y - .06 * Math.cos(t), z), T(x, y, z + l), g, {dir:[1, .3, 0]}); }      // grass gone to seed
  // the stovepipe, elbowed a little, its tin hat gone sideways
  { const [x, y] = [-1.12, -.62], r = roof(x, y), P = T(x, y, 0), Q = T(x + .05, y - .04, r + 1.42); m.cone(P[0], P[1] + r + .08, P[2], .2, .21, .4, 8, C.rust2); daleLog(m, T(x, y, r), T(x + .01, y, r + .8), .085, .085, C.rust, 7, null); daleLog(m, T(x + .01, y, r + .78), Q, .085, .08, C.rust2, 7, C.dark); m.cone(Q[0] + .03, Q[1] + .07, Q[2], .17, .001, .12, 8, C.rust); m.beam(add(Q, [0, -.05, 0]), add(Q, [.03, .1, 0]), .05, .02, C.rust2); if(!SUMMER) m.cone(Q[0] + .03, Q[1] + .13, Q[2], .12, .03, .09, 7, C.snow); }
  // the lean-to: three posts, a roof of poles, the snow it sags under, and split wood nobody came back for
  { const lz = (x, y) => .93 - .42 * (-x - 1.66) - .08 * Math.sin(Math.PI * clamp((y + 1.55) / 2.9, 0, 1)) * (-x - 1.66), P = SUMMER ? daleMossC : daleSnowC; for(const y of [-1.47, -.1, 1.25]) daleLog(m, T(-2.92, y, z0 - .1), T(-2.92, y, lz(-2.92, y)), .055, .045, C.pole[0], 5); daleLog(m, T(-2.92, -1.75, lz(-2.92, 0) + .02), T(-2.92, 1.5, lz(-2.92, 0) + .02), .055, .05, C.pole[1], 5);
    for(let i = 0; i < 12; i++){ const y = -1.5 + 2.8 * i / 11; m.beam(T(-1.62, y, lz(-1.62, y) + .08), T(-3.06 - .16 * h(i, 31), y, lz(-3.1, y) + .08), .13, .08, dalePick(C.pole, h(i, 32))); }
    const t = (x, y) => SUMMER ? .05 : .27 + .12 * vnoise(x * 2, y * 1.6); daleGrid(m, 6, 9, (u, v) => { const x = -1.64 - 1.42 * sq(u), y = -1.6 + 3.02 * sq(v), d = Math.min(-x < 1.9 ? 9 : 3.06 + x, y + 1.6, 1.42 - y), e = Math.sqrt(Math.max(0, 1 - (1 - Math.min(1, d / .22)) ** 2)); return T(x, y, lz(x, y) + .11 + t(x, y) * e); }, P);
    const a = -1.32, b = 1.05, top = .5; m.quad(T(-2.18, a, top), T(-2.18, b, top), T(-2.62, b, top), T(-2.62, a, top), C.split[3], {dir:[0, 1, 0]}); for(let r = 0; r < 6; r++) for(let i = 0; i < 13; i++){ const y = a + (b - a) * i / 13, Y2 = a + (b - a) * (i + 1) / 13, z = top - .115 * r, c = dalePick(C.split, h(i, r + 40)), o = .05 * h(i * 3, r); if(z < z0) continue; m.quad(T(-2.6 - o, y + .01, z - .11), T(-2.6 - o, Y2 - .01, z - .11), T(-2.6 - o, Y2 - .02, z), T(-2.6 - o, y + .02, z), c, {dir:[-1, 0, 0]}); if(i === 0) m.quad(T(-2.18, a, z - .11), T(-2.62, a, z - .11), T(-2.62, a, z - .005), T(-2.18, a, z - .005), c.map(v => v * .85), {dir:[0, 0, 1]}); } }
  // by the door: stretching boards to the right of it, the toboggan stood up to the left, a tub upside down
  for(const [x, L, w, tl, c] of [[.42, .95, .18, .05, 0], [.61, 1.06, .21, -.03, 1], [.82, .7, .13, .1, 2], [.97, .78, .14, -.13, 1], [1.18, .94, .17, -.06, 0]]){ const col = [C.ash[1], C.plank[1], C.split[1]][c], q = (u, v, e) => T(x + u + tl * v * L, -2.3 + .15 * v - e, z0 * (1 - v) + L * v), O = [[-w / 2, 0], [w / 2, 0], [w * .42, .7], [w * .22, .93], [0, 1], [-w * .22, .93], [-w * .42, .7]]; for(const [e, d] of [[.02, 1], [-.005, -1]]) for(let i = 1; i < 6; i++) m.tri(q(...O[0], e), q(...O[i], e), q(...O[i + 1], e), col, {dir:[0, .1, d]}); for(let i = 1; i < 7; i++){ const a = O[i], b = O[(i + 1) % 7]; m.quad(q(...a, .02), q(...b, .02), q(...b, -.005), q(...a, -.005), col.map(v => v * .7), T(x, -2.25, .4)); } }
  { const S = v => { if(v <= 1.4) return [0, v]; const a = (v - 1.4) / .15; return [.15 - .15 * Math.cos(a), 1.4 + .15 * Math.sin(a)]; }, at = (k, v, e = 0) => { const [o, l] = S(v); return T(-1.13 + k * .083, -2.52 - o * 1.05 + l * .25 - e, -.42 + l * .965 + (SUMMER ? 0 : .04)); }, V = [0, .7, 1.4, 1.5, 1.6, 1.71, 1.82, 1.92]; for(let k = -2; k < 3; k++) for(let i = 0; i < V.length - 1; i++){ if(k === 1 && i > 5) continue; const p = [at(k - .47, V[i]), at(k + .47, V[i]), at(k + .47, V[i + 1]), at(k - .47, V[i + 1])], c = C.ash[(k + 6) % 3], n = cross(sub(p[1], p[0]), sub(p[3], p[0])); m.quad(...p, c, {dir:n}); m.quad(...p, c.map(v => v * .72), {dir:mul(n, -1)}); }
    for(const v of [.55, .95, 1.36]) m.beam(at(-2.7, v, .02), at(2.7, v, .02), .03, .04, C.plank[2]); for(const k of [-2.3, 2.3]) m.beam(at(k, .5, .04), at(k, 1.4, .04), .018, .018, C.rope); }
  { const p = daleL(-2.1, -3.25), y = heightAt(p[0], p[2]); m.cone(p[0], y - .04, p[2], .25, .2, .26, 9, C.rust); if(!SUMMER) m.cone(p[0], y + .22, p[2], .21, .1, .13, 9, C.snow); else m.cone(p[0], y + .2, p[2], .17, .15, .025, 9, C.moss); }
  // the sawhorse with a stick of wood still in it, the chopping block
  { const c = daleL(1.98, -2.98), g = heightAt(c[0], c[2]), a = 17 * Math.PI / 180, q = (x, y, z) => [c[0] + x * Math.cos(a) - y * Math.sin(a), g + z - (SUMMER ? 0 : .12), c[2] - x * Math.sin(a) - y * Math.cos(a)]; for(const x of [-.34, .34]) for(const s of [-1, 1]) daleLog(m, q(x, -.28 * s, -.1), q(x, .2 * s, .92), .035, .03, C.pole[0], 5); for(const s of [-1, 1]) daleLog(m, q(-.42, -.13 * s, .36), q(.42, -.13 * s, .36), .025, .025, C.pole[1], 5); daleLog(m, q(-.72, 0, .7), q(.76, .02, .73), .085, .07, C.pole[2], 7);
    if(!SUMMER) for(const [u, v] of [[-.66, .06], [.12, .7]]) daleGrid(m, 5, 2, (i, j) => q(mix(u, v, i), (j - .5) * .2, .76 + .13 * Math.sin(Math.PI * Math.min(1, i * 1.02)) ** .5 * Math.sin(Math.PI * j)), daleSnowC); }
  { const p = daleL(2.85, -4.2), y = heightAt(p[0], p[2]); m.cone(p[0], y - .2, p[2], .23, .2, .46, 8, C.pole[0], C.butt); if(!SUMMER) m.cone(p[0], y + .25, p[2], .21, .11, .15, 8, C.snow); }
  // the meat pole, high between two trees, an old end of rope on it with its hook
  { const [a, b] = [DALE.old[2], DALE.old[3]], A = daleL(a[0], a[1] - .3, 2.42), B = daleL(b[0], b[1] - .3, 2.3), d = norm(sub(B, A)), p0 = madd(A, d, -.55), p1 = madd(B, d, .45), k = mix3(p0, p1, .62), e = add(k, [0, -.75, 0]); daleLog(m, p0, p1, .065, .05, C.pole[1], 6); if(!SUMMER) for(const [u, v] of [[.12, .46], [.52, .93]]) daleGrid(m, 5, 2, (i, j) => add(mix3(p0, p1, mix(u, v, i)), [(j - .5) * .12, .05 + .09 * Math.sin(Math.PI * j) * Math.sin(Math.PI * i) ** .4, 0]), daleSnowC); m.beam(add(k, [0, .07, 0]), e, .03, .03, C.rope); m.beam(e, add(e, [.02, -.12, 0]), .025, .025, C.rust2); m.beam(add(e, [.02, -.12, 0]), add(e, [.1, -.08, 0]), .025, .025, C.rust2); for(const p of [A, B]) m.cone(p[0], p[1] - .04, p[2] - .3, .262, .262, .07, 8, C.rope); }
  return m;
}
function daleSnow(){      // the snow drifted about it, exactly as it's walked on
  const m = new Mesh(); daleGrid(m, 25, 25, (u, v) => { const x = DALE.at[0] - 5 + 10 * u, z = -DALE.at[1] - 5 + 10.5 * v; return [x, heightAt(x, z) + .005, z]; }, daleGroundC, Q => Q.every(p => { const x = p[0] - DALE.at[0], y = -p[2] - DALE.at[1]; return daleDrift(x, y) < .012 || Math.abs(x) < 1.5 && Math.abs(y) < 1.9; }));
  return m;
}
const daleGroundC = p => { const v = vnoise(p[0] / 11, p[2] / 11) - .5; return [SNOWC[0] + .03 * v, SNOWC[1] + .03 * v, SNOWC[2] + .02 * v]; };      // as groundColour has it
function daleTrunk(m, x, y, H, r, faces){      // an old spruce's bare foot, over its card's; faces: the ways its old blazes look (map directions), grey-yellow wood in a lip of healed bark
  const g = heightAt(x, -y), h = .172 * H + .1, a = [x, g - .3, -y], n = 8, c = DALE_C.bark, q = hash(x, y), R = (z, s) => Array.from({length:n}, (_, k) => { const t = (k + q) * 2 * Math.PI / n; return [x + Math.cos(t) * r * s, g + z, -y + Math.sin(t) * r * s]; }), L = [R(-.3, 1.75), R(.28, 1.12), R(h, .86)];
  for(let j = 0; j < 2; j++) for(let k = 0; k < n; k++){ const e = (k + 1) % n; m.quad(L[j][k], L[j][e], L[j + 1][e], L[j + 1][k], c.map(v => v * (.8 + .36 * hash(k + q * 7, j + 2))), [x, g + (j ? h * .6 : 0), -y]); }
  for(const [dx, dy, z] of faces || []){ const o = r * 1.03, s = [dy, -dx], P = (u, v, e) => [x + dx * (o + e) + s[0] * u, g + z + v, -y - dy * (o + e) - s[1] * u], d = {dir:[dx, 0, -dy]}, O = (w, l, e, col) => { const V = [[-w * .8, -l], [w * .7, -l * .94], [w, -l * .3], [w * .85, l * .7], [w * .1, l], [-w * .8, l * .75], [-w, -l * .2]]; for(let i = 1; i < 6; i++) m.tri(P(...V[0], e), P(...V[i], e), P(...V[i + 1], e), col, d); }; O(.17, .36, .0, [.2, .145, .1]); O(.12, .28, .015, DALE_C.cut); O(.05, .2, .022, [.6, .47, .3]); }
}
function daleTrap(m, x, y, g, d){      // a big old trap hung by its chain from a dead limb, on the side of the tree the road is; d: that way
  const s = [d[1], -d[0]], P = (u, v, z) => [x + d[0] * u + s[0] * v, g + z, -(y + d[1] * u + s[1] * v)], C = DALE_C; daleLog(m, P(.15, 0, 2.02), P(1.02, .06, 2.2), .05, .022, C.pole[0], 5); daleLog(m, P(.7, .04, 2.13), P(.95, .3, 2.3), .022, .01, C.pole[0], 4, null);
  const h = .8, top = 2.13, q = (v, z) => P(h, .04 + v, z); m.beam(q(0, top + .05), q(0, top - .3), .03, .03, C.rust2); for(const z of [.08, .17, .26]) m.beam(q(-.03, top - z), q(.03, top - z), .05, .04, C.rust);
  const c = top - .62; for(const t of [-1, 1]){ let p = q(t * .03, c + .3); for(let i = 1; i <= 5; i++){ const a = i / 5 * Math.PI, n = q(t * (.03 + .21 * Math.sin(a)), c + .3 * Math.cos(a)); m.beam(p, n, .035, .05, C.rust); if(i > 1 && i < 5) m.beam(n, q(t * (.03 + .13 * Math.sin(a)), c + .2 * Math.cos(a)), .02, .02, C.rust); p = n; } }
  m.beam(q(0, c - .3), q(0, c - .72), .05, .07, C.rust2); m.beam(q(0, c + .3), q(0, c - .3), .025, .03, C.rust2); const e = c - .02; m.cone(...q(0, e), .07, .07, .03, 7, C.rust);
}
function dalePart(m, tex){ const M = m.upload();
  if(tex){ const n = m.d.length / 9, f = new Float32Array(n * 2), b = gl.createBuffer(); for(let i = 0; i < n; i++){ const gx = clamp((m.d[i * 9] - X0) / CELL, 0, NC - 1.001), gz = clamp((m.d[i * 9 + 2] - Z0) / CELL, 0, NR - 1.001), c = Math.floor(gx), r = Math.floor(gz), u = gx - c, v = gz - r, F = (a, e) => FOREST[(r + e) * NC + c + a] / 255; f[i * 2] = mix(mix(F(0, 0), F(1, 0), u), mix(F(0, 1), F(1, 1), u), v); }
    gl.bindVertexArray(M.vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW); gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 8, 0); gl.bindVertexArray(null); }      // on the ground: as much of the forest's shade as the ground there has
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for(let i = 0; i < m.d.length; i += 9) for(let k = 0; k < 3; k++){ lo[k] = Math.min(lo[k], m.d[i + k]); hi[k] = Math.max(hi[k], m.d[i + k]); } M.c = mul(add(lo, hi), .5); M.r = len(sub(hi, lo)) / 2; M.tex = tex || 0; M.tris = m.d.length / 27; DALE.parts.push(M); return M; }
function daleTree(x, y, H, tint){ const c = CARDS[3], s = H / c[4]; chunkAt(x, -y).exact.push({x, z:-y, card:3, w:c[3] * s, h:H, tint:tint ?? .84 + .2 * hash(x, y), r:.27}); }
function daleThings(){      // once the ground and its chunks are in
  if(!DALE_ON) return; const [X, Y] = DALE.at, box = (x0, y0, x1, y1) => BOXES.push([X + x0, -(Y + y1), X + x1, -(Y + y0)]);
  box(-1.75, -2.2, 1.75, 2.2); box(-3.05, -1.6, -1.7, 1.4); box(1.35, -3.3, 2.65, -2.68); box(2.65, -4.4, 3.05, -4.0); box(-2.3, -3.45, -1.9, -3.05); box(-1.36, -2.72, -.92, -2.2);      // solid: its walls, the lean-to, the sawhorse, the block, the tub, the toboggan
  const c = daleCabin(); for(const [x, y, H] of DALE.old){ daleTree(X + x, Y + y, H); daleTrunk(c, X + x, Y + y, H, .25); } for(const [x, y, H] of DALE.mouth) chunkAt(x, -y).exact.push(treeFor(x, -y, 'spruce', H, hash(x, y))); for(const [x, y, H] of DALE.young){ const t = treeFor(X + x, -(Y + y), 'spruce', H, hash(x, y)); t.r = .12; chunkAt(X + x, -(Y + y)).exact.push(t); } dalePart(c); if(!SUMMER) dalePart(daleSnow(), 1);
  // the trail: its old packed line, drifted nearly level, a stretch to a mesh with the blazed trees along it
  const P = DALE.trail, N = Math.round((P.length - 1) * 2), st = 24, dip = SUMMER ? [.02, 0, .02] : [.045, .085, .045], tone = SUMMER ? null : [[.9, .925, .975], [.84, .87, .935], [.9, .925, .975]];
  for(let a = 0; a < N; a += st){ const m = new Mesh(); let last = null;
    for(let i = a; i <= Math.min(N, a + st); i++){ const [x, y, dx, dy] = dalePt(i * 3), sf = surfaceAt(x, -y); if(sf !== POWDER || i * 3 < 4){ last = null; continue; } const j = vnoise(i * .37, 3) - .5, W = SUMMER ? .75 : 1.25, row = [-1, -.45, .1, .55, 1].map((o, k) => { const u = o * W + j * .5, px = x - dy * u, pz = -(y + dx * u), v = .02 * (hash(i, k) - .5), h = heightAt(px, pz) + .03; return {p:[px, h, pz], n:normalAt(px, pz), c:k === 0 || k === 4 ? daleGroundC([px, h, pz]) : SUMMER ? mix3(daleMossC([px, 0, pz], [0, 1, 0]), [.5, .42, .28], .45) : tone[k - 1].map(q => q + v)}; });      // (its edges as the snow beside it)
      if(SUMMER){ const g = row.map(r => groundUnder(r.p[0], r.p[2])); row[0].c = g[0]; row[4].c = g[4]; for(const k of [1, 2, 3]) row[k].c = mix3(g[k], [.5, .4, .26], k === 2 ? .5 : .32); }
      if(last) for(let k = 0; k < 4; k++) for(const t of [[last[k], row[k], row[k + 1]], [last[k], row[k + 1], last[k + 1]]]){ if(cross(sub(t[1].p, t[0].p), sub(t[2].p, t[0].p))[1] < 0) t.reverse(); for(const q of t) m.d.push(...q.p, ...q.n, ...q.c); } last = row; }
    if(m.d.length) dalePart(m, 1).flat = true; }
  const T = [new Mesh(), new Mesh(), new Mesh(), new Mesh()]; DALE.blaze.forEach(([s, side, H, trap], i) => { const [x, y, dx, dy] = dalePt(s), o = 3.3 + .4 * hash(s, 2), px = x - dy * o * side, py = y + dx * o * side, m = T[Math.min(3, Math.floor(s / 260))], n = (a, b) => { const l = Math.hypot(a, b); return [a / l, b / l]; }, back = n(-dx * .9 + dy * side * .45, -dy * .9 - dx * side * .45), on = n(dx * .9 + dy * side * .45, dy * .9 - dx * side * .45);      // one for coming, one for going, both turned a little to the trail
    daleTree(px, py, H); daleTrunk(m, px, py, H, .26, [[...back, 1.62], [...on, 1.7]]); if(trap) daleTrap(m, px, py, heightAt(px, -py), n(dy * side + -dx * .25, -dx * side - dy * .25)); DALE.blaze[i].at = [px, py]; }); for(const m of T) if(m.d.length) dalePart(m);
  DALE.ok = true; DALE.d = [X + DALE.door[0], -(Y + DALE.door[1])];
}
const groundUnder = (x, z) => { const i = clamp(Math.round((x - X0) / CELL), 0, NC - 1), j = clamp(Math.round((z - Z0) / CELL), 0, NR - 1); return groundColour(j * NC + i, normalAt(x, z)[1], x, z); };
function dalePartsNow(flat, fn){      // the parts near enough and in sight
  if(!DALE.ok) return; const c = cam.p; if(Math.abs(c[0] + 1180) > 560 || Math.abs(c[2] + 30) > 860) return; const F = frustum(cam.VP);
  for(const M of DALE.parts) if(!!M.tex === flat && Math.hypot(c[0] - M.c[0], c[2] - M.c[2]) < (M.flat ? DALE.trailNear : DALE.near) + M.r && F.every(p => p[0] * M.c[0] + p[1] * M.c[1] + p[2] * M.c[2] + p[3] > -M.r)) fn(M);
}
function drawDaleSnow(){ dalePartsNow(true, M => { gl.bindVertexArray(M.vao); gl.drawArrays(gl.TRIANGLES, 0, M.n); }); }      // the trail and the drifts, with the packed trails: before the trees' long shadows fall on them
function drawDale(u){ const I = DALE.I ??= basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]); dalePartsNow(false, M => drawMesh(M, I)); }
function daleShade(eye){      // those shadows where they cross the drifts, as on the old truck's heap (truckShade)
  if(!DALEQ || !DALE.ok || Math.hypot(eye[0] - DALE.at[0], eye[2] + DALE.at[1]) > 220) return null; if(DALE.shadeL === TOD.L) return DALE.shade; if(DALE.shade){ gl.deleteVertexArray(DALE.shade.vao); gl.deleteBuffer(DALE.shade.b); } DALE.shadeL = TOD.L; const list = [], [X, Z] = [DALE.at[0], -DALE.at[1]];
  for(const ch of CHUNKS) if(ch.x0 < X + 45 && ch.x1 > X - 45 && ch.z0 < Z + 45 && ch.z1 > Z - 45) for(const t of chunkTrees(ch)) if(!t.wall && !t.soft && Math.abs(t.x - X) < 45 && Math.abs(t.z - Z) < 45) list.push(t);
  return DALE.shade = TOD.fineShade(list, (x, z) => Math.abs(x - X) < 5 && z > DALEQ[2] && z < DALEQ[3] && daleDrift(x - X, -z - DALE.at[1]) > .01);
}
// ---- Walking up to it. {snowmobile:'inside', bus:true, dale:true} from the page round the ride says it has the pictures; without it he's never offered it. Then, at the
// end of the trail or at the door: dark, {snowmobile:'dale', look} to the page, {snowmobile:'dalein'} from it (the ride holds still from there), and
// {snowmobile:'daleback'} when he turns back: everything's as he left it. No answer in 2.5 s: he's back where he was, and isn't offered it again this visit. The dark
// and the waiting are the bus's own (fadeThrough, BUS.room)
const DALEACT = {id:'dale', btn:'WALK UP', hint:'F: walk up', aria:'Walk up to the cabin'};
function daleAct(){
  if(!DALE.ok || !DALE.page || SUMMER || !FRAMED || !running || BUS.room || FADE.s || fall || zoneBusy || clock < DALE.lock) return null; const on = skier.on, k = on ? skier : sled; if(on && (k.climb || k.down > 0 || k.tow) || pick.name) return null; if(!on && k.upsideDown > 0) return null;
  if(Math.hypot(k.v[0], k.v[2]) > 2.6) return null; const d = Math.hypot(k.p[0] - DALE.d[0], k.p[2] - DALE.d[1]), e = Math.hypot(k.p[0] - DALE.end[0], k.p[2] + DALE.end[1]); if(d < (on ? 2.4 : 4.2)) return DALEACT; return e < 6 && !(on && nearRide()) ? DALEACT : null;      // (beside the sled it's the sled's)
}
function daleGoIn(){
  const k = skier.on ? skier : sled; if(BUS.room || FADE.s) return; k.v = [0, 0, 0]; if(!skier.on) sled.w = [0, 0, 0]; const sp = sled.p.slice(), sq = sled.q.slice(), R = BUS.room = {dale:true, p:skier.p.slice(), put:() => { sled.p = sp.slice(); sled.q = sq.slice(); sled.v = [0, 0, 0]; sled.w = [0, 0, 0]; }, ok:false, at:0, had:hasItem('snowshoes'), out:daleOut};
  fadeThrough({back:.4, mid:() => { R.at = performance.now(); closeMap(); closeAsk(); window.parent.postMessage({snowmobile:'dale', look:TOD.look}, location.origin); },
    hold:() => { if(BUS.room === R && !R.ok && performance.now() - R.at > 2500){ console.warn('no answer to dale'); DALE.page = false; toast = {text:"Not today. I'll come back.", until:clock + 3}; daleOut(); } if(BUS.room === R) R.put(); return BUS.room === R; }, off:() => { if(BUS.room === R) BUS.room = null; }});
}
function daleOut(){      // where he was, as it was; the snowshoes on, if he came in boots and has just found them
  const R = BUS.room; if(!R?.dale) return; R.put(); BUS.room = null; away = false; running = true; startBox.hidden = true; keys.clear(); if(ears) ears.resume(); DALE.lock = clock + .8; itemsAt = -1e9;
  if(!R.had && hasItem('snowshoes') && skier.on && skier.mode === 'walk' && !SUMMER){ gearOn('shoe'); toast = {text:'Snowshoes on.', until:clock + 2}; } }
addEventListener('message', e => { if(!DALE_ON || e.origin !== location.origin || e.source !== window.parent) return; const d = e.data, m = d?.snowmobile, R = BUS.room;
  if(m === 'inside') DALE.page = d.dale === true;
  else if(m === 'dalein' && R?.dale && !R.ok && R.at){ R.ok = true; R.since = performance.now(); running = false; away = true; keys.clear(); for(const k in touch) touch[k] = 0; if(ears) ears.suspend(); }
  else if(m === 'daleback' && R?.dale && R.at) daleOut(); });
function daleTick(){      // with nothing to walk up to (no page round the ride, or summer) he has a word to say at the door
  if(!DALE.ok || !skier.on || DALE.page && !SUMMER) return; if(Math.hypot(skier.p[0] - DALE.d[0], skier.p[2] - DALE.d[1]) < 1.6) footSay('dale', 'Nobody home. Not for years, by the look of it.'); }
const daleShoes = () => itemAway('snowshoes') ? 'home' : 'dale';      // where his snowshoes are when he hasn't them on him: in the trunk at home, or still where they hang
const dalePlaces = () => [['Old trapline trail, at the road', () => { const a = dalePt(0); return [[a[0] + 16, a[1] + .3], [-1, 0]]; }], ["Trapper's cabin, along the trail", () => { const a = dalePt(DALE.trail.length * 6 - 80); return [[a[0], a[1]], [a[2], a[3]]]; }], ["Trapper's cabin, the end of the trail", () => { const a = dalePt(1e9); return [[a[0], a[1]], [a[2], a[3]]]; }],
  ["Trapper's cabin, at the door", () => { const a = dalePt(1e9); return [[a[0], a[1]], [a[2], a[3]], [DALE.at[0] - .3, DALE.at[1] - 4.2, 0, 1]]; }, 'boots']];
// ---- His own skates, under the spur bridge nearest the cabin (the BRIDGES 'spur' deck nearest SKATESPOT.near, about 240 m out). An early
// thaw ended last winter's skating there; he walked home in his boots and never came back for them. Where everything stands is the HD
// bridge scene's (hd_posts.json; map x, y, each one setting): the skates hang on laces long enough to reach from the ice, their
// blades SKATESPOT.blades over it, under SKATESPOT.hang from the timber above (the stringer, or the deck if that's nearer); the short log
// to sit on on the dry ledge under the deck; on the bank at the ice's edge beside the bridge his homemade net of spruce poles and sagging
// old netting, its mouth to SKATESPOT.net.bearing (compass), solid (BOXES); the stick stood upright in the snow, blade up; the puck frozen
// into the ice. A worn path (no step of it steeper than SKATESPOT.grade, found among the trees, off the deck) comes down to
// the skates from the road, packed underfoot. Winter only: in summer none of it's there
const SKATESPOT = {item:'skates', line:'There you are.', full:"No room for these. There's space in the trunk at home.", near:[-132, -203], reachSay:'Who hung them up there?',
  hang:[-133.01, -206.99], blades:2.8, spike:3.355, beam:[3.42, 3.6], log:[-132.91, -210.14], net:{at:[-128.6, -209.28], bearing:77, w:1.75, h:1.15, d:.78}, stick:[-130.19, -210.88], puck:[-125.47, -208.56], stickEnd:'far',
  reach:1.5, tried:-99, reachSaid:false, hook:null, drop:-99, grade:.25, seen:260, skatesSeen:140, done:false, refused:false, said:false, m:null};
function skateSpotPlace(){
  const S = SKATESPOT; S.done = true; if(SUMMER || !FZ || typeof creekLineAt !== 'function') return;
  const far = b => Math.hypot(b.ax + b.dx * b.L / 2 - S.near[0], b.az + b.dz * b.L / 2 + S.near[1]), B = BRIDGES.filter(b => b.route === 'spur').sort((a, b) => far(a) - far(b))[0]; if(!B) return;
  const P = (t, o, y = 0) => [B.ax + B.dx * t - B.dz * o, mix(B.ah, B.bh, t / B.L) + y, B.az + B.dz * t + B.dx * o], TO = (x, z) => { const rx = x - B.ax, rz = z - B.az; return [rx * B.dx + rz * B.dz, -rx * B.dz + rz * B.dx]; };
  const home = t => Math.hypot(P(t, 0)[0] - START.at[0], P(t, 0)[2] + START.at[1]), tE = home(B.L) < home(0) ? B.L : 0, sg = tE ? 1 : -1;
  const H = (x, z) => Math.max(groundAt(x, z), iceAt(x, z)), G = ([x, y]) => [x, H(x, -y), -y]; Object.assign(S, {B, P, tE, sg, H});      // tE: the deck's end on the cabin's side
  const [hx, , hz] = G(S.hang), l = creekLineAt(hx, -hz, 12); if(!l) return; S.F = norm([l.x - hx, 0, -l.y - hz]); S.s = [-S.F[2], 0, S.F[0]]; S.ice = l.L; S.skate = [hx, l.L + S.blades, hz];      // F: from them to the creek's line
  const [t, o] = TO(hx, hz); S.top = [hx, l.L + S.spike, hz]; S.hd = {t, o, so:o < 0 ? -1 : 1};      // they hang from a spike through a hanger's rod end, under the steel needle beam slung across under the stringers (the HD scene's)
  const c = G(S.log), D = [l.dx, 0, -l.dy]; S.logP = [madd(c, D, -.65), madd(c, D, .65)]; for(const q of S.logP) q[1] = H(q[0], q[2]);      // the log, along the ledge
  S.stand = madd([hx, 0, hz], S.F, -.8); S.stand[1] = H(S.stand[0], S.stand[2]);      // beside them, on the ledge
  const n = S.net, br = n.bearing * Math.PI / 180, f = [Math.sin(br), 0, -Math.cos(br)]; S.netP = {n0:G(n.at), f, s:[f[2], 0, -f[0]]};      // f: out of its mouth
  S.stickP = G(S.stick); S.puckP = G(S.puck);
  const tS = S.stickEnd === 'cabin' ? tE : B.L - tE, sS = tS ? 1 : -1; Object.assign(S, {tS, sS});      // the road stick's end of the deck: the cabin's, or the far one
  let best = null; for(const sd of [-1, 1]){ const b = P(tS + sS * .55, sd * (B.w / 2 + .3)); b[1] = H(b[0], b[2]); const p = skatePath([S.stand[0], S.stand[2]], b); if(!p) continue;      // the road stick: beside the cabin end of the deck, where the way down starts
    let len = 3 * Math.hypot(p[0][0] - b[0], p[0][2] - b[2]) + 30 * Math.max(0, P(tS, 0)[1] - b[1] - .3); for(let i = 1; i < p.length; i++) len += Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2]); if(!best || len < best.len) best = {len, p, b, sd}; }      // short, and the stick on the road's level, not down a step off it
  if(best){ const {p, b} = best, d = Math.hypot(p[0][0] - b[0], p[0][2] - b[2]); if(d > .8 && Math.abs(p[0][1] - b[1]) < .4){ const q = madd(b, norm(sub(p[0], b)), .6); q[1] = H(q[0], q[2]); p.unshift(q); }      // from the stick itself
    S.path = p; S.roadStick = b; S.roadSide = best.sd; } else S.path = skatePath([S.stand[0], S.stand[2]]);
}
function skatePath(goal, top){      // [x, y, z] points from the road down to goal, every step no steeper than SKATESPOT.grade, off the deck and the trees, across the ice (level) only where it must; null if none
  const S = SKATESPOT, E = S.P(S.B.L / 2, 0), A = S.P(0, 0), Bb = S.P(S.B.L, 0), st = .5, pad = 14, x0 = Math.min(goal[0], A[0], Bb[0]) - pad, z0 = Math.min(goal[1], A[2], Bb[2]) - pad;
  const nx = Math.ceil((Math.max(goal[0], A[0], Bb[0]) + pad - x0) / st) + 1, nz = Math.ceil((Math.max(goal[1], A[2], Bb[2]) + pad - z0) / st) + 1, n = nx * nz, Hn = new Float32Array(n), ok = new Uint8Array(n), road = new Uint8Array(n), wet = new Uint8Array(n), slope = new Uint8Array(n);
  const rw = (VJ.routes?.spur?.width ?? 4) / 2 - .4, tp = TRAILPTS.filter(p => Math.hypot(p.x - E[0], p.z - E[2]) < 70), [la, lb] = S.logP;
  const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[2] - a[2], u = clamp(((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(a[0] + dx * u - x, a[2] + dz * u - z); };
  for(let j = 0; j < nz; j++) for(let i = 0; i < nx; i++){ const k = j * nx + i, x = x0 + i * st, z = z0 + j * st, g = groundAt(x, z), ic = iceAt(x, z); Hn[k] = Math.max(g, ic);
    if(ic > -1e8 && ic >= g - .03) wet[k] = 1; if(ic > -1e8){ brLow = -1e9; const nn = normalAt(x, z); brLow = null; if(Math.hypot(nn[0], nn[2]) / nn[1] > .12) slope[k] = 1; } const r = BRCELL && bridgeAt0(x, z); if(r && r.h - g < 3.2) continue;      // the ice (sloping at a drifted lip: boots slide off it, so only ever down it); the deck, or so close under it you'd be up on it
    if(hitList(x, z).some(o => Math.hypot(o.x - x, o.z - z) < o.r + .45) || segD(x, z, la, lb) < .55 || BRPOSTS.some(q => Math.hypot(q.x - x, q.z - z) < .7)) continue;
    ok[k] = 1; if(top){ road[k] = Math.hypot(x - top[0], z - top[2]) < 1.2 ? 1 : 0; continue; }      // given a top (the road stick), the way starts there
    if(!r) for(let m = 1; m < tp.length; m++) if(tp[m].name === tp[m - 1].name && segD(x, z, [tp[m - 1].x, 0, tp[m - 1].z], [tp[m].x, 0, tp[m].z]) < rw){ road[k] = 1; break; } }
  const sl = new Float32Array(n); for(let j = 1; j < nz - 1; j++) for(let i = 1; i < nx - 1; i++){ const k = j * nx + i; sl[k] = Math.hypot(Hn[k + 1] - Hn[k - 1], Hn[k + nx] - Hn[k - nx]) / (2 * st); }      // the ground's own slope, across the way too: a hairpin on a steep bank turns you to face straight up it
  let g0 = -1, gd = 1e9; for(let j = 0; j < nz; j++) for(let i = 0; i < nx; i++){ const k = j * nx + i, d = Math.hypot(x0 + i * st - goal[0], z0 + j * st - goal[1]); if(ok[k] && d < gd && d < 1.2){ gd = d; g0 = k; } }
  if(g0 < 0) return null; const cost = new Float32Array(n).fill(1e9), prev = new Int32Array(n).fill(-1), heap = [[0, g0]]; cost[g0] = 0; let hit = -1;
  const push = e => { heap.push(e); let i = heap.length - 1; while(i){ const p = (i - 1) >> 1; if(heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
  const pop = () => { const top = heap[0], e = heap.pop(); if(heap.length){ let i = 0; for(;;){ let c = 2 * i + 1; if(c >= heap.length) break; if(c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if(heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return top; };
  const NB = []; for(let a = -3; a <= 3; a++) for(let b = -3; b <= 3; b++) if((a || b) && [1, 2, 3].every(q => q === 1 || a % q || b % q)) NB.push([a, b]);      // 32 ways, so a steep bank can be crossed slantwise
  while(heap.length){ const [c0, k] = pop(); if(c0 > cost[k]) continue; if(road[k]){ hit = k; break; } const i = k % nx, j = (k - i) / nx;
    for(const [a, b] of NB){ const I = i + a, J = j + b; if(I < 0 || J < 0 || I >= nx || J >= nz) continue; const q = J * nx + I; if(!ok[q]) continue;
      if(Math.max(Math.abs(a), Math.abs(b)) > 1 && (wet[q] !== wet[k] || !ok[(j + Math.round(b / 2)) * nx + i + Math.round(a / 2)])) continue;      // the long steps: not past anything
      const len = Math.hypot(a, b) * st, gr = Math.abs(Hn[q] - Hn[k]) / len, rise = Hn[k] - Hn[q];      // searched from the goal: you walk from q to k
      if(slope[q] || slope[k] || (wet[q] !== wet[k] && rise > .03)){ if(rise > .03 || gr > 1.5) continue; } else if(gr > (wet[q] || wet[k] ? .1 : S.grade)) continue; if(!wet[q] && sl[q] > 1.1) continue; const c1 = c0 + len * (1 + 2 * gr) * (wet[q] ? 3 : 1) * (1 + 4 * Math.max(0, sl[q] - .45)); if(c1 < cost[q]){ cost[q] = c1; prev[q] = k; push([c1, q]); } } }      // onto the ice only from a bank as high; off it, down its lip, any way
  if(hit < 0) return null; const raw = []; for(let k = hit; k >= 0; k = prev[k]){ const i = k % nx, j = (k - i) / nx; raw.push([x0 + i * st, 0, z0 + j * st]); }
  const segSteep = (a, b) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]); for(let u = 0; u < L; u += .3){ const v = Math.min(L, u + .3), x = a[0] + (b[0] - a[0]) * u / L, z = a[2] + (b[2] - a[2]) * u / L, x2 = a[0] + (b[0] - a[0]) * v / L, z2 = a[2] + (b[2] - a[2]) * v / L;
    if(Math.abs(S.H(x2, z2) - S.H(x, z)) / Math.max(.05, v - u) > (iceAt(x, z) > -1e8 || iceAt(x2, z2) > -1e8 ? .12 : S.grade + .04)) return true; } return false; };      // on or by the ice, nearly level: boots slide off sloping ice
  let p = raw.map(q => q.slice());      // eased point by point, each change kept only where the way stays walkable: the switchbacks down the bank stay, their kinks go
  for(let i = 1; i + 1 < p.length; i++){ const u = [p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2]], v = [p[i + 1][0] - p[i][0], p[i + 1][2] - p[i][2]]; if(u[0] * v[0] + u[1] * v[1] < 0 && !segSteep(p[i - 1], p[i + 1])){ p.splice(i, 1); i = Math.max(0, i - 2); } }
  for(let it = 0; it < 6; it++) for(let i = 1; i + 1 < p.length; i++){ const q = [(p[i - 1][0] + 2 * p[i][0] + p[i + 1][0]) / 4, 0, (p[i - 1][2] + 2 * p[i][2] + p[i + 1][2]) / 4]; if(!segSteep(p[i - 1], q) && !segSteep(q, p[i + 1])) p[i] = q; }
  for(const q of p) q[1] = S.H(q[0], q[2]); return p;
}
function buildSkateSpot(){
  const S = SKATESPOT; if(!S.skate) return; const m = new Mesh(), H = S.H, up = [0, 1, 0], lerp = (a, b, t) => madd(a, sub(b, a), t);
  const POLE = [.47, .38, .27], POLE2 = [.36, .29, .21], NET = [.4, .38, .34], NET2 = [.31, .3, .27], STICK = [.63, .5, .35], STICK2 = [.5, .4, .28], TAPE = [.07, .07, .08], END = [.66, .55, .4];
  const prism = (a, b, r, k, col, cap) => { const d = norm(sub(b, a)), s = norm(cross(Math.abs(d[1]) > .9 ? [1, 0, 0] : up, d)), w = cross(d, s), at = (p, i) => add(p, add(mul(s, r * Math.cos(i * 2 * Math.PI / k)), mul(w, r * Math.sin(i * 2 * Math.PI / k))));
    for(let i = 0; i < k; i++){ m.quad(at(a, i), at(b, i), at(b, i + 1), at(a, i + 1), col, lerp(a, b, .5)); m.tri(a, at(a, i + 1), at(a, i), cap, b); m.tri(b, at(b, i), at(b, i + 1), cap, a); } };
  { const [a, b] = S.logP; prism([a[0], a[1] + .12, a[2]], [b[0], b[1] + .12, b[2]], .17, 7, LOG2, END); }      // the log to sit on
  // the net: thin spruce poles lashed into a frame, the old netting sagging on it, a few strands gone
  { const {n0, f, s} = S.netP, W = S.net.w / 2, D = S.net.d, T = S.net.h, at = (u, w, h) => [n0[0] + s[0] * u + f[0] * w, S.H(n0[0] + s[0] * u + f[0] * w, n0[2] + s[2] * u + f[2] * w) + h - .03, n0[2] + s[2] * u + f[2] * w];      // n0: the middle of its goal line
    const FL = at(-W, 0, 0), FR = at(W, 0, 0), BL = at(-W, -D, 0), BR = at(W, -D, 0), FLt = at(-W, 0, T), FRt = at(W, 0, T), BLt = at(-W, -D, .45), BRt = at(W, -D, .45);
    [[FL, FLt, .05], [FR, FRt, .05], [FLt, FRt, .045], [FL, BL, .04], [FR, BR, .04], [BL, BR, .04], [FLt, BLt, .038], [FRt, BRt, .038], [BLt, BL, .035], [BRt, BR, .035], [BLt, BRt, .035]].forEach(([a, b, r], i) => prism(a, b, r, 5, i % 3 ? POLE : POLE2, POLE2));
    const face = (A, B, C, Dd, sag, nu, nv, seed) => { const Q = (u, v) => add(lerp(lerp(A, B, u), lerp(Dd, C, u), v), mul(sag, Math.sin(Math.PI * u) * Math.sin(Math.PI * v)));
      for(let i = 1; i < nu; i++) for(let k = 0; k < 4; k++){ if(hash(seed + i, k) < .05) continue; m.beam(Q(i / nu, k / 4), Q(i / nu, (k + 1) / 4), .022, .022, i % 2 ? NET : NET2); }
      for(let j = 1; j < nv; j++) for(let k = 0; k < 5; k++){ if(hash(seed + j * 7, k + 9) < .05) continue; m.beam(Q(k / 5, j / nv), Q((k + 1) / 5, j / nv), .022, .022, j % 2 ? NET2 : NET); } };
    face(BL, BR, BRt, BLt, add(mul(f, -.1), [0, -.06, 0]), 15, 5, 1); face(FLt, FRt, BRt, BLt, [0, -.16, 0], 15, 5, 2);      // the back, and the top sagging into it
    face(FL, BL, BLt, FLt, add(mul(s, -.06), [0, -.05, 0]), 6, 8, 3); face(BR, FR, FRt, BRt, add(mul(s, .06), [0, -.05, 0]), 6, 8, 4);      // the sides
    for(const [u, w] of [[-W, 0], [W, 0], [-W, -D], [W, -D], [0, -D]]){ const p = at(u, w, 0); BOXES.push([p[0] - .1, p[2] - .1, p[0] + .1, p[2] + .1]); } }      // solid: the sled can't drive through it
  // the stick, stood upright butt down in the snow, its blade up and taped
  { const f = S.netP.f, s = [f[2], 0, -f[0]], lean = norm(madd(up, f, .08)), k = new Mesh(), Y = [0, 1, 0], O = [0, 0, 0], top = [0, 1.32, 0], sh = norm([.93, .37, 0]);      // built along its own axis (butt at -.25, blade at the top), drawn where it stands or in his hands (stickPose)
    k.beam(madd(O, Y, -.25), madd(O, Y, .5), .034, .024, STICK2); k.beam(madd(O, Y, .5), top, .034, .024, STICK);
    k.beam(top, madd(top, sh, .31), .075, .013, STICK); k.beam(madd(top, sh, .07), madd(top, sh, .25), .079, .016, TAPE); S.stm = k.upload(); S.stRest = {R:s, U:lean, p:S.stickP}; }
  { const B = S.B, I0 = S.ice, at = (o, y) => { const q = S.P(S.hd.t, o); return [q[0], I0 + y, q[2]]; }, RUST = [.42, .18, .1], RUST2 = [.32, .14, .08], [b0, b1] = S.beam;      // the needle beam: two old channels back to back under the stringers, across the deck, on hanger rods up to it
    m.beam(at(-3.4, (b0 + b1) / 2), at(3.4, (b0 + b1) / 2), .18, b1 - b0, RUST);
    for(const y of [-2.57, -1.52, .54, 1.57, 2.6, -.5]){ const o = -y * S.hd.so + S.hd.o - .5 * S.hd.so, q = S.P(S.hd.t, o), dk = mix(B.ah, B.bh, S.hd.t / B.L) - .12;
      m.beam([q[0], I0 + S.spike - .03, q[2]], [q[0], dk, q[2]], .022, .022, RUST2); m.beam([q[0], I0 + b0 - .02, q[2]], [q[0], I0 + b0 - .005, q[2]], .2, .014, RUST2); }
    m.beam(madd(S.top, [B.dx, 0, B.dz], -.06), madd(S.top, [B.dx, 0, B.dz], .06), .012, .012, RUST2); }      // the spike through the rod end
  S.rs = null;      /* no stick out at the road: the path still starts at S.roadStick */
  { const p = S.puckP; m.cone(p[0], p[1] - .02, p[2], .038, .038, .028, 8, TAPE, TAPE); }      // the puck, frozen in: just its top showing
  S.m = m.upload();
  // the pair: brown leather boots on pale blades, hung together by their dark laces from the timber, splayed a little, toes down, turned
  // so they show side on from the ice (a few boxes each, no model to load; the browns are those of models/skates.glb, the pair he wears)
  const L = new Mesh(), LACE = [.2, .14, .09], LEA = [.35, .27, .2], LEA2 = [.275, .21, .16], SOLE = [.17, .13, .1], STEEL = [.95, .96, .98], HOLD = [.8, .82, .85], hp = S.top; S.tops = [];
  const yw = .55, toe0 = norm(add(mul(S.s, Math.cos(yw)), mul(S.F, Math.sin(yw))));
  for(const sd of [-1, 1]){ const tb = .32 + sd * .06, sp = .06 * sd, toe = norm(add(mul(toe0, Math.cos(tb) * Math.cos(sp)), add(mul(up, -Math.sin(tb)), mul([toe0[2], 0, -toe0[0]], Math.cos(tb) * Math.sin(sp))))), lat0 = norm(cross(up, toe)), u0 = cross(toe, lat0), rl = sd * .6, lat = add(mul(lat0, Math.cos(rl)), mul(u0, Math.sin(rl))), uu = add(mul(u0, Math.cos(rl)), mul(lat0, -Math.sin(rl)));
    const cf = add(madd(S.skate, lat0, sd * .1), add(mul(u0, .33), mul(toe, -.03))), c = sub(cf, add(mul(uu, .33), mul(toe, -.03))), c1 = c[1] = S.skate[1], T = (x, y, z) => add(c, add(mul(lat, x), add(mul(uu, y), mul(toe, z))));      // (cf: the cuff, as it hung unrolled; the blades kept at bladesAboveIce)
    L.beam(T(0, .008, -.15), T(0, .008, .16), .022, .042, STEEL); L.beam(T(0, .022, .16), T(0, .05, .188), .022, .034, STEEL);      // the blade, its toe curled up
    for(const z of [-.1, .11]) L.beam(T(0, .03, z), T(0, .07, z), .03, .035, HOLD);
    L.beam(T(0, .08, -.13), T(0, .08, .15), .095, .025, SOLE); L.beam(T(0, .115, -.12), T(0, .115, .14), .09, .05, LEA);      // sole and foot
    L.beam(T(0, .14, -.095), T(0, .31, -.075), .088, .12, LEA2); L.beam(T(0, .3, -.075), T(0, .33, -.07), .095, .125, LEA);      // the ankle, a rolled cuff
    L.beam(T(0, .14, .02), T(0, .28, -.02), .05, .02, LACE);      // the lacing up its front
    const t = T(0, .33, -.03); S.tops.push(t); L.beam(madd(hp, S.F, sd * .02), t, .016, .016, LACE); }
  { const [b0, b1] = S.beam, A = [S.B.dx, 0, S.B.dz], ow = S.hd.o + S.hd.so * .1, hw = .0815;      // six neat turns round the beam beside the spike, and the lace up to them
    for(let i = 0; i < 6; i++){ const q = S.P(S.hd.t, ow + (i - 2.5) * .014), c = (sa, y) => [q[0] + A[0] * sa * hw, S.ice + y, q[2] + A[2] * sa * hw], lo = b0 + .002, hi = b1 - .004;
      L.beam(c(-1, lo), c(1, lo), .01, .01, LACE); L.beam(c(1, lo), c(1, hi), .01, .01, LACE); L.beam(c(1, hi), c(-1, hi), .01, .01, LACE); L.beam(c(-1, hi), c(-1, lo), .01, .01, LACE); }
    const q = S.P(S.hd.t, ow - 2.5 * .014); L.beam(hp, [q[0] - A[0] * hw, S.ice + b0 + .002, q[2] - A[2] * hw], .014, .014, LACE); }
  S.lm = L.upload();
  // the path: packed snow 1.1 m wide, drawn like the trails, packed underfoot too
  if(S.path && S.path.length > 1){ const P = new Mesh(), Q = S.path, run = [0]; for(let i = 1; i < Q.length; i++) run.push(run[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][2] - Q[i - 1][2]));
    const near = p => { let best = [1e9, 0]; for(let i = 0; i + 1 < Q.length; i++){ const a = Q[i], b = Q[i + 1], dx = b[0] - a[0], dz = b[2] - a[2], u = clamp(((p[0] - a[0]) * dx + (p[2] - a[2]) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(a[0] + dx * u - p[0], a[2] + dz * u - p[2]); if(d < best[0]) best = [d, run[i] + u * Math.hypot(dx, dz)]; } return best; };
    const col = p => { const [d, r] = near(p), v = vnoise(p[0] / 3, p[2] / 3) * .04, k = (1 - smooth(.15, .8, d)) * (.16 + .1 * (1 - smooth(2, 9, r))), e = smooth(.4, .8, d) * .05; return [PACKEDC[0] - k - v + e, PACKEDC[1] - k * .95 - v + e, PACKEDC[2] - k * .7 - v * .5 + e]; };
    const side = i => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], d = norm([b[0] - a[0], 0, b[2] - a[2]]); return [d[2] * .8, 0, -d[0] * .8]; }, at = (p, w, k) => { const x = p[0] + w[0] * k, z = p[2] + w[2] * k; return [x, H(x, z) + .06, z]; };
    for(let i = 0; i + 1 < Q.length; i++){ if(onIce(Q[i][0], Q[i][2]) || onIce(Q[i + 1][0], Q[i + 1][2])) continue; const w0 = side(i), w1 = side(i + 1); for(const [k0, k1] of [[-1, 0], [0, 1]]) P.quad(at(Q[i], w0, k0), at(Q[i + 1], w1, k0), at(Q[i + 1], w1, k1), at(Q[i], w0, k1), col, {dir:up}); }
    S.pathM = P.upload(); for(const p of Q){ const q = clamp(Math.round((p[2] - Z0) / CELL), 0, NR - 1) * NC + clamp(Math.round((p[0] - X0) / CELL), 0, NC - 1); if(SURF[q] === POWDER) SURF[q] = TRAIL; } }
}
function drawSkateSpot(u){
  const S = SKATESPOT; if(!S.m) return; const dc = Math.hypot(cam.p[0] - S.skate[0], cam.p[2] - S.skate[2]); if(dc > S.seen) return; const I = basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]);
  if(S.pathM){ gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); drawMesh(S.pathM, I); gl.disable(gl.POLYGON_OFFSET_FILL); }
  drawMesh(S.m, I); 
  { const q = stickPose(); const g = S.hook ? 0 : stickGlow(); if(g) gl.uniform3fv(u.uAmb, TOD.L.amb.map((v, i) => v + [1.6, 1.24, .67][i] * g)); drawMesh(S.stm, basis(q.R, q.U, cross(q.R, q.U), q.p)); if(g) gl.uniform3fv(u.uAmb, TOD.L.amb); }
  if(dc > S.skatesSeen) return; const dr = clock - S.drop;      // hooked down: they drop into his hands, then they're his
  if(dr >= 0 && dr < .4){ drawMesh(S.lm, basis([1, 0, 0], [0, 1, 0], [0, 0, 1], [0, -Math.min(S.skate[1] - S.catchY, 4.9 * dr * dr * 3), 0])); return; }
  if(hasItem(S.item) || inTrunk(S.item)) return; drawMesh(S.lm, I);
}
function skateSpotTick(){
  const S = SKATESPOT; if(!S.done){ if(!BRIDGES.length || !TRAILPTS.length) return; skateSpotPlace(); buildSkateSpot(); }
  if(!S.skate) return; const k = skier.on ? skier : null;
  if(k && !S.said && !SUMMER && k.mode === 'walk' && !hasItem(S.item) && surfHere(k) === ICE && (!toast || clock > toast.until) && Math.hypot(k.p[0] - S.skate[0], k.p[2] - S.skate[2]) > 25){
    S.said = true; toast = {text:inTrunk(S.item) ? 'My skates are in the trunk at home.' : 'Now where did I leave my skates? The bridge, probably.', until:clock + 4}; }      // once a visit, in boots on the ice
  const d = k ? Math.hypot(k.p[0] - S.skate[0], k.p[2] - S.skate[2]) : 1e9;
  if(d > S.reach + 1.5) S.refused = false; else if(d < S.reach && !itemAway(S.item) && !S.hook && S.skate[1] - k.p[1] < 3.8 && S.skate[1] - k.p[1] > 1.2){ S.tried = clock;      // right under them, reaching up: well out of reach
    if(!S.reachSaid && (!toast || clock > toast.until)){ S.reachSaid = true; toast = {text:S.reachSay, until:clock + 3}; } }
  hookTick();
  for(const b of [k, sled]){ if(!b) continue; const [a, c] = S.logP, r = (b === sled ? .85 : .3) + .17;      // the log's solid
    const dx = c[0] - a[0], dz = c[2] - a[2], u = clamp(((b.p[0] - a[0]) * dx + (b.p[2] - a[2]) * dz) / (dx * dx + dz * dz), 0, 1), qx = a[0] + dx * u, qz = a[2] + dz * u, ex = b.p[0] - qx, ez = b.p[2] - qz, e = Math.hypot(ex, ez);
    if(e < r && e > 1e-3 && b.p[1] < a[1] + 1){ b.p[0] = qx + ex / e * r; b.p[2] = qz + ez / e * r; const vn = (b.v[0] * ex + b.v[2] * ez) / e; if(vn < 0){ b.v[0] -= ex / e * vn; b.v[2] -= ez / e * vn; } } }
}
// The old stick by the net gets them down: a click or a tap on the stick itself, from anywhere under the bridge (STICK_R m).
// A moment's fade, and he's under them with the stick up, hooks the laces off the spike and catches them; the stick ends up across the log
function hookReady(){ const S = SKATESPOT; if(!S.skate || S.hook || S.wait || S.play || !skier.on || SUMMER || itemAway(S.item) || S.refused || pick.name) return false;
  if(!running || asking || mapOpen || fall || zoneBusy) return false; const k = skier, st = S.stickP; return Math.hypot(k.p[0] - st[0], k.p[2] - st[2]) < STICK_R && Math.abs(k.p[1] - st[1]) < 2.2; }
const STICK_R = 9, STICKCUR = 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA4UlEQVR4nGNkIBKIcLP9R+a/+fqLkYEKgIlhgAEjsT5//PAMirisvAlVQoKJYYAB06gDGEZ6FLBQagCl5QMTw1APgceY5QNKiBAKGSaGoR4C5IYMLESYGAZLCIjQqLbDFTKwEGFiGGDASKi2gwF0eUoBzHwmhgEGTLgkQD6mtq9JcgC9ACOMgSstUBugt6SYGAZLOfAG6iJY/qR2SFw7sQurOBPDAANGXBLUShMwn7uHV2EtYZkYBhgwjXgHMBIKAVha6NFUISuwSq7fGSYtoluvPpBk8Ky3b8A0oXbFgIcAAHlyWnZrbvIgAAAAAElFTkSuQmCC) 10 1, pointer';      // the site's own hand
/* the stick as something to click. mouse: where the mouse is (the HD scene lies over the canvas and writes it too); touch: the last thing used was a finger */
const stickSpot = {mouse:null, touch:matchMedia('(pointer: coarse)').matches, over:false, down:null, ready:() => hookReady(), go(){ if(hookReady()) hookGo(); }};
function stickSeen(){      // the stick on the page, [[x, y]...] from the snow up and out over the blade; null if it's out of the picture or the ground hides it
  const S = SKATESPOT, V = cam.VP, q = S.stRest; if(!V || !q || brWho !== 'ride' || !hookReady()) return null; const c = canvas.getBoundingClientRect(), at = (y, x) => add(madd(q.p, q.U, y), mul(q.R, x)), m = at(.9, 0);
  for(let i = 1; i < 10; i++){ const p = add(cam.p, mul(sub(m, cam.p), i / 10)); if(p[1] < S.H(p[0], p[2])) return null; }
  const L = [at(.02, 0), at(1.32, 0), at(1.43, .29)].map(p => { const w = V[3] * p[0] + V[7] * p[1] + V[11] * p[2] + V[15]; return w < .3 ? null : [c.left + ((V[0] * p[0] + V[4] * p[1] + V[8] * p[2] + V[12]) / w + 1) / 2 * c.width, c.top + (1 - (V[1] * p[0] + V[5] * p[1] + V[9] * p[2] + V[13]) / w) / 2 * c.height]; });
  return L.every(Boolean) && L[1][0] > c.left && L[1][0] < c.right && L[1][1] < c.bottom && L[0][1] > c.top ? L : null;
}
function onStick(x, y, finger){ const L = stickSeen(); if(!L) return false; let d = 1e9; for(let i = 0; i < 2; i++){ const [ax, ay] = L[i], dx = L[i + 1][0] - ax, dy = L[i + 1][1] - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); d = Math.min(d, Math.hypot(x - ax - dx * t, y - ay - dy * t)); } return d < (finger ? 30 : 12); }
canvas.addEventListener('pointermove', e => { if(e.pointerType === 'mouse'){ stickSpot.mouse = [e.clientX, e.clientY]; stickSpot.touch = false; } }); canvas.addEventListener('pointerleave', () => { stickSpot.mouse = null; });
canvas.addEventListener('pointerdown', e => { const f = e.pointerType !== 'mouse'; if(f){ stickSpot.touch = true; stickSpot.mouse = null; } stickSpot.down = !e.button && onStick(e.clientX, e.clientY, f) ? {id:e.pointerId, x:e.clientX, y:e.clientY, t:performance.now()} : null; });
canvas.addEventListener('pointerup', e => { const q = stickSpot.down; stickSpot.down = null; if(q && q.id === e.pointerId && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 12 && performance.now() - q.t < 700 && onStick(e.clientX, e.clientY, e.pointerType !== 'mouse')) stickSpot.go(); });
canvas.addEventListener('pointercancel', () => { stickSpot.down = null; });
function stickLook(){ const m = stickSpot.mouse, over = !!m && onStick(m[0], m[1], false); if(over !== stickSpot.over){ stickSpot.over = over; canvas.style.cursor = over ? STICKCUR : ''; } }      // once a frame: he and the camera move under a still mouse
const stickGlow = () => stickSpot.over ? .8 : stickSpot.touch && hookReady() ? .5 - .3 * Math.cos(clock * 2.6) : 0;      // pointed at, it lights up; for a finger it comes and goes by itself
/* while the scene plays on a touch screen, the driving buttons are out of the way (SKIP stays) */
{ const css = document.createElement('style'); css.textContent = '#steer, #pedals { transition: opacity .3s; } body.hooking #steer, body.hooking #pedals { opacity: 0; pointer-events: none; }'; document.head.appendChild(css); }
function hookPads(on){ document.body.classList.toggle('hooking', on); }
function hookOld(){ SKATESPOT.hook = {t0:clock, moved:false, asked:false, res:null}; toast = null; linkFade(1); }
function hookGo(){ if(!BR.hook){ hookOld(); return; } SKATESPOT.wait = {t:0}; toast = null; skier.v = [0, 0, 0]; hookWatch(0); }
/* once a frame: waiting for the HD scene (1.5 s at most), or watching over it, so that he is never left standing frozen */
function hookWatch(dt){
  const S = SKATESPOT;
  if(S.wait){ const r = skier.on && !fall && running ? BR.hook(brState()) : 'no';
    if(r === 'yes'){ S.wait = null; S.play = {t:0}; skier.v = [0, 0, 0]; keys.clear(); hookPads(true); ridePadShow(); }
    else if(r !== 'wait' || (S.wait.t += dt) > 1.5){ S.wait = null; if(skier.on && !fall) hookOld(); } }
  else if(S.play && (S.play.t += dt) > 25){ console.warn('the scene at the bridge never ended'); BR.drop(); hookEnd(null); }
}
function hookEnd(pos){      /* the HD scene is over (pos: where he now stands, or null if it was lost) */
  const S = SKATESPOT; if(!S.play) return; S.play = null; S.tried = -99; toast = null; hookPads(false);
  if(pos && skier.on){ skier.p = [pos.x, S.H(pos.x, pos.z), pos.z]; skier.v = [0, 0, 0]; skier.yaw = pos.yaw; skier.stop = 0; }
  ridePadShow();
}
function hookTick(){
  const S = SKATESPOT, h = S.hook; if(!h) return; const e = clock - h.t0;
  if(!h.moved && e >= .45){ h.moved = true; const p = S.stand, f = norm([S.skate[0] - p[0], 0, S.skate[2] - p[2]]); skier.p = p.slice(); skier.v = [0, 0, 0]; skier.yaw = Math.atan2(f[0], f[2]);
    cam.p = add(p, add(mul(f, -3.2), [0, 1.6, 0])); cam.look = add(S.skate, [0, -.4, 0]); linkFade(0); }      // under them, looking up at them
  if(!h.asked && e >= 1.4){ h.asked = true; pickUp(S); if(!pick.name && h.res === null) h.res = clock; }
  if(h.res !== null && !h.out && clock - h.res > .5){ h.out = true; linkFade(1); }      // a moment's fade, and the stick is back standing by the net
  if(h.out && clock - h.res > .95){ S.hook = null; linkFade(0); }
}
function hookGrip(){      // his lower hand on the stick, chest high, and the stick's line from it up to the laces: up behind the boots, then a tug down
  const S = SKATESPOT, k = skier, e = clock - S.hook.t0, f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)], hand = add(madd(k.p, f, .2), [0, 1.35, 0]), y = e < 1.15 ? mix(-.55, .24, smooth(.45, 1.1, e)) : .24 - .07 * smooth(1.15, 1.4, e);
  return {hand, U:norm(sub(add(S.skate, [0, y, 0]), hand))}; }
function stickPose(){      // where the stick is: standing by the net, or up in his hands
  const S = SKATESPOT, h = S.hook; if(!h || clock - h.t0 < .45) return S.stRest;
  const g = hookGrip(); return {R:norm(cross(g.U, S.F)), U:g.U, p:madd(g.hand, g.U, .17)}; }      // the butt just below his lower hand
function skateSpotTP(){      // the debug menu's: beside them on the ledge, facing them and the ice, the sled up on the road where the path leaves it
  const S = SKATESPOT; if(!S.done){ skateSpotPlace(); buildSkateSpot(); } if(!S.skate) return [START.at, START.facing];
  const p = S.path ? S.path[0] : S.P(S.tE + S.sg * 4, 0), m = S.P(S.B.L / 2, 0), f = norm([m[0] - p[0], 0, m[2] - p[2]]), q = S.path && S.path.length > 6 ? S.path.at(-6) : S.stand, g = norm([S.skate[0] - q[0], 0, S.skate[2] - q[2]]);      // a few steps short of them, down the path
  return [[p[0], -p[2]], [f[0], -f[2]], [q[0], -q[2], g[0], -g[2]]];
}
setTimeout(function skateSpotSoon(){ if(!ready) return setTimeout(skateSpotSoon, 400); if(!SKATESPOT.done){ skateSpotPlace(); buildSkateSpot(); } }, 400);      // worked out while the start box waits, not as you set off

// ---- Off the sled (or the quad) and on foot, anywhere: F, the d-pad's down, or the WALK button on a touch screen, once you've
// stopped. Back on: walk up to it and the same again (RIDE). On foot you're on snowshoes if you have them, otherwise in boots; in
// winter boots keep you near the sled and on the packed snow (LEASH). Left running, the engine idles where it stands, fading with
// how far you are from it (PARK.ref), and dies after PARK.idleOff seconds, or as soon as you're PARK.farOff metres off; silent then
// until you're back on. The helmet stays on the seat: on foot it's your toque.
const HELMET_SEAT = {sled:[0, -.63, -.42], quad:[0, -.1, -.16]};      // where the helmet sits on the seat, in the sled's (the quad's) own space
const PARK = {stop:.8, reach:2.6, ref:6, idleOff:60, farOff:40, die:.7};
let parkT = 0, engineOff = false, engineOffAt = 0, rideWas = false, padRide = false, rideSaidAt = -9;
const rideName = () => QUAD ? 'quad' : 'sled';
function canGetOff(){ return !skier.on && !fall && !zoneBusy && Math.hypot(sled.v[0], sled.v[2]) < PARK.stop && !(sled.upsideDown > 0); }
function nearRide(){ return skier.on && Math.hypot(skier.p[0] - sled.p[0], skier.p[2] - sled.p[2]) < PARK.reach + (QUAD ? .3 : 0); }
function getOff(){
  if(!canGetOff()) return false; gearOn(SUMMER ? 'walk' : hasItem('snowshoes') ? 'shoe' : 'walk');
  const F = qrot(sled.q, [0, 0, 1]), R = qrot(sled.q, [1, 0, 0]), yaw = Math.atan2(F[0], F[2]);      // beside the seat, whichever side is clear, else behind
  for(const [dx, dz] of [[R[0] * 1.6, R[2] * 1.6], [-R[0] * 1.6, -R[2] * 1.6], [-F[0] * 2.4, -F[2] * 2.4]]){ const x = sled.p[0] + dx, z = sled.p[2] + dz;
    if(hitList(x, z).every(o => Math.hypot(o.x - x, o.z - z) > o.r + .4) && surfaceAt(x, z) !== WATER){ brLow = sled.p[1]; skiPlace(x, z, yaw); brLow = null; break; } }      // (brLow: under a bridge he stays under it)
  leash.from = [skier.p[0], skier.p[2]]; leash.held = 0;
  if(!SUMMER && skier.mode === 'walk' && !hasItem('snowshoes') && !hasItem('skis')) footSay('bootsonly', SHOES_OPEN ? "No snowshoes. I'd better stay near the " + rideName() + '.' : "Only my boots. I'd better stay near the " + rideName() + '.');
  return true;
}
function getOn(){ if(!nearRide() || zoneBusy) return false; skisOff(); snapCam(); followMarks(sled.p[0], sled.p[2]); return true; }
function toggleRide(){
  if(!running || asking || mapOpen || fall) return; if(SKATESPOT.play){ BR.skip(); return; } if(SKATESPOT.wait) return; { const a = busAct(); if(a){ busDo(a.id); return; } } if(skisBackNow()){ skisBack(); return; }      // the skis back by the bus's door
  if(!skier.on){ if(!getOff() && clock - rideSaidAt > 3){ rideSaidAt = clock; toast = {text:"I'll stop first.", until:clock + 2}; } return; }
  if(!getOn() && clock - rideSaidAt > 3){ rideSaidAt = clock; toast = {text:"I'll have to walk back to the " + rideName() + '.', until:clock + 2.5}; }
}
addEventListener('keydown', e => { if(e.code !== 'KeyF' || e.repeat || asking || mapOpen || !running) return; e.preventDefault(); toggleRide(); });
const ridePad = document.createElement('div'); ridePad.className = 'pad off'; ridePad.id = 'ridepad'; ridePad.innerHTML = '<button aria-label="Get off and walk">WALK</button>'; document.body.append(ridePad);
{ const css = document.createElement('style'); css.textContent = '#ridepad { left: 18px; bottom: 108px; } #ridepad button { width: 64px; height: 64px; font-size: 13px; } #ridepad.off { display: none; }'; document.head.append(css);
  const b = ridePad.firstChild; b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); toggleRide(); }); }
let ridePadShown = '';
function ridePadShow(){ const ba = busAct(), w = SKATESPOT.play ? 'SKIP' : ba ? ba.btn : skisBackNow() ? 'LEAVE' : !skier.on && canGetOff() ? 'WALK' : nearRide() ? 'RIDE' : ''; if(w === ridePadShown) return; ridePadShown = w;
  ridePad.classList.toggle('off', !w); if(w){ ridePad.firstChild.textContent = w; ridePad.firstChild.setAttribute('aria-label', w === 'WALK' ? 'Get off and walk' : w === 'SKIP' ? 'Skip to the end' : ba?.aria ? ba.aria : w === 'LEAVE' ? 'Leave the skis by the door' : 'Get back on'); } }
function rideHint(){ if(TOUCH || !running) return ''; { const a = busAct(); if(a) return a.hint; } if(skisBackNow()) return 'F: leave the skis by the door'; if(!skier.on) return canGetOff() && parkStill > 1.2 ? 'F: get off and walk' : ''; return nearRide() ? 'F: get back on' : gearHint() || mvHint(); }
let parkStill = 0;
// called every frame you're not going over a cliff
function rideTick(dt){
  skateSpotTick(); skiSpotTick(); truckTick(); pickWait(); putWait(); busTick(dt); daleTick();
  if(skier.on !== rideWas){ rideWas = skier.on; parkT = 0; if(!skier.on && engineOff){ engineOff = false; sled.rpm = 2900; } }      // back on: it catches, revs and settles to an idle
  if(skier.on && !engineOff){ parkT += dt; if(parkT > PARK.idleOff || Math.hypot(skier.p[0] - sled.p[0], skier.p[2] - sled.p[2]) > PARK.farOff){ engineOff = true; engineOffAt = clock; } }
  parkStill = !skier.on && Math.hypot(sled.v[0], sled.v[2]) < .3 ? parkStill + dt : 0;
  const pad = navigator.getGamepads?.()[0], b = !!pad?.buttons[13]?.pressed; if(b && !padRide) toggleRide(); padRide = b;
  ridePadShow(); gearPadShow(); wornTell(); mvFrame(dt);
  if(skier.on) brPostHit(skier, FOOT_GEAR[skier.mode]?.r ?? .3, skier.mode === 'skate'); brPostHit(sled, .85, false);      // the bridges' posts
}
function parkGain(){      // the engine, heard from where you are: 1 on it; parked, fading with distance; dying away once it's off
  if(!skier.on) return 1; const d = Math.hypot(skier.p[0] - sled.p[0], skier.p[1] + 1.6 - sled.p[1], skier.p[2] - sled.p[2]), g = 1 / (1 + (d / PARK.ref) ** 2);
  return engineOff ? g * clamp(1 - (clock - engineOffAt) / PARK.die, 0, 1) : g;
}
function parkRev(){ return skier.on && engineOff ? mix(1, .62, clamp((clock - engineOffAt) / PARK.die, 0, 1)) : 1; }      // and its note sagging as it dies
function rideBlock(k, rad, dt){      // the parked sled or quad: two circles along it you can walk up to and round, not through
  const F = qrot(sled.q, [0, 0, 1]), f = norm([F[0], 0, F[2]]);
  for(const a of [-.6, .6]){ const cx = sled.p[0] + f[0] * a, cz = sled.p[2] + f[2] * a, nx = k.p[0] + k.v[0] * dt - cx, nz = k.p[2] + k.v[2] * dt - cz, d = Math.hypot(nx, nz), m = .72 + rad;
    if(d < m && d > 1e-3){ const vn = (k.v[0] * nx + k.v[2] * nz) / d; if(vn < 0){ k.v[0] -= nx / d * vn; k.v[2] -= nz / d * vn; } } }
}
// Boots in winter: held at LEASH.sled metres from the sled, and off the packed snow at LEASH.deep metres from the last packed ground
// you stood on (or from the sled, if it's out in the powder). Held means you can't take another step further out: you can still turn
// and go back, or along the edge. Each time you're first held you say why (again only after LEASH.again seconds free)
const LEASH = {sled:30, deep:7, again:6};
const leash = {from:null, held:0, free:99};
function bootLeash(k, dt){ if(DALE.ok && Math.hypot(k.p[0] - DALE.at[0], k.p[2] + DALE.at[1]) < 24){ leash.free = 99; leash.held = 0; leash.from = [k.p[0], k.p[2]]; return; }      // about the trapper's cabin, and back to the end of the trail, he can wade
  if(BUS.ok && Math.hypot(k.p[0] - BUS.x, k.p[2] - BUS.z) < 24){ leash.free = 99; leash.held = 0; leash.from = [k.p[0], k.p[2]]; return; }      // about the bus he can walk as he likes
 
  if(!leash.from) leash.from = [k.p[0], k.p[2]];
  const sf = surfaceAt(k.p[0], k.p[2]); if(sf !== POWDER && sf !== WATER) leash.from = [k.p[0], k.p[2]];
  const nx = k.p[0] + k.v[0] * dt, nz = k.p[2] + k.v[2] * dt, ds = Math.hypot(nx - sled.p[0], nz - sled.p[2]), da = Math.hypot(nx - leash.from[0], nz - leash.from[1]);
  let why = null, c = null;
  if(ds > LEASH.sled){ why = 'far'; c = [sled.p[0], sled.p[2]]; }
  else if(surfaceAt(nx, nz) === POWDER && Math.min(da, ds) > LEASH.deep){ why = 'deep'; c = da < ds ? leash.from : [sled.p[0], sled.p[2]]; }
  if(why){ const ox = k.p[0] - c[0], oz = k.p[2] - c[1], l = Math.hypot(ox, oz) || 1, vn = (k.v[0] * ox + k.v[2] * oz) / l;
    if(vn > 0){ k.v[0] -= ox / l * vn; k.v[2] -= oz / l * vn;
      if(!leash.held && leash.free > LEASH.again) toast = {text:why === 'far' ? 'Far enough from the ' + rideName() + ' in these boots.' : (!SHOES_OPEN ? "Knee-deep. I'm not getting through this." : daleShoes() === 'home' ? 'Knee-deep. My snowshoes are at home.' : leash.told ? 'Knee-deep. Not without snowshoes.' : (leash.told = true, 'Knee-deep. That trapper up Cold Creek had snowshoes.')), until:clock + 3};
      leash.held = why; leash.free = 0; return; } }
  leash.free += dt; if(leash.free > .5) leash.held = 0;
}

// ---- Into the cabin, the lookout and the club shack with no question: ride or walk into the zone round it and it fades to black
// and goes. The grace: ZONE.hold seconds in the zone, counted only while you're heading in (moving within 32 degrees of straight at
// it) or have stopped (all but still, and not pressing on: floundering in deep snow doesn't count), so riding by, even close, doesn't take you in; out of the zone the count runs back down twice as fast.
// You still have to have been away first (the old arm distances). ?nolink=1 or the debug menu's link toggle (LINK.on) keeps you out,
// as it does at the falls
const ZONE = {hold:.6, aim:.85, still:.6, creep:.3, ride:{home:6, lookout:10, shack:6}, foot:{home:3, lookout:5, shack:3}};      // aim: cos 32 degrees; zones in metres from the walls
const zoneR = name => ZONE[skier.on ? 'foot' : 'ride'][name];
let zoneBusy = false, zoneTimer = 0, homeT = 0;
function zoneT(t, d, ax, ay, r, dt){      // d, (ax, ay): how far and which way you are from the nearest point of the place (cabin map)
  const k = skier.on ? skier : sled, vx = k.v[0], vy = -k.v[2], sp = Math.hypot(vx, vy);
  return d < r && ((sp < ZONE.still && input.throttle < .1) || d < .05 || (sp > ZONE.creep && -(vx * ax + vy * ay) >= ZONE.aim * sp * d)) ? t + dt : Math.max(0, t - 2 * dt);
}
function zoneGo(go){
  if(zoneBusy || !LINK.on || LINK.busy) return; zoneBusy = true; closeAsk(); linkFade(1);
  setTimeout(() => { if(!zoneBusy) return; go(); skisOff(); clearTimeout(zoneTimer); zoneTimer = setTimeout(zoneBack, 6000); }, 400);
}
function zoneBack(){ clearTimeout(zoneTimer); if(!zoneBusy) return; zoneBusy = false; linkFade(0); }      // nothing took over (or the site's showing us again)
addEventListener('message', e => { if(e.origin === location.origin && e.data?.snowmobile === 'resume' && zoneBusy){ zoneBack(); linkFade(0, true); } });
const placeNear = (B, p) => { const x = p[0], y = -p[2], qx = clamp(x, B.x0, B.x1), qy = clamp(y, B.y0, B.y1); return {d:Math.hypot(x - qx, y - qy), ax:x - qx, ay:y - qy}; };

// ---- DEBUG: a teleport menu in the top bar, to jump between the important places. Remove this block and #tp in index.html.
// Each spot is just out front, far enough from the cabin that it doesn't ask you to go back in. at/facing: cabin map (x east, y north)
const PLACES = [
  ['Cabin, out front', () => [START.at, START.facing]],
  ['Trail to the lookout, behind the cabin', () => along('trail_to_lookout', 2, 1)],
  ['Lookout Hill, below the tower', () => along('trail_to_lookout', -3, 1)],
  ['Whiskeyjack FSR, at the spur', () => { const i = nearTrail(-140, 640).i, p = TRAILPTS[i]; return [[p.x, -p.z], [p.dx, -p.dz]]; }],
  ['Cliff on the lookout trail', () => cliffSpot()],
  ['Stunt park, on the lane in', () => [[-14, -168], [1, 0]]],
  ['Track club shack, parked', () => [SHACK.park, [1, 0]]],
  ['Whiskeyjack Lake, on the shore', () => [[4, 3], [1, 0]]],      // on level ground, 18 m back from where it drops away
  ['Frozen creek, the bottom', () => creekSpot(CREEK.sIce - 22, CREEK.sIce - 15)],      // on the ice at the foot of the old trail's way down, skates on, the sled parked behind you
  ['Frozen creek, foot of the climb', () => creekSpot(FALLS.sChoke - 4, FALLS.slot.s + 4)],      // just through the choke, the whole run-up ahead, the sled left at the tree
  ['Summer, the quad', () => { if(!QUAD){ const q = new URLSearchParams(location.search); q.set('season', 'summer'); q.delete('ride'); location.search = q; } return [START.at, START.facing]; }],      // out front of the cabin, facing down the spur
  ['Summer, the snowmobile', () => { if(!SUMMER || QUAD){ const q = new URLSearchParams(location.search); q.set('season', 'summer'); q.set('ride', 'sled'); location.search = q; } return [START.at, START.facing]; }],      // summer rides the quad; the sled only from here
  ['The pond', () => pondSpotTP()],      // out on the ice, facing the dam
  ['The pond, creek mouth', () => { const L = PONDP.leg1; return [L[0].slice(0, 2), norm2([L[1][0] - L[0][0], L[1][1] - L[0][1]])]; }],      // down off the old trail onto creek 0, facing up it
  ['Old trail to the falls, the start', () => [FALLS_TRAIL[0], norm2([FALLS_TRAIL[2][0] - FALLS_TRAIL[0][0], FALLS_TRAIL[2][1] - FALLS_TRAIL[0][1]])]],      // on the lookout trail, facing into the gap
  ['Old trail in the poplars, the start', () => { OLDT.armed = false; const [at, u] = oldTrailAt(0); return [at, u]; }],
  ['Old trail in the poplars, the turnoff', () => { const J = POPLAR.wayin[0], {i} = nearTrail(J[0], -J[1]), p = TRAILPTS[Math.max(0, i - 2)]; return [[p.x, -p.z], [p.dx, -p.dz]]; }],      // on the lookout trail about 24 m short of the way in, riding out towards the lookout
  ['Skates, under the bridge', () => skateSpotTP(), 'boots'],      // beside them on the ledge as you'd come, in boots (snowshoes if you carry them), the sled up on the road      // at the way-in end, facing along it
  ...(SKIBUS_ON ? [['The bus, at its door', busTP('door'), 'boots'], ['The rope tow, at the bottom', busTP('tow'), 'boots']] : [['Skis at the bus (test spot)', () => skiTestSpot(), 'boots']]),      // sets a stand-in bus spot out front of the cabin (SKIS_AT unset); you in boots at its door
];
if(SKIHILL_ON) for(const p of hillPlaces()) PLACES.push(p);
if(DALE_ON) for(const p of dalePlaces()) PLACES.push(p);
function creekSpot(s, sl, down = false){      // [sled at, sled facing, skater at and facing] on the cabin's map: both on the ice facing up the creek (down: you facing down it)
  const C = CREEK.C, [x, y] = creekPoint(C, s, 0), t = CREEK.tanAt(s), u = CREEK.tanAt(sl), b = down ? 1 : -1;
  return [creekPoint(C, sl, 0), [-u[3], -u[4]], [x, y, b * t[3], b * t[4]]];
}
function cliffSpot(){      // on the lookout trail where the ground drops away on its south-east side, heading up the trail
  const pts = TRAILPTS.filter(p => p.name === 'trail_to_lookout'); let b = pts[0]; for(const p of pts) if(Math.hypot(p.x + 339, p.z + 2417) < Math.hypot(b.x + 339, b.z + 2417)) b = p; return [[b.x, -b.z], [b.dx, -b.dz]];
}
function along(name, k, f){ const pts = TRAILPTS.filter(p => p.name === name), p = pts[k < 0 ? pts.length + k : k]; return [[p.x, -p.z], [p.dx * f, -p.dz * f]]; }
function teleport(i){ if(!ready) return; if(PLACES[i][2] === 'ski' && !HILL){ toast = {text:'The ski hill did not load.', until:clock + 3}; return; } putAt(PLACES[i][1](), PLACES[i][2] !== 'boots'); if(PLACES[i][2] === 'ski' && !SUMMER){ itemMem.add('skis'); itemOff.delete('skis'); itemsAt = -1e9; const y = skier.yaw, p = skier.p; gearOn('ski'); skiPlace(p[0], p[2], y); } if(skier.on){ brLow = -1e9; skier.p[1] = heightAt(skier.p[0], skier.p[2]); brLow = null; } }      // on the ice the debug menu's places put skates on you, carried or not; under a deck, on the ground
function footGear(x, z){ return surfaceAt(x, z) === ICE && hasItem('skates') ? 'skate' : hasItem('snowshoes') ? 'shoe' : 'walk'; }      // on foot where you're put: skates on the ice if he has them, else snowshoes if he has those, else boots
function putAt([at, fc, foot], skates = false){
  closeAsk(); closeMap();
  placeAt(at[0], -at[1], fc[0], -fc[1]); introOn = false; armed = false; fresh = false; snapCam(); followMarks(sled.p[0], sled.p[2]);
  if(foot){ gearOn(SUMMER ? 'walk' : skates ? 'skate' : footGear(foot[0], -foot[1])); skiPlace(foot[0], -foot[1], Math.atan2(foot[2], -foot[3])); const f = [foot[2], 0, -foot[3]]; cam.p = add(skier.p, add(mul(f, -4.6), [0, 1.9, 0])); cam.look = add(skier.p, [0, .7, 0]); followMarks(skier.p[0], skier.p[2]); }      // skates on, out on the ice, if he has them (in summer boots, in the creek)
}
function setNoFilter(v){ if(!DEBUG) return; noFilter = !!v; try { localStorage.snowNoFilter = noFilter ? '1' : '0'; } catch {} resize(); toast = {text:'Pixel and dither filter: ' + (noFilter ? 'off' : 'on'), until:clock + 2.5}; }      // debug only
if(DEBUG) try { noFilter = localStorage.snowNoFilter === '1'; } catch {}      // read back only with ?debug=1: without it the filter is always on
if(DEBUG) document.getElementById('tp')?.addEventListener('change', e => { const tp = e.target; if(!tp.value.startsWith('item:')) return; const n = tp.value.slice(5); if(hasItem(n)) takeItem(n); else giveItem(n); toast = {text:n[0].toUpperCase() + n.slice(1) + ': ' + (hasItem(n) ? 'yours, for this visit' : 'taken away'), until:clock + 2.5}; tp.value = ''; });
if(DEBUG) document.getElementById('tp')?.addEventListener('change', e => { const tp = e.target; if(tp.value !== 'oldtrail') return; OLDT.on = !OLDT.on; OLDT.t = 0; toast = {text:'Old trail link to the hybrid scene: ' + (OLDT.on ? 'on' : 'off'), until:clock + 2.5}; tp.value = ''; });      // OLDTRAIL; before the teleport's own handler
// ---- DEBUG: Fly, a free camera for finding spots for new places (?debug=1 only: "Fly" in the teleport menu). The ride stays frozen
// while you fly: no physics, gags, boundaries, zones or links, and nothing is saved; landing puts the camera back exactly as it was.
// Mouse drag (touch: the right half): look. WASD / arrows (touch: drag on the left half): move where you look. E / Space: up, Q: down,
// Shift: x4. Wheel, + / - or the buttons: speed. C or Copy: the spot as a line of text. Esc or Land: back to the ride.
// Remove this block and the two FLY lines in frame() and render().
const FLY = {on:false, p:[0, 0, 0], yaw:0, pitch:0, k:17, keys:new Set(), hit:new Set(), ptr:new Map(), stick:[0, 0], up:0, down:0, wheel:0, keep:null, ears:false, el:null, shown:0, at:0};
const flySpeed = () => .5 * 1.25 ** FLY.k, flyFmt = v => v < 10 ? v.toFixed(1) : String(Math.round(v));      // 0.5 m/s (one tree) to 400 m/s (across the 6.2 km valley in about 15 s)
function flyDir(){ const c = Math.cos(FLY.pitch); return [c * Math.sin(FLY.yaw), Math.sin(FLY.pitch), -c * Math.cos(FLY.yaw)]; }      // yaw: the compass bearing, 0 north (game -z), pi/2 east
function flySpot(){
  const p = FLY.p, deg = Math.round(((FLY.yaw * 180 / Math.PI) % 360 + 360) % 360) % 360;
  return {x:p[0], y:-p[2], h:p[1], g:heightAt(p[0], p[2]), deg, pd:Math.round(FLY.pitch * 180 / Math.PI), dir:['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]};
}
function flyLine(){ const s = flySpot(); return `fly spot: map (${s.x.toFixed(1)}, ${s.y.toFixed(1)}) h ${s.h.toFixed(1)} m, ground ${s.g.toFixed(1)} m, facing ${s.deg}\u00b0 (${s.dir}), pitch ${s.pd}\u00b0`; }
function flyFlash(text){ const E = flyUI(); E.sp.textContent = text; E.sp.hidden = false; FLY.shown = performance.now() + 1300; }
function flyStep(n){ FLY.k = clamp(FLY.k + n, 0, 30); flyFlash('Fly speed ' + flyFmt(flySpeed()) + ' m/s'); FLY.at = 0; }
function flyCopy(){
  const t = flyLine(), box = flyUI().copy; box.value = t; box.hidden = false;
  const pick = () => { box.focus(); box.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} flyFlash(ok ? 'Copied the spot' : 'Selected: Ctrl+C to copy it'); };      // no clipboard (not https, or refused): the line, selected, in the box
  if(navigator.clipboard?.writeText) navigator.clipboard.writeText(t).then(() => flyFlash('Copied the spot'), pick); else pick();
}
function flyUI(){
  if(FLY.el) return FLY.el;
  const css = document.createElement('style'); css.textContent = `
  #flypad { position: fixed; inset: 0; z-index: 3; cursor: grab; touch-action: none; } #flypad.drag { cursor: grabbing; }
  #flypad[hidden], #flybox[hidden], #flysp[hidden], #flycopy[hidden] { display: none; }
  #flybox { position: fixed; z-index: 6; left: 50%; bottom: 10px; transform: translateX(-50%); width: max-content; max-width: calc(100vw - 20px); box-sizing: border-box; padding: 6px 10px; border-radius: 6px; background: rgb(0 0 0 / .6); color: #ffe6a0; font: bold 12px monospace; text-align: center; }
  #flybox pre { margin: 0 0 4px; font: inherit; white-space: pre-wrap; } #flybox .btn { margin: 2px; padding: 7px 10px; min-width: 42px; }
  #flybox small { display: block; margin-top: 3px; color: rgb(255 255 255 / .7); font: 11px monospace; }
  #flycopy { display: block; width: 100%; margin-top: 4px; box-sizing: border-box; font: 11px monospace; -webkit-user-select: text; user-select: text; }
  #flysp { position: fixed; z-index: 6; left: 50%; top: 36%; transform: translate(-50%, -50%); padding: 6px 14px; border-radius: 6px; background: rgb(0 0 0 / .55); color: #fff; font: bold 18px monospace; pointer-events: none; }`;
  document.head.append(css);
  const pad = document.createElement('div'), box = document.createElement('div'), sp = document.createElement('div'); pad.id = 'flypad'; box.id = 'flybox'; sp.id = 'flysp'; pad.hidden = box.hidden = sp.hidden = true;
  box.innerHTML = '<pre></pre><button class="btn" data-f="slow" title="Slower (wheel down, -)">&minus;</button><button class="btn" data-f="fast" title="Faster (wheel up, +)">+</button><button class="btn" data-f="up" title="Up (E, Space)">&#9650;</button><button class="btn" data-f="down" title="Down (Q)">&#9660;</button><button class="btn" data-f="copy">Copy spot (C)</button><button class="btn" data-f="land">Land (Esc)</button><input id="flycopy" readonly hidden><small>drag: look &middot; WASD / arrows: move &middot; E / Space up, Q down &middot; Shift x4 &middot; wheel: speed</small>';
  document.body.append(pad, box, sp);
  pad.addEventListener('pointerdown', e => { e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch {} FLY.ptr.set(e.pointerId, {x:e.clientX, y:e.clientY, x0:e.clientX, y0:e.clientY, mv:e.pointerType === 'touch' && e.clientX < innerWidth / 2}); pad.classList.add('drag'); });
  pad.addEventListener('pointermove', e => { const q = FLY.ptr.get(e.pointerId); if(!q) return;
    if(q.mv) FLY.stick = [clamp((e.clientX - q.x0) / 60, -1, 1), clamp((e.clientY - q.y0) / 60, -1, 1)];      // the left thumb: a stick from where it went down
    else { const r = e.pointerType === 'touch' ? .006 : .004; FLY.yaw += (e.clientX - q.x) * r; FLY.pitch = clamp(FLY.pitch - (e.clientY - q.y) * r, -1.55, 1.55); }
    q.x = e.clientX; q.y = e.clientY; });
  const end = e => { if(FLY.ptr.get(e.pointerId)?.mv) FLY.stick = [0, 0]; FLY.ptr.delete(e.pointerId); if(!FLY.ptr.size) pad.classList.remove('drag'); };
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end); pad.addEventListener('contextmenu', e => e.preventDefault());
  for(const b of box.querySelectorAll('button')){
    const f = b.dataset.f; b.tabIndex = -1; b.addEventListener('pointerdown', e => e.stopPropagation());
    if(f === 'up' || f === 'down'){ const on = e => { e.preventDefault(); FLY[f] = 1; b.classList.add('sel'); }, off = () => { FLY[f] = 0; b.classList.remove('sel'); };
      b.addEventListener('pointerdown', on); for(const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, off); }
    else b.addEventListener('click', () => { b.blur(); if(f === 'slow') flyStep(-1); else if(f === 'fast') flyStep(1); else if(f === 'copy') flyCopy(); else flyOff(); });
  }
  return FLY.el = {pad, box, sp, info:box.querySelector('pre'), copy:box.querySelector('#flycopy')};
}
function flyKey(e){
  if(asking || mapOpen || e.target?.closest?.('select, textarea, input:not(#flycopy)')) return;      // the map, the question and the menu keep their keys
  const c = e.code; if(['KeyN', 'KeyP', 'KeyM'].includes(c) && !e.ctrlKey && !e.metaKey && !e.altKey) return;      // sound, dither and the map still work
  e.stopPropagation(); if(e.ctrlKey || e.metaKey || e.altKey) return;      // nothing reaches the ride; Ctrl+C in the box and the browser's own keys still work
  if(c === 'Escape'){ e.preventDefault(); flyOff(); return; }
  if(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyC'].includes(c)) e.preventDefault();
  if(e.repeat) return; FLY.keys.add(c); FLY.hit.add(c);      // hit: a quick tap still moves for a frame
  if(c === 'KeyC') flyCopy(); else if(c === 'Equal' || c === 'NumpadAdd') flyStep(1); else if(c === 'Minus' || c === 'NumpadSubtract') flyStep(-1);
}
function flyKeyUp(e){ FLY.keys.delete(e.code); }
function flyBlur(){ FLY.keys.clear(); FLY.hit.clear(); FLY.stick = [0, 0]; FLY.up = FLY.down = 0; }
function flyWheel(e){      // one notch, one step of x1.25; a touchpad's small steps add up to one
  if(mapOpen) return; e.preventDefault(); const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
  if(Math.abs(d) >= 50){ FLY.wheel = 0; flyStep(Math.sign(-d) * Math.max(1, Math.round(Math.abs(d) / 100))); return; }      // a mouse: about 100 a notch (Firefox: 3 lines)
  FLY.wheel += d; if(Math.abs(FLY.wheel) >= 50){ flyStep(FLY.wheel < 0 ? 1 : -1); FLY.wheel = 0; }
}
const FLY_EV = [['keydown', flyKey, true], ['keyup', flyKeyUp, true], ['blur', flyBlur, false], ['wheel', flyWheel, {passive:false}]];      // only while flying
function flyOn(){
  if(!DEBUG || FLY.on || !ready || away) return; if(asking || zoneBusy){ toast = {text:'Fly: not just now', until:clock + 2.5}; return; }
  if(!running) begin(); closeMap();
  const E = flyUI(), d = sub(cam.look, cam.p); FLY.keep = {p:cam.p.slice(), look:cam.look.slice(), camMode, shake};
  FLY.yaw = Math.atan2(d[0], -d[2]); FLY.pitch = clamp(Math.atan2(d[1], Math.hypot(d[0], d[2])), -1.55, 1.55); FLY.p = add(cam.p, [0, 1.5, 0]);      // lifts off from where the camera is
  camMode = 0; shake = 0; FLY.keys.clear(); FLY.ptr.clear(); flyBlur(); FLY.at = 0; FLY.on = true;
  for(const [t, f, o] of FLY_EV) addEventListener(t, f, o); for(const b of document.querySelectorAll('[data-exit]')) b.addEventListener('click', flyOff, true);      // back to the cabin: land first
  E.pad.hidden = E.box.hidden = false; E.copy.hidden = true; if(coordsEl) coordsEl.style.visibility = 'hidden'; flyFlash('Fly: ' + flyFmt(flySpeed()) + ' m/s');
}
function flyOff(){
  if(!FLY.on) return; FLY.on = false; const k = FLY.keep, E = FLY.el;
  cam.p = k.p; cam.look = k.look; camMode = k.camMode; shake = k.shake;      // the camera exactly as it was; the ride never moved
  for(const [t, f, o] of FLY_EV) removeEventListener(t, f, o); for(const b of document.querySelectorAll('[data-exit]')) b.removeEventListener('click', flyOff, true);
  E.pad.hidden = E.box.hidden = E.sp.hidden = true; FLY.ptr.clear(); flyBlur(); if(coordsEl) coordsEl.style.visibility = '';
  if(FLY.ears && ears) ears.resume(); FLY.ears = false;
}
function flyTick(dt){      // instead of the ride's whole frame: only the camera moves
  if(!FLY.ears && ears && ears.state === 'running'){ ears.suspend(); FLY.ears = true; }      // silent while you fly
  const E = FLY.el, now = performance.now();
  if(!mapOpen && !asking){
    const k = c => FLY.keys.has(c) || FLY.hit.has(c) ? 1 : 0, f = Math.max(k('KeyW'), k('ArrowUp')) - Math.max(k('KeyS'), k('ArrowDown')) - FLY.stick[1], s = Math.max(k('KeyD'), k('ArrowRight')) - Math.max(k('KeyA'), k('ArrowLeft')) + FLY.stick[0];
    const u = Math.max(k('KeyE'), k('Space'), FLY.up) - Math.max(k('KeyQ'), FLY.down), R = [Math.cos(FLY.yaw), 0, Math.sin(FLY.yaw)]; let m = add(add(mul(flyDir(), f), mul(R, s)), [0, u, 0]); const l = len(m); if(l > 1) m = mul(m, 1 / l);
    FLY.p = madd(FLY.p, m, flySpeed() * (k('ShiftLeft') || k('ShiftRight') ? 4 : 1) * dt);
  }
  FLY.hit.clear();
  const g = heightAt(FLY.p[0], FLY.p[2]); if(FLY.p[1] < g + 1) FLY.p[1] = g + 1;      // through trees, walls and the map's edge, but never under the snow
  if(!E.sp.hidden && now > FLY.shown) E.sp.hidden = true;
  if(now - FLY.at > 100){ FLY.at = now; const S = flySpot(); E.info.textContent = `map ${S.x.toFixed(1)}, ${S.y.toFixed(1)}   h ${S.h.toFixed(1)} m   ground ${S.g.toFixed(1)} m (+${(S.h - S.g).toFixed(1)})\nfacing ${S.deg}\u00b0 ${S.dir}   pitch ${S.pd}\u00b0   speed ${flyFmt(flySpeed())} m/s`; }
}
if(DEBUG){ const tp = document.getElementById('tp');
  if(tp){ tp.add(new Option('Fly: free camera on/off', 'fly')); tp.addEventListener('change', () => { if(tp.value === 'fly'){ tp.value = ''; if(FLY.on) flyOff(); else flyOn(); } else if(FLY.on && !['', 'filter', 'link'].includes(tp.value)) flyOff(); }); } }      // before the teleport's own handler; a teleport or a change of gear lands first
{ const tp = document.getElementById('tp'); if(!DEBUG) tp?.remove();      // gone, not just hidden, so the keyboard can't reach it either
  if(tp && DEBUG){ PLACES.forEach(([n], i) => tp.add(new Option(n, i))); for(const [n, v] of [['On foot: skis', 'ski'], ['On foot: snowshoes', 'shoe'], ['On foot: boots, walking', 'walk'], ['On foot: skates', 'skate'], ['Back on the sled', 'sled']]) tp.add(new Option(n, 'gear:' + v)); tp.add(new Option('Falls: link to the hybrid scene on/off', 'link'));
    tp.add(new Option('Summer, the cabin', 'season:summer')); if(SUMMER) tp.add(new Option('Winter, the cabin', 'season:winter'));      // the other season reloads the page
    tp.add(new Option('Pixel and dither filter on/off', 'filter')); tp.addEventListener('change', () => { if(tp.value === 'filter'){ setNoFilter(!noFilter); tp.value = ''; } });      // before the teleport's own handler, which then sees nothing picked
    tp.addEventListener('change', () => { if(tp.value.startsWith('season:')){ const want = tp.value.slice(7); if(want !== SEASON){ const q = new URLSearchParams(location.search); if(want === 'summer') q.set('season', 'summer'); else q.delete('season'); location.search = q.toString(); return; } skisOff(); teleport(0); } else if(tp.value.startsWith('gear:')){ const g = tp.value.slice(5); if(g === 'sled') skisOff(); else gearOn(g); } else if(tp.value === 'link'){ LINK.on = !LINK.on; toast = {text:'Falls link to the hybrid scene: ' + (LINK.on ? 'on' : 'off'), until:clock + 2.5}; } else if(tp.value !== '') { skisOff(); teleport(+tp.value); } tp.value = ''; tp.blur(); if(!running) begin(); });
    for(const ev of ['pointerdown', 'keydown']) tp.addEventListener(ev, e => e.stopPropagation()); } }

// ---- Summer on the quad: how to lean back, a touch button for it, and the tuning panel (?debug=1 or ?tune=1): a slider for each number
// in QT, kept on this device. Reset puts them back, Copy puts a short JSON of them on the clipboard. Big enough for a thumb, it folds
// away, and it stays clear of the touch pads at the bottom.
if(QUAD){
  const keysEl = document.getElementById('keys'); if(keysEl) keysEl.insertAdjacentHTML('beforeend', '<br>Shift / Q: lean back, for a wheelie &nbsp; E: lean forward');
  const padEl = [...document.querySelectorAll('#start p')].find(p => p.textContent.startsWith('Gamepad')); if(padEl) padEl.textContent += '; stick back or X to lean back';
  const css = document.createElement('style'); css.textContent = `
  #leanpad { right: 18px; bottom: 108px; } #leanpad button { width: 64px; height: 64px; font-size: 13px; }
  #qtune { position: fixed; z-index: 6; top: 50px; left: 50%; transform: translateX(-50%); width: min(620px, calc(100vw - 16px)); max-height: calc(100vh - 236px); max-height: calc(100dvh - 236px);      /* ends above the lean pad (bottom 108 + 64 px) */ overflow-y: auto; box-sizing: border-box;
    padding: 8px 12px 10px; border: 2px solid rgb(255 255 255 / .5); border-radius: 8px; background: rgb(10 14 20 / .84); color: #fff; font: bold 13px monospace; touch-action: pan-y; overscroll-behavior: contain; }
  #qtune[hidden] { display: none; }
  #qtune .hd { display: flex; gap: 8px; align-items: center; margin-bottom: 4px; } #qtune .hd b { flex: 1; color: #ffc56a; font-size: 14px; } #qtune .hd .btn { padding: 10px 12px; min-width: 64px; }
  #qtune .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 0 16px; }
  #qtune label { display: block; padding-top: 4px; line-height: 1.3; } #qtune .v { float: right; color: #ffe6a0; } #qtune small { display: block; font: 11px sans-serif; color: rgb(255 255 255 / .62); }
  #qtune input[type=range] { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 36px; margin: 0; background: transparent; touch-action: none; }
  #qtune input[type=range]::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: rgb(255 255 255 / .35); }
  #qtune input[type=range]::-moz-range-track { height: 6px; border-radius: 3px; background: rgb(255 255 255 / .35); }
  #qtune input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 28px; height: 28px; margin-top: -11px; border-radius: 50%; border: 2px solid #000; background: #ffc56a; }
  #qtune input[type=range]::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; border: 2px solid #000; background: #ffc56a; }
  #qtune input[type=range]:focus-visible { outline: 2px solid #ffe6a0; }`;
  document.head.append(css);
  // touch: one more button above GO, held to lean back
  const lp = document.createElement('div'); lp.className = 'pad'; lp.id = 'leanpad'; lp.innerHTML = '<button aria-label="Lean back">LEAN</button>'; document.body.append(lp);
  const lb = lp.firstChild, lon = e => { e.preventDefault(); touch.lean = 1; lb.classList.add('on'); }, loff = e => { e.preventDefault(); touch.lean = 0; lb.classList.remove('on'); };
  lb.addEventListener('pointerdown', lon); for(const ev of ['pointerup', 'pointercancel', 'pointerleave']) lb.addEventListener(ev, loff);
  if(DEBUG || new URLSearchParams(location.search).get('tune') === '1'){
    const bar = document.getElementById('bar'), tb = document.createElement('button'); tb.className = 'btn'; tb.id = 'tunebtn'; tb.textContent = 'Tune'; bar.append(tb);
    const box = document.createElement('div'); box.id = 'qtune'; box.innerHTML = '<div class="hd"><b>Quad tuning</b><button class="btn" data-q="reset">Reset</button><button class="btn" data-q="copy">Copy settings</button><button class="btn" data-q="hide">Hide</button></div><div class="grid"></div>';
    document.body.append(box); const grid = box.querySelector('.grid'), rows = {};
    const show = k => { const [, , , , st, unit] = QT_UI.find(r => r[0] === k); rows[k].v.textContent = unit ? Math.round(QT[k]) + unit : '\u00d7' + QT[k].toFixed(st < .1 ? 2 : 1); rows[k].i.value = QT[k]; };
    const save = () => { try { localStorage.quadTune = JSON.stringify({...QT, v:2}); } catch {} };
    for(const [k, name, a, b, st, , hint] of QT_UI){ const l = document.createElement('label'), i = document.createElement('input'), v = document.createElement('span'), h = document.createElement('small');
      v.className = 'v'; h.textContent = hint; l.append(name, v, h); Object.assign(i, {type:'range', min:a, max:b, step:st}); i.setAttribute('aria-label', name + ': ' + hint); l.append(i); grid.append(l); rows[k] = {i, v};
      i.addEventListener('input', () => { QT[k] = +i.value; show(k); save(); }); i.addEventListener('change', () => i.blur()); show(k); }
    const open = v => { box.hidden = !v; tb.classList.toggle('sel', v); try { localStorage.quadTuneOpen = v ? '1' : '0'; } catch {} };
    let was = null; try { was = localStorage.quadTuneOpen; } catch {} open(was === '1' && Math.min(innerWidth, innerHeight) >= 600);      // starts closed behind the Tune button; on a phone always, since it covers most of the picture
    tb.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); tb.blur(); open(box.hidden); });
    box.addEventListener('click', e => { const w = e.target.dataset?.q; if(!w) return; e.preventDefault(); e.target.blur();
      if(w === 'hide') open(false);
      if(w === 'reset'){ Object.assign(QT, QT_DEF); for(const k in rows) show(k); save(); }
      if(w === 'copy'){ const txt = JSON.stringify({v:2, ...Object.fromEntries(QT_UI.map(([k, , , , st]) => [k, +QT[k].toFixed(st < 1 ? 2 : 0)]))}), b = e.target, done = ok => { b.textContent = ok ? 'Copied' : 'Copy failed'; b.dataset.copied = txt; setTimeout(() => { b.textContent = 'Copy settings'; }, 1600); };
        const old = () => { const t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); done(ok); };
        if(navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(() => done(true), old); else old(); } });
    for(const el of [box, tb]) for(const ev of ['pointerdown', 'keydown', 'keyup']) el.addEventListener(ev, e => e.stopPropagation());      // the game neither starts nor steers from here
  }
}

// ---- LINK: from the retro bowl to the hybrid waterfall scene and back. The contract with the site, all of it here so it's easy to change:
// skating in over the bowl's threshold (the top of the chute, into the amphitheatre) fades to black over 0.4 s, then in the cabin's frame
// it posts {snowmobile:'waterfall'} to the parent (which answers with any other {snowmobile:...} message, or just puts the ride away);
// on its own page it checks the scene is there (a HEAD) and goes to /experiments/waterfall-walk/?from=creek&back=<this page's path with
// at=waterfall, and its other options>. Back here (?at=waterfall, or {snowmobile:'resume', at:'waterfall'}) it fades in at the bowl's mouth,
// on skates facing down the creek, the sled at the fallen tree, no question (the AT table's 'waterfall'); the threshold waits till you've
// been back down the chute.
// No answer or no scene within about 4 s: it fades back in at the mouth with a line. ?nolink=1, or the debug menu, keeps you in the bowl.
const LINK = {on:new URLSearchParams(location.search).get('nolink') !== '1', armed:FALLS_OPEN, busy:false, timer:0, el:null};
const linkPath = p => typeof p === 'string' && p.startsWith('/') && !p.startsWith('//') && !p.includes('\\');      // only a path on this site
function linkBack(){ const q = new URLSearchParams(location.search); q.set('at', 'waterfall'); q.set('tod', TOD.look); if(LINK.mode === 'shoe') q.set('on', 'snowshoes'); else q.delete('on'); return location.pathname + '?' + q.toString(); }
function linkUrl(){ return '/experiments/waterfall-walk/?from=creek&' + TOD.q() + (LINK.mode === 'shoe' ? '&on=snowshoes' : '') + '&back=' + encodeURIComponent(linkBack()); }
function linkFade(o, now = false){      // now: straight to it, no fade
  if(!LINK.el){ LINK.el = Object.assign(document.body.appendChild(document.createElement('div')), {id:'linkfade'}); LINK.el.style.cssText = 'position:fixed;inset:0;z-index:20;background:#000;pointer-events:none;transition:opacity .4s linear;opacity:0'; LINK.el.getBoundingClientRect(); }
  if(now){ LINK.el.style.transitionDuration = '0s'; LINK.el.style.opacity = o; LINK.el.getBoundingClientRect(); LINK.el.style.transitionDuration = '.4s'; } else LINK.el.style.opacity = o;
}
function linkTick(){      // called every frame you're on foot: in over the threshold on skates (in summer on foot, any way but skis), and it goes
  if(!FALLS_OPEN || !LINK.on || LINK.busy || !CREEK || (SUMMER ? skier.mode === 'ski' : skier.mode !== 'skate' && skier.mode !== 'shoe') || !inCreek(skier.p[0], skier.p[2])) return;
  const [s, d] = creekSD(CREEK.C, skier.p[0], -skier.p[2]); if(Math.abs(d) > FALLS.bowl.R + 4) return;
  if(s > FALLS.sTop + 3) LINK.armed = true; else if(LINK.armed && s < FALLS.sTop - 1.5) linkGo();
}
function linkGo(){
  LINK.busy = true; LINK.armed = false; LINK.mode = skier.mode; linkFade(1);
  const fail = () => { if(!LINK.busy) return; LINK.busy = false; linkArrive(); toast = {text:'The falls are out of reach right now.', until:clock + 4}; };
  setTimeout(() => {
    if(!LINK.busy) return; LINK.timer = setTimeout(fail, 3600);
    if(window.parent !== window){ window.parent.postMessage(LINK.mode === 'shoe' ? {snowmobile:'waterfall', on:'snowshoes'} : {snowmobile:'waterfall'}, location.origin); return; }
    const url = linkUrl(); if(!linkPath(url)) return;
    fetch(url, {method:'HEAD', cache:'no-store'}).then(r => { if(r.ok && LINK.busy) location.href = url; }).catch(() => {});
  }, 400);
}
function linkAway(){ clearTimeout(LINK.timer); LINK.busy = false; running = false; away = true; startBox.hidden = false; closeMap(); closeAsk(); keys.clear(); for(const k in touch) touch[k] = 0; if(ears) ears.suspend(); }      // the site has the falls up: wait here, out of sight
function linkArrive(){      // at the bowl's mouth, faded in from black
  clearTimeout(LINK.timer); LINK.busy = false; LINK.armed = false; if(!CREEK) return; skisOff();
  const spot = creekSpot(FALLS.sTop - 2.5, FALLS.slot.s + 4, true); putAt(spot); if(SHOES_OPEN && !LINK.mode && new URLSearchParams(location.search).get('on') === 'snowshoes') LINK.mode = 'shoe'; if(!SUMMER && LINK.mode === 'shoe') gearOn('shoe'); else if(!SUMMER && skier.mode !== 'skate') toast = {text:skier.mode === 'shoe' ? 'I came down the chute on my snowshoes.' : 'I walked down the chute in my boots.', until:clock + 3.5}; introOn = false; armed = false; linkFade(1, true); rideWas = true; engineOff = true; engineOffAt = -99;      // the sled at the tree went quiet long ago; up the chute on snowshoes (their cleats), back in them
  requestAnimationFrame(() => requestAnimationFrame(() => { if(skier.on){ const f = [spot[2][2], 0, -spot[2][3]]; cam.p = add(skier.p, add(mul(f, -4.6), [0, 1.9, 0])); cam.look = add(skier.p, [0, .7, 0]); } linkFade(0); }));      // the camera behind you, whatever set it since
}
addEventListener('message', e => { if(e.origin !== location.origin || e.source !== window.parent || typeof e.data?.snowmobile !== 'string') return;
  if(e.data.snowmobile !== 'resume' && e.data.snowmobile !== 'item' && !GEARMSG.has(e.data.snowmobile) && LINK.busy) linkAway(); });      // coming back is the AT table's 'waterfall'

// ---- OLDTRAIL: from the old trail through the snapped poplars into the site's hybrid old-trail scene and back, the way the falls go (LINK).
// Switched OFF till the site has the scene's wider pictures: OLDTRAIL_LINK = true turns it on; till then ?oldtrail=1 or the debug menu's
// toggle does, to test it. ?nolink=1 (LINK.on) still keeps you out. Ride or walk in at the trail's way-in end (within OLDT.r of the stretch
// OLDT.gate metres along it), heading in for ZONE.hold seconds or stopped there, as at the cabin, and it fades to black over 0.4 s; then in
// the cabin's frame it posts {snowmobile:'old-trail', with:'sled'} ({snowmobile:'old-trail'} on foot) to the parent, which answers with
// any other {snowmobile:...} message or just puts the ride away; on its own page it checks the scene is there (a HEAD) and goes to
// /experiments/old-trail/?from=ride&with=sled&back=<this page's path with at=old-trail, and its other options> (on foot no with=sled).
// Back here (?at=old-trail, or {snowmobile:'resume', at:'old-trail'}) it fades in at the trail start facing out: on the sled if you rode
// in, on foot in the same gear (boots, snowshoes, skates, skis) if you walked, the sled where you left it (ride.parked, under 'old-trail').
// The way in then waits till you've been OLDT.arm metres away, and so it does after any jump of more than 4 m in a frame (a teleport, a
// gag's reset), so nothing but going in yourself opens it. No answer or no scene within about 4 s: it fades back in at the start with a line.
// SCENES can take more hybrid scenes the same way later. The hybrid walk starts at POPLAR.walk, 50 m in (the scene rides the first frames
// to there): gate [44, 56] would put the way in there.
// (OLDTRAIL_LINK is one of the release switches at the top of the file.)
const OLDT = {key:'old-trail', on:OLDTRAIL_LINK || DEBUG_ALLOWED && new URLSearchParams(location.search).get('oldtrail') === '1', gate:[3, 15], r:{ride:4, foot:3}, arm:15, g:null,
  fail:'The old trail is out of reach for me right now.', path:sled => '/experiments/old-trail/?from=ride' + (sled ? '&with=sled' : '') + '&', msg:sled => sled ? {snowmobile:'old-trail', with:'sled'} : {snowmobile:'old-trail'},
  ready:() => !!POPLAR.A, zone(x, y){ const G = oldTrailGate(), d = Math.hypot(x - G.c[0], y - G.c[1]); return {d, inn:d < 30 && lineD(G.pts, x, y) < this.r[skier.on ? 'foot' : 'ride'], u:G.u}; },
  spot:() => { const [at, u] = oldTrailAt(2); return [at, [-u[0], -u[1]]]; }};
const SCENES = [OLDT];
for(const L of SCENES) Object.assign(L, {armed:false, busy:false, t:0, timer:0, mode:null, last:null});
function oldTrailAt(s){      // [the point s metres along the old trail from its way-in end, the way the trail runs there], on the cabin's map
  const T = POPLAR.trail; let k = 0;
  for(let i = 0; i + 1 < T.length; i++){ const L = Math.hypot(T[i + 1][0] - T[i][0], T[i + 1][1] - T[i][1]); if(k + L >= s || i + 2 === T.length){ const f = clamp((s - k) / L, 0, 1); return [[mix(T[i][0], T[i + 1][0], f), mix(T[i][1], T[i + 1][1], f)], [(T[i + 1][0] - T[i][0]) / L, (T[i + 1][1] - T[i][1]) / L]]; } k += L; }
}
function oldTrailGate(){ if(!OLDT.g){ const pts = []; for(let s = OLDT.gate[0]; s <= OLDT.gate[1] + .01; s += 2) pts.push(oldTrailAt(s)[0]); const [c, u] = oldTrailAt((OLDT.gate[0] + OLDT.gate[1]) / 2); OLDT.g = {pts, c, u}; } return OLDT.g; }
function sceneTick(dt){      // every frame, on the sled and on foot (from checkShack)
  const k = skier.on ? skier : sled, x = k.p[0], y = -k.p[2], vx = k.v[0], vy = -k.v[2], sp = Math.hypot(vx, vy), going = SCENES.some(L => L.busy);
  for(const L of SCENES){
    if(L.last && Math.hypot(x - L.last[0], y - L.last[1]) > 4) L.armed = false; L.last = [x, y];      // jumped (a teleport, a reset): not by going in
    if(!L.on || !LINK.on || going || LINK.busy || zoneBusy || !L.ready()){ L.t = 0; continue; }
    const z = L.zone(x, y); if(!L.armed){ if(z.d > L.arm) L.armed = true; L.t = 0; continue; }
    const inn = z.inn && (skier.on || sled.ground >= 3) && ((sp < ZONE.still && input.throttle < .1) || (sp > ZONE.creep && vx * z.u[0] + vy * z.u[1] >= ZONE.aim * sp));
    L.t = inn ? L.t + dt : Math.max(0, L.t - 2 * dt); if(L.t >= ZONE.hold){ sceneGo(L); return; }
  }
}
function sceneUrl(L){ const q = new URLSearchParams(location.search); q.set('at', L.key); q.set('tod', TOD.look); const back = location.pathname + '?' + q.toString(); return linkPath(back) ? L.path(L.mode === 'sled') + TOD.q() + '&back=' + encodeURIComponent(back) : null; }
function sceneGo(L){
  const onSled = !skier.on, f = qrot(sled.q, [0, 0, 1]); L.busy = true; L.armed = false; L.t = 0; L.mode = onSled ? 'sled' : 'foot'; closeAsk(); closeMap(); linkFade(1);
  parked[L.key] = onSled ? {} : {foot:skier.mode, sled:[sled.p[0], -sled.p[2], f[0], -f[2]]}; try { sessionStorage.setItem('ride.parked', JSON.stringify(parked)); } catch {}
  const fail = () => { if(!L.busy) return; sceneArrive(L); toast = {text:L.fail, until:clock + 4}; };
  setTimeout(() => {
    if(!L.busy) return; L.timer = setTimeout(fail, 3600);
    if(window.parent !== window){ window.parent.postMessage(L.msg(onSled), location.origin); return; }
    const url = sceneUrl(L); if(!url || !linkPath(url)) return;
    fetch(url, {method:'HEAD', cache:'no-store'}).then(r => { if(r.ok && L.busy) location.href = url; }).catch(() => {});
  }, 400);
}
function sceneArrive(L){      // the AT table's 'old-trail': at the way out, facing out, faded in from black
  clearTimeout(L.timer); L.busy = false; L.armed = false; L.t = 0;
  const s = parked[L.key] || {}, [at, out] = L.spot(); delete parked[L.key]; try { sessionStorage.setItem('ride.parked', JSON.stringify(parked)); } catch {}
  closeAsk(); closeMap(); skisOff(); introOn = false;
  if(s.foot){ const p = s.sled || [at[0] + out[0] * 4, at[1] + out[1] * 4, ...out]; placeAt(p[0], -p[1], p[2], -p[3]); followMarks(sled.p[0], sled.p[2]); gearOn(WORN[s.foot] && !hasItem(WORN[s.foot]) ? 'walk' : s.foot); skiPlace(at[0], -at[1], Math.atan2(out[0], -out[1])); followMarks(skier.p[0], skier.p[2]); rideWas = true; engineOff = true; engineOffAt = -99; }      // the sled went quiet long ago
  else { placeAt(at[0], -at[1], out[0], -out[1]); snapCam(); followMarks(sled.p[0], sled.p[2]); }
  const k = skier.on ? skier : sled; for(const M of SCENES) M.last = [k.p[0], -k.p[2]];
  linkFade(1, true); requestAnimationFrame(() => requestAnimationFrame(() => { if(skier.on){ const f = [out[0], 0, -out[1]]; cam.p = add(skier.p, add(mul(f, -4.6), [0, 1.9, 0])); cam.look = add(skier.p, [0, .7, 0]); } else snapCam(); linkFade(0); }));      // the camera behind you, whatever set it since
}
addEventListener('message', e => { if(e.origin !== location.origin || e.source !== window.parent || typeof e.data?.snowmobile !== 'string') return;
  for(const L of SCENES) if(e.data.snowmobile !== 'resume' && e.data.snowmobile !== 'item' && !GEARMSG.has(e.data.snowmobile) && L.busy){ clearTimeout(L.timer); L.busy = false; linkAway(); } });      // the site has the scene up: wait here, out of sight
if(DEBUG) document.getElementById('tp')?.add(new Option('Old trail: link to the hybrid scene on/off', 'oldtrail'));

// ---- Run ------------------------------------------------------------------------------------------------------------
let lastT = performance.now() / 1000, acc = 0, running = false, ready = false, away = false, clock = 0, introT = 0, introOn = true, fresh = false;
let fpsNow = 0, fpsN = 0, fpsT = 0;
// one 1/240 s step: the sled, or (on skis) the skier, with the sled left parked where you stepped off it
function physStep(n){ physStepGear(n); truckPhys(); }
function physStepGear(n){ physStepOn(n); busPhys(1 / 240); }
function physStepOn(n){ physStepAll(n); if(SKIMOVES_ON) mvSolid(); }
function physStepAll(n){
  const ride = QUAD ? quadStep : step;
  if(!skier.on){ brLow = sled.p[1]; brUp = BR_UP_SLED; ride(1 / 240); brLow = null; brUp = 2.6; if(n % 2) leaveTracks(); return; }
  const keep = {...input}; input.throttle = input.brake = input.steer = 0; brLow = sled.p[1]; brUp = BR_UP_SLED; ride(1 / 240); brUp = 2.6; brLow = skier.p[1];
  // parked: it stays put on a slope while you're off it
  if(sled.ground >= 3){ sled.v[0] *= .9; sled.v[2] *= .9; }
  Object.assign(input, keep); brFoot = true; if(skier.mode === 'ski'){ skiStep(1 / 240); if(n % 2) skiTracks(); } else { footStep(1 / 240); if(n % 2) footTracks(); } brFoot = false; brLow = null;
}
// ---- Under the spur bridge by the cabin, a moment in the HD scene (S/bridge/switch_messages.md): there the ride goes on reading the keys and
// pads and running its physics and sound, and only stops drawing ('hd'); 'room' is him looking up at the skates (no physics, no input, not
// drawn). pass.js is the site's (PASS_BASE, PASS_TAG), fetched once he's within PASS_LOAD m, and finds the scene (PASS_SCENE) beside itself;
// it goes on only if the scene's now.json lists his look exactly (brLook). Without pass.js or that look he stays in Retro 3D. Not in summer
const PASS_BASE = '/hybrid/', PASS_TAG = '5a3ae149', PASS_SCENE = 'bridge', PASS_LOAD = 220;
const BRB = {x:-132.44, z:204.15, yaw:1.197, low:-3.54};      // bridge/game_geometry.json's ride: the middle under the deck and the yaw through it; low: brLow's line under the deck (2.51 m over the ice at most)
const BR_NONE = {tick:() => 'ride', has(){}, log:[], who:'ride'};
let BR = BR_NONE, brWho = 'ride', brGone = null, brAsked = false;
function brLook(){ return TOD.look; }      // the look the bridge must have pictures of, exactly: his own (?tod=, kept for the visit, or the site's rule). Loosen it here
function brFetch(){ brAsked = true; const s = document.createElement('script'); s.src = location.origin + PASS_BASE + 'pass.js?v=' + PASS_TAG;
  s.onload = () => { try { if(typeof Pass === 'function') BR = Pass(canvas, {scene:PASS_SCENE, at:[BRB.x, BRB.z], yaw:BRB.yaw, get tod(){ return brLook(); }, take:brTake, hookEnd, stick:stickSpot}); } catch(e){ BR = BR_NONE; console.info('The bridge stays in Retro 3D:', e.message); } brGone = null; };
  s.onerror = () => console.info('The bridge stays in Retro 3D: no pass.js'); document.head.append(s); }
async function brTake(name){      // the skates taken in HD (its second click on them): through pickUp, as with the stick, so the bag or the site's 'got' decides; true if they're his
  const S = SKATESPOT; if(name !== S.item || pick.name || !S.skate) return false; S.refused = false; pickUp(S); const t0 = performance.now();
  while(pick.name === S.item && performance.now() - t0 < 3000) await new Promise(ok => setTimeout(ok, 50));
  if(pick.name === S.item){ console.warn('no answer to got', S.item); pick.name = null; gotOk(S); }      // as pickWait does for an older site, by the real clock: the ride's stands still while he looks up
  if(toast && (toast.text === S.line || toast.text === S.full)) toast = null; return hasItem(S.item); }      // HD says "There you are." or "No room..." itself
function brState(){      // what HD needs of him, in the ride's own numbers and axes; and whether the skates still hang there (taken: his, or in the trunk)
  const S = SKATESPOT; if(S.done){ const gone = !S.skate || hasItem(S.item) || inTrunk(S.item); if(gone !== brGone) BR.has(S.item, brGone = gone); }
  const on = skier.on, k = on ? skier : sled, F = qrot(sled.q, [0, 0, 1]);
  return {x:k.p[0], z:k.p[2], yaw:on ? k.yaw : Math.atan2(F[0], F[2]), vx:k.v[0], vz:k.v[2], gear:on ? skier.mode : 'sled', low:k.p[1] < BRB.low,
    busy:!running || !!fall || asking || mapOpen || zoneBusy || !!skier.climb || !!S.hook || FLY.on, down:on ? skier.down : 0, stroke:skier.stroke, stop:skier.stop, steer:input.steer, foot:hasItem('snowshoes') ? 'shoe' : 'walk',
    sled:on && Math.hypot(sled.p[0] - BRB.x, sled.p[2] - BRB.z) < 40 && sled.p[1] < BRB.low ? {x:sled.p[0], z:sled.p[2], yaw:Math.atan2(F[0], F[2])} : null};      // sled: where it's parked, down here
}
function brTick(){      // once a frame, after the physics: who draws, 'ride' | 'hd' | 'room'
  if(!ready || SUMMER) return 'ride'; const k = skier.on ? skier : sled;
  if(BR === BR_NONE){ if(!brAsked && Math.hypot(k.p[0] - BRB.x, k.p[2] - BRB.z) < PASS_LOAD) brFetch(); return 'ride'; }
  return BR.tick(brState());
}
function brBack(){      // drawing again after HD: the camera behind him first, as after a link
  if(!skier.on){ snapCam(); return; } const k = skier, fw = k.mode === 'walk' || k.mode === 'shoe', f = [Math.sin(k.yaw), 0, Math.cos(k.yaw)];
  cam.p = add(k.p, add(mul(f, fw ? -3.6 : -4.6), [0, fw ? 1.7 : 1.9, 0])); cam.look = add(add(k.p, mul(f, 1.5)), [0, .7, 0]);
}
function frame(){ fadeTick(); if(TOD.benchTick && TOD.benchTick()){ requestAnimationFrame(frame); return; }      // TOD: the phone bench (?bench=1) has the frames
  const now = performance.now() / 1000, dt = Math.min(.1, now - lastT); lastT = now; fpsN++; if(now - fpsT > 1){ fpsNow = fpsN / (now - fpsT); fpsN = 0; fpsT = now; }
  if(FLY.on){ flyTick(dt); budget = 3; if(!away) render(clock, 0); requestAnimationFrame(frame); return; }      // debug fly: the ride frozen, nothing ticks, nothing saved
  if(running && brWho === 'room') acc = 0; else if(running && !asking && !mapOpen){ readInput(); if(fall || zoneBusy) input.throttle = input.brake = input.steer = 0; acc += dt; let n = 0; while(acc >= 1 / 240 && n++ < 24){ physStep(n); acc -= 1 / 240; } throwSnow(dt); flushMarks(); sound(); clock += dt; introT += dt; if(fall) fallTick(dt); else if(skier.on){ checkHome(dt); checkLookout(dt); checkShack(dt); } else { checkHome(dt); checkLookout(dt); checkShack(dt); checkCliff(dt); if(!fall) checkGags(dt); checkPark(); checkLap(dt); } if(!fall){ checkWater(dt); creekTreeSki(); if(skier.on) linkTick(); rideTick(dt); } }
  else if(running){ acc = 0; padWhilePaused(dt); sled.rpm += (1600 - sled.rpm) * Math.min(1, dt * 3); input.throttle = input.brake = 0; sound(); clock += dt; }      // paused for the question or the map: idle
  showCoords(now);      // TEMPORARY
  shake = Math.max(0, shake - dt * 1.6);
  if(running && !asking && !mapOpen) hookWatch(dt); stickLook(); const was = brWho; brWho = brTick(); budget = 3; if(!away && brWho === 'ride'){ if(was !== 'ride') brBack(); render(clock, dt); } requestAnimationFrame(frame);      // nothing drawn while the cabin has it put away, nor while HD draws him (brTick)
}
const startBox = document.getElementById('start'), startGo = startBox.querySelector('.go');
function begin(e){ if(running || !ready || BUS.room) return; e?.preventDefault?.(); if(fresh){ placeAtStart(); fresh = false; } running = true; away = false; startBox.hidden = true; if(!TOD.benchOn){ if(ears) ears.resume(); startSound().catch(err => console.warn('sound', err)); } }
startBox.addEventListener('pointerdown', begin); addEventListener('keydown', e => { if(!running && !['KeyN', 'KeyP', 'Escape'].includes(e.code)) begin(); });
// Back to the cabin: the site that opened this in a frame closes it. On its own page the game just carries on.
function leave(why = 'exit', side){      // side: 'front' or 'back', when it's the cabin's question that sent you in
  if(window.parent === window || BUS.room) return; running = false; away = true; fresh = true; startBox.hidden = false; closeMap(); closeAsk(); keys.clear(); for(const k in touch) touch[k] = 0; if(ears) ears.suspend();      // the start box waits for you to come back
  startAt = why === 'lookout' || why === 'shack' ? why : side || 'cabin'; window.parent.postMessage(side ? {snowmobile:why, side} : {snowmobile:why}, location.origin);
}
addEventListener('keydown', e => { if(e.code === 'Escape' && !asking && !mapOpen && !e.handledHere){ e.preventDefault(); leave(); } });
for(const b of document.querySelectorAll('[data-exit]')) b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); leave(); });
for(const b of document.querySelectorAll('[data-exit]')) b.addEventListener('pointerdown', e => e.stopPropagation());
if(window.parent === window) document.body.classList.add('alone');
// when the site shows it again after you've left, wait for a click so the sound can start again
addEventListener('message', e => { if(e.origin === location.origin && e.data?.snowmobile === 'resume'){ away = false; startBox.hidden = false; if(Object.hasOwn(AT, e.data.at ?? '')){ startAt = e.data.at; fresh = true; } if(fresh){ placeAtStart(); fresh = false; } if(ears) ears.resume(); } });
startBox.addEventListener('pointerdown', () => { if(ears && ears.state === 'suspended') ears.resume(); });
(async () => {
  try {
    startGo.textContent = 'Loading the valley...';
    const iceB = loadIceBake(); await Promise.all([loadWorld(), TOD.ready, hillLoad()]); hillRoutes(); daleTrail(); fallsTrail(); loadBridges(); loadClearings(); if(SUMMER) loadWater(); loadRoutes(); daleRoute(); buildStunt(); buildShack(); buildCreek(); if(SUMMER) shapeFords(); buildPond(); if(!SUMMER) freezeCreeks(await iceB); hillGround(); daleGround(); buildBridges(); makeChunks(); hillThings(); daleThings(); placeExactTrees(); creekTrees(); pondTrees(); buildRibbons(); if(SUMMER) buildSummerWater(); else buildIce(); YARD = buildYard();
    resize(); placeAtStart(); const F = qrot(sled.q, [0, 0, 1]); cam.p = add(sled.p, add(mul(F, -6.2), [0, 2.5, 0])); cam.look = add(sled.p, mul(F, 2.5)); followMarks(sled.p[0], sled.p[2]);
    budget = 400; render(0, 0); ready = true; startGo.textContent = TOD.benchOn ? TOD.benchHint : 'Click, tap or press a key to start';
    requestAnimationFrame(frame);
  } catch(err){ console.error(err); startGo.textContent = 'The valley did not load. Try again in a moment.'; }
})();
window.__game = {SKIHILL, get HILL(){ return HILL; }, hillIn, TOD, get iceFrom(){ return ICE_FROM || (SUMMER ? 'summer: no ice' : FZ ? 'worked out' : 'not yet'); }, link:LINK, linkUrl, linkPath, linkGo, valleyAt, valleyRockAt, normalAt, SEASON, waterDepth, wetSurface, FORDS, get DEPTH(){ return DEPTH; }, get LAKEM(){ return LAKEM; }, get CREEK(){ return CREEK; }, get POND(){ return POND; }, PONDP, PONDSET, pondE, pondPush, get toast(){ return toast; }, get fall(){ return fall; }, get cam(){ return cam; }, climbAt, set climbClip(v){ CLIMB_CLIP = v; }, FALLS, creekPush, fenceSD, gearOn, footStep, get FOOT(){ return FOOT; }, get SKIRIG(){ return SKIRIG; }, skiPose, skinRig, get BRIDGES(){ return BRIDGES; }, bridgeAt:(x, z) => BRCELL && bridgeAt(x, z), onClearing, skierDbg:() => ({air:skier.air, down:skier.down, g:heightAt(skier.p[0], skier.p[2]), y:skier.p[1], tilt:Math.acos(skierBasis().U[1]) * 57.3, slope:Math.acos(normalAt(skier.p[0], skier.p[2])[1]) * 57.3}), skier, skisOn, skisOff, skiStep, get STUNT(){ return STUNT; }, get lap(){ return lap; }, LAP, sled, input, place:placeOnTrail, start:placeAtStart, at:placeAt, sim:(sec, inp) => { for(let i = 0; i < sec * 240; i++){ Object.assign(input, inp); step(1 / 240); if(i % 2) leaveTracks(); } flushMarks(); },
  fps:() => fpsNow, bench:n => { const t0 = performance.now(); for(let i = 0; i < n; i++){ budget = 3; render(clock, 1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); } return (performance.now() - t0) / n; }, marks:() => marks.reduce((a, b) => a + (b > 0), 0), spray, heightAt, surfaceAt, nearTrail, openAsk, openMap, closeMap, get asking(){ return asking; }, get mapOpen(){ return mapOpen; }, intro:t => { if(t !== undefined){ introT = t; introOn = true; } return [introOn, introT]; }, dropped:() => droppedTrees, teleport, debug:DEBUG, run:(sec, inp) => { for(let f = 0; f < sec * 60; f++){ Object.assign(input, fall ? {throttle:0, brake:0, steer:0} : inp); for(let i = 0; i < 4; i++) physStep(i); clock += 1 / 60; if(fall) fallTick(1 / 60); else if(skier.on){ checkHome(1 / 60); checkLookout(1 / 60); checkShack(1 / 60); } else { checkHome(1 / 60); checkLookout(1 / 60); checkShack(1 / 60); checkCliff(1 / 60); if(!fall) checkGags(1 / 60); checkPark(); checkLap(1 / 60); } if(!fall){ checkWater(1 / 60); creekTreeSki(); rideTick(1 / 60); } if(asking || zoneBusy) break; shake = Math.max(0, shake - 1 / 60 * 1.6); } flushMarks(); return {fall:fall && {t:+fall.t.toFixed(2), thud:fall.thud}, p:sled.p.map(v => +v.toFixed(1)), shake:+shake.toFixed(2)}; }, PLACES, get fall(){ return fall; }, climbLookout, lookNear, get lookArmed(){ return lookArmed; }, get startAt(){ return startAt; }, get shake(){ return shake; }, TRAILPTS, CHUNKS, BOXES, hitList, set dither(v){ dither = v; }, get W(){ return W; }, get H(){ return H; }};
Object.assign(window.__game, {QT, QT_DEF, QT_UI, quad, QD, quadDepth, mudAt, clods, fx:dt => throwSnow(dt), mudSound:() => { if(engine.length) sound(); return {loaded:!!mudLoop, splat:!!SND['mud-splat'], churnGain:mudLoop ? +(mudLoop.want || 0).toFixed(3) : 0, splats, churnRate:mudLoop ? +mudLoop.src.playbackRate.value.toFixed(2) : 0, near:Math.round(mudNear), master:master ? master.gain.value : null}; }}); Object.defineProperty(window.__game, 'QMODEL', {get:() => QMODEL}); Object.defineProperty(window.__game, 'MUDS', {get:() => MUDS});
Object.assign(window.__game, {BUS, TOW, busAct, busDo, busStart, busStop, towP, towAt, towGrab, towLetGo, towSkip, canSkip, towRope, towSpot, towPull, towBack, towLine, skiFit, skierBasis, SKIANIM, boneWorld, FADE, fadeThrough, busGoIn, offRun, get SKISPOT(){ return SKISPOT; }});
Object.assign(window.__game, {TRUCK, truckLine, skiHat:() => SKIHAT});
if(DEBUG) for(const n of GEAR_ITEMS) document.getElementById('tp')?.add(new Option('Items: ' + n + ', give or take', 'item:' + n));
Object.assign(window.__game, {SKATESPOT, BRPOSTS, SPUR_BENT, wearGear, gearNext, itemAway, inTrunk, pick, hasItem, giveItem, takeItem, getOff, getOn, toggleRide, canGetOff, nearRide, parkGain, zoneBack, DALE, daleAct, daleGoIn, PARK, LEASH, ZONE, leash, HELMET_SEAT});
Object.defineProperties(window.__game, {items:{get:() => itemList().slice()}, park:{get:() => ({t:parkT, off:engineOff, gain:skier.on ? parkGain() : 1})}, zoneBusy:{get:() => zoneBusy}, zoneT:{get:() => ({home:homeT, lookout:lookSlow, shack:shackSlow})}, armed:{get:() => ({home:armed, lookout:lookArmed, shack:shackArmed})}});
Object.assign(window.__game, {GAG, firmSpot, gagBack, gagPose, PRINTS}); Object.defineProperties(window.__game, {gagHit:{get:() => gagHit, set:v => { gagHit = v; }}, camMode:{get:() => camMode, set:v => { camMode = v; }}});      // the crash gags, for tests
Object.assign(window.__game, {MOVES:{MV, MVJ, rails:mvRailList, near:mvNear, press:mvPress, lift:mvLift, tap:held => { MVJ.tap = {held, at:performance.now()}; }, grindOn:(i, s, v = 9) => { const R = mvRailList()[i], a = mvAt(R, s), k = skier; k.v = [a.T.x * v, a.T.y * v, a.T.z * v]; k.p = a.p.slice(); k.yaw = Math.atan2(a.T.x, a.T.z); return mvGrindOn(k, R, mvNear(R, a.p[0], a.p[2]), 1); }}});
Object.assign(window.__game, {stickSpot, stickSeen, onStick, brState, brTick, BRB, PASS:{base:PASS_BASE, tag:PASS_TAG, scene:PASS_SCENE}}); Object.defineProperties(window.__game, {BR:{get:() => BR}, brWho:{get:() => brWho}});      // the bridge's HD pass-through, for tests
if(FRAMED) window.parent.postMessage({snowmobile:'started'}, location.origin);      // every listener's in place: the site answers with 'bag'
