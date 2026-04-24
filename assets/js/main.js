/* =========================================
   MAIN.JS — Animations & Interactions
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Cursor Glow ----
  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'cursor-glow';
  document.body.appendChild(cursorGlow);

  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  // ---- Navbar Scroll Effect + Auto-hide ----
  const nav = document.querySelector('.site-nav');
  if (nav) {
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;

      nav.classList.toggle('scrolled', currentY > 50);

      if (currentY > lastScrollY && currentY > 80) {
        // Scrolling down — hide navbar and close mobile menu if open
        nav.classList.add('nav-hidden');
        const collapse = document.querySelector('.navbar-collapse.show');
        if (collapse) collapse.classList.remove('show');
      } else {
        // Scrolling up — show navbar
        nav.classList.remove('nav-hidden');
      }

      lastScrollY = currentY;
    }, { passive: true });
  }

  // ---- Scroll Reveal (IntersectionObserver) ----
  const revealEls = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ---- Staggered children ----
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    const children = parent.querySelectorAll('.fade-up, .fade-in, .glass-card');
    children.forEach((child, i) => {
      child.dataset.delay = i * 120;
    });
  });

  // ---- Floating Particles ----
  const particleContainers = document.querySelectorAll('.particles-bg');
  particleContainers.forEach(container => {
    for (let i = 0; i < 18; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.width = particle.style.height = (Math.random() * 3 + 1) + 'px';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.opacity = Math.random() * 0.5;
      container.appendChild(particle);
    }
  });

  // ---- Page Enter Animation ----
  document.body.classList.add('page-transition');
  setTimeout(() => document.body.classList.remove('page-transition'), 650);

  // ---- Smooth page exit ----
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
          window.location.href = href;
        }, 300);
      });
    }
  });

  // ---- Fix bfcache black screen on back/forward navigation ----
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      document.body.style.transition = '';
      document.body.style.opacity = '1';
    }
  });

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link-item').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Parallax on hero sections ----
  const heroEl = document.querySelector('.hero-parallax');
  if (heroEl) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroEl.style.transform = `translateY(${scrolled * 0.4}px)`;
      heroEl.style.opacity = 1 - scrolled / 600;
    });
  }

  // ---- Counter animation ----
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        let count = 0;
        const step = Math.ceil(target / 50);
        const timer = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = count;
          if (count >= target) clearInterval(timer);
        }, 30);
        obs.unobserve(el);
      }
    });
    obs.observe(el);
  });

});

// ---- Utility: format date ----
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}