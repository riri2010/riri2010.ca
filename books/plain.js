// The plain page of a post. Its words are already in the page, from the last time the site was built; this fetches post.md and lays it out again if it has changed since.
(function(){
  var body = document.body, slug = body.dataset.slug, root = body.dataset.root, base = body.dataset.base, main = document.getElementById('post'); if(!slug || !window.Post) return;
  main.addEventListener('error', function(e){      // a picture that won't load: try the names it might really have, then leave an empty frame
    var img = e.target; if(img.tagName !== 'IMG' || Post.retry(img)) return; var f = img.closest('.frame'); if(f){ f.className = 'frame empty'; f.textContent = 'No picture yet'; }
  }, true);
  main.addEventListener('load', function(e){ if(e.target.tagName === 'IMG'){ e.target.removeAttribute('width'); e.target.removeAttribute('height'); } }, true);
  main.querySelectorAll('img').forEach(function(img){ if(img.complete && !img.naturalWidth && img.getAttribute('src')) img.dispatchEvent(new Event('error')); });      // it failed before this ran
  fetch(base + 'post.md', {cache:'no-cache'}).then(function(r){ if(!r.ok) throw Error(r.status); return r.text(); }).then(function(t){
    if(main.dataset.of === Post.sum(t)) return; var post = Post.read(t); main.innerHTML = Post.page(post, base); main.dataset.of = Post.sum(t); if(post.title) document.title = Post.plainWords(post.title);
  }).catch(function(){
    if(main.firstElementChild) return; var as = document.getElementById('asbook'); if(as) as.style.display = 'none'; document.getElementById('foot').hidden = true; main.innerHTML = '<h1>There’s no such page</h1><p>Nothing in the cabin goes by that name. <a href="' + root + 'posts/">Here’s everything I’ve written</a>.</p>'; document.title = 'There’s no such page';
  });
})();
