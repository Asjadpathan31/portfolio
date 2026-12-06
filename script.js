document.addEventListener("DOMContentLoaded",function(){
  var year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();

  var toggle=document.getElementById("navToggle");
  var nav=document.getElementById("mainNav");
  if(toggle&&nav){
    function closeNav(){
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
      toggle.setAttribute("aria-label","Open navigation");
    }
    toggle.addEventListener("click",function(){
      var isOpen=toggle.getAttribute("aria-expanded")==="true";
      toggle.setAttribute("aria-expanded",String(!isOpen));
      toggle.setAttribute("aria-label",isOpen?"Open navigation":"Close navigation");
      nav.classList.toggle("open",!isOpen);
    });
    nav.querySelectorAll("a").forEach(function(link){link.addEventListener("click",closeNav);});
    document.addEventListener("keydown",function(event){if(event.key==="Escape")closeNav();});
    window.addEventListener("resize",function(){if(window.innerWidth>680)closeNav();});
  }

  var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var art=document.querySelector(".hero-art");
  if(art&&!reducedMotion&&window.matchMedia("(pointer:fine)").matches){
    var core=art.querySelector(".art-core");
    art.addEventListener("mousemove",function(event){
      var rect=art.getBoundingClientRect();
      var x=(event.clientX-rect.left)/rect.width-.5;
      var y=(event.clientY-rect.top)/rect.height-.5;
      core.style.translate=(x*9)+"px "+(y*9)+"px";
    });
    art.addEventListener("mouseleave",function(){core.style.translate="0 0";});
  }
});