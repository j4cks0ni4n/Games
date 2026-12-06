const V='game-hub-v4';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "car-jam-escape.html", "parking-jam.html", "water-sort.html", "pull-the-pin.html", "memory-match.html", "hole-swallow.html", "stack-tower.html", "whack-and-count.html", "word-swipe-blitz.html", "anagram-rush.html", "math-mob-shooter.html", "math-duel.html", "kingdom-defense.html", "tic-tac-toe.html"];
async function clean(res){
  if(!res.redirected)return res;
  const b=await res.blob();
  return new Response(b,{status:200,headers:{'Content-Type':res.headers.get('Content-Type')||'text/html; charset=utf-8'}});
}
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.all(FILES.map(async u=>{try{const r=await fetch(u,{redirect:'follow'});if(r.ok)await c.put(u,await clean(r))}catch(err){}}));
  await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  if(q.mode==='navigate'){
    e.respondWith((async()=>{
      try{const r=await fetch(q.url,{redirect:'follow'});const c=await clean(r);
        if(r.ok)(await caches.open(V)).put(q.url,c.clone());return c}
      catch(err){return (await caches.match(q.url,{ignoreSearch:true}))||(await caches.match('index.html'))||Response.error()}
    })());return}
  e.respondWith((async()=>{
    const m=await caches.match(q,{ignoreSearch:true});if(m)return m;
    try{const r=await fetch(q);const c=await clean(r);if(r.ok)(await caches.open(V)).put(q,c.clone());return c}
    catch(err){return Response.error()}
  })())});
