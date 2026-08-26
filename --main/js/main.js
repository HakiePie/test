// ============================================
// Panchajanya Yaksha Natyalaya - Main Script
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar();
  initScrollProgress();
  initParticles();
  initAOS();
  initLiveClock();
  initFAQ();
  initLazyLoad();
  initGalleryDots();
  initSmoothAnchors();
});

// ---- Page Loader ----
function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  function hideLoader() {
    loader.classList.add('loaded');
  }

  // Hide after window fully loads (all resources)
  window.addEventListener('load', () => {
    setTimeout(hideLoader, 400);
  });

  // Fallback 1: hide after DOM is ready + short delay (covers slow/missing resources)
  setTimeout(hideLoader, 1500);

  // Fallback 2: absolute maximum — NEVER stay stuck longer than 4 seconds
  setTimeout(hideLoader, 4000);
}

// ---- Navbar scroll + mobile toggle ----
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) navbar?.classList.add('scrolled');
    else navbar?.classList.remove('scrolled');
  });
  toggle?.addEventListener('click', () => links?.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links?.classList.remove('open'));
  });
}

// ---- Scroll progress bar ----
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + '%';
  });
}

// ---- Lightweight particle background (no external lib needed) ----
function initParticles() {
  const canvas = document.getElementById('particles-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: Math.random() > 0.5 ? 'rgba(212,175,55,0.5)' : 'rgba(139,0,0,0.4)'
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ---- AOS-like scroll reveal (no external lib dependency) ----
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, { threshold: 0.15 });
  els.forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 0.08 + 's';
    observer.observe(el);
  });
}

// ---- Live clock ----
function initLiveClock() {
  const el = document.getElementById('live-clock');
  if (!el) return;
  function tick() {
    const now = new Date();
    el.textContent = now.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'medium' });
  }
  tick();
  setInterval(tick, 1000);
}

// ---- FAQ accordion ----
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question')?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ---- Lazy load images ----
function initLazyLoad() {
  const imgs = document.querySelectorAll('img.lazy');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.onload = () => img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  imgs.forEach(img => observer.observe(img));
}

// ---- Gallery three-dot menu ----
function initGalleryDots() {
  document.querySelectorAll('.dots-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dropdown = btn.nextElementSibling;
      document.querySelectorAll('.dots-dropdown').forEach(d => { if (d !== dropdown) d.classList.remove('show'); });
      dropdown.classList.toggle('show');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dots-dropdown').forEach(d => d.classList.remove('show'));
  });
}

// ---- Smooth anchor scroll ----
function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ---- Gallery search/filter (used on gallery.html) ----
function filterGallery(category) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.filter-btn[data-cat="${category}"]`)?.classList.add('active');
  document.querySelectorAll('.gallery-item').forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

function searchGallery(query) {
  query = query.toLowerCase();
  document.querySelectorAll('.gallery-item').forEach(item => {
    const title = (item.dataset.title || '').toLowerCase();
    item.style.display = title.includes(query) ? '' : 'none';
  });
}

// ---- Modal viewer for gallery ----
function openMediaModal(src, type) {
  const modal = document.getElementById('pyn-modal');
  const content = document.getElementById('pyn-modal-content');
  content.innerHTML = type === 'video'
    ? `<video src="${src}" controls autoplay></video>`
    : `<img src="${src}" alt="">`;
  modal.classList.add('show');
}
function closeMediaModal() {
  document.getElementById('pyn-modal')?.classList.remove('show');
}

// ---- Contact form AJAX submit ----
function submitContactForm(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const statusEl = document.getElementById('form-status');
  fetch('php/contact_handler.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
      statusEl.textContent = data.message;
      statusEl.style.color = data.success ? '#4CAF50' : '#ff5252';
      if (data.success) form.reset();
    })
    .catch(() => { statusEl.textContent = 'Something went wrong. Please try again.'; statusEl.style.color = '#ff5252'; });
  return false;
}

// ---- Registration form AJAX submit ----
function submitRegistrationForm(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const statusEl = document.getElementById('reg-status');
  fetch('php/register_handler.php', { method: 'POST', body: formData })
    .then(res => res.json())
    .then(data => {
      statusEl.textContent = data.message;
      statusEl.style.color = data.success ? '#4CAF50' : '#ff5252';
      if (data.success) form.reset();
    })
    .catch(() => { statusEl.textContent = 'Something went wrong. Please try again.'; statusEl.style.color = '#ff5252'; });
  return false;
}
