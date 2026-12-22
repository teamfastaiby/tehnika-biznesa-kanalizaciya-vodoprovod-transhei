(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$(".bg"), nav=$(".nav");
  if(bg&&nav){
    bg.addEventListener("click",function(){nav.classList.toggle("open")});
    $$(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
  }

  var rv=$$(".rv");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},
      {rootMargin:"0px 0px -6% 0px",threshold:.04});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add("in")}); }

  $$(".fq__q").forEach(function(b){
    b.addEventListener("click",function(){
      var box=b.parentNode, a=$(".fq__a",box), open=box.classList.toggle("on");
      a.style.maxHeight=open?(a.scrollHeight+"px"):"0px";
      b.setAttribute("aria-expanded",open?"true":"false");
    });
  });

  /* калькулятор объёма траншеи */
  var L=$("#cLen"), D=$("#cDep"), W=$("#cWid");
  if(L&&D&&W){
    var out={
      v:$("#oVol"), t:$("#oTon"), r:$("#oTrip"),
      lv:$("#vLen"), dv:$("#vDep"), wv:$("#vWid")
    };
    var fmt=function(n,dec){ return n.toFixed(dec).replace(".",",") };
    function calc(){
      var len=+L.value, dep=+D.value/100, wid=+W.value/100;
      var v=len*dep*wid, tons=v*1.6, trips=Math.ceil(v/10);
      out.lv.textContent=len+" м";
      out.dv.textContent=fmt(dep,2)+" м";
      out.wv.textContent=fmt(wid,2)+" м";
      out.v.textContent=v<10?fmt(v,1):Math.round(v);
      out.t.textContent=tons<10?fmt(tons,1):Math.round(tons);
      out.r.textContent=trips<1?1:trips;
    }
    [L,D,W].forEach(function(el){ el.addEventListener("input",calc) });
    calc();
  }
})();
