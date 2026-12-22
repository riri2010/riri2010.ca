// Turns list.md into the article. The list is typed by hand, often on a phone, so nothing in it can break the page:
// a line it doesn't recognise is just text, and a missing picture is an empty frame.
'use strict';
const PIC = /\.(jpe?g|png|webp|gif|avif)$/i;
const LABELS = { facts:/^(facts?|made by|developers?|by)$/i, picture:/^(pictures?|pics?|photos?|images?|screenshots?)$/i, caption:/^captions?$/i, see:/^(see it|where to see it|links?|see)$/i };

// words -> { title, intro:[lines], entries:[{ name, facts, picture:{ src, alt }, caption, see, lines }] }
function readList(words){
  words = words.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/[\u200B-\u200D\u2060]/g, '').replace(/<!--[\s\S]*?--\s*>/g, '').replace(/<!--|-->/g, '');
  const post = { title:'', intro:[], entries:[] }; let at = null;
  for(const raw of words.split('\n')){
    const line = raw.trim(), head = line.match(/^[#＃]{1,2}(?![#＃])\s*(.*?)\s*#*$/);
    if(head){
      const name = head[1].replace(/^[*_]+|[*_]+$/g, '').trim(), one = !/^[#＃]{2}/.test(line);
      if(one && !post.title && !post.entries.length){ post.title = name; continue; }
      if(!name) continue;                                  // a stray # on its own
      post.entries.push(at = { name, facts:'', picture:null, caption:'', see:'', lines:[] }); continue;
    }
    if(!at){ post.intro.push(line); continue; }
    if(sort(at, line)) continue;
    at.lines.push(line);
  }
  return post;
}
// facts, a picture, a caption or a link: puts it where it belongs and says so
function sort(at, line){
  const md = line.match(/^!\s*\[([^\]]*)\]\s*\(\s*<?(.*?)>?(?:\s+["“].*["”])?\s*\)\s*(.*)$/), tag = /^<img\s/i.test(line) && line.match(/src\s*=\s*["“]([^"”]+)/i);
  if(md || tag){ if(at.picture) return false; at.picture = { src:(md ? md[2] : tag[1]).trim(), alt:md ? md[1].trim() : '' }; if(md && !at.caption) at.caption = (md[3] || md[1]).trim(); return true; }
  const m = line.match(/^[*_-]*\s*([A-Za-z ]{2,16}?)\s*[*_]*\s*[:：][*_]*\s*(.*)$/), is = m && Object.keys(LABELS).find(k => LABELS[k].test(m[1]));
  if(is === 'picture'){
    const p = m[2].match(/^["'“<]?(.+?\.(?:jpe?g|png|webp|gif|avif))["'”>]?(?:\s*[,;|:–—-]+\s*|\s+|$)(.*)$/i);
    if(p){ at.picture = { src:p[1].trim(), alt:'' }; if(p[2]) at.caption = p[2].trim(); } else if(m[2]) at.picture = { src:m[2].trim(), alt:'' };
    return true;                                           // "Picture:" with nothing after it is a frame waiting for one
  }
  if(is){ if(m[2]) at[is] = at[is] ? at[is] + ', ' + m[2] : m[2]; return true; }
  if(!at.picture && PIC.test(line) && line.length < 90 && !/[()\[\]]/.test(line)){ at.picture = { src:line, alt:'' }; return true; }                        // a file name on its own
  if(!at.facts && !at.lines.some(Boolean) && line.length < 90 && /\b(19|20)\d\d\b/.test(line) && !/[.!?…]$/.test(line)){ at.facts = line.replace(/^[*_]+|[*_]+$/g, ''); return true; }   // "Ubisoft, 2015" without its label
  return false;
}

const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if(cls) e.className = cls; e.append(...kids); return e; };
const safe = u => { u = u.trim(); if(/^www\./i.test(u)) u = 'https://' + u; try { return /^(https?|mailto):$/.test(new URL(u, location.href).protocol) ? u : null; } catch { return null; } };
const curl = t => t.replace(/([\p{L}\d])'/gu, '$1’');       // the phone's straight apostrophe
// **bold**, *slanted*, [words](address) and bare addresses
function inline(to, text){
  const RE = /\[([^\]]+)\]\s*\(\s*([^)\s]+)\s*\)|(https?:\/\/[^\s<>]+[^\s<>.,;:!?)"'”])|\*\*(.+?)\*\*|__(.+?)__|\*([^*\s][^*]*?)\*|(?<![A-Za-z0-9])_([^_\s][^_]*?)_(?![A-Za-z0-9])/g; let last = 0, m;
  while((m = RE.exec(text))){
    to.append(curl(text.slice(last, m.index))); last = RE.lastIndex; const url = safe(m[2] || m[3] || '');
    if(m[1] || m[3]){ if(url){ const a = el('a', '', m[1] && curl(m[1]) || url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')); a.href = url; to.append(a); } else to.append(m[1] || m[3]); }
    else { const e = el(m[4] || m[5] ? 'strong' : 'em'); inline(e, m[4] || m[5] || m[6] || m[7]); to.append(e); }
  }
  to.append(curl(text.slice(last))); return to;
}
function text(lines){                                      // an empty line starts a new paragraph, and a new line is a new line
  const out = []; let block = null, kind = '';
  for(const line of lines){
    if(!line || /^([-*_]\s*){3,}$/.test(line)){ kind = ''; continue; }
    const h = line.match(/^#{3,}\s*(.+?)\s*#*$/), li = line.match(/^(?:([-*•+])|\d+[.)])\s+(.+)$/), q = line.match(/^>\s*(.*)$/);
    if(h){ out.push(inline(el('h3'), h[1])); kind = ''; continue; }
    const now = li ? li[1] ? 'ul' : 'ol' : q ? 'blockquote' : 'p';
    if(now !== kind || !block){ block = el(kind = now); out.push(block); } else if(!li) block.append(el('br'));
    if(li) block.append(inline(el('li'), li[2])); else inline(block, q ? q[1] : line);
  }
  return out;
}
function frame(at, first){
  const box = el('div', 'frame'), empty = () => { box.className = 'frame empty'; box.replaceChildren('No picture yet'); };
  const fig = el('figure', '', box); if(at.caption) fig.append(inline(el('figcaption'), at.caption));
  const src = at.picture && safe(at.picture.src); if(!src){ empty(); return fig; }
  // GitHub minds capitals and endings, and a phone doesn't: if the name is nearly right, find it
  const web = /^https?:/i.test(src), dot = src.lastIndexOf('.'), stem = src.slice(0, dot), dash = stem.replace(/\s+/g, '-');
  const tries = web || dot < 1 ? [src] : [...new Set([src, src.toLowerCase(), dash + src.slice(dot), ...['.jpg', '.png', '.jpeg', '.webp', '.JPG'].map(e => stem + e), stem.toLowerCase() + '.jpg', stem.toLowerCase() + '.png'])];
  const img = el('img'); img.alt = at.picture.alt || at.caption.replace(/[*_]/g, '') || at.name; img.decoding = 'async'; if(!first) img.loading = 'lazy';
  let n = 0; const next = () => { if(n < tries.length) { const t = tries[n++]; img.src = web || t.includes('%') ? t : t.split('/').map(encodeURIComponent).join('/'); } else empty(); };
  if(tries[0].match(/^[a-z-]+\.png$/)){ img.width = 640; img.height = 350; }                    // the placeholders' size, so the words don't jump
  img.onload = () => { img.removeAttribute('width'); img.removeAttribute('height'); }; img.onerror = next; box.append(img); next(); return fig;
}
function show(post){
  const $ = id => document.getElementById(id);
  if(post.title) $('title').textContent = document.title = post.title.replace(/[*_]{2}/g, '');
  $('intro').replaceChildren(...text(post.intro));
  $('list').replaceChildren(...post.entries.map((at, i) => {
    const a = el('article', '', inline(el('h2'), at.name)); if(at.facts) a.append(inline(el('p', 'facts'), at.facts));
    a.append(frame(at, !i)); const t = text(at.lines); if(t.length) a.append(el('div', 'text', ...t));
    if(at.see) a.append(inline(el('p', 'see', 'Where to see it: '), at.see)); return a;
  }));
}
if(typeof document !== 'undefined') fetch('list.md', { cache:'no-cache' }).then(r => { if(!r.ok) throw Error(r.status); return r.text(); }).then(w => show(readList(w)))
  .catch(() => { const a = el('a', '', 'plain list'); a.href = 'list.md'; document.getElementById('list').replaceChildren(el('p', '', "The list didn't load. Try again in a minute, or read the ", a, '.')); });
