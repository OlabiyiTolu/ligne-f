/* Ligne F offline cache. Always asks the network first (4 s limit), so a new version on GitHub Pages shows the next time the app opens; falls back to the saved copy offline. */
const V="lignef-81cde41048",FILES=["./", "index.html", "words.js", "ipa.js", "dict.js", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&!k.endsWith("-fonts")&&!k.endsWith("-audio")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function netFirst(r,c){return new Promise(res=>{let done=false;const hit=()=>c.match(r,{ignoreSearch:true});
 const t=setTimeout(()=>hit().then(h=>{if(h&&!done){done=true;res(h)}}),4000);
 fetch(r,{cache:"no-cache"}).then(n=>{if(n.ok)c.put(r,n.clone());clearTimeout(t);if(!done){done=true;res(n)}}).catch(()=>hit().then(h=>{clearTimeout(t);if(!done){done=true;res(h||Response.error())}}))})}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin&&/\/audio\/[0-9a-z]+\.mp3$/.test(u.pathname))e.respondWith(caches.open("lignef-audio").then(c=>c.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));
 else if(u.origin===location.origin)e.respondWith(caches.open(V).then(c=>netFirst(r,c)));
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open("lignef-fonts").then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{c.put(r,n.clone());return n}))))});
