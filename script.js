document.addEventListener("DOMContentLoaded",function(){
  var year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
  var toggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
  if(toggle&&nav){
    function close(){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");}
    toggle.addEventListener("click",function(){var open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("open",!open);});
    nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",close);});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
    window.addEventListener("resize",function(){if(window.innerWidth>680)close();});
  }
  var reveal=document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});},{threshold:.12});reveal.forEach(function(el){observer.observe(el);});}
  else{reveal.forEach(function(el){el.classList.add("visible");});}
});