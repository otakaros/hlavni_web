(()=>{
const ADS=(window.ADS||[]).filter(a=>a.active!==false);if(!ADS.length)return;
const site=location.hostname.replace(/^www\./,"")||"local";
const mobile=matchMedia("(max-width: 760px)").matches;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const KEY=id=>"ad-closed-"+id;
const track=(ad,ev)=>{try{(window.dataLayer=window.dataLayer||[]).push({event:"ad_"+ev,ad_id:ad.id});if(window.gtag)gtag("event","ad_"+ev,{ad_id:ad.id});}catch(e){}};
const link=ad=>{const u=new URL(ad.url);u.searchParams.set("utm_source",site);u.searchParams.set("utm_medium","hanging_ad");u.searchParams.set("utm_campaign",ad.id);return u.toString();};
const list=mobile?ADS.slice(0,1):ADS;
list.forEach((ad,i)=>{
 try{if(sessionStorage.getItem(KEY(ad.id)))return;}catch(e){}
 const el=document.createElement("aside");
 el.className="hang hang--"+(mobile?"mobile":(ad.placement||"hang-right"));
 el.style.setProperty("--ad",ad.theme||"#f0cf86");el.style.setProperty("--i",i);
 el.setAttribute("aria-label","Reklama: "+(ad.eyebrow||ad.id));
 el.innerHTML=`<span class="hang__string" aria-hidden="true"></span><span class="hang__pin" aria-hidden="true"></span>
 <div class="hang__card"><span class="hang__shine" aria-hidden="true"></span>
  <button class="hang__x" type="button" aria-label="Skrýt reklamu">×</button>
  <div class="hang__top"><span class="hang__logo">${ad.logo||""}</span><span class="hang__eyebrow">${ad.eyebrow||""}</span></div>
  ${ad.badge?`<span class="hang__badge">${ad.badge}</span>`:""}
  <p class="hang__title">${ad.title}</p><p class="hang__text">${ad.text||""}</p>
  ${ad.perks?`<ul class="hang__perks">${ad.perks.map(p=>`<li>${p}</li>`).join("")}</ul>`:""}
  <a class="hang__cta" href="${link(ad)}" target="_blank" rel="sponsored noopener">${ad.cta||"Zjistit více"}<span aria-hidden="true">→</span></a>
  <small class="hang__note">Reklama</small></div>`;
 document.body.appendChild(el);
 const card=el.querySelector(".hang__card");let seen=false;
 setTimeout(()=>{el.classList.add("is-in");track(ad,"impression");},(ad.delay||2000)+i*900);
 const engage=()=>{if(!seen){seen=true;track(ad,"engage");}dispatchEvent(new CustomEvent("ad:engage",{detail:ad.id}));};
 el.addEventListener("pointerenter",()=>{engage();el.classList.add("is-hover");});
 el.addEventListener("pointerleave",()=>{el.classList.remove("is-hover");card.style.transform="";});
 el.addEventListener("focusin",engage);
 if(!reduce&&!mobile)el.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  card.style.transform=`rotateY(${x*14}deg) rotateX(${-y*10}deg) translateZ(0)`;
  card.style.setProperty("--mx",(x+.5)*100+"%");card.style.setProperty("--my",(y+.5)*100+"%");});
 el.querySelector(".hang__cta").addEventListener("click",()=>track(ad,"click"));
 el.querySelector(".hang__x").addEventListener("click",e=>{e.stopPropagation();el.classList.add("is-out");track(ad,"close");
  try{sessionStorage.setItem(KEY(ad.id),"1");}catch(_){}setTimeout(()=>el.remove(),600);});
});
})();
