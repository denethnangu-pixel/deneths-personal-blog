// =========================================================
// Deneth Nangunduo — personal site interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- sticky nav background on scroll ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  // close menu when a link is tapped
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- scroll-reveal for sections ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- animated horizon: morphs mountain ridge <-> ocean wave ---------- */
  const horizonPath = document.getElementById('horizonPath');
  if (horizonPath) {
    const shapes = [
      "M0,140 C 240,60 480,200 720,120 C 960,40 1200,180 1440,110 L1440,220 L0,220 Z",   // jagged ridge
      "M0,120 C 240,180 480,60 720,130 C 960,200 1200,80 1440,140 L1440,220 L0,220 Z",   // rolling wave
      "M0,100 C 240,150 480,90 720,150 C 960,110 1200,160 1440,100 L1440,220 L0,220 Z"   // gentle swell
    ];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % shapes.length;
      horizonPath.setAttribute('d', shapes[i]);
    }, 4200);
  }

  /* ---------- subtle parallax on hero portrait ---------- */
  const portrait = document.querySelector('.hero__portrait');
  window.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 900 || !portrait) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    portrait.style.transform = `translate(${x}px, ${y}px)`;
  }, { passive: true });

});
