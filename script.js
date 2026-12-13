/* =========================================================
   1. MOBILE NAVIGATION & FOOTER YEAR
   ========================================================= */
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

if (menuToggle && navbar) {
  menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('open');
  });

  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navbar.classList.remove('open'));
  });
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

/* =========================================================
   2. TYPEWRITER EFFECT IN HERO
   ========================================================= */
const roles = [
  'Responsive Web Applications',
  'Interactive UI Animations',
  'Python & ML Prototypes',
  'Clean Frontend Experiences'
];
const typewriterEl = document.getElementById('typewriter');
let roleIdx = 0;
let charIdx = 0;
let deleting = false;

function runTypewriter() {
  const current = roles[roleIdx];
  typewriterEl.textContent = deleting
    ? current.substring(0, charIdx--)
    : current.substring(0, charIdx++);

  let speed = deleting ? 45 : 85;
  if (!deleting && charIdx > current.length) {
    speed = 1400;
    deleting = true;
  } else if (deleting && charIdx < 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    charIdx = 0;
    speed = 350;
  }
  setTimeout(runTypewriter, speed);
}
runTypewriter();

/* =========================================================
   3. HTML5 CANVAS PARTICLE CONSTELLATION
   ========================================================= */
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

window.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.size = Math.random() * 2 + 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < 65; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, idx) => {
    p.update();
    p.draw();
    for (let j = idx + 1; j < particles.length; j++) {
      const dx = p.x - particles[j].x;
      const dy = p.y - particles[j].y;
      const dist = Math.hypot(dx, dy);
      if (dist < 120) {
        ctx.strokeStyle = `rgba(56, 189, 248, ${0.14 * (1 - dist / 120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* =========================================================
   4. CURSOR SHEEN ON PROJECT CARDS
   ========================================================= */
const profileCard = document.getElementById('profile-card');
if (profileCard && window.matchMedia('(pointer: fine)').matches) {
  profileCard.addEventListener('mousemove', e => {
    const rect = profileCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    profileCard.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  profileCard.addEventListener('mouseleave', () => {
    profileCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
  });
}

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

/* =========================================================
   5. SCROLL REVEAL & ANIMATED SKILL BARS
   ========================================================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Skill Category Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.skillCat;
    document.querySelectorAll('.skill-item').forEach(item => {
      item.classList.toggle('hidden', cat !== 'all' && item.dataset.cat !== cat);
    });
  });
});

// Project Category Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

/* =========================================================
   6. PROJECT MODAL & CONTACT FORM
   ========================================================= */
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalLog = document.getElementById('modal-log');

document.querySelectorAll('.demo-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    modalTitle.textContent = btn.dataset.title;
    modalLog.textContent = btn.dataset.log;
    modal.classList.add('open');
  });
});

document.getElementById('modal-close').addEventListener('click', () => {
  modal.classList.remove('open');
});

modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('open');
});

// Copy Email
const copyBtn = document.getElementById('copy-email-btn');
copyBtn.addEventListener('click', () => {
  const email = document.getElementById('email-text').textContent;
  navigator.clipboard?.writeText(email);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => (copyBtn.textContent = 'Copy'), 1800);
});

// Contact Form Validation
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const msg = document.getElementById('sender-msg').value.trim();

  if (!name || !email.includes('@') || !msg) {
    feedback.style.color = '#f87171';
    feedback.textContent = 'Please fill in your name, a valid email, and a message.';
    return;
  }

  feedback.style.color = '#4ade80';
  feedback.textContent = `Thanks, ${name}! Your message has been received.`;
  contactForm.reset();
});

/* =========================================================
   7. LIVE ACCENT THEME SWITCHER
   ========================================================= */
document.querySelectorAll('.swatch').forEach(swatch => {
  swatch.addEventListener('click', () => {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    document.documentElement.style.setProperty('--accent', swatch.dataset.accent);
    document.documentElement.style.setProperty('--accent-secondary', swatch.dataset.secondary);
    document.documentElement.style.setProperty('--accent-glow', swatch.dataset.glow);
  });
});

/* =========================================================
   8. SCROLL PROGRESS BAR
   ========================================================= */
const progressBar = document.getElementById('scroll-progress');

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

  if (progressBar) progressBar.style.width = `${ratio * 100}%`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();