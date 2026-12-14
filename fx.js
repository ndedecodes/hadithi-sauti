(function(){
var nav=document.getElementById("nav"),els=[].slice.call(document.querySelectorAll("[data-p]")),
rm=matchMedia("(prefers-reduced-motion:reduce)").matches,t=0;
function run(){t=0;nav.classList.toggle("s",scrollY>40);if(rm)return;var h=innerHeight;
els.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<-100||r.top>h+100)return;
var y=(r.top+r.height/2-h/2)*-e.dataset.p,s=e.dataset.s||1;
if(e.classList.contains("hero-in")||e.classList.contains("mini"))y=scrollY*e.dataset.p;
e.style.transform="translate3d(0,"+y.toFixed(1)+"px,0)"+(s>1?" scale("+s+")":"")})}
addEventListener("scroll",function(){if(!t)t=requestAnimationFrame(run)},{passive:true});addEventListener("resize",run);run();
})();

(function(){var $=function(s){return document.querySelectorAll(s)};
$(".tabs button").forEach(function(b){b.onclick=function(){var k=b.dataset.t;$(".tabs button").forEach(function(x){x.setAttribute("aria-selected",x==b)});
$(".pn").forEach(function(p){p.hidden=p.dataset.t!=k});$(".gu-pic img").forEach(function(i){i.classList.toggle("on",i.dataset.t==k)})}});
var g=document.getElementById("srcl");if(!g||typeof S=="undefined")return;g.innerHTML="";
S.forEach(function(s){var nc=/NC/.test(s.lic),c=document.createElement("div"),by=s.cr.split(/, (?=illustrated|translated|adapted|based|photograph)/i).join("<br>");c.className="cc";
c.innerHTML='<img alt="" src="'+s.cv+'"><div><h3>'+s.t+'</h3><div class="en">'+s.en+'</div><div class="by">'+by+'</div><span class="lic'+(nc?" nc":"")+'">'+s.lic+'</span><span class="lx">'+(nc?"Free to share and adapt with credit, not for commercial use.":"Free to share and adapt, as long as the creators are credited.")+'</span></div>';g.appendChild(c)})})();

window.AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
(function(){var fb=document.getElementById("fb"),cf=fb.querySelector(".conf");
function btn(t,c,f){var b=document.createElement("button");b.className="btn "+c;b.textContent=t;b.onclick=function(){fb.hidden=true;f()};document.getElementById("fbb").appendChild(b);return b}
function again(){pi=0;page()}
window.fbk=function(ok,pick){var bb=document.getElementById("fbb");bb.innerHTML="";cf.innerHTML="";var p;
document.getElementById("fbt").textContent=ok?"Hongera!":"Jaribu tena";
document.getElementById("fbp").textContent=ok?"Well done! You finished “"+cur.t+"”.":"Not quite. Have another go, you can do it!";
document.getElementById("fbi").innerHTML=ok?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.300l7-.8z" fill="#FBB91C" stroke="#2E1760" stroke-width="1.2" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#F72F7E"/><path d="M8.800 9.500a3.200 3.200 0 1 1 4.600 2.900c-.9.500-1.400 1-1.400 2M12 17.500v.1" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>';
if(ok){p=btn("Exit","y",function(){document.getElementById("cl").click()});btn("Read again","o",again);
for(var i=0;i<46;i++){var s=document.createElement("span");s.style.cssText="left:"+Math.random()*100+"%;background:"+["#F72F7E","#FBB91C","#6B35BF","#2fbf71"][i%4]+";--dx:"+(Math.random()*120-60)+"px;--rt:"+Math.random()*720+"deg;animation-duration:"+(1.800+Math.random()*1.500)+"s;animation-delay:"+Math.random()*.6+"s";cf.appendChild(s)}}
else{p=btn("Try again","",function(){pick.style.background="";pick.style.color=""});btn("Read the story again","o",again)}
fb.hidden=false;p.focus()}})();

(function(){var b=document.getElementById("ins2"),n=document.getElementById("ios");
if(!document.querySelector('link[rel=manifest]'))return;
var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone;
function hide(){b.hidden=true;document.getElementById("ins").hidden=true;n.hidden=true}
addEventListener("beforeinstallprompt",function(){b.hidden=false});addEventListener("appinstalled",hide);
if(ios){b.hidden=false;n.hidden=false}
b.onclick=function(){if(ios){n.scrollIntoView({behavior:"smooth",block:"center"});n.classList.remove("hl");void n.offsetWidth;n.classList.add("hl")}else if(window.ip){window.ip.prompt()}};
})();

/* ===== Settings: paste your Formspree form URL here, e.g. "https://formspree.io/f/abcdwxyz" ===== */
var FORM_URL="";
(function(){
var g=function(i){return document.getElementById(i)},_o=window.openS,_pg=window.page;
function ld(i){return new Promise(function(ok,no){var s=document.createElement("script");s.src="stories/s"+i+".js";s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function ensure(i){return S[i].full?Promise.resolve():ld(i)}
function fail(i){var t=g("bk").children[i];if(t)t.querySelector(".tag").textContent="Could not load. Check your connection and try again."}
window.openS=function(i){ensure(i).then(function(){_o(i)}).catch(function(){fail(i)})};
window.page=function(){_pg();try{localStorage.setItem("hs_last",JSON.stringify({i:ci,p:pi}))}catch(e){}};
function rf(){var b=g("cont"),l=null;try{l=JSON.parse(localStorage.getItem("hs_last"))}catch(e){}
if(!l||!S[l.i]||(P.s[l.i]&&P.s[l.i].d)){b.hidden=true;return}
b.hidden=false;b.textContent="Continue: "+S[l.i].t+", page "+(l.p+1);
b.onclick=function(){ensure(l.i).then(function(){_o(l.i);pi=l.p;page()}).catch(function(){fail(l.i)})}}
g("cl").addEventListener("click",rf);rf();
var jn=g("jn"),em=g("em"),mm=g("mm");
jn.onclick=function(){var v=em.value.trim();
if(!/\S+@\S+\.\S+/.test(v)){mm.textContent="Please enter a valid email address.";return}
if(!FORM_URL){mm.textContent="Thank you! Sign-ups open soon. Please check back.";return}
jn.disabled=true;mm.textContent="Sending…";
fetch(FORM_URL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({email:v})})
.then(function(r){if(!r.ok)throw 0;mm.textContent="Asante! You are on the list.";em.value=""})
.catch(function(){mm.textContent="Something went wrong. Check your connection and try again."})
.then(function(){jn.disabled=false})};
})();
