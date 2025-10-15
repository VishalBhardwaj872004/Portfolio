// Smooth interactions, typed text, theme toggle, scroll reveal and skill animation
document.addEventListener('DOMContentLoaded', () => {
  // Typed-like small loop
  const phrases = ['BTech CSE • Web Developer', 'HTML • CSS • JavaScript', 'React • Node.js • MongoDB'];
  const typedEl = document.getElementById('typed');
  let p = 0, i = 0;
  function typeLoop(){
    const full = phrases[p];
    typedEl.textContent = full.slice(0, i);
    i++;
    if(i > full.length){
      setTimeout(()=>{ i=0; p=(p+1)%phrases.length; typeLoop(); }, 800);
    } else {
      setTimeout(typeLoop, 60);
    }
  }
  typeLoop();

  // Theme toggle
  const toggle = document.getElementById('theme-toggle');
  const body = document.body;
  // load saved
  if(localStorage.getItem('theme') === 'light'){ body.classList.add('light'); toggle.textContent='☀️'; }
  toggle.addEventListener('click', () => {
    body.classList.toggle('light');
    toggle.textContent = body.classList.contains('light') ? '☀️' : '🌙';
    localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
  });

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
        history.replaceState(null, null, href);
      }
    });
  });

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.section, .project-card, .timeline-item, .about-card, .skill-item');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) ent.target.classList.add('visible');
    });
  },{threshold:0.15});
  revealEls.forEach(el=>obs.observe(el));

  // Animate skill bars when in view
  const levels = document.querySelectorAll('.level');
  const skillObs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting){
        const el = ent.target;
        const v = el.getAttribute('data-level') || '70';
        el.style.width = v + '%';
      }
    });
  }, {threshold:0.4});
  levels.forEach(l=>skillObs.observe(l));

  // Contact form simple handler
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thanks! Message handled locally. Use this to integrate an email service.');
    form.reset();
  });
});
