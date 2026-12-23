// Posts: from post.md to a page, or to the pages of a book. Used by the cabin's books (books/book.js), by the plain pages in posts/, and by the build (node).
// A post is typed by hand, often on a phone, so nothing in it can break the page: a line that isn't recognised is just text, and a missing picture is left out or an empty frame.
//   Post.read(words)         -> { title, intro:[...], entries:[{ name, facts, see, items:[...] }] }; an item is a line of text, or a picture { src, alt, caption }
//   Post.page(post, base)    -> HTML for the plain page        Post.book(post, base, plain) -> HTML for the reading book
//   Post.list(words)         -> posts/list.json, read so that one bad line doesn't cost the others
'use strict';
(function(root){
const PIC = /\.(jpe?g|png|webp|gif|avif)$/i;
const LABELS = { facts:/^(facts?|made by|developers?|by)$/i, picture:/^(pictures?|pics?|photos?|images?|screenshots?)$/i, caption:/^captions?$/i, see:/^(see it|where to see it|links?|see)$/i };
const tidy = words => String(words).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/[\u00A0\u2007\u202F]/g, ' ').replace(/[\u200B-\u200D\u2060]/g, '');

function read(words){
  words = tidy(words).replace(/<!--[\s\S]*?--\s*>/g, '').replace(/<!--|-->/g, '');
  const post = { title:'', intro:[], entries:[] }; let at = null;
  for(const raw of words.split('\n')){
    const line = raw.trim(), head = line.match(/^[#＃]{1,2}(?![#＃])\s*(.*?)\s*#*$/);
    if(head){
      const name = head[1].replace(/^[*_]+|[*_]+$/g, '').trim(), one = !/^[#＃]{2}/.test(line);
      if(one && !post.title && !post.entries.length){ post.title = name; continue; }
      if(!name) continue;                                  // a stray # on its own
      post.entries.push(at = { name, facts:'', see:'', items:[] }); continue;
    }
    if(!at){ const p = picture(line); post.intro.push(p || line); continue; }
    if(!sort(at, line)) at.items.push(line);
  }
  return post;
}
const last = at => { for(let i = at.items.length - 1; i >= 0; i--) if(typeof at.items[i] === 'object') return at.items[i]; return null; };
// a picture, written any of the usual ways, or null
function picture(line){
  const md = line.match(/^!\s*\[([^\]]*)\]\s*\(\s*<?(.*?)>?(?:\s+["“].*["”])?\s*\)\s*(.*)$/), tag = /^<img\s/i.test(line) && line.match(/src\s*=\s*["“]([^"”]+)/i);
  if(md) return { src:md[2].trim(), alt:md[1].trim(), caption:(md[3] || md[1]).trim() }; if(tag) return { src:tag[1].trim(), alt:'', caption:'' };
  const m = label(line); if(m && m[0] === 'picture'){ const p = m[1].match(/^["'“<]?(.+?\.(?:jpe?g|png|webp|gif|avif))["'”>]?(?:\s*[,;|:–—-]+\s*|\s+|$)(.*)$/i); return p ? { src:p[1].trim(), alt:'', caption:p[2].trim() } : { src:m[1].trim(), alt:'', caption:'' }; }      // "Picture:" with nothing after it is a frame waiting for one
  return PIC.test(line) && line.length < 90 && !/[()\[\]]/.test(line) ? { src:line, alt:'', caption:'' } : null;      // a file name on its own
}
function label(line){ const m = line.match(/^[*_-]*\s*([A-Za-z ]{2,16}?)\s*[*_]*\s*[:：][*_]*\s*(.*)$/), is = m && Object.keys(LABELS).find(k => LABELS[k].test(m[1])); return is ? [is, m[2]] : null; }
// facts, a picture, a caption or a link: puts it where it belongs and says so
function sort(at, line){
  const p = picture(line); if(p){ if(at.caption && !last(at)) p.caption = p.caption || at.caption; at.items.push(p); return true; }
  const m = label(line);
  if(m && m[0] === 'caption'){ const pic = last(at); if(pic) pic.caption = m[1]; else at.caption = m[1]; return true; }
  if(m){ if(m[1]) at[m[0]] = at[m[0]] ? at[m[0]] + ', ' + m[1] : m[1]; return true; }
  if(!at.facts && !at.items.some(x => typeof x === 'string' && x) && line.length < 90 && /\b(19|20)\d\d\b/.test(line) && !/[.!?…]$/.test(line)){ at.facts = line.replace(/^[*_]+|[*_]+$/g, ''); return true; }      // "Ubisoft, 2015" without its label
  return false;
}

const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), curl = t => t.replace(/([A-Za-z0-9\u00C0-\u024F])'/g, '$1’');      // the phone's straight apostrophe
// an address that's safe to use, from the post's own folder if it's a relative one; null if it isn't
function safe(u, base){ u = u.trim(); if(/^www\./i.test(u)) u = 'https://' + u; if(/^[a-z][a-z0-9+.-]*:/i.test(u)) return /^(https?|mailto):/i.test(u) ? u : null; return /^[/#]/.test(u) || !u ? u || null : base + u; }
// **bold**, *slanted*, [words](address) and bare addresses
function inline(text, base){
  const RE = /\[([^\]]+)\]\s*\(\s*([^)\s]+)\s*\)|(https?:\/\/[^\s<>]+[^\s<>.,;:!?)"'”])|\*\*(.+?)\*\*|__(.+?)__|\*([^*\s][^*]*?)\*|(^|[^A-Za-z0-9])_([^_\s][^_]*?)_(?![A-Za-z0-9])/g; let last = 0, m, out = '';
  const say = t => esc(curl(t));
  while((m = RE.exec(text))){
    out += say(text.slice(last, m.index) + (m[7] || '')); last = RE.lastIndex; const url = safe(m[2] || m[3] || '', base);
    if(m[1] || m[3]) out += url ? `<a href="${esc(url)}">${m[1] ? say(m[1]) : esc(url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>` : say(m[1] || m[3]);
    else { const bold = m[4] || m[5]; out += bold ? `<strong>${inline(bold, base)}</strong>` : `<em>${inline(m[6] || m[8], base)}</em>`; }
  }
  return out + say(text.slice(last));
}
const plainWords = t => t.replace(/\[([^\]]+)\]\s*\([^)]*\)/g, '$1').replace(/[*_]{1,2}/g, '');
function text(items, base, pic){      // an empty line starts a new paragraph, and a new line is a new line
  const out = []; let block = null, kind = ''; const shut = () => { if(block !== null) out.push(`<${kind}>${block}</${kind}>`); block = null; kind = ''; };
  for(const line of items){
    if(typeof line === 'object'){ shut(); out.push(pic(line)); continue; }
    if(!line || /^([-*_]\s*){3,}$/.test(line)){ shut(); continue; }
    const h = line.match(/^#{3,}\s*(.+?)\s*#*$/), li = line.match(/^(?:([-*•+])|\d+[.)])\s+(.+)$/), q = line.match(/^>\s*(.*)$/);
    if(h){ shut(); out.push(`<h3>${inline(h[1], base)}</h3>`); continue; }
    const now = li ? li[1] ? 'ul' : 'ol' : q ? 'blockquote' : 'p'; if(now !== kind){ shut(); kind = now; block = ''; } else if(!li) block += '<br>';
    block += li ? `<li>${inline(li[2], base)}</li>` : inline(q ? q[1] : line, base);
  }
  shut(); return out;
}
// GitHub minds capitals and endings, and a phone doesn't: the names a picture might really have, best guess first
function names(src){
  const web = /^https?:/i.test(src), dot = src.lastIndexOf('.'), stem = src.slice(0, dot), dash = stem.replace(/\s+/g, '-'); if(web || dot < 1) return [src];
  return [...new Set([src, src.toLowerCase(), dash + src.slice(dot), ...['.jpg', '.png', '.jpeg', '.webp', '.JPG'].map(e => stem + e), stem.toLowerCase() + '.jpg', stem.toLowerCase() + '.png'])];
}
const address = (name, base) => { const url = safe(name, base); return url && (/^https?:/i.test(url) || url.includes('%') ? url : url.split('/').map(encodeURIComponent).join('/')); };
function figure(at, p, base, how){
  const alt = esc(p.alt || plainWords(p.caption) || at.name || ''), src = p.src && address(p.src, base), cap = p.caption ? `<figcaption>${inline(p.caption, base)}</figcaption>` : '';
  if(!src) return how === 'book' ? '' : `<figure><div class="frame empty">No picture yet</div>${cap}</figure>`;
  return `<figure><div class="frame"><img ${how === 'book' ? 'data-src' : how === 'first' ? 'src' : 'loading="lazy" src'}="${esc(src)}" data-name="${esc(p.src)}" data-base="${esc(base)}"${/^[a-z-]+\.png$/.test(p.src) ? ' width="640" height="350"' : ''} alt="${alt}"></div>${cap}</figure>`;
}
// A picture didn't load: try the next name it might have. False when there are no more.
function retry(img){ const all = names(img.dataset.name || ''), n = (+img.dataset.at || 0) + 1; if(n >= all.length) return false; img.dataset.at = n; img.src = address(all[n], img.dataset.base || ''); return true; }

function page(post, base = ''){
  let first = true; const pic = at => p => { const f = figure(at, p, base, first ? 'first' : ''); first = false; return f; };
  const intro = text(post.intro, base, pic({ name:post.title })).join('');
  return `<h1 id="title">${inline(post.title || 'A post', base)}</h1>\n<div id="intro">${intro}</div>\n` + post.entries.map(at => `<article>\n<h2>${inline(at.name, base)}</h2>\n${at.facts ? `<p class="facts">${inline(at.facts, base)}</p>\n` : ''}<div class="text">${text(at.items, base, pic(at)).join('\n')}</div>\n${at.see ? `<p class="see">Where to see it: ${inline(at.see, base)}</p>\n` : ''}</article>\n`).join('');
}
function book(post, base, plain){
  const pic = at => p => figure(at, p, base, 'book'), intro = post.intro.some(x => typeof x === 'object') ? null : text(post.intro, base, () => ''), short = intro && intro.length <= 2 && intro.join('').length < 420;
  let out = `<div class="title"><h1>${inline(post.title || 'A post', base)}</h1>${short ? intro.map(p => p.replace(/^<p>/, '<p class="lede">')).join('') : ''}<p class="plain"><a href="${esc(plain)}">Read it as a plain page</a></p></div>\n`;
  if(!short) out += text(post.intro, base, pic({ name:post.title })).join('\n');
  for(const at of post.entries){
    const items = at.items.slice(); while(items[0] === '') items.shift(); const top = typeof items[0] === 'object' ? items.shift() : null, facts = at.facts ? `<p class="note facts">${inline(at.facts, base)}</p>` : '';
    out += `\n<div class="keep"><h2>${inline(at.name, base)}</h2>${facts}${top ? pic(at)(top) : ''}</div>\n` + text(items, base, pic(at)).join('\n') + (at.see ? `<p class="note see">Where to see it: ${inline(at.see, base)}</p>` : '');
  }
  return out.replace(/<ul>/g, '<ul class="dots">');
}

// posts/list.json: [{ "slug":"...", "title":"...", "spine":"...", "look":"..." }, ...]. Curly quotes, missing commas and one broken line are all survivable.
function list(words){
  words = tidy(words); let all = null; try { all = JSON.parse(words); } catch {}
  if(!Array.isArray(all)) all = (words.match(/\{[^{}]*\}?/g) || []).map(t => { t = t.replace(/[“”„‟]/g, '"').replace(/,\s*(\}?)$/, '$1'); if(!t.endsWith('}')) t += '}'; try { return JSON.parse(t); } catch {}
    const o = {}; for(const k of ['slug', 'title', 'spine', 'look', 'edit']){ const m = t.match(new RegExp(`["'‘’]?${k}["'‘’]?\\s*[:=]\\s*["'‘’]([^"\\n}]*?)["'‘’]?\\s*(?=[,}\\n]|$)`, 'i')); if(m) o[k] = m[1]; } return o; });
  const seen = new Set(), out = []; for(const x of all){
    if(!x || typeof x !== 'object') continue; const slug = String(x.slug ?? '').trim().toLowerCase().replace(/^\/|\/$/g, '').replace(/^posts\//, '').replace(/[\s_]+/g, '-'); if(!/^[a-z0-9][a-z0-9-]*$/.test(slug) || seen.has(slug)) continue; seen.add(slug);
    const t = k => typeof x[k] === 'string' ? x[k].trim() : ''; out.push({ slug, title:t('title') || slug.replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()), spine:t('spine'), look:t('look').toLowerCase(), edit:t('edit') });
  }
  return out;
}
const words = post => [...post.intro, ...post.entries.flatMap(e => e.items)].filter(x => typeof x === 'string' && x).map(plainWords);
const Post = { read, page, book, list, retry, names, address, plainWords, about:post => (words(post)[0] || '').slice(0, 200), sum:t => { let h = 5381; for(let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); } };
if(typeof module !== 'undefined' && module.exports) module.exports = Post; else root.Post = Post;
})(typeof window === 'undefined' ? globalThis : window);
