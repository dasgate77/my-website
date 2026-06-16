/* ===================================================================
   script.js — Abhilash Kumar Das · Academic Portfolio
=================================================================== */

// ─── Particles ───
(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const NUM = 60;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticle() {
    return {
      x: rand(0, W), y: rand(0, H),
      vx: rand(-0.3, 0.3), vy: rand(-0.3, 0.3),
      r: rand(1, 2.5),
      alpha: rand(0.2, 0.7),
    };
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < NUM; i++) particles.push(createParticle());
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,210,255,${p.alpha})`;
      ctx.fill();
    });
    // draw lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,210,255,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function updateParticles() {
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx = -p.vx;
      if (p.y < 0 || p.y > H) p.vy = -p.vy;
    });
  }

  function loop() {
    updateParticles();
    drawParticles();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); initParticles(); });
  resize(); initParticles(); loop();
})();

// ─── Navbar scroll effect + scroll indicator ───
const navbar = document.getElementById('navbar');
const scrollIndicator = document.querySelector('.scroll-indicator');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  if (scrollIndicator) {
    scrollIndicator.classList.toggle('hidden-indicator', window.scrollY > 80);
  }
  updateActiveNav();
});

// ─── Mobile nav toggle ───
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ─── Active nav link on scroll ───
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

// ─── Scroll reveal ───
const revealEls = document.querySelectorAll('.section-title, .timeline-item, .edu-card, .pub-item, .skill-group, .achieve-card, .interest-card, .project-card, .ref-card, .contact-item, .about-text, .interest-cards, .pub-filters, .pub-legend, .service-box, .contact-grid');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => el.classList.add('visible'), delay);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = (i % 5) * 80;
  observer.observe(el);
});

// ─── Publication filter ───
const filterBtns = document.querySelectorAll('.pub-filter');
const pubItems = document.querySelectorAll('.pub-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    pubItems.forEach(item => {
      if (filter === 'all') {
        item.classList.remove('hidden');
      } else {
        item.classList.toggle('hidden', item.dataset.type !== filter);
      }
    });
  });
});

// ─── Typing effect on hero name ───
// (already rendered; add a subtle cursor blip to the badge)
(function () {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;
  let visible = true;
  setInterval(() => {
    visible = !visible;
    badge.style.borderColor = visible
      ? 'rgba(99,210,255,0.25)'
      : 'rgba(99,210,255,0.6)';
  }, 1200);
})();

// ─── Smooth scroll for all anchor links ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Stats counter in contact section (optional fun detail) ───
// count publications on load
(function () {
  const total = document.querySelectorAll('.pub-item').length;
  const confs = document.querySelectorAll('.pub-item[data-type="conference"]').length;
  const jours = document.querySelectorAll('.pub-item[data-type="journal"]').length;
  console.log(`📚 ${total} publications loaded: ${confs} conference, ${jours} journal.`);
})();
