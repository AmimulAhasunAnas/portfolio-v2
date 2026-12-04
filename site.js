"use strict";
/* Adaptive grid: scale root font-size above 1920px */
(function(){
  var FONT_BASE=16, BASE_W=1920, COEF=0.6666;
  function applyAdaptiveGrid(){
    var w=window.innerWidth;
    var reduction=((BASE_W-w)/BASE_W)*100*COEF;
    var size=FONT_BASE-(FONT_BASE*reduction)/100;
    if(size>FONT_BASE) document.documentElement.style.fontSize=size+"px";
    else document.documentElement.style.removeProperty("font-size");
  }
  applyAdaptiveGrid();
  window.addEventListener("resize",applyAdaptiveGrid);
})();

var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Lenis smooth scroll */
var lenis = null;
if (window.Lenis && !reduced) {
  lenis = new window.Lenis({ smoothWheel: true });
  var raf = function(t){ lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

/* Split helpers */
function splitLetters(el){
  var text = el.textContent; el.textContent = "";
  el.setAttribute("aria-hidden","true");
  for (var i=0;i<text.length;i++){
    var s=document.createElement("span"); s.className="letter"; s.textContent=text[i];
    el.appendChild(s);
  }
}
function splitLines(el){
  var words = el.textContent.trim().split(/\s+/); el.textContent="";
  var line = document.createElement("span"); line.className="reveal-line";
  var inner = document.createElement("span"); line.appendChild(inner); el.appendChild(line);
  var maxW = el.clientWidth || 600;
  var cur = "";
  words.forEach(function(w){
    var test = cur ? cur+" "+w : w;
    inner.textContent = test;
    if (inner.scrollWidth > maxW && cur){
      inner.textContent = cur;
      line = document.createElement("span"); line.className="reveal-line";
      inner = document.createElement("span"); inner.textContent = w; line.appendChild(inner); el.appendChild(line);
      cur = w;
    } else cur = test;
  });
  inner.textContent = cur;
  var lines = el.querySelectorAll(".reveal-line > span");
  lines.forEach(function(s,i){ s.style.animationDelay = (i*90)+"ms"; });
}
function splitWords(el, text){
  el.textContent="";
  text.split(/\s+/).forEach(function(w,i){
    var s=document.createElement("span"); s.className="word"; s.textContent=w;
    s.style.animationDelay=(i*22)+"ms";
    el.appendChild(s); el.appendChild(document.createTextNode(" "));
  });
}

/* Hero name letters */
var nameLines = document.querySelectorAll("[data-letters]");
nameLines.forEach(function(line, li){
  splitLetters(line);
  line.querySelectorAll(".letter").forEach(function(s,i){
    s.style.animationDelay = (li*240 + i*52) + "ms";
  });
});

/* Headings line-by-line */
document.querySelectorAll("[data-lines]").forEach(function(h){ splitLines(h); });

/* Marquee */
(function(){
  var words=["Detect Early","Tune Relentlessly","Hunt Proactively","Automate Response","Think Like Attackers"];
  var track=document.getElementById("marquee-track");
  for(var r=0;r<2;r++){
    words.forEach(function(w){
      var s=document.createElement("span"); s.className="word"; s.textContent=w; track.appendChild(s);
      var d=document.createElement("span"); d.className="dot"; track.appendChild(d);
    });
  }
})();

/* Hero sequencing */
function startHero(){
  document.getElementById("hero-name").classList.add("play");
  var roles=document.querySelectorAll("#hero-roles .reveal-line > span");
  roles.forEach(function(s,i){
    s.style.animation="lineUp 760ms cubic-bezier(0.16,1,0.3,1) forwards";
    s.style.animationDelay=(200+i*80)+"ms";
  });
  setTimeout(function(){ document.getElementById("hero-desc").classList.add("show"); },400);
  setTimeout(function(){ document.getElementById("scroll-cue").classList.add("show"); },900);
}

/* Preloader */
(function(){
  var pre=document.getElementById("preloader");
  var num=document.getElementById("pl-num");
  if(reduced){ pre.remove(); startHero(); return; }
  if(lenis) lenis.stop();
  window.scrollTo(0,0);
  var start=performance.now(), DUR=2000;
  function tick(now){
    var p=Math.min((now-start)/DUR,1);
    num.textContent=String(Math.round(p*100));
    if(p<1) requestAnimationFrame(tick);
    else{
      pre.classList.add("fading");
      setTimeout(function(){
        pre.classList.add("done");
        pre.setAttribute("aria-hidden","true");
        startHero();
        setTimeout(function(){ if(lenis) lenis.start(); pre.remove(); },700);
      },500);
    }
  }
  requestAnimationFrame(tick);
})();

/* In-view reveals */
(function(){
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add("in-view");
        e.target.querySelectorAll(".fade-up").forEach(function(f,i){ f.style.animationDelay=(i*90)+"ms"; });
        io.unobserve(e.target);
      }
    });
  },{threshold:0});
  document.querySelectorAll("[data-reveal]").forEach(function(el){ io.observe(el); });
  var portrait=document.getElementById("exp-portrait");
  if(portrait) io.observe(portrait);
})();

/* Expertise switcher */
var EXPERTISE=[
  {text:"Splunk deployed across a hundred servers and counting — architecture, log onboarding, SPL detection content and Dashboard Studio visibility for the teams who run the network.", footer:"Splunk · Dashboard Studio · SPL", skill:"SIEM", level:95},
  {text:"QRadar and CP4S rebuilt stronger for banks — hardware sizing, log source integration, custom parsing rules and offense tuning that cut false positives by forty percent.", footer:"IBM QRadar · CP4S · QNI", skill:"SIEM", level:95},
  {text:"SOAR playbooks that turn a confirmed alert into a contained incident in minutes, with UEBA watching the behavior patterns rules alone can't see.", footer:"SOAR · UEBA · Threat Hunting", skill:"Threat Hunting", level:86}
];
function setExpertise(i){
  var q=document.getElementById("exp-quote");
  var t=document.getElementById("exp-text");
  q.classList.remove("play");
  splitWords(t, "\u201C"+EXPERTISE[i].text+"\u201D");
  document.getElementById("exp-footer").textContent=EXPERTISE[i].footer;
  document.getElementById("exp-skill-name").textContent=EXPERTISE[i].skill;
  document.getElementById("exp-skill-val").textContent=EXPERTISE[i].level+"%";
  var fill=document.getElementById("exp-fill");
  fill.style.width="0";
  requestAnimationFrame(function(){ q.classList.add("play"); fill.style.width=EXPERTISE[i].level+"%"; });
  document.querySelectorAll(".expertise-btn").forEach(function(b,j){ b.classList.toggle("active", j===i); });
}
document.querySelectorAll(".expertise-btn").forEach(function(b){
  var i=parseInt(b.getAttribute("data-exp"),10);
  b.addEventListener("click",function(){ setExpertise(i); });
  b.addEventListener("mouseenter",function(){ setExpertise(i); });
  b.addEventListener("focus",function(){ setExpertise(i); });
});
setExpertise(0);

/* Liquid distortion (desktop hover) */
(function(){
  if(reduced || window.matchMedia("(max-width: 768px)").matches) return;
  var turb=document.getElementById("liquid-turb");
  var disp=document.getElementById("liquid-disp");
  var scale=1, freq=0.009, targetScale=1, targetFreq=0.009, running=false;
  function loop(){
    scale += (targetScale-scale)*0.08;
    freq += (targetFreq-freq)*0.08;
    disp.setAttribute("scale", scale.toFixed(2));
    turb.setAttribute("baseFrequency", freq.toFixed(4));
    if(Math.abs(targetScale-scale)>0.05 || Math.abs(targetFreq-freq)>0.0002) requestAnimationFrame(loop);
    else running=false;
  }
  function kick(){ if(!running){ running=true; requestAnimationFrame(loop); } }
  function bind(el, max){
    var art = el.querySelector("img, svg.art") || el;
    art.style.filter="url(#liquid-filter)";
    el.addEventListener("mouseenter",function(){ targetScale=max; targetFreq=0.022; kick(); });
    el.addEventListener("mouseleave",function(){ targetScale=1; targetFreq=0.009; kick(); });
  }
  document.querySelectorAll("[data-liquid]").forEach(function(el){ bind(el, parseInt(el.getAttribute("data-liquid"),10)); });
  var hero=document.getElementById("hero-liquid");
  if(hero) bind(hero, 30);
})();

/* Nav: burger + smooth anchors */
(function(){
  var burger=document.getElementById("burger");
  var menu=document.getElementById("mobile-menu");
  function closeMenu(){ menu.classList.remove("open"); burger.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
  burger.addEventListener("click",function(){
    var open=menu.classList.toggle("open");
    burger.classList.toggle("open",open);
    burger.setAttribute("aria-expanded",String(open));
    menu.querySelectorAll("a").forEach(function(a,i){ a.style.animationDelay=(120+i*90)+"ms"; });
  });
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click",function(ev){
      var id=a.getAttribute("href").slice(1);
      var target=document.getElementById(id);
      if(target){
        ev.preventDefault(); closeMenu();
        if(lenis) lenis.scrollTo(target); else target.scrollIntoView({behavior:"smooth"});
      }
    });
  });
})();

/* Contact form */
(function(){
  var form=document.getElementById("contact-form");
  var note=document.getElementById("form-note");
  var btn=document.getElementById("form-btn");
  var fields=[
    {el:document.getElementById("f-name"),err:document.getElementById("err-name"),check:function(v){ return v.trim().length>=2 ? "" : "Please enter your name."; }},
    {el:document.getElementById("f-email"),err:document.getElementById("err-email"),check:function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "That email does not look complete — check for a missing @ or domain."; }},
    {el:document.getElementById("f-message"),err:document.getElementById("err-message"),check:function(v){ return v.trim().length>=10 ? "" : "Tell me a little more — at least a sentence about what you need."; }}
  ];
  function validateField(f){
    var msg=f.check(f.el.value);
    if(msg){ f.err.textContent=msg; f.err.hidden=false; f.el.setAttribute("aria-invalid","true"); }
    else { f.err.textContent=""; f.err.hidden=true; f.el.removeAttribute("aria-invalid"); }
    return !msg;
  }
  fields.forEach(function(f){
    f.el.addEventListener("blur",function(){ if(f.el.value) validateField(f); });
    f.el.addEventListener("input",function(){ if(f.el.getAttribute("aria-invalid")==="true") validateField(f); });
  });
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var firstBad=null;
    fields.forEach(function(f){ if(!validateField(f) && !firstBad) firstBad=f; });
    if(firstBad){ note.textContent="A couple of fields need attention before this can send."; firstBad.el.focus(); return; }
    note.textContent="";
    btn.disabled=true; btn.textContent="Sending…";
    var data=new FormData(form);
    fetch(form.action,{method:"POST",body:data,headers:{"Accept":"application/json"}})
      .then(function(r){ if(!r.ok) throw new Error("send failed"); return r.json(); })
      .then(function(){ note.textContent="Message sent. I'll get back to you soon."; form.reset(); })
      .catch(function(){ note.textContent="Send failed — email me directly at anasamimulahasun@gmail.com."; })
      .finally(function(){ btn.disabled=false; btn.textContent="Send message"; });
  });
})();

/* Clock + year */
(function(){
  document.getElementById("year").textContent=String(new Date().getFullYear());
  var clock=document.getElementById("clock");
  function tick(){
    clock.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
  }
  tick(); setInterval(tick,1000);
})();
