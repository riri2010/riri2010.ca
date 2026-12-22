// The little that the book needs from the cabin's page: the picture's dots and colours, the text box and the sounds.
const PICS = 'v=' + V, SCENES = {trial:{book:'trial'}}, now = {book:'trial', back:['', 'Back to the cabin']}, rooms = {}, onStage = {name:'trial'}, shown = 'trial', X0 = 0; let DOT = 1;
const $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)');
const say = t => { $('line').textContent = t; };
async function again(ask){ for(let wait = 400; ; wait *= 2) try { return await ask(); } catch(e){ if(wait > 2000) throw e; await new Promise(r => setTimeout(r, wait)); } }
const layer = (w, h, o = {willReadFrequently:true}) => Object.assign(document.createElement('canvas'), {width:w, height:h}).getContext('2d', o);
const flat = img => { const g = layer(img.width, img.height, {willReadFrequently:true}); g.drawImage(img, 0, 0); return g.canvas; };   // decoded once, so every drawing of it is identical
const load = src => again(async () => { const i = new Image(); i.src = src; await i.decode(); return i; });
const readable = (() => { const g = layer(8, 8); g.fillStyle = '#4080c0'; g.fillRect(0, 0, 8, 8); const d = g.getImageData(0, 0, 8, 8).data; for(let i = 0; i < 256; i += 4) if(Math.abs(d[i]-64) + Math.abs(d[i+1]-128) + Math.abs(d[i+2]-192) > 9) return false; return true; })();
const BAYER = Array.from({length:64}, (_, i) => { let x = i & 7, y = i >> 3, v = 0; for(let b = 0; b < 3; b++){ v = v * 4 + (((x ^ y) & 1) * 2 + (y & 1)); x >>= 1; y >>= 1; } return v; });
const STEP = new Uint8Array(64 << 8);   // 256 -> 32 colour steps, nudged to hide the steps between table entries
for(let q = 0; q < 64; q++) for(let v = 0; v < 256; v++) STEP[q << 8 | v] = (v * 31 + q * 4) / 255;

function table(base64){
  const pal = Uint8Array.from(atob(base64), c => c.charCodeAt(0)), n = pal.length / 3, rgba = new Uint32Array(n);
  for(let i = 0; i < n; i++) rgba[i] = (255 << 24 | pal[i*3+2] << 16 | pal[i*3+1] << 8 | pal[i*3]) >>> 0;
  const near = (r, g, b) => { let best = 1e9, k = 0; for(let i = 0, j = 0; i < n; i++, j += 3){ const x = r-pal[j], y = g-pal[j+1], z = b-pal[j+2], d = 3*x*x + 4*y*y + 2*z*z; if(d < best){ best = d; k = i; } } return k; };
  const one = new Uint32Array(32768), two = new Uint32Array(32768), amount = new Uint8Array(32768).fill(255);
  const find = i => {
    const r = (i >> 10) * 255 / 31, g = (i >> 5 & 31) * 255 / 31, b = (i & 31) * 255 / 31, a = near(r, g, b), A = a * 3;
    const c = near(2*r - pal[A], 2*g - pal[A+1], 2*b - pal[A+2]), C = c * 3, x = pal[C]-pal[A], y = pal[C+1]-pal[A+1], z = pal[C+2]-pal[A+2], l = x*x + y*y + z*z;
    one[i] = rgba[a]; two[i] = rgba[c];
    amount[i] = l ? Math.max(0, Math.min(64, Math.round(64 * ((r-pal[A])*x + (g-pal[A+1])*y + (b-pal[A+2])*z) / l))) : 0;
    return amount[i];
  };
  return {one, two, amount, find, all(){      // the whole table, for the graphics chip, worked out a stretch at a time: the palette is sorted by green, so each search can stop early
    const by = Array.from({length:n}, (_, i) => i).sort((a, b) => pal[a * 3 + 1] - pal[b * 3 + 1] || a - b), P = new Float64Array(n * 3), start = new Uint8Array(768), out = new Uint8Array(32768 * 4);
    by.forEach((i, j) => { P[j * 3] = pal[i * 3]; P[j * 3 + 1] = pal[i * 3 + 1]; P[j * 3 + 2] = pal[i * 3 + 2]; }); for(let g = 0, j = 0; g < 768; g++){ while(j < n - 1 && P[j * 3 + 1] < g - 256) j++; start[g] = j; }
    const seek = (r, g, b, guess) => { let k = guess, x = r - P[k * 3], y = g - P[k * 3 + 1], z = b - P[k * 3 + 2], best = 3*x*x + 4*y*y + 2*z*z; const s = start[Math.max(0, Math.min(767, g + 256 | 0))];
      for(let j = s; j < n; j++){ y = P[j * 3 + 1] - g; if(y > 0 && 4*y*y > best) break; x = r - P[j * 3]; z = b - P[j * 3 + 2]; const d = 3*x*x + 4*y*y + 2*z*z; if(d < best || (d === best && by[j] < by[k])){ best = d; k = j; } }
      for(let j = s - 1; j >= 0; j--){ y = g - P[j * 3 + 1]; if(y > 0 && 4*y*y > best) break; x = r - P[j * 3]; z = b - P[j * 3 + 2]; const d = 3*x*x + 4*y*y + 2*z*z; if(d < best || (d === best && by[j] < by[k])){ best = d; k = j; } }
      return k; };
    let i = 0, a = 0, c = 0; const go = until => { for(; i < until; i++){
      const r = (i >> 10) * 255 / 31, g = (i >> 5 & 31) * 255 / 31, b = (i & 31) * 255 / 31; a = seek(r, g, b, a); const A = a * 3; c = seek(2*r - P[A], 2*g - P[A+1], 2*b - P[A+2], c);
      const C = c * 3, x = P[C]-P[A], y = P[C+1]-P[A+1], z = P[C+2]-P[A+2], l = x*x + y*y + z*z;
      out[i * 4] = by[a]; out[i * 4 + 1] = by[c]; out[i * 4 + 2] = l ? Math.max(0, Math.min(64, Math.round(64 * ((r-P[A])*x + (g-P[A+1])*y + (b-P[A+2])*z) / l))) : 0; out[i * 4 + 3] = 255;
    } };
    return {out, rgba:new Uint8Array(rgba.buffer), n, more(k = 32768){ go(Math.min(32768, i + k)); return i < 32768; }};
  }};
}

const GAIN = {page:0.90769, 'book-open':0.71777}; let ears = null, quiet = false; try { quiet = !!localStorage.quiet; } catch {}
const clips = {}, clip = n => clips[n] ??= fetch(`sounds/${n}.wav?${PICS}`).then(r => r.arrayBuffer()).then(b => ears.decodeAudioData(b));
function sound(n, vol = 1){ if(quiet || !ears || !GAIN[n]) return; clip(n).then(b => { const s = ears.createBufferSource(), g = ears.createGain(); s.buffer = b; g.gain.value = vol * GAIN[n]; s.connect(g).connect(ears.destination); s.start(); }).catch(() => {}); }
const wake = () => { if(quiet) return; if(ears) return ears.state === 'suspended' && ears.resume(); const A = window.AudioContext || window.webkitAudioContext; if(A){ ears = new A(); clip('page').catch(() => {}); } }; for(const n of ['pointerdown', 'keydown']) addEventListener(n, wake, true);
const speaker = () => { $('sound').setAttribute('aria-pressed', !quiet); $('sound').firstChild.src = `ui/${quiet ? 'quiet' : 'sound'}.png?${PICS}`; };
$('sound').onclick = () => { quiet = !quiet; try { localStorage.quiet = quiet ? '1' : ''; } catch {} speaker(); wake(); say(quiet ? 'Sound off.' : 'Sound on.'); }; speaker();
function size(){ const d = devicePixelRatio, W = $('stage').clientWidth * d, H = $('stage').clientHeight * d; document.documentElement.style.setProperty('--icon', Math.max(1, Math.round(2 * d)) / d + 'px'); DOT = Math.max(1, Math.floor(Math.min(W / 360, H / 225))) / d; }
addEventListener('keydown', e => { if(!e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) Book.turn(e.key === 'ArrowLeft' ? -1 : 1); });
const text = again(() => fetch('text.html?' + PICS).then(r => { if(!r.ok) throw Error(r.status); return r.text(); })).then(t => t.replace(/src="(\w+\.webp)"/g, (_, f) => `src="${f}?${PICS}"`));
load('scenes/book.webp?' + PICS).then(async i => { rooms.now = {img:flat(i), pal:'5dGp5c+m5M6k48+n486m48yj4syk4cyk48ui4cuj4Muj4cqh4sme4Mqi4Mmf38mh3smh38if3sig38ee3cig4Med3see3cef3cae3Maf3sWb3sOX3MWd3MSb3MKY28We28Sc2sSd2sOa2cOc2sKZ28KY2MKb3cCT3MGV2cGY2sCV2r+T18GZ18CY2MCX17+V276R2b6S2ryO2L6S2LyP172T17yQ1sCZ1sCX1b+X1r+W1L+X1b6V1L6W1b2T072U1byS07yT1ruQ1buQ0ruT0LuT2LmL1rmM1bqO1biK1LmP07iN1LiM07eL0bqS0bmQz7mR0LiO0beM1LaH0raJz7aL0LWI07SF0bCAz7KFzreOzbWLzbSJzbOHzLKGzLGEzbCCybCFy66Aya+DzKx8yK2Bx6p+y6d2x6d4xKZ5xah8xqNywqR3v6BzwJ1tuZptupdltJVo1IlQy31EsJBirIpcpoNWn3hLxnY9w3A2wHI5vm41wGwyumw0vWowvGcsuGoyt2gvtmQuuGQpqGM8tGMrgWpItmEotmAjsmEosGEssF8nsl0lslwgrl0lrlofrF4pqkwrrFsjplwoqVkkqlggpFgkrVgaqVYap1YepFYgpFQbn1YloFMhoVUeoVMbpFIXoFEanlEdnlEYoE8WnE8ZnEMkmFEjmU8dmU4ZmU0alUwbmkwVl0sYlUoYl0kTj00ikUoZkkkVkzsfkkcSb1o+jUkbiEcbjUcXkEcVjkUSi0UUjEIQiUUWiUIUiUIRhUMYhkIThUASgkEVfkEZiD8QhD4Rgj4ThD4Ofz8Vfz0TgD4SgD0QhTMZfzsPez4VezwTejsTezwQejoQejgOdzwWdjsUdzoSdDoVdzkRdDkTdjgQczgSdDcRdTcOcTcScjYPcjQPbzgWbjYTbzURbDUTbTQRbzQObTIRazIQbDINaTQTZzISZzEPYzIUYzARZC4OYS4QXi0RXDslWisQVCkPTSUPRSocRSEOQB0OOxsNOBsMNRcLLxQKJg4I/8Vq'}; size(); await Promise.race([Promise.all([text, Book.ready]), new Promise(r => setTimeout(r, 1500))]).catch(() => {}); await Book.open('trial', text); new ResizeObserver(() => { size(); Book.fit(); }).observe($('stage')); }).catch(() => say("The book didn't load. Try refreshing the page."));
