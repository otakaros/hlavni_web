(()=>{
const URL_=window.REDIRECT_URL,TOTAL=10,$=id=>document.getElementById(id);
const drone=document.documentElement.dataset.mode==="drone";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
$("yr").textContent=new Date().getFullYear();
if(!drone){$("l3").textContent="H (Bpv)";$("alt").textContent="312.4 m";$("status").textContent="TOTÁLNÍ STANICE · ONLINE";}
// countdown
let left=TOTAL,paused=false;const C=326.7,prog=$("prog");
const tick=()=>{if(paused)return;left--;$("sec").textContent=Math.max(left,0);prog.style.strokeDashoffset=C*(1-left/TOTAL);
 if(left<=0){$("msg").textContent="Přesměrovávám…";clearInterval(t);location.replace(URL_);}};
const t=setInterval(tick,1000);
addEventListener("ad:engage",()=>{if(paused)return;paused=true;$("pause").textContent="Pokračovat";$("msg").textContent="Přesměrování pozastaveno.";});
$("pause").addEventListener("click",e=>{paused=!paused;e.target.textContent=paused?"Pokračovat":"Zastavit";
 $("msg").textContent=paused?"Přesměrování pozastaveno.":"Přesměrovávám na portfolio…";});
// reticle + coordinates
const r=$("reticle");let mx=innerWidth/2,my=innerHeight/2;
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;r.style.left=mx+"px";r.style.top=my+"px";
 $("lat").textContent=(49.8869+(innerHeight/2-my)*0.00002).toFixed(5);
 $("lon").textContent=(18.0836+(mx-innerWidth/2)*0.00003).toFixed(5);});
r.style.left=mx+"px";r.style.top=my+"px";
addEventListener("pointerdown",()=>r.style.transform="scale(.7)");addEventListener("pointerup",()=>r.style.transform="");
// telemetry jitter
setInterval(()=>{$("sat").textContent=22+Math.floor(Math.random()*6);$("hdop").textContent=(0.5+Math.random()*0.3).toFixed(1);
 if(drone)$("alt").textContent=(119.6+Math.random()*0.8).toFixed(1)+" m";},1400);
// terrain contour canvas
const cv=$("terrain"),ctx=cv.getContext("2d"),acc=getComputedStyle(document.documentElement).getPropertyValue("--a").trim();
let W,H,dpr;const rs=()=>{dpr=Math.min(devicePixelRatio||1,2);W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;};rs();addEventListener("resize",rs);
const h=(x,y,tm)=>Math.sin(x*.004+tm)*Math.cos(y*.005-tm*.7)+Math.sin((x+y)*.0025+tm*.4)*.8+Math.cos(Math.hypot(x-W*.7,y-H*.35)*.006-tm)*.6;
let tm=0,scan=0;
const draw=()=>{ctx.clearRect(0,0,W,H);const step=14*dpr;ctx.lineWidth=dpr;
 for(let lv=-2;lv<=2;lv+=.35){ctx.strokeStyle=acc;ctx.globalAlpha=.10+Math.abs(lv)*.04;ctx.beginPath();
  for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const a=h(x,y,tm)-lv,b=h(x+step,y,tm)-lv,c=h(x,y+step,tm)-lv;
   if((a>0)!==(b>0)){const f=a/(a-b);ctx.moveTo(x+f*step,y);ctx.lineTo(x+f*step+1,y+1);}
   if((a>0)!==(c>0)){const f=a/(a-c);ctx.moveTo(x,y+f*step);ctx.lineTo(x+1,y+f*step+1);}}
  ctx.stroke();}
 if(drone){scan=(scan+2*dpr)%H;const g=ctx.createLinearGradient(0,scan-80*dpr,0,scan);g.addColorStop(0,"transparent");g.addColorStop(1,acc);
  ctx.globalAlpha=.18;ctx.fillStyle=g;ctx.fillRect(0,scan-80*dpr,W,80*dpr);ctx.globalAlpha=.6;ctx.fillRect(0,scan,W,dpr);}
 ctx.globalAlpha=1;tm+=.004;if(!reduce)requestAnimationFrame(draw);};
draw();
})();
