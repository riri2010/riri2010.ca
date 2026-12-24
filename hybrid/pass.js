// Loaded by the ride from /hybrid/pass.js; the scene's page finds its engine and pictures through its own now.json.
// On the ride's page: a scene in better pictures that shows for a moment while he passes through, and the ride goes on driving. See ENGINE.md, "Passing through".
//   const V = Pass(canvas, {scene, at:[x, z], yaw, tod:one of the eight looks, exactly as the ride shows it, take:async name => true | false});   V.has('skates', true | false);
//   each picture, after the physics:   const who = V.tick(st);   'ride': draw as always.   'hd': don't draw.   'room': don't draw, no physics
'use strict';
const PASS_HOME = new URL('./', document.currentScript.src).href;      // .../hybrid/
function Pass(canvas, o){
  const NEAR = o.near || 100, FAR = NEAR * 1.5; let f = null, S = null, who = 'ride', then = 0, last = 1e9, fails = typeof DecompressionStream === 'function' ? 0 : 9, own = {}, hours = null, nearer = false, missed = null; const V = {log:[], get who(){ return who; }, get scene(){ return S; }, get loaded(){ return !!S?.loaded; }, get frame(){ return f; }};
  const face = n => { who = n; f.style.opacity = n === 'ride' ? 0 : 1; f.style.pointerEvents = n === 'ride' ? 'none' : 'auto'; f.style.zIndex = n === 'room' ? 30 : ''; };      // under the ride's buttons, so a finger already down stays where it is; looking up, over them
  const drop = () => { f?.remove(); f = S = null; who = 'ride'; };
  function ask(){ hours = []; fetch(PASS_HOME + (o.scene || 'bridge') + '/now.json', {cache:'no-cache'}).then(r => { if(!r.ok) throw Error(r.status); return r.json(); }).then(n => { hours = [n.base, ...n.looks || []]; }).catch(e => { missed = e; console.info('the bridge stays as it is:', e.message); }); }      // the looks with finished pictures. The ride's own look or none: no other light will do
  function load(st){ f = document.createElement('iframe'); f.o = o; f.st = st; f.src = PASS_HOME + (o.scene || 'bridge') + '/?pass=1' + (o.tod ? '&tod=' + o.tod : ''); f.tabIndex = -1; f.title = 'The view from here'; f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;opacity:0;pointer-events:none;transition:opacity .2s linear'; canvas.after(f); V.since = performance.now(); }
  V.has = (n, yes) => { own[n] = yes; S?.has(n, yes); }; V.drop = drop;
  V.tick = st => {
    const now = performance.now(), dt = Math.min(.1, (now - then) / 1000); then = now; const d = Math.hypot(st.x - o.at[0], st.z - o.at[1]); if(Math.abs(d - last) > .05){ nearer = d < last; last = d; } if(d > FAR && missed) hours = missed = null;      // coming nearer: by where he was 5 cm ago, not a picture ago (on a 120 Hz screen a walk is 1.6 cm a picture)
    if(!f){ if(st.low && d < NEAR && nearer && fails < 3) !hours ? ask() : hours.includes(o.tod) && load(st); return 'ride'; } if(who === 'ride' && d > FAR){ drop(); return 'ride'; }
    try {
      f.st = st; if(!S){ S = f.contentWindow.Passer || null; if(!S) return 'ride'; S.set(o); S.onTake = o.take; for(const n in own) S.has(n, own[n]); } if(S.lost) throw Error('the picture was lost');
      if(S.room){ if(who !== 'room') face('room'); return 'room'; } const yes = S.want(st, dt);
      if(yes && who === 'ride'){ S.start(); face('hd'); V.log.push(performance.now() - now); return 'ride'; }      // its first picture is made in this very step; the ride draws one last time under it
      if(!yes && who !== 'ride'){ S.stop(); face('ride'); } else if(who === 'room') face('hd'); return who;
    } catch(e){ console.warn(e); fails++; drop(); return 'ride'; }
  };
  addEventListener('keydown', e => { if(who === 'ride' || !S || e.ctrlKey || e.metaKey || e.altKey) return; const up = who === 'room' || S.room; if(up || S.offer && ['KeyE', 'Enter'].includes(e.code)){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) up ? S.key(e.code) : S.look(); } }, true);
  return V;
}
