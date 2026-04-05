/* =========================================================
   Volume Hair — main.js
   ========================================================= */

/* ---------------------------------------------------------
   Smooth scroll for anchor links
   --------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});


/* ---------------------------------------------------------
   Sticky nav — shrink on scroll
   --------------------------------------------------------- */
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.style.padding = '1rem var(--pad-x)';
  } else {
    nav.style.padding = '1.4rem var(--pad-x)';
  }
}, { passive: true });


/* ---------------------------------------------------------
   Intersection Observer — animate elements into view
   (for content below the fold that misses the CSS delay)
   --------------------------------------------------------- */
const animItems = document.querySelectorAll('.anim-1, .anim-2, .anim-3, .anim-4, .anim-5');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animItems.forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});
