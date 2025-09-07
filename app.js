// app.js
// GSAP-driven UI micro-interactions: header reveal, hero entrance, gallery scroll, CTA interactions

document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // header slight hide-on-scroll
  const header = document.querySelector('.site-header');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY && y > 80) {
      header.style.transform = 'translateY(-90px)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    lastY = y;
  }, {passive:true});

  // Hero entrance
  gsap.from('.hero-title', {y:28, opacity:0, duration:0.9, ease:'power3.out', delay:0.15});
  gsap.from('.hero-sub', {y:18, opacity:0, duration:0.9, ease:'power3.out', delay:0.25});
  gsap.from('.hero-cta .btn', {y:14, opacity:0, duration:0.9, stagger:0.08, delay:0.35});

  // Hero 3D or fallback fade
  const canvas = document.querySelector('#three-canvas');
  const fallback = document.querySelector('.hero-fallback');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // hide three, show static fallback
    if (canvas) canvas.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
  } else {
    if (fallback) fallback.style.display = 'none';
    if (canvas) {
      gsap.fromTo(canvas, {scale:0.98, y:8, opacity:0}, {scale:1, y:0, opacity:1, duration:1.1, ease:'power2.out', delay:0.45});
    }
  }

  // Gallery horizontal scroll tied to vertical scroll (parallax-like)
  const galleryTrack = document.querySelector('.gallery-track');
  if (galleryTrack) {
    gsap.to(galleryTrack, {
      xPercent: -40,
      ease: "none",
      scrollTrigger: {
        trigger: ".product-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  }

  // subtle reveal of product section
  gsap.utils.toArray('.product-media img, .product-copy .section-title, .product-copy .lead').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 16,
      duration: 0.9,
      delay: i * 0.06,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    });
  });

  // CTA form micro-interaction
  window.onReserve = function(){
    const btn = document.querySelector('#cta .btn') || document.querySelector('.cta-form .btn');
    if(btn){
      gsap.to(btn, {scale:0.98, duration:0.06, yoyo:true, repeat:1});
      btn.innerText = 'Reservado';
      btn.disabled = true;
      setTimeout(()=>{ btn.innerText = 'Reservar ahora'; btn.disabled=false; }, 2200);
    }
  };

  // Smooth anchor navigation
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const id = a.getAttribute('href');
      if(id.length>1){
        e.preventDefault();
        const target = document.querySelector(id);
        if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
});
