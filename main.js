/* YB Digiora, site v7. Pour changer le numéro : ici ET dans index.html (liens wa.me et tel:). */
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
write();

/* captures : flèches et agrandissement */
const strip=$("#shots"),step=d=>strip.scrollBy({left:d*Math.max(280,strip.clientWidth*.7),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
$("#prev").addEventListener("click",()=>step(-1));$("#next").addEventListener("click",()=>step(1));
const box=$("#box"),bi=$("#box-img"),bt=$("#box-txt"),shots=$$("[data-shot]");let n=0;
function view(i){n=(i+shots.length)%shots.length;const b=shots[n],im=b.querySelector("img"),c=b.parentNode.querySelector("figcaption");
  bi.src=im.currentSrc||im.src;bi.alt=im.alt;bi.width=im.naturalWidth||500;bi.height=im.naturalHeight||900;bt.textContent=c.querySelector("b").textContent+". "+c.lastChild.textContent;
  const big=new Image();big.onload=()=>{if(shots[n]===b){bi.src=big.src;bi.width=big.naturalWidth;bi.height=big.naturalHeight}};big.src="img/"+b.dataset.shot+".webp?r=2"}
shots.forEach((b,i)=>b.addEventListener("click",()=>{view(i);show(box)}));
$("#box-p").addEventListener("click",()=>view(n-1));$("#box-n").addEventListener("click",()=>view(n+1));
box.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")view(n-1);if(e.key==="ArrowRight")view(n+1)});
let x0=null;box.addEventListener("touchstart",e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
box.addEventListener("touchend",e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>60&&(!window.visualViewport||visualViewport.scale<1.05))view(n+(d<0?1:-1))},{passive:true});

/* ombre du haut de page et bouton flottant */
const top_=$("#top"),fab=$("#fab"),busy=new Set();
const tick=()=>{top_.classList.toggle("on",scrollY>8);fab.classList.toggle("off",scrollY<innerHeight*.7||busy.size>0)};
addEventListener("scroll",tick,{passive:true});
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?busy.add(e.target):busy.delete(e.target));tick()});[$("#devis"),$(".shop"),$("#contact .row")].forEach(e=>io.observe(e))}
tick();
}
