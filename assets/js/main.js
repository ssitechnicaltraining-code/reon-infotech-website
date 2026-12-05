document.addEventListener("DOMContentLoaded",()=>{const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav-links");if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));}const key=document.body.dataset.page;document.querySelectorAll(".nav-links a").forEach(a=>{if(a.dataset.page===key)a.classList.add("active");});document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());const slides=[...document.querySelectorAll(".people-slide")];if(slides.length){let current=0;let timer=null;const dots=[...document.querySelectorAll("[data-carousel-to]")];const carousel=document.querySelector(".people-carousel");const show=index=>{current=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));dots.forEach((dot,i)=>dot.classList.toggle("active",i===current));};const stop=()=>{if(timer)window.clearInterval(timer);timer=null;};const start=()=>{stop();if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)timer=window.setInterval(()=>show(current+1),5200);};document.querySelector("[data-carousel-prev]")?.addEventListener("click",()=>{show(current-1);start();});document.querySelector("[data-carousel-next]")?.addEventListener("click",()=>{show(current+1);start();});dots.forEach((dot,i)=>dot.addEventListener("click",()=>{show(i);start();}));carousel?.addEventListener("mouseenter",stop);carousel?.addEventListener("mouseleave",start);carousel?.addEventListener("focusin",stop);carousel?.addEventListener("focusout",start);start();}const zoomImages=[...document.querySelectorAll(".gallery img,.card img,.photo-frame img,.people-slide img")];if(zoomImages.length){const lightbox=document.createElement("div");lightbox.className="lightbox";lightbox.setAttribute("role","dialog");lightbox.setAttribute("aria-modal","true");lightbox.setAttribute("aria-label","Image preview");lightbox.innerHTML='<button class="lightbox-close" type="button" aria-label="Close image preview">×</button><img alt=""><div class="lightbox-caption"></div>';document.body.appendChild(lightbox);const preview=lightbox.querySelector("img");const caption=lightbox.querySelector(".lightbox-caption");const close=()=>{lightbox.classList.remove("open");document.body.style.overflow="";};zoomImages.forEach(img=>{img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label","Open larger image: "+(img.alt||"Photograph"));const open=()=>{preview.src=img.currentSrc||img.src;preview.alt=img.alt;caption.textContent=img.alt||"";lightbox.classList.add("open");document.body.style.overflow="hidden";lightbox.querySelector(".lightbox-close").focus();};img.addEventListener("click",open);img.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});});lightbox.querySelector(".lightbox-close").addEventListener("click",close);lightbox.addEventListener("click",e=>{if(e.target===lightbox)close();});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&lightbox.classList.contains("open"))close();});}const items=document.querySelectorAll(".reveal");if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});items.forEach(el=>observer.observe(el));}else items.forEach(el=>el.classList.add("visible"));});

// Homepage CNC/VMC hero slider
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-slider");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero-slide")];
  const dots = [...hero.querySelectorAll(".hero-dots button")];
  const prev = hero.querySelector(".hero-prev");
  const next = hero.querySelector(".hero-next");
  if (!slides.length || !prev || !next) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let timer = null;
  const show = (n) => {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
      dot.setAttribute("aria-current", i === index ? "true" : "false");
    });
  };
  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => { stop(); if (!reduced) timer = window.setInterval(() => show(index + 1), 4800); };
  prev.addEventListener("click", () => { show(index - 1); start(); });
  next.addEventListener("click", () => { show(index + 1); start(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));
  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", start);
  hero.addEventListener("focusin", stop);
  hero.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  show(0); start();
});
