/* Concours 224 sur le site : après la première ouverture, tout marche sans internet.
   À chaque ouverture, la page gardée s'affiche tout de suite, et la page en ligne est relue derrière.
   Pour mettre l'application à jour, il suffit de remplacer index.html sur le site : rien à changer ici. */
const NOM="c224-site-1",ICI=self.registration.scope,LISTE=["./","confidentialite/","manifest.webmanifest","icones/192.png","icones/512.png","icones/masque-512.png","icones/180.png"];
const relire=async(cle,app)=>{const r=await fetch(cle,{cache:"no-cache"});if(!r.ok||r.redirected)return;
 const neuf=await r.clone().text();if(app&&!neuf.includes('id="donnees"'))return;/* une page d'erreur ne remplace jamais l'application */
 const c=await caches.open(NOM),v=await c.match(cle),vieux=v?await v.text():"";if(neuf===vieux)return;await c.put(cle,r);
 if(app&&vieux)for(const x of await self.clients.matchAll({type:"window"}))x.postMessage("c224-nouvelle")};
self.addEventListener("install",e=>e.waitUntil(caches.open(NOM).then(c=>c.addAll(LISTE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("c224-site-")&&k!==NOM).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("message",e=>{if(e.data==="c224-regarde")e.waitUntil(relire(ICI,true).catch(()=>{}))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||!q.url.startsWith(ICI))return;/* le reste du site et Google passent sans nous */
 if(q.mode==="navigate"){const app=!q.url.slice(ICI.length).startsWith("confidentialite"),cle=app?ICI:ICI+"confidentialite/";e.waitUntil(relire(cle,app).catch(()=>{}));
  return e.respondWith(caches.open(NOM).then(c=>c.match(cle)).then(r=>r||fetch(q)))}
 e.respondWith(caches.open(NOM).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
