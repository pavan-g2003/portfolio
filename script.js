(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COLORS = ['rgba(85,113,64,', 'rgba(124,151,73,', 'rgba(178,191,114,'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.r = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.6 + 0.2;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
  }
  Particle.prototype.update = function () {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0) this.x = W; if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H; if (this.y > H) this.y = 0;
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + this.alpha + ')';
    ctx.fill();
  };

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

  function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(124,151,73,' + (0.12 * (1 - d / 120)) + ')';
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── CURSOR GLOW ── */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

/* ── TYPING EFFECT ── */
const roles = ['ML Engineer', 'Full Stack Developer', 'AI Enthusiast', 'Problem Solver'];
let ri = 0, ci = 0, deleting = false;
const el = document.getElementById('typed-text');
function type() {
  const cur = roles[ri];
  if (!deleting) {
    el.textContent = cur.slice(0, ++ci);
    if (ci === cur.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    el.textContent = cur.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, deleting ? 50 : 90);
}
setTimeout(type, 1200);

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      if (e.target.classList.contains('about-info') || e.target.closest && e.target.closest('#about')) {
        document.querySelectorAll('.count-up').forEach(el => {
          const target = parseInt(el.dataset.target);
          if (target === 0) { el.textContent = '0'; return; }
          let cur = 0;
          const step = Math.ceil(target / 30);
          const t = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = cur + (target > 4 ? '+' : (target <= 2 ? '+' : ''));
            if (cur >= target) clearInterval(t);
          }, 40);
        });
      }
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.stagger-children').forEach(el => observer.observe(el));

/* also observe about section for counter */
const aboutObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.count-up').forEach(el => {
        const target = parseInt(el.dataset.target);
        if (target === 0) { el.textContent = '0'; return; }
        let cur = 0;
        const step = Math.ceil(target / 30);
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = cur + (target > 4 ? '+' : (target <= 2 ? '+' : ''));
          if (cur >= target) clearInterval(t);
        }, 40);
      });
      aboutObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
const aboutSection = document.getElementById('about');
if (aboutSection) aboutObs.observe(aboutSection);

/* ── ACTIVE NAV ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const link = document.querySelector('.nav-links a[href="#' + e.target.id + '"]');
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => navObs.observe(s));

/* ── SCROLL TO TOP ── */
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('show', window.scrollY > 400);
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── CONTACT FORM (single handler) ── */
emailjs.init({ publicKey: "vD4UDOKcobGJIDUFc" });

document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const button = document.querySelector('.form-submit');
  button.disabled = true;
  button.innerHTML = 'Sending...';

  const params = {
    from_name: document.getElementById('name').value,
    from_email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };

  emailjs.send('service_2scpx2m', 'template_0inguj8', params)
    .then(() => {
      alert('✅ Message sent successfully!');
      document.getElementById('contactForm').reset();
      button.disabled = false;
      button.innerHTML = 'Send Message';
    })
    .catch(err => {
      console.error('EmailJS error:', JSON.stringify(err));
      alert('❌ Failed to send message.');
      button.disabled = false;
      button.innerHTML = 'Send Message';
    });
});