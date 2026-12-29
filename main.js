/* YB Digiora, site v9. Pour changer le numéro : ici ET dans index.html (liens wa.me et tel:). */
const WA="224615434488";
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const link=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
$("#an").textContent=new Date().getFullYear();

/* menu à 3 traits */
const menu=$("#menu"),burger=$("#burger");
const show=d=>d.showModal?d.showModal():d.setAttribute("open","");
const hide=d=>d.close?d.close():d.removeAttribute("open");
burger.addEventListener("click",()=>{show(menu);burger.setAttribute("aria-expanded","true")});
menu.addEventListener("close",()=>burger.setAttribute("aria-expanded","false"));
for(const d of [menu,$("#box")])d.addEventListener("click",e=>{if(e.target===d||e.target.closest("[data-close]"))hide(d)});
menu.querySelectorAll("a[data-wa],a[href^='tel:']").forEach(a=>a.addEventListener("click",()=>hide(menu)));

/* demande de devis : le message s'écrit selon les cases */
const form=$("#ask"),msg=$("#msg"),send=$("#send"),act=$("#activite");
function write(){
  const v=[...form.querySelectorAll("input[name=besoin]:checked")].map(i=>i.value),other=v.includes("autre"),need=v.filter(x=>x!=="autre");
  let t="Bonjour YB Digiora, je voudrais un devis";
  if(need.length)t+=" pour "+(need.length>1?need.slice(0,-1).join(", ")+" et "+need.at(-1):need[0]);
  t+=".";
  const a=act.value.trim().replace(/\s+/g," ");
  if(a)t+="\nMon activité : "+a+(/[.!?]$/.test(a)?"":".");
  if(other)t+=need.length?"\nJ’ai aussi une autre demande, je vous explique ici.":"\nJ’ai une demande particulière, je vous explique ici.";
  msg.textContent=t;send.href=link(t);
}
form.addEventListener("input",write);form.addEventListener("change",write);
form.addEventListener("submit",e=>{e.preventDefault();send.focus()});
write();addEventListener("pageshow",write);

/* captures : flèches et agrandissement */
const strip=$("#shots"),step=d=>strip.scrollBy({left:d*Math.max(280,strip.clientWidth*.7),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
$("#prev").addEventListener("click",()=>step(-1));$("#next").addEventListener("click",()=>step(1));
const box=$("#box"),bi=$("#box-img"),bt=$("#box-txt"),shots=$$("[data-shot]");let n=0;
function view(i){n=(i+shots.length)%shots.length;const b=shots[n],im=b.querySelector("img"),c=b.parentNode.querySelector("figcaption");
  bi.src=im.currentSrc||im.src;bi.alt=im.alt;bi.width=im.naturalWidth||500;bi.height=im.naturalHeight||900;bt.textContent=c.querySelector("b").textContent+". "+c.lastChild.textContent;
  const big=new Image();big.onload=()=>{if(shots[n]===b){bi.src=big.src;bi.width=big.naturalWidth;bi.height=big.naturalHeight}};big.src="img/"+b.dataset.shot+".webp?r=3"}
shots.forEach((b,i)=>b.addEventListener("click",()=>{view(i);show(box)}));
$("#box-p").addEventListener("click",()=>view(n-1));$("#box-n").addEventListener("click",()=>view(n+1));
box.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")view(n-1);if(e.key==="ArrowRight")view(n+1)});
let x0=null;box.addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
box.addEventListener("touchend",e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>60&&(!window.visualViewport||visualViewport.scale<1.05))view(n+(d<0?1:-1))},{passive:true});

/* ombre du haut de page et bouton flottant */
const top_=$("#top"),fab=$("#fab"),busy=new Set();
const tick=()=>{top_.classList.toggle("on",scrollY>8);fab.classList.toggle("off",scrollY<innerHeight*.7||busy.size>0)};
addEventListener("scroll",tick,{passive:true});
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?busy.add(e.target):busy.delete(e.target));tick()});[$("#devis"),$(".shop"),$(".films"),$("#contact .row")].forEach(e=>io.observe(e))}
tick();

/* lecteur : la vidéo se charge seulement au toucher, et s'arrête quand on ferme */
const cine=$("#cine"),cv=$("#cine-v"),ct=$("#cine-t"),ca=$("#cine-a");
function play(a){
  const im=a.querySelector("img"),t=a.dataset.t.replace(/^Vidéo : /,"");
  cv.className=a.classList.contains("f-v")?"cv":"ch";
  cv.poster=im.currentSrc||im.src;cv.src=a.href;ct.textContent=t;
  ca.href=link("Bonjour YB Digiora, j’ai regardé votre vidéo « "+t+" ». Je voudrais un devis pour une vidéo de ce style.");
  show(cine);const p=cv.play();if(p&&p.catch)p.catch(()=>{});
}
$$("[data-film]").forEach(a=>a.addEventListener("click",e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();play(a)}));
cine.addEventListener("click",e=>{if(e.target===cine||e.target.classList.contains("cine-in")||e.target.closest("[data-close]"))hide(cine)});
cine.addEventListener("close",()=>{cv.pause();cv.removeAttribute("src");cv.removeAttribute("poster");cv.load()});

/* APK de Concours 224 : sur Android, dans un vrai navigateur, pas dans Facebook ni dans l'application déjà installée */
{const u=navigator.userAgent;let dedans=matchMedia("(display-mode: standalone)").matches;
try{dedans=dedans||document.referrer.startsWith("android-app://com.ybdigiora.twa")||sessionStorage.getItem("c224:apk")==="1"}catch(e){}
if(/Android/.test(u)&&!/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/i.test(u)&&!dedans)$$(".a-apk").forEach(e=>e.hidden=false)}

/* recherche : accents et majuscules ignorés */
const find=$("#find"),q=$("#q"),found=$("#found");
const norm=s=>s.toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const goods=$$("[data-k]").map(el=>({el,t:el.dataset.t,k:" "+norm(el.dataset.t+" "+el.dataset.k),
  w:el.dataset.w?el.dataset.w:el.matches("[data-film]")?"Regarder la vidéo":el.matches(".prod")?"Produit digital":"Service, sur devis"}));
const small=new Set(["un","une","le","la","les","de","des","du","pour","mon","ma","mes","je","veux","et","en","a","l","d"]);
function search(){
  const all=norm(q.value).split(" ").filter(Boolean),ws=all.filter(w=>!small.has(w));
  found.textContent="";
  if(!ws.length||norm(q.value).length<2){found.hidden=true;return}
  const ok=goods.map(g=>({g,n:ws.filter(w=>g.k.includes(" "+w.replace(/(.{3,})[sx]$/,"$1"))).length})).filter(x=>x.n===ws.length).map(x=>x.g)
    .map((g,i)=>({g,o:(ws.every(w=>(" "+norm(g.t.replace(/^Vidéo : /,""))).includes(" "+w.replace(/(.{3,})[sx]$/,"$1")))?0:2)+(g.el.matches("[data-film]")?1:0)+i/100})).sort((a,b)=>a.o-b.o).map(x=>x.g).slice(0,6);
  for(const g of ok){
    const from=g.el.matches("a")?g.el:g.el.querySelector("a.more,a.btn"),a=document.createElement("a"),m=document.createElement("span"),x=document.createElement("span"),b=document.createElement("b"),s=document.createElement("small");
    a.href=from.getAttribute("href");if(from.target){a.target=from.target;a.rel="noopener"}
    const pic=g.el.querySelector("img,.draw svg,.sq svg").cloneNode(true);if(pic.tagName==="IMG"){pic.alt="";pic.removeAttribute("loading")}
    m.className="mini";m.append(pic);b.textContent=g.t.replace(/^Vidéo : /,"");s.textContent=g.w;x.append(b,s);a.append(m,x);
    if(g.el.matches("[data-film]"))a.addEventListener("click",e=>{e.preventDefault();play(g.el)});
    found.append(a);
  }
  if(!ok.length){
    const a=document.createElement("a"),m=document.createElement("span"),x=document.createElement("span"),b=document.createElement("b"),s=document.createElement("small");
    a.href=link("Bonjour YB Digiora, je cherche : "+q.value.trim());a.target="_blank";a.rel="noopener";
    m.className="mini";m.innerHTML='<svg class="ic" aria-hidden="true"><use href="#i-msg"/></svg>';
    b.textContent="Demandez-le sur WhatsApp";s.textContent="Rien à ce nom sur le site pour le moment.";x.append(b,s);a.append(m,x);found.append(a);
  }
  found.hidden=false;
}
q.addEventListener("input",search);
q.addEventListener("focus",()=>{search();if(matchMedia("(pointer:coarse)").matches)find.scrollIntoView({block:"start"})});
find.addEventListener("submit",e=>{e.preventDefault();search();q.blur()});
find.addEventListener("keydown",e=>{if(e.key==="Escape"){q.value="";search()}});
document.addEventListener("click",e=>{if(!find.contains(e.target))found.hidden=true});
}
