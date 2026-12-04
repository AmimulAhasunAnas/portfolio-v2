var t="1.3.19";function e(t,e,i){return Math.max(t,Math.min(e,i))}var i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(t){if(!this.isRunning)return;let i=!1;if(this.duration&&this.easing){this.currentTime+=t;const s=e(0,this.currentTime/this.duration,1);i=s>=1;const o=i?1:this.easing(s);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=function(t,e,i,s){return function(t,e,i){return(1-i)*t+i*e}(t,e,1-Math.exp(-i*s))}(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,i=!0)):(this.value=this.to,i=!0);i&&this.stop(),this.onUpdate?.(this.value,i)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:i,duration:s,easing:o,onStart:n,onUpdate:r}){this.from=this.value=t,this.to=e,this.lerp=i,this.duration=s,this.easing=o,this.currentTime=0,this.isRunning=!0,n?.(),this.onUpdate=r}};var s=class{constructor(t,e,{autoResize:i=!0,debounce:s=250}={}){this.wrapper=t,this.content=e,i&&(this.debouncedResize=function(t,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,t.apply(this,s)},e)}}(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(t,...e){const i=this.events[t]||[];for(let t=0,s=i.length;t<s;t++)i[t]?.(...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{this.events[t]=this.events[t]?.filter(t=>e!==t)}}off(t,e){this.events[t]=this.events[t]?.filter(t=>e!==t)}destroy(){this.events={}}},n=100/6,r={passive:!1};function l(t,e){return 1===t?n:2===t?e:1}var h=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,r),this.element.addEventListener("touchstart",this.onTouchStart,r),this.element.addEventListener("touchmove",this.onTouchMove,r),this.element.addEventListener("touchend",this.onTouchEnd,r)}touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,r),this.element.removeEventListener("touchstart",this.onTouchStart,r),this.element.removeEventListener("touchmove",this.onTouchMove,r),this.element.removeEventListener("touchend",this.onTouchEnd,r)}onTouchStart=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})};onTouchMove=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t,s=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:o},this.emitter.emit("scroll",{deltaX:s,deltaY:o,event:t})};onTouchEnd=t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})};onWheel=t=>{let{deltaX:e,deltaY:i,deltaMode:s}=t;e*=l(s,this.window.width),i*=l(s,this.window.height),e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:t})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},a=t=>Math.min(1,1.001-2**(-10*t)),Lenis=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:o=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:p,easing:d,lerp:u=.1,infinite:m=!1,orientation:v="vertical",gestureOrientation:w=("horizontal"===v?"both":"vertical"),touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:f=!0,prevent:y,virtualScroll:E,overscroll:T=!0,autoRaf:z=!1,anchors:b=!1,autoToggle:L=!1,allowNestedScroll:N=!1,__experimental__naiveDimensions:R=!1,naiveDimensions:M=R,stopInertiaOnNavigate:_=!1}={}){window.lenisVersion=t,window.lenis||(window.lenis={}),window.lenis.version=t,"horizontal"===v&&(window.lenis.horizontal=!0),!0===r&&(window.lenis.touch=!0),e&&e!==document.documentElement||(e=window),"number"==typeof p&&"function"!=typeof d?d=a:"function"==typeof d&&"number"!=typeof p&&(p=1),this.options={wrapper:e,content:i,eventsTarget:o,smoothWheel:n,syncTouch:r,syncTouchLerp:l,touchInertiaExponent:c,duration:p,easing:d,lerp:u,infinite:m,gestureOrientation:w,orientation:v,touchMultiplier:g,wheelMultiplier:S,autoResize:f,prevent:y,virtualScroll:E,overscroll:T,autoRaf:z,anchors:b,autoToggle:L,allowNestedScroll:N,naiveDimensions:M,stopInertiaOnNavigate:_},this.dimensions=new s(e,i,{autoResize:f}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new h(o,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||"smooth"!==this.isScrolling&&!1!==this.isScrolling||t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName.includes("overflow")&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{const e=t.composedPath().filter(t=>t instanceof HTMLAnchorElement&&t.href).map(t=>new URL(t.href)),i=new URL(window.location.href);if(this.options.anchors){const t=e.find(t=>i.host===t.host&&i.pathname===t.pathname&&t.hash);if(t){const e="object"==typeof this.options.anchors&&this.options.anchors?this.options.anchors:void 0,i=`#${t.hash.split("#")[1]}`;return void this.scrollTo(i,e)}}if(this.options.stopInertiaOnNavigate){if(e.some(t=>i.host===t.host&&i.pathname!==t.pathname))return void this.reset()}};onPointerDown=t=>{1===t.button&&this.reset()};onVirtualScroll=t=>{if("function"==typeof this.options.virtualScroll&&!1===this.options.virtualScroll(t))return;const{deltaX:e,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:i,event:s}),s.ctrlKey)return;if(s.lenisStopPropagation)return;const o=s.type.includes("touch"),n=s.type.includes("wheel");this.isTouching="touchstart"===s.type||"touchmove"===s.type;const r=0===e&&0===i;if(this.options.syncTouch&&o&&"touchstart"===s.type&&r&&!this.isStopped&&!this.isLocked)return void this.reset();const l="vertical"===this.options.gestureOrientation&&0===i||"horizontal"===this.options.gestureOrientation&&0===e;if(r||l)return;let h=s.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const a=this.options.prevent,c=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";if(h.find(t=>t instanceof HTMLElement&&("function"==typeof a&&a?.(t)||t.hasAttribute?.("data-lenis-prevent")||"vertical"===c&&t.hasAttribute?.("data-lenis-prevent-vertical")||"horizontal"===c&&t.hasAttribute?.("data-lenis-prevent-horizontal")||o&&t.hasAttribute?.("data-lenis-prevent-touch")||n&&t.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(t,{deltaX:e,deltaY:i}))))return;if(this.isStopped||this.isLocked)return void(s.cancelable&&s.preventDefault());if(!(this.options.syncTouch&&o||this.options.smoothWheel&&n))return this.isScrolling="native",this.animate.stop(),void(s.lenisStopPropagation=!0);let p=i;"both"===this.options.gestureOrientation?p=Math.abs(i)>Math.abs(e)?i:e:"horizontal"===this.options.gestureOrientation&&(p=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||0===this.animatedScroll&&i>0||this.animatedScroll===this.limit&&i<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const d=o&&this.options.syncTouch,u=o&&"touchend"===s.type;u&&(p=Math.sign(this.velocity)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...d?{lerp:u?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(null!==this._resetVelocityTimeout&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(!1===this.isScrolling||"native"===this.isScrolling){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),0!==this.velocity&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty("overflow"):this.internalStart())}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty("overflow","clip"):this.internalStop())}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=t=>{const e=t-(this.time||t);this.time=t,this.animate.advance(.001*e),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(t,{offset:i=0,immediate:s=!1,lock:o=!1,programmatic:n=!0,lerp:r=(n?this.options.lerp:void 0),duration:l=(n?this.options.duration:void 0),easing:h=(n?this.options.easing:void 0),onStart:c,onComplete:p,force:d=!1,userData:u}={}){if((this.isStopped||this.isLocked)&&!d)return;let m=t,v=i;if("string"==typeof m&&["top","left","start","#"].includes(m))m=0;else if("string"==typeof m&&["bottom","right","end"].includes(m))m=this.limit;else{let t=null;if("string"==typeof m?(t=document.querySelector(m),t||("#top"===m?m=0:console.warn("Lenis: Target not found",m))):m instanceof HTMLElement&&m?.nodeType&&(t=m),t){if(this.options.wrapper!==window){const t=this.rootElement.getBoundingClientRect();v-=this.isHorizontal?t.left:t.top}const e=t.getBoundingClientRect();m=(this.isHorizontal?e.left:e.top)+this.animatedScroll}}if("number"==typeof m){if(m+=v,m=Math.round(m),this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;const t=m-this.animatedScroll;t>this.limit/2?m-=this.limit:t<-this.limit/2&&(m+=this.limit)}}else m=e(0,m,this.limit);if(m===this.targetScroll)return c?.(this),void p?.(this);if(this.userData=u??{},s)return this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),p?.(this),this.userData={},void requestAnimationFrame(()=>{this.dispatchScrollendEvent()});n||(this.targetScroll=m),"number"==typeof l&&"function"!=typeof h?h=a:"function"==typeof h&&"number"!=typeof l&&(l=1),this.animate.fromTo(this.animatedScroll,m,{duration:l,easing:h,lerp:r,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(t,e)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=t-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=t,this.setScroll(this.scroll),n&&(this.targetScroll=t),e||this.emit(),e&&(this.reset(),this.emit(),p?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(t,{deltaX:e,deltaY:i}){const s=Date.now();t._lenis||(t._lenis={});const o=t._lenis;let n,r,l,h,a,c,p,d,u,m;if(s-(o.time??0)>2e3){o.time=Date.now();const e=window.getComputedStyle(t);if(o.computedStyle=e,n=["auto","overlay","scroll"].includes(e.overflowX),r=["auto","overlay","scroll"].includes(e.overflowY),a=["auto"].includes(e.overscrollBehaviorX),c=["auto"].includes(e.overscrollBehaviorY),o.hasOverflowX=n,o.hasOverflowY=r,!n&&!r)return!1;p=t.scrollWidth,d=t.scrollHeight,u=t.clientWidth,m=t.clientHeight,l=p>u,h=d>m,o.isScrollableX=l,o.isScrollableY=h,o.scrollWidth=p,o.scrollHeight=d,o.clientWidth=u,o.clientHeight=m,o.hasOverscrollBehaviorX=a,o.hasOverscrollBehaviorY=c}else l=o.isScrollableX,h=o.isScrollableY,n=o.hasOverflowX,r=o.hasOverflowY,p=o.scrollWidth,d=o.scrollHeight,u=o.clientWidth,m=o.clientHeight,a=o.hasOverscrollBehaviorX,c=o.hasOverscrollBehaviorY;if(!(n&&l||r&&h))return!1;const v=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";let w,g,S,f,y,E;if("horizontal"===v)w=Math.round(t.scrollLeft),g=p-u,S=e,f=n,y=l,E=a;else{if("vertical"!==v)return!1;w=Math.round(t.scrollTop),g=d-m,S=i,f=r,y=h,E=c}if(!E&&(w>=g||w<=0))return!0;return(S>0?w<g:w>0)&&f&&y}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return"horizontal"===this.options.orientation}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?(t=this.animatedScroll,e=this.limit,(t%e+e)%e):this.animatedScroll;var t,e}get progress(){return 0===this.limit?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return"smooth"===this.isScrolling}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),"smooth"===this.isScrolling&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};globalThis.Lenis=Lenis,globalThis.Lenis.prototype=Lenis.prototype;//# sourceMappingURL=lenis.min.js.map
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
  if('PerformanceObserver' in window){
    var longs=0;
    try{
      var po=new PerformanceObserver(function(list){
        list.getEntries().forEach(function(e){ if(e.duration>80) longs++; });
        if(longs>=3){ document.body.classList.add('lite'); window.__liteMode=true; po.disconnect(); }
      });
      po.observe({entryTypes:['longtask']});
      setTimeout(function(){ po.disconnect(); },8000);
    }catch(e){}
  }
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
  {text:"QRadar and QRadar rebuilt stronger for banks — hardware sizing, log source integration, custom parsing rules and offense tuning that cut false positives by forty percent.", footer:"IBM QRadar · CP4S · QNI", skill:"SIEM", level:95},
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
  if(window.matchMedia("(max-width: 768px)").matches && !document.getElementById("hero-liquid")) return;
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
    art.style.transition="scale .45s cubic-bezier(.22,1,.36,1)";
    el.addEventListener("mouseenter",function(){ targetScale=max; targetFreq=0.022; art.style.scale="1.025"; kick(); });
    el.addEventListener("mouseleave",function(){ targetScale=1; targetFreq=0.009; art.style.scale="1"; kick(); });
  }
  document.querySelectorAll("[data-liquid]").forEach(function(el){ bind(el, parseInt(el.getAttribute("data-liquid"),10)); });
  var hero=document.getElementById("hero-liquid");
  if(hero){
    var art=hero.querySelector("img")||hero;
    var turbH=document.getElementById("liquid-turb-hero");
    var dispH=document.getElementById("liquid-disp-hero");
    art.style.filter="url(#liquid-filter-hero)";
    art.style.transition="scale .45s cubic-bezier(.22,1,.36,1)";
    var hovering=false, sH=5, fH=0.012;
    hero.addEventListener("mouseenter",function(){ hovering=true; art.style.scale="1.025"; });
    hero.addEventListener("mouseleave",function(){ hovering=false; art.style.scale="1"; });
    hero.addEventListener("pointerdown",function(){ hovering=true; art.style.scale="1.025"; });
    hero.addEventListener("pointerup",function(){ hovering=false; art.style.scale="1"; });
    var heroVisible=true, frame=0;
    if("IntersectionObserver" in window){
      new IntersectionObserver(function(es){ heroVisible=es[0].isIntersecting; },{threshold:0.05}).observe(hero);
    }
    (function loopH(t){
      requestAnimationFrame(loopH);
      if(!heroVisible || window.__liteMode) return;
      frame++;
      var idle=5+3.5*Math.sin((t||0)/1300);
      var tS=hovering?46:idle, tF=hovering?0.03:0.012;
      sH+=(tS-sH)*0.09; fH+=(tF-fH)*0.09;
      if(frame%2===0 || hovering){
        dispH.setAttribute("scale", sH.toFixed(2));
        turbH.setAttribute("baseFrequency", fH.toFixed(4));
      }
    })(0);
  }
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

// Hero portrait parallax: pointer drift + scroll lag, after entrance settles.
(function(){
  var hero=document.querySelector('.hero'); var port=document.querySelector('.hero-portrait');
  if(!hero||!port) return;
  var tx=0,ty=0,cx=0,cy=0,ready=false;
  setTimeout(function(){ ready=true; port.style.animation='none'; },1700);
  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-0.5)*-16;
    ty=((e.clientY-r.top)/r.height-0.5)*-8;
  });
  hero.addEventListener('pointerleave',function(){ tx=0; ty=0; });
  (function loop(){
    cx+=(tx-cx)*0.06; cy+=(ty-cy)*0.06;
    if(ready){
      var sy=Math.min(window.scrollY,window.innerHeight)*0.10;
      port.style.transform='translate(calc(-50% + '+cx.toFixed(2)+'px), '+(sy+cy).toFixed(2)+'px)';
    }
    requestAnimationFrame(loop);
  })();
})();

// Frame-rate watchdog: if this browser/GPU struggles, drop SVG filters and blur,
// keep the transform motion (float, wobble, parallax) which stays smooth everywhere.
(function(){
  var samples=[], last=performance.now(), done=false;
  function tick(now){
    if(done) return;
    samples.push(now-last); last=now;
    if(samples.length>=90){
      done=true;
      var avg=samples.slice(10).reduce(function(a,b){return a+b;},0)/(samples.length-10);
      if(avg>34){ document.body.classList.add('lite'); window.__liteMode=true; }
      return;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  if('PerformanceObserver' in window){
    var longs=0;
    try{
      var po=new PerformanceObserver(function(list){
        list.getEntries().forEach(function(e){ if(e.duration>80) longs++; });
        if(longs>=3){ document.body.classList.add('lite'); window.__liteMode=true; po.disconnect(); }
      });
      po.observe({entryTypes:['longtask']});
      setTimeout(function(){ po.disconnect(); },8000);
    }catch(e){}
  }
})();
